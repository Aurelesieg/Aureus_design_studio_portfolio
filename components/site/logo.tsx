import type { Settings } from "@/lib/content";

type LogoProps = {
  settings: Settings;
};

export function Logo({ settings }: LogoProps) {
  return (
    <a href="#top" className="inline-flex min-w-0 items-center gap-3 text-text" aria-label={`${settings.studio} — home`}>
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-text font-semibold">
        {settings.logoLetter}
      </span>
      <span className="truncate font-medium">{settings.name}</span>
    </a>
  );
}
