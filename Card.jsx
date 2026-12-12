
import { Link } from 'react-router-dom';

function Card({ product, image, title, price, onAdd }) {
    const item = product || { image, title, price };

    return (
        <article className="product-card">
            <Link className="product-card-image" to={item._id ? `/products/${item._id}` : '/products'}>
                {item.image
                    ? <img src={item.image} alt={item.title || 'Product'} loading="lazy" />
                    : <span className="image-placeholder">Product image</span>}
            </Link>
            <div className="product-card-content">
                <Link className="product-card-title" to={item._id ? `/products/${item._id}` : '/products'}>
                    {item.title || 'Untitled product'}
                </Link>
                <div className="product-card-bottom">
                    <strong>₹{Number(item.price || 0).toLocaleString('en-IN')}</strong>
                    {onAdd && <button className="button button-small button-dark" onClick={() => onAdd(item)}>Add to cart</button>}
                </div>
            </div>
        </article>
    );
}

export default Card;
