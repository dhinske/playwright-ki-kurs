import { expect, test } from '@playwright/test';

test('shows four products in the category books', async ({ page }) => {
  await page.goto('/');

  await page.getByLabel('Kategorie').selectOption('Bücher');

  await expect(page.getByRole('status')).toHaveText('4 Produkte gefunden');
});
