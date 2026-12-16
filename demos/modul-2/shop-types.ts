// Video 2.2: eigene Typen für die Daten des TestShops
// Die Felder entsprechen der API (app/backend/openapi.yaml), gekürzt auf das, was wir brauchen.

export interface Product {
  id: number;
  name: string;
  category: string;
  priceCents: number;
  stock: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

// Union Type: nur diese beiden Werte sind erlaubt
export type ShippingMethod = 'standard' | 'express';

export interface Order {
  items: CartItem[];
  shipping: ShippingMethod;
  coupon?: string; // optional: nicht jede Bestellung hat einen Gutschein
}
