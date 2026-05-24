import { Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { api } from '../lib/api.js';
import { dateInput, inr } from '../lib/format.js';

const nextYear = new Date();
nextYear.setFullYear(nextYear.getFullYear() + 1);
const blank = { title: '', targetAmount: '', currentAmount: 0, targetDate: dateInput(nextYear) };

export const GoalsPanel = ({ goals = [], onChanged }) => {
  const [form, setForm] = useState(blank);
  const [editingId, setEditingId] = useState(null);

  const submit = async (event) => {
    event.preventDefault();
    if (!form.title.trim()) return toast.error('Goal title is required.');
    if (Number(form.currentAmount) > Number(form.targetAmount)) return toast.error('Current amount cannot exceed target amount.');
    try {
      const res = await api.request(editingId ? `/goals/${editingId}` : '/goals', {
        method: editingId ? 'PATCH' : 'POST',
        body: JSON.stringify({
          ...form,
          targetAmount: Number(form.targetAmount),
          currentAmount: Number(form.currentAmount),
          targetDate: new Date(form.targetDate).toISOString()
        })
      });
      toast.success(res.message);
      setForm(blank);
      setEditingId(null);
      onChanged?.();
    } catch (error) {
      toast.error(error.message);
    }
  };

  const edit = (goal) => {
    setEditingId(goal.id);
    setForm({ title: goal.title, targetAmount: goal.targetAmount, currentAmount: goal.currentAmount, targetDate: dateInput(goal.targetDate) });
  };

  const remove = async (id) => {
    try {
      const res = await api.request(`/goals/${id}`, { method: 'DELETE' });
      toast.success(res.message);
      onChanged?.();
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <section className="panel section-pad">
      <h2 className="text-base font-bold text-slate-950 dark:text-white">Savings Goals</h2>
      <form onSubmit={submit} className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="sm:col-span-2"><label>Title</label><input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
        <div><label>Target Amount</label><input type="number" min="1" value={form.targetAmount} onChange={(e) => setForm({ ...form, targetAmount: e.target.value })} /></div>
        <div><label>Current Amount</label><input type="number" min="0" value={form.currentAmount} onChange={(e) => setForm({ ...form, currentAmount: e.target.value })} /></div>
        <div><label>Target Date</label><input type="date" value={form.targetDate} onChange={(e) => setForm({ ...form, targetDate: e.target.value })} /></div>
        <div className="flex items-end gap-2"><button className="btn-primary w-full"><Plus className="h-4 w-4" />{editingId ? 'Update Goal' : 'Create Goal'}</button></div>
      </form>

      <div className="mt-5 space-y-3">
        {!goals.length && <p className="rounded-md bg-slate-50 p-4 text-sm text-slate-500 dark:bg-slate-900 dark:text-slate-400">No savings goals yet. Add one to track completion and monthly contribution needs.</p>}
        {goals.map((goal) => (
          <div key={goal.id} className="rounded-md border border-slate-200 p-3 dark:border-slate-700">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-slate-950 dark:text-white">{goal.title}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{inr(goal.currentAmount)} of {inr(goal.targetAmount)} by {dateInput(goal.targetDate)}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">Estimated monthly need: {inr(goal.estimatedMonthlyNeed)}</p>
              </div>
              <div className="flex gap-2"><button className="btn-secondary" onClick={() => edit(goal)}>Edit</button><button className="btn-danger" onClick={() => remove(goal.id)}><Trash2 className="h-4 w-4" /></button></div>
            </div>
            <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700"><div className="h-full bg-success" style={{ width: `${Math.min(goal.completion, 100)}%` }} /></div>
            <p className="mt-2 text-sm font-semibold text-lime-700">{goal.completion}% complete</p>
          </div>
        ))}
      </div>
    </section>
  );
};
