import { Link } from 'react-router-dom';
import { useShop } from './useShop';

function Cart() {
  const { cart, updateCartQuantity, removeFromCart } = useShop();
  const total = cart.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);

  return (
    <main className="page-shell cart-page">
      <div className="page-heading"><div><p className="eyebrow">YOUR PICKS</p><h1>Shopping cart</h1></div><Link className="text-link" to="/products">Continue shopping <span aria-hidden="true">→</span></Link></div>
      {cart.length === 0 ? (
        <div className="empty-state"><div className="empty-icon">✳</div><h2>Your cart is waiting</h2><p>When you find something you love, it’ll be right here.</p><Link className="button button-primary" to="/products">Explore products</Link></div>
      ) : (
        <div className="cart-layout">
          <section className="cart-items" aria-label="Items in your cart">
            {cart.map((item) => (
              <article className="cart-item" key={item._id}>
                <Link className="cart-item-image" to={`/products/${item._id}`}>
                  {item.image ? <img src={item.image} alt={item.title} /> : <span className="image-placeholder">Product image</span>}
                </Link>
                <div className="cart-item-info"><Link to={`/products/${item._id}`}>{item.title}</Link><span>₹{Number(item.price).toLocaleString('en-IN')}</span><button className="remove-link" onClick={() => removeFromCart(item._id)}>Remove</button></div>
                <div className="quantity-control" aria-label={`Quantity for ${item.title}`}>
                  <button aria-label="Decrease quantity" onClick={() => updateCartQuantity(item._id, item.quantity - 1)}>−</button>
                  <span>{item.quantity}</span>
                  <button aria-label="Increase quantity" onClick={() => updateCartQuantity(item._id, item.quantity + 1)}>+</button>
                </div>
                <strong className="cart-line-total">₹{(Number(item.price) * item.quantity).toLocaleString('en-IN')}</strong>
              </article>
            ))}
          </section>
          <aside className="cart-summary">
            <h2>Order summary</h2>
            <div className="summary-row"><span>Subtotal</span><strong>₹{total.toLocaleString('en-IN')}</strong></div>
            <div className="summary-row"><span>Delivery</span><span>Calculated at checkout</span></div>
            <div className="summary-total"><span>Total</span><strong>₹{total.toLocaleString('en-IN')}</strong></div>
            <p className="checkout-note">Online checkout is not supported by the current backend. Your cart is saved locally on this device.</p>
            <Link className="button button-primary button-wide" to="/products">Keep browsing</Link>
          </aside>
        </div>
      )}
    </main>
  );
}

export default Cart;
