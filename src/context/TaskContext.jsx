import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useSocket } from './SocketContext';

const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('kanban'); // 'kanban' | 'list' | 'calendar' | 'analytics'
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [activeTaskModal, setActiveTaskModal] = useState(null); // null or task object (or {} for new)
  const [toastNotification, setToastNotification] = useState(null);
  const { socket } = useSocket();

  const showToast = (message, type = 'info') => {
    setToastNotification({ id: Date.now(), message, type });
    setTimeout(() => setToastNotification(null), 3500);
  };

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (searchQuery) params.append('search', searchQuery);
      if (statusFilter !== 'all') params.append('status', statusFilter);
      if (priorityFilter !== 'all') params.append('priority', priorityFilter);
      if (categoryFilter !== 'all') params.append('category', categoryFilter);

      const res = await fetch(`/api/tasks?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setTasks(data);
      }
    } catch (err) {
      console.error('Error fetching tasks:', err);
    } finally {
      setLoading(false);
    }
  }, [searchQuery, statusFilter, priorityFilter, categoryFilter]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // Listen to WebSocket events for real-time task updates across clients
  useEffect(() => {
    if (!socket) return;

    const handleTaskCreated = (newTask) => {
      setTasks(prev => [newTask, ...prev.filter(t => t.id !== newTask.id)]);
      showToast(`✨ New Task created: "${newTask.title}"`, 'success');
    };

    const handleTaskUpdated = (updatedTask) => {
      setTasks(prev => prev.map(t => t.id === updatedTask.id ? updatedTask : t));
      showToast(`📝 Task updated: "${updatedTask.title}"`, 'info');
    };

    const handleTaskDeleted = ({ id }) => {
      setTasks(prev => prev.filter(t => t.id !== id));
      showToast(`🗑️ Task removed`, 'warning');
    };

    socket.on('task:created', handleTaskCreated);
    socket.on('task:updated', handleTaskUpdated);
    socket.on('task:deleted', handleTaskDeleted);

    return () => {
      socket.off('task:created', handleTaskCreated);
      socket.off('task:updated', handleTaskUpdated);
      socket.off('task:deleted', handleTaskDeleted);
    };
  }, [socket]);

  // CRUD Actions
  const createTask = async (taskData) => {
    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(taskData)
      });
      if (!res.ok) throw new Error('Failed to create task');
      const newTask = await res.json();
      setActiveTaskModal(null);
      return newTask;
    } catch (err) {
      showToast('Error creating task', 'error');
      console.error(err);
    }
  };

  const updateTask = async (id, taskData) => {
    try {
      // Optimistic update
      setTasks(prev => prev.map(t => t.id === id ? { ...t, ...taskData } : t));

      const res = await fetch(`/api/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(taskData)
      });
      if (!res.ok) throw new Error('Failed to update task');
      setActiveTaskModal(null);
    } catch (err) {
      showToast('Error updating task', 'error');
      fetchTasks();
    }
  };

  const updateTaskStatus = async (id, newStatus) => {
    try {
      // Optimistic update
      setTasks(prev => prev.map(t => t.id === id ? { ...t, status: newStatus } : t));

      const res = await fetch(`/api/tasks/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (!res.ok) throw new Error('Failed to update status');
    } catch (err) {
      console.error(err);
      fetchTasks();
    }
  };

  const deleteTask = async (id) => {
    try {
      // Optimistic remove
      setTasks(prev => prev.filter(t => t.id !== id));

      const res = await fetch(`/api/tasks/${id}`, {
        method: 'DELETE'
      });
      if (!res.ok) throw new Error('Failed to delete task');
      if (activeTaskModal?.id === id) setActiveTaskModal(null);
    } catch (err) {
      showToast('Error deleting task', 'error');
      fetchTasks();
    }
  };

  return (
    <TaskContext.Provider value={{
      tasks,
      loading,
      viewMode,
      setViewMode,
      searchQuery,
      setSearchQuery,
      statusFilter,
      setStatusFilter,
      priorityFilter,
      setPriorityFilter,
      categoryFilter,
      setCategoryFilter,
      activeTaskModal,
      setActiveTaskModal,
      toastNotification,
      showToast,
      createTask,
      updateTask,
      updateTaskStatus,
      deleteTask,
      refreshTasks: fetchTasks
    }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => useContext(TaskContext);
