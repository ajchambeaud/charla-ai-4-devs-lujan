/**
 * Tool Handler Functions
 *
 * These handlers execute the tool operations using the shared database and logic
 * from the Next.js application. All handlers interact with the same SQLite database.
 */

import { taskStore } from '../lib/taskStore.js';
import { users } from '../data/users.js';
import {
  createTaskAction,
  updateTaskAction,
  moveTaskAction,
  assignUserToTaskAction,
  assignComplexityToTaskAction,
  createComprehensiveTasksAction,
} from '../lib/taskActions.js';

type ToolArgs = Record<string, any>;

export async function handleToolCall(toolName: string, args: ToolArgs): Promise<any> {
  switch (toolName) {
    case 'createTask': {
      const tasks = taskStore.getTasks();
      const result = createTaskAction(tasks, {
        description: args.description,
        complexity: args.complexity,
        userId: args.userId,
        status: args.status || 'backlog',
      });
      taskStore.setTasks(result.tasks);
      return {
        success: true,
        task: result.task,
        message: `Created task: "${result.task.description}"`,
      };
    }

    case 'editTask': {
      const tasks = taskStore.getTasks();
      const result = updateTaskAction(tasks, {
        taskId: args.taskId,
        description: args.description,
        complexity: args.complexity,
        userId: args.userId,
        status: args.status,
      });
      if (result.task) {
        taskStore.setTasks(result.tasks);
        return {
          success: true,
          task: result.task,
          message: `Updated task: "${result.task.description}"`,
        };
      }
      return { success: false, message: 'Task not found' };
    }

    case 'assignUserToTask': {
      const tasks = taskStore.getTasks();
      const result = assignUserToTaskAction(tasks, args.taskId, args.userId);
      if (result.task) {
        taskStore.setTasks(result.tasks);
        const user = users.find(u => u.id === args.userId);
        return {
          success: true,
          task: result.task,
          message: `Assigned ${user?.name} ${user?.lastname} to task`,
        };
      }
      return { success: false, message: 'Task not found' };
    }

    case 'assignComplexityToTask': {
      const tasks = taskStore.getTasks();
      const result = assignComplexityToTaskAction(tasks, args.taskId, args.complexity);
      if (result.task) {
        taskStore.setTasks(result.tasks);
        return {
          success: true,
          task: result.task,
          message: `Set complexity to ${args.complexity}`,
        };
      }
      return { success: false, message: 'Task not found' };
    }

    case 'moveTaskToBacklog': {
      const tasks = taskStore.getTasks();
      const result = moveTaskAction(tasks, args.taskId, 'backlog');
      if (result.task) {
        taskStore.setTasks(result.tasks);
        return {
          success: true,
          task: result.task,
          message: 'Moved task to Backlog',
        };
      }
      return { success: false, message: 'Task not found' };
    }

    case 'moveTaskToInProgress': {
      const tasks = taskStore.getTasks();
      const result = moveTaskAction(tasks, args.taskId, 'in-progress');
      if (result.task) {
        taskStore.setTasks(result.tasks);
        return {
          success: true,
          task: result.task,
          message: 'Moved task to In Progress',
        };
      }
      return { success: false, message: 'Task not found' };
    }

    case 'moveTaskToDone': {
      const tasks = taskStore.getTasks();
      const result = moveTaskAction(tasks, args.taskId, 'done');
      if (result.task) {
        taskStore.setTasks(result.tasks);
        return {
          success: true,
          task: result.task,
          message: 'Moved task to Done',
        };
      }
      return { success: false, message: 'Task not found' };
    }

    case 'createComprehensiveTasks': {
      const tasks = taskStore.getTasks();
      const result = createComprehensiveTasksAction(tasks, args.tasks);
      taskStore.setTasks(result.tasks);
      return {
        success: true,
        tasks: result.createdTasks,
        message: `Created ${result.createdTasks.length} tasks`,
      };
    }

    case 'listTasks': {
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
    }

    case 'listUsers': {
      return {
        users: users.map(u => ({
          id: u.id,
          name: `${u.name} ${u.lastname}`,
          initials: u.initials,
          years_experience: u.years_experience,
          specialty: u.specialty,
        })),
      };
    }

    default:
      throw new Error(`Unknown tool: ${toolName}`);
  }
}
