import { Activity, Banknote, HeartPulse, PiggyBank, ReceiptText, Wallet } from 'lucide-react';
import { useCallback } from 'react';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ChartCard } from '../components/ChartCard.jsx';
import { DataTable } from '../components/DataTable.jsx';
import { Skeleton } from '../components/Skeleton.jsx';
import { StatCard } from '../components/StatCard.jsx';
import { useAsync } from '../hooks/useAsync.js';
import { api } from '../lib/api.js';
import { dateInput, inr } from '../lib/format.js';

const COLORS = ['#D4AF37', '#14B8A6', '#22C55E', '#EF4444', '#F59E0B', '#64748B'];

const InsightList = ({ items = [] }) => (
  <section className="panel section-pad">
    <h2 className="text-base font-bold text-slate-950 dark:text-white">Financial Insights</h2>
    <div className="mt-4 grid gap-3 md:grid-cols-2">
      {items.length ? items.map((item, index) => (
        <div key={`${item.message}-${index}`} className="rounded-md border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
          <span className="font-semibold capitalize text-slate-950 dark:text-white">{item.type}: </span>{item.message}
        </div>
      )) : <p className="text-sm text-slate-500 dark:text-slate-400">Insights will appear after more transactions are recorded.</p>}
    </div>
  </section>
);

const BudgetProgress = ({ items = [] }) => (
  <section className="panel section-pad">
    <h2 className="text-base font-bold text-slate-950 dark:text-white">Budget Progress</h2>
    <div className="mt-4 space-y-4">
      {items.slice(0, 5).map((item) => (
        <div key={item.id}>
          <div className="mb-2 flex items-center justify-between gap-3 text-sm">
            <span className="font-semibold text-slate-800 dark:text-slate-100">{item.category}</span>
            <span className="text-slate-500 dark:text-slate-400">{inr(item.spent)} / {inr(item.amount)}</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
            <div className={`h-full rounded-full ${item.isOverspent ? 'bg-danger' : item.percentage > 80 ? 'bg-warning' : 'bg-teal'}`} style={{ width: `${Math.min(item.percentage, 100)}%` }} />
          </div>
        </div>
      ))}
      {!items.length && <p className="text-sm text-slate-500 dark:text-slate-400">Create a budget to see progress here.</p>}
    </div>
  </section>
);

export const DashboardPage = () => {
  const loadDashboard = useCallback(() => api.request('/dashboard'), []);
  const loadTransactions = useCallback(() => api.request('/transactions?limit=5&sort=-date'), []);
  const { data, loading, error } = useAsync(loadDashboard);
  const { data: recent } = useAsync(loadTransactions);
  const stats = data?.stats || {};
  const charts = data?.charts || {};

  const columns = [
    { key: 'date', header: 'Date', render: (row) => dateInput(row.date) },
    { key: 'category', header: 'Category' },
    { key: 'description', header: 'Description', render: (row) => row.description || '-' },
    { key: 'type', header: 'Type', render: (row) => <span className="capitalize">{row.type}</span> },
    { key: 'amount', header: 'Amount', render: (row) => <span className={row.type === 'income' ? 'font-bold text-success' : 'font-bold text-danger'}>{inr(row.amount)}</span> }
  ];

  return (
    <div className="space-y-6">
      {error && <div className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300">{error}</div>}
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-32" />)}</div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Total Income" value={stats.totalIncome} tone="income" icon={Banknote} change="+12.4%" />
          <StatCard label="Total Expenses" value={stats.totalExpenses} tone="expense" icon={ReceiptText} change="+4.1%" />
          <StatCard label="Total Savings" value={stats.totalSavings} tone="savings" icon={PiggyBank} change="+9.8%" />
          <StatCard label="Monthly Balance" value={stats.monthlyBalance} tone="default" icon={Wallet} change="+6.2%" />
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-2">
        <ChartCard title="Income vs Expense Chart">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={charts.incomeVsExpense || []}><CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} /><XAxis dataKey="label" tick={{ fontSize: 11 }} /><YAxis tickFormatter={(v) => `₹${v / 1000}k`} /><Tooltip formatter={(v) => inr(v)} /><Legend /><Bar dataKey="income" fill="#14B8A6" radius={[5, 5, 0, 0]} /><Bar dataKey="expense" fill="#EF4444" radius={[5, 5, 0, 0]} /></BarChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Savings Trend Chart">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={charts.savingsGrowth || []}><CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} /><XAxis dataKey="label" tick={{ fontSize: 11 }} /><YAxis tickFormatter={(v) => `₹${v / 1000}k`} /><Tooltip formatter={(v) => inr(v)} /><Area type="monotone" dataKey="savings" stroke="#D4AF37" fill="#D4AF37" fillOpacity={0.25} /></AreaChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Monthly Trend">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={charts.monthlyTrend || []}><CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} /><XAxis dataKey="label" tick={{ fontSize: 11 }} /><YAxis tickFormatter={(v) => `₹${v / 1000}k`} /><Tooltip formatter={(v) => inr(v)} /><Legend /><Line type="monotone" dataKey="income" stroke="#14B8A6" strokeWidth={3} dot={false} /><Line type="monotone" dataKey="expense" stroke="#EF4444" strokeWidth={3} dot={false} /></LineChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Expense Distribution">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart><Pie data={charts.expenseDistribution || []} dataKey="amount" nameKey="category" innerRadius={58} outerRadius={96}>{(charts.expenseDistribution || []).map((_entry, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}</Pie><Tooltip formatter={(v) => inr(v)} /><Legend /></PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <section className="panel section-pad">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-base font-bold text-slate-950 dark:text-white">Recent Transactions Table</h2>
          <Activity className="h-5 w-5 text-gold" />
        </div>
        <DataTable columns={columns} rows={recent?.items || []} empty="No recent transactions yet." />
      </section>

      <div className="grid gap-6 xl:grid-cols-2">
        <BudgetProgress items={data?.budgetProgress || []} />
        <InsightList items={data?.insights || []} />
      </div>
      <section className="panel section-pad">
        <h2 className="text-base font-bold text-slate-950 dark:text-white">Financial Health Score</h2>
        <div className="mt-4 flex items-center gap-4">
          <span className="grid h-14 w-14 place-items-center rounded-md bg-teal/10 text-teal"><HeartPulse className="h-7 w-7" /></span>
          <div>
            <p className="text-3xl font-bold text-slate-950 dark:text-white">{stats.financialHealthScore || 0}/100</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">Based on cash flow, savings rate, budget control, and goal progress.</p>
          </div>
        </div>
      </section>
    </div>
  );
};
