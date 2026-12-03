import { BRAND, PRODUCTS } from '../data/products.js';
import { creditUrl, isLocal } from '../lib/images.js';

export default function Footer() {
  const borrowed = PRODUCTS.filter((q) => !isLocal(q));
  return (
    <footer className="colophon">
      <div className="container">
        <p className="wordmark">{BRAND}</p>
        <p>A design preview. The brand, perfume names, notes and prices are placeholders</p>
      </div>
    </footer>
  );
}
