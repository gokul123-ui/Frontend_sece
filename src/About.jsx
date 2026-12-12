import { Link } from 'react-router-dom';

function About() {
  return (
    <main className="page-shell editorial-page">
      <p className="eyebrow">A MARKETPLACE WITH HEART</p>
      <h1>Good things happen when good people come together.</h1>
      <p className="editorial-lead">Goodfolk brings independent sellers and curious shoppers into one welcoming place to discover the everyday essentials you’ll keep coming back to.</p>
      <div className="editorial-panel"><span>Our little idea</span><p>Shopping should feel less like scrolling through endless choices and more like finding something made with care. We’re here to make that easier.</p></div>
      <Link className="button button-primary" to="/products">Explore the marketplace <span aria-hidden="true">→</span></Link>
    </main>
  )
}

export default About