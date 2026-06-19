import React from 'react';
import { Check, Trash2, Clock } from 'lucide-react';

export default function TaskCard({ task, onComplete, onDelete }) {
  const isCompleted = task.status === 'Completed';

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-xl shadow-sm border ${isCompleted ? 'border-green-200 dark:border-green-900' : 'border-gray-200 dark:border-gray-700'} p-6 transition-all duration-200 hover:shadow-md`}>
      <div className="flex justify-between items-start">
        <h3 className={`text-lg font-semibold ${isCompleted ? 'text-gray-500 line-through' : 'text-gray-900 dark:text-white'}`}>
          {task.title}
        </h3>
        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${isCompleted ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'}`}>
          {task.status}
        </span>
      </div>
      <p className="mt-2 text-gray-600 dark:text-gray-300 text-sm line-clamp-3">
        {task.description}
      </p>
      <div className="mt-4 flex items-center text-xs text-gray-500 dark:text-gray-400">
        <Clock className="h-3 w-3 mr-1" />
        {new Date(task.created_at).toLocaleDateString()}
      </div>
      <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700 flex justify-end space-x-2">
        {!isCompleted && (
          <button
            onClick={() => onComplete(task.id)}
            className="flex items-center px-3 py-1.5 bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400 rounded-lg hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors text-sm font-medium"
          >
            <Check className="h-4 w-4 mr-1" /> Complete
          </button>
        )}
        <button
          onClick={() => onDelete(task.id)}
          className="flex items-center px-3 py-1.5 bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-400 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/50 transition-colors text-sm font-medium"
        >
          <Trash2 className="h-4 w-4 mr-1" /> Delete
        </button>
      </div>
    </div>
  );
}
