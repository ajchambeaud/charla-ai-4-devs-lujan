import { taskStore } from '@/lib/taskStore';
import { NextResponse } from 'next/server';

export async function GET() {
  const tasks = taskStore.getTasks();
  console.log('📋 GET /api/tasks - returning', tasks.length, 'tasks');
  console.log('📋 Tasks data:', JSON.stringify(tasks, null, 2));
  return NextResponse.json({ tasks });
}

export async function DELETE() {
  console.log('🗑️ DELETE /api/tasks - clearing all tasks');
  taskStore.clearAllTasks();
  return NextResponse.json({ success: true, message: 'All tasks cleared' });
}
