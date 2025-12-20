import { Request, Response, NextFunction } from 'express';
import { JwtService } from '../../auth/JwtService';

export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: 'Token requerido' });
  }

  const [, token] = authHeader.split(' ');

  try {
    const decoded = JwtService.verify(token);
    (req as any).user = decoded;
    next();
  } catch {
    return res.status(401).json({ message: 'Token inválido' });
  }
}
