# Ü3.3 Warenkorb

**Lernziel:** Ich bediene Formulare und Buttons in Tests und prüfe das Ergebnis mit Web-first-Assertions. Gehört zu den Videos 3.3 „Assertions und Erwartungswerte“ und 3.4 „Interaktionen und Auto-Waiting“.

**Ausgangslage:** Branch `main`. Die Datei `tests/e2e/cart-changes.spec.ts` gibt es noch nicht, du legst sie an. Der Warenkorb braucht eine Anmeldung, zum Beispiel mit `kunde@testshop.de` und `Test1234!`.

**Zeitbedarf:** 30 Minuten

## Aufgabe

Schreibe drei Tests für den Warenkorb:

1. **Menge ändern:** Eine Yogamatte liegt im Warenkorb. Du änderst die Menge auf 2, die Gesamtsumme stimmt danach.
2. **Artikel entfernen:** Zwei verschiedene Artikel liegen im Warenkorb. Du entfernst einen, der andere bleibt.
3. **Leerer Warenkorb:** Ohne Artikel zeigt der Warenkorb einen Hinweis.

## Akzeptanzkriterien

- [ ] In `tests/e2e/cart-changes.spec.ts` stehen mindestens drei Tests, alle sind grün
- [ ] Der erste Test prüft den genauen Betrag, nicht nur, dass eine Summe da ist
- [ ] Der zweite Test prüft beides: Der entfernte Artikel ist weg und der andere ist noch da
- [ ] Keine festen Wartezeiten
- [ ] Gegenprobe: Lass im zweiten Test den Klick auf „Entfernen“ weg. Der Test muss rot werden

## Hinweise

<details>
<summary>Hinweis 1: Denkanstoß</summary>

Alle drei Tests brauchen denselben Startpunkt: zurückgesetzte Daten und eine angemeldete Person. Wo gehört das hin?

</details>

<details>
<summary>Hinweis 2: Richtung</summary>

Anmelden kommt in `test.beforeEach`, das Hineinlegen in eine kleine Hilfsfunktion `addToCart(page, name)`. Warte darin auf die Meldung „… wurde in den Warenkorb gelegt“, bevor es weitergeht. Mengenfeld und Entfernen-Button tragen den Artikelnamen in ihrer Beschriftung.

</details>

<details>
<summary>Hinweis 3: fast die Lösung</summary>

```ts
await page.getByLabel('Menge für Yogamatte').fill('2');
await page.getByRole('button', { name: 'Yogamatte entfernen' }).click();
await expect(page.getByRole('row', { name: 'Yogamatte' })).toBeHidden();
```

`toBeHidden()` ist auch dann erfüllt, wenn der Warenkorb noch gar nicht geladen ist. Prüfe deshalb zuerst, dass der andere Artikel zu sehen ist.

Die Gesamtsumme hat die Test-ID `total`. Den Betrag rechnest du selbst aus: 2 × 24,99 €.

</details>

## KI-Variante (optional)

Lass Claude Code dieselben drei Tests schreiben und führe bei beiden Fassungen die Gegenprobe durch. Welche wird rot, welche bleibt grün?

## Selbstcheck

```bash
npm run exercise -- ue3.3
```

Erwartet: 2 Checks grün. Der erste führt deine Datei aus, der zweite prüft sie mit ESLint.

## Musterlösung

Siehe [`tests/e2e/cart-changes.spec.ts`](../../tests/e2e/cart-changes.spec.ts).

## Warum so?

- **Fester Betrag `49,98 €`:** Du rechnest ihn selbst aus. Nur so fällt auf, wenn der Shop falsch rechnet.
- **Zwei Prüfungen beim Entfernen:** Nur „Yogamatte ist weg“ wäre auch grün, wenn der Shop den ganzen Warenkorb leert.
- **Erst sichtbar, dann verschwunden:** Solange der Warenkorb lädt, ist auch die Yogamatte nicht zu sehen, und `toBeHidden()` ist sofort erfüllt. Umgekehrt sortiert bleibt der Test grün, selbst wenn du den Klick auf „Entfernen“ weglässt.
- **Hilfsfunktion wartet auf die Meldung:** Sonst öffnet der Test den Warenkorb womöglich, bevor der Artikel gespeichert ist.
- **Anmeldung in `beforeEach`:** Sie steht jetzt in mehreren Dateien. Wie du das einmal für alle löst, zeigt Modul 4.
