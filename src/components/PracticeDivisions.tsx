import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import ParticleArtwork from "@/components/ParticleArtwork";
import VelocityMarquee from "@/components/VelocityMarquee";

const divisions = [
  { number: "01", title: "IT Services", status: "Active practice", form: "Repair / Recover", to: "/it-services", description: "Expert computer repair, BitLocker recovery and remote rescue for individuals and households.", links: [{ label: "BitLocker recovery", to: "/bitlocker-recovery" }, { label: "Data recovery", to: "/data-recovery" }, { label: "No fix, no fee", to: "/no-fix-no-fee" }] },
  { number: "02", title: "Business IT", status: "Built for organisations", form: "Network / Connect", to: "/business-it", description: "Managed support, workstation fleets and secure networks. Infrastructure your business can depend on.", links: [{ label: "Managed IT", to: "/business-it?service=managed-it" }, { label: "Office networks", to: "/business-it?service=network" }, { label: "Consultation", to: "/business-it?service=consultation" }] },
  { number: "03", title: "AI Labs", status: "Research & development", form: "Helix / Advance", to: "/ai-labs", description: "Proprietary clinical AI and open-source privacy tools. Engineering the next layer of healthcare technology.", links: [{ label: "phi-guard", to: "/ai-labs/phi-guard" }, { label: "The portfolio", to: "/ai-labs" }] },
];

function StageFallback({ active }: { active: number }) {
  return <div className="practice-fallback" aria-hidden="true"><span>{divisions[active].number}</span></div>;
}

/** Holds the form for the middle of each row, morphing across the boundaries between rows. */
function plateau(x: number) {
  const base = Math.floor(x);
  const t = Math.min(1, Math.max(0, (x - base - 0.25) / 0.5));
  return base + t * t * (3 - 2 * t);
}

export default function PracticeDivisions() {
  const rows = useRef<HTMLDivElement>(null);
  const morph = useRef(0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = rows.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const t = ((window.innerHeight * 0.5 - rect.top) / rect.height) * divisions.length;
      morph.current = Math.min(3, Math.max(0, plateau(t + 0.5)));
      setActive(Math.min(divisions.length - 1, Math.max(0, Math.floor(t))));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  return (
    <section id="divisions" className="practice-section">
      <VelocityMarquee />
      <div className="practice-inner">
        <div className="section-index" data-reveal><span>01 / The practice</span><span>Three tracks. One operator.</span></div>
        <div className="practice-layout">
          <div className="practice-stage" aria-hidden="true">
            <div className="practice-stage-frame">
              <ParticleArtwork
                forms={["cloud", "gear", "lattice", "helix"]}
                colors={["metal", "lime", "light", "coral"]}
                target={() => morph.current}
                resting={active + 1}
                fallback={<StageFallback active={active} />}
              />
              <div className="practice-hud">
                <span>{divisions[active].number} / 0{divisions.length}</span>
                <span key={active} className="practice-hud-form">{divisions[active].form}</span>
              </div>
              <div className="practice-meter"><span style={{ transform: `scaleY(${(active + 1) / divisions.length})` }} /></div>
            </div>
          </div>
          <div ref={rows} className="practice-rows">
            {divisions.map((division, i) => (
              <article key={division.number} className="division-row" data-active={active === i} data-reveal>
                <div className="division-meta"><span className="division-number">{division.number}</span><span className="division-status">{division.status}</span></div>
                <Link to={division.to} className="division-name"><h2>{division.title}</h2></Link>
                <div className="division-details"><p>{division.description}</p><div className="division-links">{division.links.map(link => <Link key={link.label} to={link.to}>{link.label} <ArrowUpRight size={12} /></Link>)}</div></div>
                <Link className="division-arrow" to={division.to} aria-label={`Explore ${division.title}`} data-magnetic="0.4"><ArrowUpRight /></Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
