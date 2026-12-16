// Ü2.2 Typen für Bestellungen: Musterlösung

export type ShippingMethod = 'standard' | 'express';

export interface Address {
  name: string;
  street: string;
  zip: string;
  city: string;
}

export interface Order {
  orderNumber: string;
  shipping: ShippingMethod;
  address: Address;
  totalCents: number;
  coupon?: string;
}
