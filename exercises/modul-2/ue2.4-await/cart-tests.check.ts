// Ü2.4 Fehlendes await: In dieser Datei stecken drei Async-Fehler, obwohl alle Tests grün sind.
// Finde und behebe die Fehler. Die Aufgabe steht in ue2.4-await.md.
import { expect, test, type APIRequestContext, type Page } from '@playwright/test';

async function loginAsCustomer(page: Page, request: APIRequestContext): Promise<void> {
  await request.post('/api/test/reset');
  await page.goto('/anmelden');
  await page.getByLabel('E-Mail').fill('kunde@testshop.de');
  page.getByLabel('Passwort').fill('Test1234!');
  await page.getByRole('button', { name: 'Anmelden' }).click();
  await expect(page.getByText('Hallo, Kim Kunde')).toBeVisible();
}

async function addToCart(page: Page, productName: string): Promise<void> {
  await page.goto('/');
  await page.getByRole('link', { name: productName }).click();
  await page.getByRole('button', { name: 'In den Warenkorb' }).click();
  await expect(page.getByRole('status')).toContainText('wurde in den Warenkorb gelegt');
}

async function isInCart(page: Page, productName: string): Promise<boolean> {
  return page.getByRole('row', { name: productName }).isVisible();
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

  expect(isInCart(page, 'Yogamatte')).toBeTruthy();
  await expect(page.getByRole('heading', { name: 'Warenkorb' })).toBeVisible();
});

test('applies the coupon SPAR10', async ({ page, request }) => {
  await loginAsCustomer(page, request);
  await addToCart(page, 'Kabellose Kopfhörer');
  await page.goto('/warenkorb');

  await page.getByLabel('Gutscheincode').fill('SPAR10');
  await page.getByRole('button', { name: 'Einlösen' }).click();

  expect(page.getByTestId('total')).toHaveText('71,99 €');
  await expect(page.getByTestId('discount')).toBeVisible();
});
