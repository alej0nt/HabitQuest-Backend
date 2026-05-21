import { Router } from 'express';
import { userController } from '../controllers/user.controller';
import { authMiddleware, adminMiddleware } from '../middlewares/auth.middleware';

const router = Router();

// GET  /api/users/profile        - HU3 (ver perfil)
router.get('/profile', authMiddleware, userController.getProfile);

// PUT  /api/users/profile        - HU3 (editar perfil)
router.put('/profile', authMiddleware, userController.updateProfile);

// GET  /api/users                - RF4 (solo admin)
router.get('/', authMiddleware, adminMiddleware, userController.getAllUsers);

export default router;
