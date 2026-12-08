"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { NavItem, Settings } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icons";
import { Logo } from "./logo";

type HeaderProps = {
  settings: Settings;
  nav: NavItem[];
};

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      {open ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
    </svg>
  );
}

export function Header({ settings, nav }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const contactHref = settings.whatsapp ? `https://wa.me/${settings.whatsapp}` : "#contact";

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-bg/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5">
        <Logo settings={settings} />

        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-text-muted transition-colors hover:text-text">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button href={contactHref} arrow>Book a call</Button>
        </div>

        <button
          type="button"
          className="relative z-[60] inline-flex size-10 items-center justify-center rounded-full border border-border text-text transition-colors hover:bg-bg-card md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((current) => !current)}
        >
          <MenuIcon open={open} />
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="fixed inset-0 z-50 flex min-h-screen flex-col bg-bg px-5 pb-8 pt-20 md:hidden">
          <div className="absolute inset-x-0 top-0 flex h-16 items-center justify-between border-b border-border px-5">
            <Logo settings={settings} />
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-full border border-border text-text transition-colors hover:bg-bg-card"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              <MenuIcon open />
            </button>
          </div>
          <nav aria-label="Mobile navigation" className="flex flex-1 flex-col justify-center gap-6">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="text-2xl text-text transition-colors hover:text-text-muted">
                {item.label}
              </Link>
            ))}
          </nav>
          <Button href={contactHref} arrow className="w-full justify-between" onClick={() => setOpen(false)}>
            Book a call
          </Button>
        </div>
      )}
    </header>
  );
}
