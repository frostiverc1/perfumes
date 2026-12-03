import { url } from '../lib/images.js';

export default function Photo({ p, className = '', sizes = '(min-width: 60rem) 55vw, 100vw', eager }) {
  return (
    <figure className={`print ${className}`} data-slot={p.slug}>
      <img key={p.slug} src={url(p)} sizes={sizes} alt={p.alt} loading={eager ? 'eager' : 'lazy'} onError={(e) => { e.target.style.display = 'none'; }} />
    </figure>
  );
}
