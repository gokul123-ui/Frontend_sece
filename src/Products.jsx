
import { useEffect, useMemo, useState } from 'react';
import Card from '../Card';
import { apiRequest } from './api';
import { useShop } from './useShop';

function Products() {
    const { token, addToCart, notify } = useShop();
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let active = true;
        apiRequest('/products?maxlimit=100', { token })
            .then((data) => {
                if (!Array.isArray(data)) throw new Error('The product service returned an unexpected response.');
                if (active) setProducts(data);
            })
            .catch((requestError) => {
                if (active) setError(requestError.message);
            })
            .finally(() => {
                if (active) setLoading(false);
            });
        return () => { active = false; };
    }, [token]);

    const filteredProducts = useMemo(() => {
        const query = search.trim().toLowerCase();
        return query
            ? products.filter((product) => product.title?.toLowerCase().includes(query))
            : products;
    }, [products, search]);

    const handleAdd = (product) => {
        addToCart(product);
        notify(`${product.title} added to your cart.`);
    };

    return (
        <main className="page-shell">
            <section className="page-heading">
                <div><p className="eyebrow">THE COLLECTION</p><h1>Shop all products</h1><p>Thoughtful finds, made to fit your everyday.</p></div>
                <label className="search-field">
                    <span className="sr-only">Search products</span>
                    <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products..." />
                    <span aria-hidden="true">⌕</span>
                </label>
            </section>
            {loading && <p className="state-message" role="status">Loading products…</p>}
            {error && <div className="notice notice-error" role="alert">{error}</div>}
            {!loading && !error && filteredProducts.length === 0 && (
                <div className="empty-state"><h2>{search ? 'No matches found' : 'Nothing here yet'}</h2><p>{search ? 'Try another search term.' : 'Products will appear here when they are available.'}</p></div>
            )}
            <section className="product-grid" aria-label="Products">
                {filteredProducts.map((product) => <Card key={product._id} product={product} onAdd={handleAdd} />)}
            </section>
        </main>
    );
}

export default Products;
