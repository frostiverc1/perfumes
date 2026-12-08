import Stripe from 'stripe';
import { orderEmail } from './email.js';
import { stripeWebhook } from './stripeWebhook.js';

export async function handleWebhook(request, env, { waitUntil } = {}) {
  const { STRIPE_SECRET_KEY: sk } = env;
  try {
    if (!sk || !sk.startsWith('sk_test_')) return [503, { error: 'Payment is not set up: the keys are missing.' }];
    const stripe = new Stripe(sk, { httpClient: Stripe.createFetchHttpClient() });
    return await stripeWebhook(request, env, { waitUntil }, stripe, (s) => orderEmail(s, stripe, env));
  } catch (e) {
    console.error(e.message);
    return [500, { error: 'Webhook handler failed.' }];
  }
}