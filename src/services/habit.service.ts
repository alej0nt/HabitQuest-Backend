import { prisma } from '../config/database';
import { NotFoundError, ForbiddenError } from '../utils/errors';

// Enums locales (espejo de los de Prisma, hasta que se genere el cliente)
export enum HabitType {
  SALUD = 'SALUD',
  ESTUDIO = 'ESTUDIO',
  PRODUCTIVIDAD = 'PRODUCTIVIDAD',
  BIENESTAR = 'BIENESTAR',
  OTRO = 'OTRO',
}

export enum HabitDifficulty {
  FACIL = 'FACIL',
  MEDIA = 'MEDIA',
  DIFICIL = 'DIFICIL',
}

const XP_MAP: Record<string, number> = {
  FACIL: 10,
  MEDIA: 25,
  DIFICIL: 50,
};

export interface CreateHabitDTO {
  name: string;
  description?: string;
  type: string;
  difficulty: string;
}

export interface UpdateHabitDTO {
  name?: string;
  description?: string;
  type?: string;
  difficulty?: string;
}

export const habitService = {
  // HU4 - Crear hábito
  async createHabit(userId: number, data: CreateHabitDTO) {
    const xpReward = XP_MAP[data.difficulty] ?? 10;
    return prisma.habit.create({
      data: { ...data, userId, xpReward },
    });
  },

  async getUserHabits(userId: number) {
    return prisma.habit.findMany({
      where: { userId, isActive: true },
      orderBy: { createdAt: 'desc' },
    });
  },

  // HU5 - Editar hábito
  async updateHabit(userId: number, habitId: number, data: UpdateHabitDTO) {
    const habit = await prisma.habit.findUnique({ where: { id: habitId } });
    if (!habit) throw new NotFoundError('Hábito no encontrado');
    if (habit.userId !== userId) throw new ForbiddenError('No tienes permiso para editar este hábito');

    const xpReward = data.difficulty ? (XP_MAP[data.difficulty] ?? habit.xpReward) : habit.xpReward;

    return prisma.habit.update({
      where: { id: habitId },
      data: { ...data, xpReward },
    });
  },

  // HU6 - Eliminar hábito
  async deleteHabit(userId: number, habitId: number) {
    const habit = await prisma.habit.findUnique({ where: { id: habitId } });
    if (!habit) throw new NotFoundError('Hábito no encontrado');
    if (habit.userId !== userId) throw new ForbiddenError('No tienes permiso para eliminar este hábito');

    return prisma.habit.delete({ where: { id: habitId } });
  },
};
