/**
 * MCP Tool Definitions
 *
 * Following MCP best practices, tools are defined with standard JSON Schema.
 * No Zod or other schema libraries - just plain JSON Schema objects.
 */

export const tools = [
  {
    name: 'createTask',
    description: 'Create a new task in the project board. The task will be added to the backlog by default unless a specific status is provided.',
    inputSchema: {
      type: 'object',
      properties: {
        description: {
          type: 'string',
          description: 'Clear, actionable description of the task',
        },
        complexity: {
          type: 'number',
          description: 'Complexity rating from 1 (simple) to 10 (very complex)',
          minimum: 1,
          maximum: 10,
        },
        userId: {
          type: 'string',
          description: 'ID of the user to assign this task to. Match skills to task requirements.',
        },
        status: {
          type: 'string',
          enum: ['backlog', 'in-progress', 'done'],
          description: 'Initial status of the task. Defaults to backlog.',
        },
      },
      required: ['description'],
    },
  },
  {
    name: 'editTask',
    description: 'Edit an existing task by its ID. Can update description, complexity, assigned user, or status.',
    inputSchema: {
      type: 'object',
      properties: {
        taskId: {
          type: 'string',
          description: 'ID of the task to edit',
        },
        description: {
          type: 'string',
          description: 'Updated description for the task',
        },
        complexity: {
          type: 'number',
          description: 'Updated complexity rating',
          minimum: 1,
          maximum: 10,
        },
        userId: {
          type: 'string',
          description: 'ID of user to assign or reassign',
        },
        status: {
          type: 'string',
          enum: ['backlog', 'in-progress', 'done'],
          description: 'Updated status',
        },
      },
      required: ['taskId'],
    },
  },
  {
    name: 'assignUserToTask',
    description: 'Assign a team member to a task. Consider their skills and experience when making assignments.',
    inputSchema: {
      type: 'object',
      properties: {
        taskId: {
          type: 'string',
          description: 'ID of the task to assign',
        },
        userId: {
          type: 'string',
          description: 'ID of the user to assign to this task',
        },
      },
      required: ['taskId', 'userId'],
    },
  },
  {
    name: 'assignComplexityToTask',
    description: 'Set the complexity/difficulty rating for a task on a scale of 1-10.',
    inputSchema: {
      type: 'object',
      properties: {
        taskId: {
          type: 'string',
          description: 'ID of the task',
        },
        complexity: {
          type: 'number',
          description: 'Complexity rating from 1 (simple) to 10 (very complex)',
          minimum: 1,
          maximum: 10,
        },
      },
      required: ['taskId', 'complexity'],
    },
  },
  {
    name: 'moveTaskToBacklog',
    description: 'Move a task to the Backlog column. Use this for tasks that are planned but not yet started.',
    inputSchema: {
      type: 'object',
      properties: {
        taskId: {
          type: 'string',
          description: 'ID of the task to move',
        },
      },
      required: ['taskId'],
    },
  },
  {
    name: 'moveTaskToInProgress',
    description: 'Move a task to the In Progress column. Use this when work begins on a task.',
    inputSchema: {
      type: 'object',
      properties: {
        taskId: {
          type: 'string',
          description: 'ID of the task to move',
        },
      },
      required: ['taskId'],
    },
  },
  {
    name: 'moveTaskToDone',
    description: 'Move a task to the Done column. Use this when a task is completed.',
    inputSchema: {
      type: 'object',
      properties: {
        taskId: {
          type: 'string',
          description: 'ID of the task to move',
        },
      },
      required: ['taskId'],
    },
  },
  {
    name: 'createComprehensiveTasks',
    description: 'Create multiple related tasks at once. Use this when breaking down a feature or epic into smaller, actionable tasks.',
    inputSchema: {
      type: 'object',
      properties: {
        tasks: {
          type: 'array',
          description: 'Array of tasks to create',
          items: {
            type: 'object',
            properties: {
              description: {
                type: 'string',
                description: 'Task description',
              },
              complexity: {
                type: 'number',
                description: 'Complexity rating',
                minimum: 1,
                maximum: 10,
              },
              userId: {
                type: 'string',
                description: 'User ID to assign',
              },
              status: {
                type: 'string',
                enum: ['backlog', 'in-progress', 'done'],
                description: 'Initial status',
              },
            },
            required: ['description'],
          },
        },
      },
      required: ['tasks'],
    },
  },
  {
    name: 'listTasks',
    description: 'Get all current tasks in the project board with their details.',
    inputSchema: {
      type: 'object',
      properties: {},
    },
  },
  {
    name: 'listUsers',
    description: 'Get all available team members with their skills, specialties, and years of experience. Use this to make informed assignment decisions.',
    inputSchema: {
      type: 'object',
      properties: {},
    },
  },
];
