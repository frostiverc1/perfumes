import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

// Hash routes (#/lemon) need no server rewrites.
const path = () => location.hash.replace(/^#\/?/, '');
export default function useRoute() {
  const [route, set] = useState(path);
  useEffect(() => {
    const go = () => {
      const apply = () => { flushSync(() => set(path())); window.scrollTo({ top: 0, behavior: 'instant' }); };
      if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(apply);
      else apply();
    };
    window.addEventListener('hashchange', go);
    return () => window.removeEventListener('hashchange', go);
  }, []);
  return route;
}
