import test from 'node:test';
import assert from 'node:assert';
import { checkout } from '../server/checkout.js';

const stripe = { checkout: { sessions: {
  create: async (o) => ({ url: 'u', ...o }),
  retrieve: async () => ({ client_reference_id: 'me', payment_status: 'paid' }),
} } };

test('server checks the user and prices the cart itself', async () => {
  let sent;
  const spy = { checkout: { sessions: { create: async (o) => { sent = o; return { url: 'u' }; } } } };
  const lines = [{ slug: 'ck-one', ml: 100, qty: 99, price: 1 }, { slug: 'nope', ml: 50, qty: 1 }];
  assert.equal((await checkout({ method: 'POST', lines }, spy))[0], 401);
  assert.deepEqual(await checkout({ method: 'POST', lines, userId: 'me', origin: 'o' }, spy), [200, { url: 'u' }]);
  assert.deepEqual(sent.line_items.map((l) => [l.quantity, l.price_data.unit_amount]), [[10, 11500]]);
  assert.equal((await checkout({ method: 'POST', lines: [], userId: 'me' }, stripe))[0], 400);
});

test('a payment only counts for the user who made it', async () => {
  const paid = async (userId) => (await checkout({ method: 'GET', sessionId: 's', userId }, stripe))[1].paid;
  assert.equal(await paid('me'), true);
  assert.equal(await paid('someone-else'), false);
});
