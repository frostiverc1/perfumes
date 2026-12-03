import { BRAND } from '../data/products.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer__mark">Notre Secret New York</p>
        <p>Design preview</p>
        <p>© {new Date().getFullYear()} {BRAND}</p>
      </div>
    </footer>
  );
}
