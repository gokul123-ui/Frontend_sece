import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from './useShop';

export default function Signup() {
  const { register, notify } = useShop();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', email: '', password: '', role: 'buyer' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      const result = await register({ ...form, username: form.username.trim(), email: form.email.trim() });
      notify(result.msg || 'Your account has been created. Please sign in.');
      navigate('/login');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <p className="eyebrow">JOIN THE MARKETPLACE</p>
        <h1>Create your account</h1>
        <p className="auth-intro">Shop thoughtful finds or share your products with the community.</p>
        {error && <div className="notice notice-error" role="alert">{error}</div>}
        <form className="form-stack" onSubmit={submit}>
          <label>Username<input name="username" value={form.username} onChange={update} required minLength="3" maxLength="30" pattern="[A-Za-z0-9_]+" autoComplete="username" /></label>
          <label>Email address<input name="email" type="email" value={form.email} onChange={update} required autoComplete="email" /></label>
          <label>Password<input name="password" type="password" value={form.password} onChange={update} required minLength="8" maxLength="72" pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]).{8,72}" autoComplete="new-password" /><small>8–72 characters, including an uppercase letter, a lowercase letter, and a number.</small></label>
          <label>Account type<select name="role" value={form.role} onChange={update}><option value="buyer">Buyer</option><option value="seller">Seller</option></select><small>Seller accounts can manage their own product listings.</small></label>
          <button className="button button-primary button-wide" disabled={loading}>{loading ? 'Creating account…' : 'Create account'} <span aria-hidden="true">→</span></button>
        </form>
        <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
      </section>
    </main>
  );
}