import test from 'node:test';
import assert from 'node:assert';
import { PRODUCTS, LINES } from '../src/data/products.js';
import { clean, total, change } from '../src/lib/cart.js';

test('cart totals, limits and untrusted saved data', () => {
  assert.ok(PRODUCTS.every((p) => LINES.some((l) => l.slug === p.line)));
  let cart = change([], 'mouthwash', 1);
  cart = change(cart, 'mouthwash', 1);
  cart = change(cart, 'sabaudia-shampoo', 99);
  assert.equal(total(cart), 1500 * 2 + 1600 * 10);
  assert.equal(change(cart, 'mouthwash', -2).length, 1);
  assert.deepEqual(clean([null, { slug: 'x', qty: 1 }, { slug: 'mouthwash', qty: -2 }]), []);
  assert.deepEqual(clean('junk'), []);
});
