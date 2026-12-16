// Ü2.3 Klasse Cart: Musterlösung

export interface Product {
  id: number;
  name: string;
  priceCents: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export class Cart {
  private readonly items: CartItem[] = [];
  private subtotalCents = 0;

  constructor(private readonly couponPercent = 0) {}

  add(product: Product, quantity = 1): void {
    this.items.push({ product, quantity });
    this.subtotalCents += product.priceCents * quantity;
  }

  remove(productId: number): void {
    const index = this.items.findIndex((item) => item.product.id === productId);
    const item = this.items[index];
    if (!item) {
      return;
    }
    this.items.splice(index, 1);
    this.subtotalCents -= item.product.priceCents * item.quantity;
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
