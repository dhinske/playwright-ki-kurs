import { defineConfig, devices } from '@playwright/test';

// Endstände aus den Videos ausführen: npm run demo -- 3.2
// Läuft nacheinander, weil sich alle Tests einen Shop und ein Testkonto teilen (siehe Video 3.1).
export default defineConfig({
  testDir: '.',
  testMatch: '**/*.spec.ts',
  testIgnore: '**/vorlagen/**',
  outputDir: '../test-results',
  fullyParallel: false,
  workers: 1,
  reporter: [['list'], ['html', { outputFolder: '../playwright-report', open: 'never' }]],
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
