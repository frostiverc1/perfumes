import { useState } from 'react';
import Checkout from '../components/Checkout.jsx';
import { PRODUCTS, money } from '../data/products.js';
import { CLERK_KEY } from '../lib/auth.js';
import { unit, total } from '../lib/cart.js';
import { add, useCart } from '../lib/cartStore.js';
import transition from '../lib/transition.js';
import { url } from '../lib/images.js';

export default function Cart() {
  const lines = useCart();
  const [removed, setRemoved] = useState(null);
  const [back, setBack] = useState('');
  const remove = (l, name) => transition(() => { add(l.slug, -l.qty); setRemoved({ ...l, name }); setBack(''); });
  const undo = () => transition(() => { add(removed.slug, removed.qty); setBack(removed.slug); setRemoved(null); });
  return (
    <section className="section">
      <div className="container narrow">
        <h1 className="title">Your bag</h1>
        <p className="undo" role="status">
          {removed && <>Removed {removed.name}. <button key={removed.slug} type="button" className="link" autoFocus onClick={undo}>Undo</button></>}
        </p>
        {lines.length === 0 ? <p>Your bag is empty. <a className="btn" href="#/shop">Continue shopping</a></p> : (
          <>
            <ul className="bag">
              {lines.map((l) => {
                const p = PRODUCTS.find((x) => x.slug === l.slug);
                return (
                  <li key={l.slug} className={back === l.slug ? 'is-back' : undefined} style={{ viewTransitionName: `bag-${l.slug}` }}>
                    <img src={url(p)} alt="" />
                    <div>
                      <a className="tap" href={`#/${p.slug}`}>{p.name}</a>
                      <button type="button" className="link" aria-label={`Remove ${p.name}`} onClick={() => remove(l, p.name)}>Remove</button>
                    </div>
                    <span className="qty">
                      <button type="button" aria-label={`One fewer ${p.name}`} onClick={() => (l.qty === 1 ? remove(l, p.name) : add(p.slug, -1))}>&minus;</button>
                      <span key={l.qty} className="num">{l.qty}</span>
                      <button type="button" aria-label={`One more ${p.name}`} disabled={l.qty >= 10} onClick={() => add(p.slug, 1)}>+</button>
                    </span>
                    <span key={`sum${l.qty}`} className="num">{money(unit(l) * l.qty)}</span>
                  </li>
                );
              })}
            </ul>
            <p className="total">Subtotal <span key={total(lines)} className="num">{money(total(lines))}</span></p>
            <p className="muted">Secure checkout by Stripe</p>
          </>
        )}
        {CLERK_KEY ? <Checkout lines={lines} /> : lines.length > 0 && <p className="status">Checkout is off until the keys are added to .env.</p>}
      </div>
    </section>
  );
}
