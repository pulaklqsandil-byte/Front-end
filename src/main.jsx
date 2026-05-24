import React, { Suspense, lazy } from 'react';
import ReactDOM from 'react-dom/client';
import { ErrorBoundary } from 'react-error-boundary';
import { Toaster } from 'react-hot-toast';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './state/AuthContext.jsx';
import { ThemeProvider } from './state/ThemeContext.jsx';
import './styles.css';

const App = lazy(() => import('./App.jsx'));

const ErrorFallback = ({ error, resetErrorBoundary }) => (
  <main className="grid min-h-screen place-items-center bg-slate-50 p-6 dark:bg-slate-900">
    <section className="w-full max-w-md rounded-lg border border-rose-200 bg-white p-6 shadow-soft dark:border-rose-900 dark:bg-slate-800">
      <h1 className="text-xl font-semibold text-slate-950 dark:text-white">Something went wrong</h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{error.message || 'Please refresh and try again.'}</p>
      <button className="btn-primary mt-5" onClick={resetErrorBoundary}>Retry</button>
    </section>
  </main>
);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <ThemeProvider>
        <BrowserRouter>
          <AuthProvider>
            <Suspense fallback={<div className="grid min-h-screen place-items-center bg-slate-50 text-slate-950 dark:bg-slate-900 dark:text-white">Loading dashboard...</div>}>
              <App />
            </Suspense>
            <Toaster position="top-right" />
          </AuthProvider>
        </BrowserRouter>
      </ThemeProvider>
    </ErrorBoundary>
  </React.StrictMode>
);
