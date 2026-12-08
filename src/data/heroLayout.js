// Cinematic stage — three bottles (prev · center · next), Foot Locker–style depth.
export const HERO_LAYOUT_CINEMATIC = {
  canvasHeight: 100,
  copy: { x: 5, y: 74, w: 20 },
  display: { x: 50, y: 9, w: 96, fontSize: 8.75 },
  script: { x: 50, y: 94, fontSize: 2.65, rotate: 0 },
  main: { x: 50, y: 41, w: 36, rotate: 0 },
  companion: { x: 21, y: 53, w: 15.5, rotate: -6 },
  alt: { x: 79, y: 53, w: 15.5, rotate: 6 },
  arrowPrev: { x: 4, y: 50 },
  arrowNext: { x: 96, y: 50 },
  dots: { x: 88, y: 84 },
};

/** @deprecated kept for tooling; hero uses cinematic layout for all slides. */
export const HERO_LAYOUT_LG = HERO_LAYOUT_CINEMATIC;
export const HERO_LAYOUT_CLARTE = HERO_LAYOUT_CINEMATIC;

export function heroLayoutForProduct() {
  return HERO_LAYOUT_CINEMATIC;
}