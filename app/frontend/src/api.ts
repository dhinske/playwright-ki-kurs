export interface Product {
  id: number;
  name: string;
  description: string;
  category: string;
  priceCents: number;
  stock: number;
  icon: string;
}

export interface User {
  id: number;
  email: string;
  name: string;
}

export interface CartItem {
  id: number;
  productId: number;
  name: string;
  icon: string;
  priceCents: number;
  quantity: number;
  lineTotalCents: number;
}

export interface Cart {
  items: CartItem[];
  coupon: string | null;
  itemCount: number;
  subtotalCents: number;
  discountCents: number;
  totalCents: number;
  vatCents: number;
}

export interface Address {
  name: string;
  street: string;
  zip: string;
  city: string;
}

export interface Order {
  orderNumber: string;
  createdAt: string;
  status: string;
  shipping: 'standard' | 'express';
  payment: 'invoice' | 'card';
  address: Address;
  items: { productId: number; name: string; priceCents: number; quantity: number }[];
  subtotalCents: number;
  discountCents: number;
  shippingCents: number;
  totalCents: number;
  vatCents: number;
}

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

export async function api<T>(path: string, options: { method?: string; body?: unknown } = {}): Promise<T> {
  const response = await fetch(`/api${path}`, {
    method: options.method ?? 'GET',
    headers: options.body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    credentials: 'same-origin',
  });
  if (response.status === 204) return undefined as T;
  const data = (await response.json().catch(() => ({}))) as { error?: string };
  if (!response.ok) {
    throw new ApiError(data.error ?? 'Unbekannter Fehler.', response.status);
  }
  return data as T;
}

const euro = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' });

export function formatPrice(cents: number): string {
  return euro.format(cents / 100);
}
