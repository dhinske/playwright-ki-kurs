// Selbstcheck Ü2.2: npm run exercise -- ue2.2
import { expect, test } from '@playwright/test';
import { typeErrors } from '../../check-helpers';
import { orders } from './orders-data';

test('order types and test data have no type errors', () => {
  expect(typeErrors('exercises/modul-2/ue2.2-bestellungen')).toBe('');
});

test('the test data still contains both orders', () => {
  expect(orders.map((order) => order.orderNumber)).toEqual(['B-1001', 'B-1002']);
});

test('only the first order has a coupon', () => {
  expect(orders[0]?.coupon).toBe('SPAR10');
  expect(orders[1]?.coupon).toBeUndefined();
});
