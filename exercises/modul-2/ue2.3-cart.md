# Ü2.3 Klasse Cart erweitern

**Lernziel:** Ich ergänze eine Methode in einer Klasse und nutze dabei `this` und private Felder. Gehört zu Video 2.3 „Klassen und Objekte“.

**Ausgangslage:** Branch `main`, Datei `exercises/modul-2/ue2.3-cart/cart.ts`. Das ist die Klasse `Cart` aus Video 2.3.

**Zeitbedarf:** 20 Minuten

## Aufgabe

Ergänze die Methode `remove(productId: number): void`. Sie nimmt die Position mit diesem Produkt aus dem Warenkorb. Danach stimmen `itemCount()` und `total()` wieder. Gibt es kein Produkt mit dieser ID, passiert nichts.

## Akzeptanzkriterien

- [ ] `remove` hat einen Parametertyp und den Rückgabetyp `void`
- [ ] Nach `remove` stimmen Anzahl der Positionen und Summe, auch mit Gutschein
- [ ] Eine unbekannte ID ändert nichts und wirft keinen Fehler
- [ ] Die Felder `items` und `subtotalCents` bleiben `private`
- [ ] Der Selbstcheck ist grün

## Hinweise

<details>
<summary>Hinweis 1: Denkanstoß</summary>

`remove` muss zwei Dinge ändern: die Liste `items` und die Zwischensumme `subtotalCents`. Was passiert mit der Summe, wenn du nur die Liste änderst?

</details>

<details>
<summary>Hinweis 2: Richtung</summary>

`this.items.findIndex((item) => item.product.id === productId)` liefert die Position in der Liste, oder `-1`. Mit `this.items.splice(index, 1)` entfernst du sie. `findIndex` lernst du in Modul 5 genauer kennen.

</details>

<details>
<summary>Hinweis 3: fast die Lösung</summary>

```ts
remove(productId: number): void {
  const index = this.items.findIndex((item) => item.product.id === productId);
  const item = this.items[index];
  if (!item) {
    return;
  }
  // Position entfernen und Zwischensumme verringern
}
```

</details>

## KI-Variante (optional)

Bitte Claude Code, `remove` zu schreiben. Prüfe den Vorschlag: Bleiben die Felder `private`? Stimmt die Summe nach dem Entfernen? Schlägt Claude vor, die Klasse umzubauen, entscheide selbst, ob das nötig ist.

## Selbstcheck

```bash
npm run exercise -- ue2.3
```

Erwartet: alle 4 Checks grün.

## Musterlösung

```ts
remove(productId: number): void {
  const index = this.items.findIndex((item) => item.product.id === productId);
  const item = this.items[index];
  if (!item) {
    return;
  }
  this.items.splice(index, 1);
  this.subtotalCents -= item.product.priceCents * item.quantity;
}
```

## Warum so?

- **`this.items[index]` statt sofort `splice`:** Bei einer unbekannten ID liefert `findIndex` `-1`. `this.items[-1]` ist `undefined`, und die Methode endet, ohne etwas zu ändern. `splice(-1, 1)` würde dagegen die letzte Position löschen.
- **Zwischensumme mitführen:** Die Klasse speichert `subtotalCents`. Wer nur die Liste ändert, hat danach eine falsche Summe. Der Check „the coupon still applies after remove“ findet das.
- **Alternative:** `subtotalCents` gar nicht speichern und in `total()` jedes Mal aus `items` berechnen. Das ist robuster, braucht aber `reduce`, das du in Modul 5 kennenlernst.
