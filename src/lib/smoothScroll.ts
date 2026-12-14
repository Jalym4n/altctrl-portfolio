import type Lenis from "lenis";

/** The page-wide Lenis instance: null before mount and under reduced motion (native scrolling). */
let instance: Lenis | null = null;

export function setLenis(lenis: Lenis | null) {
  instance = lenis;
}

export function getLenis() {
  return instance;
}

/**
 * Scroll to an element through Lenis when available so programmatic scrolls share the same easing.
 * The nav clearance comes from the CSS scroll-padding-top on <html>, which Lenis and native scrolling both honour.
 */
export function scrollToElement(el: HTMLElement, immediate = false) {
  if (instance) instance.scrollTo(el, { immediate });
  else el.scrollIntoView({ behavior: immediate ? "auto" : "smooth", block: "start" });
}
