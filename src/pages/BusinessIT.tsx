import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import VelocityMarquee from "@/components/VelocityMarquee";
import SplitWords from "@/components/SplitWords";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { applySEO, faqJsonLd, localBusinessJsonLd } from "@/lib/seo";
import { scrollToElement } from "@/lib/smoothScroll";

/**
 * Business IT — Google Ads-safe landing page.
 * Strictly B2B copy: managed services, fleet, compliance, on-site.
 * No consumer trigger words (no "home", "laptop screen", "virus", "locked").
 */

const trustItems = [
  { k: "Insured", v: "Professional liability cover" },
  { k: "NDA-ready", v: "Standard confidentiality" },
  { k: "Audit trail", v: "Documented work record" },
  { k: "GTA-based", v: "Mississauga · Ontario" },
];

const services = [
  {
    id: "managed-it",
    t: "Managed IT support",
    d: "Ongoing technical support for small and mid-sized organisations across the Greater Toronto Area. Defined response windows, single point of contact, monthly engagement reporting.",
  },
  {
    id: "fleet",
    t: "Workstation fleet management",
    d: "Procurement guidance, standard build deployment, lifecycle replacement planning and asset documentation for office workstations.",
  },
  {
    id: "network",
    t: "Network & Wi-Fi for offices",
    d: "Site survey, structured cabling, business-grade router and access-point deployment, segmented guest networks, VPN configuration.",
  },
  {
    id: "migrations",
    t: "Account & tenant migrations",
    d: "Microsoft 365 and Google Workspace tenant setup, migration, and identity hardening. SSO and MFA enforcement across user populations.",
  },
  {
    id: "triage",
    t: "On-site triage & remediation",
    d: "Same-day on-site response across the GTA for business-impacting incidents. Documented findings and a written remediation plan for every visit.",
  },
  {
    id: "compliance",
    t: "Compliance-aware data handling",
    d: "Procedures aligned with HIPAA-style data-handling expectations for clinical and professional practices: encrypted-in-transit transfer, access logging, and secure media disposal.",
  },
];

const steps = [
  { n: "01", t: "Discovery", d: "30-minute scoping call to understand your environment, pain points, and the outcomes you need." },
  { n: "02", t: "Statement of work", d: "Written scope, deliverables and a fixed engagement fee. No hourly creep, no surprises." },
  { n: "03", t: "Onboarding", d: "Documentation hand-over, agent / asset inventory, and an agreed escalation path." },
  { n: "04", t: "Ongoing engagement", d: "Recurring support against the agreed response windows, with monthly written summaries." },
];

const faqs = [
  {
    q: "What size organisations do you work with?",
    a: "Professional practices and small-to-mid sized organisations across the Greater Toronto Area — typically 5 to 75 seats. Larger engagements are accepted on a project basis under NDA.",
  },
  {
    q: "Are you insured?",
    a: "Yes. ALTCTRL Solutions carries professional liability cover and operates with a documented audit trail for every engagement.",
  },
  {
    q: "Where are you based?",
    a: "Mississauga, Ontario. Our on-site coverage extends across Toronto, Mississauga, Brampton, Vaughan, Markham and surrounding GTA municipalities.",
  },
  {
    q: "Do you sign NDAs?",
    a: "Standard. We provide a mutual NDA on first contact, and we work to your paper for larger engagements.",
  },
  {
    q: "How does the 15% price-beat work for business engagements?",
    a: "On equivalent scope, send us any comparable written proposal from a GTA provider. We will beat it by 15%. Verbal estimates and unrelated services are excluded.",
  },
];

const BusinessIT = () => {
  const cat = useScrollReveal();
  const proc = useScrollReveal();
  const pricing = useScrollReveal();
  const faq = useScrollReveal();
  const cta = useScrollReveal();
  const [searchParams] = useSearchParams();
  const serviceParam = searchParams.get("service");
  const assetParam = searchParams.get("asset");
  const consultationParam = serviceParam === "consultation";

  useEffect(() => {
    applySEO({
      title: "Business IT — Managed Services for the GTA | ALTCTRL",
      description:
        "Managed IT, workstation fleet, network and on-site support for Greater Toronto Area businesses. Insured, NDA-ready, documented audit trail.",
      canonical: "https://altctrl.run/business-it",
      jsonLd: [localBusinessJsonLd(), faqJsonLd(faqs)],
    });
  }, []);

  useEffect(() => {
    if (!serviceParam) return;
    const targetId = consultationParam ? "engagement-cta" : `service-${serviceParam}`;
    const el = document.getElementById(targetId);
    if (el) {
      // Slight delay so layout settles after SEO/JSON-LD effect.
      setTimeout(() => scrollToElement(el), 120);
    }
  }, [serviceParam, consultationParam]);

  useEffect(() => {
    if (!assetParam) return;
    const el = document.getElementById(`asset-${assetParam}`);
    if (el) {
      setTimeout(() => scrollToElement(el), 120);
    }
  }, [assetParam]);

  return (
    <div className="bg-background min-h-screen text-foreground">
      <Navbar />

      <PageHero
        badge="Business division · GTA-based"
        form="lattice"
        color="light"
        title={<>Managed IT for <span className="text-primary">Greater Toronto businesses.</span></>}
        lead="ALTCTRL Solutions provides managed IT, workstation fleet support, network deployment, and on-site response for professional practices and small organisations across the Greater Toronto Area. Insured, NDA-ready, and documented end-to-end."
        actions={<>
          <Link to="/get-help?from=business" className="kinetic-button is-primary" data-magnetic="0.2">Request consultation →</Link>
          <a href="mailto:jaleed01@altctrl.run?subject=Business%20IT%20enquiry" className="kinetic-button">Email the practice</a>
        </>}
      >
          <div className="hero-trust" data-reveal="stagger">
            {trustItems.map((t) => (
              <div key={t.k} className="hero-trust-item" data-tilt>
                <span>{t.k}</span>
                <strong>{t.v}</strong>
              </div>
            ))}
          </div>
      </PageHero>
      <VelocityMarquee words={["SCOPE.", "DEPLOY.", "SUPPORT."]} />

      {/* Service catalogue */}
      <section className="px-6 md:px-20 py-20 md:py-24 bg-background">
        <div ref={cat.ref} className={`max-w-6xl mx-auto ${cat.isVisible ? "scroll-visible" : "scroll-hidden"}`}>
          <div className="text-[12px] tracking-[4px] text-faint uppercase mb-3" data-scramble>// engagement types</div>
          <SplitWords className="font-display text-[clamp(30px,4vw,46px)] tracking-[-0.02em] mb-12 max-w-3xl">
            Built for the way your <span className="text-primary">organisation runs.</span>
          </SplitWords>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" data-reveal="stagger">
            {services.map((s) => (
              <div
                key={s.t}
                id={`service-${s.id}`} data-tilt
                className={`bg-surface2 border rounded-md p-7 transition-colors scroll-mt-32 ${
                  serviceParam === s.id ? "border-primary" : "border-border hover:border-primary/60"
                }`}
              >
                <div className="font-display text-xl text-foreground mb-3">{s.t}</div>
                <p className="text-sm text-dim leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="unfold px-6 md:px-20 py-20 md:py-24 bg-surface bg-noise" data-scroll="0.85">
        <div ref={proc.ref} className={`max-w-6xl mx-auto ${proc.isVisible ? "scroll-visible" : "scroll-hidden"}`}>
          <div className="text-[12px] tracking-[4px] text-faint uppercase mb-3" data-scramble>// engagement process</div>
          <SplitWords className="font-display text-[clamp(30px,4vw,46px)] tracking-[-0.02em] mb-12 max-w-3xl">
            From <span className="text-primary">discovery</span> to <span className="text-primary">ongoing support</span>.
          </SplitWords>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5" data-reveal="stagger">
            {steps.map((s) => (
              <div key={s.n} className="bg-surface2 border border-border rounded-md p-7" data-tilt>
                <div className="text-[11px] tracking-[3px] text-primary uppercase mb-3">Step {s.n}</div>
                <div className="font-display text-2xl text-foreground mb-3">{s.t}</div>
                <p className="text-sm text-dim leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="scroll-mt-32 px-6 md:px-20 py-20 md:py-24 bg-background">
        <div ref={pricing.ref} className={`max-w-6xl mx-auto ${pricing.isVisible ? "scroll-visible" : "scroll-hidden"}`}>
          <div className="text-[12px] tracking-[4px] text-faint uppercase mb-3" data-scramble>// transparent pricing</div>
          <SplitWords className="font-display text-[clamp(30px,4vw,46px)] tracking-[-0.02em] mb-12 max-w-3xl">
            Published rates, <span className="text-primary">no surprises.</span>
          </SplitWords>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5" data-reveal="stagger">
            <div
              id="asset-price-diag" data-tilt
              className={`bg-surface2 border rounded-md p-7 scroll-mt-32 transition-colors ${
                assetParam === "price-diag" ? "border-primary" : "border-border"
              }`}
            >
              <div className="text-[11px] tracking-[3px] text-primary uppercase mb-3">Initial diagnosis</div>
              <div className="font-display text-4xl text-foreground mb-2">CA$0.00</div>
              <div className="text-[11px] tracking-[2px] text-faint uppercase mb-4">Free technical triage</div>
              <p className="text-sm text-dim leading-relaxed">
                Initial assessment of your environment at no cost. We return a written next-step within one business day, with a fixed-fee statement of work if you choose to proceed.
              </p>
            </div>
            <div
              id="asset-price-triage" data-tilt
              className={`bg-surface2 border rounded-md p-7 scroll-mt-32 transition-colors ${
                assetParam === "price-triage" ? "border-primary" : "border-border"
              }`}
            >
              <div className="text-[11px] tracking-[3px] text-primary uppercase mb-3">On-site incident triage</div>
              <div className="font-display text-4xl text-foreground mb-2">
                <span className="text-faint text-base tracking-[2px] uppercase mr-2">From</span>CA$100.00
              </div>
              <div className="text-[11px] tracking-[2px] text-faint uppercase mb-4">Same-day GTA response</div>
              <p className="text-sm text-dim leading-relaxed">
                Same-day on-site response across the Greater Toronto Area for business-impacting incidents. Every visit closes with documented findings and a written remediation plan.
              </p>
            </div>
            <div
              id="asset-price-monthly" data-tilt
              className={`bg-surface2 border rounded-md p-7 scroll-mt-32 transition-colors ${
                assetParam === "price-monthly" ? "border-primary" : "border-border"
              }`}
            >
              <div className="text-[11px] tracking-[3px] text-primary uppercase mb-3">Monthly managed IT</div>
              <div className="font-display text-4xl text-foreground mb-2">
                <span className="text-faint text-base tracking-[2px] uppercase mr-2">From</span>CA$50.00
              </div>
              <div className="text-[11px] tracking-[2px] text-faint uppercase mb-4">Per device · per month</div>
              <p className="text-sm text-dim leading-relaxed">
                Ongoing managed support billed per device, per month. Defined response windows, single point of contact, and a written monthly engagement summary.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 md:px-20 py-20 md:py-24 bg-background">
        <div ref={faq.ref} className={`max-w-4xl mx-auto ${faq.isVisible ? "scroll-visible" : "scroll-hidden"}`}>
          <div className="text-[12px] tracking-[4px] text-faint uppercase mb-3" data-scramble>// frequently asked</div>
          <SplitWords className="font-display text-[clamp(30px,4vw,46px)] tracking-[-0.02em] mb-10">
            Business IT, <span className="text-primary">answered.</span>
          </SplitWords>
          <div className="flex flex-col gap-3" data-reveal="stagger">
            {faqs.map((f) => (
              <details key={f.q} className="group bg-surface2 border border-border rounded-md p-5 open:border-primary/60 transition-colors">
                <summary className="cursor-pointer text-foreground text-sm md:text-base font-medium list-none flex items-center justify-between gap-4">
                  <span>{f.q}</span>
                  <span className="text-primary text-xs tracking-[2px] group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="text-sm text-dim leading-relaxed mt-4">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="engagement-cta" className="scroll-mt-32 px-6 md:px-20 py-20 md:py-24 bg-surface bg-noise bg-circuit relative">
        <div className="absolute inset-0 glow-bottom pointer-events-none" />
        <div ref={cta.ref} className={`relative max-w-3xl mx-auto text-center ${cta.isVisible ? "scroll-visible" : "scroll-hidden"}`}>
          <div className="text-[12px] tracking-[4px] text-faint uppercase mb-3" data-scramble>// next step</div>
          <SplitWords className="font-display text-[clamp(32px,4.4vw,52px)] tracking-[-0.02em] mb-4 leading-[1.05]">
            Ready to scope an <span className="text-primary">engagement?</span>
          </SplitWords>
          <p className="text-base text-dim leading-relaxed max-w-xl mx-auto mb-8">
            Request a 30-minute discovery call. We respond within one business day with a written next step.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/get-help?from=business"
              className="font-mono text-[13px] tracking-[3px] uppercase bg-primary text-primary-foreground px-7 py-4 rounded-md hover:bg-primary/85 transition-colors" data-magnetic="0.2"
            >
              Request consultation →
            </Link>
            <a
              href="tel:+16476437979"
              className="font-mono text-[13px] tracking-[3px] uppercase border border-border text-foreground px-7 py-4 rounded-md hover:border-primary transition-colors"
            >
              +1-647-643-7979
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BusinessIT;
