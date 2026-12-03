// A file in src/assets named after a product slug (mouthwash.jpg) replaces its placeholder bottle.
const local = Object.fromEntries(Object.entries(import.meta.glob('../assets/*.{jpg,jpeg,png,webp,avif}', { eager: true, query: '?url', import: 'default' }))
  .map(([file, src]) => [file.split('/').pop().replace(/\.\w+$/, ''), src]));

export const url = (p) => local[p.slug] ?? (p.slug === 'clarte-bathroom-spray' ? local['hero-spray-bathroom'] : undefined) ?? local[p.bottle];
