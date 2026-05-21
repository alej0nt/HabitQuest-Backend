import { Request, Response, NextFunction } from 'express';
import { achievementService } from '../services/achievement.service';
import { sendSuccess, sendError } from '../utils/response';

export const achievementController = {
  async getMyAchievements(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) { sendError(res, 'No autenticado', 401); return; }
      const achievements = await achievementService.getUserAchievements(req.user.userId);
      sendSuccess(res, achievements, 'Logros obtenidos');
    } catch (err) { next(err); }
  },
};
