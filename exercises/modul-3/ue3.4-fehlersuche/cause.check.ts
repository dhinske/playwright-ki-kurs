// Selbstcheck Ü3.4, Teil 2: Die Prüfung ist noch da und die Ursache ist notiert. Nicht ändern.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';
import { lintErrors } from '../../check-helpers';

const folder = 'exercises/modul-3/ue3.4-fehlersuche';
const source = readFileSync(path.resolve(folder, 'large-quantity.check.ts'), 'utf8');

test('the test still checks a large quantity', () => {
  const quantity = /getByLabel\('Menge'\)\.fill\('(\d+)'\)/.exec(source)?.[1];

  expect(Number(quantity), 'Die Menge muss mindestens 10 sein').toBeGreaterThanOrEqual(10);
  expect(source).toContain(`expect(page.getByTestId('cart-count')).toHaveText('${quantity}')`);
});

test('the cause is written down', () => {
  expect(source, 'Ergänze die Zeile „// Ursache:“ um einen Satz').toMatch(/\/\/ Ursache:[ \t]*\S.{15,}/);
});

test('ESLint reports nothing', () => {
  expect(lintErrors(folder)).toBe('');
});
