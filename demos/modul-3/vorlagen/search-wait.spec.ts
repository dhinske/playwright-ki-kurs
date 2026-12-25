// Video 3.4: Vorlage für die Demo zu festen Wartezeiten
// Dieser Test ist absichtlich falsch: Er rät, wie lange die Suche dauert.
// Für die Demo nach tests/e2e/search-wait.spec.ts kopieren und danach wieder löschen.
import { expect, test } from '@playwright/test';

test('finds a product by its name (fixed wait)', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('searchbox').fill('Kopfhörer');
  await page.getByRole('button', { name: 'Suchen' }).click();
  await page.waitForTimeout(1000);

  const message = await page.getByRole('status').textContent();
  expect(message).toBe('1 Produkt gefunden');
});
