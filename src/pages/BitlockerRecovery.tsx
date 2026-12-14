import { useEffect } from "react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import VelocityMarquee from "@/components/VelocityMarquee";
import SplitWords from "@/components/SplitWords";
import StickyCallButton from "@/components/StickyCallButton";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { applySEO, faqJsonLd } from "@/lib/seo";

const trustItems = [
  { k: "No fix", v: "no fee" },
  { k: "Diagnosis", v: "Waived on Repair" },
  { k: "Price-beat", v: "15% under written quotes" },
  { k: "Same-day", v: "Waived on Repair" },
];

const steps = [
  {
    n: "01",
    t: "Free initial assessment",
    d: "Send your device details and the screen you're seeing. We confirm whether recovery is feasible before you commit.",
  },
  {
    n: "02",
    t: "Verify ownership",
    d: "We require proof of ownership (purchase receipt, Microsoft account, or original packaging). We do not bypass security on devices we cannot verify.",
  },
  {
    n: "03",
    t: "In-person recovery",
    d: "BitLocker work is performed in person — at our workshop or on-site for enterprise. Remote BitLocker recovery is not offered.",
  },
  {
    n: "04",
    t: "Return & handover",
    d: "Device returned with access restored, data intact where possible, and a written summary of the work performed.",
  },
];

const faqs = [
  {
    q: "Can you recover BitLocker remotely?",
    a: "No. BitLocker recovery is performed in person only — either at our workshop, your home, or your office. This is a deliberate policy: it protects you and us, and it is the only responsible way to verify ownership.",
  },
  {
    q: "What devices are eligible?",
    a: "Most consumer and business Windows laptops and desktops with TPM-backed BitLocker. Devices managed under corporate Intune / Active Directory tenancies must be unlocked through your IT administrator — we cannot bypass enterprise device policies.",
  },
  {
    q: "Do I need my recovery key?",
    a: "Not necessarily. If you have it, the process is faster. If you don't, we work through the legitimate Microsoft account / OEM recovery pathways available for your device. We do not crack drives.",
  },
  {
    q: "How much does it cost?",
    a: "Diagnosis is free and is waived entirely if the recovery proceeds. Recovery itself starts from CA$80 depending on device, time required, and any data-recovery work needed. You receive a fixed quote before any work begins.",
  },
  {
    q: "How long does it take?",
    a: "Most eligible devices are recovered within 24–48 hours. Same-day capacity is available for urgent cases.",
  },
  {
    q: "Will I lose my data?",
    a: "In the majority of recoveries, data is preserved intact. Where the drive itself is failing, we offer additional data-recovery work and quote separately before proceeding.",
  },
];

const BitlockerRecovery = () => {
  const why = useScrollReveal();
  const proc = useScrollReveal();
  const faq = useScrollReveal();
  const cta = useScrollReveal();

  useEffect(() => {
    applySEO({
      title: "BitLocker Recovery — ALTCTRL Solutions",
      description:
        "Locked out by BitLocker? In-person BitLocker recovery for eligible Windows devices. Free diagnosis, no-fix-no-fee, same-day capacity.",
      canonical: "https://altctrl.run/bitlocker-recovery",
      jsonLd: faqJsonLd(faqs),
    });
  }, []);

  return (
    <div className="bg-background min-h-screen text-foreground">
      <Navbar />

      <PageHero
        badge="Available today · Mississauga & GTA · In-person"
        form="lock"
        title={<>Mississauga's Same-Day <span className="text-primary">BitLocker Recovery.</span></>}
        lead="ALTCTRL is a specialised IT practice providing BitLocker recovery for eligible Windows devices. Free diagnosis, no-fix-no-fee, and a written 15% price-beat against any comparable quote."
        actions={<>
          <a href="#bl-contact" className="kinetic-button is-primary" data-magnetic="0.2">Request free diagnosis →</a>
          <a href="mailto:jaleed01@altctrl.run?subject=BitLocker%20Recovery" className="kinetic-button">Email the workshop</a>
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
      <VelocityMarquee words={["UNLOCK.", "RECOVER.", "VERIFY."]} />

      {/* Why ALTCTRL */}
      <section className="px-6 md:px-20 py-20 md:py-24 bg-background">
        <div ref={why.ref} className={`max-w-6xl mx-auto ${why.isVisible ? "scroll-visible" : "scroll-hidden"}`}>
          <div className="text-[12px] tracking-[4px] text-faint uppercase mb-3" data-scramble>// why altctrl</div>
          <SplitWords className="font-display text-[clamp(30px,4vw,46px)] tracking-[-0.02em] mb-12 max-w-3xl">
            BitLocker recovery done <span className="text-primary">properly</span> — not bypassed.
          </SplitWords>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5" data-reveal="stagger">
            {[
              {
                t: "Eligible devices only",
                d: "We work with consumer and small-business Windows devices with TPM-backed BitLocker. Enterprise-managed (Intune / AD) devices must go via your IT administrator.",
              },
              {
                t: "Ownership verified",
                d: "Every recovery requires proof of ownership. This protects you, protects us, and is non-negotiable — it is what separates a recovery service from a security threat.",
              },
              {
                t: "In-person, deliberately",
                d: "BitLocker recovery is performed at our workshop or on-site only. We do not offer remote BitLocker work — remote rescue is for separate, non-encryption issues.",
              },
              {
                t: "Transparent pricing",
                d: "Free diagnosis, fixed written quote before work begins, and a 15% price-beat guarantee against any comparable written quote you have received.",
              },
              {
                t: "Same-day capacity",
                d: "Urgent cases can be triaged the same day. We hold rush slots for business-critical and time-sensitive situations.",
              },
              {
                t: "Insured & accountable",
                d: "Operated under ALTCTRL Solutions with professional liability cover and a documented audit trail for every device handled.",
              },
            ].map((c) => (
              <div key={c.t} className="bg-surface2 border border-border rounded-md p-6 hover:border-primary/60 transition-colors" data-tilt>
                <div className="font-display text-xl text-foreground mb-3">{c.t}</div>
                <p className="text-sm text-dim leading-relaxed">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="unfold px-6 md:px-20 py-20 md:py-24 bg-surface bg-noise" data-scroll="0.85">
        <div ref={proc.ref} className={`max-w-6xl mx-auto ${proc.isVisible ? "scroll-visible" : "scroll-hidden"}`}>
          <div className="text-[12px] tracking-[4px] text-faint uppercase mb-3" data-scramble>// process</div>
          <SplitWords className="font-display text-[clamp(30px,4vw,46px)] tracking-[-0.02em] mb-12 max-w-3xl">
            Four steps from <span className="text-primary">locked</span> to <span className="text-primary">restored</span>.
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
      <section className="px-6 md:px-20 py-20 md:py-24 bg-background">
        <div ref={faq.ref} className={`max-w-4xl mx-auto ${faq.isVisible ? "scroll-visible" : "scroll-hidden"}`}>
          <div className="text-[12px] tracking-[4px] text-faint uppercase mb-3" data-scramble>// frequently asked</div>
          <SplitWords className="font-display text-[clamp(30px,4vw,46px)] tracking-[-0.02em] mb-10">
            BitLocker, <span className="text-primary">answered.</span>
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

      {/* CTA / Contact */}
      <section id="bl-contact" className="unfold px-6 md:px-20 py-20 md:py-24 bg-surface bg-noise bg-circuit relative" data-scroll="0.85">
        <div className="absolute inset-0 glow-bottom pointer-events-none" />
        <div ref={cta.ref} className={`relative max-w-4xl mx-auto ${cta.isVisible ? "scroll-visible" : "scroll-hidden"}`}>
          <div className="text-[12px] tracking-[4px] text-faint uppercase mb-3 text-center" data-scramble>// request diagnosis</div>
          <SplitWords className="font-display text-[clamp(32px,4.4vw,52px)] tracking-[-0.02em] mb-4 text-center">
            Get your device <span className="text-primary">unlocked.</span>
          </SplitWords>
          <p className="text-sm md:text-base text-dim leading-relaxed text-center max-w-2xl mx-auto mb-10">
            Send a few details about your device and the screen you're seeing. We respond within one business day — sooner for rush requests.
          </p>

          <form
            action="mailto:jaleed01@altctrl.run"
            method="post"
            encType="text/plain"
            className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-surface2 border border-border rounded-md p-6 md:p-8"
          >
            <div className="flex flex-col gap-2">
              <label className="text-[11px] tracking-[3px] text-faint uppercase">Your name</label>
              <input
                name="name"
                type="text"
                required
                placeholder="Full name"
                className="bg-background border border-border text-foreground text-sm p-3.5 outline-none focus:border-primary transition-colors rounded-md"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[11px] tracking-[3px] text-faint uppercase">Contact</label>
              <input
                name="contact"
                type="text"
                required
                placeholder="Email or phone"
                className="bg-background border border-border text-foreground text-sm p-3.5 outline-none focus:border-primary transition-colors rounded-md"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[11px] tracking-[3px] text-faint uppercase">Device</label>
              <input
                name="device"
                type="text"
                placeholder="Make & model (e.g. Dell XPS 13)"
                className="bg-background border border-border text-foreground text-sm p-3.5 outline-none focus:border-primary transition-colors rounded-md"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[11px] tracking-[3px] text-faint uppercase">Urgency</label>
              <select
                name="urgency"
                className="bg-background border border-border text-foreground text-sm p-3.5 outline-none focus:border-primary transition-colors rounded-md"
              >
                <option>Standard</option>
                <option>Same-day / rush</option>
                <option>Critical</option>
              </select>
            </div>
            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="text-[11px] tracking-[3px] text-faint uppercase">What does the screen say?</label>
              <textarea
                name="message"
                required
                placeholder="Recovery key prompt, error code, when it started, whether you have the recovery key…"
                className="bg-background border border-border text-foreground text-sm p-3.5 outline-none focus:border-primary transition-colors resize-none h-32 rounded-md"
              />
            </div>
            <button
              type="submit"
              className="md:col-span-2 w-full font-mono text-[13px] tracking-[3px] text-primary-foreground bg-primary py-4 uppercase cursor-pointer hover:bg-primary/85 transition-colors border-none rounded-md"
            >
              Send request →
            </button>
            <p className="md:col-span-2 text-[11px] tracking-[2px] text-faint text-center uppercase">
              Or email directly: jaleed01@altctrl.run
            </p>
          </form>
        </div>
      </section>

      <Footer />
      <StickyCallButton />
    </div>
  );
};

export default BitlockerRecovery;
