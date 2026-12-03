import { url, srcSet } from '../lib/images.js';

export default function Photo({ p, className = '', sizes = '(min-width: 60rem) 55vw, 100vw', eager }) {
  return (
    <figure className={`print ${className}`} data-slot={p.slug}>
      <img key={p.slug} src={url(p, 1280)} srcSet={srcSet(p)} sizes={sizes}
        width={p.dim[0]} height={p.dim[1]} alt={p.alt} loading={eager ? 'eager' : 'lazy'} onError={(e) => { e.target.style.display = 'none'; }} />
    </figure>
  );
}
