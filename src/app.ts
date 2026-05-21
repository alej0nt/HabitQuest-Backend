import express from 'express';
import cors from 'cors';
import { ENV } from './config/env';
import routes from './routes';
import { errorMiddleware } from './middlewares/error.middleware';
import { logger } from './utils/logger';

const app = express();

// ─── Middlewares globales ────────────────────
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── Log de requests en desarrollo ──────────
if (ENV.NODE_ENV === 'development') {
  app.use((req, _res, next) => {
    logger.debug(`${req.method} ${req.path}`);
    next();
  });
}

// ─── Health check ────────────────────────────
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', project: 'HabitQuest API', version: '1.0.0' });
});

// ─── Rutas principales ───────────────────────
app.use('/api', routes);

// ─── 404 handler ─────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ success: false, message: 'Ruta no encontrada' });
});

// ─── Error handler ───────────────────────────
app.use(errorMiddleware);

export default app;
