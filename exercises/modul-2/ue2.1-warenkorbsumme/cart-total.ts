// Ü2.1 Warenkorbsumme
// Ergänze die Typen und setze die beiden Funktionen um. Die Aufgabe steht in ue2.1-warenkorbsumme.md.

export interface CartLine {
  priceCents: number;
  quantity: number;
}

/** Summe einer Position in Cent: Preis mal Menge. */
export function lineTotal(line) {
  throw new Error('Ü2.1: lineTotal ist noch nicht umgesetzt');
}

/** Summe nach Gutschein in Cent. Nur SPAR10 gilt und zieht 10 % ab. */
export function totalWithCoupon(subtotalCents, coupon) {
  throw new Error('Ü2.1: totalWithCoupon ist noch nicht umgesetzt');
}
