import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { PRODUCT_BOOKING_BADGE, PRODUCT_CARD_SUB, PRODUCT_NAME, PRODUCT_PATH } from "@/data/blackBox";
import { resetTilt, trackTilt } from "@/lib/pointer";

/** CSS-3D sealed cube with log rows on its face; turns with scroll through the shared --progress variable. */
export function BlackBoxCube({ className = "" }: { className?: string }) {
  return (
    <div className={`bb-cube-stage ${className}`} aria-hidden="true">
      <div className="bb-cube">
        {["front", "back", "right", "left", "top", "bottom"].map(face => (
          <span key={face} className={`bb-face is-${face}`}>
            {face === "front" && <span className="bb-face-log">{[90, 62, 78, 45, 70].map((w, i) => <i key={i} style={{ width: `${w}%`, "--i": i } as React.CSSProperties} />)}</span>}
          </span>
        ))}
        <span className="bb-cube-core" />
      </div>
      <span className="bb-cube-shadow" />
    </div>
  );
}

/** Featured product card for the AI Labs sections (home page and /ai-labs). */
export default function BlackBoxFeature() {
  return (
    <section className="bb-feature-wrap" aria-label={`${PRODUCT_NAME}, new from AI Labs`}>
      <Link to={PRODUCT_PATH} className="bb-feature" data-scroll="0.8" data-tilt="0.35" onPointerMove={trackTilt} onPointerLeave={resetTilt}>
        <div className="bb-feature-copy">
          <span className="bb-feature-badge"><span aria-hidden="true" />{PRODUCT_BOOKING_BADGE}</span>
          <span className="bb-feature-kicker">New from AI Labs</span>
          <h3 className="bb-feature-title">{PRODUCT_NAME}</h3>
          <p className="bb-feature-sub">{PRODUCT_CARD_SUB}</p>
          <span className="bb-feature-link">Explore the product <ArrowUpRight size={16} aria-hidden="true" /></span>
        </div>
        <BlackBoxCube />
      </Link>
    </section>
  );
}
