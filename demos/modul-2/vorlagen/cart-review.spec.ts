// Video 2.4: Vorlage für das Review mit Claude Code
// Dieser Test ist absichtlich falsch: Er ist grün, prüft aber nichts.
// Für die Demo nach tests/e2e/cart-review.spec.ts kopieren und danach wieder löschen.
import { expect, test, type Page } from '@playwright/test';

async function cartCount(page: Page): Promise<string | null> {
  return page.getByTestId('cart-count').textContent();
}

test('adds a product to the cart', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Kabellose Kopfhörer' }).click();

  await page.getByRole('button', { name: 'In den Warenkorb' }).click();

  const count = cartCount(page);
  expect(count).toBeTruthy();
});
