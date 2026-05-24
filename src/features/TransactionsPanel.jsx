import { Edit2, Plus, Search, Trash2 } from 'lucide-react';
import { useCallback, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { api } from '../lib/api.js';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../lib/categories.js';
import { dateInput, inr } from '../lib/format.js';
import { useAsync } from '../hooks/useAsync.js';
import { useDebounce } from '../hooks/useDebounce.js';
import { EmptyState } from '../components/EmptyState.jsx';
import { Skeleton } from '../components/Skeleton.jsx';
import { DataTable } from '../components/DataTable.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Dropdown } from '../components/ui/Dropdown.jsx';
import { Input } from '../components/ui/Input.jsx';
import { Modal } from '../components/ui/Modal.jsx';

const blank = { type: 'expense', amount: '', category: 'Food', description: '', date: dateInput() };

export const TransactionsPanel = ({ onChanged }) => {
  const [form, setForm] = useState(blank);
  const [editingId, setEditingId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [filters, setFilters] = useState({ search: '', category: '', type: '', startDate: '', endDate: '', sort: '-date', page: 1 });
  const search = useDebounce(filters.search);
  const query = useMemo(() => {
    const params = new URLSearchParams();
    const cleaned = { ...filters, search, limit: '8' };

    Object.entries(cleaned).forEach(([key, value]) => {
      if (value !== '' && value !== null && value !== undefined) params.set(key, String(value));
    });

    return params.toString();
  }, [filters, search]);
  const loadTransactions = useCallback(() => api.request(`/transactions?${query}`), [query]);
  const { data, error, loading, refetch, setData } = useAsync(loadTransactions);

  const categories = form.type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const reset = () => { setForm(blank); setEditingId(null); setModalOpen(false); };
  const submit = async (event) => {
    event.preventDefault();
    if (!form.amount || Number(form.amount) <= 0) return toast.error('Amount must be greater than zero.');
    try {
      const payload = { ...form, amount: Number(form.amount), date: new Date(form.date).toISOString() };
      const res = await api.request(editingId ? `/transactions/${editingId}` : '/transactions', {
        method: editingId ? 'PATCH' : 'POST',
        body: JSON.stringify(payload)
      });
      toast.success(res.message);
      reset();
      await refetch();
      onChanged?.();
    } catch (error) {
      toast.error(error.message);
    }
  };

  const edit = (item) => {
    setEditingId(item._id);
    setForm({ type: item.type, amount: item.amount, category: item.category, description: item.description || '', date: dateInput(item.date) });
    setModalOpen(true);
  };

  const remove = async (id) => {
    const snapshot = data;
    setData({ ...data, items: data.items.filter((item) => item._id !== id) });
    try {
      const res = await api.request(`/transactions/${id}`, { method: 'DELETE' });
      toast.success(res.message);
      onChanged?.();
    } catch (error) {
      setData(snapshot);
      toast.error(error.message);
    }
  };

  const columns = [
    { key: 'date', header: 'Date', render: (item) => dateInput(item.date) },
    { key: 'type', header: 'Type', render: (item) => <span className="capitalize">{item.type}</span> },
    { key: 'category', header: 'Category' },
    { key: 'description', header: 'Description', render: (item) => item.description || '-' },
    { key: 'amount', header: 'Amount', render: (item) => <span className={item.type === 'income' ? 'font-bold text-success' : 'font-bold text-danger'}>{inr(item.amount)}</span> },
    { key: 'actions', header: 'Actions', render: (item) => <div className="flex justify-end gap-2"><Button variant="secondary" className="h-9 w-9 p-0" onClick={() => edit(item)} aria-label="Edit transaction"><Edit2 className="h-4 w-4" /></Button><Button variant="danger" className="h-9 w-9 p-0" onClick={() => remove(item._id)} aria-label="Delete transaction"><Trash2 className="h-4 w-4" /></Button></div> }
  ];

  return (
    <section className="panel section-pad">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-950 dark:text-white">Transactions</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Search, filter, sort, and manage your ledger.</p>
        </div>
        <Button onClick={() => { setForm(blank); setEditingId(null); setModalOpen(true); }}><Plus className="h-4 w-4" />Add Transaction</Button>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-6">
        <div className="relative md:col-span-2"><Search className="pointer-events-none absolute left-3 top-9 h-4 w-4 text-slate-400" /><Input label="Search" className="[&_input]:pl-9" value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value, page: 1 })} /></div>
        <Dropdown label="Type" value={filters.type} onChange={(e) => setFilters({ ...filters, type: e.target.value, page: 1 })}><option value="">All</option><option value="income">Income</option><option value="expense">Expense</option></Dropdown>
        <Dropdown label="Category" value={filters.category} onChange={(e) => setFilters({ ...filters, category: e.target.value, page: 1 })}><option value="">All</option>{[...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES].map((c) => <option key={c}>{c}</option>)}</Dropdown>
        <Dropdown label="Sort" value={filters.sort} onChange={(e) => setFilters({ ...filters, sort: e.target.value, page: 1 })}><option value="-date">Newest</option><option value="date">Oldest</option><option value="-amount">Highest amount</option><option value="amount">Lowest amount</option></Dropdown>
        <Input label="From" type="date" value={filters.startDate} onChange={(e) => setFilters({ ...filters, startDate: e.target.value, page: 1 })} />
        <Input label="To" type="date" value={filters.endDate} onChange={(e) => setFilters({ ...filters, endDate: e.target.value, page: 1 })} />
      </div>

      <div className="mt-5">
        {error && <div className="mb-4 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300">{error}</div>}
        {loading ? <Skeleton className="h-64" /> : !error && !data?.items?.length ? <EmptyState title="No transactions found" message="Add a transaction or adjust filters to see results." /> : !error ? <DataTable columns={columns} rows={data.items} /> : null}
      </div>
      {data && data.pages > 1 && <div className="mt-4 flex flex-wrap items-center justify-end gap-2"><Button variant="secondary" disabled={filters.page <= 1} onClick={() => setFilters({ ...filters, page: filters.page - 1 })}>Previous</Button><span className="text-sm text-slate-500 dark:text-slate-400">Page {data.page} of {data.pages}</span><Button variant="secondary" disabled={filters.page >= data.pages} onClick={() => setFilters({ ...filters, page: filters.page + 1 })}>Next</Button></div>}

      <Modal open={modalOpen} title={editingId ? 'Edit Transaction' : 'Add Transaction'} onClose={reset}>
        <form onSubmit={submit} className="grid gap-3 sm:grid-cols-2">
          <Dropdown label="Type" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value, category: e.target.value === 'income' ? 'Salary' : 'Food' })}><option value="income">Income</option><option value="expense">Expense</option></Dropdown>
          <Input label="Amount" type="number" min="0" step="0.01" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} />
          <Dropdown label="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>{categories.map((c) => <option key={c}>{c}</option>)}</Dropdown>
          <Input label="Date" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          <Input label="Description" className="sm:col-span-2" value={form.description} maxLength={180} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <div className="flex gap-2 sm:col-span-2"><Button><Plus className="h-4 w-4" />{editingId ? 'Update' : 'Add'}</Button><Button type="button" variant="secondary" onClick={reset}>Cancel</Button></div>
        </form>
      </Modal>
    </section>
  );
};
