import { Router } from 'express';
import { authController } from '../controllers/auth.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

// POST /api/auth/register  - HU1
router.post('/register', authController.register);

// POST /api/auth/login     - HU2
router.post('/login', authController.login);

// GET  /api/auth/me        - Token info
router.get('/me', authMiddleware, authController.me);

export default router;
