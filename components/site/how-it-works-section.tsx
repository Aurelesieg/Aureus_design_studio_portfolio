import { Card } from "@/components/ui/card";
import { MediaFrame } from "@/components/ui/media-frame";
import { Section } from "@/components/ui/section";
import type { HowItWorksContent } from "@/lib/content";

type HowItWorksSectionProps = {
  content: HowItWorksContent;
};

export function HowItWorksSection({ content }: HowItWorksSectionProps) {
  return (
    <Section id="how-it-works" eyebrow={content.eyebrow} title={content.title} subtitle={content.subtitle}>
      <div className="grid gap-5 md:grid-cols-3">
        {content.steps.map((step) => (
          <Card key={step.number} className="overflow-hidden p-0">
            <MediaFrame src={step.image || undefined} alt={step.title} ratio="16/10" />
            <div className="px-5 py-4">
              <h3 className="text-xl font-semibold">
                <span className="font-mono text-accent">{step.number} · </span>
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-text-muted">{step.description}</p>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
