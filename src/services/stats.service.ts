import { prisma } from '../config/database';
import { NotFoundError } from '../utils/errors';

export const statsService = {
  // HU10 / RF14 - Historial de hábitos + estadísticas generales
  async getUserStats(userId: number) {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundError('Usuario no encontrado');

    const [totalHabits, totalCompleted, recentLogs] = await Promise.all([
      prisma.habit.count({ where: { userId, isActive: true } }),
      prisma.habitLog.count({ where: { userId } }),
      prisma.habitLog.findMany({
        where: { userId },
        include: { habit: { select: { name: true, difficulty: true } } },
        orderBy: { completedAt: 'desc' },
        take: 10,
      }),
    ]);

    // Hábito más completado (RF15)
    const habitFrequency = await prisma.habitLog.groupBy({
      by: ['habitId'],
      where: { userId },
      _count: { habitId: true },
      orderBy: { _count: { habitId: 'desc' } },
      take: 1,
    });

    let mostCompletedHabit = null;
    if (habitFrequency.length > 0) {
      mostCompletedHabit = await prisma.habit.findUnique({
        where: { id: habitFrequency[0].habitId },
        select: { name: true, type: true },
      });
    }

    // XP total ganado
    const totalXpResult = await prisma.habitLog.aggregate({
      where: { userId },
      _sum: { xpEarned: true },
    });

    return {
      totalHabits,
      totalCompleted,
      totalXpEarned: totalXpResult._sum.xpEarned || 0,
      mostCompletedHabit,
      recentLogs,
      currentLevel: user.level,
      currentXp: user.xp,
      xpToNextLevel: user.xpToNextLevel,
    };
  },

  // RF16 - Historial por fecha (últimos 7 días)
  async getWeeklyHistory(userId: number) {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    return prisma.habitLog.findMany({
      where: { userId, completedAt: { gte: sevenDaysAgo } },
      include: { habit: { select: { name: true, type: true, difficulty: true } } },
      orderBy: { completedAt: 'asc' },
    });
  },
};
