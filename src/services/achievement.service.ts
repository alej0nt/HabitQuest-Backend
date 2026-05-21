import { prisma } from '../config/database';
import { logger } from '../utils/logger';

export interface AchievementRow {
  id: number;
  name: string;
  description: string;
  icon: string | null;
  condition: string;
  xpReward: number;
  createdAt: Date;
}

interface UnlockedRow {
  achievementId: number;
  unlockedAt: Date;
}

interface HabitLogDate {
  completedAt: Date;
}

export const achievementService = {
  async getUserAchievements(userId: number) {
    const all: AchievementRow[] = await prisma.achievement.findMany({
      orderBy: { id: 'asc' },
    });

    const unlocked: UnlockedRow[] = await prisma.userAchievement.findMany({
      where: { userId },
      select: { achievementId: true, unlockedAt: true },
    });

    const unlockedMap = new Map<number, Date>(
      unlocked.map((u: UnlockedRow) => [u.achievementId, u.unlockedAt])
    );

    return all.map((a: AchievementRow) => ({
      ...a,
      unlocked: unlockedMap.has(a.id),
      unlockedAt: unlockedMap.get(a.id) ?? null,
    }));
  },

  async checkAndUnlock(userId: number): Promise<AchievementRow[]> {
    const [user, totalCompleted, allAchievements, alreadyUnlocked] = await Promise.all([
      prisma.user.findUnique({ where: { id: userId } }),
      prisma.habitLog.count({ where: { userId } }),
      prisma.achievement.findMany() as Promise<AchievementRow[]>,
      prisma.userAchievement.findMany({
        where: { userId },
        select: { achievementId: true },
      }) as Promise<{ achievementId: number }[]>,
    ]);

    if (!user) return [];

    const unlockedIds = new Set<number>(alreadyUnlocked.map((u) => u.achievementId));
    const newlyUnlocked: AchievementRow[] = [];

    const xpResult = await prisma.habitLog.aggregate({
      where: { userId },
      _sum: { xpEarned: true },
    });
    const totalXp: number = (xpResult._sum as { xpEarned: number | null }).xpEarned ?? 0;

    for (const achievement of allAchievements) {
      if (unlockedIds.has(achievement.id)) continue;

      const underscoreIndex = achievement.condition.indexOf('_');
      const type = achievement.condition.substring(0, underscoreIndex);
      const value = parseInt(achievement.condition.substring(underscoreIndex + 1));

      let conditionMet = false;

      if (type === 'level') {
        conditionMet = (user.level as number) >= value;
      } else if (type === 'total') {
        conditionMet = totalCompleted >= value;
      } else if (type === 'xp') {
        conditionMet = totalXp >= value;
      } else if (type === 'streak') {
        conditionMet = await checkStreak(userId, value);
      }

      if (conditionMet) {
        await prisma.userAchievement.create({
          data: { userId, achievementId: achievement.id },
        });

        if (achievement.xpReward > 0) {
          await prisma.user.update({
            where: { id: userId },
            data: { xp: { increment: achievement.xpReward } },
          });
        }

        newlyUnlocked.push(achievement);
        logger.info(`🏆 Usuario ${userId} desbloqueó: "${achievement.name}"`);
      }
    }

    return newlyUnlocked;
  },
};

async function checkStreak(userId: number, days: number): Promise<boolean> {
  const logs: HabitLogDate[] = await prisma.habitLog.findMany({
    where: { userId },
    orderBy: { completedAt: 'desc' },
    select: { completedAt: true },
  });

  if (logs.length === 0) return false;

  const uniqueDates = [
    ...new Set(logs.map((l: HabitLogDate) => l.completedAt.toISOString().split('T')[0])),
  ].sort().reverse();

  if (uniqueDates.length < days) return false;

  let streak = 1;
  for (let i = 1; i < uniqueDates.length; i++) {
    const prev = new Date(uniqueDates[i - 1] as string);
    const curr = new Date(uniqueDates[i] as string);
    const diffDays = Math.round((prev.getTime() - curr.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      streak++;
      if (streak >= days) return true;
    } else {
      break;
    }
  }

  return streak >= days;
}
