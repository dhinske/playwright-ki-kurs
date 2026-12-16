import { defineConfig, devices } from '@playwright/test';

// Selbstchecks der Übungen: npm run exercise -- ue2.1
// Läuft nacheinander, weil mehrere Übungen dasselbe Testkonto benutzen.
export default defineConfig({
  testDir: '.',
  testMatch: '**/*.check.ts',
  fullyParallel: false,
  workers: 1,
  reporter: [['list']],
  use: {
    baseURL: process.env.BASE_URL ?? 'http://localhost:3000',
    locale: 'de-DE',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'npm run start:test',
    cwd: '..',
    url: 'http://localhost:3000/api/health',
    reuseExistingServer: true,
    timeout: 120_000,
  },
});
