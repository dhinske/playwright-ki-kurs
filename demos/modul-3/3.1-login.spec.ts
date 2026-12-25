// Video 3.1: Test-Runner und der erste strukturierte Test
// Im Video entsteht diese Datei als tests/e2e/login.spec.ts.
import { expect, test } from '@playwright/test';

test.describe('login', () => {
  test.beforeEach(async ({ page, request }) => {
    await request.post('/api/test/reset');
    await page.goto('/anmelden');
  });

  test('logs in with valid credentials', async ({ page }) => {
    // Arrange
    await page.getByLabel('E-Mail').fill('kunde@testshop.de');
    await page.getByLabel('Passwort').fill('Test1234!');

    // Act
    await page.getByRole('button', { name: 'Anmelden' }).click();

    // Assert
    await expect(page.getByText('Hallo, Kim Kunde')).toBeVisible();
  });

  test('shows an error for a wrong password', async ({ page }) => {
    await page.getByLabel('E-Mail').fill('kunde@testshop.de');
    await page.getByLabel('Passwort').fill('falsches-passwort');

    await page.getByRole('button', { name: 'Anmelden' }).click();

    await expect(page.getByRole('alert')).toHaveText('E-Mail oder Passwort ist falsch.');
  });

  test('shows an error for a locked account', async ({ page }) => {
    await page.getByLabel('E-Mail').fill('gesperrt@testshop.de');
    await page.getByLabel('Passwort').fill('Test1234!');

    await page.getByRole('button', { name: 'Anmelden' }).click();

    await expect(page.getByRole('alert')).toHaveText('Dieses Konto ist gesperrt.');
  });
});
