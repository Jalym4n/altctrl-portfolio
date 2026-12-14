/*
 * Scroll-driven morph targets for the particle scenes. Kept free of three.js so pages can pass them
 * to lazy scenes without pulling the renderer into the main bundle.
 */

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);

/** How far the hero containing this canvas has scrolled off the top (0 at rest → 1 gone). */
export function heroExit(canvas: HTMLCanvasElement) {
  const hero = canvas.closest("[data-hero]") ?? canvas;
  const rect = hero.getBoundingClientRect();
  return clamp01(-rect.top / Math.max(rect.height, 1));
}

/** Assemble from the cloud on load, dissolve back into it as the hero scrolls away. */
export const assembleThenDissolve = (since: number, canvas: HTMLCanvasElement) => ease(since / 1.8) * (1 - clamp01(heroExit(canvas) * 1.5));

