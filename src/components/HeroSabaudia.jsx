import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import gsap from 'gsap';
import { LINES, PRODUCTS } from '../data/products.js';
import { heroProductImage } from '../lib/heroImages.js';
import { heroLayoutCssVars } from '../lib/heroLayoutStore.js';

const FEATURES = [
  ['✿', 'Long Lasting', 'All-day freshness'],
  ['▤', 'Premium Blend', 'Curated ingredients'],
  ['◌', 'Skin Friendly', 'Gentle on skin'],
  ['◇', 'Modern Luxury', 'A signature touch'],
];

const HERO_SLIDE_ORDER = [
  'sabaudia-fragrance',
  'sabaudia-deodorant',
  'clarte-bathroom-spray',
];

const HERO_BOLD_TONE = {
  'sabaudia-deodorant': '#8b6914',
  'sabaudia-fragrance': '#0a0a0a',
  'clarte-bathroom-spray': '#5c4033',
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
    script: 'Live the Clarity',
    ariaLabel: 'Clarté bathroom spray',
  },
};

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

/** Left companion thumb: always carousel slot 3 (Clarté bathroom). */
function heroCompanionProduct() {
  return HERO_SLIDES[2] ?? HERO_SLIDES[HERO_SLIDES.length - 1];
}

/** Secondary (right) can: next in carousel, except bathroom pairs with deodorant. */
function heroSideProduct(index) {
  const featured = HERO_SLIDES[index];
  if (featured?.slug === 'clarte-bathroom-spray') {
    return HERO_SLIDES.find((p) => p.slug === 'sabaudia-deodorant') ?? HERO_SLIDES[0];
  }
  return HERO_SLIDES[(index + 1) % HERO_SLIDES.length];
}

const GENTLE_EASE = 'sine.inOut';
const PRODUCT_FADE_OUT = 0.58;
const PRODUCT_FADE_IN = 0.95;
const COPY_REVEAL_DURATION = 0.95;

export default function HeroSabaudia() {
  const [i, setI] = useState(0);
  const n = HERO_SLIDES.length;
  const featured = HERO_SLIDES[i] ?? HERO_SLIDES[0];
  const sideProduct = heroSideProduct(i);
  const companionProduct = heroCompanionProduct();
  const copy = resolveHeroCopy(featured);
  const lineLabel = LINES.find((l) => l.slug === featured?.line)?.name ?? 'Sabaudia';
  const headlineLong = copy.headline2.length > 11;
  const boldTone = HERO_BOLD_TONE[featured?.slug] ?? 'var(--color-ink)';

  const sectionRef = useRef(null);
  const mainLayerRef = useRef(null);
  const altLayerRef = useRef(null);
  const mainSprayRef = useRef(null);
  const altSprayRef = useRef(null);
  const headline1Ref = useRef(null);
  const headline2Ref = useRef(null);
  const copyLeadRef = useRef(null);
  const scriptInnerRef = useRef(null);
  const featuresRef = useRef(null);
  const readyRef = useRef(false);
  const animatingRef = useRef(false);
  const skipImageRevealRef = useRef(false);

  const boldLineTargets = useCallback(() => (
    [headline1Ref.current, headline2Ref.current].filter(Boolean)
  ), []);

  const secondaryTextTargets = useCallback(() => (
    [copyLeadRef.current, scriptInnerRef.current].filter(Boolean)
  ), []);

  const revealBoldHeadlines = useCallback(({ delay = 0, onComplete } = {}) => {
    const lines = boldLineTargets();
    if (!lines.length) {
      onComplete?.();
      return;
    }
    gsap.killTweensOf(lines);
    gsap.set(lines, { yPercent: 18, opacity: 0 });
    gsap.to(lines, {
      yPercent: 0,
      opacity: 1,
      duration: COPY_REVEAL_DURATION,
      stagger: 0.09,
      delay,
      ease: 'sine.out',
      clearProps: 'transform,opacity',
      onComplete,
    });
  }, [boldLineTargets]);

  const exitSlideCopy = useCallback((position, timeline) => {
    const lines = boldLineTargets();
    const secondary = secondaryTextTargets();
    const at = position ?? 0;
    timeline.to(
      lines,
      {
        yPercent: -8,
        opacity: 0,
        duration: 0.48,
        stagger: 0.05,
        ease: GENTLE_EASE,
      },
      at,
    );
    timeline.to(
      secondary,
      { opacity: 0, duration: 0.42, ease: GENTLE_EASE },
      at + 0.06,
    );
  }, [boldLineTargets, secondaryTextTargets]);

  const commitSlideIndex = useCallback((nextI, onSwapped) => {
    const lines = boldLineTargets();
    const secondary = secondaryTextTargets();
    gsap.set(lines, { yPercent: -8, opacity: 0 });
    gsap.set(secondary, { opacity: 0 });
    flushSync(() => setI(nextI));
    onSwapped?.();
    requestAnimationFrame(() => {
      revealBoldHeadlines({ delay: 0.02 });
      gsap.to(secondary, {
        opacity: 1,
        duration: 0.65,
        stagger: 0.05,
        delay: 0.1,
        ease: 'sine.out',
      });
    });
  }, [boldLineTargets, secondaryTextTargets, revealBoldHeadlines]);

  const finishAnim = useCallback(() => {
    animatingRef.current = false;
    skipImageRevealRef.current = false;
    const lines = boldLineTargets();
    const secondary = secondaryTextTargets();
    gsap.set(lines, { opacity: 1, clearProps: 'transform' });
    gsap.set(secondary, { opacity: 1 });
    const mainLayer = mainLayerRef.current;
    const altLayer = altLayerRef.current;
    const mainSpray = mainSprayRef.current;
    const altSpray = altSprayRef.current;
    if (mainLayer) gsap.set(mainLayer, { opacity: 1, clearProps: 'zIndex' });
    if (altLayer) gsap.set(altLayer, { opacity: 1, clearProps: 'zIndex' });
    if (mainSpray) gsap.set(mainSpray, { opacity: 1, clearProps: 'transform' });
    if (altSpray) gsap.set(altSpray, { opacity: 1, clearProps: 'transform' });
  }, [boldLineTargets, secondaryTextTargets]);

  const playCarousel = useCallback((_dir, nextI) => {
    const mainLayer = mainLayerRef.current;
    const altLayer = altLayerRef.current;
    const mainSpray = mainSprayRef.current;
    const altSpray = altSprayRef.current;
    if (!mainLayer || !altLayer || !mainSpray || !altSpray) {
      setI(nextI);
      return;
    }

    const lines = boldLineTargets();
    const secondary = secondaryTextTargets();
    const sprays = [mainSpray, altSpray];
    const motion = [...sprays, mainLayer, altLayer, ...lines, ...secondary];
    gsap.killTweensOf(motion);
    animatingRef.current = true;
    skipImageRevealRef.current = true;

    gsap.set(sprays, {
      x: 0,
      y: 0,
      scale: 1,
      rotation: 0,
      transformOrigin: '50% 50%',
    });
    gsap.set([mainLayer, altLayer], { opacity: 1, clearProps: 'zIndex' });

    const revealProducts = () => {
      gsap.fromTo(
        sprays,
        { opacity: 0, scale: 0.98 },
        {
          opacity: 1,
          scale: 1,
          duration: PRODUCT_FADE_IN,
          stagger: 0.08,
          ease: 'sine.out',
          clearProps: 'transform',
          onComplete: finishAnim,
        },
      );
    };

    const swapAt = PRODUCT_FADE_OUT * 0.92;
    const tl = gsap.timeline();
    tl.to(sprays, {
      opacity: 0,
      scale: 0.97,
      duration: PRODUCT_FADE_OUT,
      stagger: 0.04,
      ease: GENTLE_EASE,
    }, 0);
    exitSlideCopy(0.05, tl);
    tl.add(() => {
      gsap.set(sprays, { clearProps: 'transform' });
      commitSlideIndex(nextI, revealProducts);
    }, swapAt);
  }, [
    finishAnim,
    boldLineTargets,
    secondaryTextTargets,
    exitSlideCopy,
    commitSlideIndex,
  ]);

  const go = useCallback((next) => {
    if (next === i || animatingRef.current) return;
    const forward = (next - i + n) % n;
    const dir = forward <= n / 2 ? 1 : -1;
    if (readyRef.current) playCarousel(dir, next);
    else setI(next);
  }, [i, n, playCarousel]);

  const goNext = () => go((i + 1) % n);
  const goPrev = () => go((i - 1 + n) % n);

  useLayoutEffect(() => {
    if (skipImageRevealRef.current) return undefined;

    const mainLayer = mainLayerRef.current;
    const altLayer = altLayerRef.current;
    const lines = boldLineTargets();
    const secondary = secondaryTextTargets();
    const isFirst = !readyRef.current;

    const tl = gsap.timeline({ defaults: { ease: 'sine.out' } });

    const mainSpray = mainSprayRef.current;
    const altSpray = altSprayRef.current;

    if (isFirst && mainSpray && altSpray) {
      tl.fromTo(
        [mainSpray, altSpray],
        { opacity: 0, scale: 0.98 },
        { opacity: 1, scale: 1, duration: 0.95, stagger: 0.1, ease: 'sine.out', clearProps: 'transform' },
        0,
      );
      if (lines.length) {
        tl.fromTo(
          lines,
          { yPercent: 18, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: COPY_REVEAL_DURATION,
            stagger: 0.09,
            ease: 'sine.out',
            clearProps: 'transform,opacity',
          },
          0.12,
        );
      }
      if (secondary.length) {
        tl.fromTo(
          secondary,
          { opacity: 0 },
          { opacity: 1, duration: 0.75, stagger: 0.06, ease: 'sine.out' },
          0.28,
        );
      }
    }

    if (featuresRef.current) {
      tl.fromTo(featuresRef.current, { opacity: isFirst ? 0.85 : 0.7 }, { opacity: 1, duration: 0.5 }, isFirst ? 0.15 : 0.08);
    }

    readyRef.current = true;
    return () => { tl.kill(); };
  }, [i, boldLineTargets, secondaryTextTargets]);

  return (
    <section
      ref={sectionRef}
      className="hero-sabaudia"
      style={{ ...heroLayoutCssVars, '--hero-bold-color': boldTone }}
      aria-label={copy.ariaLabel}
    >
      <div className="hero-sabaudia__silk hero-sabaudia__silk--tl" aria-hidden="true" />
      <div className="hero-sabaudia__silk hero-sabaudia__silk--br" aria-hidden="true" />

      <div className="container hero-sabaudia__canvas">
        <div className="hero-sabaudia__layer hero-sabaudia__layer--copy">
          <div className="hero-sabaudia__copy">
            <div ref={copyLeadRef} className="hero-sabaudia__copy-lead">
              <span className="hero-sabaudia__rule-v" aria-hidden="true" />
              <div className="hero-sabaudia__copy-main">
                <p className="hero-sabaudia__kicker">{copy.kicker}</p>
                <div className="hero-sabaudia__companion">
                  <img
                    src={heroProductImage(companionProduct)}
                    alt={companionProduct?.name ?? ''}
                    draggable={false}
                  />
                </div>
              </div>
            </div>
            <div className="hero-sabaudia__actions">
              <a className="btn btn--pill" href={`#/${featured?.slug ?? 'sabaudia-fragrance'}`}>
                Buy Now <span aria-hidden="true">→</span>
              </a>
              <a className="btn btn--ghost-pill" href={`#/${featured?.line ?? 'sabaudia'}`}>Explore {lineLabel}</a>
            </div>
          </div>
        </div>

        <div className="hero-sabaudia__layer hero-sabaudia__layer--display">
          <div className="hero-sabaudia__display" aria-hidden="true">
            <span ref={headline1Ref} className="hero-sabaudia__line">{copy.headline1}</span>
            <span
              ref={headline2Ref}
              className={`hero-sabaudia__line hero-sabaudia__line--fragrance${headlineLong ? ' hero-sabaudia__line--compact' : ''}`}
            >
              {copy.headline2}
            </span>
          </div>
        </div>

        <div className="hero-sabaudia__layer hero-sabaudia__layer--script">
          <p ref={scriptInnerRef} className="hero-sabaudia__script" aria-hidden="true">{copy.script}</p>
        </div>

        <div ref={mainLayerRef} className="hero-sabaudia__layer hero-sabaudia__layer--main">
          <div ref={mainSprayRef} className="hero-sabaudia__spray">
            <img
              src={heroProductImage(featured)}
              alt={featured?.name ?? 'Sabaudia product'}
              draggable={false}
            />
          </div>
        </div>

        <div ref={altLayerRef} className="hero-sabaudia__layer hero-sabaudia__layer--alt">
          <div ref={altSprayRef} className="hero-sabaudia__spray">
            <img
              src={heroProductImage(sideProduct)}
              alt={sideProduct?.name ?? 'Companion product'}
              draggable={false}
            />
          </div>
        </div>

        <div className="hero-sabaudia__layer hero-sabaudia__layer--arrow-prev">
          <button type="button" className="hero-sabaudia__arrow" aria-label="Previous product" onClick={goPrev}>‹</button>
        </div>

        <div className="hero-sabaudia__layer hero-sabaudia__layer--arrow-next">
          <button type="button" className="hero-sabaudia__arrow" aria-label="Next product" onClick={goNext}>›</button>
        </div>

        <div className="hero-sabaudia__layer hero-sabaudia__layer--dots">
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

      <ul ref={featuresRef} className="container hero-sabaudia__features" id="reviews">
        {FEATURES.map(([icon, title, line]) => (
          <li key={title}>
            <span className="hero-sabaudia__feat-icon" aria-hidden="true">{icon}</span>
            <span>
              <strong>{title}</strong>
              <small>{line}</small>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}