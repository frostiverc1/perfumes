import test from 'node:test';
import assert from 'node:assert';
import { orderEmail } from '../server/email.js';
import { checkout } from '../server/checkout.js';

test('a paid order is emailed once, with its details', async (t) => {
  const sent = [];
  t.mock.method(globalThis, 'fetch', async (url, o) => { sent.push(JSON.parse(o.body)); return new Response('{}', { status: 202 }); });
  const session = { id: 'cs_test_abc12345', amount_total: 3000, customer_details: { email: 'typed@example.com' }, metadata: {} };
  const stripe = { checkout: { sessions: {
    listLineItems: async () => ({ data: [{ quantity: 2, description: 'Mouthwash' }] }),
    update: async (id, o) => { session.metadata = o.metadata; },
  } } };
  const env = { PIJLO_API_KEY: 'k', PIJLO_FROM: 'shop@example.com', PIJLO_TEMPLATE_ID: 'order' };
  await orderEmail(session, stripe, {});
  await orderEmail(session, stripe, env);
  await orderEmail(session, stripe, env);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].to, 'typed@example.com');
  assert.deepEqual(sent[0].template_params, { order_id: 'ABC12345', items: '2 x Mouthwash', total: '$30.00' });
});

test('a mail failure still reports the payment', async (t) => {
  t.mock.method(console, 'error', () => {});
  const stripe = { checkout: { sessions: {
    retrieve: async () => ({
      id: 'cs_test_abc12345',
      client_reference_id: 'me',
      payment_status: 'paid',
      amount_total: 0,
      customer_details: {},
    }),
    listLineItems: async () => ({ data: [] }),
  } } };
  const mail = async () => { throw new Error('down'); };
  assert.equal((await checkout({ method: 'GET', sessionId: 's', userId: 'me' }, stripe, mail))[1].paid, true);
});
