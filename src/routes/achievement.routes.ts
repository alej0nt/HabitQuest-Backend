import { Router } from 'express';
import { achievementController } from '../controllers/achievement.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

// GET /api/achievements   → todos los logros con estado desbloqueado/no
router.get('/', authMiddleware, achievementController.getMyAchievements);

export default router;
