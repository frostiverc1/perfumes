import { useState } from 'react';
import { PRODUCTS, money } from '../data/products.js';
import { unit, total } from '../lib/cart.js';
import { add, useCart } from '../lib/cartStore.js';

export default function Cart() {
  const lines = useCart();
  const [note, setNote] = useState('');
  return (
    <section className="offer">
      <div className="container narrow">
        <h1>Your cart</h1>
        {lines.length === 0 ? <p className="lead">Your cart is empty. <a href="#/">See the ten scents</a></p> : (
          <>
            <ul className="ruled cart">
              {lines.map((l) => {
                const p = PRODUCTS.find((x) => x.slug === l.slug);
                const label = `${p.name}, ${l.ml} ml`;
                return (
                  <li key={l.slug + l.ml} className="rise">
                    <a href={`#/${l.slug}`}>{label}</a>
                    <span className="qty">
                      <button type="button" aria-label={`One fewer ${label}`} onClick={() => add(l.slug, l.ml, -1)}>&minus;</button>
                      <span className="num">{l.qty}</span>
                      <button type="button" aria-label={`One more ${label}`} disabled={l.qty >= 10} onClick={() => add(l.slug, l.ml, 1)}>+</button>
                    </span>
                    <span className="num">{money(unit(l) * l.qty)}</span>
                    <button type="button" className="link" aria-label={`Remove ${label}`} onClick={() => add(l.slug, l.ml, -l.qty)}>Remove</button>
                  </li>
                );
              })}
            </ul>
            <p className="total">Subtotal <span className="num">{money(total(lines))}</span></p>
            <p className="muted">Shipping and tax are added at checkout.</p>
            {/* Payment is not connected: a server must create the Stripe Checkout session and price the cart itself. */}
            <button className="btn btn--solid" type="button" onClick={() => setNote('Payment is not connected yet, so nothing was charged.')}>Check out</button>
            <p className="status" aria-live="polite">{note}</p>
          </>
        )}
      </div>
    </section>
  );
}
