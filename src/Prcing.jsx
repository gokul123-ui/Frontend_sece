
import { Link } from 'react-router-dom';

function Prcing() {
  return (
    <main className="page-shell editorial-page">
      <p className="eyebrow">FOR INDEPENDENT SELLERS</p>
      <h1>Your products deserve a place to be found.</h1>
      <p className="editorial-lead">Create a seller account to add and manage your product listings in the marketplace. The current backend provides product listing tools; seller plans and payment processing are not configured.</p>
      <div className="seller-steps"><div><span>01</span><strong>Create a seller account</strong><p>Choose “Seller” when you register.</p></div><div><span>02</span><strong>List your products</strong><p>Add a name, price and public image URL.</p></div><div><span>03</span><strong>Manage your studio</strong><p>Edit or remove your listings from the dashboard.</p></div></div>
      <Link className="button button-primary" to="/register">Start selling <span aria-hidden="true">→</span></Link>
    </main>
  )
}

export default Prcing