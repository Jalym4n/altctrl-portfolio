import { useEffect, useRef } from "react";

/**
 * A CSS-3D globe of words that rotates on its own and leans toward the pointer.
 * Decorative (aria-hidden): the same words are listed semantically beside it.
 */
export default function WordSphere({ words, radius = 250 }: { words: string[]; radius?: number }) {
  const root = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Even distribution on a sphere (Fibonacci lattice).
    const points = words.map((_, i) => {
      const y = 1 - (i / Math.max(words.length - 1, 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = Math.PI * (3 - Math.sqrt(5)) * i;
      return [Math.cos(theta) * r, y, Math.sin(theta) * r];
    });
    let ax = 0.25, ay = 0, vx = 0.0015, vy = 0.004;
    let px = 0, py = 0;
    let frame = 0;
    let visible = false;

    const draw = () => {
      // Leave room for the longest labels, which hang past the sphere edge.
      const scale = Math.min(1, el.clientWidth / (radius * 3.1));
      const R = radius * scale;
      const [cx, sx, cy, sy] = [Math.cos(ax), Math.sin(ax), Math.cos(ay), Math.sin(ay)];
      points.forEach(([x, y, z], i) => {
        const node = items.current[i];
        if (!node) return;
        const x1 = x * cy + z * sy;
        const z1 = -x * sy + z * cy;
        const y2 = y * cx - z1 * sx;
        const z2 = y * sx + z1 * cx;
        const depth = (z2 + 1) / 2;
        node.style.transform = `translate3d(${(x1 * R).toFixed(1)}px, ${(y2 * R).toFixed(1)}px, ${(z2 * R).toFixed(1)}px) translate(-50%, -50%) scale(${(0.7 + depth * 0.45).toFixed(3)})`;
        node.style.opacity = (0.18 + depth * 0.82).toFixed(3);
        node.style.zIndex = String(Math.round(depth * 100));
        node.classList.toggle("is-front", depth > 0.82);
      });
    };

    const loop = () => {
      frame = 0;
      vy += ((0.004 + px * 0.012) - vy) * 0.05;
      vx += ((0.0015 - py * 0.01) - vx) * 0.05;
      ay += vy;
      ax += vx * 0.3;
      ax = Math.max(-0.6, Math.min(0.6, ax));
      draw();
      if (visible) frame = requestAnimationFrame(loop);
    };

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      px = (event.clientX - rect.left) / rect.width - 0.5;
      py = (event.clientY - rect.top) / rect.height - 0.5;
    };
    const onLeave = () => { px = 0; py = 0; };

    draw();
    if (reduced) return;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(loop);
    });
    observer.observe(el);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); el.removeEventListener("pointermove", onMove); el.removeEventListener("pointerleave", onLeave); };
  }, [words, radius]);

  return (
    <div ref={root} className="word-sphere" aria-hidden="true">
      <div className="word-sphere-core" />
      {words.map((word, i) => <span key={word} ref={node => { items.current[i] = node; }}>{word}</span>)}
    </div>
  );
}
