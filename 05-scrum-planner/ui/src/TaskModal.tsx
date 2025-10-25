import { useState, useEffect } from 'react';
import { Task, User } from './types';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: Partial<Task>) => void;
  task?: Task;
  users: User[];
  allTasks: Task[];
}

export default function TaskModal({ isOpen, onClose, onSave, task, users, allTasks }: TaskModalProps) {
  const [description, setDescription] = useState('');
  const [complexity, setComplexity] = useState<string>('');
  const [priority, setPriority] = useState<string>('');
  const [selectedUserId, setSelectedUserId] = useState<string>('');
  const [parentId, setParentId] = useState<string>('');

  useEffect(() => {
    if (task) {
      setDescription(task.description);
      setComplexity(task.complexity?.toString() || '');
      setPriority(task.priority?.toString() || '');
      setSelectedUserId(task.assignedUserId || '');
      setParentId(task.parentId || '');
    } else {
      setDescription('');
      setComplexity('');
      setPriority('');
      setSelectedUserId('');
      setParentId('');
    }
  }, [task, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const taskData: Partial<Task> = {
      description,
      complexity: complexity ? parseInt(complexity) : null,
      priority: priority ? parseInt(priority) : null,
      assignedUserId: selectedUserId || null,
      parentId: parentId || null,
    };

    if (task) {
      taskData.id = task.id;
      taskData.status = task.status;
    }

    onSave(taskData);
    onClose();
  };

  if (!isOpen) return null;

  // Filter out the current task from parent options (can't be its own parent)
  const potentialParents = allTasks.filter(t => t.id !== task?.id);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">
          {task ? 'Edit Task' : 'Create Task'}
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Description *
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter task description..."
            />
          </div>

          <div className="mb-4">
            <label htmlFor="priority" className="block text-sm font-medium text-gray-700 mb-2">
              Priority (1-5, optional)
            </label>
            <input
              id="priority"
              type="number"
              min="1"
              max="5"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter priority (1=highest)..."
            />
          </div>

          <div className="mb-4">
            <label htmlFor="complexity" className="block text-sm font-medium text-gray-700 mb-2">
              Complexity (1-8, optional)
            </label>
            <input
              id="complexity"
              type="number"
              min="1"
              max="8"
              value={complexity}
              onChange={(e) => setComplexity(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter complexity (1-8)..."
            />
          </div>

          <div className="mb-4">
            <label htmlFor="parent" className="block text-sm font-medium text-gray-700 mb-2">
              Parent Task (optional)
            </label>
            <select
              id="parent"
              value={parentId}
              onChange={(e) => setParentId(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">-- No parent (standalone task) --</option>
              {potentialParents.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.description.substring(0, 50)}{t.description.length > 50 ? '...' : ''}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-4">
            <label htmlFor="user" className="block text-sm font-medium text-gray-700 mb-2">
              Assigned User (optional)
            </label>
            <select
              id="user"
              value={selectedUserId}
              onChange={(e) => setSelectedUserId(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">-- Select a user --</option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name} ({user.specialty.join(', ')}) - {user.years_experience} years
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-3 justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors"
            >
              {task ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
