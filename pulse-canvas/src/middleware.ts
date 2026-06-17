/**
 * CODEFILE SCHEMA
 * ---------------------------------------------------------------------------
 * @filename src/middleware.ts
 * @purpose Supabase SSR Auth Middleware. Single source of truth for auth routing.
 *          Properly refreshes sessions and handles the OTP confirmation callback
 *          window to prevent "gives up too fast" redirect loops.
 * @dependencies @supabase/ssr, next/server
 * @state Stateless (session read from cookies)
 * @security Redirects unauthenticated users away from /dashboard routes.
 *           Allows /auth/confirm to complete token exchange before any redirect.
 * ---------------------------------------------------------------------------
 */
import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // -----------------------------------------------------------------------
  // CRITICAL: Let the auth confirmation callback complete without interference.
  // If the proxy or middleware redirects during token exchange, the session
  // cookie never gets written and the user bounces back to /login.
  // -----------------------------------------------------------------------
  if (pathname.startsWith('/auth/confirm')) {
    // Pass through immediately. The /auth/confirm route handler will
    // exchange the code, set the cookie, and redirect to /dashboard itself.
    return NextResponse.next({ request });
  }

  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // IMPORTANT: Do not add logic between createServerClient and getUser().
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Unauthenticated user trying to access protected routes
  if (!user && pathname.startsWith('/dashboard')) {
    const url = request.nextUrl.clone();
    url.pathname = '/login';
    return NextResponse.redirect(url);
  }

  // Authenticated user hitting login or marketing root -> send to dashboard
  if (user && (pathname === '/' || pathname === '/login')) {
    const url = request.nextUrl.clone();
    url.pathname = '/dashboard';
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
