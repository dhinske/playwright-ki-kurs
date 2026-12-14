import { useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../auth';

export function Header() {
  const { user, cartCount, logout } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');

  const onSearch = (event: FormEvent) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    void navigate(`/?${params.toString()}`);
  };

  const onLogout = async () => {
    await logout();
    void navigate('/');
  };

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo">
          TestShop
        </Link>
        <form role="search" onSubmit={onSearch} className="search">
          <input
            type="search"
            aria-label="Produkte suchen"
            placeholder="Produkte suchen"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <button type="submit">Suchen</button>
        </form>
        <nav aria-label="Hauptnavigation" className="nav">
          <Link to="/warenkorb">
            Warenkorb{' '}
            <span className="badge" data-testid="cart-count">
              {cartCount}
            </span>
          </Link>
          {user ? (
            <>
              <Link to="/bestellungen">Meine Bestellungen</Link>
              <span className="greeting">Hallo, {user.name}</span>
              <button type="button" className="link-button" onClick={onLogout}>
                Abmelden
              </button>
            </>
          ) : (
            <Link to="/anmelden">Anmelden</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
