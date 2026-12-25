// Video 3.8: Vorlage für das Review eines KI-Tests
// Dieser Test ist absichtlich schwach: Er bleibt grün, auch wenn der Gutschein falsch berechnet wird.
// Für die Demo nach tests/e2e/coupon.spec.ts kopieren. Der verbesserte Stand steht in ../3.8-coupon.spec.ts.
import { expect, test } from '@playwright/test';

test('coupon works', async ({ page, request }) => {
  await request.post('/api/test/reset');
  await page.goto('/anmelden');
  await page.getByLabel('E-Mail').fill('kunde@testshop.de');
  await page.getByLabel('Passwort').fill('Test1234!');
  await page.getByRole('button', { name: 'Anmelden' }).click();
  await page.getByRole('link', { name: 'Kabellose Kopfhörer' }).click();
  await page.getByRole('button', { name: 'In den Warenkorb' }).click();
  await page.getByRole('link', { name: 'Zum Warenkorb' }).click();

  await page.getByLabel('Gutscheincode').fill('SPAR10');
  await page.getByRole('button', { name: 'Einlösen' }).click();

  if (await page.getByTestId('discount').isVisible()) {
    await expect(page.getByTestId('discount')).toContainText('€');
  }
  await expect(page.getByTestId('total')).toBeVisible();
});
