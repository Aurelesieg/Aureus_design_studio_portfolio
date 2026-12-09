import startingJson from "@/content/starting.json";

export type Settings = {
  name: string;
  studio: string;
  logoLetter: string;
  email: string;
  whatsapp: string;
  location: string;
};

export type NavItem = { label: string; href: string };
export type ChipIcon = "dot" | "grid" | "sparkle" | "diamond" | "mail";
export type HeroChip = { icon: ChipIcon; label: string; href: string };
export type HeroLink = { label: string; href: string };
export type HeroContent = {
  eyebrow: string;
  title: string;
  subtitle: string;
  primary: HeroLink;
  secondary: HeroLink;
  chips: HeroChip[];
};

export type StatRow = { name: string; value: string };
export type StatsCard = {
  value: string;
  label: string;
  description: string;
  bar: { segments: number; filled: number };
  rows?: StatRow[];
};
export type StatsContent = { eyebrow: string; title: string; subtitle: string; cards: StatsCard[] };
export type WorkItem = { client: string; type: string; slug: string };
export type WorkContent = {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: WorkItem[];
  allButton: HeroLink;
};
export type ServiceLine = { name: string; price: string };
export type ServiceTab = { id: string; label: string; lines: ServiceLine[] };
export type SwatchToken = "accent" | "bg" | "text" | "accent-secondary";
export type Swatch = { name: string; role: string; token: SwatchToken };
export type ServicePhone = { eyebrow: string; title: string; swatches: Swatch[]; type: string };
export type ServicesContent = {
  eyebrow: string;
  title: string;
  subtitle: string;
  tabs: ServiceTab[];
  phone: ServicePhone;
  cta: HeroLink;
};
export type WhyUsCard =
  | { type: "disciplines"; label: string; chips: string[]; description: string }
  | { type: "clients"; label: string; clients: string[] };
export type WhyUsContent = { eyebrow: string; title: string; subtitle: string; cards: WhyUsCard[] };
export type HowItWorksStep = { number: number; title: string; description: string; image: string };
export type HowItWorksContent = { eyebrow: string; title: string; subtitle: string; steps: HowItWorksStep[] };

export type SideBySide = {
  eyebrow: string;
  title: string;
  left: { title: string; items: string[] };
  right: { title: string; items: string[] };
};
export type FAQItem = { question: string; answer: string };
export type FAQContent = { eyebrow: string; title: string; subtitle: string; items: FAQItem[] };
export type ContactField =
  | { name: string; label: string; type: "text" | "email" }
  | { name: string; label: string; type: "select"; options: string[] }
  | { name: string; label: string; type: "textarea" };
export type ContactContent = { eyebrow: string; title: string; image: string; fields: ContactField[]; button: string; note: string };
export type JournalPost = { image: string; meta: string; title: string; excerpt: string };
export type JournalContent = { eyebrow: string; title: string; subtitle: string; posts: JournalPost[] };
export type FooterLink = { label: string; href: string };
export type FooterColumn = { title: string; links: FooterLink[] };
export type FooterSocial = { label: string; href: string };
export type FooterContent = {
  description: string;
  columns: FooterColumn[];
  email: string;
  socials: FooterSocial[];
};

export type StartingContent = {
  settings: Settings;
  nav: NavItem[];
  hero: HeroContent;
  stats: StatsContent;
  work: WorkContent;
  services: ServicesContent;
  whyUs: WhyUsContent;
  howItWorks: HowItWorksContent;
  sideBySide: SideBySide;
  faq: FAQContent;
  journal: JournalContent;
  contact: ContactContent;
  footer: FooterContent;
};

const startingContent = startingJson as unknown as StartingContent;

export function getContent(): StartingContent {
  return {
    ...startingContent,
    journal: startingContent.journal ?? {
      eyebrow: "JOURNAL",
      title: "Notes on *design* and *strategy*.",
      subtitle: "Field notes from inside the studio — no listicles, no SEO bait.",
      posts: [],
    },
    contact: { ...startingContent.contact, image: startingContent.contact.image ?? "" },
  };
}
