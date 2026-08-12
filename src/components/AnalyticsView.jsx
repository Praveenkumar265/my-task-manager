import React from 'react';
import { useTasks } from '../context/TaskContext';
import { BarChart3, CheckCircle2, Clock, AlertTriangle, Flame, TrendingUp, ShieldAlert } from 'lucide-react';

export const AnalyticsView = () => {
  const { tasks } = useTasks();

  const totalTasks = tasks.length;
  const completed = tasks.filter(t => t.status === 'completed').length;
  const inProgress = tasks.filter(t => t.status === 'in-progress').length;
  const review = tasks.filter(t => t.status === 'review').length;
  const todo = tasks.filter(t => t.status === 'to-do').length;

  const urgentCount = tasks.filter(t => t.priority === 'urgent').length;
  const highCount = tasks.filter(t => t.priority === 'high').length;

  const completionPercentage = totalTasks > 0 ? Math.round((completed / totalTasks) * 100) : 0;

  return (
    <div style={{ padding: '24px', maxWidth: '1100px', margin: '0 auto' }}>
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '800', margin: '0 0 6px 0', background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Productivity & Task Analytics
        </h2>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
          Real-time metrics on task distribution, completion rates, and priority workloads.
        </p>
      </div>

      {/* Stats Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '24px' }}>
        {/* Completion Rate */}
        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
            <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)' }}>Completion Rate</span>
            <TrendingUp size={20} style={{ color: '#10b981' }} />
          </div>
          <div style={{ fontSize: '28px', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '8px' }}>
            {completionPercentage}%
          </div>
          <div style={{ height: '6px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${completionPercentage}%`, background: '#10b981', transition: 'width 0.4s ease' }} />
          </div>
        </div>

        {/* Total Tasks */}
        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
            <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)' }}>Total Tasks</span>
            <BarChart3 size={20} style={{ color: '#6366f1' }} />
          </div>
          <div style={{ fontSize: '28px', fontWeight: '800', color: 'var(--text-primary)' }}>
            {totalTasks}
          </div>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Across all boards</span>
        </div>

        {/* Active Workload */}
        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
            <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)' }}>In Progress</span>
            <Clock size={20} style={{ color: '#3b82f6' }} />
          </div>
          <div style={{ fontSize: '28px', fontWeight: '800', color: 'var(--text-primary)' }}>
            {inProgress + review}
          </div>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Active development</span>
        </div>

        {/* Urgent Tasks */}
        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
            <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)' }}>Urgent Priority</span>
            <ShieldAlert size={20} style={{ color: '#ef4444' }} />
          </div>
          <div style={{ fontSize: '28px', fontWeight: '800', color: '#ef4444' }}>
            {urgentCount}
          </div>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>High priority attention</span>
        </div>
      </div>

      {/* Detailed Breakdown */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
        {/* Status Breakdown Bar */}
        <div className="glass-card" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px', color: 'var(--text-primary)' }}>
            Status Distribution
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {[
              { label: 'Completed', count: completed, color: '#10b981' },
              { label: 'In Progress', count: inProgress, color: '#3b82f6' },
              { label: 'In Review', count: review, color: '#f59e0b' },
              { label: 'To Do', count: todo, color: '#94a3b8' }
            ].map(item => (
              <div key={item.label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '4px', color: 'var(--text-secondary)' }}>
                  <span>{item.label}</span>
                  <span style={{ fontWeight: '700', color: 'var(--text-primary)' }}>{item.count}</span>
                </div>
                <div style={{ height: '8px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${totalTasks > 0 ? (item.count / totalTasks) * 100 : 0}%`, background: item.color, transition: 'width 0.4s ease' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Priority Matrix */}
        <div className="glass-card" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px', color: 'var(--text-primary)' }}>
            Priority Workload
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {[
              { label: 'Urgent', count: urgentCount, color: '#ef4444' },
              { label: 'High', count: highCount, color: '#f59e0b' },
              { label: 'Medium', count: tasks.filter(t => t.priority === 'medium').length, color: '#3b82f6' },
              { label: 'Low', count: tasks.filter(t => t.priority === 'low').length, color: '#10b981' }
            ].map(p => (
              <div key={p.label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '4px', color: 'var(--text-secondary)' }}>
                  <span>{p.label} Priority</span>
                  <span style={{ fontWeight: '700', color: 'var(--text-primary)' }}>{p.count}</span>
                </div>
                <div style={{ height: '8px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${totalTasks > 0 ? (p.count / totalTasks) * 100 : 0}%`, background: p.color, transition: 'width 0.4s ease' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsView;
