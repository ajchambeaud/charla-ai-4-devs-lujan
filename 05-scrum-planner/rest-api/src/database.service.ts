import { Injectable, OnModuleInit } from '@nestjs/common';
import Database from 'better-sqlite3';
import { Task } from './types';

@Injectable()
export class DatabaseService implements OnModuleInit {
  private db: Database.Database;

  onModuleInit() {
    this.db = new Database('tasks.db');
    this.initDatabase();
  }

  private initDatabase() {
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS tasks (
        id TEXT PRIMARY KEY,
        description TEXT NOT NULL,
        complexity INTEGER,
        priority INTEGER,
        parentId TEXT,
        status TEXT NOT NULL,
        assignedUserId TEXT
      )
    `);
  }

  getAllTasks(): Task[] {
    const rows = this.db.prepare('SELECT * FROM tasks').all();
    return rows.map(this.rowToTask);
  }

  getTaskById(id: string): Task | undefined {
    const row = this.db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
    return row ? this.rowToTask(row) : undefined;
  }

  createTask(task: Task): Task {
    const stmt = this.db.prepare(`
      INSERT INTO tasks (id, description, complexity, priority, parentId, status, assignedUserId)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    stmt.run(
      task.id,
      task.description,
      task.complexity,
      task.priority,
      task.parentId,
      task.status,
      task.assignedUserId
    );
    return task;
  }

  updateTask(id: string, updates: Partial<Task>): Task | undefined {
    const existing = this.getTaskById(id);
    if (!existing) return undefined;

    const updated = { ...existing, ...updates, id };
    const stmt = this.db.prepare(`
      UPDATE tasks
      SET description = ?, complexity = ?, priority = ?, parentId = ?, status = ?, assignedUserId = ?
      WHERE id = ?
    `);
    stmt.run(
      updated.description,
      updated.complexity,
      updated.priority,
      updated.parentId,
      updated.status,
      updated.assignedUserId,
      id
    );
    return updated;
  }

  deleteTask(id: string): boolean {
    const stmt = this.db.prepare('DELETE FROM tasks WHERE id = ?');
    const result = stmt.run(id);
    return result.changes > 0;
  }

  private rowToTask(row: any): Task {
    return {
      id: row.id,
      description: row.description,
      complexity: row.complexity,
      priority: row.priority,
      parentId: row.parentId,
      status: row.status,
      assignedUserId: row.assignedUserId,
    };
  }
}
