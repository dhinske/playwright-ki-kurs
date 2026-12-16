// Video 2.3: Klassen und Objekte
// Ausführen: npx tsx demos/modul-2/2.3-klassen.ts
import { Cart } from './cart';
import { formatPrice } from './format';
import type { Product } from './shop-types';

const headphones: Product = { id: 1, name: 'Kabellose Kopfhörer', category: 'Elektronik', priceCents: 7999, stock: 25 };
const charger: Product = { id: 2, name: 'USB-C-Ladegerät 65 W', category: 'Elektronik', priceCents: 2999, stock: 40 };

// Zwei Objekte aus demselben Bauplan, jedes mit eigenem Zustand
const cart = new Cart();
cart.add(headphones);
cart.add(charger, 2);

const cartWithCoupon = new Cart(10); // wie Gutschein SPAR10
cartWithCoupon.add(headphones);

console.log('Positionen:', cart.itemCount(), 'Summe:', formatPrice(cart.total()));
console.log('Mit SPAR10:', formatPrice(cartWithCoupon.total()));
