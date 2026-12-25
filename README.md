# TestShop: Demo-Projekt zum Kurs „KI-Testagenten mit Playwright, TypeScript und Claude Code“

Der TestShop ist ein kleiner Online-Shop, an dem du im Kurs Schritt für Schritt eine professionelle Testsuite mit Playwright, TypeScript und Claude Code aufbaust.

## Voraussetzungen

- [Node.js](https://nodejs.org/) 22.13 oder neuer (empfohlen: aktuelle LTS-Version, siehe `.nvmrc`)
- [Git](https://git-scm.com/)
- [VS Code](https://code.visualstudio.com/) mit der Erweiterung „Playwright Test for VSCode“
- Optional für die KI-Teile: [Claude Code](https://docs.claude.com/en/docs/claude-code/overview). Es braucht ein kostenpflichtiges Claude-Abo oder einen API-Schlüssel. Alle Übungen lassen sich auch ohne KI lösen.

## Schnellstart

```bash
git clone https://github.com/dhinske/playwright-ki-kurs.git
cd playwright-ki-kurs
npm install
npx playwright install --with-deps chromium
npm start
```

Der Shop läuft dann unter <http://localhost:3000>.

Tests ausführen (der Shop wird dabei automatisch im Testmodus gestartet):

```bash
npm test
```

## Testkonten

| E-Mail | Passwort | Besonderheit |
| --- | --- | --- |
| `kunde@testshop.de` | `Test1234!` | normales Kundenkonto |
| `gesperrt@testshop.de` | `Test1234!` | Konto ist gesperrt, Login schlägt fehl |

Weitere Testdaten:

- Gutscheincode `SPAR10`: 10 % Rabatt
- Kreditkarte `4111 1111 1111 1111`: Zahlung erfolgreich
- Kreditkarte `4000 0000 0000 0002`: Zahlung wird abgelehnt
- Standardversand 4,90 €, ab 50 € Warenwert kostenlos; Express 9,90 €
- „Smartwatch Sport“ ist ausverkauft

## Befehle

| Befehl | Zweck |
| --- | --- |
| `npm start` | Shop bauen und starten |
| `npm run start:test` | Shop im Testmodus starten (mit `POST /api/test/reset`) |
| `npm test` | alle Tests ausführen |
| `npm run test:e2e` | nur UI-Tests |
| `npm run test:api` | nur API-Tests |
| `npm run test:ui` | Playwright UI Mode |
| `npm run demo -- 3.2` | Endstand eines Videos ausführen (ab Modul 3, siehe `demos/`) |
| `npm run report` | letzten HTML-Report öffnen |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript-Prüfung |
| `npm run dev:api` und `npm run dev:web` | Entwicklung am Shop selbst (Frontend auf Port 5173) |

## Aufbau

```text
app/frontend/   React-Frontend (Vite)
app/backend/    REST-API (Express) mit SQLite im Arbeitsspeicher
tests/e2e/      UI-Tests
tests/api/      API-Tests
tests/pages/    Page Objects (ab Modul 4)
tests/fixtures/ eigene Fixtures
tests/data/     Testdaten
tests/utils/    Hilfsfunktionen
exercises/      Übungen pro Modul
demos/          Demo-Code aus den Videos (ab Modul 2)
ci/             Jenkins per Docker Compose
```

Die Daten liegen im Arbeitsspeicher und werden bei jedem Start neu angelegt. Im Testmodus setzt `POST /api/test/reset` alles auf den Ausgangszustand zurück.

Die REST-API ist in [`app/backend/openapi.yaml`](app/backend/openapi.yaml) beschrieben.

## Fehlerschalter (ab Modul 3)

Mit der Umgebungsvariable `SHOP_FAULTS` lassen sich gezielt Fehler einschalten, zum Beispiel:

```bash
# macOS, Linux, Git Bash
SHOP_FAULTS=slow-search npm run start:test

# Windows PowerShell (gilt, bis du das Terminal schließt)
$env:SHOP_FAULTS='slow-search'; npm run start:test
```

Beende vorher einen laufenden Shop mit Strg+C. Ist Port 3000 noch belegt, startet der neue nicht und sagt dir das. Welche Schalter aktiv sind, zeigt <http://localhost:3000/api/test/faults>.

| Schalter | Wirkung |
| --- | --- |
| `slow-search` | Suche antwortet zufällig verzögert (0 bis 2,5 s) |
| `cart-total-bug` | Gutschein wird doppelt abgezogen |
| `api-500` | Bestellung schlägt mit HTTP 500 fehl |

## Git-Tags

Für jedes Video gibt es Tags mit dem Start- und Endstand, zum Beispiel `v3.2-start` und `v3.2-end`:

```bash
git checkout v3.2-start
```
