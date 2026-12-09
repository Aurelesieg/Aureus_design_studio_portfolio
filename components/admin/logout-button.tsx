"use client";

export function LogoutButton() {
  async function handleLogout() {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      window.location.href = "/admin/login";
    }
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="min-h-12 px-3 text-sm text-text-muted transition-colors hover:text-text"
    >
      Se déconnecter
    </button>
  );
}
