import type { FooterContent, Settings } from "@/lib/content";
import { Logo } from "@/components/site/logo";

type FooterProps = {
  content: FooterContent;
  settings: Settings;
};

export function Footer({ content, settings }: FooterProps) {
  return (
    <footer className="border-t border-border bg-bg-card py-16">
      <div className="mx-auto max-w-[1200px] px-5">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-5">
          <div className="md:col-span-2">
            <Logo settings={settings} />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-text-muted">{content.description}</p>
          </div>
          {content.columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="text-sm font-semibold">{column.title}</h2>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={`${link.label}-${link.href}`}>
                    <a href={link.href} className="text-sm text-text-muted transition-colors hover:text-text">{link.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <a href={`mailto:${content.email}`} className="transition-colors hover:text-text">{content.email}</a>
          <p>© 2026 Aureus Design Studio</p>
        </div>
      </div>
    </footer>
  );
}
