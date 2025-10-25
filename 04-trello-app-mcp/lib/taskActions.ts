import { Task, TaskStatus, User } from '@/types';
import { users } from '@/data/users';

export interface CreateTaskParams {
  description: string;
  complexity?: number;
  userId?: string;
  status?: TaskStatus;
}

export interface UpdateTaskParams {
  taskId: string;
  description?: string;
  complexity?: number;
  userId?: string;
  status?: TaskStatus;
}

export function createTaskAction(
  tasks: Task[],
  params: CreateTaskParams
): { tasks: Task[]; task: Task } {
  const user = params.userId ? users.find(u => u.id === params.userId) : undefined;

  const newTask: Task = {
    id: Date.now().toString() + Math.random().toString(36).substring(7),
    description: params.description,
    complexity: params.complexity,
    assignedUser: user,
    status: params.status || 'backlog',
  };

  return {
    tasks: [...tasks, newTask],
    task: newTask,
  };
}

export function updateTaskAction(
  tasks: Task[],
  params: UpdateTaskParams
): { tasks: Task[]; task: Task | null } {
  const taskIndex = tasks.findIndex(t => t.id === params.taskId);

  if (taskIndex === -1) {
    return { tasks, task: null };
  }

  const user = params.userId !== undefined
    ? users.find(u => u.id === params.userId)
    : tasks[taskIndex].assignedUser;

  const updatedTask: Task = {
    ...tasks[taskIndex],
    ...(params.description !== undefined && { description: params.description }),
    ...(params.complexity !== undefined && { complexity: params.complexity }),
    ...(params.status !== undefined && { status: params.status }),
    ...(params.userId !== undefined && { assignedUser: user }),
  };

  const newTasks = [...tasks];
  newTasks[taskIndex] = updatedTask;

  return {
    tasks: newTasks,
    task: updatedTask,
  };
}

export function moveTaskAction(
  tasks: Task[],
  taskId: string,
  status: TaskStatus
): { tasks: Task[]; task: Task | null } {
  return updateTaskAction(tasks, { taskId, status });
}

export function assignUserToTaskAction(
  tasks: Task[],
  taskId: string,
  userId: string
): { tasks: Task[]; task: Task | null } {
  return updateTaskAction(tasks, { taskId, userId });
}

export function assignComplexityToTaskAction(
  tasks: Task[],
  taskId: string,
  complexity: number
): { tasks: Task[]; task: Task | null } {
  return updateTaskAction(tasks, { taskId, complexity });
}

export function createComprehensiveTasksAction(
  tasks: Task[],
  taskDescriptions: CreateTaskParams[]
): { tasks: Task[]; createdTasks: Task[] } {
  let currentTasks = [...tasks];
  const createdTasks: Task[] = [];

  for (const params of taskDescriptions) {
    const result = createTaskAction(currentTasks, params);
    currentTasks = result.tasks;
    createdTasks.push(result.task);
  }

  return {
    tasks: currentTasks,
    createdTasks,
  };
}
