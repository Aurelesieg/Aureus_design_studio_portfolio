import type { HeroContent } from "@/lib/content";
import { Button } from "@/components/ui/button";
import type { IconName } from "@/components/ui/icons";
import { Icon } from "@/components/ui/icons";
import { Chip } from "@/components/ui/chip";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Heading } from "@/components/ui/heading";

const chipIcons = {
  dot: "Dot",
  grid: "Grid",
  sparkle: "Sparkle",
  diamond: "Diamond",
  mail: "Mail",
} satisfies Record<HeroContent["chips"][number]["icon"], IconName>;

type HeroProps = {
  content: HeroContent;
};

export function Hero({ content }: HeroProps) {
  return (
    <section id="top" className="px-5 pb-24 pt-32 text-center">
      <div className="mx-auto max-w-[1200px]">
        <Eyebrow className="justify-center">{content.eyebrow}</Eyebrow>
        <Heading level={1} text={content.title} className="mx-auto mt-5 max-w-4xl text-5xl sm:text-6xl md:text-7xl" />
        <p className="mx-auto mt-5 max-w-xl text-text-muted">{content.subtitle}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href={content.primary.href} arrow>{content.primary.label}</Button>
          <Button href={content.secondary.href} variant="outline">{content.secondary.label}</Button>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {content.chips.map((chip) => (
            <Chip key={chip.label} label={chip.label} icon={chipIcons[chip.icon]} href={chip.href} />
          ))}
        </div>
      </div>
    </section>
  );
}
