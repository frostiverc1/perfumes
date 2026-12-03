import { flushSync } from 'react-dom';

// Animate a state change with a View Transition where the browser has it and motion is welcome.
export default function transition(apply) {
  if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(() => flushSync(apply));
  else apply();
}
