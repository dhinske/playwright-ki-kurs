import { expect, test } from '@playwright/test';

test('shows the product list on the start page', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('searchbox')
    .fill('Kopfhörer');
  await page.getByRole('button',
    { name: 'Suchen' }).click();

  await expect(page.getByRole('status'))
    .toHaveText('1 Produkt gefunden');
});
