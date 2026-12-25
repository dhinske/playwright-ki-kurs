// Video 3.7: Tests steuern mit Annotationen und Tags
// Im Video werden diese Annotationen in den vorhandenen Dateien unter tests/e2e ergänzt.
import { expect, test } from '@playwright/test';

test('finds a product by its name', { tag: '@smoke' }, async ({ page }) => {
  await page.goto('/');

  await page.getByRole('searchbox').fill('Kopfhörer');
  await page.getByRole('button', { name: 'Suchen' }).click();

  await expect(page.getByRole('status')).toHaveText('1 Produkt gefunden');
});

test('logs in with valid credentials', { tag: '@smoke' }, async ({ page, request }) => {
  await request.post('/api/test/reset');
  await page.goto('/anmelden');
  await page.getByLabel('E-Mail').fill('kunde@testshop.de');
  await page.getByLabel('Passwort').fill('Test1234!');

  await page.getByRole('button', { name: 'Anmelden' }).click();

  await expect(page.getByText('Hallo, Kim Kunde')).toBeVisible();
});

test('keeps focus in the search field after typing', async ({ page, browserName }) => {
  // Erfundenes Ticket als Beispiel: Ein Grund gehört immer dazu.
  test.skip(browserName === 'webkit', 'SHOP-456: search field loses focus in WebKit');
  await page.goto('/');

  await page.getByRole('searchbox').fill('Kopfhörer');

  await expect(page.getByRole('searchbox')).toBeFocused();
});

test('opens every product page', async ({ page }) => {
  test.slow(); // 16 Produktseiten nacheinander, dreifaches Timeout
  await page.goto('/');
  await expect(page.getByRole('status')).toHaveText('16 Produkte gefunden');
  const names = await page.getByRole('heading', { level: 2 }).allTextContents();

  for (const name of names) {
    await page.getByRole('link', { name }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(name);
    await page.goBack();
  }
});
