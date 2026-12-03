// A file in src/assets named after a product slug (lemon.jpg) replaces its stand-in photo.
const local = Object.fromEntries(Object.entries(import.meta.glob('../assets/*.{jpg,jpeg,png,webp,avif}', { eager: true, query: '?url', import: 'default' }))
  .map(([file, src]) => [file.split('/').pop().replace(/\.\w+$/, ''), src]));
const remote = (p, w) => `https://upload.wikimedia.org/wikipedia/commons/thumb/${p.photo}/${w}px-${p.photo.split('/').pop()}`;

export const isLocal = (p) => p.slug in local;
export const url = (p, w) => local[p.slug] ?? remote(p, w);
export const srcSet = (p) => (isLocal(p) ? undefined : [960, 1280, 1920].map((w) => `${remote(p, w)} ${w}w`).join(', '));
export const creditUrl = (p) => `https://commons.wikimedia.org/wiki/File:${p.photo.split('/').pop()}`;
