import React, { useState, useEffect, useCallback } from 'react';
import { getTasks, updateTaskStatus, deleteTask, getTaskStats } from '../services/api';
import TaskCard from '../components/TaskCard';
import { Loader2, Search, Zap, Check, Clock } from 'lucide-react';

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, completed: 0 });
  const [loading, setLoading] = useState(true);
  
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 6;

  const fetchDashboardData = useCallback(async () => {
    setLoading(true);
    try {
      // If a filter is active, pass it as search text. 
      // This is a quick workaround assuming our API matches search against status.
      const searchQuery = activeFilter === 'All' ? search : activeFilter;
      
      const [tasksData, statsData] = await Promise.all([
        getTasks({ search: searchQuery, sort, page, limit }),
        getTaskStats()
      ]);
      setTasks(tasksData.tasks);
      setTotalPages(tasksData.totalPages);
      setStats(statsData);
    } catch (error) {
      console.error('Error fetching dashboard data', error);
    } finally {
      setLoading(false);
    }
  }, [search, activeFilter, sort, page, limit]);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  const handleComplete = async (id) => {
    try {
      await updateTaskStatus(id, 'Completed');
      fetchDashboardData();
    } catch (error) {
      console.error('Error completing task', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      fetchDashboardData();
    } catch (error) {
      console.error('Error deleting task', error);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2">Dashboard</h1>
        <p className="text-slate-500 dark:text-slate-400 font-medium">Manage and track all your project tasks</p>
      </div>

      {/* Stat Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {/* Total */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-5 shadow-sm border border-slate-100 dark:border-slate-700 border-l-4 border-l-primary flex flex-col justify-center">
          <p className="text-3xl font-extrabold text-slate-900 dark:text-white leading-none mb-1">{stats.total}</p>
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total</p>
        </div>
        
        {/* Pending */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-5 shadow-sm border border-slate-100 dark:border-slate-700 border-l-4 border-l-amber-500 flex flex-col justify-center">
          <p className="text-3xl font-extrabold text-slate-900 dark:text-white leading-none mb-1">{stats.pending}</p>
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Pending</p>
        </div>

        {/* In Progress */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-5 shadow-sm border border-slate-100 dark:border-slate-700 border-l-4 border-l-blue-500 flex flex-col justify-center">
          <p className="text-3xl font-extrabold text-slate-900 dark:text-white leading-none mb-1">-</p>
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">In Progress</p>
        </div>

        {/* Completed */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-5 shadow-sm border border-slate-100 dark:border-slate-700 border-l-4 border-l-emerald-500 flex flex-col justify-center">
          <p className="text-3xl font-extrabold text-slate-900 dark:text-white leading-none mb-1">{stats.completed}</p>
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Completed</p>
        </div>
      </div>

      {/* Filter Pills Row */}
      <div className="flex flex-wrap items-center gap-3 mb-8">
        <button 
          onClick={() => { setActiveFilter('All'); setPage(1); }}
          className={`flex items-center px-4 py-2 rounded-full text-sm font-bold transition-colors ${activeFilter === 'All' ? 'bg-primary text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300'}`}
        >
          All Tasks <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${activeFilter === 'All' ? 'bg-white/20' : 'bg-slate-100 text-slate-500 dark:bg-slate-700'}`}>{stats.total}</span>
        </button>
        <button 
          onClick={() => { setActiveFilter('Pending'); setPage(1); }}
          className={`flex items-center px-4 py-2 rounded-full text-sm font-bold transition-colors ${activeFilter === 'Pending' ? 'bg-amber-500 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300'}`}
        >
          <Clock className={`w-4 h-4 mr-1.5 ${activeFilter === 'Pending' ? 'text-white' : 'text-slate-400'}`} />
          Pending <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${activeFilter === 'Pending' ? 'bg-white/20' : 'bg-slate-100 text-slate-500 dark:bg-slate-700'}`}>{stats.pending}</span>
        </button>
        <button 
          onClick={() => { setActiveFilter('In Progress'); setPage(1); }}
          className={`flex items-center px-4 py-2 rounded-full text-sm font-bold transition-colors ${activeFilter === 'In Progress' ? 'bg-blue-500 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300'}`}
        >
          <Zap className={`w-4 h-4 mr-1.5 ${activeFilter === 'In Progress' ? 'text-white' : 'text-amber-500'}`} />
          In Progress <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${activeFilter === 'In Progress' ? 'bg-white/20' : 'bg-slate-100 text-slate-500 dark:bg-slate-700'}`}>-</span>
        </button>
        <button 
          onClick={() => { setActiveFilter('Completed'); setPage(1); }}
          className={`flex items-center px-4 py-2 rounded-full text-sm font-bold transition-colors ${activeFilter === 'Completed' ? 'bg-emerald-500 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300'}`}
        >
          <Check className={`w-4 h-4 mr-1.5 ${activeFilter === 'Completed' ? 'text-white' : 'text-emerald-500'}`} />
          Completed <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${activeFilter === 'Completed' ? 'bg-white/20' : 'bg-slate-100 text-slate-500 dark:bg-slate-700'}`}>{stats.completed}</span>
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : tasks.length === 0 ? (
        <div className="bg-white dark:bg-slate-800 rounded-2xl py-16 flex flex-col items-center justify-center border border-slate-100 dark:border-slate-700">
          <p className="text-slate-500 dark:text-slate-400 font-medium">No tasks found matching this criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onComplete={handleComplete}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-8 flex justify-center items-center space-x-4">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-4 py-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 disabled:opacity-50 text-slate-600 dark:text-slate-300 font-semibold"
          >
            Prev
          </button>
          <span className="text-sm font-bold text-slate-500 dark:text-slate-400">
            {page} / {totalPages}
          </span>
          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-4 py-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 disabled:opacity-50 text-slate-600 dark:text-slate-300 font-semibold"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
