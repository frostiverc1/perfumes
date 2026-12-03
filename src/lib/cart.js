import { PRODUCTS, SIZES } from '../data/products.js';

// Saved data is untrusted: keep only known products, sizes and quantities; prices are never stored.
export const clean = (raw) => (Array.isArray(raw) ? raw : []).filter((l) => l
  && PRODUCTS.some((p) => p.slug === l.slug) && SIZES.some((s) => s.ml === l.ml)
  && Number.isInteger(l.qty) && l.qty > 0).map((l) => ({ slug: l.slug, ml: l.ml, qty: Math.min(l.qty, 10) }));
export const unit = (l) => PRODUCTS.find((p) => p.slug === l.slug).price + SIZES.find((s) => s.ml === l.ml).extra;
export const total = (cart) => cart.reduce((sum, l) => sum + unit(l) * l.qty, 0);
export const change = (cart, slug, ml, by) => {
  const same = (l) => l.slug === slug && l.ml === ml;
  const next = cart.some(same) ? cart.map((l) => (same(l) ? { ...l, qty: Math.min(l.qty + by, 10) } : l)) : [...cart, { slug, ml, qty: by }];
  return next.filter((l) => l.qty > 0);
};
