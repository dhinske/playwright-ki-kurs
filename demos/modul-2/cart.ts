// Video 2.3: eine Klasse als Bauplan für Warenkorb-Objekte
import type { CartItem, Product } from './shop-types';

export class Cart {
  // private: nur die Klasse selbst darf die Liste ändern
  private readonly items: CartItem[] = [];
  private subtotalCents = 0;

  // Parameter Property: legt das Feld couponPercent an und setzt es in einem Schritt
  constructor(private readonly couponPercent: number = 0) {}

  add(product: Product, quantity = 1): void {
    this.items.push({ product, quantity });
    this.subtotalCents += product.priceCents * quantity;
  }

  itemCount(): number {
    return this.items.length;
  }

  /** Summe nach Rabatt, so gerechnet wie im Shop: Rabatt auf ganze Cent runden. */
  total(): number {
    const discountCents = Math.round((this.subtotalCents * this.couponPercent) / 100);
    return this.subtotalCents - discountCents;
  }
}
