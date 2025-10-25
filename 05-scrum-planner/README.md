# Scrum Planner

A complete scrum task management system with REST API, React UI, and Multi-Agent Planning System.

## Project Structure

```
scrum-planner/
├── rest-api/          # NestJS REST API with SQLite
├── ui/                # React + Vite SPA
└── scrum-agent/       # Multi-Agent Planning System (CrewAI)
```

## Quick Start

### 1. Start the REST API

```bash
cd rest-api
npm install
npm run dev
```

API will run on `http://localhost:3000`

### 2. Start the UI

In a separate terminal:

```bash
cd ui
npm install
npm run dev
```

UI will run on `http://localhost:5173`

### 3. Open in browser

Navigate to `http://localhost:5173` and start managing tasks!

### 4. (Optional) Run the Multi-Agent System

Automate sprint planning with AI agents:

```bash
cd scrum-agent
pipenv install
cp .env.example .env
# Add your OPENAI_API_KEY to .env
pipenv run python main.py
```

Watch 5 specialized agents plan your sprint automatically!

## Features

### Core System
- **4-column board**: Backlog → Sprint → In Progress → Done
- **Task ordering**: Tasks sorted by priority (1-5, where 1 is highest)
- **Subtasks**: Create parent-child task relationships
- **Complexity tracking**: Estimate task complexity (1-8, Fibonacci)
- **User assignment**: Assign tasks to team members with different specialties
- **Drag & drop**: Move tasks between columns
- **Real-time sync**: UI polls backend every 2 seconds
- **Persistent storage**: SQLite database

### Multi-Agent System (NEW!)
- **Autonomous planning**: AI agents plan your entire sprint
- **5 specialized agents**: Product Owner, Task Creator, Analyzer, Splitter, Scrum Manager
- **Sequential pipeline**: Watch agents work together step-by-step
- **Smart assignment**: Tasks matched to developer skills and experience
- **Educational demo**: Learn how multi-agent systems work

## Documentation

- [REST API Documentation](./rest-api/README.md)
- [UI Documentation](./ui/README.md)
- [Multi-Agent System Documentation](./scrum-agent/README.md)

## Tech Stack

### Backend
- NestJS
- SQLite with better-sqlite3
- TypeScript

### Frontend
- React 18
- Vite
- Tailwind CSS
- TypeScript

### AI Agents
- Python 3.10+
- CrewAI (Multi-agent orchestration)
- OpenAI API (LLM provider)
- Sequential Pipeline Pattern
