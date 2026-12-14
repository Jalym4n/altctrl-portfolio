import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { getLenis, setLenis } from "@/lib/smoothScroll";
import { useReducedMotion } from "@/hooks/useMotionPreferences";

/** Inertia scrolling for the whole site; nested scrollers, dialogs and popovers keep native scrolling. */
export default function SmoothScroll() {
  const { pathname, hash } = useLocation();
  const firstRender = useRef(true);
  const reduced = useReducedMotion();

  useEffect(() => {
    // Reduced motion keeps the browser's own scrolling, without inertia.
    if (reduced) return;
    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.95,
      autoRaf: true,
      anchors: true,
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
      prevent: node => Boolean(node.closest?.("[data-lenis-prevent], [role='dialog'], [role='listbox'], [data-radix-popper-content-wrapper]")),
    });
    setLenis(lenis);
    return () => { lenis.destroy(); setLenis(null); };
  }, [reduced]);

  // New route: start at the top (or at the linked section), without animating through the old page.
  useEffect(() => {
    const lenis = getLenis();
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target) {
      firstRender.current = false;
      requestAnimationFrame(() => (lenis ? lenis.scrollTo(target, { immediate: true }) : target.scrollIntoView()));
      return;
    }
    // Keep the browser's restored position on a reload; reset only on in-app navigation.
    if (firstRender.current) { firstRender.current = false; return; }
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}
