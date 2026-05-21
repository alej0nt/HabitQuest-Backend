import { prisma } from '../config/database';
import { NotFoundError } from '../utils/errors';

export interface UpdateProfileDTO {
  name?: string;
  avatar?: string;
  playerClass?: string;
}

export const userService = {
  // HU3 - Actualizar perfil
  async updateProfile(userId: number, data: UpdateProfileDTO) {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundError('Usuario no encontrado');

    return prisma.user.update({
      where: { id: userId },
      data,
      select: {
        id: true, name: true, email: true, avatar: true,
        role: true, playerClass: true, level: true, xp: true, xpToNextLevel: true, updatedAt: true,
      },
    });
  },

  // RF4 - Consulta de usuarios (Admin)
  async getAllUsers() {
    return prisma.user.findMany({
      select: {
        id: true, name: true, email: true, avatar: true,
        role: true, playerClass: true, level: true, xp: true, createdAt: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  },

  async getUserById(userId: number) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true, name: true, email: true, avatar: true,
        role: true, playerClass: true, level: true, xp: true, xpToNextLevel: true, createdAt: true,
        _count: { select: { habits: true, habitLogs: true } },
      },
    });
    if (!user) throw new NotFoundError('Usuario no encontrado');
    return user;
  },
};
