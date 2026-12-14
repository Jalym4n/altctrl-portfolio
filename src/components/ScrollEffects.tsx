import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * One shared scroll/pointer engine for the kinetic visual system.
 *
 * Declarative hooks (all optional, all CSS-variable driven, no React re-renders):
 *  - [data-scroll="0.75"]  → sets --enter (0→1 as the element's top rises through the
 *                            given fraction of the viewport), --progress (0→1 across its whole
 *                            pass through the viewport) and --exit (0→1 as it scrolls off the top).
 *  - [data-reveal]         → gains .is-revealed once it enters view. Children of
 *                            [data-reveal="stagger"] receive --i for staggered delays.
 *  - [data-velocity]       → receives --velocity (-1…1, smoothed scroll speed).
 *  - [data-page-progress]  → receives --page-progress (0→1 for the document).
 *  - [data-magnetic]       → drifts toward the pointer (fine pointers only).
 *  - [data-tilt]           → 3D tilt toward the pointer (--rx/--ry) plus glare position (--gx/--gy).
 *  - [data-scramble]       → plain-text label decodes from random glyphs when it enters view.
 *  - [data-count]          → leading number counts up from zero when it enters view.
 *  - [data-scroll] also receives --pin (0→1 while a tall section is pinned, for sticky scrollers).
 *
 * Reduced motion: values settle at their resting state and magnetism is disabled.
 */

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const fmt = (v: number) => v.toFixed(4);

export default function ScrollEffects() {
  const { pathname } = useLocation();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tracked = new Set<HTMLElement>();
    const cache = new WeakMap<HTMLElement, Record<string, string>>();
    let velocityTargets: HTMLElement[] = [];
    let progressTargets: HTMLElement[] = [];
    let lastY = window.scrollY;
    let velocity = 0;
    let frame = 0;

    const set = (el: HTMLElement, name: string, value: string) => {
      let values = cache.get(el);
      if (!values) cache.set(el, (values = {}));
      if (values[name] === value) return;
      values[name] = value;
      el.style.setProperty(name, value);
    };

    const measure = (el: HTMLElement, vh: number) => {
      const rect = el.getBoundingClientRect();
      const distance = parseFloat(el.dataset.scroll || "") || 0.75;
      if (reduced) {
        set(el, "--enter", "1");
        set(el, "--progress", "0.5");
        set(el, "--exit", "0");
        set(el, "--pin", "0");
        return;
      }
      // Elements near the end of the page may never rise far enough: finish their entrance at max scroll.
      const topAtEnd = rect.top + (document.documentElement.scrollHeight - vh - window.scrollY);
      const span = Math.max(1, Math.min(vh * distance, vh - topAtEnd));
      set(el, "--enter", fmt(clamp((vh - rect.top) / span)));
      set(el, "--progress", fmt(clamp((vh - rect.top) / (vh + rect.height))));
      set(el, "--exit", fmt(clamp(-rect.top / Math.max(rect.height, 1))));
      set(el, "--pin", fmt(clamp(-rect.top / Math.max(rect.height - vh, 1))));
    };

    const visibility = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const el = entry.target as HTMLElement;
        if (entry.isIntersecting) tracked.add(el);
        else { measure(el, window.innerHeight); tracked.delete(el); }
      }
      schedule();
    }, { rootMargin: "25% 0px 25% 0px" });

    const timers = new Set<number>();
    const reveals = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.classList.add("is-revealed");
        if (el.hasAttribute("data-scramble")) scramble(el);
        if (el.hasAttribute("data-count")) countUp(el);
        reveals.unobserve(el);
      }
      // The root extends far above the viewport, so content the reader jumped past
      // (anchor links, restored scroll) settles instead of staying hidden.
    }, { threshold: 0.12, rootMargin: "100000px 0px -6% 0px" });

    const GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789/#*<>_";
    function scramble(el: HTMLElement) {
      const final = el.textContent ?? "";
      if (!final.trim()) return;
      el.setAttribute("aria-label", final);
      const start = performance.now();
      const duration = 380 + final.length * 22;
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const settled = Math.floor(final.length * t);
        el.textContent = final.slice(0, settled) + Array.from(final.slice(settled), ch => (ch === " " ? " " : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join("");
        if (t < 1) timers.add(requestAnimationFrame(step));
        else { el.textContent = final; el.removeAttribute("aria-label"); }
      };
      timers.add(requestAnimationFrame(step));
    }

    function countUp(el: HTMLElement) {
      const final = el.textContent ?? "";
      const match = final.match(/^(\D*)(\d+)(.*)$/s);
      if (!match) return;
      const [, prefix, digits, suffix] = match;
      const end = parseInt(digits, 10);
      el.setAttribute("aria-label", final);
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / 1400);
        el.textContent = `${prefix}${Math.round(end * (1 - Math.pow(1 - t, 4)))}${suffix}`;
        if (t < 1) timers.add(requestAnimationFrame(step));
        else { el.textContent = final; el.removeAttribute("aria-label"); }
      };
      timers.add(requestAnimationFrame(step));
    }

    const observed = new WeakSet<Element>();
    const scan = () => {
      document.querySelectorAll<HTMLElement>("[data-scroll]").forEach(el => {
        if (observed.has(el)) return;
        observed.add(el);
        measure(el, window.innerHeight);
        visibility.observe(el);
      });
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-revealed), [data-scramble], [data-count]").forEach(el => {
        if (observed.has(el)) return;
        observed.add(el);
        if (el.dataset.reveal === "stagger") Array.from(el.children).forEach((child, i) => (child as HTMLElement).style.setProperty("--i", String(i)));
        if (el.dataset.reveal === "words") el.querySelectorAll<HTMLElement>(".word-inner").forEach((word, i) => word.style.setProperty("--w", String(i)));
        if (reduced) el.classList.add("is-revealed");
        else reveals.observe(el);
      });
      velocityTargets = Array.from(document.querySelectorAll<HTMLElement>("[data-velocity]"));
      progressTargets = Array.from(document.querySelectorAll<HTMLElement>("[data-page-progress]"));
      schedule();
    };

    const tick = () => {
      frame = 0;
      const vh = window.innerHeight;
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;
      velocity += (clamp(delta / 60, -1, 1) - velocity) * 0.18;
      if (Math.abs(velocity) < 0.001) velocity = 0;
      tracked.forEach(el => measure(el, vh));
      const max = document.documentElement.scrollHeight - vh;
      const pageProgress = fmt(max > 0 ? clamp(y / max) : 0);
      progressTargets.forEach(el => set(el, "--page-progress", pageProgress));
      const v = reduced ? "0" : fmt(velocity);
      velocityTargets.forEach(el => set(el, "--velocity", v));
      if (velocity !== 0) schedule();
    };

    function schedule() {
      if (!frame) frame = requestAnimationFrame(tick);
    }

    // Magnetic elements: translate toward the pointer while hovered.
    const fine = window.matchMedia("(pointer: fine)").matches;
    let magnet: HTMLElement | null = null;
    const release = () => {
      if (!magnet) return;
      magnet.style.setProperty("--mag-x", "0px");
      magnet.style.setProperty("--mag-y", "0px");
      magnet = null;
    };
    let tilted: HTMLElement | null = null;
    const untilt = () => {
      if (!tilted) return;
      tilted.style.setProperty("--rx", "0deg");
      tilted.style.setProperty("--ry", "0deg");
      tilted = null;
    };
    const onTilt = (event: PointerEvent) => {
      const card = (event.target as Element | null)?.closest?.<HTMLElement>("[data-tilt]") ?? null;
      if (card !== tilted) untilt();
      if (!card) return;
      tilted = card;
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const strength = parseFloat(card.dataset.tilt || "") || 1;
      card.style.setProperty("--ry", `${((x - 0.5) * 9 * strength).toFixed(2)}deg`);
      card.style.setProperty("--rx", `${((0.5 - y) * 7 * strength).toFixed(2)}deg`);
      card.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
      card.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
    };
    const onPointer = (event: PointerEvent) => {
      onTilt(event);
      const target = (event.target as Element | null)?.closest?.<HTMLElement>("[data-magnetic]") ?? null;
      if (target !== magnet) release();
      if (!target) return;
      magnet = target;
      const rect = target.getBoundingClientRect();
      const strength = parseFloat(target.dataset.magnetic || "") || 0.3;
      target.style.setProperty("--mag-x", `${((event.clientX - rect.left - rect.width / 2) * strength).toFixed(1)}px`);
      target.style.setProperty("--mag-y", `${((event.clientY - rect.top - rect.height / 2) * strength).toFixed(1)}px`);
    };

    let scanTimer = 0;
    const mutations = new MutationObserver(() => {
      window.clearTimeout(scanTimer);
      scanTimer = window.setTimeout(scan, 60);
    });
    mutations.observe(document.body, { childList: true, subtree: true });
    scan();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    if (fine && !reduced) {
      document.addEventListener("pointermove", onPointer, { passive: true });
      document.addEventListener("pointerleave", release);
      document.addEventListener("pointerleave", untilt);
    }

    return () => {
      cancelAnimationFrame(frame);
      timers.forEach(id => cancelAnimationFrame(id));
      window.clearTimeout(scanTimer);
      visibility.disconnect();
      reveals.disconnect();
      mutations.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("pointermove", onPointer);
      document.removeEventListener("pointerleave", release);
      document.removeEventListener("pointerleave", untilt);
    };
  }, [pathname]);

  return null;
}
