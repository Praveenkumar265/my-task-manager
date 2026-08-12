import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { 
  CheckCircle2, 
  Circle, 
  Clock, 
  AlertCircle, 
  ChevronDown, 
  ChevronRight, 
  Edit3, 
  Trash2, 
  Calendar,
  Tag
} from 'lucide-react';

export const ListView = () => {
  const { tasks, updateTaskStatus, setActiveTaskModal, deleteTask, updateTask } = useTasks();
  const [expandedTasks, setExpandedTasks] = useState({});

  const toggleExpand = (id) => {
    setExpandedTasks(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSubtaskToggle = (task, subtaskId) => {
    const updatedSubtasks = task.subtasks.map(s => 
      s.id === subtaskId ? { ...s, completed: !s.completed } : s
    );
    updateTask(task.id, { subtasks: updatedSubtasks });
  };

  const getPriorityBadgeClass = (priority) => {
    switch (priority) {
      case 'urgent': return 'badge-urgent';
      case 'high': return 'badge-high';
      case 'medium': return 'badge-medium';
      default: return 'badge-low';
    }
  };

  return (
    <div style={{ padding: '24px', maxWidth: '1100px', margin: '0 auto' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {tasks.map(task => {
          const isExpanded = !!expandedTasks[task.id];
          const isCompleted = task.status === 'completed';
          const subtasksCount = task.subtasks ? task.subtasks.length : 0;
          const completedSubtasks = task.subtasks ? task.subtasks.filter(s => s.completed).length : 0;

          return (
            <div key={task.id} className="glass-card animate-fade-in" style={{ padding: '16px 20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                {/* Checkmark & Title */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flex: 1 }}>
                  <button
                    onClick={() => updateTaskStatus(task.id, isCompleted ? 'to-do' : 'completed')}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      color: isCompleted ? '#10b981' : 'var(--text-muted)',
                      display: 'flex',
                      alignItems: 'center'
                    }}
                  >
                    {isCompleted ? <CheckCircle2 size={22} /> : <Circle size={22} />}
                  </button>

                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span 
                        onClick={() => setActiveTaskModal(task)}
                        style={{
                          fontSize: '15px',
                          fontWeight: '700',
                          color: isCompleted ? 'var(--text-muted)' : 'var(--text-primary)',
                          textDecoration: isCompleted ? 'line-through' : 'none',
                          cursor: 'pointer'
                        }}
                      >
                        {task.title}
                      </span>
                      <span className={`badge ${getPriorityBadgeClass(task.priority)}`}>
                        {task.priority}
                      </span>
                      {task.category && (
                        <span style={{ fontSize: '11px', color: 'var(--text-muted)', background: 'var(--bg-tertiary)', padding: '2px 8px', borderRadius: 'var(--radius-sm)' }}>
                          {task.category}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Due Date & Controls */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  {task.dueDate && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-muted)' }}>
                      <Calendar size={15} />
                      <span>{new Date(task.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                    </div>
                  )}

                  {/* Status Dropdown */}
                  <select
                    value={task.status}
                    onChange={(e) => updateTaskStatus(task.id, e.target.value)}
                    style={{
                      background: 'var(--bg-input)',
                      border: '1px solid var(--border-color)',
                      color: 'var(--text-primary)',
                      padding: '6px 10px',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '12px',
                      fontWeight: '600',
                      outline: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    <option value="to-do">To Do</option>
                    <option value="in-progress">In Progress</option>
                    <option value="review">In Review</option>
                    <option value="completed">Completed</option>
                  </select>

                  {/* Expand Subtasks Toggle */}
                  {subtasksCount > 0 && (
                    <button className="btn-icon" onClick={() => toggleExpand(task.id)} style={{ width: '32px', height: '32px' }}>
                      {isExpanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                    </button>
                  )}

                  {/* Edit / Delete */}
                  <button className="btn-icon" onClick={() => setActiveTaskModal(task)} style={{ width: '32px', height: '32px' }}>
                    <Edit3 size={16} />
                  </button>
                  <button className="btn-icon" onClick={() => deleteTask(task.id)} style={{ width: '32px', height: '32px', color: '#ef4444' }}>
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              {/* Subtasks Expanded Panel */}
              {isExpanded && subtasksCount > 0 && (
                <div style={{ marginTop: '14px', paddingTop: '12px', borderTop: '1px solid var(--border-color)', paddingLeft: '36px' }}>
                  <div style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-muted)', marginBottom: '8px' }}>
                    SUBTASKS ({completedSubtasks}/{subtasksCount})
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {task.subtasks.map(st => (
                      <label key={st.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '13px', color: 'var(--text-secondary)' }}>
                        <input
                          type="checkbox"
                          checked={st.completed}
                          onChange={() => handleSubtaskToggle(task, st.id)}
                          style={{ accentColor: 'var(--accent-primary)', width: '16px', height: '16px' }}
                        />
                        <span style={{ textDecoration: st.completed ? 'line-through' : 'none' }}>
                          {st.title}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {tasks.length === 0 && (
          <div style={{ padding: '60px 20px', textAlign: 'center', color: 'var(--text-muted)' }}>
            No tasks found matching current filters.
          </div>
        )}
      </div>
    </div>
  );
};

export default ListView;
