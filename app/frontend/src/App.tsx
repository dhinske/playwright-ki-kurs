import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import type { ReactNode } from 'react';
import { Header } from './components/Header';
import { useAuth } from './auth';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { LoginPage } from './pages/LoginPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { OrdersPage } from './pages/OrdersPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProductListPage } from './pages/ProductListPage';
import { RegisterPage } from './pages/RegisterPage';

function RequireLogin({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) return <p>Lädt …</p>;
  if (!user) return <Navigate to={`/anmelden?weiter=${encodeURIComponent(location.pathname)}`} replace />;
  return children;
}

export function App() {
  return (
    <>
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<ProductListPage />} />
          <Route path="/produkt/:id" element={<ProductDetailPage />} />
          <Route path="/anmelden" element={<LoginPage />} />
          <Route path="/registrieren" element={<RegisterPage />} />
          <Route
            path="/warenkorb"
            element={
              <RequireLogin>
                <CartPage />
              </RequireLogin>
            }
          />
          <Route
            path="/kasse"
            element={
              <RequireLogin>
                <CheckoutPage />
              </RequireLogin>
            }
          />
          <Route
            path="/bestellung/:orderNumber"
            element={
              <RequireLogin>
                <OrderConfirmationPage />
              </RequireLogin>
            }
          />
          <Route
            path="/bestellungen"
            element={
              <RequireLogin>
                <OrdersPage />
              </RequireLogin>
            }
          />
          <Route path="*" element={<h1>Seite nicht gefunden</h1>} />
        </Routes>
      </main>
      <footer className="footer">
        TestShop · Demo-Anwendung zum Kurs „KI-Testagenten mit Playwright, TypeScript und Claude Code“
      </footer>
    </>
  );
}
