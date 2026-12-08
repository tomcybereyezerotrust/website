// All editable text and settings live here.

export const site = {
  phone: "(520) 224-8981",
  phoneHref: "tel:+15202248981",
  hours: "8:00 AM – 6:00 PM MST",
  /** Form service URL, e.g. "https://formspree.io/f/xxxxxxx". REQUIRED for the form to send. */
  formEndpoint: "",
  /** Calendar link (Calendly, Microsoft Bookings...). Empty = CTAs scroll to the form. */
  bookingUrl: "",
  /** Set to false if your logo image already includes the company name. */
  showNameBesideLogo: true,
  /** Privacy policy URL. Empty = link hidden. */
  privacyUrl: "",
};

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Approach", href: "#approach" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

export const trust = ["NCUA", "FFIEC", "GLBA Safeguards", "GDSA", "GCDA", "CySA+", "Security+ CE"];

export const pillars = [
  { title: "Examiner-aligned expertise", body: "Academically trained, industry certified, and fluent in NCUA, FFIEC, and GLBA frameworks. We speak the language your examiners speak." },
  { title: "Built for financial institutions", body: "Credit unions and community banks have distinct regulatory obligations. Our practice is built around them — not adapted to them." },
  { title: "Zero trust, done right", body: "Legacy security assumes everything inside your network is safe. That assumption fails. We architect environments where nothing is trusted by default — and everything is verified." },
  { title: "Measurable business impact", body: "Security spending has to survive budget scrutiny. We tie every control to outcomes your board and CFO care about: lower cyber insurance premiums, fewer audit findings, quantified risk reduction." },
];

export const services = [
  { tag: "01", title: "Ransomware Resilience", body: "Threat actors target credit unions precisely because downtime is unacceptable. We build a preventative path that turns a catastrophic event into an inconvenient one." },
  { tag: "02", title: "Security Awareness & Insider Risk", body: "Your strongest control is also your largest attack surface: your people. We train staff and implement behavioral monitoring consistent with FFIEC guidance on insider threat." },
  { tag: "03", title: "NCUA & GLBA Compliance Assessment", body: "A pre-exam gap assessment against NCUA examiner expectations and the GLBA Safeguards Rule. You'll know where you stand before your examiner does." },
];

export const plan = [
  "Control environment",
  "Risk assessment",
  "Control activities",
  "Accounting, information & communication systems",
  "Monitoring activities",
  "Cyber insurance",
];

export const team = [
  { name: "Tom Jewkes", role: "Founder", body: "Founded CyberEye in 2018. Holds a Master's in Cybersecurity, teaches cybersecurity at the University of Arizona, and brings more than 20 years in government and industry." },
  { name: "Dan Gavin", role: "Chief Cyber Guy", body: "Holds a Master's in Computer Engineering and industry certifications, with more than 25 years in industry and government." },
];

/**
 * Add only real quotes you have permission to publish.
 * The section stays hidden while this list is empty.
 * { quote: "...", name: "...", title: "CIO, Example Credit Union" }
 */
export const testimonials: { quote: string; name: string; title: string }[] = [];
