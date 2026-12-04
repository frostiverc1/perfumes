// Order confirmation through Pijlo (POST /v1/send with a template made in their dashboard).
import { money } from '../src/data/products.js';

export async function orderEmail(session, stripe, env, accountEmail) {
  const { PIJLO_API_KEY: key, PIJLO_FROM: from, PIJLO_TEMPLATE_ID: template_id } = env;
  if (!key || !from || !template_id || session.metadata?.emailed) return;
  // The signed-in account's address, not the one typed on Stripe's page.
  const to = await accountEmail(session.client_reference_id);
  if (!to) return;
  const { data } = await stripe.checkout.sessions.listLineItems(session.id, { limit: 20 });
  const res = await fetch('https://api.pijlo.com/v1/send', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': key },
    body: JSON.stringify({ from, to, template_id, template_params: {
      order_id: session.id.slice(-8).toUpperCase(),
      items: data.map((i) => `${i.quantity} x ${i.description}`).join(', '),
      total: money(session.amount_total),
    } }),
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error(`Pijlo refused the email: ${res.status} ${await res.text()}`);
  // shortcut: two simultaneous confirmations could both send; use a Stripe webhook plus an order store for real orders.
  await stripe.checkout.sessions.update(session.id, { metadata: { emailed: '1' } });
}
