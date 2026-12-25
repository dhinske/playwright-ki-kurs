// Video 3.6: Codegen und UI Mode
// Im Video entsteht dieser Test in tests/e2e/checkout.spec.ts, aus der Aufnahme vorlagen/checkout-recorded.spec.ts.
import { expect, test } from '@playwright/test';

test.describe('checkout', () => {
  test.beforeEach(async ({ page, request }) => {
    await request.post('/api/test/reset');
    await page.goto('/anmelden');
    await page.getByLabel('E-Mail').fill('kunde@testshop.de');
    await page.getByLabel('Passwort').fill('Test1234!');
    await page.getByRole('button', { name: 'Anmelden' }).click();
    await expect(page.getByText('Hallo, Kim Kunde')).toBeVisible();
  });

  test('places an order with express shipping', async ({ page }) => {
    // Arrange
    await page.getByRole('link', { name: 'Kaffeemühle' }).click();
    await page.getByRole('button', { name: 'In den Warenkorb' }).click();
    await page.getByRole('link', { name: 'Zum Warenkorb' }).click();
    await page.getByRole('link', { name: 'Zur Kasse' }).click();

    // Act
    await page.getByLabel('Straße und Hausnummer').fill('Testweg 1');
    await page.getByLabel('PLZ').fill('80331');
    await page.getByLabel('Ort').fill('München');
    await page.getByLabel('Express').check();
    await page.getByRole('button', { name: 'Jetzt kaufen' }).click();

    // Assert
    await expect(page.getByRole('heading', { name: 'Vielen Dank für Ihre Bestellung!' })).toBeVisible();
    await expect(page.getByText('Gesamtbetrag')).toHaveText('Gesamtbetrag: 69,89 €');
  });
});
