import { useCallback } from 'react';
import { GoalsPanel } from '../features/GoalsPanel.jsx';
import { useAsync } from '../hooks/useAsync.js';
import { api } from '../lib/api.js';

export const GoalsPage = () => {
  const loadDashboard = useCallback(() => api.request('/dashboard'), []);
  const { data, refetch } = useAsync(loadDashboard);
  return <GoalsPanel goals={data?.goalsProgress || []} onChanged={refetch} />;
};
