import { Controller, Get, Post, Put, Delete, Body, Param, HttpException, HttpStatus } from '@nestjs/common';
import { DatabaseService } from './database.service';
import { Task } from './types';
import { randomUUID } from 'crypto';
import { users } from './users';

@Controller('tasks')
export class TasksController {
  constructor(private db: DatabaseService) {}

  @Get()
  getAllTasks() {
    return this.db.getAllTasks();
  }

  @Get(':id')
  getTask(@Param('id') id: string) {
    const task = this.db.getTaskById(id);
    if (!task) {
      throw new HttpException('Task not found', HttpStatus.NOT_FOUND);
    }
    return task;
  }

  @Post()
  createTask(@Body() body: Partial<Task>) {
    if (!body.description) {
      throw new HttpException('Description is required', HttpStatus.BAD_REQUEST);
    }

    const task: Task = {
      id: randomUUID(),
      description: body.description,
      complexity: body.complexity ?? null,
      priority: body.priority ?? null,
      parentId: body.parentId ?? null,
      status: body.status || 'backlog',
      assignedUserId: body.assignedUserId ?? null,
    };

    return this.db.createTask(task);
  }

  @Put(':id')
  updateTask(@Param('id') id: string, @Body() body: Partial<Task>) {
    const updated = this.db.updateTask(id, body);
    if (!updated) {
      throw new HttpException('Task not found', HttpStatus.NOT_FOUND);
    }
    return updated;
  }

  @Delete(':id')
  deleteTask(@Param('id') id: string) {
    const deleted = this.db.deleteTask(id);
    if (!deleted) {
      throw new HttpException('Task not found', HttpStatus.NOT_FOUND);
    }
    return { message: 'Task deleted successfully' };
  }
}

@Controller('users')
export class UsersController {
  @Get()
  getAllUsers() {
    return users;
  }
}
