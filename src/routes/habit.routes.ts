import { Router } from 'express';
import { habitController } from '../controllers/habit.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

// GET  /api/habits               - Listar hábitos del usuario
router.get('/', authMiddleware, habitController.getAll);

// POST /api/habits               - HU4 - Crear hábito
router.post('/', authMiddleware, habitController.create);

// PUT  /api/habits/:id           - HU5 - Editar hábito
router.put('/:id', authMiddleware, habitController.update);

// DELETE /api/habits/:id         - HU6 - Eliminar hábito
router.delete('/:id', authMiddleware, habitController.delete);

export default router;
