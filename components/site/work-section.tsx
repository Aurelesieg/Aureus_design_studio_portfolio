import { getContent } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { MediaFrame } from "@/components/ui/media-frame";
import { Section } from "@/components/ui/section";
import type { WorkItem } from "@/lib/content";

type WorkSectionProps = {
  content?: ReturnType<typeof getContent>["work"];
};

export function WorkSection({ content = getContent().work }: WorkSectionProps) {
  return (
    <Section id="work" eyebrow={content.eyebrow} title={content.title} subtitle={content.subtitle}>
      <div className="grid gap-5 md:grid-cols-3">
        {content.items.map((item: WorkItem) => (
          <article key={item.slug} className="overflow-hidden rounded-3xl border border-border bg-bg-card p-0">
            <MediaFrame alt={item.client} ratio="4/5" />
            <p className="px-4 py-3 font-mono text-xs uppercase tracking-wider text-text-muted">
              {item.type ? `${item.client} — ${item.type}` : item.client}
            </p>
          </article>
        ))}
      </div>
      <div className="mt-8 flex justify-center">
        <Button href={content.allButton.href} variant="primary" arrow>{content.allButton.label}</Button>
      </div>
    </Section>
  );
}
