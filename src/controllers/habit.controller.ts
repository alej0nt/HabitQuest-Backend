import { Request, Response, NextFunction } from 'express';
import { habitService } from '../services/habit.service';
import { sendSuccess, sendError } from '../utils/response';

export const habitController = {
  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) { sendError(res, 'No autenticado', 401); return; }
      const habit = await habitService.createHabit(req.user.userId, req.body);
      sendSuccess(res, habit, 'Hábito creado exitosamente', 201);
    } catch (err) { next(err); }
  },

  async getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) { sendError(res, 'No autenticado', 401); return; }
      const habits = await habitService.getUserHabits(req.user.userId);
      sendSuccess(res, habits, 'Hábitos obtenidos');
    } catch (err) { next(err); }
  },

  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) { sendError(res, 'No autenticado', 401); return; }
      const habitId = parseInt(req.params['id'] as string);
      const habit = await habitService.updateHabit(req.user.userId, habitId, req.body);
      sendSuccess(res, habit, 'Hábito actualizado');
    } catch (err) { next(err); }
  },

  async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) { sendError(res, 'No autenticado', 401); return; }
      const habitId = parseInt(req.params['id'] as string);
      await habitService.deleteHabit(req.user.userId, habitId);
      sendSuccess(res, null, 'Hábito eliminado');
    } catch (err) { next(err); }
  },
};
