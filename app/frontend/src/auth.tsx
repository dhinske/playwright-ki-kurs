import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { api, type Cart, type User } from './api';

interface AuthState {
  user: User | null;
  loading: boolean;
  cartCount: number;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshCart: () => Promise<void>;
}

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [cartCount, setCartCount] = useState(0);

  const refreshCart = useCallback(async () => {
    try {
      const cart = await api<Cart>('/cart');
      setCartCount(cart.itemCount);
    } catch {
      setCartCount(0);
    }
  }, []);

  useEffect(() => {
    api<{ user: User }>('/auth/me')
      .then(async (data) => {
        setUser(data.user);
        await refreshCart();
      })
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, [refreshCart]);

  const login = async (email: string, password: string) => {
    const data = await api<{ user: User }>('/auth/login', { method: 'POST', body: { email, password } });
    setUser(data.user);
    await refreshCart();
  };

  const register = async (name: string, email: string, password: string) => {
    const data = await api<{ user: User }>('/auth/register', { method: 'POST', body: { name, email, password } });
    setUser(data.user);
    setCartCount(0);
  };

  const logout = async () => {
    await api('/auth/logout', { method: 'POST' });
    setUser(null);
    setCartCount(0);
  };

  return (
    <AuthContext.Provider value={{ user, loading, cartCount, login, register, logout, refreshCart }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthState {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth muss innerhalb von AuthProvider verwendet werden');
  return context;
}
