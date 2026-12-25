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
