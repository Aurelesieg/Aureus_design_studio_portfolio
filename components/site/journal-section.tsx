import { getContent } from "@/lib/content";
import { MediaFrame } from "@/components/ui/media-frame";
import { Section } from "@/components/ui/section";

type JournalSectionProps = {
  content?: ReturnType<typeof getContent>["journal"];
};

export function JournalSection({ content = getContent().journal }: JournalSectionProps) {
  return (
    <Section eyebrow={content.eyebrow} title={content.title} subtitle={content.subtitle}>
      {content.posts.length === 0 ? (
        <p className="py-16 text-center text-text-muted">No articles yet. Check back soon.</p>
      ) : (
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
      )}
    </Section>
  );
}
