import test from 'node:test';
import assert from 'node:assert';
import { checkout } from '../server/checkout.js';

const stripe = { checkout: { sessions: {
  create: async (o) => ({ url: 'u', ...o }),
  retrieve: async () => ({
    id: 'cs_test_abc12345',
    client_reference_id: 'me',
    payment_status: 'paid',
    amount_total: 3000,
    customer_details: { email: 'buyer@example.com' },
  }),
  listLineItems: async () => ({ data: [{ description: 'Mouthwash', quantity: 2, amount_total: 3000 }] }),
} } };

test('server checks the user and prices the cart itself', async () => {
  let sent;
  const spy = { checkout: { sessions: { create: async (o) => { sent = o; return { url: 'u' }; } } } };
  const lines = [{ slug: 'mouthwash', qty: 99, price: 1 }, { slug: 'nope', qty: 1 }];
  assert.equal((await checkout({ method: 'POST', lines }, spy))[0], 401);
  assert.deepEqual(await checkout({ method: 'POST', lines, userId: 'me', origin: 'o' }, spy), [200, { url: 'u' }]);
  assert.deepEqual(sent.line_items.map((l) => [l.quantity, l.price_data.unit_amount]), [[10, 1500]]);
  assert.equal(sent.customer_email, undefined);
  await checkout({ method: 'POST', lines, userId: 'me', email: 'me@example.com', origin: 'o' }, spy);
  assert.equal(sent.customer_email, 'me@example.com');
  assert.equal((await checkout({ method: 'POST', lines: [], userId: 'me' }, stripe))[0], 400);
});

test('a payment only counts for the user who made it', async () => {
  const paid = async (userId) => (await checkout({ method: 'GET', sessionId: 's', userId }, stripe))[1].paid;
  assert.equal(await paid('me'), true);
  assert.equal(await paid('someone-else'), false);
});

test('a paid session includes order lines for the receipt page', async () => {
  const [, body] = await checkout({ method: 'GET', sessionId: 's', userId: 'me' }, stripe);
  assert.equal(body.order.orderId, 'ABC12345');
  assert.equal(body.order.email, 'buyer@example.com');
  assert.equal(body.order.total, 3000);
  assert.deepEqual(body.order.items, [{ name: 'Mouthwash', qty: 2, amount: 3000 }]);
});
