"use client";

import { useState } from "react";
import { getContent } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { SegmentedBar } from "@/components/ui/segmented-bar";
import type { ServiceTab, Swatch, SwatchToken } from "@/lib/content";

type ServicesSectionProps = {
  content?: ReturnType<typeof getContent>["services"];
};

const swatchClasses: Record<SwatchToken, string> = {
  accent: "bg-accent",
  bg: "bg-bg",
  text: "bg-text",
  "accent-secondary": "bg-accent-secondary",
};

function ServiceTabs({ tabs, activeTab, onSelect }: {
  tabs: ServiceTab[];
  activeTab: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2" aria-label="Service categories">
      {tabs.map((tab) => {
        const active = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onSelect(tab.id)}
            aria-pressed={active}
            className={`inline-flex min-h-10 items-center rounded-full border px-4 py-2 text-sm transition-colors ${active ? "border-transparent bg-text text-bg" : "border-border text-text-muted hover:bg-bg-card"}`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

function PhoneMockup({ phone }: { phone: ReturnType<typeof getContent>["services"]["phone"] }) {
  return (
    <div className="w-56 max-w-full rounded-[2.5rem] border-4 border-accent-text/20 bg-bg p-6">
      <p className="font-mono text-[10px] uppercase tracking-wider text-text-muted">{phone.eyebrow}</p>
      <Heading text={phone.title} level={3} className="mt-4 text-xl leading-tight" />
      <ul className="mt-6 space-y-4">
        {phone.swatches.map((swatch: Swatch) => (
          <li key={swatch.name} className="flex items-center gap-3">
            <span className={`size-6 shrink-0 rounded-md ${swatchClasses[swatch.token]}`} aria-hidden="true" />
            <span className="min-w-0">
              <span className="block text-xs text-text">{swatch.name}</span>
              <span className="block font-mono text-[10px] text-text-muted">· {swatch.role}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-6 font-mono text-[10px] uppercase tracking-wider text-text-muted">{phone.type}</p>
      <div className="mt-4">
        <SegmentedBar segments={12} filled={9} />
      </div>
    </div>
  );
}

export function ServicesSection({ content = getContent().services }: ServicesSectionProps) {
  const [activeTab, setActiveTab] = useState(content.tabs[0]?.id ?? "");
  const selectedTab = content.tabs.find((tab) => tab.id === activeTab) ?? content.tabs[0];

  return (
    <Section id="services" eyebrow={content.eyebrow} title={content.title} subtitle={content.subtitle}>
      <div className="grid items-start gap-6 md:grid-cols-2">
        <Card>
          <ServiceTabs tabs={content.tabs} activeTab={selectedTab?.id ?? ""} onSelect={setActiveTab} />
          {selectedTab && (
            <>
              <Heading text={selectedTab.label} level={2} className="mt-8 text-3xl" />
              <ul className="mt-4">
                {selectedTab.lines.map((line) => (
                  <li key={line.name} className="flex justify-between gap-4 border-b border-border py-3">
                    <span className="text-text">{line.name}</span>
                    <span className="shrink-0 font-mono text-xs text-text-muted">{line.price}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
          <Button href={content.cta.href} variant="primary" arrow className="mt-8">{content.cta.label}</Button>
        </Card>
        <div className="flex justify-center rounded-3xl bg-accent p-8">
          <PhoneMockup phone={content.phone} />
        </div>
      </div>
    </Section>
  );
}
