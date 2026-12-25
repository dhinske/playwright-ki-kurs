// Ü3.2 Locators: Alle Tests sind grün, aber die Locators hängen am Aufbau der Seite.
// Ersetze sie. Die Aufgabe steht in ue3.2-locators.md.
import { expect, test } from '@playwright/test';

// Der Selbstcheck ruft die Tests auch mit einer anderen Sortierung auf. Nicht ändern.
const startPage = process.env.START_PAGE ?? '/';

test.beforeEach(async ({ page }) => {
  await page.goto(startPage);
});

test('opens the detail page of a product', async ({ page }) => {
  await page.getByRole('link', { name: 'Kaffeemühle' }).click();

  await expect(page.getByRole('heading', { name: 'Kaffeemühle', level: 1 })).toBeVisible();
});

test('shows the price of the headphones', async ({ page }) => {
  const headphones = page.getByRole('listitem').filter({ hasText: 'Kabellose Kopfhörer' });

  await expect(headphones).toContainText('79,99 €');
});

test('marks the smartwatch as sold out', async ({ page }) => {
  const smartwatch = page.getByRole('listitem').filter({ hasText: 'Smartwatch Sport' });

  await expect(smartwatch.getByText('Ausverkauft')).toBeVisible();
});

test('finds a product with the search', async ({ page }) => {
  await page.getByRole('searchbox').fill('Yogamatte');
  await page.getByRole('button', { name: 'Suchen' }).click();

  await expect(page.getByRole('status')).toHaveText('1 Produkt gefunden');
});
