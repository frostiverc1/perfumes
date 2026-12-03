// A file in src/assets named after a product slug (lemon.jpg) replaces its mock-up photo.
const local = Object.fromEntries(Object.entries(import.meta.glob('../assets/*.{jpg,jpeg,png,webp,avif}', { eager: true, query: '?url', import: 'default' }))
  .map(([file, src]) => [file.split('/').pop().replace(/\.\w+$/, ''), src]));

export const isLocal = (p) => p.slug in local;
export const url = (p) => local[p.slug] ?? p.photo;
