import React from 'react';
import { useTasks } from '../context/TaskContext';
import { 
  KanbanSquare, 
  ListTodo, 
  Calendar as CalendarIcon, 
  BarChart3, 
  Filter, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  Tag
} from 'lucide-react';

export const Sidebar = () => {
  const { 
    viewMode, 
    setViewMode, 
    statusFilter, 
    setStatusFilter,
    priorityFilter,
    setPriorityFilter,
    tasks 
  } = useTasks();

  const totalCount = tasks.length;
  const completedCount = tasks.filter(t => t.status === 'completed').length;
  const inProgressCount = tasks.filter(t => t.status === 'in-progress').length;

  const views = [
    { id: 'kanban', label: 'Kanban Board', icon: KanbanSquare },
    { id: 'list', label: 'List View', icon: ListTodo },
    { id: 'calendar', label: 'Calendar View', icon: CalendarIcon },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 }
  ];

  return (
    <aside style={{
      width: 'var(--sidebar-width)',
      borderRight: '1px solid var(--border-color)',
      background: 'var(--bg-secondary)',
      display: 'flex',
      flexDirection: 'column',
      padding: '20px 16px',
      gap: '24px',
      height: 'calc(100vh - 70px)'
    }} className="desktop-only">
      {/* View Selectors */}
      <div>
        <span style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '12px' }}>
          VIEWS & LAYOUTS
        </span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {views.map(view => {
            const Icon = view.icon;
            const isActive = viewMode === view.id;
            return (
              <button
                key={view.id}
                onClick={() => setViewMode(view.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-md)',
                  border: 'none',
                  background: isActive ? 'var(--accent-gradient)' : 'transparent',
                  color: isActive ? '#ffffff' : 'var(--text-secondary)',
                  fontWeight: isActive ? '700' : '500',
                  fontSize: '14px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  boxShadow: isActive ? 'var(--accent-gradient-glow)' : 'none',
                  transition: 'all 0.2s ease'
                }}
              >
                <Icon size={18} />
                <span>{view.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filter by Status */}
      <div>
        <span style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '12px' }}>
          FILTER BY STATUS
        </span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {[
            { id: 'all', label: 'All Tasks', count: totalCount, icon: Filter },
            { id: 'to-do', label: 'To Do', count: tasks.filter(t => t.status === 'to-do').length, icon: Clock },
            { id: 'in-progress', label: 'In Progress', count: inProgressCount, icon: Clock },
            { id: 'completed', label: 'Completed', count: completedCount, icon: CheckCircle2 }
          ].map(item => {
            const Icon = item.icon;
            const isActive = statusFilter === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setStatusFilter(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '8px 12px',
                  borderRadius: 'var(--radius-sm)',
                  border: 'none',
                  background: isActive ? 'var(--bg-tertiary)' : 'transparent',
                  color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                  fontSize: '13px',
                  fontWeight: isActive ? '600' : '400',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Icon size={16} />
                  <span>{item.label}</span>
                </div>
                <span style={{
                  fontSize: '11px',
                  padding: '2px 7px',
                  borderRadius: 'var(--radius-full)',
                  background: 'var(--bg-input)',
                  color: 'var(--text-muted)'
                }}>
                  {item.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Priority Filters */}
      <div>
        <span style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '12px' }}>
          PRIORITY FILTER
        </span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {['all', 'urgent', 'high', 'medium', 'low'].map(p => (
            <button
              key={p}
              onClick={() => setPriorityFilter(p)}
              style={{
                padding: '5px 10px',
                borderRadius: 'var(--radius-full)',
                border: priorityFilter === p ? '1px solid var(--accent-primary)' : '1px solid var(--border-color)',
                background: priorityFilter === p ? 'var(--accent-primary)' : 'var(--bg-tertiary)',
                color: priorityFilter === p ? '#fff' : 'var(--text-secondary)',
                fontSize: '11px',
                fontWeight: '600',
                cursor: 'pointer',
                textTransform: 'capitalize'
              }}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Productivity Card */}
      <div className="glass-card" style={{ marginTop: 'auto', padding: '14px' }}>
        <div style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '4px' }}>
          Task Completion
        </div>
        <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '10px' }}>
          {completedCount} of {totalCount} tasks completed
        </div>
        <div style={{ height: '6px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
          <div style={{
            height: '100%',
            width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%`,
            background: 'var(--accent-gradient)',
            transition: 'width 0.4s ease'
          }} />
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
