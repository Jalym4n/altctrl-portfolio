import { useEffect, useRef, type ReactNode } from "react";
import { Asterisk } from "lucide-react";

/**
 * Two crossing tape bands whose speed and direction follow the scroll:
 * scrolling down accelerates them, scrolling up reverses them.
 */
export default function VelocityMarquee({ words = ["RECOVER.", "CONNECT.", "ADVANCE."] }: { words?: string[] }) {
  const tracks = useRef<(HTMLDivElement | null)[]>([]);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let visible = false;
    let offset = 0;
    let direction = 1;
    let boost = 0;
    let lastY = window.scrollY;
    let last = performance.now();

    const loop = (now: number) => {
      frame = 0;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;
      if (delta !== 0) direction = delta > 0 ? 1 : -1;
      boost += (Math.min(Math.abs(delta) * 0.9, 40) - boost) * 0.08;
      offset += (60 + boost * 22) * direction * dt;
      tracks.current.forEach((track, i) => {
        if (!track) return;
        const half = track.scrollWidth / 2;
        const sign = i === 0 ? -1 : 1;
        const x = ((offset * sign) % half + half) % half;
        track.style.transform = `translate3d(${-x}px, 0, 0) skewX(${(-direction * boost * 0.35).toFixed(2)}deg)`;
      });
      if (visible) frame = requestAnimationFrame(loop);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) { last = performance.now(); lastY = window.scrollY; frame = requestAnimationFrame(loop); }
    });
    if (root.current) observer.observe(root.current);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  const run = (key: string): ReactNode => (
    <span key={key}>{words.map(word => <span key={word}>{word} <Asterisk /></span>)}</span>
  );

  return (
    <div ref={root} className="velocity-marquee" aria-hidden="true">
      <div className="velocity-band ghost"><div ref={el => { tracks.current[1] = el; }}>{[0, 1, 2, 3].map(n => run(`g${n}`))}</div></div>
      <div className="velocity-band solid"><div ref={el => { tracks.current[0] = el; }}>{[0, 1, 2, 3].map(n => run(`s${n}`))}</div></div>
    </div>
  );
}
