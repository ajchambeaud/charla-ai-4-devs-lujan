#!/usr/bin/env node
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';
import { tools } from './tools.js';
import { handleToolCall } from './handlers.js';
import express from 'express';

/**
 * Trello Task Board MCP Server - HTTP Streaming Transport
 *
 * This alternative server implementation uses HTTP streaming transport
 * instead of stdio. Useful for web-based clients or remote access.
 *
 * The server exposes:
 * - POST /mcp - MCP protocol endpoint with HTTP streaming
 * - GET /health - Health check endpoint
 */

const PORT = process.env.PORT || 3001;

const app = express();
app.use(express.json());

// Enable CORS for web clients
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

// Health check endpoint
app.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    server: 'trello-task-board-mcp',
    transport: 'http-streaming'
  });
});

// MCP endpoint with HTTP streaming
app.post('/mcp', async (req, res) => {
  console.error(`[HTTP] New connection from ${req.ip}`);

  const transport = new StreamableHTTPServerTransport({
    sessionId: `session-${Date.now()}`,
    request: req,
    response: res,
  });

  const server = new Server(
    {
      name: 'trello-task-board',
      version: '1.0.0',
    },
    {
      capabilities: {
        tools: {},
      },
    }
  );

  // List available tools
  server.setRequestHandler(ListToolsRequestSchema, async () => {
    return { tools };
  });

  // Handle tool execution
  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;

    try {
      const result = await handleToolCall(name, args || {});

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(result, null, 2),
          },
        ],
      };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      console.error(`[HTTP] Error executing tool ${name}:`, errorMessage);

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({
              success: false,
              error: errorMessage,
            }, null, 2),
          },
        ],
        isError: true,
      };
    }
  });

  await server.connect(transport);

  // Handle connection close
  res.on('close', () => {
    console.error(`[HTTP] Connection closed from ${req.ip}`);
  });
});

// Start HTTP server
app.listen(PORT, () => {
  console.error(`[HTTP] Trello Task Board MCP Server listening on http://localhost:${PORT}`);
  console.error(`[HTTP] MCP endpoint: POST http://localhost:${PORT}/mcp`);
  console.error(`[HTTP] Health check: GET http://localhost:${PORT}/health`);
});
