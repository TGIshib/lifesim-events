#!/usr/bin/env node

/**
 * Simple test for the MCP Gemini server using stdio
 */

import { spawn } from 'child_process';

console.log('🧪 Testing MCP Gemini Server...');

// Create the server process
const server = spawn('npx', ['ts-node', 'src/gemini-tool-server.ts'], {
  cwd: '/Users/braman/Desktop/pro/mcp-gemini-server',
  stdio: ['pipe', 'pipe', 'inherit'],
  env: {
    ...process.env,
    GEMINI_API_KEY: 'AIzaSyAn469jkE_OBJnbcMDl2_sivZvi1HDVCRI'
  }
});

// Test messages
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

let output = '';

server.stdout.on('data', (data) => {
  output += data.toString();
  console.log('Server output:', data.toString());
});

server.on('spawn', () => {
  console.log('📤 Server started, sending initialize...');
  server.stdin.write(JSON.stringify(initialize) + '\n');
  
  setTimeout(() => {
    console.log('📤 Sending tool call...');
    server.stdin.write(JSON.stringify(toolCall) + '\n');
  }, 2000);
});

server.on('error', (err) => {
  console.error('Server error:', err);
});

// Kill after 20 seconds
setTimeout(() => {
  server.kill();
  console.log('Test completed');
}, 20000);