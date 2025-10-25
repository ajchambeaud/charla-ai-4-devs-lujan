import { Task, TaskStatus, User } from './types';
import TaskCard from './TaskCard';

interface ColumnProps {
  title: string;
  status: TaskStatus;
  tasks: Task[];
  allTasks: Task[];
  users: User[];
  onEdit: (task: Task) => void;
  onDragStart: (e: React.DragEvent, task: Task) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, status: TaskStatus) => void;
}

export default function Column({
  title,
  status,
  tasks,
  allTasks,
  users,
  onEdit,
  onDragStart,
  onDragOver,
  onDrop,
}: ColumnProps) {
  // Filter out parent tasks that have subtasks
  const visibleTasks = tasks.filter(task => {
    const hasSubtasks = allTasks.some(t => t.parentId === task.id);
    return !hasSubtasks;
  });

  // Sort by priority (low numbers first, nulls last)
  const sortedTasks = [...visibleTasks].sort((a, b) => {
    if (a.priority === null || a.priority === undefined) return 1;
    if (b.priority === null || b.priority === undefined) return -1;
    return a.priority - b.priority;
  });

  return (
    <div className="bg-gray-50 rounded-lg p-4 flex flex-col h-full overflow-hidden">
      <h2 className="text-lg font-semibold mb-4 text-gray-800 border-b pb-2 flex-shrink-0">
        {title}
        <span className="ml-2 text-sm text-gray-500 font-normal">({sortedTasks.length})</span>
      </h2>

      <div
        className="flex-1 overflow-y-auto space-y-3 pb-4"
        onDragOver={onDragOver}
        onDrop={(e) => onDrop(e, status)}
      >
        {sortedTasks.map((task) => {
          const parentTask = task.parentId ? allTasks.find(t => t.id === task.parentId) : undefined;
          return (
            <TaskCard
              key={task.id}
              task={task}
              parentTask={parentTask}
              users={users}
              onEdit={onEdit}
              onDragStart={onDragStart}
            />
          );
        })}

        {sortedTasks.length === 0 && (
          <div className="flex items-center justify-center h-32 text-gray-400 text-sm">
            Drop tasks here
          </div>
        )}
      </div>
    </div>
  );
}
