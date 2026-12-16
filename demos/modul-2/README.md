# Demo-Code zu Modul 2: TypeScript für Tester

Hier liegt der Code, den du in den Videos von Modul 2 live siehst. Jede Datei ist der Endstand eines Videos. Alle Beispiele benutzen Daten aus dem TestShop, damit du sie im Playwright-Teil wiedererkennst.

Ausführen aus dem Projektordner:

```bash
npx tsx demos/modul-2/2.1-grundlagen.ts
```

`tsx` führt TypeScript direkt aus, genau wie Playwright, und prüft dabei keine Typen. Die Prüfung übernehmen VS Code und `npm run typecheck`.

| Video | Dateien | Worum es geht |
| --- | --- | --- |
| 2.1 | `2.1-grundlagen.ts` | `const` und `let`, Basistypen, Template-Strings, Objekte, Destrukturierung, Arrays |
| 2.2 | `2.2-funktionen.ts`, `shop-types.ts`, `format.ts` | Funktionen mit Typen, `interface`, optionale Felder, Union Types, `import` und `export` |
| 2.3 | `2.3-klassen.ts`, `cart.ts` | Klasse `Cart` mit Konstruktor, `private`, `readonly` und Methoden |
| 2.4 | `2.4-async.ts`, `vorlagen/cart-review.spec.ts` | Promises, `async` und `await`, `Promise.all`, vergessenes `await` |

## Fehler, die im Video live eingebaut werden

Die Dateien sind fehlerfrei. Diese Änderungen zeigen, was TypeScript für dich findet. Danach die Datei wieder zurücksetzen (`git checkout demos/modul-2`).

| Video | Änderung | Ergebnis |
| --- | --- | --- |
| 2.1 | `const priceCents = '79,99';` | `tsx` rechnet trotzdem und gibt `NaN` aus, `npm run typecheck` meldet TS2362 |
| 2.1 | `testUser.emial` | TS2551: „Did you mean 'email'?“ |
| 2.2 | `shipping: 'expres'` | TS2820: „Type '"expres"' is not assignable to type 'ShippingMethod'“ |
| 2.3 | `cart.items.push(…)` in `2.3-klassen.ts` | TS2341: „Property 'items' is private“ |
| 2.4 | in `tests/e2e/smoke.spec.ts` das `await` vor `expect` löschen | Playwright meldet den Test rot („Test ended“), `npm run lint` findet es |
| 2.4 | in `tests/e2e/smoke.spec.ts` das `await` vor `click()` löschen | Test bleibt meist grün, nur `npm run lint` findet es |

## Video 2.4: zwei Vorbereitungen

- `2.4-async.ts` fragt die API des Shops ab. Vorher in einem zweiten Terminal `npm start` ausführen.
- `vorlagen/cart-review.spec.ts` ist ein absichtlich falscher Test: Er ist grün, prüft aber nichts, und weder TypeScript noch ESLint melden etwas. Für die Demo nach `tests/e2e/` kopieren, ausführen und von Claude Code reviewen lassen. Danach wieder löschen.
