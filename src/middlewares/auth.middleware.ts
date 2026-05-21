import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../config/jwt';
import { sendError } from '../utils/response';

// Middleware: verifica que el token JWT sea válido
export function authMiddleware(req: Request, res: Response, next: NextFunction): void {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      sendError(res, 'Token no proporcionado', 401);
      return;
    }

    const token = authHeader.split(' ')[1];
    const payload = verifyToken(token);
    req.user = payload;
    next();
  } catch {
    sendError(res, 'Token inválido o expirado', 401);
  }
}

// Middleware: verifica que el usuario sea ADMIN
export function adminMiddleware(req: Request, res: Response, next: NextFunction): void {
  if (!req.user || req.user.role !== 'ADMIN') {
    sendError(res, 'Acceso denegado: se requiere rol de administrador', 403);
    return;
  }
  next();
}
