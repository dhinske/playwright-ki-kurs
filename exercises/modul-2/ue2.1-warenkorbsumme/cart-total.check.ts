// Selbstcheck Ü2.1: npm run exercise -- ue2.1
import { expect, test } from '@playwright/test';
import { typeErrors } from '../../check-helpers';
import { lineTotal, totalWithCoupon } from './cart-total';

test('the solution has no type errors', () => {
  expect(typeErrors('exercises/modul-2/ue2.1-warenkorbsumme')).toBe('');
});

test('lineTotal multiplies price and quantity', () => {
  expect(lineTotal({ priceCents: 2999, quantity: 2 })).toBe(5998);
});

test('totalWithCoupon keeps the subtotal without a coupon', () => {
  expect(totalWithCoupon(7999)).toBe(7999);
});

test('totalWithCoupon subtracts 10 percent for SPAR10', () => {
  expect(totalWithCoupon(7999, 'SPAR10')).toBe(7199);
});

test('totalWithCoupon rounds the discount to whole cents', () => {
  expect(totalWithCoupon(1005, 'SPAR10')).toBe(904);
});

test('totalWithCoupon ignores unknown coupons', () => {
  expect(totalWithCoupon(7999, 'GRATIS')).toBe(7999);
});
