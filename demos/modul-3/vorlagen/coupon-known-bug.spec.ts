// Video 3.7: Vorlage für test.fail mit einem bekannten Fehler
// Braucht den Shop mit SHOP_FAULTS=cart-total-bug. Ohne den Fehler meldet Playwright „Expected to fail, but passed.“.
// Für die Demo nach tests/e2e/coupon-known-bug.spec.ts kopieren und danach wieder löschen.
import { expect, test } from '@playwright/test';

test.fail(
  'reduces the total by 10 percent with coupon SPAR10',
  { annotation: { type: 'issue', description: 'SHOP-123: coupon is deducted twice' } },
  async ({ page, request }) => {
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

    await expect(page.getByTestId('total')).toHaveText('71,99 €');
  },
);
