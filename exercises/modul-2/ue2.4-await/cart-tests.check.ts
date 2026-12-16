// Ü2.4 Fehlendes await: Musterlösung
import { expect, test, type APIRequestContext, type Page } from '@playwright/test';

async function loginAsCustomer(page: Page, request: APIRequestContext): Promise<void> {
  await request.post('/api/test/reset');
  await page.goto('/anmelden');
  await page.getByLabel('E-Mail').fill('kunde@testshop.de');
  await page.getByLabel('Passwort').fill('Test1234!');
  await page.getByRole('button', { name: 'Anmelden' }).click();
  await expect(page.getByText('Hallo, Kim Kunde')).toBeVisible();
}

async function addToCart(page: Page, productName: string): Promise<void> {
  await page.goto('/');
  await page.getByRole('link', { name: productName }).click();
  await page.getByRole('button', { name: 'In den Warenkorb' }).click();
  await expect(page.getByRole('status')).toContainText('wurde in den Warenkorb gelegt');
}

test('shows the number of items in the header', async ({ page, request }) => {
  await loginAsCustomer(page, request);

  await addToCart(page, 'Kabellose Kopfhörer');

  await expect(page.getByTestId('cart-count')).toHaveText('1');
});

test('lists the added product in the cart', async ({ page, request }) => {
  await loginAsCustomer(page, request);
  await addToCart(page, 'Yogamatte');

  await page.goto('/warenkorb');

  await expect(page.getByRole('row', { name: 'Yogamatte' })).toBeVisible();
});

test('applies the coupon SPAR10', async ({ page, request }) => {
  await loginAsCustomer(page, request);
  await addToCart(page, 'Kabellose Kopfhörer');
  await page.goto('/warenkorb');

  await page.getByLabel('Gutscheincode').fill('SPAR10');
  await page.getByRole('button', { name: 'Einlösen' }).click();

  await expect(page.getByTestId('total')).toHaveText('71,99 €');
});
