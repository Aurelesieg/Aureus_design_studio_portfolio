import { createBrowserClient as createSsrBrowserClient, createServerClient as createSsrServerClient, type CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";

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

/** Creates a server client with request cookies. */
export function createServerClient() {
  const { url, anonKey } = getSupabaseEnv();

  return createSsrServerClient(url, anonKey, {
    cookies: {
      async get(name: string) {
        const cookieStore = await cookies();
        return cookieStore.get(name)?.value;
      },
      async set(name: string, value: string, options: CookieOptions) {
        const cookieStore = await cookies();
        cookieStore.set({ name, value, ...options });
      },
      async remove(name: string, options: CookieOptions) {
        const cookieStore = await cookies();
        cookieStore.set({ name, value: "", ...options, maxAge: 0 });
      },
    },
  });
}
