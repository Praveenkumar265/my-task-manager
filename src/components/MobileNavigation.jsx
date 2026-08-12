import React from 'react';
import { useTasks } from '../context/TaskContext';
import { KanbanSquare, ListTodo, Calendar as CalendarIcon, BarChart3, Plus } from 'lucide-react';

export const MobileNavigation = () => {
  const { viewMode, setViewMode, setActiveTaskModal } = useTasks();

  const navItems = [
    { id: 'kanban', label: 'Board', icon: KanbanSquare },
    { id: 'list', label: 'List', icon: ListTodo },
    { id: 'calendar', label: 'Calendar', icon: CalendarIcon },
    { id: 'analytics', label: 'Stats', icon: BarChart3 }
  ];

  return (
    <>
      {/* Mobile Floating Action Button */}
      <button 
        className="mobile-fab" 
        onClick={() => setActiveTaskModal({})}
        title="Create New Task"
      >
        <Plus size={26} />
      </button>

      {/* Mobile Bottom Navigation Bar */}
      <nav style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        height: '64px',
        background: 'var(--bg-card)',
        backdropFilter: 'var(--glass-backdrop)',
        borderTop: '1px solid var(--border-color)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        zIndex: 90,
        padding: '0 8px'
      }} className="mobile-only">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = viewMode === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setViewMode(item.id)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '3px',
                background: 'transparent',
                border: 'none',
                color: isActive ? 'var(--accent-primary)' : 'var(--text-muted)',
                fontWeight: isActive ? '700' : '500',
                fontSize: '11px',
                flex: 1,
                padding: '6px 0',
                cursor: 'pointer'
              }}
            >
              <Icon size={20} style={{ transform: isActive ? 'scale(1.1)' : 'scale(1)', transition: 'transform 0.2s ease' }} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
};

export default MobileNavigation;
