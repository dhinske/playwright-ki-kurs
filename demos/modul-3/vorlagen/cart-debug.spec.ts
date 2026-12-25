// Video 3.5: Vorlage für die Fehlersuche mit Report, Trace und Inspector
// Dieser Test ist absichtlich rot. Die Ursache findest du im Trace.
// Für die Demo nach tests/e2e/cart-debug.spec.ts kopieren und danach wieder löschen.
import { expect, test } from '@playwright/test';

test('confirms that a product was added to the cart', async ({ page, request }) => {
  await request.post('/api/test/reset');
  await page.goto('/');
  await page.getByRole('link', { name: 'Kabellose Kopfhörer' }).click();

  await page.getByRole('button', { name: 'In den Warenkorb' }).click();

  await expect(page.getByRole('status')).toContainText('wurde in den Warenkorb gelegt');
});
