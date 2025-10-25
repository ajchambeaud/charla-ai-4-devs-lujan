# Trello Task Board with AI Chat Assistant

A Next.js task board application with an embedded AI chat assistant powered by Vercel AI SDK. This demonstrates how to integrate AI capabilities directly into a web application using streaming responses and tool calling.

## Features

- 📋 Visual Kanban board (Backlog → In Progress → Done)
- 🤖 Embedded AI chat assistant with natural language task management
- 🔄 Real-time AI streaming responses
- 💾 SQLite database for persistence
- 👥 Team member assignment with skills matching
- 🛠️ AI tool calling for task operations

## Quick Start

### 1. Set Up OpenAI API Key

Create a `.env.local` file in the project root:

```bash
OPENAI_API_KEY=your_openai_api_key_here
```

Get your API key from [OpenAI Platform](https://platform.openai.com/api-keys).

### 2. Install Dependencies

```bash
npm install
```

### 3. Run the Application

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the task board.

## How to Use

### Manual Task Management

- Click **"Create Task"** to add new tasks manually
- **Drag and drop** tasks between columns
- Click on any task to **edit** its details
- Use **"Clear All"** to remove all tasks

### AI Chat Assistant

The embedded chat panel on the right allows you to manage tasks using natural language:

**Example commands:**
- "List all team members"
- "Create a task to implement user authentication"
- "Show me all current tasks"
- "Assign the authentication task to the backend developer"
- "Move task X to in-progress"
- "Break down the shopping cart feature into smaller tasks"

The AI assistant has access to these tools:
- Create, edit, and move tasks
- Assign team members based on their skills
- Set task complexity
- List tasks and team members
- Create multiple related tasks at once

## How It Works

### Architecture

```
┌─────────────────┐         ┌──────────────┐         ┌─────────────┐
│   Chat UI       │ ◄─────► │  Next.js API │ ◄─────► │  SQLite DB  │
│  (AI SDK React) │         │  Route       │         │  (tasks.db) │
└─────────────────┘         │  (AI SDK)    │         └─────────────┘
                            └──────────────┘                ▲
                                    │                       │
                                    │                       │
                                    ▼                       │
                            ┌──────────────┐                │
                            │  OpenAI API  │                │
                            │  (GPT-4)     │                │
                            └──────────────┘                │
                                                            │
┌─────────────────┐                                         │
│   Board UI      │ ◄───────────────────────────────────────┘
│   (polling)     │         (Shares the same database)
└─────────────────┘
```

### Real-time Synchronization

- **AI Chat**: Uses streaming responses with tool calling via AI SDK
- **Board UI**: Polls the database every 2 seconds for updates
- **Shared State**: Both interfaces update the same SQLite database

### AI Tools Implementation

The application uses Vercel AI SDK's tool calling feature to give the AI assistant access to task management operations. Tools are defined using Zod schemas and executed server-side.

## Project Structure

```
trello-app/
├── app/                    # Next.js app directory
│   ├── api/
│   │   ├── chat/          # AI chat streaming endpoint
│   │   └── tasks/         # Task CRUD endpoints
│   └── page.tsx           # Main board UI with chat
├── components/            # React components
│   ├── ChatBox.tsx        # AI chat interface
│   ├── Column.tsx         # Kanban column
│   ├── TaskCard.tsx       # Individual task card
│   └── TaskModal.tsx      # Task editing modal
├── lib/                   # Business logic
│   ├── taskStore.ts       # SQLite database interface
│   ├── taskActions.ts     # Task operations
│   └── tools.ts           # AI tool definitions (Zod schemas)
├── data/
│   └── users.ts           # Team members data
├── types/                 # TypeScript types
└── tasks.db              # SQLite database (auto-created)
```

### Key Technologies

- **Vercel AI SDK**: Streaming chat responses and tool calling
- **OpenAI GPT-4**: Natural language understanding
- **Next.js 15**: React framework with App Router
- **SQLite**: Lightweight database for task persistence
- **Zod**: Schema validation for AI tools and data
- **Tailwind CSS 4**: Styling

## Environment Variables

```bash
OPENAI_API_KEY=your_openai_api_key_here
```

**Required**: You must set this to use the AI chat assistant.

## Development Notes

### Database

The database file (`tasks.db`) is created automatically in the project root when you first run the app.

### AI Tool Calling

Tools are defined in `lib/tools.ts` using Zod schemas. The AI SDK automatically:
1. Sends tool definitions to OpenAI
2. Parses tool calls from the AI response
3. Executes the tools server-side
4. Sends results back to the AI

### Polling vs Real-time

This demo uses polling (every 2 seconds) for simplicity. In production, you might want to use:
- WebSockets
- Server-Sent Events (SSE)
- React Server Components with streaming

## Scripts

- `npm run dev` - Start development server (port 3000)
- `npm run build` - Build for production
- `npm run start` - Start production server

## Related Projects

- **trello-app-mcp**: MCP server version without embedded chat
  - Uses Model Context Protocol instead of embedded AI
  - Works with Claude Desktop
  - Supports both stdio and HTTP transports

## License

MIT
