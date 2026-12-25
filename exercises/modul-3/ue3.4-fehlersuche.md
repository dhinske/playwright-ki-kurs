# Ü3.4 Fehlersuche

**Lernziel:** Ich finde mit dem Trace die Ursache eines roten Tests, bevor ich etwas ändere. Gehört zu Video 3.5 „Debugging mit Report, Trace und Inspector“.

**Ausgangslage:** Branch `main`, Datei `exercises/modul-3/ue3.4-fehlersuche/large-quantity.check.ts`. Der Test ist rot: Oben am Warenkorb soll 30 stehen, dort steht aber 0.

**Zeitbedarf:** 20 Minuten

## Aufgabe

Führe den Test mit Trace aus:

```bash
npx playwright test -c exercises/playwright.config.ts large-quantity --trace on --reporter=html
```

Der Report öffnet sich von selbst. Klicke auf den Test und dann auf den Trace.

1. Finde heraus, warum 0 angezeigt wird. Ist der Test falsch oder der Shop?
2. Schreibe die Ursache in einem Satz hinter `// Ursache:` oben in der Datei.
3. Behebe den Test. Er soll weiter prüfen, dass eine große Menge im Warenkorb ankommt.

## Akzeptanzkriterien

- [ ] Die Ursache steht als Satz in der Datei
- [ ] Der Test ist grün und legt mindestens 10 Stück in den Warenkorb
- [ ] Die Prüfung auf die Anzahl ist noch da, und sie erwartet genau die eingegebene Menge
- [ ] Du kannst sagen, an welcher Stelle im Trace du die Ursache gesehen hast

## Hinweise

<details>
<summary>Hinweis 1: Denkanstoß</summary>

Die rote Prüfung zeigt nur die Folge. Schau dir den Schritt davor an, den Klick auf „In den Warenkorb“. Was hat sich auf der Seite verändert?

</details>

<details>
<summary>Hinweis 2: Richtung</summary>

Wähle im Trace den Klick aus und wechsle auf „After“. Öffne dann den Tab „Network“: Welchen Status hat die Anfrage an `/api/cart/items`, und was steht in der Antwort?

</details>

<details>
<summary>Hinweis 3: fast die Lösung</summary>

Der Shop antwortet mit 409 und „Nicht genügend Artikel auf Lager.“ Auf der Produktseite steht, wie viele Stück es gibt. Der Shop verhält sich also richtig, die Testdaten passen nicht. Wähle eine Menge, die auf Lager ist, oder ein Produkt mit größerem Bestand.

</details>

## KI-Variante (optional)

Gib Claude Code nur die Fehlermeldung aus dem Terminal und frage nach der Ursache. Gib ihm danach zusätzlich, was du im Trace gesehen hast. Wie ändert sich die Antwort?

## Selbstcheck

```bash
npm run exercise -- ue3.4
```

Erwartet: 4 Checks grün, dein Test und drei Prüfungen.

## Musterlösung

Der Test ist falsch, nicht der Shop. Vom Kopfhörer sind 25 Stück auf Lager, der Test bestellt 30. Der Shop lehnt mit Status 409 und „Nicht genügend Artikel auf Lager.“ ab, deshalb bleibt der Warenkorb bei 0. In der Lösung sind es 20 Stück, siehe [`large-quantity.check.ts`](ue3.4-fehlersuche/large-quantity.check.ts).

## Warum so?

- **Die Fehlermeldung zeigt nur die Folge:** „Expected 30, Received 0“ klingt nach einem Zählfehler im Shop. Erst der Schritt davor zeigt die Ablehnung.
- **Testdaten ändern, nicht die Prüfung:** Wer stattdessen 0 erwartet, bekommt einen grünen Test, der die große Menge nicht mehr prüft.
- **Auch richtig:** Ein Produkt mit mehr Bestand, zum Beispiel 30 Yogamatten (35 auf Lager).
