# Trello Task Board with MCP Server

A Next.js task board application with Model Context Protocol (MCP) server integration. Demonstrates how to build MCP servers that work with both Claude Desktop (stdio transport) and web clients (HTTP streaming transport).

## Features

- 📋 Visual Kanban board (Backlog → In Progress → Done)
- 🔄 Real-time synchronization between UI and MCP clients
- 🛠️ Task management via MCP tools
- 💾 SQLite database for persistence
- 👥 Team member assignment with skills matching
- 🔌 Multiple transport options (stdio and HTTP streaming)

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Run the Web App

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the task board.

You can manually create tasks, drag them between columns, and manage the board through the UI.

## Using the MCP Server

The MCP server can be accessed in two ways. Choose the option that fits your use case:

### Option 1: Claude Desktop (Stdio Transport) - Recommended

This is the primary demonstration setup using Claude Desktop with stdio transport.

#### Configuration

Add this configuration to your Claude Desktop config file:

**macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
**Windows**: `%APPDATA%\Claude\claude_desktop_config.json`

```json
{
  "mcpServers": {
    "trello-task-board": {
      "command": "/absolute/path/to/trello-app-mcp/run-mcp.sh"
    }
  }
}
```

Replace `/absolute/path/to/trello-app-mcp` with the actual path to this directory.

#### Start Using

1. **Restart Claude Desktop** to load the MCP server
2. **Open the web app** at [http://localhost:3000](http://localhost:3000)
3. **Ask Claude** to manage your tasks:
   - "List all team members"
   - "Create a task to implement user authentication"
   - "Show me all current tasks"
   - "Assign the authentication task to the backend developer"
   - "Move task X to in-progress"
   - "Break down the shopping cart feature into smaller tasks"
4. **Watch the magic**: Changes appear in the web UI within 2 seconds!

### Option 2: HTTP Streaming Transport (For Web Clients)

This alternative transport allows web-based clients or remote access to the MCP server.

#### Start the HTTP Server

```bash
npm run mcp:http
```

This starts an HTTP server on `http://localhost:3001` with:
- **POST /mcp** - MCP protocol endpoint with HTTP streaming
- **GET /health** - Health check endpoint

#### Test with MCP Inspector

The MCP Inspector is the official tool from Anthropic for testing and debugging MCP servers.

**Steps:**

1. **Start the HTTP MCP server** (Terminal 1):
   ```bash
   npm run mcp:http
   ```

   You should see:
   ```
   [HTTP] Trello Task Board MCP Server listening on http://localhost:3001
   [HTTP] MCP endpoint: POST http://localhost:3001/mcp
   [HTTP] Health check: GET http://localhost:3001/health
   ```

2. **Start the web app** (Terminal 2):
   ```bash
   npm run dev
   ```

3. **Launch MCP Inspector** (Terminal 3):
   ```bash
   npx @modelcontextprotocol/inspector
   ```

4. **Configure the Inspector**:
   - Select **"HTTP"** as the transport type
   - Enter URL: `http://localhost:3001/mcp`
   - Click **"Connect"**

5. **Test the tools**:
   - Browse available tools in the Inspector UI
   - Try `listUsers` to see team members
   - Try `createTask` with parameters:
     ```json
     {
       "description": "Test from Inspector",
       "complexity": 7,
       "status": "backlog"
     }
     ```
   - Check the web app - the new task should appear within 2 seconds!

6. **Quick health check** (optional):
   ```bash
   curl http://localhost:3001/health
   ```

#### Transport Comparison

| Feature | Stdio Transport | HTTP Streaming Transport |
|---------|----------------|--------------------------|
| **Use case** | Claude Desktop, local CLI tools | Web clients, remote access |
| **Command** | `npm run mcp` | `npm run mcp:http` |
| **Port** | N/A | 3001 (configurable) |
| **Protocol** | JSON-RPC over stdin/stdout | JSON-RPC over HTTP streaming |
| **CORS** | N/A | Enabled for web clients |
| **Demo priority** | Primary | Reference/Alternative |

## How It Works

### Architecture

```
┌─────────────────┐         ┌──────────────┐         ┌─────────────┐
│  Claude Desktop │ ◄─────► │  MCP Server  │ ◄─────► │  SQLite DB  │
│   (stdio MCP)   │         │  (stdio or   │         │  (tasks.db) │
└─────────────────┘         │   HTTP)      │         └─────────────┘
                            └──────────────┘                ▲
                                                            │
┌─────────────────┐                                        │
│   Next.js Web   │ ◄──────────────────────────────────────┘
│   App (polling) │         (Shares the same database)
└─────────────────┘
```

### Real-time Synchronization

The web app polls the SQLite database every 2 seconds for updates. When you make changes through Claude Desktop (via MCP tools) or the MCP Inspector, they are immediately written to the database and appear in the UI within 2 seconds.

This demonstrates a simple but effective way to keep multiple interfaces synchronized through a shared data store.

### Available MCP Tools

The MCP server exposes these tools:

- **listUsers**: Get all available team members with their skills and experience
- **listTasks**: View all current tasks with details
- **createTask**: Create new tasks with description, complexity, and assignment
- **editTask**: Update existing task details
- **assignUserToTask**: Assign team members to tasks based on their skills
- **assignComplexityToTask**: Set task complexity (1-10 scale)
- **moveTaskToBacklog**: Move tasks to the backlog column
- **moveTaskToInProgress**: Move tasks to the in-progress column
- **moveTaskToDone**: Mark tasks as complete
- **createComprehensiveTasks**: Create multiple related tasks at once (for breaking down features)

## Project Structure

```
trello-app-mcp/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   └── tasks/        # Task management endpoints
│   └── page.tsx          # Main board UI
├── components/            # React components
│   ├── Column.tsx
│   ├── TaskCard.tsx
│   └── TaskModal.tsx
├── lib/                   # Shared business logic
│   ├── taskStore.ts      # SQLite database interface
│   └── taskActions.ts    # Task operations (used by both web and MCP)
├── mcp-server/            # MCP server (standalone)
│   ├── index.ts          # MCP server entry point (stdio transport)
│   ├── index-http.ts     # HTTP streaming transport (alternative)
│   ├── tools.ts          # Tool definitions (JSON Schema)
│   └── handlers.ts       # Tool execution handlers
├── data/                  # Static data
│   └── users.ts          # Team members
├── types/                 # TypeScript types
├── run-mcp.sh            # MCP server startup script
└── tasks.db              # SQLite database (auto-created)
```

### Key Design Decisions

- **Separation of Concerns**: MCP server is in its own folder, separate from Next.js app
- **Pure JSON Schema**: No Zod in MCP server - follows MCP best practices
- **Shared Business Logic**: Both web app and MCP server use the same `lib/` folder
- **Single Source of Truth**: SQLite database is shared between all interfaces
- **Transport Agnostic**: Same tools and handlers work with both stdio and HTTP transports

## Development Notes

### Database

The database file (`tasks.db`) is created automatically in the project root when you first run the app or MCP server.

### Making Changes

Changes can be made through:
1. **Web UI**: Manual task creation, drag-and-drop, editing
2. **Claude Desktop**: Via MCP tools using natural language
3. **MCP Inspector**: Direct tool invocation with JSON parameters

All methods update the same SQLite database, ensuring consistency across all interfaces.

### Scripts

- `npm run dev` - Start Next.js web app (port 3000)
- `npm run mcp` - Start MCP server with stdio transport
- `npm run mcp:http` - Start MCP server with HTTP transport (port 3001)
- `npm run build` - Build Next.js app for production
- `npm run start` - Start production Next.js server

## License

MIT
