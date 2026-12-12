import { useCallback, useEffect, useMemo, useState } from 'react';
import { apiRequest } from './api';
import { ShopContext } from './shopContext';

const TOKEN_KEY = 'token';
const CART_KEY = 'sece-store-cart';

function readUser(token) {
  try {
    const encoded = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const claims = JSON.parse(window.atob(encoded));
    if (!claims.sub || !claims.role || (claims.exp && claims.exp * 1000 <= Date.now())) return null;
    return { id: claims.sub, email: claims.useremail, role: claims.role };
  } catch {
    return null;
  }
}

function getStoredCart() {
  try {
    const cart = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    return Array.isArray(cart)
      ? cart.filter((item) => item && typeof item._id === 'string' && Number.isFinite(Number(item.price)) && Number.isInteger(item.quantity) && item.quantity > 0)
      : [];
  } catch {
    return [];
  }
}

export function ShopProvider({ children }) {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    const storedUser = token ? readUser(token) : null;
    if (token && !storedUser) localStorage.removeItem(TOKEN_KEY);
    return storedUser;
  });
  const [cart, setCart] = useState(getStoredCart);
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  const notify = useCallback((message, type = 'success') => {
    setNotice({ message, type, id: Date.now() });
  }, []);

  const login = useCallback(async (credentials) => {
    const result = await apiRequest('/api/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    const signedInUser = result.token && readUser(result.token);
    if (!signedInUser) throw new Error('The server returned an invalid login token.');
    localStorage.setItem(TOKEN_KEY, result.token);
    setUser(signedInUser);
    return signedInUser;
  }, []);

  const register = useCallback((details) => apiRequest('/api/register', {
    method: 'POST',
    body: JSON.stringify(details),
  }), []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
    notify('You have been signed out.');
  }, [notify]);

  const addToCart = useCallback((product) => {
    setCart((current) => {
      const existing = current.find((item) => item._id === product._id);
      return existing
        ? current.map((item) => item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { ...product, quantity: 1 }];
    });
  }, []);

  const updateCartQuantity = useCallback((productId, quantity) => {
    setCart((current) => quantity < 1
      ? current.filter((item) => item._id !== productId)
      : current.map((item) => item._id === productId ? { ...item, quantity } : item));
  }, []);

  const removeFromCart = useCallback((productId) => {
    setCart((current) => current.filter((item) => item._id !== productId));
  }, []);

  const dismissNotice = useCallback(() => setNotice(null), []);

  const value = useMemo(() => ({
    user,
    token: localStorage.getItem(TOKEN_KEY),
    login,
    register,
    logout,
    cart,
    cartCount: cart.reduce((total, item) => total + item.quantity, 0),
    addToCart,
    updateCartQuantity,
    removeFromCart,
    notice,
    notify,
    dismissNotice,
  }), [user, cart, notice, login, register, logout, addToCart, updateCartQuantity, removeFromCart, notify, dismissNotice]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}
