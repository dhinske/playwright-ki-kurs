// Video 3.3: Assertions und Erwartungswerte
// Im Video entstehen diese Tests in tests/e2e/search.spec.ts und tests/e2e/checkout.spec.ts.
import { expect, test } from '@playwright/test';

test.describe('product search', () => {
  test('filters products by category', async ({ page }) => {
    await page.goto('/');

    await page.getByLabel('Kategorie').selectOption('Bücher');

    await expect(page).toHaveURL(/category=B%C3%BCcher/);
    await expect(page.getByRole('status')).toHaveText('4 Produkte gefunden');
    await expect(page.getByRole('heading', { level: 2 })).toHaveText([
      'Agiles Testen',
      'Clean Code für Tester',
      'Testen mit Playwright',
      'TypeScript kompakt',
    ]);
  });

  test('shows a hint when nothing matches', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('searchbox').fill('Zahnbürste');
    await page.getByRole('button', { name: 'Suchen' }).click();

    await expect(page.getByRole('status')).toHaveText('0 Produkte gefunden');
    await expect(page.getByText('Keine Produkte gefunden.')).toBeVisible();
    await expect(page.getByRole('list', { name: 'Produkte' })).toBeHidden();
  });

  test('sorts products by ascending price', async ({ page }) => {
    await page.goto('/?sort=price-asc');
    await expect(page.getByRole('status')).toHaveText('16 Produkte gefunden');

    const labels = await page
      .getByRole('listitem')
      .getByText(/^\d+,\d{2}\s€$/)
      .allTextContents();
    const prices = labels.map((label) => parseFloat(label.replace(',', '.')));

    // Ohne diese Zeile wäre der Test auch bei einer leeren Liste grün.
    expect(prices.length).toBeGreaterThan(0);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });
});

test.describe('checkout', () => {
  test('preselects standard shipping and invoice', async ({ page, request }) => {
    await request.post('/api/test/reset');
    await page.goto('/anmelden');
    await page.getByLabel('E-Mail').fill('kunde@testshop.de');
    await page.getByLabel('Passwort').fill('Test1234!');
    await page.getByRole('button', { name: 'Anmelden' }).click();
    await page.getByRole('link', { name: 'Kabellose Kopfhörer' }).click();
    await page.getByRole('button', { name: 'In den Warenkorb' }).click();
    await page.getByRole('link', { name: 'Zum Warenkorb' }).click();

    await page.getByRole('link', { name: 'Zur Kasse' }).click();

    await expect(page).toHaveTitle('TestShop');
    await expect.soft(page.getByLabel('Name')).toHaveValue('Kim Kunde');
    await expect.soft(page.getByLabel('Standard')).toBeChecked();
    await expect.soft(page.getByLabel('Rechnung')).toBeChecked();
    await expect.soft(page.getByTestId('grand-total')).toHaveText('79,99 €');
  });
});
