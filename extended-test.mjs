#!/usr/bin/env node

/**
 * Extended test for the MCP Gemini server
 */

import { spawn } from 'child_process';

console.log('🧪 Testing MCP Gemini Server with longer timeout...');

const server = spawn('npx', ['ts-node', 'src/gemini-tool-server.ts'], {
  cwd: '/Users/braman/Desktop/pro/mcp-gemini-server',
  stdio: ['pipe', 'pipe', 'inherit'],
  env: {
    ...process.env,
    GEMINI_API_KEY: 'AIzaSyAn469jkE_OBJnbcMDl2_sivZvi1HDVCRI'
  }
});

const initialize = {
  jsonrpc: "2.0",
  id: 1,
  method: "initialize",
  params: {
    protocolVersion: "2024-11-05",
    capabilities: { tools: {} },
    clientInfo: { name: "test", version: "1.0.0" }
  }
};

const toolCall = {
  jsonrpc: "2.0",
  id: 2,
  method: "tools/call",
  params: {
    name: "ask_gemini",
    arguments: {
      prompt: "What are three best practices for TypeScript utility types?"
    }
  }
};

let buffer = '';

server.stdout.on('data', (data) => {
  const text = data.toString();
  buffer += text;
  
  // Look for complete JSON responses
  if (text.includes('"jsonrpc":"2.0"')) {
    try {
      const lines = buffer.split('\n');
      for (const line of lines) {
        if (line.includes('"jsonrpc":"2.0"')) {
          const response = JSON.parse(line);
          if (response.id === 2) {
            console.log('\n✅ TOOL RESPONSE RECEIVED!');
            console.log('\n🎯 Gemini\'s Answer:');
            if (response.result?.content?.[0]?.text) {
              console.log('\n' + response.result.content[0].text);
            } else {
              console.log('Response structure:', JSON.stringify(response, null, 2));
            }
            server.kill();
            return;
          }
        }
      }
    } catch (e) {
      // Ignore parsing errors
    }
  }
  
  console.log('Server:', text.trim());
});

server.on('spawn', () => {
  console.log('📤 Sending initialize...');
  server.stdin.write(JSON.stringify(initialize) + '\n');
  
  setTimeout(() => {
    console.log('📤 Sending tool call...');
    server.stdin.write(JSON.stringify(toolCall) + '\n');
  }, 2000);
});

// Longer timeout for Gemini API response
setTimeout(() => {
  console.log('\n⏰ Test timed out');
  server.kill();
}, 45000);