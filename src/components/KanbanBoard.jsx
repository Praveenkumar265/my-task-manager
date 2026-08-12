import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { 
  Plus, 
  MoreVertical, 
  Calendar, 
  CheckSquare, 
  User, 
  AlertCircle, 
  Clock,
  ArrowRight,
  ArrowLeft,
  Trash2,
  Edit3
} from 'lucide-react';

const COLUMNS = [
  { id: 'to-do', title: 'To Do', color: '#94a3b8' },
  { id: 'in-progress', title: 'In Progress', color: '#3b82f6' },
  { id: 'review', title: 'In Review', color: '#f59e0b' },
  { id: 'completed', title: 'Completed', color: '#10b981' }
];

export const KanbanBoard = () => {
  const { tasks, updateTaskStatus, setActiveTaskModal, deleteTask } = useTasks();
  const [draggedTaskId, setDraggedTaskId] = useState(null);

  const getPriorityBadgeClass = (priority) => {
    switch (priority) {
      case 'urgent': return 'badge-urgent';
      case 'high': return 'badge-high';
      case 'medium': return 'badge-medium';
      default: return 'badge-low';
    }
  };

  const handleDragStart = (e, taskId) => {
    setDraggedTaskId(taskId);
    e.dataTransfer.setData('text/plain', taskId);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, targetStatus) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain') || draggedTaskId;
    if (id) {
      updateTaskStatus(id, targetStatus);
      setDraggedTaskId(null);
    }
  };

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '20px',
      padding: '24px',
      alignItems: 'start',
      overflowX: 'auto'
    }}>
      {COLUMNS.map(col => {
        const columnTasks = tasks.filter(t => t.status === col.id);

        return (
          <div
            key={col.id}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, col.id)}
            style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-lg)',
              padding: '16px',
              minHeight: '500px',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px'
            }}
          >
            {/* Column Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '10px', borderBottom: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: col.color }} />
                <h3 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-primary)', margin: 0 }}>
                  {col.title}
                </h3>
                <span style={{
                  fontSize: '12px',
                  fontWeight: '700',
                  padding: '2px 8px',
                  borderRadius: 'var(--radius-full)',
                  background: 'var(--bg-tertiary)',
                  color: 'var(--text-secondary)'
                }}>
                  {columnTasks.length}
                </span>
              </div>
              <button 
                className="btn-icon" 
                onClick={() => setActiveTaskModal({ status: col.id })}
                style={{ width: '28px', height: '28px' }}
                title={`Add to ${col.title}`}
              >
                <Plus size={16} />
              </button>
            </div>

            {/* Task Cards List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
              {columnTasks.map(task => {
                const subtasksCount = task.subtasks ? task.subtasks.length : 0;
                const completedSubtasks = task.subtasks ? task.subtasks.filter(s => s.completed).length : 0;

                return (
                  <div
                    key={task.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task.id)}
                    className="glass-card animate-fade-in"
                    style={{
                      padding: '14px',
                      cursor: 'grab',
                      position: 'relative'
                    }}
                  >
                    {/* Priority & Category */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <span className={`badge ${getPriorityBadgeClass(task.priority)}`}>
                        {task.priority}
                      </span>
                      {task.category && (
                        <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '600', background: 'var(--bg-tertiary)', padding: '2px 8px', borderRadius: 'var(--radius-sm)' }}>
                          {task.category}
                        </span>
                      )}
                    </div>

                    {/* Task Title */}
                    <h4 
                      onClick={() => setActiveTaskModal(task)}
                      style={{ 
                        fontSize: '14px', 
                        fontWeight: '700', 
                        color: 'var(--text-primary)', 
                        marginBottom: '6px', 
                        cursor: 'pointer',
                        lineHeight: '1.4'
                      }}
                    >
                      {task.title}
                    </h4>

                    {/* Description preview */}
                    {task.description && (
                      <p style={{
                        fontSize: '12px',
                        color: 'var(--text-secondary)',
                        marginBottom: '12px',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        lineHeight: '1.4'
                      }}>
                        {task.description}
                      </p>
                    )}

                    {/* Subtask Progress bar */}
                    {subtasksCount > 0 && (
                      <div style={{ marginBottom: '12px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--text-muted)', marginBottom: '4px' }}>
                          <span>Subtasks</span>
                          <span>{completedSubtasks}/{subtasksCount}</span>
                        </div>
                        <div style={{ height: '4px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                          <div style={{ height: '100%', width: `${(completedSubtasks / subtasksCount) * 100}%`, background: 'var(--accent-primary)' }} />
                        </div>
                      </div>
                    )}

                    {/* Footer Info */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-muted)', paddingTop: '8px', borderTop: '1px solid var(--border-color)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Calendar size={13} />
                        <span>{task.dueDate ? new Date(task.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : 'No date'}</span>
                      </div>

                      {/* Quick Card Controls */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <button className="btn-icon" onClick={() => setActiveTaskModal(task)} title="Edit Task" style={{ width: '26px', height: '26px' }}>
                          <Edit3 size={13} />
                        </button>
                        <button className="btn-icon" onClick={() => deleteTask(task.id)} title="Delete Task" style={{ width: '26px', height: '26px', color: '#ef4444' }}>
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {columnTasks.length === 0 && (
                <div style={{
                  padding: '30px 16px',
                  textAlign: 'center',
                  color: 'var(--text-muted)',
                  border: '2px dashed var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '13px'
                }}>
                  No tasks in {col.title}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default KanbanBoard;
