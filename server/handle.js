// One request handler for both hosts: Vite locally (plugin.js) and Cloudflare Pages (functions/).
import { createClerkClient, verifyToken } from '@clerk/backend';
import Stripe from 'stripe';
import { checkout } from './checkout.js';
import { orderEmail } from './email.js';

export async function handle(request, env) {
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
    const accountEmail = async (id) => (await createClerkClient({ secretKey }).users.getUser(id)).primaryEmailAddress?.emailAddress;
    return await checkout({ method: request.method, sessionId: searchParams.get('session_id'), lines: body ? JSON.parse(body).lines : [], userId, origin }, stripe, (s) => orderEmail(s, stripe, env, accountEmail));
  } catch (e) {
    console.error(e.message);
    return [500, { error: 'Checkout failed. You have not been charged.' }];
  }
}
