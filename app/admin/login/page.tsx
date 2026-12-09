"use client";

import { useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { getSupabaseBrowserClient } from "@/lib/supabase";
import { Button } from "@/components/ui/button";

export default function AdminLoginPage() {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSendingReset, setIsSendingReset] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setStatusMessage("");
    setIsSubmitting(true);

    try {
      const supabase = getSupabaseBrowserClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });

      if (error) {
        setErrorMessage("E-mail ou mot de passe incorrect.");
        return;
      }

      router.push("/admin");
    } catch {
      setErrorMessage("E-mail ou mot de passe incorrect.");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handlePasswordReset() {
    setErrorMessage("");
    setStatusMessage("");

    const normalizedEmail = email.trim();
    if (!normalizedEmail) {
      setStatusMessage("Saisis ton e-mail d'abord.");
      return;
    }

    setIsSendingReset(true);
    try {
      const supabase = getSupabaseBrowserClient();
      const { error } = await supabase.auth.resetPasswordForEmail(normalizedEmail);
      if (error) {
        setErrorMessage("Impossible d'envoyer l'e-mail de réinitialisation.");
        return;
      }
      setStatusMessage("Un e-mail de réinitialisation a été envoyé.");
    } catch {
      setErrorMessage("Impossible d'envoyer l'e-mail de réinitialisation.");
    } finally {
      setIsSendingReset(false);
    }
  }

  return (
    <main className="login-background relative flex min-h-dvh items-center justify-center overflow-hidden p-5">
      <div aria-hidden="true" className="pointer-events-none absolute -left-20 top-10 size-56 rounded-full bg-accent/20 blur-3xl sm:left-[12%] sm:size-72" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-[38%] size-64 rounded-full bg-accent-secondary/30 blur-3xl sm:right-[10%] sm:size-80" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-[-8rem] left-[28%] size-56 rounded-full bg-accent/15 blur-3xl sm:bottom-[-10rem] sm:size-72" />

      <section aria-labelledby="login-title" className="glass-panel relative z-10 w-full max-w-md p-6 sm:p-8">
        <header className="mb-8 flex items-center gap-4">
          <span aria-hidden="true" className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-accent text-xl font-semibold text-accent-text">A</span>
          <div>
            <h1 id="login-title" className="text-2xl font-semibold">Connexion</h1>
            <p className="mt-1 text-sm text-text-muted">Espace d'administration</p>
          </div>
        </header>

        <form ref={formRef} className="space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-medium">Adresse e-mail</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="glass-field min-h-12 w-full px-4"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="block text-sm font-medium">Mot de passe</label>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="glass-field min-h-12 w-full px-4 pr-14"
              />
              <button
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                className="absolute inset-y-0 right-0 flex min-h-12 min-w-12 items-center justify-center rounded-r-xl text-text-muted transition-colors hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                aria-pressed={showPassword}
              >
                {showPassword ? (
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 3l18 18" />
                    <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                    <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c5.2 0 8.8 4.7 9.5 6-.3.6-1.4 2.1-3.1 3.5M6.2 6.2C3.9 7.7 2.6 9.8 2.5 11c.7 1.3 4.3 6 9.5 6 1 0 2-.2 2.8-.5" />
                  </svg>
                ) : (
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
                    <circle cx="12" cy="12" r="2.5" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {errorMessage && <p className="rounded-lg border border-border px-3 py-2 text-sm text-text" role="alert">{errorMessage}</p>}
          {statusMessage && <p className="rounded-lg border border-border px-3 py-2 text-sm text-text" role="status">{statusMessage}</p>}

          <Button
            variant="primary"
            arrow={false}
            onClick={() => {
              if (!isSubmitting) formRef.current?.requestSubmit();
            }}
            className={`min-h-12 w-full justify-center px-6 ${isSubmitting ? "pointer-events-none opacity-60" : ""}`}
          >
            {isSubmitting ? "Connexion…" : "Se connecter"}
          </Button>
        </form>

        <div className="mt-5">
          <button
            type="button"
            onClick={handlePasswordReset}
            disabled={isSendingReset}
            className="min-h-12 text-left text-sm text-text-muted transition-colors hover:text-text disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSendingReset ? "Envoi en cours…" : "Mot de passe oublié ?"}
          </button>
        </div>

        <p className="mt-8 border-t border-border pt-5 text-xs text-text-muted">Accès réservé.</p>
        <p className="mt-3 text-xs text-text-muted">[À COMPLÉTER] Page de réinitialisation du mot de passe et configuration SMTP Supabase.</p>
      </section>
    </main>
  );
}
