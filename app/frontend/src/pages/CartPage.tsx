import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { api, ApiError, formatPrice, type Cart } from '../api';
import { useAuth } from '../auth';

export function CartPage() {
  const { refreshCart } = useAuth();
  const [cart, setCart] = useState<Cart | null>(null);
  const [coupon, setCoupon] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api<Cart>('/cart')
      .then(setCart)
      .catch(() => setError('Der Warenkorb konnte nicht geladen werden.'));
  }, []);

  const run = async (action: () => Promise<Cart>) => {
    setError(null);
    try {
      setCart(await action());
      await refreshCart();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Unbekannter Fehler.');
    }
  };

  const changeQuantity = (itemId: number, quantity: number) =>
    run(() => api<Cart>(`/cart/items/${itemId}`, { method: 'PATCH', body: { quantity } }));

  const removeItem = (itemId: number) => run(() => api<Cart>(`/cart/items/${itemId}`, { method: 'DELETE' }));

  const applyCoupon = (event: FormEvent) => {
    event.preventDefault();
    void run(() => api<Cart>('/cart/coupon', { method: 'POST', body: { code: coupon } }));
  };

  if (!cart) return error ? <p role="alert">{error}</p> : <p role="status">Lädt …</p>;

  if (cart.items.length === 0) {
    return (
      <>
        <h1>Warenkorb</h1>
        <p>Ihr Warenkorb ist leer.</p>
        <Link to="/">Weiter einkaufen</Link>
      </>
    );
  }

  return (
    <>
      <h1>Warenkorb</h1>
      <table className="cart-table">
        <thead>
          <tr>
            <th scope="col">Artikel</th>
            <th scope="col">Einzelpreis</th>
            <th scope="col">Menge</th>
            <th scope="col">Summe</th>
            <th scope="col">
              <span className="visually-hidden">Aktionen</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {cart.items.map((item) => (
            <tr key={item.id}>
              <td>
                <span aria-hidden="true">{item.icon}</span> {item.name}
              </td>
              <td>{formatPrice(item.priceCents)}</td>
              <td>
                <input
                  type="number"
                  min="1"
                  max="99"
                  aria-label={`Menge für ${item.name}`}
                  value={item.quantity}
                  onChange={(event) => {
                    const quantity = Number(event.target.value);
                    if (quantity >= 1) void changeQuantity(item.id, quantity);
                  }}
                />
              </td>
              <td>{formatPrice(item.lineTotalCents)}</td>
              <td>
                <button
                  type="button"
                  className="link-button"
                  aria-label={`${item.name} entfernen`}
                  onClick={() => void removeItem(item.id)}
                >
                  Entfernen
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <form onSubmit={applyCoupon} className="coupon">
        <label>
          Gutscheincode
          <input value={coupon} onChange={(event) => setCoupon(event.target.value)} />
        </label>
        <button type="submit">Einlösen</button>
      </form>
      {error && (
        <p role="alert" className="error">
          {error}
        </p>
      )}

      <dl className="totals" aria-label="Summen">
        <dt>Zwischensumme</dt>
        <dd data-testid="subtotal">{formatPrice(cart.subtotalCents)}</dd>
        {cart.discountCents > 0 && (
          <>
            <dt>Rabatt ({cart.coupon})</dt>
            <dd data-testid="discount">−{formatPrice(cart.discountCents)}</dd>
          </>
        )}
        <dt>Gesamtsumme</dt>
        <dd data-testid="total">{formatPrice(cart.totalCents)}</dd>
        <dt>enthaltene MwSt. (19 %)</dt>
        <dd>{formatPrice(cart.vatCents)}</dd>
      </dl>
      <p className="hint">Versandkosten werden an der Kasse berechnet. Standardversand ab 50 € kostenlos.</p>
      <Link to="/kasse" className="button primary">
        Zur Kasse
      </Link>
    </>
  );
}
