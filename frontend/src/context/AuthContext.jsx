import React, { createContext, useState, useEffect, useRef, useCallback } from 'react';

export const AuthContext = createContext();

const INACTIVITY_TIMEOUT = 10 * 60 * 1000; // 10 minutes in ms
const WARNING_BEFORE = 60 * 1000;           // Show warning 1 minute before logout

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [showWarning, setShowWarning] = useState(false);

  const logoutTimer = useRef(null);
  const warningTimer = useRef(null);

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
    setShowWarning(false);
    localStorage.removeItem('token');
    clearTimeout(logoutTimer.current);
    clearTimeout(warningTimer.current);
  }, []);

  const resetTimers = useCallback(() => {
    // If user is not logged in, do nothing
    if (!localStorage.getItem('token')) return;

    setShowWarning(false);
    clearTimeout(logoutTimer.current);
    clearTimeout(warningTimer.current);

    // Show warning 1 minute before auto-logout
    warningTimer.current = setTimeout(() => {
      setShowWarning(true);
    }, INACTIVITY_TIMEOUT - WARNING_BEFORE);

    // Auto-logout after 10 minutes of inactivity
    logoutTimer.current = setTimeout(() => {
      logout();
    }, INACTIVITY_TIMEOUT);
  }, [logout]);

  // Listen to all user activity events
  useEffect(() => {
    if (!token) return;

    const events = ['mousemove', 'mousedown', 'keydown', 'touchstart', 'scroll', 'click'];
    
    const handleActivity = () => resetTimers();

    events.forEach(event => window.addEventListener(event, handleActivity, { passive: true }));
    
    // Start timers on login
    resetTimers();

    return () => {
      events.forEach(event => window.removeEventListener(event, handleActivity));
      clearTimeout(logoutTimer.current);
      clearTimeout(warningTimer.current);
    };
  }, [token, resetTimers]);

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
      setUser(null);
    }
  }, [token]);

  const login = (userData, authToken) => {
    setUser(userData);
    setToken(authToken);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, resetTimers }}>
      {children}

      {/* Inactivity Warning Modal */}
      {showWarning && token && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-700 p-8 max-w-sm w-full mx-4 text-center">
            
            {/* Warning Icon */}
            <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 dark:bg-amber-900/30 rounded-full mb-5">
              <svg className="w-8 h-8 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
              </svg>
            </div>

            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mb-2">
              Session Expiring Soon
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 leading-relaxed">
              You've been inactive for 9 minutes. You will be automatically logged out in <span className="font-bold text-amber-500">1 minute</span>.
            </p>

            <div className="flex gap-3">
              <button
                onClick={logout}
                className="flex-1 py-3 rounded-xl border-2 border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 font-bold text-sm hover:border-red-300 hover:text-red-500 transition-all"
              >
                Logout Now
              </button>
              <button
                onClick={resetTimers}
                className="flex-1 py-3 rounded-xl bg-primary hover:bg-primaryHover text-white font-bold text-sm shadow-lg shadow-primary/30 transition-all"
              >
                Stay Logged In
              </button>
            </div>
          </div>
        </div>
      )}
    </AuthContext.Provider>
  );
};
