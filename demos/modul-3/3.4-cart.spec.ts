// Video 3.4: Interaktionen und Auto-Waiting
// Im Video entstehen diese Tests in tests/e2e/cart.spec.ts und tests/e2e/search.spec.ts.
import { expect, test } from '@playwright/test';

test.describe('cart', () => {
  test.beforeEach(async ({ page, request }) => {
    await request.post('/api/test/reset');
    await page.goto('/anmelden');
    await page.getByLabel('E-Mail').fill('kunde@testshop.de');
    await page.getByLabel('Passwort').fill('Test1234!');
    await page.getByRole('button', { name: 'Anmelden' }).click();
    await expect(page.getByText('Hallo, Kim Kunde')).toBeVisible();
  });

  test('updates the total when the quantity changes', async ({ page }) => {
    await page.getByRole('searchbox').fill('Kopfhörer');
    await page.getByRole('searchbox').press('Enter');
    await page.getByRole('link', { name: 'Kabellose Kopfhörer' }).click();
    await page.getByRole('button', { name: 'In den Warenkorb' }).click();
    await page.getByRole('link', { name: 'Zum Warenkorb' }).click();

    await page.getByLabel('Menge für Kabellose Kopfhörer').fill('3');

    await expect(page.getByTestId('total')).toHaveText('239,97 €');
    await expect(page.getByTestId('cart-count')).toHaveText('3');
  });
});

test.describe('product filter', () => {
  test('applies and clears the maximum price', async ({ page }) => {
    await page.goto('/');
    const maxPrice = page.getByLabel('Höchstpreis');

    await maxPrice.pressSequentially('20', { delay: 100 });
    await expect(page.getByRole('status')).toHaveText('3 Produkte gefunden');

    await maxPrice.clear();
    await expect(page.getByRole('status')).toHaveText('16 Produkte gefunden');
  });
});

test.describe('product search', () => {
  // Stabil, auch wenn die Suche langsam antwortet (SHOP_FAULTS=slow-search).
  test('finds a product by its name', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('searchbox').fill('Kopfhörer');
    await page.getByRole('button', { name: 'Suchen' }).click();

    await expect(page.getByRole('status')).toHaveText('1 Produkt gefunden');
  });
});
