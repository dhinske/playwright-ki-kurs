# Ü1.2 Erster eigener Test

**Lernziel:** Ich schreibe einen Test nach dem Muster navigieren, handeln, prüfen und mache ihn einmal absichtlich rot. Gehört zu Video 1.5 „Das erste Playwright-Testszenario“.

**Ausgangslage:** Branch `main`. Vorlage ist `tests/e2e/smoke.spec.ts`.

**Zeitbedarf:** 15 Minuten

## Aufgabe

Schreibe in der neuen Datei `tests/e2e/category.spec.ts` einen Test mit dem Titel `shows four products in the category books`. Er öffnet die Startseite, wählt im Filter „Kategorie“ den Eintrag „Bücher“ und prüft, dass der Shop „4 Produkte gefunden“ meldet.

## Akzeptanzkriterien

- [ ] Der Test steht in `tests/e2e/category.spec.ts` und läuft grün
- [ ] Er navigiert mit einem relativen Pfad (`page.goto('/')`)
- [ ] Er findet die Elemente über Rolle oder Beschriftung, nicht über CSS-Klassen
- [ ] Er prüft die Statusmeldung mit `await expect(…)`
- [ ] Wenn du „4“ in „5“ änderst, wird der Test rot. Danach wieder zurückändern

## Hinweise

<details>
<summary>Hinweis 1: Denkanstoß</summary>

Der Smoke-Test macht fast dasselbe. Statt etwas ins Suchfeld zu tippen, wählst du hier einen Eintrag in einer Auswahlliste.

</details>

<details>
<summary>Hinweis 2: Richtung</summary>

Die Auswahlliste hat die Beschriftung „Kategorie“. Mit `page.getByLabel('Kategorie')` findest du sie. Die Statusmeldung findest du wie im Smoke-Test über die Rolle `status`.

</details>

<details>
<summary>Hinweis 3: fast die Lösung</summary>

Einen Eintrag einer Auswahlliste wählst du mit `selectOption`: `await page.getByLabel('Kategorie').selectOption('Bücher');`

</details>

## KI-Variante (optional)

Diese Übung ist die Grundlage für Ü1.3. Löse sie deshalb zuerst ohne KI.

## Selbstcheck

```bash
npx playwright test tests/e2e/category.spec.ts
```

Erwartet: `1 passed`. Danach die Gegenprobe aus den Akzeptanzkriterien.

## Musterlösung

`tests/e2e/category.spec.ts`:

```ts
import { expect, test } from '@playwright/test';

test('shows four products in the category books', async ({ page }) => {
  await page.goto('/');

  await page.getByLabel('Kategorie').selectOption('Bücher');

  await expect(page.getByRole('status')).toHaveText('4 Produkte gefunden');
});
```

## Warum so?

- **`getByLabel('Kategorie')`:** Die Auswahlliste hat eine sichtbare Beschriftung. So findet sie auch ein Mensch. Ein CSS-Selektor wie `select` bricht, sobald ein zweiter Filter dazukommt.
- **Prüfung der Statusmeldung statt Zählen der Karten:** Die Meldung ist das, was der Kunde liest, und `toHaveText` wartet, bis die gefilterte Liste da ist.
- **Alternative:** `page.goto('/?category=Bücher')` geht schneller, prüft aber nicht, dass der Filter in der Oberfläche funktioniert.
- **Typischer Fehler:** `toContainText('4')` statt `toHaveText`. Das wäre auch bei „14 Produkte gefunden“ grün.
