// Ü2.2: Testdaten für Bestellungen. In dieser Datei stecken drei Fehler, die erst
// sichtbar werden, wenn dein Typ Order fertig ist. Behebe sie, ohne den Typ aufzuweichen.
import type { Order } from './order';

export const orders: Order[] = [
  {
    orderNumber: 'B-1001',
    shipping: 'standard',
    address: { name: 'Kim Kunde', street: 'Teststraße 1', zip: '12345', city: 'Berlin' },
    totalCents: 7199,
    coupon: 'SPAR10',
  },
  {
    orderNumber: 'B-1002',
    shipping: 'express',
    address: { name: 'Kim Kunde', street: 'Teststraße 1', zip: '12345', city: 'Berlin' },
    totalCents: 3989,
  },
];
