import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, formatPrice, type Order } from '../api';

export function OrdersPage() {
  const [orders, setOrders] = useState<Order[] | null>(null);

  useEffect(() => {
    api<{ orders: Order[] }>('/orders')
      .then((data) => setOrders(data.orders))
      .catch(() => setOrders([]));
  }, []);

  if (!orders) return <p role="status">Lädt …</p>;

  return (
    <>
      <h1>Meine Bestellungen</h1>
      {orders.length === 0 ? (
        <p>Sie haben noch keine Bestellungen.</p>
      ) : (
        <table className="cart-table">
          <thead>
            <tr>
              <th scope="col">Bestellnummer</th>
              <th scope="col">Datum</th>
              <th scope="col">Artikel</th>
              <th scope="col">Betrag</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.orderNumber}>
                <td>
                  <Link to={`/bestellung/${order.orderNumber}`}>{order.orderNumber}</Link>
                </td>
                <td>{new Date(order.createdAt).toLocaleDateString('de-DE')}</td>
                <td>{order.items.reduce((sum, item) => sum + item.quantity, 0)}</td>
                <td>{formatPrice(order.totalCents)}</td>
                <td>{order.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
