import { Download } from 'lucide-react';
import toast from 'react-hot-toast';
import { Button } from '../components/ui/Button.jsx';
import { api } from '../lib/api.js';

export const ReportsPage = () => {
  const download = async (format, type) => {
    try {
      await api.download(`/reports/export?format=${format}&type=${type}`, `${type}-report.${format === 'excel' ? 'xlsx' : 'pdf'}`);
      toast.success('Report downloaded.');
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <section className="panel section-pad">
      <h2 className="text-base font-bold text-slate-950 dark:text-white">Reports</h2>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Export monthly, category, and savings reports.</p>
      <div className="mt-5 grid gap-3 md:grid-cols-3">
        {['monthly', 'category', 'savings'].map((type) => (
          <div key={type} className="rounded-md border border-slate-200 p-4 dark:border-slate-700">
            <p className="font-bold capitalize text-slate-950 dark:text-white">{type} report</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button variant="secondary" onClick={() => download('pdf', type)}><Download className="h-4 w-4" />PDF</Button>
              <Button variant="secondary" onClick={() => download('excel', type)}>Excel</Button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
