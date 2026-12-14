import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, ApiError, formatPrice, type Cart, type Order } from '../api';
import { useAuth } from '../auth';

const FREE_SHIPPING_FROM_CENTS = 5000;
const SHIPPING_COSTS = { standard: 490, express: 990 } as const;

export function CheckoutPage() {
  const navigate = useNavigate();
  const { user, refreshCart } = useAuth();
  const [cart, setCart] = useState<Cart | null>(null);
  const [name, setName] = useState(user?.name ?? '');
  const [street, setStreet] = useState('');
  const [zip, setZip] = useState('');
  const [city, setCity] = useState('');
  const [shipping, setShipping] = useState<'standard' | 'express'>('standard');
  const [payment, setPayment] = useState<'invoice' | 'card'>('invoice');
  const [cardNumber, setCardNumber] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api<Cart>('/cart')
      .then(setCart)
      .catch(() => setError('Der Warenkorb konnte nicht geladen werden.'));
  }, []);

  if (!cart) return error ? <p role="alert">{error}</p> : <p role="status">Lädt …</p>;
  if (cart.items.length === 0) return <p>Ihr Warenkorb ist leer.</p>;

  const shippingCost =
    shipping === 'standard' && cart.totalCents >= FREE_SHIPPING_FROM_CENTS ? 0 : SHIPPING_COSTS[shipping];

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const data = await api<{ order: Order }>('/orders', {
        method: 'POST',
        body: {
          address: { name, street, zip, city },
          shipping,
          payment,
          cardNumber: payment === 'card' ? cardNumber : undefined,
        },
      });
      await refreshCart();
      void navigate(`/bestellung/${data.order.orderNumber}`);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Unbekannter Fehler.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <h1>Kasse</h1>
      <form onSubmit={onSubmit} className="form checkout" noValidate>
        <fieldset>
          <legend>Lieferadresse</legend>
          <label>
            Name
            <input value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" />
          </label>
          <label>
            Straße und Hausnummer
            <input value={street} onChange={(event) => setStreet(event.target.value)} autoComplete="street-address" />
          </label>
          <label>
            PLZ
            <input
              value={zip}
              onChange={(event) => setZip(event.target.value)}
              inputMode="numeric"
              autoComplete="postal-code"
            />
          </label>
          <label>
            Ort
            <input value={city} onChange={(event) => setCity(event.target.value)} autoComplete="address-level2" />
          </label>
        </fieldset>

        <fieldset>
          <legend>Versandart</legend>
          <label className="inline">
            <input
              type="radio"
              name="shipping"
              checked={shipping === 'standard'}
              onChange={() => setShipping('standard')}
            />
            Standard (2 bis 4 Werktage, 4,90 €, ab 50 € kostenlos)
          </label>
          <label className="inline">
            <input
              type="radio"
              name="shipping"
              checked={shipping === 'express'}
              onChange={() => setShipping('express')}
            />
            Express (1 Werktag, 9,90 €)
          </label>
        </fieldset>

        <fieldset>
          <legend>Zahlungsart</legend>
          <label className="inline">
            <input type="radio" name="payment" checked={payment === 'invoice'} onChange={() => setPayment('invoice')} />
            Rechnung
          </label>
          <label className="inline">
            <input type="radio" name="payment" checked={payment === 'card'} onChange={() => setPayment('card')} />
            Kreditkarte
          </label>
          {payment === 'card' && (
            <label>
              Kartennummer
              <input
                value={cardNumber}
                onChange={(event) => setCardNumber(event.target.value)}
                inputMode="numeric"
                autoComplete="cc-number"
              />
            </label>
          )}
        </fieldset>

        <section aria-label="Bestellübersicht" className="summary">
          <h2>Bestellübersicht</h2>
          <ul>
            {cart.items.map((item) => (
              <li key={item.id}>
                {item.quantity} × {item.name}: {formatPrice(item.lineTotalCents)}
              </li>
            ))}
          </ul>
          <dl className="totals">
            <dt>Warenwert</dt>
            <dd>{formatPrice(cart.totalCents)}</dd>
            <dt>Versand</dt>
            <dd data-testid="shipping-cost">{shippingCost === 0 ? 'kostenlos' : formatPrice(shippingCost)}</dd>
            <dt>Gesamtbetrag</dt>
            <dd data-testid="grand-total">{formatPrice(cart.totalCents + shippingCost)}</dd>
          </dl>
        </section>

        {error && (
          <p role="alert" className="error">
            {error}
          </p>
        )}
        <button type="submit" className="primary" disabled={submitting}>
          Jetzt kaufen
        </button>
      </form>
    </>
  );
}
