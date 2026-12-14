import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api, formatPrice, type Product } from '../api';

export function ProductListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[] | null>(null);
  const [categories, setCategories] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const q = searchParams.get('q') ?? '';
  const category = searchParams.get('category') ?? '';
  const maxPrice = searchParams.get('maxPrice') ?? '';
  const sort = searchParams.get('sort') ?? 'name';

  useEffect(() => {
    api<{ categories: string[] }>('/products/categories')
      .then((data) => setCategories(data.categories))
      .catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    setProducts(null);
    setError(null);
    api<{ products: Product[] }>(`/products?${searchParams.toString()}`)
      .then((data) => setProducts(data.products))
      .catch(() => setError('Die Produkte konnten nicht geladen werden.'));
  }, [searchParams]);

  const updateFilter = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
  };

  return (
    <>
      <h1>{q ? `Suchergebnisse für „${q}“` : 'Alle Produkte'}</h1>
      <section aria-label="Filter" className="filters">
        <label>
          Kategorie
          <select value={category} onChange={(event) => updateFilter('category', event.target.value)}>
            <option value="">Alle Kategorien</option>
            {categories.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Höchstpreis (€)
          <input
            type="number"
            min="1"
            value={maxPrice}
            onChange={(event) => updateFilter('maxPrice', event.target.value)}
          />
        </label>
        <label>
          Sortierung
          <select value={sort} onChange={(event) => updateFilter('sort', event.target.value)}>
            <option value="name">Name</option>
            <option value="price-asc">Preis aufsteigend</option>
            <option value="price-desc">Preis absteigend</option>
          </select>
        </label>
      </section>

      {error && <p role="alert">{error}</p>}
      {!products && !error && <p role="status">Produkte werden geladen …</p>}
      {products && (
        <>
          <p role="status">{products.length === 1 ? '1 Produkt gefunden' : `${products.length} Produkte gefunden`}</p>
          {products.length === 0 ? (
            <p>Keine Produkte gefunden. Versuchen Sie einen anderen Suchbegriff.</p>
          ) : (
            <ul className="product-grid" aria-label="Produkte">
              {products.map((product) => (
                <li key={product.id} className="card">
                  <span className="icon" aria-hidden="true">
                    {product.icon}
                  </span>
                  <h2>
                    <Link to={`/produkt/${product.id}`}>{product.name}</Link>
                  </h2>
                  <p className="category">{product.category}</p>
                  <p className="price">{formatPrice(product.priceCents)}</p>
                  {product.stock === 0 && <p className="out-of-stock">Ausverkauft</p>}
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </>
  );
}
