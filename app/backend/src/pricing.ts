import { coupons } from './seed.js';
import { isFaultActive } from './faults.js';

export const VAT_RATE = 0.19;
export const FREE_SHIPPING_FROM_CENTS = 5000;
export const SHIPPING_COSTS_CENTS = { standard: 490, express: 990 } as const;
export type ShippingMethod = keyof typeof SHIPPING_COSTS_CENTS;

export interface PricedLine {
  priceCents: number;
  quantity: number;
}

export interface CartTotals {
  subtotalCents: number;
  discountCents: number;
  totalCents: number;
  vatCents: number;
}

export function couponPercent(code: string | null | undefined): number {
  if (!code) return 0;
  return coupons[code.toUpperCase()] ?? 0;
}

export function calculateTotals(lines: PricedLine[], coupon: string | null): CartTotals {
  const subtotalCents = lines.reduce((sum, line) => sum + line.priceCents * line.quantity, 0);
  let discountCents = Math.round((subtotalCents * couponPercent(coupon)) / 100);
  if (isFaultActive('cart-total-bug')) {
    discountCents *= 2;
  }
  const totalCents = Math.max(subtotalCents - discountCents, 0);
  return { subtotalCents, discountCents, totalCents, vatCents: vatIncluded(totalCents) };
}

export function shippingCents(method: ShippingMethod, goodsTotalCents: number): number {
  if (method === 'standard' && goodsTotalCents >= FREE_SHIPPING_FROM_CENTS) return 0;
  return SHIPPING_COSTS_CENTS[method];
}

/** Enthaltene Mehrwertsteuer bei Bruttopreisen. */
export function vatIncluded(grossCents: number): number {
  return Math.round(grossCents - grossCents / (1 + VAT_RATE));
}
