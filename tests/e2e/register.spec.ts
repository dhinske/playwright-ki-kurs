// Musterlösung Ü3.1
import { expect, test } from '@playwright/test';

test.describe('registration', () => {
  test.beforeEach(async ({ page, request }) => {
    await request.post('/api/test/reset');
    await page.goto('/registrieren');
  });

  test('creates an account and signs the customer in', async ({ page }) => {
    await page.getByLabel('Name').fill('Nora Neu');
    await page.getByLabel('E-Mail').fill('nora@example.com');
    await page.getByLabel('Passwort').fill('Test1234!');
    await page.getByRole('button', { name: 'Konto anlegen' }).click();

    await expect(page.getByText('Hallo, Nora Neu')).toBeVisible();
  });

  test('rejects an email address that already has an account', async ({ page }) => {
    await page.getByLabel('Name').fill('Kim Kunde');
    await page.getByLabel('E-Mail').fill('kunde@testshop.de');
    await page.getByLabel('Passwort').fill('Test1234!');
    await page.getByRole('button', { name: 'Konto anlegen' }).click();

    await expect(page.getByRole('alert')).toHaveText('Für diese E-Mail-Adresse gibt es bereits ein Konto.');
  });

  test('rejects a password with fewer than 8 characters', async ({ page }) => {
    await page.getByLabel('Name').fill('Nora Neu');
    await page.getByLabel('E-Mail').fill('nora@example.com');
    await page.getByLabel('Passwort').fill('1234567');
    await page.getByRole('button', { name: 'Konto anlegen' }).click();

    await expect(page.getByRole('alert')).toHaveText('Das Passwort muss mindestens 8 Zeichen lang sein.');
  });
});
