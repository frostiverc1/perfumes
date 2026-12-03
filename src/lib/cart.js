import { PRODUCTS } from '../data/products.js';

// Saved data is untrusted: keep only known products and quantities; prices are never stored.
export const clean = (raw) => (Array.isArray(raw) ? raw : []).filter((l) => l
  && PRODUCTS.some((p) => p.slug === l.slug) && Number.isInteger(l.qty) && l.qty > 0)
  .map((l) => ({ slug: l.slug, qty: Math.min(l.qty, 10) }));
export const unit = (l) => PRODUCTS.find((p) => p.slug === l.slug).price;
export const total = (cart) => cart.reduce((sum, l) => sum + unit(l) * l.qty, 0);
export const change = (cart, slug, by) => {
  const next = cart.some((l) => l.slug === slug)
    ? cart.map((l) => (l.slug === slug ? { ...l, qty: Math.min(l.qty + by, 10) } : l))
    : [...cart, { slug, qty: Math.min(by, 10) }];
  return next.filter((l) => l.qty > 0);
};
