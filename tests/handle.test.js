import test from 'node:test';
import assert from 'node:assert';
import { onRequest } from '../functions/api/checkout.js';

const call = async (env, init) => (await onRequest({ request: new Request('https://shop.test/api/checkout', init), env })).status;
const env = { STRIPE_SECRET_KEY: 'sk_test_x', CLERK_SECRET_KEY: 'x' };

test('the Cloudflare function refuses bad setups and requests', async () => {
  assert.equal(await call({}), 503);
  assert.equal(await call({ ...env, STRIPE_SECRET_KEY: 'sk_live_x' }), 503);
  assert.equal(await call(env, { method: 'POST', body: '{"lines":[]}' }), 401);
  assert.equal(await call(env, { method: 'POST', body: 'x'.repeat(10_001) }), 413);
});
