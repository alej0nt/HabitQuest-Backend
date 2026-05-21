import { Router } from 'express';
import { statsController } from '../controllers/stats.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

// GET /api/stats          - HU10 - Estadísticas generales
router.get('/', authMiddleware, statsController.getStats);

// GET /api/stats/weekly   - RF16 - Historial semanal
router.get('/weekly', authMiddleware, statsController.getWeeklyHistory);

export default router;
