import { Bell, LogOut, Menu } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useAsync } from '../hooks/useAsync.js';
import { api } from '../lib/api.js';
import { useAuth } from '../state/AuthContext.jsx';
import { ThemeToggle } from './ThemeToggle.jsx';
import { Button } from './ui/Button.jsx';

const titles = {
  '/dashboard': 'Dashboard',
  '/transactions': 'Transactions',
  '/budgets': 'Budgets',
  '/insights': 'Insights',
  '/goals': 'Goals',
  '/reports': 'Reports',
  '/settings': 'Settings',
  '/profile': 'Profile',
  '/admin': 'Admin'
};

export const Navbar = ({ onMenu }) => {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const loadNotifications = useCallback(() => api.request('/dashboard'), []);
  const { data } = useAsync(loadNotifications);
  const notifications = data?.insights || [];

  useEffect(() => {
    const closeMenu = (event) => {
      if (!menuRef.current?.contains(event.target)) setOpen(false);
    };

    document.addEventListener('mousedown', closeMenu);
    return () => document.removeEventListener('mousedown', closeMenu);
  }, []);

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/85 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80">
      <div className="flex min-h-[72px] items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <Button variant="secondary" className="h-10 w-10 p-0 lg:hidden" onClick={onMenu} aria-label="Open sidebar"><Menu className="h-5 w-5" /></Button>
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Personal Finance Autopilot</p>
            <h1 className="truncate text-xl font-bold text-slate-950 dark:text-white">{titles[pathname] || 'Dashboard'}</h1>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <div className="relative" ref={menuRef}>
            <Button variant="secondary" className="h-10 w-10 p-0" onClick={() => setOpen((value) => !value)} aria-label="Notifications" aria-expanded={open}>
              <Bell className="h-4 w-4" />
              {notifications.length > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-danger px-1 text-[10px] font-bold leading-none text-white">{notifications.length}</span>}
            </Button>
            {open && (
              <div className="absolute right-0 mt-3 w-[calc(100vw-2rem)] max-w-80 overflow-hidden rounded-md border border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-slate-900">
                <div className="border-b border-slate-100 px-4 py-3 dark:border-slate-800">
                  <p className="text-sm font-bold text-slate-950 dark:text-white">Notifications</p>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.length ? notifications.map((item, index) => (
                    <div key={`${item.type}-${item.message}-${index}`} className="border-b border-slate-100 px-4 py-3 text-sm last:border-0 dark:border-slate-800">
                      <p className="font-semibold capitalize text-slate-950 dark:text-white">{item.type}</p>
                      <p className="mt-1 text-slate-600 dark:text-slate-300">{item.message}</p>
                    </div>
                  )) : <p className="px-4 py-6 text-sm text-slate-500 dark:text-slate-400">No notifications yet.</p>}
                </div>
              </div>
            )}
          </div>
          <div className="hidden text-right md:block">
            <p className="text-sm font-bold text-slate-950 dark:text-white">{user?.name}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Account owner</p>
          </div>
          <Button variant="secondary" className="h-10 w-10 p-0" onClick={logout} aria-label="Logout"><LogOut className="h-4 w-4" /></Button>
        </div>
      </div>
    </header>
  );
};
