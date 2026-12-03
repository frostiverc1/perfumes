import { useState } from 'react';
import { LINES, PRODUCTS, money } from '../data/products.js';
import { add } from '../lib/cartStore.js';
import { url } from '../lib/images.js';

export const label = (p) => {
  const line = LINES.find((l) => l.slug === p.line);
  return line.name === line.area ? line.name : `${line.name}, ${line.area.toLowerCase()}`;
};

export default function Cards({ items, eager = false }) {
  const [added, setAdded] = useState('');
  const put = (p) => {
    add(p.slug, 1);
    setAdded(p.slug);
    setTimeout(() => setAdded((slug) => (slug === p.slug ? '' : slug)), 2000);
  };
  return (
    <>
      <ul className={`cards${items.length % 2 ? ' cards--odd' : ''}`} style={{ '--cols': items.length === 10 ? 5 : Math.min(items.length, 4) }}>
        {items.map((p, i) => (
          <li key={p.slug} className="card">
            <a href={`#/${p.slug}`}>
              <span className="tile"><img src={url(p)} alt="" loading={eager && i < 5 ? 'eager' : 'lazy'} fetchPriority={eager && i === 0 ? 'high' : 'auto'} /></span>
              <h3>{p.name}</h3>
              <span className="meta">{label(p)}</span>
            </a>
            <div className="card__foot">
              <span className="num">{money(p.price)}</span>
              <button type="button" className="btn" aria-label={added === p.slug ? `${p.name} added to bag` : `Add ${p.name} to bag`} onClick={() => put(p)}>{added === p.slug ? 'Added' : 'Add'}</button>
            </div>
          </li>
        ))}
      </ul>
      <p className="visually-hidden" role="status">{added && `${items.find((p) => p.slug === added)?.name} added to your bag.`}</p>
    </>
  );
}
