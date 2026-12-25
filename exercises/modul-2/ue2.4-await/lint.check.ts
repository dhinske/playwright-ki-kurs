// Selbstcheck Ü2.4, Teil 1: ESLint findet keine vergessenen await mehr. Nicht ändern.
import { expect, test } from '@playwright/test';
import { lintErrors } from '../../check-helpers';

test('ESLint reports no floating promises', () => {
  expect(lintErrors('exercises/modul-2/ue2.4-await')).toBe('');
});
