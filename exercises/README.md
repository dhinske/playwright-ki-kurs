# Übungen

Hier liegen die Übungen pro Modul (`modul-1/`, `modul-2/`, …). Jede Übung ist eine Markdown-Datei mit Lernziel, Ausgangslage, Aufgabe, Akzeptanzkriterien, Zeitbedarf, Hinweisen in drei Stufen, optionaler KI-Variante und Selbstcheck. Übungen mit Code haben daneben einen gleichnamigen Ordner.

## So arbeitest du mit einer Übung

1. Lies die Aufgabe und löse sie selbst. Die Hinweise klappst du erst auf, wenn du nicht weiterkommst.
2. Prüfe deine Lösung mit dem Selbstcheck am Ende der Übung, zum Beispiel:

   ```bash
   npm run exercise -- ue2.1
   ```

   `npm run exercise` startet bei Bedarf den Shop im Testmodus und führt die Prüfungen (`*.check.ts`) der gewählten Übung aus. Vor deiner Lösung sind sie rot, das ist Absicht.
3. Erst danach schaust du in die Musterlösung im Branch `solutions`. Dort steht in jeder Übungsdatei auch ein Abschnitt „Warum so?“.

   ```bash
   git switch solutions
   ```

## Übersicht

| Übung | Thema | Zeit |
| --- | --- | --- |
| [Ü1.1](modul-1/ue1.1-umgebung-pruefen.md) | Umgebung prüfen | 10 min |
| [Ü1.2](modul-1/ue1.2-erster-eigener-test.md) | Erster eigener Test | 15 min |
| [Ü1.3](modul-1/ue1.3-ki-vergleich.md) | KI-Vergleich | 15 min |
| [Ü2.1](modul-2/ue2.1-warenkorbsumme.md) | Warenkorbsumme | 15 min |
| [Ü2.2](modul-2/ue2.2-bestellungen.md) | Typen für Bestellungen | 20 min |
| [Ü2.3](modul-2/ue2.3-cart.md) | Klasse Cart erweitern | 20 min |
| [Ü2.4](modul-2/ue2.4-await.md) | Fehlendes await | 20 min |
| [Ü3.1](modul-3/ue3.1-registrierung.md) | Registrierung testen | 25 min |
| [Ü3.2](modul-3/ue3.2-locators.md) | Brüchige Locators ersetzen | 20 min |
| [Ü3.3](modul-3/ue3.3-warenkorb.md) | Warenkorb testen | 30 min |
| [Ü3.4](modul-3/ue3.4-fehlersuche.md) | Fehlersuche mit dem Trace | 20 min |
| [Ü3.5](modul-3/ue3.5-ki-review.md) | KI-Test prüfen und verbessern | 25 min |

## Hinweis zu Lint und Typecheck

Die Ordner `exercises/modul-*` enthalten absichtlich unfertigen oder fehlerhaften Code. `npm run lint` und `npm run typecheck` lassen sie deshalb aus. Die Selbstchecks prüfen Typen und ESLint für die jeweilige Übung gezielt.
