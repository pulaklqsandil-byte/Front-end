import { useCallback, useEffect, useState } from 'react';

export const useAsync = (fn) => {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const run = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setData(await fn());
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }, [fn]);

  useEffect(() => { run(); }, [run]);
  return { data, error, loading, refetch: run, setData };
};
