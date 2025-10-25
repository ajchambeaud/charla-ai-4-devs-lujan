import { useState, useEffect } from 'react';
import { Task, TaskStatus, User } from './types';
import Column from './Column';
import TaskModal from './TaskModal';

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>();
  const [draggedTask, setDraggedTask] = useState<Task | null>(null);

  // Fetch users on mount
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('/api/users');
        const data = await response.json();
        setUsers(data);
      } catch (error) {
        console.error('Failed to fetch users:', error);
      }
    };

    fetchUsers();
  }, []);

  // Poll for task updates from backend
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await fetch('/api/tasks');
        const data = await response.json();
        setTasks(data);
      } catch (error) {
        console.error('Failed to fetch tasks:', error);
      }
    };

    // Initial fetch
    fetchTasks();

    // Poll every 2 seconds
    const interval = setInterval(fetchTasks, 2000);

    return () => clearInterval(interval);
  }, []);

  const handleCreateTask = () => {
    setEditingTask(undefined);
    setIsModalOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleSaveTask = async (taskData: Partial<Task>) => {
    try {
      if (editingTask) {
        // Update existing task
        await fetch(`/api/tasks/${editingTask.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(taskData),
        });
      } else {
        // Create new task
        await fetch('/api/tasks', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(taskData),
        });
      }
      // Tasks will be refreshed by polling
    } catch (error) {
      console.error('Failed to save task:', error);
      alert('Failed to save task. Please try again.');
    }
  };

  const handleDragStart = (e: React.DragEvent, task: Task) => {
    setDraggedTask(task);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = async (e: React.DragEvent, newStatus: TaskStatus) => {
    e.preventDefault();

    if (draggedTask && draggedTask.status !== newStatus) {
      try {
        await fetch(`/api/tasks/${draggedTask.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: newStatus }),
        });
        // Tasks will be refreshed by polling
      } catch (error) {
        console.error('Failed to move task:', error);
        alert('Failed to move task. Please try again.');
      }
    }

    setDraggedTask(null);
  };

  const handleClearAllTasks = async () => {
    if (tasks.length === 0) {
      alert('No tasks to clear');
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete all ${tasks.length} tasks? This action cannot be undone.`
    );

    if (confirmed) {
      try {
        // Delete all tasks
        await Promise.all(tasks.map(task =>
          fetch(`/api/tasks/${task.id}`, { method: 'DELETE' })
        ));
        // Tasks will be refreshed by polling
      } catch (error) {
        console.error('Failed to clear tasks:', error);
        alert('Failed to clear tasks. Please try again.');
      }
    }
  };

  const columns: { title: string; status: TaskStatus }[] = [
    { title: 'Backlog', status: 'backlog' },
    { title: 'Sprint', status: 'sprint' },
    { title: 'In Progress', status: 'in progress' },
    { title: 'Done', status: 'done' },
  ];

  return (
    <div className="h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="h-full max-w-[1800px] mx-auto flex flex-col">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-4xl font-bold text-gray-800">Scrum Planner</h1>
            <p className="text-sm text-gray-600 mt-1">Agile task management board</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleClearAllTasks}
              className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-lg shadow-lg transition-colors flex items-center gap-2"
              title="Clear all tasks"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              Clear All
            </button>
            <button
              onClick={handleCreateTask}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg shadow-lg transition-colors flex items-center gap-2"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                  clipRule="evenodd"
                />
              </svg>
              Create Task
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 flex-1 overflow-hidden">
          {columns.map((column) => (
            <Column
              key={column.status}
              title={column.title}
              status={column.status}
              tasks={tasks.filter(t => t.status === column.status)}
              allTasks={tasks}
              users={users}
              onEdit={handleEditTask}
              onDragStart={handleDragStart}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
            />
          ))}
        </div>
      </div>

      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTask}
        task={editingTask}
        users={users}
        allTasks={tasks}
      />
    </div>
  );
}
