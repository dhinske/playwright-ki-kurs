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
