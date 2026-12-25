# Ü3.5 KI-Review

**Lernziel:** Ich finde Schwächen in einem KI-Test und verbessere ihn, bis er einen echten Fehler im Shop findet. Gehört zu Video 3.8 „KI-Tests erzeugen und prüfen“.

**Ausgangslage:** Branch `main`, Datei `exercises/modul-3/ue3.5-ki-review/coupon-order.check.ts`. Eine KI hat den Test geschrieben. Er bestellt mit dem Gutschein SPAR10 (10 % Rabatt), ist grün, und ESLint meldet nichts.

**Zeitbedarf:** 25 Minuten

## Aufgabe

Der Test bleibt auch dann grün, wenn der Shop den Rabatt doppelt abzieht. Insgesamt stecken drei Schwächen darin.

1. Prüfe den Test mit der Checkliste aus Video 3.8 und finde alle drei. Notiere sie, bevor du etwas änderst.
2. Verbessere den Test, bis er den Fehler im Shop findet.

Den fehlerhaften Shop startet der Selbstcheck selbst, auf Port 3100. Du musst dafür nichts umschalten.

## Akzeptanzkriterien

- [ ] Der Test ist grün, wenn der Shop richtig rechnet
- [ ] Der Test ist rot, wenn der Shop den Gutschein doppelt abzieht
- [ ] Der erwartete Betrag steht als fester Wert im Test
- [ ] Ein fehlgeschlagener Klick macht den Test rot
- [ ] Das Produkt wird über seinen Namen gewählt

## Hinweise

<details>
<summary>Hinweis 1: Denkanstoß</summary>

Frage dich bei jeder Prüfung: Woher kommt der erwartete Wert? Und bei jedem Schritt: Was passiert, wenn er scheitert?

</details>

<details>
<summary>Hinweis 2: Richtung</summary>

Eine Schwäche steckt in der Produktauswahl, eine beim Einlösen des Gutscheins, eine im Vergleich am Ende. Der Vergleich nimmt den Betrag aus dem Shop und vergleicht ihn mit dem Shop.

</details>

<details>
<summary>Hinweis 3: fast die Lösung</summary>

Der Kopfhörer kostet 79,99 €. Mit 10 % Rabatt sind es 71,99 €, der Versand ist ab 50 € kostenlos. Schreibe diesen Betrag fest in die Prüfung. Entferne `.catch(…)` und wähle den Kopfhörer mit `getByRole('link', { name: … })`.

</details>

## KI-Variante (optional)

Gib Claude Code die Checkliste aus Video 3.8 und den Test. Findet es alle drei Schwächen? Prüfe den Vorschlag mit dem Selbstcheck, nicht mit dem Gefühl.

## Selbstcheck

```bash
npm run exercise -- ue3.5
```

Erwartet: 4 Checks grün, dein Test und drei Prüfungen. Der wichtigste heißt „the test fails when the shop deducts the coupon twice“.
