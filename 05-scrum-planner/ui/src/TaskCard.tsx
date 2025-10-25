import { Task, User } from './types';

interface TaskCardProps {
  task: Task;
  parentTask?: Task;
  users: User[];
  onEdit: (task: Task) => void;
  onDragStart: (e: React.DragEvent, task: Task) => void;
}

export default function TaskCard({ task, parentTask, users, onEdit, onDragStart }: TaskCardProps) {
  const assignedUser = users.find(u => u.id === task.assignedUserId);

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

      {parentTask && (
        <div className="mb-2 pb-2 border-b border-gray-200">
          <span className="text-xs font-semibold text-purple-600 bg-purple-50 px-2 py-1 rounded inline-block">
            Subtask of: {parentTask.description.substring(0, 30)}...
          </span>
        </div>
      )}

      <div className="flex-1 pr-6 mb-3">
        <p className="text-sm text-gray-800 whitespace-pre-wrap break-words">{task.description}</p>
      </div>

      <div className="flex items-center gap-2 mt-auto flex-wrap">
        {task.priority !== undefined && task.priority !== null && (
          <div className="flex items-center gap-1">
            <span className="text-xs font-semibold text-orange-600 bg-orange-50 px-2 py-1 rounded">
              P{task.priority}
            </span>
          </div>
        )}

        {task.complexity !== undefined && task.complexity !== null && (
          <div className="flex items-center gap-1">
            <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded">
              C{task.complexity}
            </span>
          </div>
        )}

        {assignedUser && (
          <div
            className="ml-auto w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xs font-semibold"
            title={`${assignedUser.name} - ${assignedUser.specialty.join(', ')} - ${assignedUser.years_experience} years`}
          >
            {assignedUser.initials}
          </div>
        )}
      </div>
    </div>
  );
}
