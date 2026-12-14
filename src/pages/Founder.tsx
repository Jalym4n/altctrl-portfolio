import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LabsProducts from "@/components/LabsProducts";
import ParticleArtwork from "@/components/ParticleArtwork";
import ScrubText from "@/components/ScrubText";
import SplitWords from "@/components/SplitWords";
import VelocityMarquee from "@/components/VelocityMarquee";
import WordSphere from "@/components/WordSphere";
import { labsProducts } from "@/data/labsProducts";
import { trackHeroPointer } from "@/lib/pointer";
import { assembleThenDissolve } from "@/lib/sceneMotion";
import { applySEO } from "@/lib/seo";

const timeline = [
  {
    when: "Jun 2026 – Present",
    role: "Medical Laboratory Technician",
    org: "Community diagnostic laboratory, Ontario",
    note: "High-volume hematology, chemistry, and urinalysis on automated analyzers; quality control and data integrity in a regulated, accredited lab.",
  },
  {
    when: "Dec 2023 – Present",
    role: "Founder & Principal Consultant",
    org: "ALTCTRL Solutions, Mississauga",
    note: "Founded an IT services company for households, clinics, and small businesses. Leads AI Labs, building privacy-first AI and security tools for healthcare.",
  },
  {
    when: "Feb 2024 – Dec 2025",
    role: "Medical Device & Ophthalmic Sales Representative",
    org: "Prism Eye Institute, Southern Ontario",
    note: "Onboarded and trained multi-site eye-care clinics on diagnostic equipment and treatment technologies; 15+ clinical training sessions.",
  },
  {
    when: "Dec 2022 – Sep 2023",
    role: "Clinical Ophthalmic Technician",
    org: "Prism Eye Institute, Mississauga and Brampton",
    note: "OCT, retinal imaging, and visual fields in high-volume specialty clinics; patient intake and clinical documentation.",
  },
  {
    when: "Dec 2021 – Sep 2022",
    role: "Medical Laboratory Technician",
    org: "Community diagnostic laboratory, Ontario",
    note: "Chemistry and hematology testing with strict quality control and documentation.",
  },
];

const skills = [
  {
    title: "Security & Privacy",
    items: ["Privacy engineering and de-identification", "LLM security and prompt injection", "Threat modelling (STRIDE)", "Cryptographic integrity (HMAC, hash chains)", "API security and OAuth / SMART on FHIR"],
  },
  {
    title: "AI & Data",
    items: ["Retrieval-augmented generation (RAG)", "Fine-tuning open-weight LLMs", "Python, SQL", "Detection evaluation (precision, recall)", "Dashboards and reporting"],
  },
  {
    title: "Healthcare",
    items: ["Clinical laboratory operations and QC", "Ophthalmic diagnostics", "Clinic workflows and EMR documentation", "Ontario health privacy context (PHIPA)"],
  },
  {
    title: "Infrastructure",
    items: ["Networks and workstation fleets", "Microsoft 365 and Google Workspace", "Cloud: Azure, AWS, GCP", "Data recovery and BitLocker remediation", "Hardware and board-level repair"],
  },
];

const interests = [
  "Privacy-preserving AI for clinical settings",
  "Detecting insider threats and inappropriate access to health records",
  "Security of health-data APIs and interoperability standards",
  "Making security practical for small organizations without IT staff",
];

const story = [
  "In the lab, I learned that data can pass every check and still be wrong. We caught drifting analyzers by watching trends, not thresholds, because a patient’s result depended on it. That habit of looking for the problem before it becomes a failure is the core of how I approach security.",
  "In clinics, I saw how much sensitive information moves through a normal day: intake forms, imaging, referral letters, and now AI tools that staff want to use but aren’t sure are safe. Running ALTCTRL, I set up networks and cloud systems for clinics that have no IT staff of their own, and saw how much depends on getting the basics right.",
  "AI Labs is where those experiences meet. Each project below tackles a specific way patient data is put at risk, and each one ships with a threat model, automated tests, and an honest account of its limitations.",
];

const stats = [
  { value: "5", label: "Years inside Ontario healthcare" },
  { value: "15+", label: "Clinical training sessions delivered" },
  { value: String(labsProducts.length), label: "Security projects in AI Labs" },
  { value: "2023", label: "Founded ALTCTRL Solutions" },
];

const career = [
  ...timeline,
  { when: "2021 – 2026", role: "Bachelor of Science", org: "McMaster University, Hamilton, Ontario", note: "Undergraduate science degree, completed alongside clinical laboratory and ophthalmic work." },
];

const sphereWords = skills.flatMap(group => group.items.map(item => item.replace(/\s*\(.*?\)/g, "").replace(/ and .*$/, "")));

function Letters({ text, offset }: { text: string; offset: number }) {
  return <>{Array.from(text).map((char, i) => <span key={i} aria-hidden="true" className="hero-letter" style={{ "--i": i + offset, "--drift": (((i + offset) * 37) % 7) - 3 } as React.CSSProperties}>{char}</span>)}</>;
}

const Founder = () => {
  useEffect(() => {
    applySEO({
      title: "Jaleed Ahmad — Founder, ALTCTRL Solutions",
      description:
        "Jaleed Ahmad builds security and privacy tools for healthcare. Founder of ALTCTRL Solutions, with a background in clinical laboratory work, ophthalmic diagnostics, and clinic IT.",
      canonical: "https://altctrl.run/founder",
      ogType: "profile",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "Person",
        name: "Jaleed Ahmad",
        url: "https://altctrl.run/founder",
        image: "https://altctrl.run/jaleed-ahmad.jpg",
        jobTitle: "Founder",
        worksFor: { "@type": "Organization", name: "ALTCTRL Solutions", url: "https://altctrl.run" },
        alumniOf: { "@type": "CollegeOrUniversity", name: "McMaster University" },
        sameAs: ["https://github.com/Jalym4n"],
      },
    });
  }, []);

  return (
    <div className="founder-page bg-background min-h-screen text-foreground">
      <Navbar />
      <main>
        {/* Hero — a particle double helix, for the lab bench this work started at */}
        <section className="founder-hero" data-scroll data-hero onPointerMove={trackHeroPointer}>
          <div className="hero-glow" aria-hidden="true" />
          <div className="founder-art">
            <div className="founder-art-ring" aria-hidden="true" />
            <ParticleArtwork
              forms={["cloud", "helix"]}
              colors={["metal", "lime"]}
              target={assembleThenDissolve}
              resting={1}
              spin={0.12}
              cameraZ={6.8}
            />
            <div className="founder-art-hud" aria-hidden="true"><span>Fig. 01 / Lab bench to code</span><span>Rendered in particles</span></div>
          </div>
          <div className="founder-hero-inner">
            <div className="page-hero-topline"><span className="page-hero-badge">Founder · ALTCTRL Solutions</span><span>Mississauga, Ontario / Canada</span></div>
            <h1 className="founder-name" aria-label="Jaleed Ahmad">
              <span className="founder-line"><Letters text="JALEED" offset={0} /></span>
              <span className="founder-line is-accent"><Letters text="AHMAD" offset={6} /></span>
            </h1>
            <div className="founder-statement">
              <p className="founder-tagline">Security and privacy for healthcare. I build tools that protect patient data in the places I’ve seen it put at risk.</p>
              <p className="founder-sub">Five years inside Ontario healthcare, across diagnostic laboratories and specialty eye clinics, and the founder of ALTCTRL Solutions, an IT services company and AI Labs research division. BSc, McMaster University.</p>
              <div className="page-hero-actions">
                <a href="#projects" className="kinetic-button is-primary" data-magnetic="0.2">See my projects <ArrowUpRight size={16} /></a>
                <a href="https://github.com/Jalym4n" target="_blank" rel="noreferrer" className="kinetic-button" data-magnetic="0.2">GitHub</a>
                <a href="mailto:jaleed01@altctrl.run" className="kinetic-button" data-magnetic="0.2">Email</a>
              </div>
            </div>
          </div>
          <div className="page-hero-bottom founder-hero-bottom">
            <span className="page-hero-scroll"><ArrowDown size={16} aria-hidden="true" /> Scroll to explore</span>
            <span>Lab bench / Clinic / Code</span>
            <span>BSc · McMaster University</span>
          </div>
        </section>

        {/* Numbers */}
        <section className="founder-stats" aria-label="At a glance">
          <div className="founder-stats-grid" data-reveal="stagger">
            {stats.map(stat => (
              <div key={stat.label} className="founder-stat" data-tilt="0.6">
                <span className="founder-stat-value" data-count>{stat.value}</span>
                <span className="founder-stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Story */}
        <section className="founder-story">
          <div className="founder-story-grid">
            <figure className="founder-photo" data-tilt="0.8">
              <img src="/jaleed-ahmad.jpg" alt="Jaleed Ahmad" width={480} height={480} loading="lazy" />
              <span className="founder-photo-scan" aria-hidden="true" />
              <figcaption><span>Jaleed Ahmad</span><span>Founder / Principal consultant</span></figcaption>
            </figure>
            <div className="founder-story-copy">
              <div className="section-eyebrow" data-scramble>// why i build this</div>
              <SplitWords className="founder-h2">From the bench to security</SplitWords>
              {story.map(paragraph => <ScrubText key={paragraph.slice(0, 24)} text={paragraph} />)}
            </div>
          </div>
        </section>

        <VelocityMarquee words={["LAB BENCH.", "CLINIC.", "CODE."]} />

        {/* Experience — pinned horizontal timeline */}
        <section className="founder-timeline" data-scroll style={{ "--count": career.length } as React.CSSProperties} aria-labelledby="experience-title">
          <div className="timeline-sticky">
            <div className="timeline-head">
              <div>
                <div className="section-eyebrow" data-scramble>// background</div>
                <SplitWords id="experience-title" className="founder-h2">Experience</SplitWords>
              </div>
              <span className="timeline-hint" aria-hidden="true">Scroll →</span>
            </div>
            <ol className="timeline-track">
              {career.map((item, i) => (
                <li key={`${item.role}-${item.when}`} className="timeline-card" data-tilt="0.5">
                  <span className="timeline-index">{String(i + 1).padStart(2, "0")} / {String(career.length).padStart(2, "0")}</span>
                  <span className="timeline-when">{item.when}</span>
                  <h3>{item.role}</h3>
                  <span className="timeline-org">{item.org}</span>
                  <p>{item.note}</p>
                </li>
              ))}
            </ol>
            <div className="timeline-progress" aria-hidden="true"><span /></div>
          </div>
        </section>

        {/* Projects */}
        <div className="paper-stage" data-scroll="0.85">
          <LabsProducts
            id="projects"
            eyebrow="// security projects"
            title={<>What I&apos;m <span className="text-accent">building</span></>}
            intro="Four projects on one theme: protecting patient data in AI prompts, health-record access, health-data APIs, and small-clinic IT."
          />
        </div>

        {/* Skills */}
        <section className="founder-skills">
          <div className="founder-skills-grid">
            <div className="founder-skills-sphere">
              <WordSphere words={sphereWords} />
            </div>
            <div>
              <div className="section-eyebrow" data-scramble>// skills</div>
              <SplitWords className="founder-h2">What I work with</SplitWords>
              <div className="skill-cards" data-reveal="stagger">
                {skills.map((group, i) => (
                  <div key={group.title} className="skill-card" data-tilt="0.6">
                    <span className="skill-index">{String(i + 1).padStart(2, "0")}</span>
                    <h3>{group.title}</h3>
                    <ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Interests + community */}
        <section className="founder-interests unfold" data-scroll="0.85">
          <div className="founder-interests-inner">
            <div className="section-eyebrow" data-scramble>// research interests</div>
            <SplitWords className="founder-h2">Where I’m pointed next</SplitWords>
            <ol className="interest-list" data-reveal="stagger">
              {interests.map((interest, i) => (
                <li key={interest} className="interest-row"><span>{String(i + 1).padStart(2, "0")}</span><p>{interest}</p><ArrowUpRight aria-hidden="true" /></li>
              ))}
            </ol>
            <div className="community-card" data-reveal data-tilt="0.5">
              <div className="section-eyebrow" data-scramble>// community</div>
              <p>
                Volunteer with <span className="text-foreground">Humanity First Canada</span>, including the Shelter Bus, Toronto&apos;s mobile overnight
                shelter for people experiencing homelessness, and the Feed a Family food bank.
              </p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="founder-contact">
          <div className="section-eyebrow" data-scramble>// get in touch</div>
          <SplitWords className="founder-contact-title">Let’s talk research, collaboration, or a project.</SplitWords>
          <a href="mailto:jaleed01@altctrl.run" className="founder-email" data-magnetic="0.12">jaleed01@altctrl.run <ArrowUpRight aria-hidden="true" /></a>
          <div className="founder-contact-links">
            <a href="https://github.com/Jalym4n" target="_blank" rel="noreferrer" className="kinetic-button" data-magnetic="0.2">GitHub <ArrowUpRight size={16} /></a>
            <Link to="/ai-labs" className="kinetic-button" data-magnetic="0.2">← Back to AI Labs</Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Founder;
