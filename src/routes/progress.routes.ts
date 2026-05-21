import { Router } from 'express';
import { progressController } from '../controllers/progress.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

// POST /api/progress/habits/:habitId/complete - HU7 + HU8 - Completar hábito
router.post('/habits/:habitId/complete', authMiddleware, progressController.completeHabit);

// GET  /api/progress                         - RF11 - Ver progreso
router.get('/', authMiddleware, progressController.getProgress);

export default router;
