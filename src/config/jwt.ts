import jwt from 'jsonwebtoken';
import { ENV } from './env';

export interface JwtPayload {
  userId: number;
  email: string;
  role: string;
  playerClass?: string;
}

export function signToken(payload: JwtPayload): string {
  return jwt.sign(payload, ENV.JWT_SECRET, {
    expiresIn: ENV.JWT_EXPIRES_IN as jwt.SignOptions['expiresIn'],
  });
}

export function verifyToken(token: string): JwtPayload {
  return jwt.verify(token, ENV.JWT_SECRET) as JwtPayload;
}
