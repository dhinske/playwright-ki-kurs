import { db } from './db.js';
import { calculateTotals, type CartTotals } from './pricing.js';

export interface CartItem {
  id: number;
  productId: number;
  name: string;
  icon: string;
  priceCents: number;
  quantity: number;
  lineTotalCents: number;
}

export interface Cart extends CartTotals {
  items: CartItem[];
  coupon: string | null;
  itemCount: number;
}

interface CartRow {
  id: number;
  product_id: number;
  name: string;
  icon: string;
  price_cents: number;
  quantity: number;
}

export function getCoupon(userId: number): string | null {
  const row = db.prepare('SELECT coupon FROM carts WHERE user_id = ?').get(userId) as
    { coupon: string | null } | undefined;
  return row?.coupon ?? null;
}

export function setCoupon(userId: number, coupon: string | null): void {
  db.prepare(
    'INSERT INTO carts (user_id, coupon) VALUES (?, ?) ON CONFLICT(user_id) DO UPDATE SET coupon = excluded.coupon',
  ).run(userId, coupon);
}

export function loadCart(userId: number): Cart {
  const rows = db
    .prepare(
      `SELECT c.id, c.product_id, p.name, p.icon, p.price_cents, c.quantity
       FROM cart_items c JOIN products p ON p.id = c.product_id
       WHERE c.user_id = ? ORDER BY c.id`,
    )
    .all(userId) as unknown as CartRow[];

  const items: CartItem[] = rows.map((row) => ({
    id: row.id,
    productId: row.product_id,
    name: row.name,
    icon: row.icon,
    priceCents: row.price_cents,
    quantity: row.quantity,
    lineTotalCents: row.price_cents * row.quantity,
  }));
  const coupon = getCoupon(userId);
  const totals = calculateTotals(items, coupon);
  return { items, coupon, itemCount: items.reduce((sum, item) => sum + item.quantity, 0), ...totals };
}

export function clearCart(userId: number): void {
  db.prepare('DELETE FROM cart_items WHERE user_id = ?').run(userId);
  db.prepare('DELETE FROM carts WHERE user_id = ?').run(userId);
}
