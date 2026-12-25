// Ü2.2: Diese Datei prüft, dass dein Typ Order streng genug ist. Nicht ändern.
// Jede Zeile mit @ts-expect-error muss einen Typfehler auslösen. Ist dein Typ zu locker,
// meldet TypeScript hier "Unused '@ts-expect-error' directive".
import type { Order } from './order';

const address = { name: 'Kim Kunde', street: 'Teststraße 1', zip: '12345', city: 'Berlin' };

export const valid: Order = { orderNumber: 'B-1', shipping: 'express', address, totalCents: 990 };

// @ts-expect-error Versandart gibt es nicht
export const unknownShipping: Order = { orderNumber: 'B-2', shipping: 'abholung', address, totalCents: 990 };

// @ts-expect-error Betrag muss eine Zahl in Cent sein
export const priceAsText: Order = { orderNumber: 'B-3', shipping: 'standard', address, totalCents: '9,90' };

const noCity = { name: 'Kim Kunde', street: 'Teststraße 1', zip: '12345' };

// @ts-expect-error Adresse ohne Ort
export const missingCity: Order = { orderNumber: 'B-4', shipping: 'standard', address: noCity, totalCents: 990 };

// @ts-expect-error Bestellnummer fehlt
export const missingNumber: Order = { shipping: 'standard', address, totalCents: 990 };
