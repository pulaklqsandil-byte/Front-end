import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';
import { inr } from '../lib/format.js';

export const StatCard = ({ label, value, suffix = '', tone = 'default', icon: Icon, change = '+8.2%' }) => {
  const colors = {
    default: 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-100',
    income: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
    expense: 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
    savings: 'bg-gold/20 text-slate-900 dark:bg-gold/20 dark:text-gold',
    health: 'bg-teal/15 text-teal dark:text-teal'
  };
  return (
    <motion.article whileHover={{ y: -4 }} className="panel section-pad bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
        {Icon && <span className={`rounded-md p-2 ${colors[tone]}`}><Icon className="h-4 w-4" /></span>}
      </div>
      <p className="mt-3 text-2xl font-bold text-slate-950 dark:text-white">{typeof value === 'number' && !suffix ? inr(value) : value ?? 0}{suffix}</p>
      <p className="mt-3 inline-flex items-center gap-1 rounded-full bg-teal/10 px-2 py-1 text-xs font-bold text-teal"><TrendingUp className="h-3 w-3" />{change}</p>
    </motion.article>
  );
};
