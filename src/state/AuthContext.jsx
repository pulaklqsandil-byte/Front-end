import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { api } from '../lib/api.js';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [booting, setBooting] = useState(Boolean(api.token()));

  useEffect(() => {
    if (!api.token()) {
      setBooting(false);
      return;
    }
    api.request('/auth/profile')
      .then((res) => setUser(res.user))
      .catch(() => api.setToken(null))
      .finally(() => setBooting(false));
  }, []);

  const login = async (payload, mode = 'login') => {
    const res = await api.request(`/auth/${mode}`, { method: 'POST', body: JSON.stringify(payload) });
    api.setToken(res.token);
    setUser(res.user);
    toast.success(mode === 'login' ? 'Welcome back.' : 'Account created.');
  };

  const logout = async () => {
    try {
      if (api.token()) await api.request('/auth/logout', { method: 'POST' });
    } catch (error) {
      console.warn('[auth] logout request failed', error);
    }
    api.setToken(null);
    setUser(null);
    toast.success('Logged out.');
  };

  const value = useMemo(() => ({ user, booting, login, logout }), [user, booting]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
