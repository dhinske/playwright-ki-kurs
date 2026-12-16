# Ü2.1 Warenkorbsumme

**Lernziel:** Ich schreibe typisierte Funktionen mit Parameter- und Rückgabetyp und einem optionalen Parameter. Gehört zu Video 2.2 „Funktionen, eigene Typen und Module“.

**Ausgangslage:** Branch `main`, Datei `exercises/modul-2/ue2.1-warenkorbsumme/cart-total.ts`.

**Zeitbedarf:** 15 Minuten

## Aufgabe

In `cart-total.ts` stehen zwei Funktionen ohne Typen und ohne Inhalt. Ergänze beide:

1. `lineTotal(line)` bekommt eine Position vom Typ `CartLine` und liefert die Summe dieser Position in Cent: Preis mal Menge.
2. `totalWithCoupon(subtotalCents, coupon)` bekommt eine Zwischensumme in Cent und optional einen Gutscheincode. Sie liefert die Summe nach Rabatt in Cent. Nur der Code `SPAR10` gilt, er zieht 10 % ab. Den Rabatt rundest du wie der Shop auf ganze Cent (`Math.round`). Jeder andere Code und ein fehlender Code ändern nichts.

## Akzeptanzkriterien

- [ ] Beide Funktionen haben Typen für alle Parameter und für das Ergebnis
- [ ] `coupon` ist optional: `totalWithCoupon(7999)` funktioniert
- [ ] `totalWithCoupon(7999, 'SPAR10')` liefert `7199`, `totalWithCoupon(1005, 'SPAR10')` liefert `904`
- [ ] Kein `any`
- [ ] Der Selbstcheck ist grün

## Hinweise

<details>
<summary>Hinweis 1: Denkanstoß</summary>

Fang mit den Typen an. Was kommt hinein, was kommt heraus? Danach ist der Inhalt jeder Funktion nur ein bis drei Zeilen lang.

</details>

<details>
<summary>Hinweis 2: Richtung</summary>

Ein optionaler Parameter bekommt ein Fragezeichen: `coupon?: string`. Der Rabatt ist `Math.round((subtotalCents * 10) / 100)`, aber nur, wenn `coupon === 'SPAR10'`.

</details>

<details>
<summary>Hinweis 3: fast die Lösung</summary>

```ts
export function totalWithCoupon(subtotalCents: number, coupon?: string): number {
  const percent = coupon === 'SPAR10' ? 10 : 0;
  // Rabatt berechnen und abziehen
}
```

</details>

## KI-Variante (optional)

Lass dir von Claude Code die Fehlermeldungen erklären, die `npm run exercise -- ue2.1` vor deiner Lösung zeigt. Schreib die Lösung selbst.

## Selbstcheck

```bash
npm run exercise -- ue2.1
```

Erwartet: alle 6 Checks grün. Der erste Check führt die Typprüfung für den Ordner aus.

## Musterlösung

```ts
export function lineTotal(line: CartLine): number {
  return line.priceCents * line.quantity;
}

export function totalWithCoupon(subtotalCents: number, coupon?: string): number {
  const percent = coupon === 'SPAR10' ? 10 : 0;
  const discountCents = Math.round((subtotalCents * percent) / 100);
  return subtotalCents - discountCents;
}
```

## Warum so?

- **Rabatt erst runden, dann abziehen:** So rechnet auch der Shop (`app/backend/src/pricing.ts`). Rechnest du stattdessen `Math.round(subtotalCents * 0.9)`, kommt bei manchen Beträgen ein Cent Unterschied heraus.
- **`coupon?: string`** macht den Parameter optional. Ohne Fragezeichen müsste jeder Aufruf einen Code mitgeben.
- **Typischer Fehler:** Den Rückgabetyp weglassen. TypeScript leitet ihn zwar ab, aber mit `: number` meldet der Editor sofort, wenn eine Funktion aus Versehen etwas anderes liefert.
