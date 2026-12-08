import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { LINES, PRODUCTS } from '../data/products.js';
import { heroProductImage } from '../lib/heroImages.js';
import { heroLayoutForProduct } from '../data/heroLayout.js';
import { layoutToCssVars } from '../lib/heroLayoutStore.js';
import CircularCarousel from './CircularCarousel.jsx';

const HERO_SLIDE_ORDER = [
  'sabaudia-fragrance',
  'sabaudia-deodorant',
  'clarte-bathroom-spray',
];

const HERO_BOTTLE_COLOR = {
  'sabaudia-fragrance': '#121212',
  'sabaudia-deodorant': '#b8943f',
  'clarte-bathroom-spray': '#8f5c38',
};

const HERO_SLIDES = HERO_SLIDE_ORDER.map((slug) => PRODUCTS.find((p) => p.slug === slug)).filter(Boolean);

const HERO_KICKER = {
  'sabaudia-deodorant': 'Mineral deodorant that protects with the calm, elegant Sabaudia signature.',
  'sabaudia-fragrance': 'Discover a fragrance that brings elegance and charm to every moment.',
};

const HERO_SLIDE_COPY = {
  'clarte-bathroom-spray': {
    kicker: 'Transform your bathroom with Clarté Bathroom Spray—crisp, refined air that lingers with quiet luxury.',
    headline1: 'Clarté',
    headline2: 'Bathroom Spray',
    script: 'Live the Elegance',
    ariaLabel: 'Clarté bathroom spray',
  },
};

const TRIO_LABELS = ['Fragrance', 'Deodorant', 'Clarté'];
const HERO_CAROUSEL_SUBTITLE = {
  'sabaudia-fragrance': 'Fragrance',
  'sabaudia-deodorant': 'Deodorant',
  'clarte-bathroom-spray': 'Clarté',
};

const LUX_EASE_OUT = 'expo.out';
const HERO_CAROUSEL_START = 2;

function resolveHeroCopy(product) {
  const custom = HERO_SLIDE_COPY[product?.slug];
  return {
    kicker: custom?.kicker ?? HERO_KICKER[product?.slug] ?? HERO_KICKER['sabaudia-fragrance'],
    headline1: custom?.headline1 ?? heroHeadlineLine1(product),
    headline2: custom?.headline2 ?? heroHeadlineLine2(product),
    script: custom?.script ?? 'Live the Elegance',
    ariaLabel: custom?.ariaLabel ?? 'Sabaudia fragrance',
  };
}

function heroHeadlineLine1(product) {
  if (product?.line === 'clarte') return 'Clarté';
  return 'Sabaudia';
}

function heroHeadlineLine2(product) {
  const name = product?.name ?? '';
  const tail = name.replace(/^(Sabaudia|Clarté)\s+/i, '').toLowerCase();
  if (tail.includes('fragrance')) return 'Fragrance';
  if (tail.includes('deodorant')) return 'Deodorant';
  if (tail.includes('bathroom')) return 'Bathroom Spray';
  if (product?.line === 'clarte') return 'Clarté';
  return 'Sabaudia';
}

function heroCarouselItems() {
  return HERO_SLIDES.map((product) => {
    const name = product?.name ?? 'Product';
    const short = name.replace(/^(Sabaudia|Clarté)\s+/i, '') || name;
    return {
      src: heroProductImage(product),
      alt: name,
      title: short,
      subtitle: HERO_CAROUSEL_SUBTITLE[product?.slug] ?? product?.line,
    };
  });
}

export default function HeroSabaudia() {
  const [i, setI] = useState(HERO_CAROUSEL_START);
  const layoutProduct = HERO_SLIDES[i] ?? HERO_SLIDES[0];
  const copy = resolveHeroCopy(layoutProduct);
  const headlineText = `${copy.headline1} ${copy.headline2}`;
  const lineLabel = LINES.find((l) => l.slug === layoutProduct?.line)?.name ?? 'Sabaudia';
  const heroLayout = heroLayoutForProduct(layoutProduct);
  const bottleColor = HERO_BOTTLE_COLOR[layoutProduct?.slug] ?? '#121212';
  const heroLayoutCssVars = layoutToCssVars(heroLayout);
  const carouselItems = useMemo(() => heroCarouselItems(), []);

  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const carouselRef = useRef(null);
  const headline1Ref = useRef(null);
  const copyLeadRef = useRef(null);
  const copyActionsRef = useRef(null);
  const scriptInnerRef = useRef(null);
  const readyRef = useRef(false);

  const secondaryTextTargets = useCallback(() => (
    [copyLeadRef.current, scriptInnerRef.current].filter(Boolean)
  ), []);

  const syncSlide = useCallback((index) => {
    const product = HERO_SLIDES[index];
    setI(index);
    if (sectionRef.current && product?.slug) {
      sectionRef.current.dataset.activeSlide = product.slug;
    }
  }, []);

  const go = useCallback((next) => {
    if (next === i) return;
    carouselRef.current?.focusIndex(next);
  }, [i]);

  const onCarouselChange = useCallback((index) => {
    syncSlide(index);
  }, [syncSlide]);

  const onCarouselItemClick = useCallback((_item, index) => {
    const product = HERO_SLIDES[index];
    if (product?.slug) window.location.hash = `#/${product.slug}`;
  }, []);

  useLayoutEffect(() => {
    const isFirst = !readyRef.current;
    if (!isFirst) return undefined;

    const tl = gsap.timeline({ defaults: { ease: 'sine.out' } });
    const firstChars = headline1Ref.current?.querySelectorAll('.hero-sabaudia__char');
    if (firstChars?.length) {
      tl.fromTo(
        firstChars,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.025,
          ease: LUX_EASE_OUT,
          clearProps: 'transform,opacity',
        },
        0.12,
      );
    }
    const secondary = secondaryTextTargets();
    if (secondary.length) {
      tl.fromTo(
        secondary,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.85, stagger: 0.07, ease: LUX_EASE_OUT, clearProps: 'transform' },
        0.28,
      );
    }
    readyRef.current = true;
    syncSlide(HERO_CAROUSEL_START);
    return () => { tl.kill(); };
  }, [secondaryTextTargets, syncSlide]);

  return (
    <section
      ref={sectionRef}
      className="hero-sabaudia hero-sabaudia--cinematic hero-sabaudia--single-headline hero-sabaudia--circular"
      style={{
        ...heroLayoutCssVars,
        '--hero-bold-color': bottleColor,
        '--hero-pillar-accent': bottleColor,
      }}
      data-active-slide={layoutProduct?.slug}
      aria-label={copy.ariaLabel}
    >
      <div ref={canvasRef} className="container hero-sabaudia__canvas">
        <div className="hero-sabaudia__stage" aria-hidden="true">
          <div className="hero-sabaudia__stage-vignette" />
          <div className="hero-sabaudia__stage-floor" />
          <div className="hero-sabaudia__stage-pillars">
            <span className="hero-sabaudia__pillar hero-sabaudia__pillar--left" />
            <span className="hero-sabaudia__pillar hero-sabaudia__pillar--center" />
            <span className="hero-sabaudia__pillar hero-sabaudia__pillar--right" />
          </div>
          <div className="hero-sabaudia__stage-glow" />
        </div>

        <div className="hero-sabaudia__layer hero-sabaudia__layer--copy">
          <div className="hero-sabaudia__copy hero-sabaudia__copy--stage-left">
            <p className="hero-sabaudia__stage-hint">Select a product to explore</p>
            <div ref={copyLeadRef} className="hero-sabaudia__copy-lead">
              <p className="hero-sabaudia__kicker">{copy.kicker}</p>
            </div>
            <div ref={copyActionsRef} className="hero-sabaudia__actions hero-sabaudia__actions--stage">
              <a className="btn btn--pill btn--stage" href={`#/${layoutProduct?.slug ?? 'sabaudia-fragrance'}`}>
                Shop now <span aria-hidden="true">→</span>
              </a>
              <a className="btn btn--ghost-pill btn--stage-ghost" href={`#/${layoutProduct?.line ?? 'sabaudia'}`}>
                Explore {lineLabel}
              </a>
            </div>
          </div>
        </div>

        <div className="hero-sabaudia__layer hero-sabaudia__layer--display">
          <div className="hero-sabaudia__display hero-sabaudia__display--single hero-sabaudia__display--masthead">
            <span ref={headline1Ref} className="hero-sabaudia__line hero-sabaudia__line--single hero-sabaudia__line--masthead">
              <span className="hero-sabaudia__headline-mask" aria-hidden="true">
                {headlineText.split('').map((ch, idx) => (
                  <span key={`${ch}-${idx}`} className="hero-sabaudia__char">
                    {ch === ' ' ? '\u00A0' : ch}
                  </span>
                ))}
              </span>
            </span>
          </div>
        </div>

        <div className="hero-sabaudia__layer hero-sabaudia__layer--script">
          <p ref={scriptInnerRef} className="hero-sabaudia__script">{copy.script}</p>
        </div>

        <div className="hero-sabaudia__layer hero-sabaudia__layer--carousel">
          <CircularCarousel
            ref={carouselRef}
            items={carouselItems}
            initialIndex={HERO_CAROUSEL_START}
            preset="cylinder"
            intro="rise"
            cardWidth={520}
            aspectRatio={0.4}
            gap={40}
            curve={1}
            tilt={-10}
            perspective={1750}
            ringSpread={1.55}
            bendTiles={false}
            faceCamera
            scaleBoost={1.32}
            focusScale={0.48}
            objectFit="contain"
            autoplay="step"
            interval={1.3}
            speed={14}
            direction="left"
            fadeColor="#ffffff"
            depthFade={0.22}
            innerShade={1}
            cornerRadius={0}
            showBackfaces={false}
            parallax={0.3}
            stretch={0}
            momentum={0.35}
            snap
            captions={false}
            pauseOnHover
            focusOnClick
            draggable
            carouselAriaLabel="Sabaudia product carousel"
            className="hero-sabaudia__circular-carousel hero-sabaudia__circular-carousel--images-only"
            onChange={onCarouselChange}
            onItemClick={onCarouselItemClick}
          />
        </div>

        <div className="hero-sabaudia__layer hero-sabaudia__layer--dots">
          <div className="hero-sabaudia__trio" aria-hidden="true">
            {TRIO_LABELS.map((label, idx) => (
              <span key={label} className={`hero-sabaudia__trio-item${idx === i ? ' is-on' : ''}`}>
                <span className="hero-sabaudia__trio-mark" />
                <span className="hero-sabaudia__trio-label">{label}</span>
              </span>
            ))}
          </div>
          <div className="hero-sabaudia__dots" role="tablist" aria-label="Products">
            {HERO_SLIDES.map((p, idx) => (
              <button
                key={p.slug}
                type="button"
                role="tab"
                aria-selected={idx === i}
                aria-label={p.name}
                className={idx === i ? 'is-on' : ''}
                onClick={() => go(idx)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}