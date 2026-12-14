import { useEffect } from "react";

import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import VelocityMarquee from "@/components/VelocityMarquee";
import SplitWords from "@/components/SplitWords";
import StickyCallButton from "@/components/StickyCallButton";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { applySEO, faqJsonLd, localBusinessJsonLd } from "@/lib/seo";

const trustItems = [
  { k: "No Fix — No Fee", v: "Fixed within 1 week or we don't charge." },
  { k: "Free Diagnosis", v: "Waived on Repair" },
  { k: "Price-Beat Guarantee", v: "15% under written quotes" },
  { k: "Same-day", v: "Waived on Repair" },
];

const householdServices = [
  { t: "Laptop & desktop repair", d: "Cracked screens, dead batteries, won't boot, overheating, OS reinstalls, component upgrades.", p: "From CA$30" },
  { t: "Remote rescue", d: "Global remote support for software issues — virus removal, slow PC, setup, configuration. Guided onboarding for non-technical users.", p: "From CA$30" },
  { t: "BitLocker recovery", d: "In-person recovery for eligible Windows devices. Our flagship service — handled with verified ownership.", p: "In-person only", href: "/bitlocker-recovery" },
  { t: "Data recovery", d: "Accidentally deleted files, corrupted drives, failed SSDs. Assessment first — quote on findings.", p: "Quote on assessment", href: "/data-recovery" },
  { t: "Virus & malware removal", d: "Ransomware, adware, spyware. Full clean-up plus hardening to prevent re-infection.", p: "From CA$25" },
  { t: "Speed & tune-up", d: "Slow boot, lag, storage pressure. Deep clean, optimisation, bloatware removal.", p: "From CA$25" },
  { t: "Home Wi-Fi & printers", d: "Dead zones, slow speeds, router and printer configuration for home networks.", p: "From CA$30" },
  { t: "Setup & onboarding", d: "New device setup, data migration, account configuration, peripheral installation.", p: "From CA$25" },
];

const businessServices = [
  { t: "Managed IT support", d: "Ongoing technical support with defined response windows and a single point of contact.", p: "Engagement-based", href: "/business-it" },
  { t: "Workstation fleet", d: "Procurement guidance, standard build deployment and lifecycle planning for office workstations.", p: "Quote on scope", href: "/business-it" },
  { t: "Office network & Wi-Fi", d: "Site survey, business-grade router and access-point deployment, segmented guest networks, VPN.", p: "Quote on scope", href: "/business-it" },
  { t: "On-site triage (GTA)", d: "Same-day on-site response across the GTA for business-impacting incidents.", p: "Engagement-based", href: "/business-it" },
];

const steps = [
  { n: "01", t: "Free diagnosis", d: "Tell us what's happening. We assess the issue and confirm whether a repair is feasible before you commit." },
  { n: "02", t: "Fixed written quote", d: "You receive a fixed price up front — no surprises, no hourly creep. We honour our 15% price-beat against any comparable written quote." },
  { n: "03", t: "Repair", d: "Performed at our workshop, on-site for enterprise, or remotely for software issues. Same-day capacity for urgent cases." },
  { n: "04", t: "Handover", d: "Device returned with a written summary of work performed, parts used, and any recommendations for prevention." },
];

const audiences = [
  { t: "Households & individuals", d: "Personal laptops, family desktops, home Wi-Fi, account recovery and setup. Friendly, jargon-free communication and guided remote support for non-technical users." },
  { t: "Small businesses", d: "Workstation repair, network configuration, account migrations and ad-hoc IT support without the overhead of a managed-service contract." },
  { t: "Enterprise clients", d: "On-site triage, fleet recovery, and bulk repair under NDA. Documented audit trail, professional liability cover, and dedicated point of contact." },
];

const faqs = [
  { q: "Where are you based?", a: "Our workshop is based in the Greater Toronto Area, Ontario. In-person work covers Toronto, Mississauga, Brampton, Vaughan, Markham and surrounding GTA municipalities; remote rescue is available globally." },
  { q: "What does no-fix-no-fee mean?", a: "If we can't resolve the issue, you don't pay for the repair. The free diagnosis is also waived entirely when a repair proceeds." },
  { q: "How does the 15% price-beat work?", a: "Send us any comparable written quote from a GTA provider. We will beat it by 15% on equivalent scope. Verbal estimates and unrelated services are excluded." },
  { q: "Do you handle enterprise contracts?", a: "Yes. We work with SMEs and larger organisations on ad-hoc and ongoing engagements, including NDAs and on-site work. Get in touch to discuss scope." },
  { q: "How quickly can you start?", a: "Most jobs are triaged within one business day. Same-day rush capacity is held for time-sensitive and business-critical cases." },
  { q: "Is BitLocker recovery handled here too?", a: "Yes — BitLocker recovery is our flagship service and is in-person only. See the dedicated BitLocker recovery page for details." },
];

const ITServices = () => {
  const aud = useScrollReveal();
  const cat = useScrollReveal();
  const proc = useScrollReveal();
  const faq = useScrollReveal();
  const cta = useScrollReveal();

  useEffect(() => {
    applySEO({
      title: "IT Services & Repair — ALTCTRL Solutions",
      description:
        "Laptop & desktop repair, remote rescue, data recovery, network setup. Households to enterprise. No-fix-no-fee, free diagnosis, 15% price-beat.",
      canonical: "https://altctrl.run/it-services",
      jsonLd: [localBusinessJsonLd(), faqJsonLd(faqs)],
    });
  }, []);

  return (
    <div className="bg-background min-h-screen text-foreground">
      <Navbar />

      <PageHero
        badge="IT Solutions · Live division"
        form="gear"
        title={<>IT repair done <span className="text-primary">properly.</span></>}
        lead="ALTCTRL Solutions is a specialised IT practice serving households, small businesses, and enterprise clients. Free diagnosis, no-fix-no-fee, and a written 15% price-beat against any comparable quote."
        actions={<>
          <a href="#it-contact" className="kinetic-button is-primary" data-magnetic="0.2">Request free diagnosis →</a>
          <Link to="/bitlocker-recovery" className="kinetic-button">BitLocker recovery →</Link>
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
      <VelocityMarquee words={["DIAGNOSE.", "REPAIR.", "RETURN."]} />

      {/* Audiences */}
      <section className="px-6 md:px-20 py-20 md:py-24 bg-background">
        <div ref={aud.ref} className={`max-w-6xl mx-auto ${aud.isVisible ? "scroll-visible" : "scroll-hidden"}`}>
          <div className="text-[12px] tracking-[4px] text-faint uppercase mb-3" data-scramble>// who we serve</div>
          <SplitWords className="font-display text-[clamp(30px,4vw,46px)] tracking-[-0.02em] mb-12 max-w-3xl">
            From a single laptop to a <span className="text-primary">fleet</span>.
          </SplitWords>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5" data-reveal="stagger">
            {audiences.map((c) => (
              <div key={c.t} className="bg-surface2 border border-border rounded-md p-6 hover:border-primary/60 transition-colors" data-tilt>
                <div className="font-display text-xl text-foreground mb-3">{c.t}</div>
                <p className="text-sm text-dim leading-relaxed">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service catalogue — segmented */}
      <section className="unfold px-6 md:px-20 py-20 md:py-24 bg-surface bg-noise" data-scroll="0.85">
        <div ref={cat.ref} className={`max-w-6xl mx-auto ${cat.isVisible ? "scroll-visible" : "scroll-hidden"}`}>
          <div className="text-[12px] tracking-[4px] text-faint uppercase mb-3" data-scramble>// service catalogue</div>
          <SplitWords className="font-display text-[clamp(30px,4vw,46px)] tracking-[-0.02em] mb-12 max-w-3xl">
            What we <span className="text-primary">fix.</span>
          </SplitWords>

          {/* For Households */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-5">
              <span className="text-[11px] tracking-[3px] text-primary uppercase border border-primary/40 bg-primary/5 px-2.5 py-1 rounded">For Households</span>
              <span className="text-xs text-faint tracking-[1px]">Personal devices · Same-day capacity · From CA$25</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border rounded-md overflow-hidden" data-reveal="stagger">
              {householdServices.map((s) => {
                const inner = (
                  <>
                    <div className="font-display text-[20px] tracking-[-0.01em] text-foreground mb-2">{s.t}</div>
                    <p className="text-sm text-dim leading-relaxed mb-4">{s.d}</p>
                    <div className="text-[12px] tracking-[2px] text-primary uppercase">
                      {s.href ? "→ Learn more" : `→ ${s.p}`}
                    </div>
                  </>
                );
                const cls = "bg-surface2 p-7 relative transition-colors hover:bg-surface block";
                return s.href ? (
                  <Link key={s.t} to={s.href} className={cls}>{inner}</Link>
                ) : (
                  <div key={s.t} className={cls}>{inner}</div>
                );
              })}
            </div>
          </div>

          {/* For Businesses */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="text-[11px] tracking-[3px] text-primary uppercase border border-primary/40 bg-primary/5 px-2.5 py-1 rounded">For Businesses</span>
              <span className="text-xs text-faint tracking-[1px]">Managed · NDA-ready · GTA on-site</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border rounded-md overflow-hidden" data-reveal="stagger">
              {businessServices.map((s) => (
                <Link key={s.t} to={s.href!} className="bg-surface2 p-7 relative transition-colors hover:bg-surface block">
                  <div className="font-display text-[20px] tracking-[-0.01em] text-foreground mb-2">{s.t}</div>
                  <p className="text-sm text-dim leading-relaxed mb-4">{s.d}</p>
                  <div className="text-[12px] tracking-[2px] text-primary uppercase">→ {s.p}</div>
                </Link>
              ))}
            </div>
            <div className="mt-5">
              <Link to="/business-it" className="text-[12px] tracking-[3px] text-primary uppercase hover:translate-x-1 inline-block transition-transform">
                → See all business-only services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="px-6 md:px-20 py-20 md:py-24 bg-background">
        <div ref={proc.ref} className={`max-w-6xl mx-auto ${proc.isVisible ? "scroll-visible" : "scroll-hidden"}`}>
          <div className="text-[12px] tracking-[4px] text-faint uppercase mb-3" data-scramble>// process</div>
          <SplitWords className="font-display text-[clamp(30px,4vw,46px)] tracking-[-0.02em] mb-12 max-w-3xl">
            From <span className="text-primary">broken</span> to <span className="text-primary">back on your desk</span>.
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

      {/* FAQ */}
      <section className="unfold px-6 md:px-20 py-20 md:py-24 bg-surface bg-noise" data-scroll="0.85">
        <div ref={faq.ref} className={`max-w-4xl mx-auto ${faq.isVisible ? "scroll-visible" : "scroll-hidden"}`}>
          <div className="text-[12px] tracking-[4px] text-faint uppercase mb-3" data-scramble>// frequently asked</div>
          <SplitWords className="font-display text-[clamp(30px,4vw,46px)] tracking-[-0.02em] mb-10">
            IT services, <span className="text-primary">answered.</span>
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

      {/* CTA — link to dedicated contact page */}
      <section id="it-contact" className="unfold px-6 md:px-20 py-20 md:py-24 bg-surface bg-noise bg-circuit relative" data-scroll="0.85">
        <div className="absolute inset-0 glow-bottom pointer-events-none" />
        <div ref={cta.ref} className={`relative max-w-3xl mx-auto text-center ${cta.isVisible ? "scroll-visible" : "scroll-hidden"}`}>
          <div className="text-[12px] tracking-[4px] text-faint uppercase mb-3" data-scramble>// next step</div>
          <SplitWords className="font-display text-[clamp(32px,4.4vw,52px)] tracking-[-0.02em] mb-4 leading-[1.05]">
            Ready to get your device <span className="text-primary">sorted?</span>
          </SplitWords>
          <p className="text-base text-dim leading-relaxed max-w-xl mx-auto mb-8">
            Request a free diagnosis or reach out directly by phone or email — we respond within one business day.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/get-help"
              className="font-mono text-[13px] tracking-[3px] uppercase bg-primary text-primary-foreground px-7 py-4 rounded-md hover:bg-primary/85 transition-colors" data-magnetic="0.2"
            >
              Contact us →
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
      <StickyCallButton />
    </div>
  );
};

export default ITServices;
