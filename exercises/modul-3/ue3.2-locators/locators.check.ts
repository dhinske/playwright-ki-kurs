// Selbstcheck Ü3.2, Teil 2: Die Tests überstehen eine andere Sortierung. Nicht ändern.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';
import { lintErrors, runTests } from '../../check-helpers';

const folder = 'exercises/modul-3/ue3.2-locators';

test('all tests pass when the products are sorted by price', () => {
  test.setTimeout(120_000);

  const result = runTests('exercises/playwright.config.ts', 'product-list.check', {
    START_PAGE: '/?sort=price-desc',
  });

  expect(result.failed, `Rote Tests bei Sortierung nach Preis. ${result.output}`).toBe(0);
  expect(result.passed, `Es müssen alle vier Tests laufen. ${result.output}`).toBe(4);
});

test('no locator depends on CSS or on a position', () => {
  const source = readFileSync(path.resolve(folder, 'product-list.check.ts'), 'utf8');

  expect(source.match(/\.(locator|nth|first|last)\(/g) ?? []).toEqual([]);
});

test('ESLint reports nothing', () => {
  expect(lintErrors(folder)).toBe('');
});
