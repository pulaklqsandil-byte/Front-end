import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../state/ThemeContext.jsx';

export const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();
  return (
    <button type="button" onClick={toggleTheme} className="relative flex h-10 w-[76px] items-center rounded-full border border-slate-200 bg-slate-100 p-1 transition dark:border-slate-700 dark:bg-slate-800" aria-label="Toggle color theme">
      <motion.span layout className="grid h-8 w-8 place-items-center rounded-full bg-white text-gold shadow-sm dark:bg-slate-950" animate={{ x: isDark ? 34 : 0 }}>
        {isDark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
      </motion.span>
    </button>
  );
};
