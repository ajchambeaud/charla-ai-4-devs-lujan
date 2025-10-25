# Scrum Planner UI

React + Vite SPA for the Scrum Planner task board.

## Features

- 4-column board: Backlog, Sprint, In Progress, Done
- Tasks ordered by priority (low number = higher priority, appears first)
- Subtask support with parent task reference
- Drag and drop tasks between columns
- Create, edit, and delete tasks
- Auto-sync with backend (polls every 2 seconds)
- Clean, minimal UI with Tailwind CSS

## Installation

```bash
npm install
```

## Running the UI

Make sure the REST API is running on `http://localhost:3000` first!

Development mode:
```bash
npm run dev
```

The UI will be available at `http://localhost:5173`

Build for production:
```bash
npm run build
npm run preview
```

## Task Features

- **Priority**: Tasks are ordered by priority (1-5, where 1 is highest priority)
- **Complexity**: Visual indicator for task complexity (1-8)
- **Subtasks**: When a task has subtasks, only subtasks are displayed with a reference to the parent
- **Assigned Users**: Shows user initials with specialty and experience on hover
- **Drag & Drop**: Move tasks between columns by dragging

## Architecture

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **No state management library** - uses React hooks
- **REST API proxy** configured to `http://localhost:3000`
