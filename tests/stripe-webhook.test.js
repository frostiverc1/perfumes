import test from 'node:test';
import assert from 'node:assert';
import { stripeWebhook } from '../server/stripeWebhook.js';

test('webhook returns 200 before slow fulfillment finishes', async () => {
  let mailDone = false;
  const stripe = {
    webhooks: {
      constructEvent: () => ({
        type: 'checkout.session.completed',
        data: { object: { id: 'cs_test', payment_status: 'paid', metadata: {} } },
      }),
    },
  };
  const mail = async () => {
    await new Promise((resolve) => { setTimeout(resolve, 50); });
    mailDone = true;
  };
  const request = new Request('https://shop.test/api/stripe-webhook', {
    method: 'POST',
    headers: { 'stripe-signature': 'sig' },
    body: '{}',
  });
  const started = Date.now();
  const [status] = await stripeWebhook(request, { STRIPE_WEBHOOK_SECRET: 'whsec_test' }, {}, stripe, mail);
  assert.equal(status, 200);
  assert.ok(Date.now() - started < 30);
  assert.equal(mailDone, false);
});