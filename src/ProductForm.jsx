import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { apiRequest } from './api';
import { useShop } from './useShop';

function ProductForm() {
  const { id } = useParams();
  const editing = Boolean(id);
  const { token, user, notify } = useShop();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', price: '', image: '' });
  const [loading, setLoading] = useState(editing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [forbidden, setForbidden] = useState(false);

  useEffect(() => {
    if (!editing) return undefined;
    let active = true;
    apiRequest(`/product?pid=${encodeURIComponent(id)}`, { token })
      .then((product) => {
        if (!active) return;
        if (user.role !== 'admin' && String(product.sellerId) !== user.id) {
          setForbidden(true);
          return;
        }
        setForm({ title: product.title || '', price: String(product.price ?? ''), image: product.image || '' });
      })
      .catch((requestError) => { if (active) setError(requestError.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [editing, id, token, user.id, user.role]);

  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const submit = async (event) => {
    event.preventDefault();
    setError('');
    const price = Number(form.price);
    if (!Number.isFinite(price) || price < 0) {
      setError('Enter a valid product price of zero or more.');
      return;
    }
    setSaving(true);
    try {
      const body = JSON.stringify({ title: form.title.trim(), price, image: form.image.trim() });
      const result = await apiRequest(editing ? `/product/${encodeURIComponent(id)}` : '/products', {
        method: editing ? 'PATCH' : 'POST',
        token,
        body,
      });
      notify(result.msg || (editing ? 'Product updated.' : 'Product added.'));
      navigate('/seller/dashboard');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <main className="page-shell state-message">Loading product…</main>;
  if (forbidden) return <main className="page-shell"><div className="notice notice-error" role="alert">You can only manage products you own.</div><Link className="text-link" to="/seller/dashboard">Back to dashboard</Link></main>;

  return (
    <main className="page-shell form-page">
      <Link className="back-link" to="/seller/dashboard">← Back to dashboard</Link>
      <section className="editor-card">
        <p className="eyebrow">SELLER STUDIO</p><h1>{editing ? 'Edit product' : 'Add a product'}</h1>
        <p className="auth-intro">Product listings are visible to signed-in shoppers.</p>
        {error && <div className="notice notice-error" role="alert">{error}</div>}
        <form className="form-stack" onSubmit={submit}>
          <label>Product name<input name="title" value={form.title} onChange={update} required maxLength="200" /></label>
          <label>Price (INR)<input name="price" type="number" value={form.price} onChange={update} required min="0" step="0.01" /></label>
          <label>Product image URL<input name="image" type="url" value={form.image} onChange={update} required maxLength="2048" placeholder="https://example.com/image.jpg" /><small>Use a publicly accessible image URL.</small></label>
          {form.image && <div className="image-preview"><img src={form.image} alt="Product preview" /></div>}
          <button className="button button-primary button-wide" disabled={saving}>{saving ? 'Saving…' : editing ? 'Save changes' : 'Publish product'} <span aria-hidden="true">→</span></button>
        </form>
      </section>
    </main>
  );
}

export default ProductForm;
