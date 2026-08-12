import express from 'express';
import jwt from 'jsonwebtoken';
import { getDb, saveDb } from '../db.js';

const router = express.Router();
export const JWT_SECRET = 'taskflow_super_secret_jwt_key_2026';

// ── Register ───────────────────────────────────────────────
router.post('/register', (req, res) => {
  const { name, email, password, avatar, role } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email and password are required.' });
  }

  const db = getDb();

  const existing = db.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    return res.status(400).json({ error: 'An account with this email already exists.' });
  }

  // Use the avatar sent by the client, or generate a DiceBear one as fallback
  const avatarUrl = avatar
    || `https://api.dicebear.com/9.x/adventurer/svg?seed=${encodeURIComponent(name)}&backgroundColor=b6e3f4,c0aede,d1d4f9&radius=50`;

  const newUser = {
    id:        `usr_${Date.now()}`,
    name:      name.trim(),
    email:     email.toLowerCase().trim(),
    password,  // plain-text for local dev — hash in production
    avatar:    avatarUrl,
    role:      role || 'Member',
    createdAt: new Date().toISOString()
  };

  db.users.push(newUser);
  saveDb(db);

  const token = jwt.sign(
    { id: newUser.id, email: newUser.email, name: newUser.name },
    JWT_SECRET,
    { expiresIn: '7d' }
  );

  const { password: _pw, ...userOut } = newUser;
  return res.status(201).json({ user: userOut, token });
});

// ── Login ──────────────────────────────────────────────────
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  const db   = getDb();
  const user = db.users.find(u => u.email.toLowerCase() === email.toLowerCase().trim());

  if (!user || user.password !== password) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, name: user.name },
    JWT_SECRET,
    { expiresIn: '7d' }
  );

  const { password: _pw, ...userOut } = user;
  return res.json({ user: userOut, token });
});

// ── Get current user (token verify) ───────────────────────
router.get('/me', (req, res) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token provided.' });
  }

  try {
    const decoded = jwt.verify(header.split(' ')[1], JWT_SECRET);
    const db      = getDb();
    const user    = db.users.find(u => u.id === decoded.id);
    if (!user) return res.status(404).json({ error: 'User not found.' });

    const { password: _pw, ...userOut } = user;
    return res.json({ user: userOut });
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token.' });
  }
});

export default router;
