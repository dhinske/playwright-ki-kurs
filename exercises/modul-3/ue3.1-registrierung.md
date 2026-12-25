# Ü3.1 Registrierung

**Lernziel:** Ich schreibe eigene E2E-Tests nach Arrange, Act, Assert. Gehört zu Video 3.1 „Test-Runner und der erste strukturierte Test“.

**Ausgangslage:** Branch `main`. Die Datei `tests/e2e/register.spec.ts` gibt es noch nicht, du legst sie an. Das Formular findest du im Shop unter `/registrieren`.

**Zeitbedarf:** 25 Minuten

## Aufgabe

Schreibe drei Tests für die Registrierung:

1. **Erfolg:** Ein neues Konto wird angelegt. Danach ist die Person angemeldet und oben steht „Hallo, …“ mit ihrem Namen.
2. **E-Mail schon vergeben:** Die Adresse `kunde@testshop.de` hat bereits ein Konto. Der Shop zeigt eine Fehlermeldung.
3. **Passwort zu kurz:** Ein Passwort mit weniger als 8 Zeichen wird abgelehnt.

Starte den Shop mit `npm run start:test` und probiere jeden Fall zuerst von Hand aus. Dabei siehst du auch die genauen Meldungen.

## Akzeptanzkriterien

- [ ] In `tests/e2e/register.spec.ts` stehen mindestens drei Tests, alle sind grün
- [ ] Jeder Test prüft genau ein Verhalten, der englische Titel sagt welches
- [ ] Beide Fehlertests prüfen den genauen Text der Meldung
- [ ] Die Tests sind auch beim zweiten Lauf direkt hintereinander grün
- [ ] Gegenprobe: Gib im dritten Test ein Passwort mit 8 Zeichen ein. Der Test muss rot werden

## Hinweise

<details>
<summary>Hinweis 1: Denkanstoß</summary>

Beim zweiten Lauf gibt es das Konto aus dem ersten Lauf schon. Wie sorgst du dafür, dass jeder Test mit denselben Daten startet?

</details>

<details>
<summary>Hinweis 2: Richtung</summary>

Setze die Daten in `test.beforeEach` mit `request.post('/api/test/reset')` zurück und öffne dort auch die Seite. Die Felder findest du mit `getByLabel`, den Button mit `getByRole`. Fehlermeldungen haben im Shop die Rolle `alert`.

</details>

<details>
<summary>Hinweis 3: fast die Lösung</summary>

```ts
test('rejects a password with fewer than 8 characters', async ({ page }) => {
  await page.getByLabel('Name').fill('Nora Neu');
  await page.getByLabel('E-Mail').fill('nora@example.com');
  await page.getByLabel('Passwort').fill('kurz');
  await page.getByRole('button', { name: 'Konto anlegen' }).click();

  await expect(page.getByRole('alert')).toHaveText('…');
});
```

Die beiden anderen Tests haben denselben Aufbau.

</details>

## KI-Variante (optional)

Lass Claude Code nach deiner eigenen Lösung weitere Fälle vorschlagen, noch ohne Code. Welche davon würdest du wirklich automatisieren, und warum?

## Selbstcheck

```bash
npm run exercise -- ue3.1
```

Erwartet: 2 Checks grün. Der erste führt deine Datei aus, der zweite prüft sie mit ESLint.

## Musterlösung

Siehe [`tests/e2e/register.spec.ts`](../../tests/e2e/register.spec.ts).

## Warum so?

- **Reset in `beforeEach`:** Ohne ihn wäre der erste Test nur beim ersten Lauf grün. Danach gibt es das Konto schon.
- **Genauer Text der Meldung:** Alle Fehler erscheinen an derselben Stelle. Wer nur prüft, dass eine Meldung da ist, merkt nicht, wenn es die falsche ist.
- **Passwort mit 7 Zeichen:** Das ist der Wert direkt an der Grenze. „kurz“ geht auch, findet aber nicht, wenn der Shop versehentlich schon 7 Zeichen erlaubt.
