import { useState } from 'react';
import Checkout from '../components/Checkout.jsx';
import { PRODUCTS, money } from '../data/products.js';
import { CLERK_KEY } from '../lib/auth.js';
import { unit, total } from '../lib/cart.js';
import { add, useCart } from '../lib/cartStore.js';
import { url } from '../lib/images.js';

export default function Cart() {
  const lines = useCart();
  const [showReceipt, setShowReceipt] = useState(false);
  return (
    <section className="section">
      <div className="container narrow">
        <h1 className="title">{showReceipt ? 'Order summary' : 'Your bag'}</h1>
        {lines.length === 0 && !showReceipt ? <p>Your bag is empty. <a href="#/shop">Continue shopping</a></p> : lines.length > 0 ? (
          <>
            <ul className="bag">
              {lines.map((l) => {
                const p = PRODUCTS.find((x) => x.slug === l.slug);
                return (
                  <li key={l.slug}>
                    <img src={url(p)} alt="" />
                    <div>
                      <a href={`#/${p.slug}`}>{p.name}</a>
                      <button type="button" className="link" aria-label={`Remove ${p.name}`} onClick={() => add(p.slug, -l.qty)}>Remove</button>
                    </div>
                    <span className="qty">
                      <button type="button" aria-label={`One fewer ${p.name}`} onClick={() => add(p.slug, -1)}>&minus;</button>
                      <span className="num">{l.qty}</span>
                      <button type="button" aria-label={`One more ${p.name}`} disabled={l.qty >= 10} onClick={() => add(p.slug, 1)}>+</button>
                    </span>
                    <span className="num">{money(unit(l) * l.qty)}</span>
                  </li>
                );
              })}
            </ul>
            <p className="total">Subtotal <span className="num">{money(total(lines))}</span></p>
            <p className="muted">Secure checkout by Stripe</p>
          </>
        ) : null}
        {CLERK_KEY ? <Checkout lines={lines} onReceiptChange={setShowReceipt} /> : lines.length > 0 && <p className="status">Checkout is off until the keys are added to .env.</p>}
      </div>
    </section>
  );
}
