import { HERO_LAYOUT_CINEMATIC } from '../data/heroLayout.js';
import { applyTiltRest } from './heroTiltRest.js';

const MOVE_DURATION = 0.88;
const FADE_OUT = 0.36;
const ENTER_DURATION = 0.7;
const DRIFT_EASE = 'power1.inOut';
const ENTER_EASE = 'power1.out';

const LAYER_ROTATE = {
  companion: HERO_LAYOUT_CINEMATIC.companion.rotate ?? 0,
  main: HERO_LAYOUT_CINEMATIC.main.rotate ?? 0,
  alt: HERO_LAYOUT_CINEMATIC.alt.rotate ?? 0,
};

function measureCenter(el, canvasRect) {
  if (!el) return { x: 0, y: 0 };
  const r = el.getBoundingClientRect();
  return {
    x: r.left + r.width / 2 - canvasRect.left,
    y: r.top + r.height / 2 - canvasRect.top,
  };
}

export function measureStageSlots(canvas, companionLayer, mainLayer, altLayer) {
  const rect = canvas.getBoundingClientRect();
  return {
    rect,
    left: measureCenter(companionLayer, rect),
    center: measureCenter(mainLayer, rect),
    right: measureCenter(altLayer, rect),
  };
}

function offsetTo(from, to) {
  return { x: to.x - from.x, y: to.y - from.y };
}

function sideScaleRatio(companionLayer, mainLayer) {
  const cw = companionLayer?.getBoundingClientRect().width || 1;
  const mw = mainLayer?.getBoundingClientRect().width || 1;
  return Math.min(1, cw / mw);
}

function bindLayer(gsap, layer, rotation) {
  if (!layer) return;
  gsap.set(layer, {
    xPercent: -50,
    yPercent: -50,
    rotation,
    x: 0,
    y: 0,
    scale: 1,
    opacity: 1,
    transformOrigin: '50% 50%',
    force3D: true,
  });
}

function resetSpray(gsap, spray) {
  if (!spray) return;
  gsap.set(spray, { x: 0, y: 0, scale: 1, opacity: 1, transformOrigin: '50% 58%', force3D: true });
}

export function playOrbitalStageTransition({
  gsap,
  dir,
  targets,
  commitSlide,
  onComplete,
}) {
  const {
    canvas,
    companionLayer,
    mainLayer,
    altLayer,
    companionSpray,
    mainSpray,
    altSpray,
    companionTilt,
    mainTilt,
    altTilt,
    fxShadow,
  } = targets;

  const slots = measureStageSlots(canvas, companionLayer, mainLayer, altLayer);
  const layers = [companionLayer, mainLayer, altLayer].filter(Boolean);
  const sprays = [companionSpray, mainSpray, altSpray].filter(Boolean);
  const tilts = [companionTilt, mainTilt, altTilt].filter(Boolean);
  const sideScale = sideScaleRatio(companionLayer, mainLayer);
  const centerScaleFromSide = sideScale > 0 ? 1 / sideScale : 1;

  gsap.killTweensOf([...layers, ...sprays, ...tilts, fxShadow].filter(Boolean));

  bindLayer(gsap, companionLayer, LAYER_ROTATE.companion);
  bindLayer(gsap, mainLayer, LAYER_ROTATE.main);
  bindLayer(gsap, altLayer, LAYER_ROTATE.alt);
  sprays.forEach((s) => resetSpray(gsap, s));

  const toLeft = offsetTo(slots.center, slots.left);
  const toCenterFromRight = offsetTo(slots.right, slots.center);
  const toRight = offsetTo(slots.center, slots.right);
  const toCenterFromLeft = offsetTo(slots.left, slots.center);
  const enterRightX = Math.max(40, -toCenterFromRight.x + slots.rect.width * 0.1);
  const enterLeftX = Math.min(-40, -toCenterFromLeft.x - slots.rect.width * 0.1);

  const tl = gsap.timeline({ onComplete });

  const finishSlots = () => {
    bindLayer(gsap, companionLayer, LAYER_ROTATE.companion);
    bindLayer(gsap, mainLayer, LAYER_ROTATE.main);
    bindLayer(gsap, altLayer, LAYER_ROTATE.alt);
    sprays.forEach((s) => resetSpray(gsap, s));
  };

  if (dir === 1) {
    tl.to(companionLayer, {
      opacity: 0,
      duration: FADE_OUT,
      ease: 'power1.out',
    }, 0);

    tl.to(mainLayer, {
      x: toLeft.x,
      y: toLeft.y,
      duration: MOVE_DURATION,
      ease: DRIFT_EASE,
    }, 0);

    tl.to(mainSpray, {
      scale: sideScale,
      duration: MOVE_DURATION,
      ease: DRIFT_EASE,
    }, 0);

    tl.to(altLayer, {
      x: toCenterFromRight.x,
      y: toCenterFromRight.y,
      duration: MOVE_DURATION,
      ease: DRIFT_EASE,
    }, 0);

    tl.to(altSpray, {
      scale: centerScaleFromSide,
      duration: MOVE_DURATION,
      ease: DRIFT_EASE,
    }, 0);

    const handoff = MOVE_DURATION;
    tl.add(() => {
      commitSlide();
      bindLayer(gsap, mainLayer, LAYER_ROTATE.main);
      bindLayer(gsap, companionLayer, LAYER_ROTATE.companion);
      resetSpray(gsap, mainSpray);
      resetSpray(gsap, companionSpray);
      gsap.set(companionLayer, { opacity: 1 });
      gsap.set(altLayer, { x: enterRightX, y: 0, opacity: 1 });
      resetSpray(gsap, altSpray);
      applyTiltRest(gsap, companionTilt, 'companion');
      applyTiltRest(gsap, mainTilt, 'main');
      applyTiltRest(gsap, altTilt, 'alt');
    }, handoff);

    tl.to(altLayer, {
      x: 0,
      y: 0,
      duration: ENTER_DURATION,
      ease: ENTER_EASE,
    }, handoff);
  } else {
    tl.to(altLayer, {
      opacity: 0,
      duration: FADE_OUT,
      ease: 'power1.out',
    }, 0);

    tl.to(mainLayer, {
      x: toRight.x,
      y: toRight.y,
      duration: MOVE_DURATION,
      ease: DRIFT_EASE,
    }, 0);

    tl.to(mainSpray, {
      scale: sideScale,
      duration: MOVE_DURATION,
      ease: DRIFT_EASE,
    }, 0);

    tl.to(companionLayer, {
      x: toCenterFromLeft.x,
      y: toCenterFromLeft.y,
      duration: MOVE_DURATION,
      ease: DRIFT_EASE,
    }, 0);

    tl.to(companionSpray, {
      scale: centerScaleFromSide,
      duration: MOVE_DURATION,
      ease: DRIFT_EASE,
    }, 0);

    const handoff = MOVE_DURATION;
    tl.add(() => {
      commitSlide();
      bindLayer(gsap, mainLayer, LAYER_ROTATE.main);
      bindLayer(gsap, altLayer, LAYER_ROTATE.alt);
      resetSpray(gsap, mainSpray);
      resetSpray(gsap, altSpray);
      gsap.set(altLayer, { opacity: 1 });
      gsap.set(companionLayer, { x: enterLeftX, y: 0, opacity: 1 });
      resetSpray(gsap, companionSpray);
      applyTiltRest(gsap, companionTilt, 'companion');
      applyTiltRest(gsap, mainTilt, 'main');
      applyTiltRest(gsap, altTilt, 'alt');
    }, handoff);

    tl.to(companionLayer, {
      x: 0,
      y: 0,
      duration: ENTER_DURATION,
      ease: ENTER_EASE,
    }, handoff);
  }

  tl.add(finishSlots);

  return tl;
}