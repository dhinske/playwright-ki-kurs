# Demo-Code zu Modul 3: Playwright-Grundlagen

Hier liegt der Code, den du in den Videos von Modul 3 live siehst. In den Videos entstehen die Tests unter `tests/e2e/`. Jede Datei hier ist der Endstand eines Videos, zum Vergleichen und Nachschlagen.

Ausführen aus dem Projektordner:

```bash
npm run demo              # alle Endstände
npm run demo -- 3.2       # nur Video 3.2
npm run demo -- 3.2 --ui  # im UI Mode
```

Die Tests laufen nacheinander (`workers: 1`), weil sie sich einen Shop und ein Testkonto teilen. Parallel stören sie sich gegenseitig: Der Reset des einen Tests meldet den anderen mitten im Warenkorb ab. Wie Tests wirklich unabhängig werden, zeigt Modul 4.

| Video | Dateien | Worum es geht |
| --- | --- | --- |
| 3.1 | `3.1-login.spec.ts` | `test.describe`, `beforeEach`, Arrange, Act, Assert |
| 3.2 | `3.2-locators.spec.ts` | `getByRole`, `getByText`, `getByTestId`, `filter`, Strict Mode |
| 3.3 | `3.3-assertions.spec.ts` | Web-first-Assertions, Prüfungen auf Werte, Soft Assertions |
| 3.4 | `3.4-cart.spec.ts`, `vorlagen/search-wait.spec.ts` | Formulare bedienen, Auto-Waiting, feste Wartezeiten |
| 3.5 | `vorlagen/cart-debug.spec.ts` | Ursache eines roten Tests im Report und im Trace finden |
| 3.6 | `vorlagen/checkout-recorded.spec.ts`, `3.6-checkout.spec.ts` | Codegen-Aufnahme und der Umbau auf den Kursstandard |
| 3.7 | `3.7-annotations.spec.ts`, `vorlagen/coupon-known-bug.spec.ts` | `skip`, `slow`, `fail`, Tags |
| 3.8 | `ki-ergebnisse/`, `3.8-search-filters.spec.ts`, `vorlagen/coupon-ai.spec.ts`, `3.8-coupon.spec.ts` | KI-Tests erzeugen, prüfen und verbessern |

## Vorlagen

Die Dateien in `vorlagen/` sind absichtlich fehlerhaft oder unfertig und laufen bei `npm run demo` nicht mit. Für die Demo nach `tests/e2e/` kopieren und danach wieder löschen.

| Vorlage | Shop starten mit | Ergebnis |
| --- | --- | --- |
| `search-wait.spec.ts` | `SHOP_FAULTS=slow-search` | mit `--repeat-each=10` mal grün, mal rot |
| `cart-debug.spec.ts` | ohne Fehlerschalter | immer rot, die Ursache steht im Trace |
| `checkout-recorded.spec.ts` | ohne Fehlerschalter | grün, prüft aber nichts |
| `coupon-known-bug.spec.ts` | `SHOP_FAULTS=cart-total-bug` | gilt als bestanden; ohne Fehler im Shop „Expected to fail, but passed.“ |
| `coupon-ai.spec.ts` | `SHOP_FAULTS=cart-total-bug` | bleibt grün, obwohl der Gutschein doppelt abgezogen wird |

Wie du den Shop mit Fehlerschaltern startest, auch unter Windows, steht in der [README des Projekts](../../README.md#fehlerschalter-ab-modul-3).

## Änderungen, die im Video live gemacht werden

| Video | Änderung | Ergebnis |
| --- | --- | --- |
| 3.1 | in `playwright.config.ts` `workers: 1` setzen | die Tests laufen nacheinander |
| 3.2 | Produkt mit `page.locator('ul.product-grid > li:nth-child(3) > h2 > a')` öffnen, dann `page.goto('/?sort=price-asc')` | derselbe Locator trifft „Trinkflasche 1 l“ statt „Kabellose Kopfhörer“ |
| 3.2 | auf `/anmelden`: `page.getByText('Anmelden').click()` | „strict mode violation“, 3 Treffer |
| 3.3 | bei der Sortierung `/?sort=price-asc` durch `/?sort=name` ersetzen | `toEqual` wird rot und zeigt den Unterschied |
| 3.4 | in `cart.spec.ts` `fill('3')` durch `pressSequentially('3')` ersetzen | die Menge ist 13 statt 3 |
| 3.8 | in `ki-ergebnisse/search-filters.spec.ts` die Zeile mit `selectOption('Bücher')` löschen | der Test bleibt grün, er prüft den Filter also nicht |
