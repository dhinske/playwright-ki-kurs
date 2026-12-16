// Video 2.4: Async/Await und Promises
// Vorher in einem zweiten Terminal den Shop starten: npm start
// Ausführen: npx tsx demos/modul-2/2.4-async.ts
import type { Product } from './shop-types';

interface ProductList {
  products: Product[];
  total: number;
}

// async-Funktion: Sie liefert sofort ein Promise, das Ergebnis kommt später
async function searchProducts(query: string): Promise<ProductList> {
  const response = await fetch(`http://localhost:3000/api/products?q=${encodeURIComponent(query)}`);
  return (await response.json()) as ProductList;
}

try {
  // 1. Ohne await: Wir bekommen nur die Zusage, nicht das Ergebnis
  const pending = searchProducts('Kopfhörer');
  console.log('Ohne await:', pending);

  // 2. Mit await: Warten, bis die Zusage eingelöst ist
  const result = await pending;
  console.log('Mit await:', result.total, result.products[0]?.name);

  // 3. Promise.all: mehrere unabhängige Aufrufe gleichzeitig starten und auf alle warten
  const [books, sport] = await Promise.all([searchProducts('Testen'), searchProducts('Yoga')]);
  console.log('Parallel:', books.total, sport.total);
} catch (error) {
  // In einem Hilfsskript sinnvoll. In Tests fangen wir Fehler nicht ab, sie sollen den Test rot machen.
  console.error('Shop nicht erreichbar? Erst npm start ausführen.', error);
}
