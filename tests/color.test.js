import assert from 'node:assert';
import { oklchToRgb } from '../src/lib/color.js';

const near = (value, want) => oklchToRgb(value).forEach((v, i) => assert.ok(Math.abs(v - want[i]) < 0.01, `${value}: ${v}`));
near('oklch(100% 0 0)', [1, 1, 1]);
near('oklch(0 0 0)', [0, 0, 0]);
near(' oklch(62.8% .25768 29.23)', [1, 0, 0]);
assert.strictEqual(oklchToRgb(''), null);
