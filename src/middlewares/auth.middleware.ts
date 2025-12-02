

import { Request, Response, NextFunction } from 'express';
import { verifyJwt } from '../utils/jwt.util';

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const auth = req.headers.authorization;
  if (!auth?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized bitch' });
  }

  const token = auth.slice(7);

  try {
    const payload = verifyJwt(token);

    if (!payload) {
      return res.status(401).json({ error: 'Invalid or expired token' });
    }
    // attach user info to request for later use
    (req as any).user = {
      id: payload.userId,
      email: payload.email,
    };


    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}

