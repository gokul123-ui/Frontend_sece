import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useShop } from './useShop';

function Header() {
  const { user, cartCount, logout } = useShop();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" onClick={closeMenu} aria-label="Goodfolk home"><span className="brand-mark">g</span><span>goodfolk<small>THE EVERYDAY MARKET</small></span></Link>
        <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}><span /><span /><span /></button>
        <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          <NavLink to="/products" onClick={closeMenu}>Shop</NavLink>
          <NavLink to="/about" onClick={closeMenu}>Our story</NavLink>
          <NavLink to="/pricing" onClick={closeMenu}>For sellers</NavLink>
        </nav>
        <div className="header-actions">
          <Link className="cart-link" to="/cart" aria-label={`Shopping cart, ${cartCount} items`}><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 8h16l-1.3 12H5.3L4 8Z" /><path d="M8 9V6a4 4 0 0 1 8 0v3" /></svg><span>Cart</span><span className="cart-count">{cartCount}</span></Link>
          {user ? (
            <div className="account-actions"><Link className="account-link" to="/profile">{user.email?.split('@')[0] || 'Account'}</Link>{['seller', 'admin'].includes(user.role) && <Link className="seller-link" to="/seller/dashboard">Studio</Link>}<button className="header-signout" onClick={logout}>Sign out</button></div>
          ) : <><Link className="header-login" to="/login">Sign in</Link><Link className="button button-dark header-join" to="/register">Join us <span aria-hidden="true">→</span></Link></>}
        </div>
      </div>
    </header>
  )
}

export default Header