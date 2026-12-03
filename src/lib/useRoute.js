import { useEffect, useState } from 'react';
import { LINES } from '../data/products.js';
import transition from './transition.js';

// Hash routes (#/lemon) need no server rewrites.
const path = () => location.hash.replace(/^#\/?/, '');
const isList = (r) => r === 'shop' || LINES.some((l) => l.slug === r);
export default function useRoute() {
  const [route, set] = useState(path);
  useEffect(() => {
    let from = path();
    const go = () => {
      const to = path();
      // Cards glide to their new places only when switching between shop filters.
      document.documentElement.classList.toggle('filtering', isList(from) && isList(to));
      from = to;
      const top = () => window.scrollTo({ top: 0, behavior: 'instant' });
      transition(() => { set(to); queueMicrotask(top); });
    };
    window.addEventListener('hashchange', go);
    return () => window.removeEventListener('hashchange', go);
  }, []);
  return route;
}
