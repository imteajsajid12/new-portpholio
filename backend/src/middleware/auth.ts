import type { NextFunction, Request, Response } from 'express';
import { getSession, getSessionToken } from '../lib/session.js';

export function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const token = getSessionToken(req);
  const session = token ? getSession(token) : null;

  if (!session) {
    res.status(401).json({ error: 'Unauthorized' });
    return;
  }

  res.locals.admin = session;
  next();
}
