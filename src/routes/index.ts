import { Router } from 'express';
import authRoutes from './auth.routes';
import userRoutes from './user.routes';
import habitRoutes from './habit.routes';
import progressRoutes from './progress.routes';
import statsRoutes from './stats.routes';
import achievementRoutes from './achievement.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/habits', habitRoutes);
router.use('/progress', progressRoutes);
router.use('/stats', statsRoutes);
router.use('/achievements', achievementRoutes);

export default router;
