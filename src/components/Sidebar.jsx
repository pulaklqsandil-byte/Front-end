import { motion } from 'framer-motion';
import { PiggyBank } from 'lucide-react';
import { FiBarChart2, FiCreditCard, FiFileText, FiHome, FiPieChart, FiSettings, FiShield, FiTarget, FiUser } from 'react-icons/fi';
import { NavLink } from 'react-router-dom';

const items = [
  { to: '/dashboard', label: 'Dashboard', icon: FiHome },
  { to: '/transactions', label: 'Transactions', icon: FiCreditCard },
  { to: '/budgets', label: 'Budgets', icon: FiPieChart },
  { to: '/insights', label: 'Insights', icon: FiBarChart2 },
  { to: '/goals', label: 'Goals', icon: FiTarget },
  { to: '/reports', label: 'Reports', icon: FiFileText },
  { to: '/settings', label: 'Settings', icon: FiSettings },
  { to: '/profile', label: 'Profile', icon: FiUser },
  { to: '/admin', label: 'Admin', icon: FiShield }
];

export const Sidebar = ({ mobileOpen, onClose }) => (
  <>
    <div className={`fixed inset-0 z-30 bg-slate-950/50 backdrop-blur-sm transition lg:hidden ${mobileOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}`} onClick={onClose} />
    <aside className={`fixed left-0 top-0 z-40 flex h-screen w-[280px] flex-col border-r border-slate-200 bg-white px-4 py-5 shadow-xl transition-transform duration-300 dark:border-slate-800 dark:bg-slate-950 md:w-[240px] xl:w-[280px] lg:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="flex items-center gap-3 px-2">
        <span className="grid h-11 w-11 place-items-center rounded-md bg-slate-950 text-gold dark:bg-gold dark:text-slate-950"><PiggyBank className="h-6 w-6" /></span>
        <div>
          <p className="text-sm font-bold text-slate-950 dark:text-white">Finance Autopilot</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">Private wealth desk</p>
        </div>
      </div>
      <nav className="mt-8 space-y-1">
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} onClick={onClose} className={({ isActive }) => `group relative flex items-center gap-3 rounded-md border px-3 py-3 text-sm font-semibold transition ${isActive ? 'border-gold/40 bg-gradient-to-r from-gold/20 to-teal/10 text-slate-950 shadow-sm dark:text-white' : 'border-transparent text-slate-600 hover:border-slate-200 hover:bg-slate-50 hover:text-slate-950 dark:text-slate-400 dark:hover:border-slate-800 dark:hover:bg-slate-900 dark:hover:text-white'}`}>
            {({ isActive }) => (
              <>
                {isActive && <motion.span layoutId="activeNav" className="absolute inset-y-2 left-0 w-1 rounded-r-full bg-gold" />}
                <Icon className="h-5 w-5 shrink-0" />
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto rounded-md border border-gold/30 bg-gradient-to-br from-gold/15 to-teal/10 p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Portfolio pulse</p>
        <p className="mt-2 text-sm font-bold text-slate-950 dark:text-white">Budget, goals, and insights stay in sync.</p>
      </div>
    </aside>
  </>
);
