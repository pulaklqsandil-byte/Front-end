import { Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { api } from '../lib/api.js';
import { EXPENSE_CATEGORIES } from '../lib/categories.js';
import { inr } from '../lib/format.js';

const now = new Date();
const blank = { category: 'Food', amount: '', month: now.getMonth() + 1, year: now.getFullYear() };

export const BudgetsPanel = ({ progress = [], onChanged }) => {
  const [form, setForm] = useState(blank);
  const [editingId, setEditingId] = useState(null);

  const submit = async (event) => {
    event.preventDefault();
    if (!form.amount || Number(form.amount) <= 0) return toast.error('Budget amount must be greater than zero.');
    try {
      const res = await api.request(editingId ? `/budgets/${editingId}` : '/budgets', {
        method: editingId ? 'PATCH' : 'POST',
        body: JSON.stringify({ ...form, amount: Number(form.amount), month: Number(form.month), year: Number(form.year) })
      });
      toast.success(res.message);
      setForm(blank);
      setEditingId(null);
      onChanged?.();
    } catch (error) {
      toast.error(error.message);
    }
  };

  const remove = async (id) => {
    try {
      const res = await api.request(`/budgets/${id}`, { method: 'DELETE' });
      toast.success(res.message);
      onChanged?.();
    } catch (error) {
      toast.error(error.message);
    }
  };

  const edit = (item) => {
    setEditingId(item.id);
    setForm({ category: item.category, amount: item.amount, month: item.month, year: item.year });
  };

  return (
    <section className="panel section-pad">
      <h2 className="text-base font-bold text-slate-950 dark:text-white">Budget Management</h2>
      <form onSubmit={submit} className="mt-4 grid gap-3 sm:grid-cols-2">
        <div><label>Category</label><select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>{EXPENSE_CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></div>
        <div><label>Amount</label><input type="number" min="1" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} /></div>
        <div><label>Month</label><input type="number" min="1" max="12" value={form.month} onChange={(e) => setForm({ ...form, month: e.target.value })} /></div>
        <div><label>Year</label><input type="number" min="2000" max="2100" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} /></div>
        <div className="flex gap-2 sm:col-span-2"><button className="btn-primary"><Plus className="h-4 w-4" />{editingId ? 'Update Budget' : 'Create Budget'}</button>{editingId && <button type="button" className="btn-secondary" onClick={() => { setEditingId(null); setForm(blank); }}>Cancel</button>}</div>
      </form>

      <div className="mt-5 space-y-3">
        {!progress.length && <p className="rounded-md bg-slate-50 p-4 text-sm text-slate-500 dark:bg-slate-900 dark:text-slate-400">No budgets yet. Create category-wise budgets to unlock overspending alerts.</p>}
        {progress.map((item) => (
          <div key={item.id} className="rounded-md border border-slate-200 p-3 dark:border-slate-700">
            <div className="flex items-center justify-between gap-3">
              <div><p className="font-semibold text-slate-950 dark:text-white">{item.category}</p><p className="text-sm text-slate-500 dark:text-slate-400">{inr(item.spent)} of {inr(item.amount)}</p></div>
              <div className="flex gap-2"><button className="btn-secondary" onClick={() => edit(item)}>Edit</button><button className="btn-danger" onClick={() => remove(item.id)}><Trash2 className="h-4 w-4" /></button></div>
            </div>
            <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
              <div className={`h-full ${item.isOverspent ? 'bg-rose-600' : item.percentage > 80 ? 'bg-saffron' : 'bg-sea'}`} style={{ width: `${Math.min(item.percentage, 100)}%` }} />
            </div>
            {item.isOverspent && <p className="mt-2 text-sm font-semibold text-rose-700">Overspending alert: {inr(Math.abs(item.remaining))} over budget.</p>}
          </div>
        ))}
      </div>
    </section>
  );
};
