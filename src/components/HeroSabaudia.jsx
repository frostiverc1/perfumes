import { useMemo } from 'react';
import { PRODUCTS } from '../data/products.js';
import HeroCollectionTriplet from './HeroCollectionTriplet.jsx';

const HERO_PRODUCT_SLUGS = [
  'sabaudia-fragrance',
  'sabaudia-deodorant',
  'clarte-bathroom-spray',
];

const HERO_PRODUCTS = HERO_PRODUCT_SLUGS.map((slug) => PRODUCTS.find((p) => p.slug === slug)).filter(Boolean);

export default function HeroSabaudia() {
  const products = useMemo(() => HERO_PRODUCTS, []);

  return (
    <section
      className="hero-sabaudia hero-sabaudia--collection"
      data-active-slide="sabaudia-fragrance"
      aria-label="Fragrance collection"
    >
      <div className="hero-sabaudia__pleats" aria-hidden="true" />
      <div className="hero-sabaudia__inner">
        <div className="hero-sabaudia__copy-col">
          <p className="hero-sabaudia__eyebrow">
            <span className="hero-sabaudia__eyebrow-line" aria-hidden="true" />
            <span>The Fragrance Collection</span>
          </p>
          <h1 className="hero-sabaudia__title">A fragrance for every moment.</h1>
          <p className="hero-sabaudia__lede">
            Discover our signature collection — Fragrance, Deodorant and Clarté.
          </p>
          <a className="btn btn--pill hero-sabaudia__cta" href="#/shop">
            Explore Collection <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="hero-sabaudia__visual-col">
          <HeroCollectionTriplet products={products} />
        </div>

        <div className="hero-sabaudia__controls hero-sabaudia__controls--static" aria-hidden="true">
          <div className="hero-sabaudia__pager">
            <span className="hero-sabaudia__counter num">01 / 03</span>
            <div className="hero-sabaudia__dots">
              <span className="is-on" />
              <span />
              <span />
            </div>
          </div>
          <div className="hero-sabaudia__arrows">
            <span className="hero-sabaudia__arrow hero-sabaudia__arrow--prev" />
            <span className="hero-sabaudia__arrow hero-sabaudia__arrow--next" />
          </div>
        </div>
      </div>
    </section>
  );
}