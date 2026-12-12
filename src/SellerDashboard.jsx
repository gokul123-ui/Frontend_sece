import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from './api';
import { useShop } from './useShop';

async function fetchListings(token, user) {
  const data = await apiRequest('/products?maxlimit=100', { token });
  if (!Array.isArray(data)) throw new Error('The product service returned an unexpected response.');
  return user.role === 'admin'
    ? data
    : data.filter((product) => String(product.sellerId) === user.id);
}

function SellerDashboard() {
  const { token, user, notify } = useShop();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    fetchListings(token, user)
      .then((listings) => {
        if (!active) return;
        setError('');
        setProducts(listings);
      })
      .catch((requestError) => { if (active) setError(requestError.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [token, user]);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    try {
      const listings = await fetchListings(token, user);
      setError('');
      setProducts(listings);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, [token, user]);

  const deleteProduct = async (product) => {
    if (!window.confirm(`Delete "${product.title}"? This cannot be undone.`)) return;
    try {
      const result = await apiRequest(`/product/${encodeURIComponent(product._id)}`, { method: 'DELETE', token });
      setProducts((current) => current.filter((item) => item._id !== product._id));
      notify(result.msg || 'Product deleted.');
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  return (
    <main className="page-shell dashboard-page">
      <div className="page-heading"><div><p className="eyebrow">{user.role === 'admin' ? 'ADMIN CONSOLE' : 'SELLER STUDIO'}</p><h1>Your products</h1><p>Keep your marketplace listings up to date.</p></div><Link className="button button-primary" to="/seller/products/new">+ Add a product</Link></div>
      <div className="dashboard-stat"><strong>{products.length}</strong><span>{products.length === 1 ? 'listed product' : 'listed products'}</span></div>
      {error && <div className="notice notice-error" role="alert">{error}<button onClick={loadProducts}>Try again</button></div>}
      {loading && <p className="state-message">Loading your listings…</p>}
      {!loading && !error && products.length === 0 && <div className="empty-state"><div className="empty-icon">✳</div><h2>No products yet</h2><p>Add your first product and it will appear in the marketplace.</p><Link className="button button-primary" to="/seller/products/new">Add your first product</Link></div>}
      {!loading && products.length > 0 && (
        <div className="dashboard-table-wrap">
          <table className="dashboard-table">
            <thead><tr><th>Product</th><th>Price</th>{user.role === 'admin' && <th>Seller ID</th>}<th>Actions</th></tr></thead>
            <tbody>{products.map((product) => (
              <tr key={product._id}>
                <td><div className="table-product">{product.image && <img src={product.image} alt="" />}<strong>{product.title}</strong></div></td>
                <td>₹{Number(product.price).toLocaleString('en-IN')}</td>
                {user.role === 'admin' && <td className="muted-cell">{product.sellerId}</td>}
                <td><div className="table-actions"><Link to={`/seller/products/${product._id}/edit`}>Edit</Link><button className="remove-link" onClick={() => deleteProduct(product)}>Delete</button></div></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
    </main>
  );
}

export default SellerDashboard;
