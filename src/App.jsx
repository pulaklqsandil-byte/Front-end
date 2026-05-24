import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthScreen } from './components/AuthScreen.jsx';
import { Skeleton } from './components/Skeleton.jsx';
import { AppLayout } from './layouts/AppLayout.jsx';
import { AdminPage } from './pages/AdminPage.jsx';
import { BudgetsPage } from './pages/BudgetsPage.jsx';
import { DashboardPage } from './pages/DashboardPage.jsx';
import { GoalsPage } from './pages/GoalsPage.jsx';
import { InsightsPage } from './pages/InsightsPage.jsx';
import { ProfilePage } from './pages/ProfilePage.jsx';
import { ReportsPage } from './pages/ReportsPage.jsx';
import { SettingsPage } from './pages/SettingsPage.jsx';
import { TransactionsPage } from './pages/TransactionsPage.jsx';
import { useAuth } from './state/AuthContext.jsx';

const BootScreen = () => (
  <main className="grid min-h-screen place-items-center bg-slate-50 p-6 dark:bg-slate-900">
    <Skeleton className="h-28 w-full max-w-md" />
  </main>
);

export default function App() {
  const { user, booting } = useAuth();
  if (booting) return <BootScreen />;
  if (!user) return <AuthScreen />;

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/transactions" element={<TransactionsPage />} />
        <Route path="/budgets" element={<BudgetsPage />} />
        <Route path="/insights" element={<InsightsPage />} />
        <Route path="/goals" element={<GoalsPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
