import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api, formatPrice, type Order } from '../api';

export function OrderConfirmationPage() {
  const { orderNumber } = useParams();
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api<{ order: Order }>(`/orders/${orderNumber}`)
      .then((data) => setOrder(data.order))
      .catch(() => setError('Bestellung nicht gefunden.'));
  }, [orderNumber]);

  if (error) return <p role="alert">{error}</p>;
  if (!order) return <p role="status">Lädt …</p>;

  return (
    <section>
      <h1>Vielen Dank für Ihre Bestellung!</h1>
      <p>
        Ihre Bestellnummer lautet <strong data-testid="order-number">{order.orderNumber}</strong>.
      </p>
      <p>Gesamtbetrag: {formatPrice(order.totalCents)}</p>
      <p>
        Lieferung an {order.address.name}, {order.address.street}, {order.address.zip} {order.address.city}
      </p>
      <Link to="/bestellungen">Zu meinen Bestellungen</Link>
    </section>
  );
}
