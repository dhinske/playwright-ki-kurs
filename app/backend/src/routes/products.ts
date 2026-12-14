import { Router } from 'express';
import { z } from 'zod';
import { db } from '../db.js';
import { isFaultActive } from '../faults.js';

interface ProductRow {
  id: number;
  name: string;
  description: string;
  category: string;
  price_cents: number;
  stock: number;
  icon: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  category: string;
  priceCents: number;
  stock: number;
  icon: string;
}

export function toProduct(row: ProductRow): Product {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    category: row.category,
    priceCents: row.price_cents,
    stock: row.stock,
    icon: row.icon,
  };
}

const sortOrders = {
  name: 'name COLLATE NOCASE ASC',
  'price-asc': 'price_cents ASC',
  'price-desc': 'price_cents DESC',
} as const;

const querySchema = z.object({
  q: z.string().trim().optional(),
  category: z.string().trim().optional(),
  maxPrice: z.coerce.number().positive().optional(),
  sort: z.enum(['name', 'price-asc', 'price-desc']).default('name'),
});

export const productsRouter = Router();

productsRouter.get('/', async (req, res) => {
  const parsed = querySchema.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: 'Ungültige Suchparameter.' });
    return;
  }
  const { q, category, maxPrice, sort } = parsed.data;

  if (isFaultActive('slow-search') && q) {
    await new Promise((resolve) => setTimeout(resolve, Math.random() * 2500));
  }

  const conditions: string[] = [];
  const params: (string | number)[] = [];
  if (q) {
    conditions.push('(name LIKE ? OR description LIKE ?)');
    params.push(`%${q}%`, `%${q}%`);
  }
  if (category) {
    conditions.push('category = ?');
    params.push(category);
  }
  if (maxPrice !== undefined) {
    conditions.push('price_cents <= ?');
    params.push(Math.round(maxPrice * 100));
  }
  const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const rows = db
    .prepare(`SELECT * FROM products ${where} ORDER BY ${sortOrders[sort]}`)
    .all(...params) as unknown as ProductRow[];
  res.json({ products: rows.map(toProduct), total: rows.length });
});

productsRouter.get('/categories', (_req, res) => {
  const rows = db.prepare('SELECT DISTINCT category FROM products ORDER BY category').all() as { category: string }[];
  res.json({ categories: rows.map((row) => row.category) });
});

productsRouter.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const row = Number.isInteger(id)
    ? (db.prepare('SELECT * FROM products WHERE id = ?').get(id) as ProductRow | undefined)
    : undefined;
  if (!row) {
    res.status(404).json({ error: 'Produkt nicht gefunden.' });
    return;
  }
  res.json({ product: toProduct(row) });
});
