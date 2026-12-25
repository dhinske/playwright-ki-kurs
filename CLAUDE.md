# Projektregeln für Claude Code

Dieses Repository ist das Demo-Projekt des Kurses „KI-Testagenten mit Playwright, TypeScript und Claude Code“. Es enthält den TestShop (`app/`) und die Playwright-Tests (`tests/`).

## Befehle

- `npm test` führt alle Tests aus und startet den Shop automatisch im Testmodus
- `npm run lint` und `npm run typecheck` müssen nach jeder Änderung fehlerfrei sein
- `POST /api/test/reset` setzt die Daten zurück (nur im Testmodus)

## Regeln für Tests

- Locators in dieser Reihenfolge: `getByRole`, `getByLabel`/`getByText`, `getByTestId`; CSS nur mit Begründung, nie XPath
- Nur Web-first-Assertions (`await expect(locator).toBeVisible()` usw.)
- Niemals `page.waitForTimeout()` verwenden
- Jeder Test ist unabhängig und erzeugt seine Daten selbst
- Ein Test prüft ein Verhalten, Aufbau nach Arrange, Act, Assert
- Testtitel und Code auf Englisch, UI-Texte des Shops sind Deutsch
- Kein `any`, kein `test.only`

## Grenzen

- Assertions nie abschwächen und Tests nie überspringen, um eine Suite grün zu bekommen
- Bei einem fehlschlagenden Test zuerst klären, ob der Test oder der Shop falsch ist, und das begründen
- Keine Zugangsdaten außer den dokumentierten Testkonten verwenden
- Den Code unter `app/` nur ändern, wenn die Aufgabe das ausdrücklich verlangt
