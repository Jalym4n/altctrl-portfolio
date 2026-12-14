import { lazy, Suspense, type ReactNode } from "react";
import SceneBoundary from "@/components/SceneBoundary";
import { useInView, useReducedMotion } from "@/hooks/useMotionPreferences";
import type { ParticleSceneProps } from "@/components/ParticleScene";

const ParticleScene = lazy(() => import("@/components/ParticleScene"));

type Props = Omit<ParticleSceneProps, "paused" | "active"> & { className?: string; fallback?: ReactNode };

/** Lazy, fail-safe particle sculpture: pauses off-screen, holds its resting form under reduced motion. */
export default function ParticleArtwork({ className = "", fallback, ...scene }: Props) {
  const reduced = useReducedMotion();
  const { ref, inView } = useInView<HTMLDivElement>();
  const still = fallback ?? <div className="particle-fallback" />;
  return (
    <div ref={ref} className={`particle-artwork ${className}`} aria-hidden="true">
      <SceneBoundary fallback={still}>
        <Suspense fallback={still}>
          <ParticleScene {...scene} paused={reduced} active={inView} />
        </Suspense>
      </SceneBoundary>
    </div>
  );
}
