import { ThemeToggle } from '../components/ThemeToggle.jsx';

export const SettingsPage = () => (
  <section className="panel section-pad max-w-3xl">
    <h2 className="text-base font-bold text-slate-950 dark:text-white">Settings</h2>
    <div className="mt-5 flex items-center justify-between gap-4 rounded-md border border-slate-200 p-4 dark:border-slate-700">
      <div>
        <p className="font-semibold text-slate-950 dark:text-white">Appearance</p>
        <p className="text-sm text-slate-500 dark:text-slate-400">Theme preference is saved locally and persists after refresh.</p>
      </div>
      <ThemeToggle />
    </div>
  </section>
);
