import { expect, test } from '@playwright/test';

test('shows the product list on the start page', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Alle Produkte' })).toBeVisible();
  await expect(page.getByRole('status')).toHaveText('16 Produkte gefunden');
});
