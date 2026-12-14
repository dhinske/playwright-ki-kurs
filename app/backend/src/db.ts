import { DatabaseSync } from 'node:sqlite';
import { hashPassword } from './auth.js';
import { seedProducts, seedUsers } from './seed.js';

export const db = new DatabaseSync(':memory:');

db.exec(`
  PRAGMA foreign_keys = ON;

  CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    name TEXT NOT NULL,
    locked INTEGER NOT NULL DEFAULT 0
  );

  CREATE TABLE products (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    category TEXT NOT NULL,
    price_cents INTEGER NOT NULL,
    stock INTEGER NOT NULL,
    icon TEXT NOT NULL
  );

  CREATE TABLE cart_items (
    id INTEGER PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    product_id INTEGER NOT NULL REFERENCES products(id),
    quantity INTEGER NOT NULL,
    UNIQUE (user_id, product_id)
  );

  CREATE TABLE carts (
    user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    coupon TEXT
  );

  CREATE TABLE orders (
    id INTEGER PRIMARY KEY,
    order_number TEXT NOT NULL UNIQUE,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TEXT NOT NULL,
    status TEXT NOT NULL,
    shipping_method TEXT NOT NULL,
    payment_method TEXT NOT NULL,
    address_json TEXT NOT NULL,
    subtotal_cents INTEGER NOT NULL,
    discount_cents INTEGER NOT NULL,
    shipping_cents INTEGER NOT NULL,
    total_cents INTEGER NOT NULL
  );

  CREATE TABLE order_items (
    id INTEGER PRIMARY KEY,
    order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    price_cents INTEGER NOT NULL,
    quantity INTEGER NOT NULL
  );
`);

/** Setzt alle Daten auf den Seed-Stand zurück. */
export function resetDatabase(): void {
  db.exec(`
    DELETE FROM order_items;
    DELETE FROM orders;
    DELETE FROM cart_items;
    DELETE FROM carts;
    DELETE FROM products;
    DELETE FROM users;
  `);

  const insertUser = db.prepare('INSERT INTO users (email, password_hash, name, locked) VALUES (?, ?, ?, ?)');
  for (const user of seedUsers) {
    insertUser.run(user.email, hashPassword(user.password), user.name, user.locked ? 1 : 0);
  }

  const insertProduct = db.prepare(
    'INSERT INTO products (id, name, description, category, price_cents, stock, icon) VALUES (?, ?, ?, ?, ?, ?, ?)',
  );
  seedProducts.forEach((product, index) => {
    insertProduct.run(
      index + 1,
      product.name,
      product.description,
      product.category,
      product.priceCents,
      product.stock,
      product.icon,
    );
  });
}

resetDatabase();
