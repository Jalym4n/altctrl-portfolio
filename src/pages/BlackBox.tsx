import { useEffect } from "react";
import { ArrowDown, ArrowUpRight, Check, Clock, FileText, HardDrive, KeyRound, Lock, ScrollText, ServerCog, ShieldCheck, WifiOff, X, type LucideIcon } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import ScrubText from "@/components/ScrubText";
import SplitWords from "@/components/SplitWords";
import VelocityMarquee from "@/components/VelocityMarquee";
import BlackBoxAssessmentForm from "@/components/BlackBoxAssessmentForm";
import { BlackBoxCube } from "@/components/BlackBoxFeature";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  PRODUCT_NAME, PRODUCT_PITCH, PRODUCT_SHORT_NAME, PRODUCT_URL, brandPillars, customTierLine, faqs, formatCad, limits,
  pricingNotes, securityItems, settings, settingsFootnote, specialtyPacks, steps, tierRows, tiers, trustBadges, type SecurityIcon,
} from "@/data/blackBox";
import { resetTilt, trackTilt } from "@/lib/pointer";
import { applySEO, faqJsonLd } from "@/lib/seo";

const SECURITY_ICONS: Record<SecurityIcon, LucideIcon> = {
  server: ServerCog, harddrive: HardDrive, key: KeyRound, scroll: ScrollText, clock: Clock, wifioff: WifiOff, shield: ShieldCheck, file: FileText,
};

const pad = (n: number) => String(n).padStart(2, "0");

export default function BlackBox() {
  useEffect(() => {
    const prices = tiers.map(t => t.setupFrom);
    applySEO({
      title: "The Black Box: Private On-Premise AI for Clinics and Labs | ALTCTRL",
      description: "An AI appliance that runs entirely inside your clinic. Open-source models, full audit logs, and managed support across the GTA. Patient data stays in the building.",
      canonical: PRODUCT_URL,
      ogType: "product",
      image: "https://altctrl.run/og/black-box.png",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Product",
          name: PRODUCT_NAME,
          description: PRODUCT_PITCH,
          url: PRODUCT_URL,
          image: "https://altctrl.run/og/black-box.png",
          brand: { "@type": "Brand", name: "ALTCTRL Solutions" },
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "CAD",
            lowPrice: Math.min(...prices),
            highPrice: Math.max(...prices),
            offerCount: tiers.length,
          },
        },
        {
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "ALTCTRL Solutions",
          url: "https://altctrl.run",
          email: "jaleed01@altctrl.run",
          telephone: "+1-647-643-7979",
          areaServed: [{ "@type": "Place", name: "Greater Toronto Area" }, { "@type": "AdministrativeArea", name: "Ontario" }],
        },
        faqJsonLd(faqs),
      ],
    });
  }, []);

  return (
    <div className="blackbox-page bg-background min-h-screen text-foreground">
      <Navbar />
      <main>
        {/* 1. Hero */}
        <PageHero
          badge="ALTCTRL AI Labs"
          topRight="Founding clinics: now booking"
          form="blackbox"
          title={PRODUCT_NAME}
          lead={PRODUCT_PITCH}
          actions={<>
            <a href="#assessment" className="kinetic-button is-primary" data-magnetic="0.2">Book a private AI assessment <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a href="#tiers" className="kinetic-button" data-magnetic="0.2">See the tiers <ArrowDown size={16} aria-hidden="true" /></a>
          </>}
          footnote="Installed and supported in the GTA"
        >
          <p className="bb-hero-body">A sealed AI appliance that lives in your clinic, runs open-source models entirely on-site, and logs every interaction. Your team gets a modern AI assistant. Your patients' information never touches a public cloud.</p>
          <ul className="bb-trust" data-reveal="stagger" aria-label="At a glance">
            {trustBadges.map(badge => <li key={badge}><Check size={14} aria-hidden="true" />{badge}</li>)}
          </ul>
        </PageHero>

        {/* 2. The problem */}
        <section className="bb-section bb-problem" aria-labelledby="bb-problem-title">
          <div className="bb-inner bb-split">
            <div>
              <div className="section-eyebrow" data-scramble>// The problem</div>
              <SplitWords id="bb-problem-title" className="bb-h2">Your staff are already using AI. The question is where the data goes.</SplitWords>
            </div>
            <ScrubText className="bb-scrub" text={`Free chatbots are fast, but anything typed into them leaves your clinic. Under Ontario's health privacy law, your organization stays responsible for that information, wherever it ends up. ${PRODUCT_NAME} gives your team the same convenience without sending patient information to someone else's servers.`} />
          </div>
        </section>

        {/* 3. Why "Black Box" */}
        <section className="bb-section bb-why unfold" data-scroll="0.85" aria-labelledby="bb-why-title">
          <div className="bb-inner">
            <div className="section-eyebrow" data-scramble>// Why the name</div>
            <SplitWords id="bb-why-title" className="bb-h2">Named after the flight recorder, not the mystery.</SplitWords>
            <p className="bb-lead">On an aircraft, the black box is sealed, tamper-resistant, and records everything. That is the idea here.</p>
            <div className="bb-pillars" data-reveal="stagger">
              {brandPillars.map((pillar, i) => (
                <article key={pillar.title} className="bb-pillar" data-tilt onPointerMove={trackTilt} onPointerLeave={resetTilt}>
                  <span className="bb-pillar-index">{pad(i + 1)}</span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.body}</p>
                  <span className="bb-pillar-trace" aria-hidden="true" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <VelocityMarquee words={["SEALED.", "RECORDED.", "ACCOUNTABLE."]} />

        {/* 4. How it works */}
        <section className="bb-section bb-how" data-scroll aria-labelledby="bb-how-title">
          <div className="bb-inner">
            <div className="section-eyebrow" data-scramble>// How it works</div>
            <SplitWords id="bb-how-title" className="bb-h2">Three steps. One local team.</SplitWords>
            <ol className="bb-steps" data-reveal="stagger">
              {steps.map((step, i) => (
                <li key={step.title} className="bb-step">
                  <span className="bb-step-index" aria-hidden="true">{pad(i + 1)}</span>
                  <h3>{step.title}.</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
            <div className="bb-steps-line" aria-hidden="true"><span /></div>
          </div>
        </section>

        {/* 5. Use cases by setting */}
        <section className="bb-section bb-uses unfold" data-scroll="0.85" aria-labelledby="bb-uses-title">
          <div className="bb-inner">
            <div className="section-eyebrow" data-scramble>// What your team uses it for</div>
            <SplitWords id="bb-uses-title" className="bb-h2">Drafting, summarizing, searching. Reviewed by your people.</SplitWords>
            <Tabs defaultValue={settings[0].id} className="bb-tabs">
              <TabsList className="bb-tab-list" aria-label="Settings">
                {settings.map(setting => <TabsTrigger key={setting.id} value={setting.id} className="bb-tab">{setting.label}</TabsTrigger>)}
              </TabsList>
              {settings.map(setting => (
                <TabsContent key={setting.id} value={setting.id} className="bb-tab-panel">
                  <ul className="bb-uses-list">
                    {setting.uses.map((use, i) => <li key={use} style={{ "--i": i } as React.CSSProperties}><span>{pad(i + 1)}</span>{use}</li>)}
                  </ul>
                  {setting.note && <p className="bb-uses-note">{setting.note}</p>}
                </TabsContent>
              ))}
            </Tabs>
            <p className="bb-footnote">{settingsFootnote}</p>
          </div>
        </section>

        {/* 6. Tiers */}
        <section id="tiers" className="bb-section bb-tiers" aria-labelledby="bb-tiers-title">
          <div className="bb-inner">
            <div className="section-eyebrow" data-scramble>// Tiers</div>
            <SplitWords id="bb-tiers-title" className="bb-h2">Three sizes. Same sealed design.</SplitWords>
            <div className="bb-tier-grid" data-reveal="stagger">
              {tiers.map(tier => (
                <article key={tier.id} className={`bb-tier ${tier.recommended ? "is-recommended" : ""}`} data-tilt="0.4" onPointerMove={trackTilt} onPointerLeave={resetTilt} aria-labelledby={`tier-${tier.id}`}>
                  {tier.recommended && <span className="bb-tier-flag">Recommended</span>}
                  <h3 id={`tier-${tier.id}`}>{tier.name}</h3>
                  <p className="bb-tier-best">{tier.bestFor}</p>
                  <p className="bb-tier-size">{tier.sizedFor}</p>
                  <div className="bb-tier-price">
                    <span className="bb-tier-from">Setup from</span>
                    <strong>{formatCad(tier.setupFrom)}</strong>
                    <span className="bb-tier-monthly">+ {formatCad(tier.managedMonthly)}/mo managed service</span>
                    <span className="bb-tier-sub">
                      Or all-in subscription, 36 months, $0 down: {tier.subscriptionMonthly ? <>from <b>{formatCad(tier.subscriptionMonthly)}/mo</b></> : <b>quote</b>}
                    </span>
                  </div>
                  <dl className="bb-tier-rows">
                    {tierRows.map(row => (
                      <div key={row.key}>
                        <dt>{row.label}</dt>
                        <dd>{String(tier[row.key])}</dd>
                      </div>
                    ))}
                  </dl>
                  <a href="#assessment" className={`kinetic-button ${tier.recommended ? "is-primary" : ""}`}>Book an assessment <ArrowUpRight size={16} aria-hidden="true" /></a>
                </article>
              ))}
            </div>
            <p className="bb-custom-line"><ServerCog size={18} aria-hidden="true" /> {customTierLine} <a href="#assessment">Talk to us</a></p>
            <ul className="bb-pricing-notes">{pricingNotes.map(note => <li key={note}>{note}</li>)}</ul>
          </div>
        </section>

        {/* 7. Specialty packs */}
        <section className="bb-section bb-packs unfold" data-scroll="0.85" aria-labelledby="bb-packs-title">
          <div className="bb-inner bb-split">
            <div>
              <div className="section-eyebrow" data-scramble>// Specialty packs</div>
              <SplitWords id="bb-packs-title" className="bb-h2">Ready for your specialty on day one.</SplitWords>
              <p className="bb-lead">Every {PRODUCT_SHORT_NAME} ships with a Specialty Pack for your setting: note and letter templates, patient-education drafting prompts, a library of public guidelines you choose to load, and a test suite we run before go-live so you can see how it performs on your kind of work.</p>
              <ul className="bb-packs-list" data-reveal="stagger" aria-label="Specialty packs">
                {specialtyPacks.map(pack => <li key={pack}>{pack}</li>)}
              </ul>
            </div>
            <aside className="bb-tuning" data-tilt="0.5" onPointerMove={trackTilt} onPointerLeave={resetTilt}>
              <span className="bb-tuning-icon"><Lock size={20} aria-hidden="true" /></span>
              <h3>Custom tuning, done inside your walls.</h3>
              <p>If your clinic has its own way of writing letters, reports, or notes, we can teach the model your format using de-identified examples, on the box itself. You get a before-and-after test report.</p>
              <p className="bb-tuning-promise">If tuning does not measurably beat a well-configured standard model on your tasks, we tell you and you don't pay for it.</p>
            </aside>
          </div>
        </section>

        {/* 8. Security and privacy */}
        <section className="bb-section bb-security" aria-labelledby="bb-security-title">
          <div className="bb-inner">
            <div className="bb-security-head">
              <div>
                <div className="section-eyebrow" data-scramble>// Security and privacy</div>
                <SplitWords id="bb-security-title" className="bb-h2">Built for Ontario's health privacy rules.</SplitWords>
                <p className="bb-lead">Designed to support your PHIPA obligations, from the hardware up.</p>
              </div>
              <BlackBoxCube className="is-section" />
            </div>
            <div className="bb-security-grid" data-reveal="stagger">
              {securityItems.map(item => {
                const Icon = SECURITY_ICONS[item.icon];
                return (
                  <article key={item.title} className="bb-security-item" data-tilt="0.6" onPointerMove={trackTilt} onPointerLeave={resetTilt}>
                    <Icon size={22} aria-hidden="true" />
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 9. Honest limits */}
        <section className="bb-section bb-limits unfold" data-scroll="0.85" aria-labelledby="bb-limits-title">
          <div className="bb-inner bb-split">
            <div>
              <div className="section-eyebrow" data-scramble>// Honest limits</div>
              <SplitWords id="bb-limits-title" className="bb-h2">What the {PRODUCT_SHORT_NAME} is not.</SplitWords>
            </div>
            <ul className="bb-limits-list" data-reveal="stagger">
              {limits.map(limit => <li key={limit}><X size={18} aria-hidden="true" /><p>{limit}</p></li>)}
            </ul>
          </div>
        </section>

        {/* 10. FAQ */}
        <section className="bb-section bb-faq" aria-labelledby="bb-faq-title">
          <div className="bb-inner bb-split">
            <div>
              <div className="section-eyebrow" data-scramble>// FAQ</div>
              <SplitWords id="bb-faq-title" className="bb-h2">Questions clinics ask first.</SplitWords>
            </div>
            <Accordion type="single" collapsible className="bb-accordion">
              {faqs.map((faq, i) => (
                <AccordionItem key={faq.q} value={`faq-${i}`} className="bb-accordion-item">
                  <AccordionTrigger className="bb-accordion-trigger"><span className="bb-faq-index">{pad(i + 1)}</span><span className="bb-faq-q">{faq.q}</span></AccordionTrigger>
                  <AccordionContent className="bb-accordion-content">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* 11. Final CTA + form */}
        <section id="assessment" className="bb-section bb-assessment" data-scroll aria-labelledby="bb-assessment-title">
          <div className="hero-glow" aria-hidden="true" />
          <div className="bb-inner bb-split">
            <div className="bb-assessment-copy">
              <div className="section-eyebrow" data-scramble>// Book a private AI assessment</div>
              <SplitWords id="bb-assessment-title" className="bb-h2">See it running on your own workflows.</SplitWords>
              <p className="bb-lead">Book a free 30-minute assessment. We'll show a live demo with sample data and tell you honestly whether the {PRODUCT_SHORT_NAME} fits.</p>
              <ul className="bb-assessment-points">
                <li><Check size={16} aria-hidden="true" /> Free, 30 minutes, on-site or by video</li>
                <li><Check size={16} aria-hidden="true" /> Live demo with sample data only</li>
                <li><Check size={16} aria-hidden="true" /> Reply within one business day</li>
              </ul>
            </div>
            <BlackBoxAssessmentForm />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
