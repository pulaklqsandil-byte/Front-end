import { useCallback } from 'react';
import { BudgetsPanel } from '../features/BudgetsPanel.jsx';
import { useAsync } from '../hooks/useAsync.js';
import { api } from '../lib/api.js';

export const BudgetsPage = () => {
  const loadDashboard = useCallback(() => api.request('/dashboard'), []);
  const { data, refetch } = useAsync(loadDashboard);
  return <BudgetsPanel progress={data?.budgetProgress || []} onChanged={refetch} />;
};
