import { Router } from 'express';
import { z } from 'zod';
import { db } from '../db.js';
import { requireLogin, type SessionUser } from '../auth.js';
import { clearCart, loadCart } from '../cart.js';
import { isFaultActive } from '../faults.js';
import { shippingCents, vatIncluded } from '../pricing.js';

const DECLINED_CARD = '4000000000000002';

const orderSchema = z
  .object({
    address: z.object({
      name: z.string().trim().min(2, 'Bitte geben Sie einen Namen ein.'),
      street: z.string().trim().min(3, 'Bitte geben Sie Straße und Hausnummer ein.'),
      zip: z
        .string()
        .trim()
        .regex(/^\d{5}$/, 'Die Postleitzahl muss fünf Ziffern haben.'),
      city: z.string().trim().min(2, 'Bitte geben Sie einen Ort ein.'),
    }),
    shipping: z.enum(['standard', 'express']),
    payment: z.enum(['invoice', 'card']),
    cardNumber: z.string().optional(),
  })
  .refine((data) => data.payment !== 'card' || /^\d{16}$/.test((data.cardNumber ?? '').replace(/\s/g, '')), {
    message: 'Bitte geben Sie eine gültige Kartennummer mit 16 Ziffern ein.',
  });

interface OrderRow {
  id: number;
  order_number: string;
  created_at: string;
  status: string;
  shipping_method: string;
  payment_method: string;
  address_json: string;
  subtotal_cents: number;
  discount_cents: number;
  shipping_cents: number;
  total_cents: number;
}

interface OrderItemRow {
  product_id: number;
  name: string;
  price_cents: number;
  quantity: number;
}

function toOrder(row: OrderRow) {
  const items = db
    .prepare('SELECT product_id, name, price_cents, quantity FROM order_items WHERE order_id = ? ORDER BY id')
    .all(row.id) as unknown as OrderItemRow[];
  return {
    orderNumber: row.order_number,
    createdAt: row.created_at,
    status: row.status,
    shipping: row.shipping_method,
    payment: row.payment_method,
    address: JSON.parse(row.address_json) as unknown,
    items: items.map((item) => ({
      productId: item.product_id,
      name: item.name,
      priceCents: item.price_cents,
      quantity: item.quantity,
    })),
    subtotalCents: row.subtotal_cents,
    discountCents: row.discount_cents,
    shippingCents: row.shipping_cents,
    totalCents: row.total_cents,
    vatCents: vatIncluded(row.total_cents),
  };
}

function nextOrderNumber(): string {
  const row = db.prepare('SELECT COUNT(*) AS count FROM orders').get() as { count: number };
  return `TS-${String(100001 + row.count)}`;
}

export const ordersRouter = Router();
ordersRouter.use(requireLogin);

ordersRouter.get('/', (_req, res) => {
  const user = res.locals.user as SessionUser;
  const rows = db
    .prepare('SELECT * FROM orders WHERE user_id = ? ORDER BY id DESC')
    .all(user.id) as unknown as OrderRow[];
  res.json({ orders: rows.map(toOrder) });
});

ordersRouter.get('/:orderNumber', (req, res) => {
  const user = res.locals.user as SessionUser;
  const row = db
    .prepare('SELECT * FROM orders WHERE user_id = ? AND order_number = ?')
    .get(user.id, req.params.orderNumber) as OrderRow | undefined;
  if (!row) {
    res.status(404).json({ error: 'Bestellung nicht gefunden.' });
    return;
  }
  res.json({ order: toOrder(row) });
});

ordersRouter.post('/', (req, res) => {
  if (isFaultActive('api-500')) {
    res.status(500).json({ error: 'Interner Serverfehler.' });
    return;
  }
  const parsed = orderSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message ?? 'Ungültige Eingabe.' });
    return;
  }
  const user = res.locals.user as SessionUser;
  const cart = loadCart(user.id);
  if (cart.items.length === 0) {
    res.status(400).json({ error: 'Ihr Warenkorb ist leer.' });
    return;
  }
  const { address, shipping, payment, cardNumber } = parsed.data;
  if (payment === 'card' && cardNumber?.replace(/\s/g, '') === DECLINED_CARD) {
    res.status(402).json({ error: 'Die Zahlung wurde abgelehnt.' });
    return;
  }
  for (const item of cart.items) {
    const product = db.prepare('SELECT stock FROM products WHERE id = ?').get(item.productId) as { stock: number };
    if (product.stock < item.quantity) {
      res.status(409).json({ error: `${item.name} ist nicht mehr in ausreichender Menge verfügbar.` });
      return;
    }
  }

  const shippingCost = shippingCents(shipping, cart.totalCents);
  const orderNumber = nextOrderNumber();
  const result = db
    .prepare(
      `INSERT INTO orders (order_number, user_id, created_at, status, shipping_method, payment_method, address_json,
        subtotal_cents, discount_cents, shipping_cents, total_cents)
       VALUES (?, ?, ?, 'bestätigt', ?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(
      orderNumber,
      user.id,
      new Date().toISOString(),
      shipping,
      payment,
      JSON.stringify(address),
      cart.subtotalCents,
      cart.discountCents,
      shippingCost,
      cart.totalCents + shippingCost,
    );
  const orderId = Number(result.lastInsertRowid);
  const insertItem = db.prepare(
    'INSERT INTO order_items (order_id, product_id, name, price_cents, quantity) VALUES (?, ?, ?, ?, ?)',
  );
  const reduceStock = db.prepare('UPDATE products SET stock = stock - ? WHERE id = ?');
  for (const item of cart.items) {
    insertItem.run(orderId, item.productId, item.name, item.priceCents, item.quantity);
    reduceStock.run(item.quantity, item.productId);
  }
  clearCart(user.id);

  const row = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId) as unknown as OrderRow;
  res.status(201).json({ order: toOrder(row) });
});
