/**
 * Fehlerschalter für Modul 6. Aktivierung über die Umgebungsvariable SHOP_FAULTS,
 * mehrere Werte durch Komma getrennt, zum Beispiel: SHOP_FAULTS=slow-search,api-500
 *
 * slow-search     Produktsuche antwortet zufällig verzögert (0 bis 2,5 s), erzeugt Flakiness
 * cart-total-bug  Gutschein wird doppelt abgezogen
 * api-500         POST /api/orders antwortet mit HTTP 500
 */
export type Fault = 'slow-search' | 'cart-total-bug' | 'api-500';

const active = new Set(
  (process.env.SHOP_FAULTS ?? '')
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean),
);

export function isFaultActive(fault: Fault): boolean {
  return active.has(fault);
}

export function activeFaults(): string[] {
  return [...active];
}
