import { useState } from 'react';
import Air from '../components/Air.jsx';
import Care from '../components/Care.jsx';
import NoteTimeline from '../components/NoteTimeline.jsx';
import List from '../components/List.jsx';
import Photo from '../components/Photo.jsx';
import Reveal from '../components/Reveal.jsx';
import { PRODUCTS, SIZES, money } from '../data/products.js';
import { add } from '../lib/cartStore.js';

export default function Product({ p }) {
  const [ml, setMl] = useState(SIZES[0].ml);
  const [added, setAdded] = useState(false);
  const i = PRODUCTS.indexOf(p);
  return (
    <>
      <section className="offer offer--product" style={{ '--scent': `var(--scent-${p.slug})` }}>
        <Air scent={p.slug} />
        <div className="container split">
          <div className="stage"><div className="glow" /><Photo p={p} eager /></div>
          <div className="rise">
            <h1>{p.name}</h1>
            <p className="house">by {p.house}</p>
            <p className="lead">{p.line}</p>
            <form onSubmit={(e) => { e.preventDefault(); add(p.slug, ml, 1); setAdded(true); }}>
              <fieldset className="seg">
                <legend>Size</legend>
                {SIZES.map((s) => (
                  <span key={s.ml}>
                    <input type="radio" name="size" id={`s${s.ml}`} checked={ml === s.ml} onChange={() => setMl(s.ml)} />
                    <label htmlFor={`s${s.ml}`}>{s.ml} ml, {money(p.price + s.extra)}</label>
                  </span>
                ))}
              </fieldset>
              <button className="btn btn--solid" type="submit">Add to cart</button>
              <p className="status" aria-live="polite">{added && <span className="rise">Added. <a href="#/cart">View cart</a></span>}</p>
            </form>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container" style={{ '--scent': `var(--scent-${p.slug})` }}>
          <h2>How it unfolds</h2>
          <NoteTimeline p={p} />
        </div>
      </section>
      <Care />
      <section className="section">
        <Reveal className="container">
          <h2>Try another</h2>
          <List items={[1, 2, 3].map((n) => PRODUCTS[(i + n) % PRODUCTS.length])} detail={(q) => q.line} />
        </Reveal>
      </section>
    </>
  );
}
