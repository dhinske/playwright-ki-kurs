// Selbstcheck Ü3.5, Teil 2: Findet dein Test den Fehler im Shop? Nicht ändern.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';
import { lintErrors, runTests, startFaultyShop } from '../../check-helpers';

const folder = 'exercises/modul-3/ue3.5-ki-review';

test('the test fails when the shop deducts the coupon twice', async () => {
  test.setTimeout(120_000);
  const stopShop = await startFaultyShop(3100, 'cart-total-bug');

  try {
    const result = runTests('exercises/playwright.config.ts', 'coupon-order.check', {
      BASE_URL: 'http://localhost:3100',
    });

    expect(result.passed + result.failed, `Der Test lief nicht. ${result.output}`).toBeGreaterThan(0);
    expect(result.failed, 'Der Shop rechnet falsch, aber dein Test ist grün').toBeGreaterThan(0);
  } finally {
    stopShop();
  }
});

test('no swallowed errors and no product chosen by position', () => {
  const source = readFileSync(path.resolve(folder, 'coupon-order.check.ts'), 'utf8');

  expect(source.match(/\.(catch|nth|first|last)\(/g) ?? []).toEqual([]);
});

test('ESLint reports nothing', () => {
  expect(lintErrors(folder)).toBe('');
});
