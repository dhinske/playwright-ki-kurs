// Video 3.2: Locators: Rollen, Text und CSS
// Im Video entsteht diese Datei als tests/e2e/product-list.spec.ts.
import { expect, test } from '@playwright/test';

test.describe('product list', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('opens a product from the list', async ({ page }) => {
    // Brüchig, weil abhängig von Reihenfolge und Aufbau der Seite:
    // page.locator('ul.product-grid > li:nth-child(3) > h2 > a')
    await page.getByRole('link', { name: 'Kabellose Kopfhörer' }).click();

    await expect(page.getByRole('heading', { name: 'Kabellose Kopfhörer' })).toBeVisible();
  });

  test('marks a sold-out product', async ({ page }) => {
    const smartwatch = page.getByRole('listitem').filter({ hasText: 'Smartwatch Sport' });

    await expect(smartwatch.getByText('Ausverkauft')).toBeVisible();
  });

  test('shows an empty cart badge for guests', async ({ page }) => {
    // Die Zahl hat keine Rolle und keine Beschriftung, deshalb die Test-ID.
    await expect(page.getByTestId('cart-count')).toHaveText('0');
  });
});
