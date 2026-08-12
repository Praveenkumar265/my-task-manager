import express from 'express';
import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import authRoutes from './routes/auth.js';
import createTasksRouter from './routes/tasks.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

const app    = express();
const server = http.createServer(app);
const io     = new SocketIOServer(server, {
  cors: { origin: '*', methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'] }
});

// ── Middleware (MUST be before routes and static serving) ──
app.use(cors());

// Increase body limit to 10mb so base64-encoded avatar images are accepted
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// ── API Routes ─────────────────────────────────────────────
app.use('/api/auth',  authRoutes);
app.use('/api/tasks', createTasksRouter(io));

// ── Serve Vite production build ────────────────────────────
const distPath = path.join(__dirname, '../dist');
app.use(express.static(distPath));

// SPA fallback — return index.html for any non-API route
app.get('*', (req, res) => {
  if (!req.path.startsWith('/api') && !req.path.startsWith('/socket.io')) {
    res.sendFile(path.join(distPath, 'index.html'));
  }
});

// ── WebSocket Logging ──────────────────────────────────────
io.on('connection', (socket) => {
  console.log(`⚡ Client connected: ${socket.id}`);
  socket.on('disconnect', () => console.log(`🔌 Client disconnected: ${socket.id}`));
});

// ── Start server ───────────────────────────────────────────
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 TaskFlow running on http://localhost:${PORT}`);
  console.log(`📡 WebSocket active`);
});
