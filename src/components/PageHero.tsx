import type { ReactNode } from "react";
import { ArrowDown } from "lucide-react";
import ParticleArtwork from "@/components/ParticleArtwork";
import type { ParticleColor, ParticleForm } from "@/components/ParticleScene";
import SplitWords from "@/components/SplitWords";
import { trackHeroPointer } from "@/lib/pointer";
import { assembleThenDissolve } from "@/lib/sceneMotion";

interface PageHeroProps {
  badge: string;
  topRight?: string;
  title: ReactNode;
  lead?: ReactNode;
  actions?: ReactNode;
  /** Extra hero content below the actions (trust tiles, forms, contact cards). */
  children?: ReactNode;
  /** Particle form that assembles behind the copy. */
  form: ParticleForm;
  color?: ParticleColor;
  centered?: boolean;
  footnote?: string;
}

/** Kinetic hero shared by every inner page: word-mask headline, particle sculpture, pointer glow, scroll parallax. */
export default function PageHero({ badge, topRight = "Mississauga, Ontario / Canada", title, lead, actions, children, form, color = "lime", centered = false, footnote }: PageHeroProps) {
  return (
    <section className={`page-hero ${centered ? "is-centered" : ""}`} data-scroll data-hero onPointerMove={trackHeroPointer}>
      <div className="hero-glow" aria-hidden="true" />
      <div className="page-hero-art">
        <ParticleArtwork forms={["cloud", form]} colors={["metal", color]} target={assembleThenDissolve} resting={1} spin={0.14} />
      </div>
      <div className="page-hero-inner">
        <div className="page-hero-topline"><span className="page-hero-badge">{badge}</span><span>{topRight}</span></div>
        <div className="page-hero-copy">
          <SplitWords as="h1">{title}</SplitWords>
          {lead && <p className="page-hero-lead">{lead}</p>}
          {actions && <div className="page-hero-actions">{actions}</div>}
          {children && <div className="page-hero-extra">{children}</div>}
        </div>
      </div>
      <div className="page-hero-bottom">
        <span className="page-hero-scroll"><ArrowDown size={16} aria-hidden="true" /> Scroll to explore</span>
        {footnote && <span>{footnote}</span>}
        <span>43.5890° N / 79.6441° W</span>
      </div>
    </section>
  );
}
