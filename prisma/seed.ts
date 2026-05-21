import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Ejecutando seed de logros...');

  const achievements = [
    // ── Logros de nivel ──────────────────────────────
    {
      name: 'Aventurero',
      description: 'Alcanza el nivel 2',
      icon: '⚔️',
      condition: 'level_2',
      xpReward: 20,
    },
    {
      name: 'Guerrero',
      description: 'Alcanza el nivel 5',
      icon: '🛡️',
      condition: 'level_5',
      xpReward: 50,
    },
    {
      name: 'Héroe',
      description: 'Alcanza el nivel 10',
      icon: '🏆',
      condition: 'level_10',
      xpReward: 100,
    },
    {
      name: 'Leyenda',
      description: 'Alcanza el nivel 20',
      icon: '👑',
      condition: 'level_20',
      xpReward: 250,
    },

    // ── Logros de hábitos completados ─────────────────
    {
      name: 'Primer paso',
      description: 'Completa tu primer hábito',
      icon: '👣',
      condition: 'total_1',
      xpReward: 10,
    },
    {
      name: 'En racha',
      description: 'Completa 10 hábitos en total',
      icon: '🔥',
      condition: 'total_10',
      xpReward: 30,
    },
    {
      name: 'Disciplinado',
      description: 'Completa 50 hábitos en total',
      icon: '💪',
      condition: 'total_50',
      xpReward: 75,
    },
    {
      name: 'Imparable',
      description: 'Completa 100 hábitos en total',
      icon: '🚀',
      condition: 'total_100',
      xpReward: 150,
    },

    // ── Logros de racha ──────────────────────────────
    {
      name: 'Constante',
      description: 'Completa hábitos 3 días seguidos',
      icon: '📅',
      condition: 'streak_3',
      xpReward: 25,
    },
    {
      name: 'Semana perfecta',
      description: 'Completa hábitos 7 días seguidos',
      icon: '🌟',
      condition: 'streak_7',
      xpReward: 75,
    },
    {
      name: 'Mes de hierro',
      description: 'Completa hábitos 30 días seguidos',
      icon: '💎',
      condition: 'streak_30',
      xpReward: 300,
    },

    // ── Logros de XP acumulado ────────────────────────
    {
      name: 'Acumulador',
      description: 'Gana 500 XP en total',
      icon: '✨',
      condition: 'xp_500',
      xpReward: 50,
    },
    {
      name: 'Maestro del XP',
      description: 'Gana 2000 XP en total',
      icon: '🌈',
      condition: 'xp_2000',
      xpReward: 100,
    },
  ];

  for (const achievement of achievements) {
    await prisma.achievement.upsert({
      where: { id: (await prisma.achievement.findFirst({ where: { condition: achievement.condition } }))?.id ?? 0 },
      update: achievement,
      create: achievement,
    });
  }

  console.log(`✅ ${achievements.length} logros creados/actualizados`);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
