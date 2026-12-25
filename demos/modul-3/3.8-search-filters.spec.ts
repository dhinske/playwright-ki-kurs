// Video 3.8: KI-Tests erzeugen und prüfen
// Verbesserter Stand von ki-ergebnisse/search-filters.spec.ts: Der erste Test wird jetzt rot, wenn der Filter nicht greift.
import { expect, test } from '@playwright/test';

test.describe('product search with filters', () => {
  test('combines search term and category', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('searchbox').fill('Stunden');
    await page.getByRole('button', { name: 'Suchen' }).click();
    await expect(page.getByRole('status')).toHaveText('2 Produkte gefunden');

    await page.getByLabel('Kategorie').selectOption('Sport');

    await expect(page.getByRole('status')).toHaveText('1 Produkt gefunden');
    await expect(page.getByRole('link', { name: 'Trinkflasche 1 l' })).toBeVisible();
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
