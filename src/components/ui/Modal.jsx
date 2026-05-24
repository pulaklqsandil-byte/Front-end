import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { Button } from './Button.jsx';

export const Modal = ({ open, title, children, onClose }) => (
  <AnimatePresence>
    {open && (
      <motion.div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/60 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <motion.section
          className="w-full max-w-2xl rounded-lg border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
        >
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2 className="text-lg font-bold text-slate-950 dark:text-white">{title}</h2>
            <Button type="button" variant="ghost" className="h-9 w-9 p-0" onClick={onClose} aria-label="Close modal"><X className="h-4 w-4" /></Button>
          </div>
          {children}
        </motion.section>
      </motion.div>
    )}
  </AnimatePresence>
);
