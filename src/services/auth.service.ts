import bcrypt from 'bcryptjs';
import { prisma } from '../config/database';
import { signToken } from '../config/jwt';
import { ENV } from '../config/env';
import { ConflictError, UnauthorizedError } from '../utils/errors';
import { xpForLevel } from '../types';

export interface RegisterDTO {
  name: string;
  email: string;
  password: string;
  playerClass: string;
}

export interface LoginDTO {
  email: string;
  password: string;
}

export const authService = {
  // HU1 - Registro de usuario
  async register(data: RegisterDTO) {
    const existing = await prisma.user.findUnique({ where: { email: data.email } });
    if (existing) throw new ConflictError('El correo ya está registrado');

    const hashedPassword = await bcrypt.hash(data.password, ENV.BCRYPT_ROUNDS);

    const user = await prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        password: hashedPassword,
        playerClass: data.playerClass,
        xpToNextLevel: xpForLevel(1),
      },
      select: {
        id: true, name: true, email: true, avatar: true,
        role: true, playerClass: true, level: true, xp: true, xpToNextLevel: true, createdAt: true,
      },
    });

    const token = signToken({
      userId: user.id,
      email: user.email,
      role: user.role,
      playerClass: user.playerClass,
    });
    return { user, token };
  },

  // HU2 - Login
  async login(data: LoginDTO) {
    const user = await prisma.user.findUnique({ where: { email: data.email } });
    if (!user) throw new UnauthorizedError('Credenciales incorrectas');

    const isValid = await bcrypt.compare(data.password, user.password);
    if (!isValid) throw new UnauthorizedError('Credenciales incorrectas');

    const token = signToken({
      userId: user.id,
      email: user.email,
      role: user.role,
      playerClass: user.playerClass,
    });

    const { password: _, ...userWithoutPassword } = user;
    return { user: userWithoutPassword, token };
  },
};
