import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api, ApiError, formatPrice, type Product } from '../api';
import { useAuth } from '../auth';

export function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, refreshCart } = useAuth();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api<{ product: Product }>(`/products/${id}`)
      .then((data) => setProduct(data.product))
      .catch(() => setError('Produkt nicht gefunden.'));
  }, [id]);

  const addToCart = async () => {
    if (!user) {
      void navigate(`/anmelden?weiter=${encodeURIComponent(`/produkt/${id}`)}`);
      return;
    }
    setMessage(null);
    setError(null);
    try {
      await api('/cart/items', { method: 'POST', body: { productId: Number(id), quantity } });
      await refreshCart();
      setMessage(`${product?.name} wurde in den Warenkorb gelegt.`);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Unbekannter Fehler.');
    }
  };

  if (error && !product) return <p role="alert">{error}</p>;
  if (!product) return <p role="status">Lädt …</p>;

  return (
    <article className="detail">
      <span className="icon icon-large" aria-hidden="true">
        {product.icon}
      </span>
      <div>
        <h1>{product.name}</h1>
        <p className="category">{product.category}</p>
        <p>{product.description}</p>
        <p className="price">{formatPrice(product.priceCents)}</p>
        <p>inkl. MwSt., zzgl. Versand</p>
        {product.stock > 0 ? (
          <>
            <p>{product.stock} Stück auf Lager</p>
            <label>
              Menge
              <input
                type="number"
                min="1"
                max={product.stock}
                value={quantity}
                onChange={(event) => setQuantity(Number(event.target.value))}
              />
            </label>
            <button type="button" className="primary" onClick={addToCart}>
              In den Warenkorb
            </button>
          </>
        ) : (
          <p className="out-of-stock">Ausverkauft</p>
        )}
        {message && (
          <p role="status" className="success">
            {message} <Link to="/warenkorb">Zum Warenkorb</Link>
          </p>
        )}
        {error && <p role="alert">{error}</p>}
      </div>
    </article>
  );
}
