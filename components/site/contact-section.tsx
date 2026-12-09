"use client";

import type { FormEvent } from "react";
import { getContent } from "@/lib/content";
import { MediaFrame } from "@/components/ui/media-frame";
import { Section } from "@/components/ui/section";

type ContactSectionProps = {
  content?: ReturnType<typeof getContent>["contact"];
};

const fieldClassName = "mt-2 w-full min-w-0 rounded-xl border border-border bg-bg-card px-4 py-3 text-sm text-text outline-none transition-colors focus:border-accent";

export function ContactSection({ content = getContent().contact }: ContactSectionProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <Section id="contact" eyebrow={content.eyebrow} title={content.title}>
      <div className="grid min-w-0 gap-8 md:grid-cols-2">
        <MediaFrame src={content.image} alt="Photo" ratio="4/5" />
        <div className="min-w-0">
          <p className="mb-6 max-w-sm text-lg leading-relaxed text-text-muted">Tell me about your project, your timeline, and your goals.</p>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-5 sm:grid-cols-2">
              {content.fields.map((field) => (
                <label key={field.name} className={`block min-w-0 text-sm text-text ${field.type === "textarea" ? "sm:col-span-2" : ""}`}>
                  {field.label}
                  {field.type === "select" ? (
                    <select name={field.name} className={fieldClassName} defaultValue="">
                      <option value="" disabled>Select a budget</option>
                      {field.options.map((option) => <option key={option} value={option}>{option}</option>)}
                    </select>
                  ) : field.type === "textarea" ? (
                    <textarea name={field.name} rows={5} className={`${fieldClassName} resize-y`} />
                  ) : (
                    <input name={field.name} type={field.type} className={fieldClassName} />
                  )}
                </label>
              ))}
            </div>
            <button type="submit" className="mt-6 inline-flex items-center gap-3 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-text transition-colors hover:bg-accent-secondary">{content.button}<span aria-hidden="true">↗</span></button>
            <p className="mt-3 text-xs text-text-muted">{content.note}</p>
          </form>
        </div>
      </div>
    </Section>
  );
}
