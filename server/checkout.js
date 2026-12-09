// POST creates a Stripe Checkout session; GET ?session_id= says whether it was paid.
// Prices come from our own product data. The browser only sends slugs and quantities.
import { PRODUCTS } from '../src/data/products.js';
import { clean, unit } from '../src/lib/cart.js';

export const lineItems = (lines) => clean(lines).slice(0, 20).map((l) => ({
  quantity: l.qty,
  price_data: { currency: 'usd', unit_amount: unit(l), product_data: { name: `${PRODUCTS.find((p) => p.slug === l.slug).name}` } },
}));

export async function checkout({ method, sessionId, lines, userId, email, origin, waitUntil }, stripe, mail) {
  if (!userId) return [401, { error: 'Sign in to check out.' }];
  if (method === 'GET') {
    const s = await stripe.checkout.sessions.retrieve(sessionId);
    const paid = s.client_reference_id === userId && s.payment_status === 'paid';
    if (!paid) return [200, { paid: false }];
    // shortcut: sent only when the buyer returns to the site; a Stripe webhook would also cover closed tabs.
    // A mail failure must not hide a payment that went through. Email runs after the response.
    if (mail) {
      const send = mail(s).catch((e) => console.error(e.message));
      if (waitUntil) waitUntil(send);
    }
    const { data: lineRows } = await stripe.checkout.sessions.listLineItems(sessionId, { limit: 20 });
    return [200, {
      paid: true,
      order: {
        orderId: s.id.slice(-8).toUpperCase(),
        email: s.customer_details?.email ?? null,
        total: s.amount_total ?? 0,
        items: lineRows.map((row) => ({
          name: row.description,
          qty: row.quantity,
          amount: row.amount_total,
        })),
      },
    }];
  }
  if (method !== 'POST') return [405, { error: 'Method not allowed.' }];
  const line_items = lineItems(lines);
  if (!line_items.length) return [400, { error: 'Your cart is empty.' }];
  const s = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items,
    client_reference_id: userId,
    ...(email && { customer_email: email }),
    // Plain URL (no hash) so Stripe redirects immediately; checkout-return.html forwards to the bag.
    success_url: `${origin}/checkout-return.html?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/#/cart`,
  });
  return [200, { url: s.url }];
}
