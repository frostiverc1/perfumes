// Large-screen hero positions (% of .hero-sabaudia__canvas).
export const HERO_LAYOUT_LG = {
  canvasHeight: 48,
  copy: { x: 4.2, y: 62, w: 18.75 },
  display: { x: 50, y: 13.5, w: 96, fontSize: 8.15 },
  script: { x: 52, y: 73.5, fontSize: 3.75, rotate: -3.5 },
  main: { x: 52, y: 54, w: 26.5, rotate: 24 },
  alt: { x: 90.5, y: 28, w: 9.25, rotate: 20 },
  arrowPrev: { x: -1.16, y: 51.38 },
  arrowNext: { x: 92.5, y: 50 },
  dots: { x: 67, y: 82 },
};

/** Clarté bathroom hero — matched to design reference (single headline line). */
export const HERO_LAYOUT_CLARTE = {
  canvasHeight: 50,
  copy: { x: 4.2, y: 62, w: 18.75 },
  display: { x: 50, y: 13.5, w: 96, fontSize: 8.15 },
  script: { x: 52, y: 73.5, fontSize: 3.75, rotate: -3.5 },
  main: { x: 52, y: 54, w: 26.5, rotate: -20 },
  alt: { x: 90.5, y: 28, w: 9.25, rotate: -17 },
  companion: { x: 10.5, y: 34, w: 8.5, rotate: 11 },
  arrowPrev: { x: 0.5, y: 52 },
  arrowNext: { x: 93, y: 52 },
  dots: { x: 67, y: 82 },
};

export function heroLayoutForProduct(product) {
  if (product?.slug === 'clarte-bathroom-spray') return HERO_LAYOUT_CLARTE;
  return HERO_LAYOUT_LG;
}