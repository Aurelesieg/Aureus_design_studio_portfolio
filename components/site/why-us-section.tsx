import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { getContent } from "@/lib/content";
import type { WhyUsCard as WhyUsCardData } from "@/lib/content";

type WhyUsSectionProps = {
  content?: ReturnType<typeof getContent>["whyUs"];
};

function WhyUsCard({ card }: { card: WhyUsCardData }) {
  return (
    <Card className="h-full">
      <p className="font-mono text-xs uppercase tracking-wider text-text-muted">{card.label}</p>
      {card.type === "disciplines" ? (
        <>
          <ul className="mt-6 flex flex-wrap gap-2">
            {card.chips.map((chip) => (
              <li key={chip} className="rounded-full border border-border px-4 py-2 text-sm text-text-muted">
                {chip}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-text-muted">{card.description}</p>
        </>
      ) : (
        <p className="mt-6 font-serif text-xl italic leading-relaxed text-text">
          {card.clients.map((client, index) => (
            <span key={client}>
              {index > 0 && <span className="px-2 text-text-muted">·</span>}
              {client}
            </span>
          ))}
        </p>
      )}
    </Card>
  );
}

export function WhyUsSection({ content = getContent().whyUs }: WhyUsSectionProps) {
  return (
    <Section id="why-us" eyebrow={content.eyebrow} title={content.title} subtitle={content.subtitle}>
      <div className="grid gap-5 md:grid-cols-2">
        {content.cards.map((card) => (
          <WhyUsCard key={card.type} card={card} />
        ))}
      </div>
    </Section>
  );
}
