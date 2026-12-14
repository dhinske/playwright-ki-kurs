import { Router } from 'express';
import { z } from 'zod';
import { db } from '../db.js';
import { requireLogin, type SessionUser } from '../auth.js';
import { loadCart, setCoupon } from '../cart.js';
import { couponPercent } from '../pricing.js';

const addSchema = z.object({
  productId: z.number().int().positive(),
  quantity: z.number().int().min(1).max(99).default(1),
});

const updateSchema = z.object({
  quantity: z.number().int().min(1).max(99),
});

const couponSchema = z.object({
  code: z.string().trim(),
});

export const cartRouter = Router();
cartRouter.use(requireLogin);

function userId(locals: Record<string, unknown>): number {
  return (locals.user as SessionUser).id;
}

cartRouter.get('/', (_req, res) => {
  res.json(loadCart(userId(res.locals)));
});

cartRouter.post('/items', (req, res) => {
  const parsed = addSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Ungültige Eingabe.' });
    return;
  }
  const { productId, quantity } = parsed.data;
  const product = db.prepare('SELECT stock FROM products WHERE id = ?').get(productId) as { stock: number } | undefined;
  if (!product) {
    res.status(404).json({ error: 'Produkt nicht gefunden.' });
    return;
  }
  const uid = userId(res.locals);
  const existing = db
    .prepare('SELECT quantity FROM cart_items WHERE user_id = ? AND product_id = ?')
    .get(uid, productId) as { quantity: number } | undefined;
  const newQuantity = (existing?.quantity ?? 0) + quantity;
  if (newQuantity > product.stock) {
    res.status(409).json({ error: 'Nicht genügend Artikel auf Lager.' });
    return;
  }
  db.prepare(
    `INSERT INTO cart_items (user_id, product_id, quantity) VALUES (?, ?, ?)
     ON CONFLICT(user_id, product_id) DO UPDATE SET quantity = excluded.quantity`,
  ).run(uid, productId, newQuantity);
  res.status(201).json(loadCart(uid));
});

cartRouter.patch('/items/:id', (req, res) => {
  const parsed = updateSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Die Menge muss zwischen 1 und 99 liegen.' });
    return;
  }
  const uid = userId(res.locals);
  const item = db
    .prepare(
      'SELECT c.id, p.stock FROM cart_items c JOIN products p ON p.id = c.product_id WHERE c.id = ? AND c.user_id = ?',
    )
    .get(Number(req.params.id), uid) as { id: number; stock: number } | undefined;
  if (!item) {
    res.status(404).json({ error: 'Artikel nicht im Warenkorb.' });
    return;
  }
  if (parsed.data.quantity > item.stock) {
    res.status(409).json({ error: 'Nicht genügend Artikel auf Lager.' });
    return;
  }
  db.prepare('UPDATE cart_items SET quantity = ? WHERE id = ?').run(parsed.data.quantity, item.id);
  res.json(loadCart(uid));
});

cartRouter.delete('/items/:id', (req, res) => {
  const uid = userId(res.locals);
  const result = db.prepare('DELETE FROM cart_items WHERE id = ? AND user_id = ?').run(Number(req.params.id), uid);
  if (result.changes === 0) {
    res.status(404).json({ error: 'Artikel nicht im Warenkorb.' });
    return;
  }
  res.json(loadCart(uid));
});

cartRouter.post('/coupon', (req, res) => {
  const parsed = couponSchema.safeParse(req.body);
  const code = parsed.success ? parsed.data.code.toUpperCase() : '';
  if (couponPercent(code) === 0) {
    res.status(400).json({ error: 'Dieser Gutscheincode ist ungültig.' });
    return;
  }
  const uid = userId(res.locals);
  setCoupon(uid, code);
  res.json(loadCart(uid));
});

cartRouter.delete('/coupon', (_req, res) => {
  const uid = userId(res.locals);
  setCoupon(uid, null);
  res.json(loadCart(uid));
});
