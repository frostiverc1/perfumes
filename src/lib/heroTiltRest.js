/** Canonical idle rest angles (match design); GSAP owns tilt — not CSS transform. */
export const HERO_TILT_REST = {
  main: { rotateX: 2, rotateY: 0 },
  alt: { rotateX: 5, rotateY: -24 },
  companion: { rotateX: 5, rotateY: 24 },
};

export function applyTiltRest(gsap, el, kind) {
  if (!el || !gsap) return;
  const rest = HERO_TILT_REST[kind];
  if (!rest) return;
  gsap.set(el, {
    rotateX: rest.rotateX,
    rotateY: rest.rotateY,
    rotateZ: 0,
    z: 0,
    y: 0,
    transformPerspective: 1200,
    force3D: true,
  });
}