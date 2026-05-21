// Tipos compartidos de HabitQuest

export enum Role {
  USER = 'USER',
  ADMIN = 'ADMIN',
}

export enum CharacterClass {
  GUERRERO = 'GUERRERO',
  MAGO = 'MAGO',
  PICARO = 'PICARO',
  ARQUERO = 'ARQUERO',
}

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

// XP por dificultad (RF9, RF8 Admin)
export const XP_BY_DIFFICULTY: Record<HabitDifficulty, number> = {
  [HabitDifficulty.FACIL]: 10,
  [HabitDifficulty.MEDIA]: 25,
  [HabitDifficulty.DIFICIL]: 50,
};

// XP necesario para subir de nivel (RF10)
export function xpForLevel(level: number): number {
  return Math.floor(100 * Math.pow(1.5, level - 1));
}
