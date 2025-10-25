'use client';

import { useState, useEffect } from 'react';
import { Task, User } from '@/types';
import { users } from '@/data/users';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: Partial<Task>) => void;
  task?: Task;
}

export default function TaskModal({ isOpen, onClose, onSave, task }: TaskModalProps) {
  const [description, setDescription] = useState('');
  const [complexity, setComplexity] = useState<string>('');
  const [selectedUserId, setSelectedUserId] = useState<string>('');

  useEffect(() => {
    if (task) {
      setDescription(task.description);
      setComplexity(task.complexity?.toString() || '');
      setSelectedUserId(task.assignedUser?.id || '');
    } else {
      setDescription('');
      setComplexity('');
      setSelectedUserId('');
    }
  }, [task, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const selectedUser = selectedUserId ? users.find(u => u.id === selectedUserId) : undefined;

    const taskData: Partial<Task> = {
      description,
      complexity: complexity ? parseInt(complexity) : undefined,
      assignedUser: selectedUser,
    };

    if (task) {
      taskData.id = task.id;
      taskData.status = task.status;
    }

    onSave(taskData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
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
                  {user.name} {user.lastname} ({user.specialty.join(', ')}) - {user.years_experience} years
                </option>
              ))}
            </select>
          </div>

          <div className="mb-6">
            <label htmlFor="complexity" className="block text-sm font-medium text-gray-700 mb-2">
              Complexity (optional)
            </label>
            <input
              id="complexity"
              type="number"
              min="1"
              max="10"
              value={complexity}
              onChange={(e) => setComplexity(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter complexity (1-10)..."
            />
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
