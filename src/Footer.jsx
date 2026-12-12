
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand"><Link className="brand brand-light" to="/"><span className="brand-mark">g</span><span>goodfolk<small>THE EVERYDAY MARKET</small></span></Link><p>Good finds. Good people.<br />A little more joy in the everyday.</p></div>
        <div className="footer-column"><strong>Explore</strong><Link to="/products">Shop all</Link><Link to="/about">Our story</Link><Link to="/pricing">Sell with us</Link></div>
        <div className="footer-column"><strong>Your account</strong><Link to="/profile">Profile</Link><Link to="/cart">Shopping cart</Link><Link to="/support">Sign in</Link></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Goodfolk Marketplace</span><span>Made for everyday discovery.</span></div>
    </footer>
  )
}

export default Footer