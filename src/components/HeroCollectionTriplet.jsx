import { heroProductImage } from '../lib/heroImages.js';

/** Fixed slots — matches reference art (no motion). */
const TRIO = [
  { slug: 'clarte-bathroom-spray', slot: 'left' },
  { slug: 'sabaudia-fragrance', slot: 'center' },
  { slug: 'sabaudia-deodorant', slot: 'right' },
];

export default function HeroCollectionTriplet({ products, onProductClick }) {
  const bySlug = Object.fromEntries((products ?? []).map((p) => [p.slug, p]));

  return (
    <div className="hero-sabaudia__trio-stage">
      <div className="hero-sabaudia__trio-ring" aria-hidden="true" />
      {TRIO.map(({ slug, slot }) => {
        const product = bySlug[slug];
        if (!product) return null;
        const name = product.name ?? 'Product';
        return (
          <a
            key={slug}
            className={`hero-sabaudia__trio-bottle hero-sabaudia__trio-bottle--${slot}`}
            href={`#/${slug}`}
            aria-label={name}
            onClick={(event) => {
              if (onProductClick) {
                event.preventDefault();
                onProductClick(product);
              }
            }}
          >
            <img src={heroProductImage(product)} alt="" draggable={false} />
          </a>
        );
      })}
    </div>
  );
}