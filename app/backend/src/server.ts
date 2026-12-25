import express from 'express';
import cookieParser from 'cookie-parser';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { activeFaults } from './faults.js';
import { authRouter } from './routes/auth.js';
import { cartRouter } from './routes/cart.js';
import { ordersRouter } from './routes/orders.js';
import { productsRouter } from './routes/products.js';
import { testRouter } from './routes/test.js';

const port = Number(process.env.PORT ?? 3000);
const testMode = process.env.SHOP_MODE === 'test' || process.argv.includes('--mode=test');
const distDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../frontend/dist');

const app = express();
app.use(express.json());
app.use(cookieParser());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});
app.use('/api/auth', authRouter);
app.use('/api/products', productsRouter);
app.use('/api/cart', cartRouter);
app.use('/api/orders', ordersRouter);
if (testMode) {
  app.use('/api/test', testRouter);
}
app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'Unbekannter API-Pfad.' });
});

if (existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('/{*splat}', (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(port, (error) => {
  if (error) {
    // Express übergibt auch Startfehler an diesen Callback. Ohne die Prüfung meldet der Shop „läuft“, obwohl er nicht antwortet.
    const portInUse = (error as NodeJS.ErrnoException).code === 'EADDRINUSE';
    console.error(
      portInUse
        ? `Port ${port} ist belegt, wahrscheinlich läuft dort noch ein TestShop. Beende ihn zuerst (Strg+C in seinem Terminal).`
        : `TestShop konnte nicht starten: ${error.message}`,
    );
    process.exit(1);
  }
  console.log(`TestShop läuft auf http://localhost:${port}`);
  if (testMode) console.log('Testmodus aktiv: POST /api/test/reset ist verfügbar.');
  const faults = activeFaults();
  if (faults.length > 0) console.log(`Aktive Fehlerschalter: ${faults.join(', ')}`);
});
