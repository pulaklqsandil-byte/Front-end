import { motion } from 'framer-motion';

const variants = {
  primary: 'bg-gold text-slate-950 shadow-[0_10px_24px_rgba(212,175,55,0.25)] hover:bg-[#c49f2f]',
  secondary: 'border border-slate-200 bg-white text-slate-700 hover:border-gold/50 hover:bg-gold/10 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700',
  danger: 'bg-danger text-white hover:bg-red-600',
  ghost: 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
};

export const Button = ({ variant = 'primary', className = '', children, ...props }) => (
  <motion.button
    whileHover={{ y: -1 }}
    whileTap={{ scale: 0.98 }}
    className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
    {...props}
  >
    {children}
  </motion.button>
);
