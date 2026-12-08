import { HERO_TILT_REST } from './heroTiltRest.js';

const LUX_IN = 'power3.out';
const LUX_IO = 'power2.inOut';
const LUX_OUT = 'power2.in';

export const HERO_TRANSITION_MS = 1350;

const TILT_PERSPECTIVE = 1200;

const SLIDE_ENTER = {
  'sabaudia-fragrance': 'dramatic',
  'sabaudia-deodorant': 'float',
  'clarte-bathroom-spray': 'glass',
};

export function headlineCharNodes(root) {
  if (!root) return [];
  return [...root.querySelectorAll('.hero-sabaudia__char')];
}

function applyPreEnterStates(gsap, {
  mainSpray,
  altSpray,
  mainTilt,
  altTilt,
  enterKind,
  dir,
  enterFromX,
  mobile,
  headlineRoot,
  copyLead,
  scriptEl,
  copyDetails,
  glassShine,
  sectionEl,
}) {
  const enter = enterKind;

  if (mainSpray) {
    gsap.set(mainSpray, {
      opacity: 0,
      visibility: 'visible',
      transformOrigin: '50% 50%',
      force3D: true,
    });
  }
  if (altSpray) {
    gsap.set(altSpray, {
      opacity: 0,
      x: enterFromX * 0.45,
      scale: 0.82,
      force3D: true,
    });
  }

  if (enter === 'dramatic') {
    if (mainSpray) {
      gsap.set(mainSpray, {
        x: enterFromX,
        y: 0,
        scale: 0.78,
        rotation: dir === 1 ? -16 : 16,
      });
    }
    if (mainTilt) {
      const r = HERO_TILT_REST.main;
      gsap.set(mainTilt, {
        rotateY: r.rotateY + (dir === 1 ? -36 : 36),
        rotateX: r.rotateX + 5,
        z: 20,
        y: 0,
        rotateZ: 0,
        transformPerspective: TILT_PERSPECTIVE,
        force3D: true,
      });
    }
  } else if (enter === 'float') {
    if (mainSpray) {
      gsap.set(mainSpray, {
        x: 0,
        y: mobile ? 70 : 100,
        scale: 0.86,
        rotation: 0,
      });
    }
    if (mainTilt) {
      const r = HERO_TILT_REST.main;
      gsap.set(mainTilt, {
        y: 30,
        rotateX: r.rotateX - 12,
        rotateY: r.rotateY,
        rotateZ: 0,
        z: 0,
        force3D: true,
      });
    }
  } else if (enter === 'glass') {
    if (mainSpray) {
      gsap.set(mainSpray, {
        x: 0,
        y: 0,
        scaleY: 0,
        scaleX: 1,
        rotation: 0,
        transformOrigin: '50% 100%',
        opacity: 0.85,
      });
    }
    if (mainTilt) {
      const r = HERO_TILT_REST.main;
      gsap.set(mainTilt, {
        rotateZ: -8,
        rotateY: r.rotateY + 16,
        rotateX: r.rotateX,
        y: 0,
        z: 0,
        force3D: true,
      });
    }
  }

  if (altTilt) {
    const ar = HERO_TILT_REST.alt;
    gsap.set(altTilt, {
      rotateX: ar.rotateX,
      rotateY: ar.rotateY + (dir === 1 ? -10 : 10),
      rotateZ: 0,
      z: 0,
      y: 0,
      force3D: true,
    });
  }

  const charsIn = headlineCharNodes(headlineRoot);
  if (charsIn.length) gsap.set(charsIn, { yPercent: 110, opacity: 0 });
  if (copyLead) gsap.set(copyLead, { opacity: 0, x: enter === 'float' ? -36 : 0, y: 0 });
  if (scriptEl) gsap.set(scriptEl, { opacity: 0, y: 10, filter: 'blur(4px)' });
  if (copyDetails?.length) gsap.set(copyDetails, { opacity: 0, y: 12 });
  if (glassShine) gsap.set(glassShine, { xPercent: -120, opacity: 0 });
}

export function resetFx(gsap, fx) {
  if (!fx) return;
  const { sweep, ripple, ivory, shadow } = fx;
  if (sweep) gsap.set(sweep, { xPercent: -120, opacity: 0, scaleX: 1 });
  if (ripple) gsap.set(ripple, { scale: 0.2, opacity: 0 });
  if (ivory) gsap.set(ivory, { opacity: 0 });
  if (shadow) gsap.set(shadow, { scale: 0.65, opacity: 0 });
}

export function playHeroCarouselTransition({
  gsap,
  dir,
  fromIndex,
  toIndex,
  slides,
  targets,
  fx,
  commitSlide,
  onComplete,
}) {
  const {
    mainSpray,
    altSpray,
    mainTilt,
    altTilt,
    getCompanionTilt,
    headlineRoot,
    copyLead,
    scriptEl,
    sectionEl,
    glassShine,
    copyDetails,
  } = targets;

  const toSlug = slides[toIndex]?.slug;
  const enterKind = SLIDE_ENTER[toSlug] ?? 'dramatic';
  const mobile = typeof window !== 'undefined' && window.innerWidth < 1024;
  const enterFromX = dir === 1 ? (mobile ? 64 : 110) : (mobile ? -64 : -110);

  const killables = [
    mainSpray, altSpray, mainTilt, altTilt,
    headlineRoot, copyLead, scriptEl, glassShine,
    ...(copyDetails ?? []),
    fx?.sweep, fx?.ripple, fx?.ivory, fx?.shadow,
  ].filter(Boolean);
  gsap.killTweensOf(killables);

  resetFx(gsap, fx);
  const tl = gsap.timeline({
    defaults: { ease: LUX_IO },
    onComplete,
  });

  const getChars = () => headlineCharNodes(headlineRoot);

  /* —— 1. Exit current product —— */
  tl.to(mainSpray, {
    rotation: dir === 1 ? 18 : -18,
    scale: 1.06,
    y: -12,
    opacity: 0,
    duration: 0.52,
    ease: LUX_OUT,
  }, 0.06);

  if (mainTilt) {
    const r = HERO_TILT_REST.main;
    tl.to(mainTilt, {
      rotateY: r.rotateY + (dir === 1 ? 22 : -22),
      rotateX: r.rotateX - 8,
      z: 48,
      duration: 0.55,
      ease: LUX_OUT,
      force3D: true,
      transformPerspective: TILT_PERSPECTIVE,
    }, 0);
  }

  if (fx?.shadow) {
    tl.fromTo(fx.shadow, { scale: 0.7, opacity: 0.35 }, {
      scale: 1.45,
      opacity: 0,
      duration: 0.62,
      ease: LUX_OUT,
    }, 0.08);
  }

  tl.to(altSpray, { opacity: 0, scale: 0.92, duration: 0.45 }, 0.1);

  const charsOut = getChars();
  if (charsOut.length) {
    tl.to(charsOut, {
      yPercent: dir === 1 ? -115 : 115,
      opacity: 0,
      duration: 0.42,
      stagger: { each: 0.012, from: dir === 1 ? 'start' : 'end' },
      ease: LUX_OUT,
    }, 0.04);
  }

  if (copyLead) {
    tl.to(copyLead, { opacity: 0, y: dir === 1 ? -10 : 10, duration: 0.42 }, 0.06);
  }
  if (scriptEl) {
    tl.to(scriptEl, { opacity: 0, duration: 0.35 }, 0.08);
  }
  const leavingCompanion = targets.getCompanionTilt?.();
  if (leavingCompanion) {
    tl.to(leavingCompanion, { opacity: 0, y: -18, duration: 0.4 }, 0.05);
  }

  /* —— 2. Background transformation —— */
  if (fx?.sweep) {
    tl.fromTo(fx.sweep, {
      xPercent: dir === 1 ? -110 : 110,
      opacity: 0,
    }, {
      xPercent: dir === 1 ? 110 : -110,
      opacity: 0.55,
      duration: 0.75,
      ease: LUX_IO,
    }, 0.18);
  }

  const swapAt = 0.5;
  tl.add(() => {
    commitSlide();
    applyPreEnterStates(gsap, {
      mainSpray,
      altSpray,
      mainTilt,
      altTilt,
      enterKind,
      dir,
      enterFromX,
      mobile,
      headlineRoot,
      copyLead,
      scriptEl,
      copyDetails,
      glassShine,
      sectionEl,
    });
  }, swapAt);

  if (enterKind === 'dramatic') {
    tl.to(mainSpray, {
      x: 0,
      y: 0,
      scale: 1,
      opacity: 1,
      rotation: 0,
      duration: 0.78,
      ease: LUX_IN,
      force3D: true,
    }, swapAt + 0.04);

    if (mainTilt) {
      const r = HERO_TILT_REST.main;
      tl.to(mainTilt, {
        rotateY: r.rotateY,
        rotateX: r.rotateX,
        z: 0,
        duration: 0.82,
        ease: LUX_IN,
        force3D: true,
      }, swapAt + 0.06);
    }

    if (fx?.shadow) {
      tl.fromTo(fx.shadow, { scale: 0.4, opacity: 0 }, {
        scale: 1,
        opacity: 0.42,
        duration: 0.7,
        ease: LUX_IN,
      }, swapAt + 0.12);
    }
  }

  if (enterKind === 'float') {
    if (fx?.ripple) {
      tl.fromTo(fx.ripple, { scale: 0.15, opacity: 0.45 }, {
        scale: 2.8,
        opacity: 0,
        duration: 0.95,
        ease: LUX_OUT,
      }, swapAt + 0.02);
    }

    tl.to(mainSpray, {
      y: 0,
      scale: 1,
      opacity: 1,
      duration: 0.82,
      ease: LUX_IN,
      force3D: true,
    }, swapAt + 0.1);

    if (mainTilt) {
      const r = HERO_TILT_REST.main;
      tl.to(mainTilt, {
        y: 0,
        rotateX: r.rotateX,
        rotateY: r.rotateY,
        duration: 0.88,
        ease: LUX_IN,
        force3D: true,
      }, swapAt + 0.12);
    }
  }

  if (enterKind === 'glass') {
    if (fx?.ivory) {
      tl.to(fx.ivory, { opacity: 1, duration: 0.55, ease: LUX_IO }, swapAt + 0.04);
    }

    tl.to(mainSpray, {
      scaleY: 1,
      opacity: 1,
      duration: 0.72,
      ease: LUX_IN,
      force3D: true,
    }, swapAt + 0.12);

    if (mainTilt) {
      const r = HERO_TILT_REST.main;
      tl.to(mainTilt, {
        rotateZ: 0,
        rotateY: r.rotateY,
        rotateX: r.rotateX,
        duration: 0.78,
        ease: LUX_IN,
        force3D: true,
      }, swapAt + 0.24);
    }

    if (glassShine) {
      tl.fromTo(glassShine, { xPercent: -130, opacity: 0 }, {
        xPercent: 140,
        opacity: 0.85,
        duration: 0.85,
        ease: LUX_IO,
      }, swapAt + 0.35);
    }
  }

  tl.to(altSpray, {
    x: 0,
    opacity: 1,
    scale: 1,
    duration: 0.68,
    ease: LUX_IN,
    force3D: true,
  }, swapAt + 0.24);

  if (altTilt) {
    const ar = HERO_TILT_REST.alt;
    tl.to(altTilt, {
      rotateX: ar.rotateX,
      rotateY: ar.rotateY,
      duration: 0.68,
      ease: LUX_IN,
      force3D: true,
    }, swapAt + 0.24);
  }

  const charStagger = enterKind === 'dramatic' ? 0.028 : 0.018;
  tl.add(() => {
    const charsIn = headlineCharNodes(headlineRoot);
    if (!charsIn.length) return;
    gsap.to(charsIn, {
      yPercent: 0,
      opacity: 1,
      duration: 0.55,
      stagger: charStagger,
      ease: LUX_IN,
      clearProps: 'transform,opacity',
    });
  }, swapAt + (enterKind === 'float' ? 0.2 : 0.28));

  if (enterKind === 'float' && copyLead) {
    tl.to(copyLead, {
      x: 0,
      opacity: 1,
      duration: 0.62,
      ease: LUX_IN,
    }, swapAt + 0.28);
  } else if (copyLead) {
    tl.to(copyLead, { opacity: 1, y: 0, duration: 0.5, ease: LUX_IN }, swapAt + 0.42);
  }

  if (copyDetails?.length && enterKind === 'float') {
    tl.to(copyDetails, {
      opacity: 1,
      y: 0,
      duration: 0.48,
      stagger: 0.08,
      ease: LUX_IN,
      clearProps: 'transform',
    }, swapAt + 0.38);
  } else if (copyDetails?.length) {
    tl.to(copyDetails, {
      opacity: 1,
      y: 0,
      duration: 0.45,
      stagger: 0.05,
      ease: LUX_IN,
      clearProps: 'transform',
    }, swapAt + 0.46);
  }

  if (scriptEl) {
    const scriptAt = enterKind === 'glass' ? swapAt + 0.52 : swapAt + 0.48;
    tl.fromTo(scriptEl, { opacity: 0, y: 10, filter: 'blur(4px)' }, {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: enterKind === 'glass' ? 0.72 : 0.55,
      ease: LUX_IN,
      clearProps: 'filter',
    }, scriptAt);
  }

  if (enterKind === 'glass') {
    tl.add(() => {
      const companionTilt = getCompanionTilt?.();
      if (!companionTilt) return;
      gsap.fromTo(companionTilt, { opacity: 0, y: 16 }, {
        opacity: 1,
        y: 0,
        duration: 0.55,
        ease: LUX_IN,
      });
    }, swapAt + 0.4);
  }

  return tl;
}