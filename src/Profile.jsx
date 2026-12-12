import { Link } from 'react-router-dom';
import { useShop } from './useShop';

function Profile() {
  const { user, logout } = useShop();
  return (
    <main className="page-shell profile-page">
      <p className="eyebrow">YOUR ACCOUNT</p>
      <h1>Profile</h1>
      <section className="profile-card">
        <div className="profile-avatar">{user.email?.charAt(0).toUpperCase() || 'S'}</div>
        <div><h2>{user.email}</h2><span className="role-pill">{user.role}</span></div>
        <div className="profile-divider" />
        <div className="profile-facts"><span>Signed in as</span><strong>{user.email}</strong><span>Account type</span><strong>{user.role}</strong><span>Account ID</span><code>{user.id}</code></div>
        <p className="profile-note">Profile details shown here come from your sign-in token. The current backend does not provide an endpoint to edit account information.</p>
        {['seller', 'admin'].includes(user.role) && <Link className="button button-secondary" to="/seller/dashboard">Open seller dashboard</Link>}
        <button className="button button-quiet" onClick={logout}>Sign out</button>
      </section>
    </main>
  );
}

export default Profile;
