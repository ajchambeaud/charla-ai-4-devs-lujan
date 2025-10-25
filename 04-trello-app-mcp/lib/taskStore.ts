import { Task } from '@/types';
import Database from 'better-sqlite3';
import path from 'path';

/**
 * SQLite-based task store for server-side persistence
 */
class TaskStore {
  private db: Database.Database;

  constructor() {
    // Create database in the project root
    const dbPath = path.join(process.cwd(), 'tasks.db');
    this.db = new Database(dbPath);

    // Create tasks table if it doesn't exist
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS tasks (
        id TEXT PRIMARY KEY,
        description TEXT NOT NULL,
        complexity INTEGER,
        assignedUser TEXT,
        status TEXT NOT NULL
      )
    `);
  }

  getTasks(): Task[] {
    const rows = this.db.prepare('SELECT * FROM tasks').all() as Array<{
      id: string;
      description: string;
      complexity: number | null;
      assignedUser: string | null;
      status: string;
    }>;

    return rows.map(row => ({
      id: row.id,
      description: row.description,
      complexity: row.complexity || undefined,
      assignedUser: row.assignedUser ? JSON.parse(row.assignedUser) : undefined,
      status: row.status as Task['status'],
    }));
  }

  setTasks(tasks: Task[]): void {
    // Clear existing tasks and insert new ones
    this.db.exec('DELETE FROM tasks');

    const insert = this.db.prepare(`
      INSERT INTO tasks (id, description, complexity, assignedUser, status)
      VALUES (?, ?, ?, ?, ?)
    `);

    const insertMany = this.db.transaction((tasks: Task[]) => {
      for (const task of tasks) {
        const assignedUserJson = task.assignedUser ? JSON.stringify(task.assignedUser) : null;

        insert.run(
          task.id,
          task.description,
          task.complexity || null,
          assignedUserJson,
          task.status
        );
      }
    });

    insertMany(tasks);
  }

  addTask(task: Task): void {
    const insert = this.db.prepare(`
      INSERT INTO tasks (id, description, complexity, assignedUser, status)
      VALUES (?, ?, ?, ?, ?)
    `);

    const assignedUserJson = task.assignedUser ? JSON.stringify(task.assignedUser) : null;

    insert.run(
      task.id,
      task.description,
      task.complexity || null,
      assignedUserJson,
      task.status
    );
  }

  updateTask(taskId: string, updates: Partial<Task>): Task | null {
    const current = this.db.prepare('SELECT * FROM tasks WHERE id = ?').get(taskId) as {
      id: string;
      description: string;
      complexity: number | null;
      assignedUser: string | null;
      status: string;
    } | undefined;

    if (!current) return null;

    const updated: Task = {
      id: current.id,
      description: updates.description ?? current.description,
      complexity: updates.complexity ?? current.complexity ?? undefined,
      assignedUser: updates.assignedUser ?? (current.assignedUser ? JSON.parse(current.assignedUser) : undefined),
      status: (updates.status ?? current.status) as Task['status'],
    };

    const update = this.db.prepare(`
      UPDATE tasks
      SET description = ?, complexity = ?, assignedUser = ?, status = ?
      WHERE id = ?
    `);

    update.run(
      updated.description,
      updated.complexity || null,
      updated.assignedUser ? JSON.stringify(updated.assignedUser) : null,
      updated.status,
      taskId
    );

    return updated;
  }

  deleteTask(taskId: string): boolean {
    const result = this.db.prepare('DELETE FROM tasks WHERE id = ?').run(taskId);
    return result.changes > 0;
  }

  clearAllTasks(): void {
    this.db.exec('DELETE FROM tasks');
  }
}

// Export a singleton instance
export const taskStore = new TaskStore();
