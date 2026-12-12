import './App.css'
import { useEffect } from 'react';
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Products from './Products';
import Home from './Home';
import Prcing from './Prcing';
import Signup from './Signup';
import Support from './Support';
import About from './About';
import Header from './Header';
import Footer from './Footer';
import { ShopProvider } from './ShopProvider';
import { useShop } from './useShop';
import ProductDetails from './ProductDetails';
import Cart from './Cart';
import Profile from './Profile';
import SellerDashboard from './SellerDashboard';
import ProductForm from './ProductForm';

function ProtectedRoute({ children, roles }) {
  const { user } = useShop();
  const location = useLocation();
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
}

function ToastMessage() {
  const { notice, dismissNotice } = useShop();
  useEffect(() => {
    if (!notice) return undefined;
    const timer = window.setTimeout(dismissNotice, 4500);
    return () => window.clearTimeout(timer);
  }, [notice, dismissNotice]);
  if (!notice) return null;
  return <div className={`toast-message ${notice.type === 'error' ? 'toast-error' : ''}`} role={notice.type === 'error' ? 'alert' : 'status'}>{notice.message}<button aria-label="Dismiss message" onClick={dismissNotice}>×</button></div>;
}

function NotFound() {
  return <main className="page-shell empty-state"><h1>Page not found</h1><p>That page may have moved.</p><Link className="button button-primary" to="/">Back to home</Link></main>;
}

function App() {
  return (
    <ShopProvider>
      <div className="app-shell">
        <Header />
        <ToastMessage />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Signup />} />
          <Route path="/login" element={<Support />} />
          <Route path="/support" element={<Support />} />
          <Route path="/about" element={<About />} />
          <Route path="/pricing" element={<Prcing />} />
          <Route path="/products" element={<ProtectedRoute><Products /></ProtectedRoute>} />
          <Route path="/products/:id" element={<ProtectedRoute><ProductDetails /></ProtectedRoute>} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/seller/dashboard" element={<ProtectedRoute roles={['seller', 'admin']}><SellerDashboard /></ProtectedRoute>} />
          <Route path="/seller/products/new" element={<ProtectedRoute roles={['seller', 'admin']}><ProductForm /></ProtectedRoute>} />
          <Route path="/seller/products/:id/edit" element={<ProtectedRoute roles={['seller', 'admin']}><ProductForm /></ProtectedRoute>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </div>
    </ShopProvider>
  )
}

export default App
