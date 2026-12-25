// Ü3.2 Locators: Alle Tests sind grün, aber die Locators hängen am Aufbau der Seite.
// Ersetze sie. Die Aufgabe steht in ue3.2-locators.md.
import { expect, test } from '@playwright/test';

// Der Selbstcheck ruft die Tests auch mit einer anderen Sortierung auf. Nicht ändern.
const startPage = process.env.START_PAGE ?? '/';

test.beforeEach(async ({ page }) => {
  await page.goto(startPage);
});

test('opens the detail page of a product', async ({ page }) => {
  await page.locator('ul.product-grid > li:nth-child(4) > h2 > a').click();

  await expect(page.locator('article h1')).toHaveText('Kaffeemühle');
});

test('shows the price of the headphones', async ({ page }) => {
  await expect(page.locator('.card').nth(2).locator('p.price')).toHaveText('79,99 €');
});

test('marks the smartwatch as sold out', async ({ page }) => {
  await expect(page.locator('.card:nth-child(8) p:last-child')).toHaveText('Ausverkauft');
});

test('finds a product with the search', async ({ page }) => {
  await page.locator('form input').first().fill('Yogamatte');
  await page.locator('header button').first().click();

  await expect(page.locator('main p').first()).toHaveText('1 Produkt gefunden');
});
