const EVENTS = new Set(['checkout.session.completed', 'checkout.session.async_payment_succeeded']);

/** Acknowledge Stripe immediately; slow work runs after the response (waitUntil in production). */
export async function stripeWebhook(request, env, { waitUntil } = {}, stripe, mail) {
  const secret = env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return [503, { error: 'STRIPE_WEBHOOK_SECRET is not set.' }];
  if (request.method !== 'POST') return [405, { error: 'Method not allowed.' }];

  const body = await request.text();
  const signature = request.headers.get('stripe-signature');
  if (!signature) return [400, { error: 'Missing stripe-signature header.' }];

  let event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, secret);
  } catch {
    return [400, { error: 'Invalid webhook signature.' }];
  }

  if (EVENTS.has(event.type)) {
    const session = event.data.object;
    if (session.payment_status !== 'unpaid' && mail) {
      const send = mail(session).catch((e) => console.error(e.message));
      if (waitUntil) waitUntil(send);
    }
  }

  return [200, { received: true }];
}