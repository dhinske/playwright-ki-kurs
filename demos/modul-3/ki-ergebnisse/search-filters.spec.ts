// Video 3.8: Ergebnis von Claude Code, unverändert. Der Auftrag dazu steht in README.md in diesem Ordner.
// Ein Test hat eine Schwäche, die beim Lesen kaum auffällt. Der verbesserte Stand steht in ../3.8-search-filters.spec.ts.
import { expect, test } from '@playwright/test';

test.describe('product search with filters', () => {
  test('combines search term and category', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('searchbox').fill('Playwright');
    await page.getByRole('button', { name: 'Suchen' }).click();

    await page.getByLabel('Kategorie').selectOption('Bücher');

    await expect(page.getByRole('status')).toHaveText('1 Produkt gefunden');
    await expect(page.getByRole('link', { name: 'Testen mit Playwright' })).toBeVisible();
  });

  test('includes products that cost exactly the maximum price', async ({ page }) => {
    await page.goto('/');

    await page.getByLabel('Höchstpreis').fill('19.99');

    await expect(page.getByRole('heading', { level: 2 })).toHaveText([
      'Schneidebrett Bambus',
      'Springseil',
      'Trinkflasche 1 l',
    ]);
  });

  test('sorts a category by descending price', async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Kategorie').selectOption('Sport');

    await page.getByLabel('Sortierung').selectOption('Preis absteigend');

    await expect(page.getByRole('heading', { level: 2 })).toHaveText([
      'Laufschuhe Trail',
      'Yogamatte',
      'Trinkflasche 1 l',
      'Springseil',
    ]);
  });

  test('keeps the filters after a reload', async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Kategorie').selectOption('Haushalt');
    await expect(page.getByRole('status')).toHaveText('3 Produkte gefunden');

    await page.reload();

    await expect(page.getByLabel('Kategorie')).toHaveValue('Haushalt');
    await expect(page.getByRole('status')).toHaveText('3 Produkte gefunden');
  });
});
