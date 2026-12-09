// One request handler for both hosts: Vite locally (plugin.js) and Cloudflare Pages (functions/).
import { createClerkClient, verifyToken } from '@clerk/backend';
import Stripe from 'stripe';
import { checkout } from './checkout.js';
import { orderEmail } from './email.js';

export async function handle(request, env, { waitUntil } = {}) {
  const { STRIPE_SECRET_KEY: sk, CLERK_SECRET_KEY: secretKey } = env;
  try {
    if (!sk || !secretKey) return [503, { error: 'Payment is not set up: the keys are missing.' }];
    // Mock-up with other companies' brands: never take real money.
    if (!sk.startsWith('sk_test_')) return [503, { error: 'Only Stripe test keys are allowed.' }];
    const { origin, searchParams } = new URL(request.url);
    const token = request.headers.get('authorization')?.replace(/^Bearer /, '');
    const userId = token && await verifyToken(token, { secretKey, authorizedParties: [origin] }).then((t) => t.sub, () => null);
    const body = request.method === 'POST' ? await request.text() : '';
    if (body.length > 10_000) return [413, { error: 'Request too large.' }];
    const stripe = new Stripe(sk, { httpClient: Stripe.createFetchHttpClient() });
    // Looked up server-side: Stripe locks a prefilled email, so it must be the account's own.
    // A failed lookup only means the buyer types it, so it must not block checkout.
    const email = request.method === 'POST' && userId
      ? await createClerkClient({ secretKey }).users.getUser(userId).then((u) => u.primaryEmailAddress?.emailAddress, () => null)
      : null;
    return await checkout({
      method: request.method,
      sessionId: searchParams.get('session_id'),
      lines: body ? JSON.parse(body).lines : [],
      userId,
      email,
      origin,
      waitUntil,
    }, stripe, (s) => orderEmail(s, stripe, env));
  } catch (e) {
    console.error(e.message);
    return [500, { error: 'Checkout failed. You have not been charged.' }];
  }
}
