import { useState } from 'react';
import { LINES, PRODUCTS, money } from '../data/products.js';
import { add, useCart } from '../lib/cartStore.js';
import { url } from '../lib/images.js';

export const label = (p) => {
  const line = LINES.find((l) => l.slug === p.line);
  return line.name === line.area ? line.name : `${line.name}, ${line.area.toLowerCase()}`;
};

// Names the clicked photo so it grows into the product page's photo.
const grow = (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
  document.querySelectorAll('img').forEach((img) => { img.style.viewTransitionName = ''; });
  e.currentTarget.querySelector('img').style.viewTransitionName = 'bottle';
};

export default function Cards({ items, eager = false }) {
  const [note, setNote] = useState('');
  const cart = useCart();
  const count = (p) => cart.find((l) => l.slug === p.slug)?.qty ?? 0;
  const change = (p, by, e) => {
    const foot = e.currentTarget.closest('.card__foot');
    const next = Math.max(0, Math.min(count(p) + by, 10));
    if (next === count(p)) return;
    foot.classList.add('is-live'); // animate only after a click, not on page load
    foot.dataset.dir = by > 0 ? 'up' : 'down';
    add(p.slug, by);
    // Add and the counter replace each other, so keep keyboard focus in the card.
    if (!next || !count(p)) requestAnimationFrame(() => foot.querySelector('button:last-of-type')?.focus());
    setNote(`${p.name}: ${next} in your bag.`);
  };
  return (
    <>
      <ul className={`cards${items.length % 2 ? ' cards--odd' : ''}`} style={{ '--cols': items.length === 10 ? 5 : Math.min(items.length, 4) }}>
        {items.map((p, i) => (
          <li key={p.slug} className="card" style={{ '--vt': `card-${p.slug}` }}>
            <a href={`#/${p.slug}`} onClick={grow}>
              <span className="tile"><img src={url(p)} alt="" loading={eager && i < 5 ? 'eager' : 'lazy'} fetchPriority={eager && i === 0 ? 'high' : 'auto'} /></span>
              <h3>{p.name}</h3>
              <span className="meta">{label(p)}</span>
            </a>
            <div className="card__foot">
              <span className="num">{money(p.price)}</span>
              {count(p) === 0 ? (
                <button type="button" className="btn" aria-label={`Add ${p.name} to bag`} onClick={(e) => change(p, 1, e)}>Add</button>
              ) : (
                <span className="qty">
                  <button type="button" aria-label={`One fewer ${p.name}`} onClick={(e) => change(p, -1, e)}>&minus;</button>
                  <span key={count(p)} className="num">{count(p)}</span>
                  <button type="button" aria-label={`One more ${p.name}`} aria-disabled={count(p) >= 10} onClick={(e) => change(p, 1, e)}>+</button>
                </span>
              )}
            </div>
          </li>
        ))}
      </ul>
      <p className="visually-hidden" role="status">{note}</p>
    </>
  );
}
