import { BRAND, PRODUCTS } from '../data/products.js';
import { isLocal } from '../lib/images.js';

export default function Footer() {
  const borrowed = PRODUCTS.filter((q) => !isLocal(q));
  return (
    <footer className="colophon">
      <div className="container">
        <p className="wordmark">{BRAND}</p>
        <p>Private design mock-up. Perfume names and brands belong to their owners, who are not connected with this site.</p>
        <details className="credits">
          <summary>Photo credits</summary>
          <p>Wikimedia Commons, resized for display: {borrowed.map((q, n) => <span key={q.slug}>{n > 0 && ', '}<a href={q.source}>{q.name} by {q.credit} ({q.licence})</a></span>)}.</p>
        </details>
      </div>
    </footer>
  );
}
