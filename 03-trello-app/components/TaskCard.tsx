import { Task } from '@/types';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDragStart: (e: React.DragEvent, task: Task) => void;
}

export default function TaskCard({ task, onEdit, onDragStart }: TaskCardProps) {
  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, task)}
      className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow cursor-move relative group flex flex-col min-h-[120px]"
    >
      <button
        onClick={() => onEdit(task)}
        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-gray-100 rounded"
        title="Edit task"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4 text-gray-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
          />
        </svg>
      </button>

      <div className="flex-1 pr-6 mb-3">
        <p className="text-sm text-gray-800 whitespace-pre-wrap break-words">{task.description}</p>
      </div>

      <div className="flex items-center justify-between mt-auto">
        {task.complexity !== undefined && (
          <div className="flex items-center gap-1">
            <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded">
              {task.complexity}
            </span>
          </div>
        )}

        {task.assignedUser && (
          <div
            className="ml-auto w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xs font-semibold"
            title={`${task.assignedUser.name} ${task.assignedUser.lastname}`}
          >
            {task.assignedUser.initials}
          </div>
        )}
      </div>
    </div>
  );
}
