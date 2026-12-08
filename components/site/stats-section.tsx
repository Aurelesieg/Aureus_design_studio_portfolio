import { getContent } from "@/lib/content";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { SegmentedBar } from "@/components/ui/segmented-bar";
import type { StatsCard } from "@/lib/content";

type StatsSectionProps = {
  content?: ReturnType<typeof getContent>["stats"];
};

function StatIcon({ index }: { index: number }) {
  const commonProps = {
    "aria-hidden": true as const,
    className: "size-4 text-text",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    viewBox: "0 0 16 16",
  };

  if (index === 0) {
    return (
      <svg {...commonProps} strokeLinejoin="round">
        <rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1" />
        <rect x="9" y="2.5" width="4.5" height="4.5" rx="1" />
        <rect x="2.5" y="9" width="4.5" height="4.5" rx="1" />
        <rect x="9" y="9" width="4.5" height="4.5" rx="1" />
      </svg>
    );
  }

  if (index === 1) {
    return (
      <svg {...commonProps} strokeLinecap="round" strokeLinejoin="round">
        <path d="M10.75 4.5C10.25 3.75 9.4 3.25 8 3.25c-1.65 0-2.75.85-2.75 2.1 0 3.15 5.5 1.15 5.5 4.3 0 1.3-1.15 2.35-2.9 2.35-1.35 0-2.45-.5-3.1-1.4M8 1.75v12.5" />
      </svg>
    );
  }

  return (
    <svg {...commonProps} strokeLinecap="round" strokeLinejoin="round">
      <path d="m8 1.5 1.9 4.05 4.45.65-3.22 3.14.76 4.43L8 11.68l-3.89 2.09.74-4.43L1.64 6.2l4.46-.65L8 1.5Z" />
    </svg>
  );
}

function StatsCardView({ card, index }: { card: StatsCard; index: number }) {
  return (
    <Card>
      <div className="flex items-center justify-between gap-4">
        <p className="text-4xl font-semibold tracking-tight">{card.value}</p>
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border">
          <StatIcon index={index} />
        </span>
      </div>
      <h3 className="mt-3 font-medium text-text">{card.label}</h3>
      <p className="mt-2 text-sm leading-relaxed text-text-muted">{card.description}</p>
      {card.rows && (
        <dl className="mt-4 space-y-2">
          {card.rows.map((row) => (
            <div key={row.name} className="flex justify-between gap-4 font-mono text-xs text-text-muted">
              <dt>{row.name}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
      )}
      <div className="mt-5">
        <SegmentedBar segments={card.bar.segments} filled={card.bar.filled} />
      </div>
    </Card>
  );
}

export function StatsSection({ content = getContent().stats }: StatsSectionProps) {
  return (
    <Section id="at-a-glance" eyebrow={content.eyebrow} title={content.title} subtitle={content.subtitle}>
      <div className="grid gap-5 md:grid-cols-3">
        {content.cards.map((card, index) => (
          <StatsCardView key={card.label} card={card} index={index} />
        ))}
      </div>
    </Section>
  );
}
