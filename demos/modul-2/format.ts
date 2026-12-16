// Video 2.2: kleine Hilfsfunktion, die wir in anderen Dateien importieren

/** Formatiert einen Betrag in Cent so, wie der Shop ihn anzeigt, zum Beispiel "79,99 €". */
export function formatPrice(cents: number, currency = 'EUR'): string {
  return (cents / 100).toLocaleString('de-DE', { style: 'currency', currency });
}
