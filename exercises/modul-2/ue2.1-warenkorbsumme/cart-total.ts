// Ü2.1 Warenkorbsumme: Musterlösung

export interface CartLine {
  priceCents: number;
  quantity: number;
}

/** Summe einer Position in Cent: Preis mal Menge. */
export function lineTotal(line: CartLine): number {
  return line.priceCents * line.quantity;
}

/** Summe nach Gutschein in Cent. Nur SPAR10 gilt und zieht 10 % ab. */
export function totalWithCoupon(subtotalCents: number, coupon?: string): number {
  const percent = coupon === 'SPAR10' ? 10 : 0;
  const discountCents = Math.round((subtotalCents * percent) / 100);
  return subtotalCents - discountCents;
}
