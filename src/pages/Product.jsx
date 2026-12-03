import { useState } from 'react';
import Cards, { label } from '../components/Cards.jsx';
import { DESCRIPTIONS, PRODUCTS, money } from '../data/products.js';
import { add } from '../lib/cartStore.js';
import { url } from '../lib/images.js';

export default function Product({ p }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const others = PRODUCTS.filter((q) => q !== p).sort((a, b) => (b.line === p.line) - (a.line === p.line)).slice(0, 3);
  return (
    <>
      <section className="container product">
        <div className="tile"><img style={{ viewTransitionName: 'bottle' }} src={url(p)} alt={p.name} fetchPriority="high" /></div>
        <div>
          <h1>{p.name}</h1>
          <p className="meta">{label(p)}</p>
          <p className="price num">{money(p.price)}</p>
          <p className="muted">{DESCRIPTIONS[p.slug]}</p>
          <div className="buy">
            <span className="qty">
              <button type="button" aria-label="One fewer" disabled={qty <= 1} onClick={() => setQty(qty - 1)}>&minus;</button>
              <span className="num">{qty}</span>
              <button type="button" aria-label="One more" disabled={qty >= 10} onClick={() => setQty(qty + 1)}>+</button>
            </span>
            <button type="button" className="btn btn--solid" onClick={() => { add(p.slug, qty); setAdded(true); }}>Add to bag</button>
          </div>
          <p className="status" aria-live="polite">{added && <>Added to your bag. <a className="tap" href="#/cart">View bag</a></>}</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <h2 className="title">You may also like</h2>
          <Cards items={others} />
        </div>
      </section>
    </>
  );
}
