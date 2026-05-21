// Extiende el tipo Request de Express para incluir el usuario autenticado
import { JwtPayload } from '../config/jwt';

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}
