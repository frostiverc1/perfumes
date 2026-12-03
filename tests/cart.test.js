// npm test
import assert from 'node:assert';
import { PRODUCTS } from '../src/data/products.js';
import { clean, total, change } from '../src/lib/cart.js';

assert.strictEqual(PRODUCTS.length, 10);
let cart = change([], 'dog-rose', 50, 1);
cart = change(cart, 'dog-rose', 50, 1);
cart = change(cart, 'dog-rose', 100, 1);
assert.strictEqual(total(cart), 9500 * 2 + 14000);
assert.strictEqual(change(cart, 'dog-rose', 50, 99)[0].qty, 10);
assert.strictEqual(change(cart, 'dog-rose', 100, -1).length, 1);
assert.deepStrictEqual(clean([null, { slug: 'x', ml: 50, qty: 1 }, { slug: 'lemon', ml: 7, qty: 1 }, { slug: 'lemon', ml: 50, qty: -2 }]), []);
assert.deepStrictEqual(clean('junk'), []);
console.log('ok');
