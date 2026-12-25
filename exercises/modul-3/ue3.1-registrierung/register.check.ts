// Selbstcheck Ü3.1 Registrierung: führt deine Datei tests/e2e/register.spec.ts aus. Nicht ändern.
import { expect, test } from '@playwright/test';
import { lintErrors, runTests } from '../../check-helpers';

test('at least three registration tests pass and none fails', () => {
  test.setTimeout(120_000);

  const result = runTests('playwright.config.ts', 'register.spec');

  expect(result.failed, `Rote Tests in tests/e2e/register.spec.ts. ${result.output}`).toBe(0);
  expect(result.passed, `Zu wenige grüne Tests. ${result.output}`).toBeGreaterThanOrEqual(3);
});

test('ESLint reports nothing', () => {
  expect(lintErrors('tests/e2e/register.spec.ts')).toBe('');
});
