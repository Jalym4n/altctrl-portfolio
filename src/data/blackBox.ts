/*
 * The Black Box: every name, price and piece of tier data for the product page lives here,
 * so the product can be renamed or repriced without touching components.
 *
 * Copy rules (see context.md, A3): no em dashes, Canadian spelling, no compliance or
 * certification claims, AI output is always paired with human review.
 */

/** Full product name. The name may change (trademark search pending): edit it here only. */
export const PRODUCT_NAME = "The Black Box";
/** Short form for navigation, links and running copy. */
export const PRODUCT_SHORT_NAME = "Black Box";
export const PRODUCT_PATH = "/black-box";
export const PRODUCT_URL = `https://altctrl.run${PRODUCT_PATH}`;

export const PRODUCT_PITCH = "Private AI for clinics and labs. Patient data stays in the building.";
export const PRODUCT_CARD_SUB = "Private, on-premise AI for clinics and labs";
export const PRODUCT_BOOKING_BADGE = "Founding clinics: now booking";

export const trustBadges = [
  "Runs 100% on-site",
  "No patient data sent to cloud AI",
  "Full audit log",
  "Installed and supported in the GTA",
];

export const brandPillars = [
  { title: "Sealed", body: "The AI runs on hardware inside your walls." },
  { title: "Recorded", body: "Every prompt and response is logged for your privacy officer." },
  { title: "Accountable", body: "See which model answered, when, and for whom." },
];

export const steps = [
  { title: "Assess", body: "We visit, map the workflows worth automating, and check your network, space, and privacy setup." },
  { title: "Install", body: "We deliver a configured, encrypted unit, connect it to your network, set up staff accounts, and load your clinic's own documents: policies, templates, procedures." },
  { title: "Operate", body: "We handle updates, model upgrades, monitoring, and support. Your data stays put. Our remote access is off by default and only opens when you allow it." },
];

export interface UseCaseSetting { id: string; label: string; uses: string[]; note?: string }

export const settings: UseCaseSetting[] = [
  {
    id: "clinics",
    label: "Clinics",
    uses: [
      "Draft referral and consult letters",
      "Summarize long incoming reports and faxed documents",
      "Turn rough notes into your note template",
      "Write patient instruction sheets in plain language and other languages",
      "Answer \"what's our policy on...?\" from your own manuals",
      "Fill routine forms from information staff provide",
    ],
  },
  {
    id: "eye-care",
    label: "Eye care",
    uses: [
      "Draft report letters to family physicians",
      "Summarize the text of imaging and test reports",
      "Patient education handouts: dry eye, diabetic eye exams, post-op care",
      "Recall and follow-up message drafts",
      "Front-desk policy and billing Q&A from your own documents",
    ],
  },
  {
    id: "fertility",
    label: "Fertility",
    uses: [
      "Plain-language explainers for consent forms and treatment steps, reviewed by your team",
      "Patient instruction and calendar letters from your templates",
      "Internal protocol and SOP search",
      "Drafting responses to routine patient messages",
      "Summarizing referral packages",
    ],
  },
  {
    id: "laboratories",
    label: "Laboratories",
    uses: [
      "SOP and procedure Q&A for collectors and techs",
      "Drafting incident and non-conformance reports",
      "Extracting fields from scanned requisitions into a checklist for staff to verify",
      "Drafting standard client letters, such as specimen recollection requests",
      "Training quiz generation from your procedures",
    ],
  },
  {
    id: "hospitals",
    label: "Hospitals",
    uses: [
      "Department-level pilot units",
      "Policy and procedure search",
      "Meeting and committee summaries",
      "Education material drafting",
    ],
    note: "Hospitals have formal procurement. Talk to us about a departmental pilot.",
  },
];

export const settingsFootnote =
  "The Black Box drafts and summarizes. Your clinicians and staff review, edit, and decide. It does not diagnose or make clinical decisions.";

export interface Tier {
  id: string;
  name: string;
  bestFor: string;
  /** Placeholder until each tier is load tested: replace with e.g. "Up to 15 staff". */
  sizedFor: string;
  hardware: string;
  storage: string;
  models: string;
  documents: string;
  dictation: string;
  tuning: string;
  support: string;
  /** CAD, before HST. */
  setupFrom: number;
  /** CAD per month, before HST. */
  managedMonthly: number;
  /** CAD per month on the 36-month, $0-down subscription; null means quoted. */
  subscriptionMonthly: number | null;
  recommended?: boolean;
}

export const tiers: Tier[] = [
  {
    id: "clinic",
    name: "Black Box Clinic",
    bestFor: "Single-site clinics",
    sizedFor: "Sized for small teams",
    hardware: "128 GB unified-memory AI workstation (AMD Ryzen AI Max+ class)",
    storage: "2 TB encrypted, plus on-site encrypted backup",
    models: "General assistant, medical-tuned assistant, and speech-to-text",
    documents: "Included",
    dictation: "Included",
    tuning: "Add-on",
    support: "Business hours, next-business-day swap",
    setupFrom: 10900,
    managedMonthly: 399,
    subscriptionMonthly: 749,
  },
  {
    id: "pro",
    name: "Black Box Pro",
    bestFor: "Busy multi-provider and specialty clinics, labs",
    sizedFor: "Sized for medium teams",
    hardware: "NVIDIA DGX Spark class system, 128 GB unified memory",
    storage: "4 TB encrypted, plus on-site encrypted backup",
    models: "Adds a larger reasoning model and on-site custom tuning",
    documents: "Included",
    dictation: "Included",
    tuning: "Included, 1 project a year",
    support: "Business hours with priority, next-business-day swap",
    setupFrom: 17900,
    managedMonthly: 649,
    subscriptionMonthly: 1199,
    recommended: true,
  },
  {
    id: "max",
    name: "Black Box Max",
    bestFor: "Larger labs, hospital departments, multi-site groups",
    sizedFor: "Sized for large teams and heavier workloads",
    hardware: "Workstation with NVIDIA RTX PRO 6000 Blackwell (96 GB)",
    storage: "8 TB+ encrypted, plus on-site encrypted backup",
    models: "Adds the largest models and highest concurrency",
    documents: "Included",
    dictation: "Included",
    tuning: "Included, 2 projects a year",
    support: "Extended hours, priority, on-site",
    setupFrom: 44900,
    managedMonthly: 1490,
    subscriptionMonthly: null,
  },
];

/** Rows shown on every tier card, in order. */
export const tierRows: { key: keyof Tier; label: string }[] = [
  { key: "hardware", label: "Hardware" },
  { key: "storage", label: "Storage" },
  { key: "models", label: "Models included" },
  { key: "documents", label: "Private search of your documents" },
  { key: "dictation", label: "Dictation and transcription" },
  { key: "tuning", label: "On-site custom tuning" },
  { key: "support", label: "Support" },
];

export const pricingNotes = [
  "Prices in CAD, plus HST.",
  "Hardware prices change with the memory market; quotes are valid for 14 days.",
  "Managed service includes updates, model upgrades, monitoring, backups, and support.",
  "Founding-clinic pricing available for the first five installations.",
];

export const customTierLine = "Custom or multi-site? We size and quote a deployment across locations.";

export const specialtyPacks = ["Primary Care", "Eye Care", "Fertility", "Laboratory", "Physiotherapy and Rehab", "Dermatology", "Dental"];

export const securityItems = [
  { icon: "server", title: "On-site only", body: "Models run on the unit. No prompts or documents are sent to cloud AI providers." },
  { icon: "harddrive", title: "Encrypted at rest", body: "Full-disk encryption and encrypted on-site backups." },
  { icon: "key", title: "Staff accounts and roles", body: "Individual logins, admin roles, and optional sign-in with your existing Microsoft 365 accounts." },
  { icon: "scroll", title: "Audit log", body: "Who asked what, when, and which model answered. Exportable for your privacy officer." },
  { icon: "clock", title: "Retention you control", body: "Chat history is deleted automatically after the period you set." },
  { icon: "wifioff", title: "No inbound access", body: "Remote support only when you approve it, time-limited and logged. Air-gapped option available." },
  { icon: "shield", title: "Signed updates", body: "Software and model updates are verified before install." },
  { icon: "file", title: "Paperwork included", body: "Service-provider agreement, a privacy impact assessment template, and staff acceptable-use templates to support your PHIPA obligations." },
] as const;

export type SecurityIcon = (typeof securityItems)[number]["icon"];

export const limits = [
  "It is not a medical device and does not diagnose, triage, or recommend treatment.",
  "It can be wrong. Every output is a draft for a qualified person to review.",
  "Open-source models running locally are very capable, but the very largest cloud models still lead on the hardest reasoning tasks. We pick models that fit your work and test them before go-live.",
  "It does not meet your privacy obligations on its own. It removes one big risk, patient data leaving the building, and gives you the logs and documents to manage the rest.",
];

export const faqs = [
  { q: "Does any patient data leave our clinic?", a: "No prompts, documents, or outputs are sent off-site. The unit only reaches out to download signed software and model updates, and you can choose a fully offline (air-gapped) setup with updates delivered in person." },
  { q: "Do we still need our own privacy policies?", a: "Yes. Your organization remains the custodian of the information. We provide templates and documentation to make that easier." },
  { q: "Can it listen to appointments and write notes?", a: "It can transcribe dictation and recorded conversations on-site and draft notes in your template. Patient consent and clinician review are required, in line with Ontario privacy guidance on AI scribes." },
  { q: "Does it connect to our EMR?", a: "On day one, staff copy and paste, or export and import documents. Direct EMR integrations are on the roadmap and scoped per clinic." },
  { q: "What happens if the unit fails?", a: "We swap it next business day from local spare stock and restore from your encrypted on-site backup." },
  { q: "Which AI models does it run?", a: "Leading open-weight models from major research labs, including medical-specialized models, chosen per tier and tested for your tasks. We can supply a model set limited to models from specific countries of origin if your policies require it." },
  { q: "Can we own the hardware?", a: "Yes. Buy the unit outright plus a managed service plan, or choose the all-in monthly subscription." },
  { q: "Is this a cloud service with extra steps?", a: "No. The AI runs on the box. If our company disappeared tomorrow, the unit would keep working." },
  { q: "Who is behind this?", a: "ALTCTRL Solutions, a GTA IT company. The Black Box was designed by someone with a life-sciences degree and hands-on experience in community laboratory operations and in deploying local AI models." },
];

/* Assessment form options (context.md, A5). */
export const roleOptions = ["Clinic owner", "Physician or clinician", "Practice manager", "Lab manager", "Privacy officer", "IT", "Other"];
export const organizationTypes = ["Family or primary care", "Eye care", "Fertility", "Laboratory or collection site", "Physiotherapy or rehab", "Dental", "Dermatology or cosmetic", "Hospital department", "Other"];
export const staffCounts = ["1 to 5", "6 to 15", "16 to 40", "41 to 100", "100+"];
export const provinces = ["Ontario", "Alberta", "British Columbia", "Manitoba", "New Brunswick", "Newfoundland and Labrador", "Nova Scotia", "Prince Edward Island", "Quebec", "Saskatchewan", "Northwest Territories", "Nunavut", "Yukon"];
export const useCaseOptions = ["Letters and reports", "Notes from dictation", "Document summaries", "Policy and SOP search", "Patient education", "Forms", "Other"];

const cad = new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 });
/** "$10,900" style CAD formatting (the page states "CAD, plus HST" once). */
export const formatCad = (value: number) => cad.format(value).replace("CA", "");
