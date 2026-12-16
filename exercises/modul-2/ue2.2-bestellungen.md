# Ü2.2 Typen für Bestellungen

**Lernziel:** Ich beschreibe Daten mit `interface` und `type`, nutze Union Types und optionale Felder und lese Typfehler. Gehört zu Video 2.2 „Funktionen, eigene Typen und Module“ und Video 2.1 (Typfehler lesen).

**Ausgangslage:** Branch `main`, Ordner `exercises/modul-2/ue2.2-bestellungen/`.

**Zeitbedarf:** 20 Minuten

## Aufgabe

1. Schreibe in `order.ts` drei exportierte Typen:
   - `ShippingMethod`: entweder `'standard'` oder `'express'`
   - `Address` mit `name`, `street`, `zip` und `city`, alle als Text
   - `Order` mit `orderNumber` (Text), `shipping` (`ShippingMethod`), `address` (`Address`), `totalCents` (Zahl) und dem optionalen Feld `coupon` (Text)
2. Sobald die Typen stehen, meldet TypeScript drei Fehler in `orders-data.ts`. Behebe sie in den Daten, nicht im Typ.
3. `order-rules.ts` prüft, dass dein Typ streng genug ist. Diese Datei änderst du nicht.

## Akzeptanzkriterien

- [ ] `order.ts` exportiert `ShippingMethod`, `Address` und `Order`
- [ ] Die drei Fehler in `orders-data.ts` sind behoben, beide Bestellungen sind noch da
- [ ] `order-rules.ts` ist unverändert und ohne Fehler
- [ ] Der Selbstcheck ist grün

## Hinweise

<details>
<summary>Hinweis 1: Denkanstoß</summary>

Schreibe erst die Typen und lies dann jede Fehlermeldung in `orders-data.ts` einzeln: Was erwartet der Typ, was steht in den Daten?

</details>

<details>
<summary>Hinweis 2: Richtung</summary>

Ein Fehler ist ein Tippfehler, einer ist ein fehlendes Feld, einer ist ein Betrag im falschen Format. Beträge rechnet der Shop in Cent.

</details>

<details>
<summary>Hinweis 3: fast die Lösung</summary>

```ts
export type ShippingMethod = 'standard' | 'express';
```

In `orders-data.ts`: `'expres'` wird `'express'`, die zweite Adresse bekommt `city`, und `'39,89'` wird `3989`.

</details>

## KI-Variante (optional)

Lass Claude Code die Typen aus `app/backend/openapi.yaml` ableiten (Schemas `Address` und `Order`) und vergleiche mit deinen. Die API hat mehr Felder. Welche brauchst du für diese Übung, und was passiert mit `order-rules.ts`, wenn du Claudes Typ übernimmst?

## Selbstcheck

```bash
npm run exercise -- ue2.2
```

Erwartet: alle 3 Checks grün.

## Musterlösung

```ts
export type ShippingMethod = 'standard' | 'express';

export interface Address {
  name: string;
  street: string;
  zip: string;
  city: string;
}

export interface Order {
  orderNumber: string;
  shipping: ShippingMethod;
  address: Address;
  totalCents: number;
  coupon?: string;
}
```

In `orders-data.ts`: `'expres'` wird `'express'`, die zweite Adresse bekommt `city: 'Berlin'`, und `totalCents: '39,89'` wird `3989`.

## Warum so?

- **`type` für die Versandart, `interface` für Objekte:** die Faustregel aus Video 2.2.
- **Fehler in den Daten beheben, nicht im Typ:** `totalCents: number | string` würde die Fehler verschwinden lassen, aber jede Rechnung mit dem Betrag unsicher machen. Genau das fängt `order-rules.ts` ab.
- **`zip` als Text:** Postleitzahlen können mit 0 beginnen (`01067`). Als Zahl ginge die führende Null verloren.
