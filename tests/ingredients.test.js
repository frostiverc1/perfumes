import assert from 'node:assert';
import { INGREDIENTS } from '../src/data/ingredients.js';
import { PRODUCTS } from '../src/data/products.js';

const missing = PRODUCTS.flatMap((p) => p.notes.join(', ').split(', ')).filter((n) => !INGREDIENTS[n.toLowerCase()]);
assert.deepStrictEqual(missing, [], 'every note needs a description');
