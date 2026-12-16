// Selbstcheck Ü2.3: npm run exercise -- ue2.3
import { expect, test } from '@playwright/test';
import { typeErrors } from '../../check-helpers';
import { Cart, type Product } from './cart';

const headphones: Product = { id: 1, name: 'Kabellose Kopfhörer', priceCents: 7999 };
const charger: Product = { id: 2, name: 'USB-C-Ladegerät 65 W', priceCents: 2999 };

test('the class has no type errors', () => {
  expect(typeErrors('exercises/modul-2/ue2.3-cart')).toBe('');
});

test('remove takes the position out of the cart', () => {
  const cart = new Cart();
  cart.add(headphones);
  cart.add(charger, 2);

  cart.remove(charger.id);

  expect(cart.itemCount()).toBe(1);
  expect(cart.total()).toBe(7999);
});

test('remove of an unknown product changes nothing', () => {
  const cart = new Cart();
  cart.add(headphones);

  cart.remove(99);

  expect(cart.itemCount()).toBe(1);
  expect(cart.total()).toBe(7999);
});

test('the coupon still applies after remove', () => {
  const cart = new Cart(10);
  cart.add(headphones);
  cart.add(charger);

  cart.remove(charger.id);

  expect(cart.total()).toBe(7199);
});
