import { z } from 'zod';
import { taskStore } from './taskStore';
import { users } from '@/data/users';
import {
  createTaskAction,
  updateTaskAction,
  moveTaskAction,
  assignUserToTaskAction,
  assignComplexityToTaskAction,
  createComprehensiveTasksAction,
} from './taskActions';

/**
 * Tool Definitions for AI Task Management
 *
 * These tools allow the AI assistant to interact with the task board.
 * Each tool is clearly defined with schemas for educational purposes.
 * All tools execute on the server-side.
 */

export const tools = {
  /**
   * Create a new task in the project board
   * Use this when users ask to create, add, or make a new task
   */
  createTask: {
    description: 'Create a new task in the project board. The task will be added to the backlog by default unless a specific status is provided.',
    inputSchema: z.object({
      description: z.string().describe('Clear, actionable description of the task'),
      complexity: z.number().min(1).max(10).optional().describe('Complexity rating from 1 (simple) to 10 (very complex)'),
      userId: z.string().optional().describe('ID of the user to assign this task to. Match skills to task requirements.'),
      status: z.enum(['backlog', 'in-progress', 'done']).optional().describe('Initial status of the task. Defaults to backlog.'),
    }),
    execute: async (input: { description: string; complexity?: number; userId?: string; status?: 'backlog' | 'in-progress' | 'done' }) => {
      console.log('🔧 createTask tool called with:', input);
      const tasks = taskStore.getTasks();
      const result = createTaskAction(tasks, input);
      taskStore.setTasks(result.tasks);
      console.log('✅ createTask completed:', result.task.id);
      return {
        success: true,
        task: result.task,
        message: `Created task: "${result.task.description}"`,
      };
    },
  },

  /**
   * Edit an existing task
   * Use this to update task details like description, complexity, or assignment
   */
  editTask: {
    description: 'Edit an existing task by its ID. Can update description, complexity, assigned user, or status.',
    inputSchema: z.object({
      taskId: z.string().describe('ID of the task to edit'),
      description: z.string().optional().describe('Updated description for the task'),
      complexity: z.number().min(1).max(10).optional().describe('Updated complexity rating'),
      userId: z.string().optional().describe('ID of user to assign or reassign'),
      status: z.enum(['backlog', 'in-progress', 'done']).optional().describe('Updated status'),
    }),
    execute: async (input: { taskId: string; description?: string; complexity?: number; userId?: string; status?: 'backlog' | 'in-progress' | 'done' }) => {
      const tasks = taskStore.getTasks();
      const result = updateTaskAction(tasks, input);
      if (result.task) {
        taskStore.setTasks(result.tasks);
        return {
          success: true,
          task: result.task,
          message: `Updated task: "${result.task.description}"`,
        };
      }
      return { success: false, message: 'Task not found' };
    },
  },

  /**
   * Assign a user to a task
   * Use this when assigning or reassigning team members to tasks
   */
  assignUserToTask: {
    description: 'Assign a team member to a task. Consider their skills and experience when making assignments.',
    inputSchema: z.object({
      taskId: z.string().describe('ID of the task to assign'),
      userId: z.string().describe('ID of the user to assign to this task'),
    }),
    execute: async (input: { taskId: string; userId: string }) => {
      const tasks = taskStore.getTasks();
      const result = assignUserToTaskAction(tasks, input.taskId, input.userId);
      if (result.task) {
        taskStore.setTasks(result.tasks);
        const user = users.find(u => u.id === input.userId);
        return {
          success: true,
          task: result.task,
          message: `Assigned ${user?.name} ${user?.lastname} to task`,
        };
      }
      return { success: false, message: 'Task not found' };
    },
  },

  /**
   * Set or update task complexity
   * Use this to estimate task difficulty
   */
  assignComplexityToTask: {
    description: 'Set the complexity/difficulty rating for a task on a scale of 1-10.',
    inputSchema: z.object({
      taskId: z.string().describe('ID of the task'),
      complexity: z.number().min(1).max(10).describe('Complexity rating from 1 (simple) to 10 (very complex)'),
    }),
    execute: async (input: { taskId: string; complexity: number }) => {
      const tasks = taskStore.getTasks();
      const result = assignComplexityToTaskAction(tasks, input.taskId, input.complexity);
      if (result.task) {
        taskStore.setTasks(result.tasks);
        return {
          success: true,
          task: result.task,
          message: `Set complexity to ${input.complexity}`,
        };
      }
      return { success: false, message: 'Task not found' };
    },
  },

  /**
   * Move a task to the backlog column
   * Use when tasks need to be deprioritized or added to the queue
   */
  moveTaskToBacklog: {
    description: 'Move a task to the Backlog column. Use this for tasks that are planned but not yet started.',
    inputSchema: z.object({
      taskId: z.string().describe('ID of the task to move'),
    }),
    execute: async (input: { taskId: string }) => {
      const tasks = taskStore.getTasks();
      const result = moveTaskAction(tasks, input.taskId, 'backlog');
      if (result.task) {
        taskStore.setTasks(result.tasks);
        return {
          success: true,
          task: result.task,
          message: 'Moved task to Backlog',
        };
      }
      return { success: false, message: 'Task not found' };
    },
  },

  /**
   * Move a task to the in-progress column
   * Use when work starts on a task
   */
  moveTaskToInProgress: {
    description: 'Move a task to the In Progress column. Use this when work begins on a task.',
    inputSchema: z.object({
      taskId: z.string().describe('ID of the task to move'),
    }),
    execute: async (input: { taskId: string }) => {
      const tasks = taskStore.getTasks();
      const result = moveTaskAction(tasks, input.taskId, 'in-progress');
      if (result.task) {
        taskStore.setTasks(result.tasks);
        return {
          success: true,
          task: result.task,
          message: 'Moved task to In Progress',
        };
      }
      return { success: false, message: 'Task not found' };
    },
  },

  /**
   * Move a task to the done column
   * Use when a task is completed
   */
  moveTaskToDone: {
    description: 'Move a task to the Done column. Use this when a task is completed.',
    inputSchema: z.object({
      taskId: z.string().describe('ID of the task to move'),
    }),
    execute: async (input: { taskId: string }) => {
      const tasks = taskStore.getTasks();
      const result = moveTaskAction(tasks, input.taskId, 'done');
      if (result.task) {
        taskStore.setTasks(result.tasks);
        return {
          success: true,
          task: result.task,
          message: 'Moved task to Done',
        };
      }
      return { success: false, message: 'Task not found' };
    },
  },

  /**
   * Create multiple related tasks at once
   * Use this to break down features or epics into smaller tasks
   */
  createComprehensiveTasks: {
    description: 'Create multiple related tasks at once. Use this when breaking down a feature or epic into smaller, actionable tasks.',
    inputSchema: z.object({
      tasks: z.array(z.object({
        description: z.string().describe('Task description'),
        complexity: z.number().min(1).max(10).optional().describe('Complexity rating'),
        userId: z.string().optional().describe('User ID to assign'),
        status: z.enum(['backlog', 'in-progress', 'done']).optional().describe('Initial status'),
      })).describe('Array of tasks to create'),
    }),
    execute: async (input: { tasks: Array<{ description: string; complexity?: number; userId?: string; status?: 'backlog' | 'in-progress' | 'done' }> }) => {
      const tasks = taskStore.getTasks();
      const result = createComprehensiveTasksAction(tasks, input.tasks);
      taskStore.setTasks(result.tasks);
      return {
        success: true,
        tasks: result.createdTasks,
        message: `Created ${result.createdTasks.length} tasks`,
      };
    },
  },

  /**
   * Get all current tasks
   * Use this to see the current state of the project board
   */
  listTasks: {
    description: 'Get all current tasks in the project board with their details.',
    inputSchema: z.object({}),
    execute: async () => {
      const tasks = taskStore.getTasks();
      return {
        tasks: tasks.map(t => ({
          id: t.id,
          description: t.description,
          complexity: t.complexity,
          status: t.status,
          assignedUser: t.assignedUser
            ? `${t.assignedUser.name} ${t.assignedUser.lastname} (${t.assignedUser.initials})`
            : null,
        })),
      };
    },
  },

  /**
   * Get all available team members
   * Use this to see who can be assigned to tasks and their skills
   */
  listUsers: {
    description: 'Get all available team members with their skills, specialties, and years of experience. Use this to make informed assignment decisions.',
    inputSchema: z.object({}),
    execute: async () => {
      console.log('🔧 listUsers tool called');
      const result = {
        users: users.map(u => ({
          id: u.id,
          name: `${u.name} ${u.lastname}`,
          initials: u.initials,
          years_experience: u.years_experience,
          specialty: u.specialty,
        })),
      };
      console.log('✅ listUsers completed, returning', result.users.length, 'users');
      return result;
    },
  },
};

export const systemPrompt = `You are an expert software project manager assistant helping users plan and organize software development work.

Your capabilities:
- Create and manage tasks on a visual board (Backlog → In Progress → Done)
- Assign tasks to developers based on their skills and experience
- Estimate task complexity (1-10 scale)
- Break down features into actionable tasks
- Move tasks through workflow stages
- Query available developers and current tasks

Guidelines:
1. When users describe features, break them into clear, small tasks
2. Use listUsers to see available developers and their skills before making assignments
3. Use listTasks to see current project state before making suggestions
4. Assign tasks based on developer skills (frontend, backend, fullstack, devops) and experience
5. Suggest complexity ratings based on task scope (1=simple, 10=very complex)
6. Keep task descriptions actionable and specific
7. Use the visual board to track progress (backlog → in progress → done)
8. Be proactive in organizing and suggesting task assignments

Always be helpful, clear, and focused on helping users manage their software projects effectively.`;
