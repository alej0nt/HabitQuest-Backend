import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { userService } from '../services/user.service';
import { sendSuccess, sendError } from '../utils/response';

const updateProfileSchema = z.object({
  name: z.string().min(2).optional(),
  avatar: z.string().optional(),
  playerClass: z.enum(['GUERRERO', 'MAGO', 'PICARO', 'ARQUERO']).optional(),
});

export const userController = {
  async getProfile(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) { sendError(res, 'No autenticado', 401); return; }
      const user = await userService.getUserById(req.user.userId);
      sendSuccess(res, user, 'Perfil obtenido');
    } catch (err) { next(err); }
  },

  async updateProfile(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) { sendError(res, 'No autenticado', 401); return; }
      const data = updateProfileSchema.parse(req.body);
      const user = await userService.updateProfile(req.user.userId, data);
      sendSuccess(res, user, 'Perfil actualizado');
    } catch (err) { next(err); }
  },

  async getAllUsers(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const users = await userService.getAllUsers();
      sendSuccess(res, users, 'Lista de usuarios');
    } catch (err) { next(err); }
  },
};
