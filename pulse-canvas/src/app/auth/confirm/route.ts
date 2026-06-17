/**
 * CODEFILE SCHEMA
 * ---------------------------------------------------------------------------
 * @filename src/app/auth/confirm/route.ts
 * @purpose Auth Confirmation Callback. Handles BOTH:
 *          1. OTP email code verification token exchange
 *          2. Magic link token exchange (legacy fallback)
 *          This route completes the Supabase session creation and redirects
 *          to /dashboard only AFTER the session cookie is fully written.
 * @dependencies @supabase/ssr, next/server
 * @state Writes session cookies
 * @security Token exchange happens server-side. The code/token_hash is
 *           consumed and invalidated by Supabase after first use.
 * ---------------------------------------------------------------------------
 */
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { NextResponse, type NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const token_hash = searchParams.get('token_hash');
  const type = searchParams.get('type') as 'email' | 'magiclink' | 'signup' | null;
  const next = searchParams.get('next') ?? '/dashboard';

  if (!token_hash || !type) {
    // Missing params - redirect to login with error
    return NextResponse.redirect(new URL('/login?error=invalid_link', request.url));
  }

  const cookieStore = await cookies();

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        },
      },
    }
  );

  // Exchange the token hash for a full session.
  // This is the critical step that was missing before.
  // The session cookies are written by the setAll callback above.
  const { error } = await supabase.auth.verifyOtp({
    token_hash,
    type,
  });

  if (error) {
    console.error('[Auth Confirm] OTP verification failed:', error.message);
    return NextResponse.redirect(
      new URL(`/login?error=${encodeURIComponent(error.message)}`, request.url)
    );
  }

  // Session is now fully established. Redirect to the app.
  return NextResponse.redirect(new URL(next, request.url));
}
