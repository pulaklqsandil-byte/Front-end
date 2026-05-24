import { useState } from 'react';
import toast from 'react-hot-toast';
import { PiggyBank } from 'lucide-react';
import { useAuth } from '../state/AuthContext.jsx';

export const AuthScreen = () => {
  const { login } = useAuth();
  const [mode, setMode] = useState('login');
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const submit = async (event) => {
    event.preventDefault();
    if (!form.email || !form.password || (mode === 'register' && !form.name)) return toast.error('Please fill all required fields.');
    if (form.password.length < 8) return toast.error('Password must be at least 8 characters.');
    setLoading(true);
    try {
      await login(mode === 'login' ? { email: form.email, password: form.password } : form, mode);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 p-4 dark:bg-slate-900">
      <section className="grid w-full max-w-5xl overflow-hidden rounded-lg border border-slate-200 bg-white shadow-soft dark:border-slate-800 dark:bg-slate-800 md:grid-cols-[1fr_420px]">
        <div className="bg-slate-950 p-8 text-white md:p-10">
          <PiggyBank className="h-10 w-10 text-gold" />
          <h1 className="mt-6 max-w-lg text-4xl font-bold">Personal Finance Autopilot</h1>
          <p className="mt-4 max-w-xl text-slate-300">Track income, expenses, budgets, savings goals, analytics, and reports from one secure dashboard.</p>
        </div>
        <form onSubmit={submit} className="p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-slate-950 dark:text-white">{mode === 'login' ? 'Sign in' : 'Create account'}</h2>
          <div className="mt-6 space-y-4">
            {mode === 'register' && <div><label>Name</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>}
            <div><label>Email</label><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
            <div><label>Password</label><input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div>
          </div>
          <button disabled={loading} className="btn-primary mt-6 w-full">{loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Register'}</button>
          <button type="button" className="mt-4 text-sm font-semibold text-teal" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
            {mode === 'login' ? 'Need an account? Register' : 'Already registered? Login'}
          </button>
        </form>
      </section>
    </main>
  );
};
