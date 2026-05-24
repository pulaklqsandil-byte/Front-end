import { ShieldCheck } from 'lucide-react';

export const AdminPage = () => (
  <section className="panel section-pad">
    <div className="flex items-start gap-4">
      <span className="grid h-12 w-12 place-items-center rounded-md bg-gold/15 text-gold"><ShieldCheck className="h-6 w-6" /></span>
      <div>
        <h2 className="text-base font-bold text-slate-950 dark:text-white">Admin Console</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Operational controls and finance governance tools can live here as the product grows.</p>
      </div>
    </div>
  </section>
);
