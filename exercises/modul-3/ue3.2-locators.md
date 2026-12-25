# Ü3.2 Locators

**Lernziel:** Ich ersetze brüchige Locators durch solche, die eine Änderung an der Seite überstehen. Gehört zu Video 3.2 „Locators: Rollen, Text und CSS“.

**Ausgangslage:** Branch `main`, Datei `exercises/modul-3/ue3.2-locators/product-list.check.ts`. Die vier Tests darin sind grün. Sie brechen aber, sobald die Produkte anders sortiert sind.

**Zeitbedarf:** 20 Minuten

## Aufgabe

Ersetze alle Locators, die an CSS-Klassen, am HTML-Aufbau oder an einer Position hängen. Was die Tests prüfen, bleibt gleich. Die Zeile mit `startPage` lässt du stehen: Darüber ruft der Selbstcheck die Tests noch einmal mit einer anderen Sortierung auf.

## Akzeptanzkriterien

- [ ] `locator(…)`, `nth(…)`, `first()` und `last()` kommen in der Datei nicht mehr vor
- [ ] Alle vier Tests sind grün, auch bei Sortierung nach Preis
- [ ] Die erwarteten Texte und Preise sind unverändert

## Hinweise

<details>
<summary>Hinweis 1: Denkanstoß</summary>

Wie würdest du einer Kollegin am Telefon sagen, welches Element du meinst? Kaum mit „das vierte in der Liste“.

</details>

<details>
<summary>Hinweis 2: Richtung</summary>

Links, Buttons, Überschriften und das Suchfeld findest du über ihre Rolle. Für Preis und „Ausverkauft“ grenzt du zuerst den Listeneintrag ein, mit `getByRole('listitem')` und `filter`.

</details>

<details>
<summary>Hinweis 3: fast die Lösung</summary>

```ts
const headphones = page.getByRole('listitem').filter({ hasText: 'Kabellose Kopfhörer' });
await expect(headphones).toContainText('…');
```

Die Trefferzahl nach der Suche hat die Rolle `status`, das Suchfeld die Rolle `searchbox`.

</details>

## KI-Variante (optional)

Gib Claude Code die Datei mit dem Auftrag, die Locators zu ersetzen, und vergleiche mit deiner Lösung. Achte darauf, ob auch eine Prüfung geändert wurde.

## Selbstcheck

```bash
npm run exercise -- ue3.2
```

Erwartet: 7 Checks grün, deine vier Tests und drei Prüfungen.
