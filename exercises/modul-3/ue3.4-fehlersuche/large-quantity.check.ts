// Ü3.4 Fehlersuche: Dieser Test ist rot. Finde die Ursache im Trace, bevor du etwas änderst.
// Die Aufgabe steht in ue3.4-fehlersuche.md.
// Ursache:
import { expect, test } from '@playwright/test';

test('adds a large quantity to the cart', async ({ page, request }) => {
  await request.post('/api/test/reset');
  await page.goto('/anmelden');
  await page.getByLabel('E-Mail').fill('kunde@testshop.de');
  await page.getByLabel('Passwort').fill('Test1234!');
  await page.getByRole('button', { name: 'Anmelden' }).click();
  await expect(page.getByText('Hallo, Kim Kunde')).toBeVisible();

  await page.getByRole('link', { name: 'Kabellose Kopfhörer' }).click();
  await page.getByLabel('Menge').fill('30');
  await page.getByRole('button', { name: 'In den Warenkorb' }).click();

  await expect(page.getByTestId('cart-count')).toHaveText('30');
});
