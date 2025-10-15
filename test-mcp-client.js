#!/usr/bin/env node

/**
 * Test client for the MCP Gemini server
 * This will test the ask_gemini tool with the TypeScript utility types question
 */

import { spawn } from 'child_process';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

// JSON-RPC messages to test the MCP server
const initializeRequest = {
  jsonrpc: "2.0",
  id: 1,
  method: "initialize",
  params: {
    protocolVersion: "2024-11-05",
    capabilities: {
      tools: {}
    },
    clientInfo: {
      name: "test-client",
      version: "1.0.0"
    }
  }
};

const toolCallRequest = {
  jsonrpc: "2.0",
  id: 2,
  method: "tools/call",
  params: {
    name: "ask_gemini",
    arguments: {
      prompt: "What are three best practices for TypeScript utility types?",
      temperature: 0.7
    }
  }
};

console.log('🧪 Testing MCP Gemini Server...\n');

// Spawn the MCP server process
const serverProcess = spawn('npx', ['ts-node', join(__dirname, 'src/gemini-tool-server.ts')], {
  stdio: ['pipe', 'pipe', 'pipe'],
  env: {
    ...process.env,
    GEMINI_API_KEY: process.env.GEMINI_API_KEY || 'AIzaSyAn469jkE_OBJnbcMDl2_sivZvi1HDVCRI'
  }
});

let buffer = '';
let messageCount = 0;

serverProcess.stdout.on('data', (data) => {
  buffer += data.toString();
  
  // Process complete JSON-RPC messages
  const lines = buffer.split('\n');
  buffer = lines.pop() || ''; // Keep the incomplete line in buffer
  
  for (const line of lines) {
    if (line.trim()) {
      try {
        const response = JSON.parse(line);
        console.log(`📥 Server Response ${++messageCount}:`, JSON.stringify(response, null, 2));
        
        // If this is the tool response, we're done
        if (response.id === 2 && response.result) {
          console.log('\n✅ Tool test completed successfully!');
          console.log('\n🎯 Gemini\'s answer about TypeScript utility types:');
          if (response.result.content && response.result.content[0]) {
            console.log('\n' + response.result.content[0].text);
          }
          serverProcess.kill();
          process.exit(0);
        }
      } catch (e) {
        // Ignore non-JSON output (like console.log messages)
        if (line.includes('[INFO]') || line.includes('[Tool Call]')) {
          console.log(`📄 Server Log: ${line}`);
        }
      }
    }
  }
});

serverProcess.stderr.on('data', (data) => {
  console.error(`❌ Server Error: ${data.toString()}`);
});

serverProcess.on('error', (error) => {
  console.error('❌ Failed to start server:', error);
  process.exit(1);
});

// Wait a moment for server to start, then send requests
setTimeout(() => {
  console.log('📤 Sending initialize request...');
  serverProcess.stdin.write(JSON.stringify(initializeRequest) + '\n');
  
  setTimeout(() => {
    console.log('📤 Sending tool call request...');
    serverProcess.stdin.write(JSON.stringify(toolCallRequest) + '\n');
  }, 1000);
}, 1000);

// Timeout after 30 seconds
setTimeout(() => {
  console.log('⏰ Test timed out after 30 seconds');
  serverProcess.kill();
  process.exit(1);
}, 30000);