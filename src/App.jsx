import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SocketProvider } from './context/SocketContext';
import { TaskProvider, useTasks } from './context/TaskContext';
import { RegisterPage } from './pages/RegisterPage';
import { LoginPage }    from './pages/LoginPage';
import Navbar           from './components/Navbar';
import Sidebar          from './components/Sidebar';
import MobileNavigation from './components/MobileNavigation';
import KanbanBoard      from './components/KanbanBoard';
import ListView         from './components/ListView';
import CalendarView     from './components/CalendarView';
import AnalyticsView    from './components/AnalyticsView';
import TaskModal        from './components/TaskModal';
import Toast            from './components/Toast';

/* ── Main workspace layout (shown when authenticated) ─── */
const WorkspaceLayout = () => {
  const { viewMode } = useTasks();

  const renderView = () => {
    switch (viewMode) {
      case 'list':      return <ListView />;
      case 'calendar':  return <CalendarView />;
      case 'analytics': return <AnalyticsView />;
      default:          return <KanbanBoard />;
    }
  };

  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        <main style={{ flex: 1 }}>
          {renderView()}
        </main>
      </div>
      <MobileNavigation />
      <TaskModal />
      <Toast />
    </div>
  );
};

/* ── Root router — uses page state from AuthContext ────── */
const AppRouter = () => {
  const { user, loading, page, setPage } = useAuth();

  if (loading) return <LoadingScreen />;

  // Not authenticated → check which auth page to show first
  if (!user) {
    if (page === 'register') {
      return <RegisterPage onNavigate={setPage} />;
    }
    return <LoginPage onNavigate={setPage} />;
  }

  // Authenticated → wrap workspace in task context
  return (
    <SocketProvider>
      <TaskProvider>
        <WorkspaceLayout />
      </TaskProvider>
    </SocketProvider>
  );
};

/* ── Full-page loading spinner ───────────────────────── */
const LoadingScreen = () => (
  <div style={{
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '16px',
    background: 'transparent'
  }}>
    <div style={{
      width: '48px',
      height: '48px',
      borderRadius: '50%',
      border: '3px solid rgba(99,102,241,0.2)',
      borderTop: '3px solid #6366f1',
      animation: 'spin 0.8s linear infinite'
    }} />
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    <span style={{ color: 'var(--text-muted)', fontSize: '14px', fontWeight: '600' }}>
      Loading TaskFlow…
    </span>
  </div>
);

/* ── Root export ─────────────────────────────────────── */
export function App() {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  );
}

export default App;
