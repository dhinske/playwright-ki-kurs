import { Router } from 'express';
import { z } from 'zod';
import { db } from '../db.js';
import { SESSION_COOKIE, createSession, currentUser, destroySession, hashPassword, verifyPassword } from '../auth.js';

interface UserRow {
  id: number;
  email: string;
  name: string;
  password_hash: string;
  locked: number;
}

const loginSchema = z.object({
  email: z.string().trim().min(1),
  password: z.string().min(1),
});

const registerSchema = z.object({
  name: z.string().trim().min(2, 'Bitte geben Sie Ihren Namen ein.'),
  email: z.email('Bitte geben Sie eine gültige E-Mail-Adresse ein.'),
  password: z.string().min(8, 'Das Passwort muss mindestens 8 Zeichen lang sein.'),
});

export const authRouter = Router();

authRouter.post('/login', (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Bitte E-Mail und Passwort eingeben.' });
    return;
  }
  const { email, password } = parsed.data;
  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email.toLowerCase()) as UserRow | undefined;
  if (!user || !verifyPassword(password, user.password_hash)) {
    res.status(401).json({ error: 'E-Mail oder Passwort ist falsch.' });
    return;
  }
  if (user.locked) {
    res.status(403).json({ error: 'Dieses Konto ist gesperrt.' });
    return;
  }
  const sessionUser = { id: user.id, email: user.email, name: user.name };
  res.cookie(SESSION_COOKIE, createSession(sessionUser), { httpOnly: true, sameSite: 'lax', path: '/' });
  res.json({ user: sessionUser });
});

authRouter.post('/logout', (req, res) => {
  destroySession((req.cookies as Record<string, string | undefined>)[SESSION_COOKIE]);
  res.clearCookie(SESSION_COOKIE, { path: '/' });
  res.status(204).end();
});

authRouter.post('/register', (req, res) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message ?? 'Ungültige Eingabe.' });
    return;
  }
  const { name, password } = parsed.data;
  const email = parsed.data.email.toLowerCase();
  const exists = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
  if (exists) {
    res.status(409).json({ error: 'Für diese E-Mail-Adresse gibt es bereits ein Konto.' });
    return;
  }
  const result = db
    .prepare('INSERT INTO users (email, password_hash, name, locked) VALUES (?, ?, ?, 0)')
    .run(email, hashPassword(password), name);
  const sessionUser = { id: Number(result.lastInsertRowid), email, name };
  res.cookie(SESSION_COOKIE, createSession(sessionUser), { httpOnly: true, sameSite: 'lax', path: '/' });
  res.status(201).json({ user: sessionUser });
});

authRouter.get('/me', (req, res) => {
  const user = currentUser(req);
  if (!user) {
    res.status(401).json({ error: 'Nicht angemeldet.' });
    return;
  }
  res.json({ user });
});
