// Video 3.6: Aufnahme mit Codegen, unverändert
// Aufgezeichnet mit: npx playwright codegen http://localhost:3000/anmelden
// Im Video wird diese Datei auf den Kursstandard umgebaut, das Ergebnis steht in ../3.6-checkout.spec.ts.
import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://localhost:3000/anmelden');
  await page.getByRole('textbox', { name: 'E-Mail' }).click();
  await page.getByRole('textbox', { name: 'E-Mail' }).fill('kunde@testshop.de');
  await page.getByRole('textbox', { name: 'Passwort' }).click();
  await page.getByRole('textbox', { name: 'Passwort' }).fill('Test1234!');
  await page.getByRole('button', { name: 'Anmelden' }).click();
  await page.getByRole('link', { name: 'Kaffeemühle' }).click();
  await page.getByRole('button', { name: 'In den Warenkorb' }).click();
  await page.getByRole('link', { name: 'Zum Warenkorb' }).click();
  await page.getByRole('link', { name: 'Zur Kasse' }).click();
  await page.getByRole('textbox', { name: 'Straße und Hausnummer' }).click();
  await page.getByRole('textbox', { name: 'Straße und Hausnummer' }).fill('Testweg 1');
  await page.getByRole('textbox', { name: 'PLZ' }).click();
  await page.getByRole('textbox', { name: 'PLZ' }).fill('80331');
  await page.getByRole('textbox', { name: 'Ort' }).click();
  await page.getByRole('textbox', { name: 'Ort' }).fill('München');
  await page.getByRole('radio', { name: 'Express (1 Werktag, 9,90 €)' }).check();
  await page.getByRole('button', { name: 'Jetzt kaufen' }).click();
});
