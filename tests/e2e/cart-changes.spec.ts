// Musterlösung Ü3.3
import { expect, test, type Page } from '@playwright/test';

async function addToCart(page: Page, productName: string): Promise<void> {
  await page.goto('/');
  await page.getByRole('link', { name: productName }).click();
  await page.getByRole('button', { name: 'In den Warenkorb' }).click();
  await expect(page.getByRole('status')).toContainText(`${productName} wurde in den Warenkorb gelegt`);
}

test.describe('cart changes', () => {
  test.beforeEach(async ({ page, request }) => {
    await request.post('/api/test/reset');
    await page.goto('/anmelden');
    await page.getByLabel('E-Mail').fill('kunde@testshop.de');
    await page.getByLabel('Passwort').fill('Test1234!');
    await page.getByRole('button', { name: 'Anmelden' }).click();
    await expect(page.getByText('Hallo, Kim Kunde')).toBeVisible();
  });

  test('updates the total when the quantity changes', async ({ page }) => {
    await addToCart(page, 'Yogamatte');
    await page.goto('/warenkorb');

    await page.getByLabel('Menge für Yogamatte').fill('2');

    await expect(page.getByTestId('total')).toHaveText('49,98 €');
  });

  test('removes one product and keeps the other', async ({ page }) => {
    await addToCart(page, 'Yogamatte');
    await addToCart(page, 'Springseil');
    await page.goto('/warenkorb');

    await page.getByRole('button', { name: 'Yogamatte entfernen' }).click();

    await expect(page.getByRole('row', { name: 'Springseil' })).toBeVisible();
    await expect(page.getByRole('row', { name: 'Yogamatte' })).toBeHidden();
  });

  test('shows a hint when the cart is empty', async ({ page }) => {
    await page.goto('/warenkorb');

    await expect(page.getByText('Ihr Warenkorb ist leer.')).toBeVisible();
  });
});
