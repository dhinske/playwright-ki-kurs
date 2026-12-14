import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';

export const SESSION_COOKIE = 'testshop_session';

export interface SessionUser {
  id: number;
  email: string;
  name: string;
}

const sessions = new Map<string, SessionUser>();

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString('hex');
  const hash = scryptSync(password, salt, 32).toString('hex');
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(':');
  if (!salt || !hash) return false;
  const candidate = scryptSync(password, salt, 32);
  return timingSafeEqual(candidate, Buffer.from(hash, 'hex'));
}

export function createSession(user: SessionUser): string {
  const token = randomBytes(24).toString('hex');
  sessions.set(token, user);
  return token;
}

export function destroySession(token: string | undefined): void {
  if (token) sessions.delete(token);
}

export function clearSessions(): void {
  sessions.clear();
}

export function currentUser(req: Request): SessionUser | undefined {
  const token = (req.cookies as Record<string, string | undefined> | undefined)?.[SESSION_COOKIE];
  return token ? sessions.get(token) : undefined;
}

/** Middleware: lässt nur angemeldete Nutzer durch und legt sie unter res.locals.user ab. */
export function requireLogin(req: Request, res: Response, next: NextFunction): void {
  const user = currentUser(req);
  if (!user) {
    res.status(401).json({ error: 'Bitte melden Sie sich an.' });
    return;
  }
  res.locals.user = user;
  next();
}
