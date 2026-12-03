import { url } from './images.js';

const files = Object.fromEntries(
  Object.entries(import.meta.glob('../assets/*.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' }))
    .map(([path, src]) => [path.split('/').pop(), src]),
);

export const heroSprayMain = files['hero-spray-main.png'] ?? files['gold.png'];
export const heroSprayAlt = files['hero-spray-black.png'] ?? files['hero-spray-alt.png'] ?? files['black.png'];
export const heroSprayBathroom = files['hero-spray-bathroom.png'];

/** Hero carousel image per SKU (custom hero PNGs when available). */
export function heroProductImage(product) {
  if (!product) return heroSprayMain;
  if (product.slug === 'sabaudia-fragrance') return heroSprayAlt;
  if (product.slug === 'sabaudia-deodorant') return heroSprayMain;
  if (product.slug === 'clarte-bathroom-spray') return heroSprayBathroom ?? url(product);
  return url(product) ?? heroSprayMain;
}