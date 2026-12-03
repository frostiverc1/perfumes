import Cards from '../components/Cards.jsx';
import { LINES, PRODUCTS } from '../data/products.js';

export default function Collection({ line, heading: H = 'h1' }) {
  return (
    <section className="section">
      <div className="container">
        <H className="title">{line ? line.name : 'The collection'}</H>
        {/* The home page already has the line tiles. */}
        {H === 'h1' && (
          <nav className="filters" aria-label="Filter by line">
            <a href="#/shop" aria-current={!line ? 'page' : undefined}>All</a>
            {LINES.map((l) => <a key={l.slug} href={`#/${l.slug}`} aria-current={l === line ? 'page' : undefined}>{l.name}</a>)}
          </nav>
        )}
        <Cards eager={H === 'h1'} items={line ? PRODUCTS.filter((p) => p.line === line.slug) : PRODUCTS} />
      </div>
    </section>
  );
}
