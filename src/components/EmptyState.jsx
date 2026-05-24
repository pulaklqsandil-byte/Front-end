import { Inbox } from 'lucide-react';

export const EmptyState = ({ title, message }) => (
  <div className="grid place-items-center rounded-lg border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
    <Inbox className="h-8 w-8 text-slate-400" />
    <h3 className="mt-3 font-semibold text-ink">{title}</h3>
    <p className="mt-1 max-w-sm text-sm text-slate-500">{message}</p>
  </div>
);

