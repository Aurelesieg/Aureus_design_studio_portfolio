"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { getSupabaseBrowserClient } from "@/lib/supabase";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    const supabase = getSupabaseBrowserClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });

    setIsSubmitting(false);
    if (error) {
      setErrorMessage("Connexion impossible. Vérifiez votre email et votre mot de passe.");
      return;
    }

    router.push("/admin");
  }

  return (
    <main className="mx-auto max-w-md px-5 pt-24">
      <h1 className="mb-8 text-2xl font-semibold">Connexion</h1>
      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <label htmlFor="email" className="block text-sm font-medium">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="min-h-12 w-full rounded-xl border border-border bg-bg-card px-4 text-text outline-none focus:border-accent"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="password" className="block text-sm font-medium">Mot de passe</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="min-h-12 w-full rounded-xl border border-border bg-bg-card px-4 text-text outline-none focus:border-accent"
          />
        </div>
        {errorMessage && <p className="text-sm text-red-500" role="alert">{errorMessage}</p>}
        <button
          type="submit"
          disabled={isSubmitting}
          className="min-h-12 w-full rounded-full bg-accent px-6 font-medium text-accent-text hover:bg-accent-secondary disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Connexion…" : "Se connecter"}
        </button>
      </form>
    </main>
  );
}
