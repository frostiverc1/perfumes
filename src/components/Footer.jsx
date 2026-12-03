import { BRAND } from '../data/products.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__row">
        <div>
          <p className="footer__mark">Notre Secret New York</p>
          <p>Design preview</p>
          <p>© {new Date().getFullYear()} {BRAND}</p>
        </div>
        <nav className="footer__nav" aria-label="Footer">
          <a href="#/shop">Shop</a>
          <a href="#/story">Our Story</a>
        </nav>
      </div>
    </footer>
  );
}
