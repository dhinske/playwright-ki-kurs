# Ü1.3 KI-Vergleich

**Lernziel:** Ich lasse Claude Code einen Test schreiben und prüfe ihn mit den drei Prüfungen: lesen, ausführen, rot machen. Gehört zu Video 1.6 „Claude Code in 10 Minuten“.

**Ausgangslage:** Deine Lösung von Ü1.2 in `tests/e2e/category.spec.ts`.

**Zeitbedarf:** 15 Minuten

## Aufgabe

1. Lass Claude Code einen Test schreiben, der dasselbe prüft wie dein Test aus Ü1.2: Die Kategorie „Bücher“ zeigt vier Produkte. Formuliere den Auftrag selbst. Speichere den Test in `tests/e2e/category-ai.spec.ts`.
2. Prüfe ihn mit den drei Prüfungen aus Video 1.6.
3. Notiere mindestens drei Unterschiede zu deinem eigenen Test und bewerte jeden: Ist die KI-Version besser, schlechter oder gleichwertig, und warum?
4. Lösche `tests/e2e/category-ai.spec.ts` danach oder übernimm, was besser ist, in deinen eigenen Test.

**Ohne Claude-Zugang:** Nimm statt Claudes Test den KI-Vorschlag unten. Er ist typisch für das, was KI-Werkzeuge ohne Projektregeln erzeugen.

```ts
import { test, expect } from '@playwright/test';

test('Bücher Kategorie', async ({ page }) => {
  await page.goto('http://localhost:3000/');
  await page.locator('select').first().selectOption('Bücher');
  await page.waitForTimeout(1000);
  const count = await page.locator('.card').count();
  expect(count).toBeGreaterThan(0);
});
```

## Akzeptanzkriterien

- [ ] Du hast den KI-Test ausgeführt und das Ergebnis notiert
- [ ] Du hast ihn einmal absichtlich rot gemacht oder festgestellt, dass er nicht rot wird
- [ ] Du hast mindestens drei Unterschiede notiert, jeden mit Bewertung und Begründung
- [ ] Mindestens ein Unterschied bezieht sich auf eine Regel aus `CLAUDE.md`

## Hinweise

<details>
<summary>Hinweis 1: Denkanstoß</summary>

Schau nicht nur, ob der Test grün ist. Frag dich: Wann würde er rot werden? Und würde er auch dann noch funktionieren, wenn sich das Aussehen des Shops ändert?

</details>

<details>
<summary>Hinweis 2: Richtung</summary>

Vergleiche Titel, Locators, Wartezeiten und die Prüfung am Ende mit den Regeln in `CLAUDE.md`. Ändere bei der Gegenprobe die Kategorie auf „Haushalt“ (drei Produkte).

</details>

<details>
<summary>Hinweis 3: fast die Lösung</summary>

Wichtige Fragen: Ist der Titel englisch und beschreibt er ein Verhalten? Steht die Adresse fest im Test, statt `baseURL` zu nutzen? Gibt es eine feste Wartezeit? Prüft die Assertion die genaue Anzahl, oder nur „mehr als null“?

</details>

## KI-Variante

Die ganze Übung ist die KI-Variante. Ohne Claude-Zugang nimmst du den Vorschlag oben.

## Selbstcheck

```bash
npx playwright test tests/e2e/category-ai.spec.ts
```

Danach die Gegenprobe: Ändere im KI-Test und in deinem Test die Kategorie auf „Haushalt“, dort gibt es nur drei Produkte. Dein Test muss rot werden. Bleibt der KI-Test grün, hast du deinen wichtigsten Unterschied gefunden.

## Musterlösung

Claudes Test sieht bei jedem anders aus. Für den KI-Vorschlag oben sind das die wichtigsten Unterschiede zu deinem Test aus Ü1.2:

| Unterschied | Bewertung | Warum |
| --- | --- | --- |
| `expect(count).toBeGreaterThan(0)` statt genau 4 | schlechter | Der Test bleibt grün, wenn der Filter falsch filtert. Bei „Haushalt“ (3 Produkte) ist er immer noch grün |
| `page.waitForTimeout(1000)` | schlechter | Feste Wartezeit, in `CLAUDE.md` verboten. Macht den Test langsam und bei langsamem Shop trotzdem flaky |
| Volle Adresse in `page.goto` | schlechter | Ignoriert `baseURL`, läuft nicht gegen eine andere Umgebung |
| `locator('select').first()` und `locator('.card')` | schlechter | CSS statt Rolle oder Beschriftung, bricht bei Layout-Änderungen |
| Deutscher Titel ohne Verhalten | schlechter | Projektregel: englische Titel, die ein Verhalten beschreiben |
| `selectOption` zum Filtern | gleichwertig | Dieselbe Aktion wie in deiner Lösung |

## Warum so?

- Der KI-Test ist grün und sieht vernünftig aus. Erst die Gegenprobe mit „Haushalt“ zeigt, dass er die Anforderung gar nicht prüft. Genau dafür gibt es die dritte Prüfung: rot machen.
- Mit `CLAUDE.md` im Projekt vermeidet Claude die meisten dieser Punkte. Das siehst du, wenn du Claude im Kursprojekt arbeiten lässt statt in einem Chat ohne Projektregeln.
