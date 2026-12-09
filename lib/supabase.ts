import { createBrowserClient as createSsrBrowserClient, createServerClient as createSsrServerClient, type CookieOptions } from "@supabase/ssr";
import type { NextRequest } from "next/server";

function getSupabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY");
  }

  return { url, anonKey };
}

/** Creates the browser client using only the public publishable/anon key. */
export function createBrowserClient() {
  const { url, anonKey } = getSupabaseEnv();
  return createSsrBrowserClient(url, anonKey);
}

/** Creates a server client with request cookies when a NextRequest is available. */
export function createServerClient(request?: NextRequest) {
  const { url, anonKey } = getSupabaseEnv();

  return createSsrServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return request?.cookies.getAll() ?? [];
      },
      setAll(cookiesToSet: { name: string; value: string; options: CookieOptions }[]) {
        cookiesToSet.forEach(({ name, value }) => {
          request?.cookies.set(name, value);
        });
      },
    },
  });
}
