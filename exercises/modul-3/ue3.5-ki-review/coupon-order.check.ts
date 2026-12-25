// Ü3.5 KI-Review: Diesen Test hat eine KI geschrieben. Er ist grün und hat drei Schwächen.
// Die Aufgabe steht in ue3.5-ki-review.md.
import { expect, test } from '@playwright/test';

test('charges the discounted total for an order with coupon SPAR10', async ({ page, request }) => {
  await request.post('/api/test/reset');
  await page.goto('/anmelden');
  await page.getByLabel('E-Mail').fill('kunde@testshop.de');
  await page.getByLabel('Passwort').fill('Test1234!');
  await page.getByRole('button', { name: 'Anmelden' }).click();
  await expect(page.getByText('Hallo, Kim Kunde')).toBeVisible();

  await page.getByRole('listitem').nth(2).getByRole('link').click();
  await page.getByRole('button', { name: 'In den Warenkorb' }).click();
  await page.getByRole('link', { name: 'Zum Warenkorb' }).click();

  await page.getByLabel('Gutscheincode').fill('SPAR10');
  await page
    .getByRole('button', { name: 'Einlösen' })
    .click()
    .catch(() => {});
  await page.getByRole('link', { name: 'Zur Kasse' }).click();

  await page.getByLabel('Straße und Hausnummer').fill('Teststraße 1');
  await page.getByLabel('PLZ').fill('12345');
  await page.getByLabel('Ort').fill('Berlin');
  const total = await page.getByTestId('grand-total').innerText();
  await page.getByRole('button', { name: 'Jetzt kaufen' }).click();

  await expect(page.getByRole('heading', { name: 'Vielen Dank für Ihre Bestellung!' })).toBeVisible();
  await expect(page.getByText('Gesamtbetrag')).toHaveText(`Gesamtbetrag: ${total}`);
});
