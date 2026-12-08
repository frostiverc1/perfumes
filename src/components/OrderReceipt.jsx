import { money } from '../data/products.js';
import { CUSTOMER_SUPPORT } from '../data/support.js';

export default function OrderReceipt({ order, onContinueShopping }) {
  if (!order) return null;

  return (
    <article className="order-receipt" aria-labelledby="order-receipt-title">
      <header className="order-receipt__head">
        <p className="order-receipt__eyebrow">Order confirmed</p>
        <h2 id="order-receipt-title" className="order-receipt__title">Thank you for your purchase</h2>
        <p className="order-receipt__meta muted">
          Order <span className="num">#{order.orderId}</span>
        </p>
      </header>

      <ul className="order-receipt__items">
        {order.items.map((item) => (
          <li key={`${item.name}-${item.qty}`}>
            <span className="order-receipt__item-name">{item.name}</span>
            <span className="order-receipt__item-qty num">×{item.qty}</span>
            <span className="order-receipt__item-amount num">{money(item.amount)}</span>
          </li>
        ))}
      </ul>

      <p className="order-receipt__total">
        Total paid <span className="num">{money(order.total)}</span>
      </p>

      <div className="order-receipt__email">
        <h3 className="order-receipt__subhead">Receipt</h3>
        {order.email ? (
          <p>
            A confirmation email is being sent to{' '}
            <strong>{order.email}</strong>
            .
          </p>
        ) : (
          <p className="muted">We could not read an email from this checkout — check your inbox for Stripe&apos;s receipt.</p>
        )}
      </div>

      <div className="order-receipt__support">
        <h3 className="order-receipt__subhead">Need help?</h3>
        <p className="muted">{CUSTOMER_SUPPORT.hours}</p>
        <ul className="order-receipt__contact">
          <li>
            <a href={`mailto:${CUSTOMER_SUPPORT.email}`}>{CUSTOMER_SUPPORT.email}</a>
          </li>
          <li>
            <a href={`tel:${CUSTOMER_SUPPORT.phone.replace(/[^\d+]/g, '')}`}>{CUSTOMER_SUPPORT.phone}</a>
          </li>
        </ul>
      </div>

      <p className="order-receipt__actions">
        <a className="btn btn--pill" href="#/shop" onClick={onContinueShopping}>
          Continue shopping
        </a>
      </p>
    </article>
  );
}