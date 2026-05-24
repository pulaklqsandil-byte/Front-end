import { Mail, User } from 'lucide-react';
import { useAuth } from '../state/AuthContext.jsx';

export const ProfilePage = () => {
  const { user } = useAuth();
  return (
    <section className="panel section-pad max-w-3xl">
      <h2 className="text-base font-bold text-slate-950 dark:text-white">Profile</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-md border border-slate-200 p-4 dark:border-slate-700"><User className="mb-3 h-5 w-5 text-gold" /><p className="text-xs uppercase text-slate-500">Name</p><p className="font-bold">{user?.name}</p></div>
        <div className="rounded-md border border-slate-200 p-4 dark:border-slate-700"><Mail className="mb-3 h-5 w-5 text-teal" /><p className="text-xs uppercase text-slate-500">Email</p><p className="font-bold">{user?.email}</p></div>
      </div>
    </section>
  );
};
