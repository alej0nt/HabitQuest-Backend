import { Request, Response, NextFunction } from 'express';
import { statsService } from '../services/stats.service';
import { sendSuccess, sendError } from '../utils/response';

export const statsController = {
  async getStats(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) { sendError(res, 'No autenticado', 401); return; }
      const stats = await statsService.getUserStats(req.user.userId);
      sendSuccess(res, stats, 'Estadísticas obtenidas');
    } catch (err) { next(err); }
  },

  async getWeeklyHistory(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) { sendError(res, 'No autenticado', 401); return; }
      const history = await statsService.getWeeklyHistory(req.user.userId);
      sendSuccess(res, history, 'Historial semanal obtenido');
    } catch (err) { next(err); }
  },
};
