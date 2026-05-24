const DEFAULT_API_URL = import.meta.env.DEV ? '/api' : 'http://localhost:5000/api';
const API_URL = (import.meta.env.VITE_API_URL || DEFAULT_API_URL).replace(/\/$/, '');

const isNetworkError = (error) => error instanceof TypeError && /fetch/i.test(error.message);

const parseResponse = async (response) => {
  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    if (!response.ok) {
      const fallback = response.status ? `Request failed with status ${response.status}.` : 'Request failed.';
      const text = await response.text().catch(() => '');
      const message = contentType.includes('text/html') ? fallback : text.trim();
      throw new Error(message || fallback);
    }
    return response.blob();
  }
  const body = await response.json();
  if (!response.ok) {
    const details = Array.isArray(body.details) ? ` ${body.details.map((item) => item.message).join(' ')}` : '';
    throw new Error(`${body.message || 'Request failed.'}${details}`.trim());
  }
  return body;
};

export const api = {
  token: () => localStorage.getItem('pfa_token'),
  setToken: (token) => token ? localStorage.setItem('pfa_token', token) : localStorage.removeItem('pfa_token'),
  request: async (path, options = {}) => {
    try {
      if (import.meta.env.DEV) console.info(`[api] ${options.method || 'GET'} ${path}`);
      const response = await fetch(`${API_URL}${path}`, {
        ...options,
        headers: {
          ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
          ...(api.token() ? { Authorization: `Bearer ${api.token()}` } : {}),
          ...options.headers
        }
      });
      return parseResponse(response);
    } catch (error) {
      if (import.meta.env.DEV) console.error(`[api] ${path}`, error);
      if (isNetworkError(error)) {
        throw new Error('Cannot reach the API server. Please confirm the backend is running.');
      }
      throw error;
    }
  },
  download: async (path, filename) => {
    const blob = await api.request(path);
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }
};
