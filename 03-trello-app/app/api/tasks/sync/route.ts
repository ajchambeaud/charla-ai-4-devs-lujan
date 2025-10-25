import { taskStore } from '@/lib/taskStore';
import { Task } from '@/types';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const { tasks }: { tasks: Task[] } = await req.json();
  taskStore.setTasks(tasks);
  return NextResponse.json({ success: true });
}
