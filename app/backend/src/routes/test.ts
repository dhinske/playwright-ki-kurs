import { Router } from 'express';
import { clearSessions } from '../auth.js';
import { resetDatabase } from '../db.js';
import { activeFaults } from '../faults.js';

/** Nur im Testmodus eingebunden (npm run start:test oder SHOP_MODE=test). */
export const testRouter = Router();

testRouter.post('/reset', (_req, res) => {
  resetDatabase();
  clearSessions();
  res.status(204).end();
});

testRouter.get('/faults', (_req, res) => {
  res.json({ faults: activeFaults() });
});
