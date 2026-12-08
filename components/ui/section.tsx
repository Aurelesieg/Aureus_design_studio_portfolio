import type { ReactNode } from "react";
import { Eyebrow } from "./eyebrow";
import { Heading } from "./heading";

type SectionProps = {
  id?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, eyebrow, title, subtitle, children, className = "" }: SectionProps) {
  return (
    <section id={id} className={`py-24 md:py-32 ${className}`.trim()}>
      <div className="mx-auto max-w-[1200px] px-5">
        {(eyebrow || title || subtitle) && (
          <header className="mb-12 text-center">
            {eyebrow && <Eyebrow className="justify-center">{eyebrow}</Eyebrow>}
            {title && <Heading text={title} className="mt-4 text-4xl md:text-5xl" />}
            {subtitle && <p className="mx-auto mt-4 max-w-xl text-text-muted">{subtitle}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
