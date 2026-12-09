import type { ReactNode } from "react";
import { AdminNav } from "@/components/admin/admin-nav";
import { LogoutButton } from "@/components/admin/logout-button";

export default function AdminLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div lang="fr" className="min-h-screen bg-bg text-text">
      <div className="mx-auto max-w-6xl px-5 py-8">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
          <a href="/admin" className="inline-flex min-h-12 items-center gap-3 text-lg font-semibold" aria-label="Aureus Admin, accueil">
            <span className="flex size-10 items-center justify-center rounded-full bg-accent text-accent-text">A</span>
            <span>Aureus Admin</span>
          </a>
          <LogoutButton />
        </header>
        <div className="grid gap-8 pt-8 md:grid-cols-[220px_minmax(0,1fr)]">
          <AdminNav />
          <main className="min-w-0">{children}</main>
        </div>
      </div>
    </div>
  );
}
