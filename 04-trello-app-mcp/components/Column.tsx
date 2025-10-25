import { Task, TaskStatus } from '@/types';
import TaskCard from './TaskCard';

interface ColumnProps {
  title: string;
  status: TaskStatus;
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDragStart: (e: React.DragEvent, task: Task) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, status: TaskStatus) => void;
}

export default function Column({
  title,
  status,
  tasks,
  onEdit,
  onDragStart,
  onDragOver,
  onDrop,
}: ColumnProps) {
  return (
    <div className="bg-gray-50 rounded-lg p-4 flex flex-col h-full overflow-hidden">
      <h2 className="text-lg font-semibold mb-4 text-gray-800 border-b pb-2 flex-shrink-0">
        {title}
        <span className="ml-2 text-sm text-gray-500 font-normal">({tasks.length})</span>
      </h2>

      <div
        className="flex-1 overflow-y-auto space-y-3 pb-4"
        onDragOver={onDragOver}
        onDrop={(e) => onDrop(e, status)}
      >
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onEdit={onEdit} onDragStart={onDragStart} />
        ))}

        {tasks.length === 0 && (
          <div className="flex items-center justify-center h-32 text-gray-400 text-sm">
            Drop tasks here
          </div>
        )}
      </div>
    </div>
  );
}
