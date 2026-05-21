import { prisma } from '../config/database';
import { NotFoundError, ForbiddenError } from '../utils/errors';
import { xpForLevel } from '../types';
import { logger } from '../utils/logger';
import { achievementService } from './achievement.service';

export const progressService = {
  // HU7 + HU8 - Marcar hábito completado, otorgar XP y verificar logros
  async completeHabit(userId: number, habitId: number) {
    const habit = await prisma.habit.findUnique({ where: { id: habitId } });
    if (!habit) throw new NotFoundError('Hábito no encontrado');
    if (habit.userId !== userId) throw new ForbiddenError('No puedes completar este hábito');

    // Registrar en historial
    const log = await prisma.habitLog.create({
      data: { habitId, userId, xpEarned: habit.xpReward },
    });

    // Actualizar XP y nivel del usuario (HU9, RF10)
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundError('Usuario no encontrado');

    let newXp = user.xp + habit.xpReward;
    let newLevel = user.level;
    let leveledUp = false;

    while (newXp >= xpForLevel(newLevel)) {
      newXp -= xpForLevel(newLevel);
      newLevel++;
      leveledUp = true;
      logger.info(`🎉 Usuario ${userId} subió al nivel ${newLevel}`);
    }

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        xp: newXp,
        level: newLevel,
        xpToNextLevel: xpForLevel(newLevel),
      },
      select: { id: true, level: true, xp: true, xpToNextLevel: true },
    });

    // RF12 - Verificar y desbloquear logros automáticamente
    const newAchievements = await achievementService.checkAndUnlock(userId);

    return {
      log,
      xpEarned: habit.xpReward,
      leveledUp,
      user: updatedUser,
      newAchievements, // lista de logros recién desbloqueados (puede ser [])
    };
  },

  // RF11 - Visualización de progreso del usuario
  async getUserProgress(userId: number) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        level: true, xp: true, xpToNextLevel: true,
        _count: { select: { habitLogs: true } },
      },
    });
    if (!user) throw new NotFoundError('Usuario no encontrado');

    const progressPercent = Math.floor((user.xp / user.xpToNextLevel) * 100);
    return { ...user, progressPercent };
  },
};
