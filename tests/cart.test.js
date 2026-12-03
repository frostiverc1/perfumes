// npm test
import assert from 'node:assert';
import { PRODUCTS } from '../src/data/products.js';
import { clean, total, change } from '../src/lib/cart.js';

assert.strictEqual(PRODUCTS.length, 10);
let cart = change([], 'chanel-no-5', 50, 1);
cart = change(cart, 'chanel-no-5', 50, 1);
cart = change(cart, 'chanel-no-5', 100, 1);
assert.strictEqual(total(cart), 13500 * 2 + 18000);
assert.strictEqual(change(cart, 'chanel-no-5', 50, 99)[0].qty, 10);
assert.strictEqual(change(cart, 'chanel-no-5', 100, -1).length, 1);
assert.deepStrictEqual(clean([null, { slug: 'x', ml: 50, qty: 1 }, { slug: 'ck-one', ml: 7, qty: 1 }, { slug: 'ck-one', ml: 50, qty: -2 }]), []);
assert.deepStrictEqual(clean('junk'), []);
console.log('ok');
