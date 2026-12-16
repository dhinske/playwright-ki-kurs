// Video 2.2: Funktionen, eigene Typen und Module
// Ausführen: npx tsx demos/modul-2/2.2-funktionen.ts
import { formatPrice } from './format';
import type { CartItem, Order, Product, ShippingMethod } from './shop-types';

// 1. Ein Objekt mit eigenem Typ: Der Editor prüft jedes Feld
const headphones: Product = {
  id: 1,
  name: 'Kabellose Kopfhörer',
  category: 'Elektronik',
  priceCents: 7999,
  stock: 25,
};

// 2. Funktion mit Parametertyp und Rückgabetyp
function lineTotal(item: CartItem): number {
  return item.product.priceCents * item.quantity;
}

// 3. Pfeilfunktion mit Union Type: 'standard' oder 'express', sonst nichts
const shippingCents = (method: ShippingMethod, goodsCents: number): number => {
  if (method === 'standard' && goodsCents >= 5000) {
    return 0;
  }
  return method === 'express' ? 990 : 490;
};

// 4. Optionales Feld: coupon darf fehlen
const order: Order = {
  items: [{ product: headphones, quantity: 2 }],
  shipping: 'express',
};

// 5. Funktion als Argument: So ist test('…', async ({ page }) => { … }) aufgebaut
function step(title: string, body: () => void): void {
  console.log(`▶ ${title}`);
  body();
}

step('calculates the order', () => {
  const firstItem = order.items[0];
  if (!firstItem) {
    throw new Error('Die Bestellung ist leer.');
  }
  const goods = lineTotal(firstItem);
  console.log('Waren:', formatPrice(goods));
  console.log('Versand:', formatPrice(shippingCents(order.shipping, goods)));
  console.log('Gutschein:', order.coupon ?? 'keiner');
});
