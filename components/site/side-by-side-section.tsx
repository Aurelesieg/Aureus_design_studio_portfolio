import { getContent } from "@/lib/content";
import { CheckIcon } from "@/components/ui/check-icon";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";

 type SideBySideSectionProps = {
  content?: ReturnType<typeof getContent>["sideBySide"];
};

export function SideBySideSection({ content = getContent().sideBySide }: SideBySideSectionProps) {
  return (
    <Section eyebrow={content.eyebrow} title={content.title}>
      <div className="grid gap-5 md:grid-cols-2">
        <Card className="border-accent/30">
          <h3 className="text-xl font-semibold">{content.left.title}</h3>
          <ul className="mt-6 space-y-4">
            {content.left.items.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-text-muted">
                <CheckIcon className="mt-0.5 text-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <h3 className="text-xl font-semibold">{content.right.title}</h3>
          <ul className="mt-6 space-y-4">
            {content.right.items.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-text-muted">
                <CheckIcon variant="dash" className="mt-0.5 text-text-muted" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </Section>
  );
}
