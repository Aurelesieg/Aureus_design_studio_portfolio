import { MediaFrame } from "@/components/ui/media-frame";
import { Section } from "@/components/ui/section";
import type { JournalContent } from "@/lib/content";

type JournalSectionProps = {
  content: JournalContent;
};

export function JournalSection({ content }: JournalSectionProps) {
  if (content.posts.length === 0) return null;

  return (
    <Section id="journal" eyebrow={content.eyebrow} title={content.title} subtitle={content.subtitle}>
      <div className="grid gap-5 md:grid-cols-2">
        {content.posts.map((post) => (
          <article key={`${post.title}-${post.meta}`} className="min-w-0 overflow-hidden rounded-2xl border border-border bg-bg-card">
            <MediaFrame src={post.image} alt={post.title} ratio="4/3" />
            <div className="p-5">
              <p className="font-mono text-xs text-text-muted">{post.meta}</p>
              <h3 className="mt-3 text-xl font-medium text-text">{post.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">{post.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
