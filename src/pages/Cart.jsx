import Checkout from '../components/Checkout.jsx';
import { PRODUCTS, money } from '../data/products.js';
import { CLERK_KEY } from '../lib/auth.js';
import { unit, total } from '../lib/cart.js';
import { add, useCart } from '../lib/cartStore.js';

export default function Cart() {
  const lines = useCart();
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
            <p className="muted">Test payments only. Shipping and tax are not included yet.</p>
          </>
        )}
        {CLERK_KEY ? <Checkout lines={lines} /> : lines.length > 0 && <p className="status">Checkout is off until the keys are added to .env.</p>}
      </div>
    </section>
  );
}
