import express from 'express';
import { getDb, saveDb } from '../db.js';

const router = express.Router();

export const createTasksRouter = (io) => {
  // GET all tasks (with optional search, filter by priority or status)
  router.get('/', (req, res) => {
    const db = getDb();
    let { search, status, priority, category } = req.query;

    let result = db.tasks;

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(t => 
        t.title.toLowerCase().includes(q) || 
        t.description.toLowerCase().includes(q) ||
        (t.category && t.category.toLowerCase().includes(q))
      );
    }

    if (status && status !== 'all') {
      result = result.filter(t => t.status === status);
    }

    if (priority && priority !== 'all') {
      result = result.filter(t => t.priority === priority);
    }

    if (category && category !== 'all') {
      result = result.filter(t => t.category === category);
    }

    res.json(result);
  });

  // POST create new task
  router.post('/', (req, res) => {
    const { title, description, priority, status, dueDate, category, assignee, subtasks } = req.body;

    if (!title || title.trim() === '') {
      return res.status(400).json({ error: 'Task title is required.' });
    }

    const db = getDb();
    const newTask = {
      id: `task_${Date.now()}`,
      title: title.trim(),
      description: description || '',
      priority: priority || 'medium',
      status: status || 'to-do',
      dueDate: dueDate || new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
      category: category || 'General',
      assignee: assignee || 'Unassigned',
      userId: req.user ? req.user.id : 'usr_demo',
      subtasks: Array.isArray(subtasks) ? subtasks : [],
      createdAt: new Date().toISOString()
    };

    db.tasks.unshift(newTask);
    saveDb(db);

    // Broadcast WebSocket event to all connected clients
    if (io) {
      io.emit('task:created', newTask);
    }

    res.status(201).json(newTask);
  });

  // PUT update full task
  router.put('/:id', (req, res) => {
    const { id } = req.params;
    const db = getDb();
    const index = db.tasks.findIndex(t => t.id === id);

    if (index === -1) {
      return res.status(404).json({ error: 'Task not found.' });
    }

    const updatedTask = {
      ...db.tasks[index],
      ...req.body,
      id // preserve ID
    };

    db.tasks[index] = updatedTask;
    saveDb(db);

    if (io) {
      io.emit('task:updated', updatedTask);
    }

    res.json(updatedTask);
  });

  // PATCH quick update status or subtask completion
  router.patch('/:id/status', (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    const db = getDb();
    const task = db.tasks.find(t => t.id === id);

    if (!task) {
      return res.status(404).json({ error: 'Task not found.' });
    }

    task.status = status;
    saveDb(db);

    if (io) {
      io.emit('task:updated', task);
    }

    res.json(task);
  });

  // DELETE task
  router.delete('/:id', (req, res) => {
    const { id } = req.params;
    const db = getDb();
    const initialLen = db.tasks.length;
    db.tasks = db.tasks.filter(t => t.id !== id);

    if (db.tasks.length === initialLen) {
      return res.status(404).json({ error: 'Task not found.' });
    }

    saveDb(db);

    if (io) {
      io.emit('task:deleted', { id });
    }

    res.json({ success: true, id });
  });

  return router;
};

export default createTasksRouter;
