import { HERO_LAYOUT_LG } from '../data/heroLayout.js';

export function layoutToCssVars(layout) {
  return {
    '--hero-canvas-h': `${layout.canvasHeight}rem`,
    '--hero-copy-x': `${layout.copy.x}%`,
    '--hero-copy-y': `${layout.copy.y}%`,
    '--hero-copy-w': `${layout.copy.w}rem`,
    '--hero-display-x': `${layout.display.x}%`,
    '--hero-display-y': `${layout.display.y}%`,
    '--hero-display-w': `${layout.display.w}rem`,
    '--hero-display-fs': `${layout.display.fontSize}rem`,
    '--hero-script-x': `${layout.script.x}%`,
    '--hero-script-y': `${layout.script.y}%`,
    '--hero-script-fs': `${layout.script.fontSize}rem`,
    '--hero-script-rotate': `${layout.script.rotate}deg`,
    '--hero-main-x': `${layout.main.x}%`,
    '--hero-main-y': `${layout.main.y}%`,
    '--hero-main-w': `${layout.main.w}rem`,
    '--hero-main-rotate': `${layout.main.rotate}deg`,
    '--hero-alt-x': `${layout.alt.x}%`,
    '--hero-alt-y': `${layout.alt.y}%`,
    '--hero-alt-w': `${layout.alt.w}rem`,
    '--hero-alt-rotate': `${layout.alt.rotate}deg`,
    '--hero-arrow-prev-x': `${layout.arrowPrev.x}%`,
    '--hero-arrow-prev-y': `${layout.arrowPrev.y}%`,
    '--hero-arrow-next-x': `${layout.arrowNext.x}%`,
    '--hero-arrow-next-y': `${layout.arrowNext.y}%`,
    '--hero-dots-x': `${layout.dots.x}%`,
    '--hero-dots-y': `${layout.dots.y}%`,
    ...(layout.companion
      ? {
          '--hero-companion-x': `${layout.companion.x}%`,
          '--hero-companion-y': `${layout.companion.y}%`,
          '--hero-companion-w': `${layout.companion.w}rem`,
          '--hero-companion-rotate': `${layout.companion.rotate}deg`,
        }
      : {}),
  };
}

export const heroLayoutCssVars = layoutToCssVars(HERO_LAYOUT_LG);