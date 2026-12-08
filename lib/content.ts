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

export type StartingContent = {
  settings: Settings;
  nav: NavItem[];
  hero: HeroContent;
};

const startingContent = startingJson as StartingContent;

export function getContent(): StartingContent {
  return startingContent;
}
