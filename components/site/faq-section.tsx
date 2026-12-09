"use client";

import { useState } from "react";
import { getContent } from "@/lib/content";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";

type FAQSectionProps = {
  content?: ReturnType<typeof getContent>["faq"];
};

export function FAQSection({ content = getContent().faq }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <Section eyebrow={content.eyebrow} title={content.title} subtitle={content.subtitle}>
      <div className="mx-auto grid max-w-3xl gap-3">
        {content.items.map((item, index) => {
          const isOpen = openIndex === index;
          const answerId = `faq-answer-${index}`;
          return (
            <Card key={item.question} className="p-5">
              <button
                type="button"
                className="flex w-full cursor-pointer items-start justify-between gap-4 text-left"
                aria-expanded={isOpen}
                aria-controls={answerId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span className="text-lg font-medium">{item.question}</span>
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border font-mono text-lg leading-none text-text-muted" aria-hidden="true">
                  {isOpen ? "×" : "+"}
                </span>
              </button>
              {isOpen && <p id={answerId} className="mt-3 pr-12 text-sm leading-relaxed text-text-muted">{item.answer}</p>}
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
