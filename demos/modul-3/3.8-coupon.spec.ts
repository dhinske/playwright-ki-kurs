// Video 3.8: KI-Tests erzeugen und prüfen
// Verbesserter Stand von vorlagen/coupon-ai.spec.ts. Wird rot mit SHOP_FAULTS=cart-total-bug.
import { expect, test } from '@playwright/test';

test.describe('coupon', () => {
  test.beforeEach(async ({ page, request }) => {
    await request.post('/api/test/reset');
    await page.goto('/anmelden');
    await page.getByLabel('E-Mail').fill('kunde@testshop.de');
    await page.getByLabel('Passwort').fill('Test1234!');
    await page.getByRole('button', { name: 'Anmelden' }).click();
    await page.getByRole('link', { name: 'Kabellose Kopfhörer' }).click();
    await page.getByRole('button', { name: 'In den Warenkorb' }).click();
    await page.getByRole('link', { name: 'Zum Warenkorb' }).click();
  });

  test('reduces the total by 10 percent with coupon SPAR10', async ({ page }) => {
    await page.getByLabel('Gutscheincode').fill('SPAR10');
    await page.getByRole('button', { name: 'Einlösen' }).click();

    await expect(page.getByTestId('discount')).toHaveText('−8,00 €');
    await expect(page.getByTestId('total')).toHaveText('71,99 €');
  });

  test('rejects an unknown coupon', async ({ page }) => {
    await page.getByLabel('Gutscheincode').fill('GIBTSNICHT');
    await page.getByRole('button', { name: 'Einlösen' }).click();

    await expect(page.getByRole('alert')).toHaveText('Dieser Gutscheincode ist ungültig.');
    await expect(page.getByTestId('total')).toHaveText('79,99 €');
  });
});
