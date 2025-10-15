import 'dotenv/config';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'; // UPDATED: Changed from 'Server' to 'McpServer' and adjusted import path
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { GoogleGenAI } from '@google/genai';
import { z } from 'zod';

// 1. Initialize Gemini Client
// The API key is loaded automatically from the GEMINI_API_KEY environment variable.
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
if (!GEMINI_API_KEY) {
  console.error("FATAL: GEMINI_API_KEY is not set in the environment variables.");
  process.exit(1);
}
const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

// Define the name of the model the tool will use
const MODEL_NAME = 'gemini-2.5-flash';

// 2. Define the Tool's Input Schema using Zod
// This schema determines what arguments the LLM (like Claude or Cursor) sends to our tool.
const AskGeminiInputSchema = z.object({
  /** The natural language prompt/question to send to the Gemini model. */
  prompt: z.string().describe("The user's question or prompt for the Gemini model."),
  /** Optional: Set the temperature for response randomness (0.0 to 1.0). */
  temperature: z.number().min(0.0).max(1.0).default(0.7).optional()
});

// 3. Initialize the MCP Server
const server = new McpServer({
  name: 'gemini-ai-tool-server', // The unique name of your server
  version: '1.0.0',
  description: 'Exposes a tool to access Google Gemini AI for advanced querying.',
});

/**
 * Handles the call to the 'ask_gemini' tool by invoking the Gemini API.
 * @param args - The validated arguments from the LLM client.
 * @returns An MCP-compliant content object containing the AI's response.
 */
async function askGeminiToolHandler(args: z.infer<typeof AskGeminiInputSchema>) {
  console.log(`[Tool Call] Asking Gemini: ${args.prompt.substring(0, 50)}...`);

  try {
    // Call the Gemini API
    const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: [
            {
                role: "user",
                parts: [{ text: args.prompt }]
            }
        ],
        config: {
            temperature: args.temperature,
            // You can add more configurations here, like system instructions,
            // JSON mode, or other advanced features as needed.
        }
    });

    const generatedText = response.text || "Gemini returned no text.";

    // Return the result in the format expected by the Model Context Protocol
    return {
      content: [
        {
          type: "text" as const,
          text: `Query: ${args.prompt}\nModel Used: ${MODEL_NAME}\n\n${generatedText}`,
        },
      ],
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Return an error message to the LLM client
    return {
      content: [
        {
          type: "text" as const,
          text: `ERROR: Could not complete the Gemini query. Details: ${(error as Error).message}`,
        },
      ],
    };
  }
}

// 4. Register the Tool with the MCP Server
server.registerTool('ask_gemini', {
  description: 'Queries Google\'s Gemini 2.5 Flash model for general knowledge, creative writing, or code generation.',
  inputSchema: {
    prompt: z.string().describe("The user's question or prompt for the Gemini model."),
    temperature: z.number().min(0.0).max(1.0).default(0.7).optional().describe("Optional: Set the temperature for response randomness (0.0 to 1.0).")
  }
}, askGeminiToolHandler);

// 5. Start the server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.log(`[INFO] MCP Server initialized and listening for requests.`);
  console.log(`[INFO] Exposed tool: ask_gemini`);
}

main().catch(error => {
  console.error('Server error:', error);
  process.exit(1);
});
