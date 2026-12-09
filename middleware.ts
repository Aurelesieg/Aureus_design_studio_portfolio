import { NextResponse, type NextRequest } from "next/server";
import { createServerClient, type CookieOptions } from "@supabase/ssr";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Autoriser l'accès à /admin/login sans authentification
  if (pathname.startsWith("/admin/login")) {
    return NextResponse.next();
  }

  // Protéger toutes les routes /admin
  if (pathname.startsWith("/admin")) {
    const response = NextResponse.next();

    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          get(name: string) {
            return request.cookies.get(name)?.value;
          },
          set(name: string, value: string, options: CookieOptions) {
            response.cookies.set({ name, value, ...options });
          },
          remove(name: string, options: CookieOptions) {
            response.cookies.set({ name, value: "", ...options, maxAge: 0 });
          },
        },
      },
    );

    const {
      data: { session },
    } = await supabase.auth.getSession();

    // Pas de session → redirect vers login
    if (!session) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }

    // Session présente mais email non autorisé → redirect
    if (session.user.email !== process.env.ADMIN_EMAIL) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }

    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
