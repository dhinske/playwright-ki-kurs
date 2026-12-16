# Ü2.4 Fehlendes await

**Lernziel:** Ich finde vergessene `await` in Playwright-Tests, auch dort, wo kein Werkzeug sie meldet. Gehört zu Video 2.4 „Async/Await und Promises“.

**Ausgangslage:** Branch `main`, Datei `exercises/modul-2/ue2.4-await/cart-tests.check.ts`. Die drei Tests darin laufen gegen den TestShop und sind grün.

**Zeitbedarf:** 20 Minuten

## Aufgabe

In der Datei stecken drei Async-Fehler. Die Tests sind trotzdem grün, einer prüft sogar gar nichts. Finde alle drei und behebe sie. Ändere dabei nicht, was die Tests prüfen sollen.

## Akzeptanzkriterien

- [ ] ESLint meldet in der Datei nichts mehr (das prüft der Selbstcheck)
- [ ] Alle drei Tests sind grün
- [ ] Gegenprobe „lists the added product“: Lege statt der Yogamatte das „Springseil“ in den Warenkorb. Der Test muss rot werden
- [ ] Gegenprobe „applies the coupon“: Lass den Klick auf „Einlösen“ weg. Der Test muss rot werden
- [ ] Kein Test benutzt den Rückgabewert einer async-Funktion ohne `await`

## Hinweise

<details>
<summary>Hinweis 1: Denkanstoß</summary>

Zwei der Fehler findet ESLint für dich. Den dritten findet kein Werkzeug. Fahre mit der Maus über jeden Wert, der in `expect(…)` landet: Steht da `Promise`?

</details>

<details>
<summary>Hinweis 2: Richtung</summary>

Ein Fehler steckt in einer Hilfsfunktion, einer vor einer Prüfung, einer in einer Prüfung, die einen Wert statt eines Locators prüft.

</details>

<details>
<summary>Hinweis 3: fast die Lösung</summary>

`expect(isInCart(…)).toBeTruthy()` prüft ein Promise, und ein Promise ist immer „wahr“. Besser als ein `await` davor ist hier eine Web-first-Assertion direkt auf den Locator: `await expect(page.getByRole('row', { name: 'Yogamatte' })).toBeVisible();`

</details>

## KI-Variante (optional)

Lass Claude Code die Datei reviewen, bevor du selbst suchst. Findet es alle drei Fehler? Prüfe jeden Vorschlag mit der Gegenprobe.

## Selbstcheck

```bash
npm run exercise -- ue2.4
```

Erwartet: 4 Checks grün, drei Tests und der ESLint-Check. Die Gegenprobe machst du von Hand.

## Musterlösung

1. In `loginAsCustomer` fehlte `await` vor `fill` für das Passwort. ESLint meldet es (`no-floating-promises`).
2. In „applies the coupon SPAR10“ fehlte `await` vor `expect(…).toHaveText('71,99 €')`. ESLint meldet es doppelt. Die Zeile danach (`discount` sichtbar) entfällt, sie war nur Beiwerk.
3. In „lists the added product in the cart“ prüfte `expect(isInCart(…)).toBeTruthy()` ein Promise. Die Hilfsfunktion fällt weg, stattdessen:

   ```ts
   await expect(page.getByRole('row', { name: 'Yogamatte' })).toBeVisible();
   ```

## Warum so?

- **Fehler 1 ist grün durch Glück:** Playwright schickt die Befehle in der Reihenfolge, in der sie aufgerufen werden, deshalb hat das Passwort-Feld meist schon seinen Wert, wenn geklickt wird. Darauf verlassen darf sich ein Test nicht.
- **Fehler 3 findet kein Werkzeug:** Ein Promise ist für `toBeTruthy` immer wahr. TypeScript erlaubt es, ESLint kennt die Hilfsfunktion nicht. Nur der Hover (`Promise<boolean>`) und die Gegenprobe zeigen es.
- **Web-first-Assertion statt `await isInCart(…)`:** `await expect(locator).toBeVisible()` wartet, bis die Zeile erscheint. `isVisible()` schaut nur einmal nach und wird flaky, wenn der Warenkorb langsam lädt. Das lernst du in Modul 3 genauer.
