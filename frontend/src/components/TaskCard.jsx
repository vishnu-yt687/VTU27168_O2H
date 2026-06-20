import React from 'react';
import { Calendar, Check, Trash2, Zap } from 'lucide-react';

export default function TaskCard({ task, onComplete, onDelete }) {
  const isCompleted = task.status === 'Completed';
  const isPending = task.status === 'Pending';
  const isInProgress = task.status === 'In Progress';

  return (
    <div className={`bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700 transition-all hover:shadow-md ${isCompleted ? 'opacity-70' : ''}`}>
      
      <div className="flex justify-between items-start mb-4">
        <h3 className={`text-lg font-bold text-slate-900 dark:text-white ${isCompleted ? 'line-through text-slate-500 dark:text-slate-400' : ''}`}>
          {task.title}
        </h3>
        
        {/* Status Pill */}
        <div className={`flex items-center px-3 py-1 rounded-full text-xs font-bold ${
          isCompleted ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
          isInProgress ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
          'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
        }`}>
          {isCompleted && <Check className="w-3 h-3 mr-1" />}
          {isInProgress && <Zap className="w-3 h-3 mr-1" />}
          {!isCompleted && !isInProgress && <span className="w-1.5 h-1.5 rounded-full bg-slate-400 mr-1.5"></span>}
          {task.status}
        </div>
      </div>
      
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-8 line-clamp-2 leading-relaxed">
        {task.description}
      </p>
      
      <div className="flex items-center justify-between mt-auto border-t border-slate-100 dark:border-slate-700 pt-4">
        <div className="flex items-center text-xs font-semibold text-slate-400 dark:text-slate-500">
          <Calendar className="w-4 h-4 mr-1.5 text-primary" />
          {new Date(task.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
        </div>
        
        <div className="flex space-x-2">
          {!isCompleted && (
            <button
              onClick={() => onComplete(task.id)}
              className="flex items-center px-4 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold rounded-md transition-colors"
            >
              <Check className="w-3 h-3 mr-1 stroke-[3]" /> Complete
            </button>
          )}
          <button
            onClick={() => onDelete(task.id)}
            className="flex items-center px-4 py-1.5 bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold rounded-md transition-colors"
          >
            <Trash2 className="w-3 h-3 mr-1 stroke-[2.5]" /> Delete
          </button>
        </div>
      </div>
    </div>
  );
}
