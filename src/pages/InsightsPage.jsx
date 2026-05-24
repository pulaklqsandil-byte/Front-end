import { useCallback } from 'react';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ChartCard } from '../components/ChartCard.jsx';
import { useAsync } from '../hooks/useAsync.js';
import { api } from '../lib/api.js';
import { inr } from '../lib/format.js';

export const InsightsPage = () => {
  const { data } = useAsync(useCallback(() => api.request('/dashboard'), []));
  const charts = data?.charts || {};
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <ChartCard title="Income vs Expense Analytics">
        <ResponsiveContainer width="100%" height="100%"><BarChart data={charts.incomeVsExpense || []}><CartesianGrid strokeDasharray="3 3" opacity={0.2} /><XAxis dataKey="label" /><YAxis tickFormatter={(v) => `₹${v / 1000}k`} /><Tooltip formatter={(v) => inr(v)} /><Bar dataKey="income" fill="#14B8A6" radius={[5, 5, 0, 0]} /><Bar dataKey="expense" fill="#EF4444" radius={[5, 5, 0, 0]} /></BarChart></ResponsiveContainer>
      </ChartCard>
      <ChartCard title="Savings Momentum">
        <ResponsiveContainer width="100%" height="100%"><AreaChart data={charts.savingsGrowth || []}><CartesianGrid strokeDasharray="3 3" opacity={0.2} /><XAxis dataKey="label" /><YAxis tickFormatter={(v) => `₹${v / 1000}k`} /><Tooltip formatter={(v) => inr(v)} /><Area type="monotone" dataKey="savings" stroke="#D4AF37" fill="#D4AF37" fillOpacity={0.25} /></AreaChart></ResponsiveContainer>
      </ChartCard>
      <section className="panel section-pad xl:col-span-2">
        <h2 className="text-base font-bold text-slate-950 dark:text-white">Insight Signals</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {(data?.insights || []).map((item, index) => <div key={index} className="rounded-md border border-slate-200 bg-slate-50 p-4 text-sm dark:border-slate-700 dark:bg-slate-900"><b className="capitalize">{item.type}</b>: {item.message}</div>)}
        </div>
      </section>
    </div>
  );
};
