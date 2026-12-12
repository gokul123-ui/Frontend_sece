
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../Card';
import { apiRequest } from './api';
import { useShop } from './useShop';

function Home() {
  const { user, token, addToCart, notify } = useShop();
  const [products, setProducts] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) return undefined;
    let active = true;
    apiRequest('/products?maxlimit=4', { token })
      .then((data) => {
        if (active && Array.isArray(data)) setProducts(data);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      });
    return () => { active = false; };
  }, [token, user]);

  const handleAdd = (product) => {
    addToCart(product);
    notify(`${product.title} added to your cart.`);
  };

  return (
    <main>
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">GOOD THINGS, FOUND HERE</p>
          <h1>Everyday essentials.<br /><span>Extraordinary finds.</span></h1>
          <p className="hero-description">Discover well-made products from independent sellers, all in one thoughtful marketplace.</p>
          <div className="hero-actions">
            <Link className="button button-primary" to={user ? '/products' : '/register'}>{user ? 'Explore products' : 'Create your account'} <span aria-hidden="true">→</span></Link>
            {!user && <Link className="text-link" to="/login">Already a member? Sign in</Link>}
          </div>
          <div className="hero-proof"><span className="proof-dot" /> A better way to shop small</div>
        </div>
        <div className="hero-art" aria-label="Featured products">
          <div className="art-glow" />
          <div className="art-card art-card-back"><span>CURATED FINDS</span><strong>Good things<br />live here.</strong><i>✳</i></div>
          <div className="art-card art-card-front"><span className="art-orbit">✳</span><div className="art-bag"><div className="bag-handle" /><div className="bag-body">S</div></div><small>MADE FOR YOUR EVERYDAY</small></div>
          <span className="floating-label label-one">✦ &nbsp;Find your new favorite</span>
          <span className="floating-label label-two">A little more joy, daily.</span>
        </div>
      </section>
      <section className="value-strip">
        <div><span>01</span><strong>Thoughtful products</strong><small>Picked with care</small></div>
        <div><span>02</span><strong>Independent sellers</strong><small>Good people, great finds</small></div>
        <div><span>03</span><strong>Easy everyday shopping</strong><small>Simple from start to finish</small></div>
      </section>
      <section className="home-products page-shell">
        <div className="section-heading"><div><p className="eyebrow">A FEW GOOD THINGS</p><h2>Find something lovely</h2></div><Link className="text-link" to="/products">View all products <span aria-hidden="true">→</span></Link></div>
        {!user && <p className="state-message">Sign in to browse the live catalog from our sellers.</p>}
        {error && <p className="inline-error" role="alert">{error}</p>}
        {user && !error && products.length === 0 && <p className="state-message">The catalog is empty right now. Check back soon.</p>}
        {products.length > 0 && <div className="product-grid">{products.map((product) => <Card key={product._id} product={product} onAdd={handleAdd} />)}</div>}
      </section>
    </main>
  )
}

export default Home