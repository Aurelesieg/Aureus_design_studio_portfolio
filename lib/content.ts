import startingJson from "@/content/starting.json";

export type Settings = {
  name: string;
  studio: string;
  logoLetter: string;
  email: string;
  whatsapp: string;
  location: string;
};

export type NavItem = {
  label: string;
  href: string;
};

export type ChipIcon = "dot" | "grid" | "sparkle" | "diamond" | "mail";

export type HeroChip = {
  icon: ChipIcon;
  label: string;
  href: string;
};

export type HeroLink = {
  label: string;
  href: string;
};

export type HeroContent = {
  eyebrow: string;
  title: string;
  subtitle: string;
  primary: HeroLink;
  secondary: HeroLink;
  chips: HeroChip[];
};

export type StatRow = {
  name: string;
  value: string;
};

export type StatsCard = {
  value: string;
  label: string;
  description: string;
  bar: {
    segments: number;
    filled: number;
  };
  rows?: StatRow[];
};

export type StatsContent = {
  eyebrow: string;
  title: string;
  subtitle: string;
  cards: StatsCard[];
};

export type WorkItem = {
  client: string;
  type: string;
  slug: string;
};

export type WorkContent = {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: WorkItem[];
  allButton: HeroLink;
};

export type ServiceLine = {
  name: string;
  price: string;
};

export type ServiceTab = {
  id: string;
  label: string;
  lines: ServiceLine[];
};

export type SwatchToken = "accent" | "bg" | "text" | "accent-secondary";

export type Swatch = {
  name: string;
  role: string;
  token: SwatchToken;
};

export type ServicePhone = {
  eyebrow: string;
  title: string;
  swatches: Swatch[];
  type: string;
};

export type ServicesContent = {
  eyebrow: string;
  title: string;
  subtitle: string;
  tabs: ServiceTab[];
  phone: ServicePhone;
  cta: HeroLink;
};

export type StartingContent = {
  settings: Settings;
  nav: NavItem[];
  hero: HeroContent;
  stats: StatsContent;
  work: WorkContent;
  services: ServicesContent;
};

const startingContent = startingJson as StartingContent;

export function getContent(): StartingContent {
  return startingContent;
}
