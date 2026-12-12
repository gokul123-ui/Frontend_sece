import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { apiRequest } from './api';
import { useShop } from './useShop';

function ProductDetails() {
  const { id } = useParams();
  const { token, addToCart, notify } = useShop();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    apiRequest(`/product?pid=${encodeURIComponent(id)}`, { token })
      .then((data) => { if (active) setProduct(data); })
      .catch((requestError) => { if (active) setError(requestError.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id, token]);

  if (loading) return <main className="page-shell state-message">Loading product…</main>;
  if (error) return <main className="page-shell"><div className="notice notice-error" role="alert">{error}</div><Link className="text-link" to="/products">Back to products</Link></main>;
  if (!product) return null;

  const add = () => {
    addToCart(product);
    notify(`${product.title} added to your cart.`);
  };

  return (
    <main className="page-shell">
      <p className="breadcrumbs"><Link to="/products">Products</Link><span>/</span>{product.title}</p>
      <section className="product-detail">
        <div className="detail-image">{product.image ? <img src={product.image} alt={product.title} /> : <span className="image-placeholder">Product image</span>}</div>
        <div className="detail-copy">
          <p className="eyebrow">A GOOD FIND</p>
          <h1>{product.title}</h1>
          <p className="detail-price">₹{Number(product.price).toLocaleString('en-IN')}</p>
          <p className="detail-description">A thoughtful pick from one of our independent marketplace sellers.</p>
          <button className="button button-primary" onClick={add}>Add to cart <span aria-hidden="true">→</span></button>
          <p className="detail-note">Your cart is saved on this device. Checkout is not available yet.</p>
        </div>
      </section>
    </main>
  );
}

export default ProductDetails;
