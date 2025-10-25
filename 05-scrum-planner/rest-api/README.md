# Scrum Planner REST API

A minimal REST API for scrum task management built with NestJS and SQLite.

## Features

- CRUD operations for tasks
- Task fields: description, complexity (1-8), priority (1-5), parent (for subtasks), status, assigned user
- Task statuses: backlog, sprint, in progress, done
- SQLite database for persistence
- Hardcoded users for assignment

## Installation

```bash
npm install
```

## Running the API

Development mode with auto-reload:
```bash
npm run dev
```

Production mode:
```bash
npm run build
npm run start:prod
```

The API will be available at `http://localhost:3000`

## API Endpoints

### Tasks

**Get all tasks**
```
GET /tasks
```

**Get task by ID**
```
GET /tasks/:id
```

**Create task**
```
POST /tasks
Content-Type: application/json

{
  "description": "Implement user authentication",
  "complexity": 5,
  "priority": 3,
  "status": "backlog",
  "assignedUserId": "1",
  "parentId": null
}
```

**Update task**
```
PUT /tasks/:id
Content-Type: application/json

{
  "status": "in progress",
  "assignedUserId": "2"
}
```

**Delete task**
```
DELETE /tasks/:id
```

### Users

**Get all users**
```
GET /users
```

## Data Models

### Task
- `id` (string) - Auto-generated UUID
- `description` (string, required) - Task description
- `complexity` (number, 1-8, optional) - Task complexity
- `priority` (number, 1-5, optional) - Task priority
- `parentId` (string, optional) - Parent task ID for subtasks
- `status` (string) - One of: backlog, sprint, in progress, done
- `assignedUserId` (string, optional) - ID of assigned user

### User
- `id` (string)
- `name` (string)
- `initials` (string)
- `years_experience` (number) - Years of professional experience
- `specialty` (array) - Specialties: frontend, backend, fullstack, devops

## Hardcoded Users

The API includes 5 hardcoded users:
- Alice Johnson (AJ) - 5 years - Frontend, Fullstack
- Bob Smith (BS) - 8 years - Backend, DevOps
- Carol Davis (CD) - 3 years - Frontend
- David Martinez (DM) - 10 years - Fullstack, DevOps
- Emma Wilson (EW) - 6 years - Backend, Fullstack

## Database

SQLite database file: `tasks.db` (auto-created on first run)
