# Ü1.1 Umgebung prüfen

**Lernziel:** Ich habe das Kursprojekt bei mir lokal eingerichtet und kann Shop, Tests und Report starten. Gehört zu Video 1.4 „Entwicklungsumgebung einrichten“.

**Ausgangslage:** Branch `main`. Du brauchst Node.js (Version in `.nvmrc`), Git und VS Code mit der Erweiterung „Playwright Test for VSCode“.

**Zeitbedarf:** 10 Minuten

## Aufgabe

1. Klone das Repository und installiere die Abhängigkeiten und den Browser, wie im `README.md` unter „Schnellstart“ beschrieben.
2. Starte den Shop mit `npm start`, öffne <http://localhost:3000> und melde dich mit `kunde@testshop.de` und `Test1234!` an. Beende den Shop danach mit `Strg+C`.
3. Führe mit `npm test` alle Tests aus.
4. Öffne den HTML-Report mit `npm run report` und klicke dich in den Smoke-Test hinein.

## Akzeptanzkriterien

- [ ] Der Shop zeigt nach der Anmeldung oben „Hallo, Kim Kunde“
- [ ] `npm test` endet mit `1 passed`
- [ ] Der HTML-Report zeigt den Test „shows the product list on the start page“ mit seinen Schritten

## Hinweise

<details>
<summary>Hinweis 1: Denkanstoß</summary>

Die meisten Probleme in dieser Übung kommen von einer zu alten Node.js-Version oder einem Port, der schon belegt ist. Lies die erste Fehlermeldung im Terminal genau.

</details>

<details>
<summary>Hinweis 2: Richtung</summary>

`node --version` zeigt deine Version. Sie muss mindestens so neu sein wie die Version in `.nvmrc`. Meldet `npm start`, dass Port 3000 belegt ist, läuft der Shop wahrscheinlich noch in einem anderen Terminal.

</details>

<details>
<summary>Hinweis 3: fast die Lösung</summary>

`npm test` startet den Shop selbst. Du musst ihn vorher nicht starten. Fehlt der Browser, hilft `npx playwright install --with-deps chromium`.

</details>

## KI-Variante (optional)

Starte Claude Code im Projektordner und frage, wie das Projekt aufgebaut ist und welche Befehle es gibt. Vergleiche die Antwort mit dem `README.md`: Stimmt alles?

## Selbstcheck

```bash
npm test
```

Erwartet: `1 passed`.

## Musterlösung

Es gibt keinen Code zu dieser Übung. So sieht das Ergebnis aus:

```text
$ npm test
Running 1 test using 1 worker
  ✓  1 [chromium] › tests/e2e/smoke.spec.ts:3:1 › shows the product list on the start page
  1 passed
```

## Warum so?

- `npm test` startet den Shop selbst im Testmodus (`webServer` in `playwright.config.ts`). Läuft er schon, nutzt Playwright den laufenden Shop. Deshalb musst du ihn für Tests nicht vorher starten.
- Typische Fehler: Node.js zu alt, Port 3000 belegt, Browser nicht installiert. Alle drei sind in den Hinweisen beschrieben.
