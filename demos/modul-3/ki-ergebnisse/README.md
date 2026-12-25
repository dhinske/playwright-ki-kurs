# KI-Ergebnisse zu Video 3.8

Hier liegt, was Claude Code in Video 3.8 erzeugt, damit du ohne eigenen Zugang mitmachen kannst. Wenn du den Auftrag selbst gibst, sieht dein Ergebnis anders aus. Das ist normal, die Prüfung bleibt dieselbe.

## Auftrag 1: Tests erzeugen

```text
Schreibe E2E-Tests für die Produktsuche mit Filtern in tests/e2e/search-filters.spec.ts.

Akzeptanzkriterien:
1. Suchbegriff und Kategorie lassen sich kombinieren.
2. Der Höchstpreis schließt Produkte ein, die genau so viel kosten.
3. Eine Kategorie lässt sich nach Preis absteigend sortieren.
4. Die Filter bleiben nach dem Neuladen der Seite erhalten.

Ein Test pro Kriterium. Nimm tests/e2e/login.spec.ts als Vorbild für Aufbau und Stil.
Führe die Tests danach aus und zeige mir das Ergebnis.
```

Ergebnis: [`search-filters.spec.ts`](search-filters.spec.ts), vier Tests, alle grün.

## Auftrag 2: Review mit Checkliste

```text
Prüfe tests/e2e/coupon.spec.ts mit dieser Checkliste. Nenne zu jedem Punkt die Zeile und ändere noch nichts.

1. Wird der Test rot, wenn der Gutschein falsch berechnet wird?
2. Sind die Locators robust?
3. Prüft jeder Test genau ein Verhalten, und sagt der Titel, welches?
4. Gibt es Bedingungen oder feste Wartezeiten?
5. Ist der Test unabhängig von anderen Tests?
```

Ergebnis für `../vorlagen/coupon-ai.spec.ts`:

1. **Nein.** `await expect(page.getByTestId('total')).toBeVisible()` prüft nur, dass irgendeine Summe zu sehen ist. Ein falscher Betrag fällt nicht auf. Erwartet wird bei 79,99 € und 10 % Rabatt genau `71,99 €`.
2. **Ja.** Die Locators gehen über Beschriftung, Rolle und Test-ID.
3. **Nein.** Der Titel „coupon works“ sagt nicht, was passieren soll. Besser: „reduces the total by 10 percent with coupon SPAR10“. Ein ungültiger Gutschein ist nicht abgedeckt.
4. **Ja, eine Bedingung.** `if (await … .isVisible())` fragt den Zustand sofort ab und wartet nicht. Ist der Rabatt noch nicht da, wird die Prüfung darin übersprungen, und niemand merkt es.
5. **Ja**, solange die Tests nacheinander laufen. Der Reset am Anfang wirkt auf den ganzen Shop.

Der verbesserte Stand steht in [`../3.8-coupon.spec.ts`](../3.8-coupon.spec.ts).
