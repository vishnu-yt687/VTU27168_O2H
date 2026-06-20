import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Moon, Sun, CheckSquare, LogOut } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(false);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white dark:bg-slate-800 shadow-sm border-b border-slate-200 dark:border-slate-700 sticky top-0 z-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="bg-emerald-500 rounded p-1 mr-2 flex items-center justify-center">
              <CheckSquare className="h-5 w-5 text-white stroke-[2.5]" />
            </div>
            <Link to="/" className="text-xl font-extrabold tracking-tight text-primary dark:text-indigo-400">
              TaskManager
            </Link>
          </div>
          <div className="flex items-center space-x-3">
            {user && <span className="text-sm font-semibold text-slate-600 dark:text-slate-300 hidden sm:block mr-2">Hi, {user.username}</span>}
            
            <Link 
              to="/" 
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${location.pathname === '/' ? 'bg-indigo-100 text-primary dark:bg-indigo-900/40 dark:text-indigo-300' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700'}`}
            >
              Dashboard
            </Link>
            
            <Link 
              to="/add" 
              className="px-4 py-2 rounded-lg bg-primary hover:bg-primaryHover text-white text-sm font-bold transition-colors flex items-center shadow-md shadow-primary/20"
            >
              + Add Task
            </Link>
            
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors focus:outline-none"
            >
              {darkMode ? <Sun className="h-5 w-5 text-amber-500 fill-amber-500/20" /> : <Moon className="h-5 w-5 text-amber-500 fill-amber-500/20" />}
            </button>
            
            <button
              onClick={handleLogout}
              title="Logout"
              className="p-2 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors focus:outline-none"
            >
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
