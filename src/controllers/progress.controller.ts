import { Request, Response, NextFunction } from 'express';
import { progressService } from '../services/progress.service';
import { sendSuccess, sendError } from '../utils/response';

export const progressController = {
  async completeHabit(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) { sendError(res, 'No autenticado', 401); return; }
      const habitId = parseInt(req.params['habitId'] as string);
      const result = await progressService.completeHabit(req.user.userId, habitId);
      sendSuccess(res, result, result.leveledUp ? '¡Subiste de nivel! 🎉' : 'Hábito completado ✅');
    } catch (err) { next(err); }
  },

  async getProgress(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) { sendError(res, 'No autenticado', 401); return; }
      const progress = await progressService.getUserProgress(req.user.userId);
      sendSuccess(res, progress, 'Progreso obtenido');
    } catch (err) { next(err); }
  },
};
