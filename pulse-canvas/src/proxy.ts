/**
 * CODEFILE SCHEMA
 * ---------------------------------------------------------------------------
 * @filename src/proxy.ts
 * @purpose Next.js Edge Proxy Firewall. Bot defense and telemetry headers ONLY.
 *          Auth routing is handled exclusively by middleware.ts to prevent
 *          timing mismatches between cookie checks and session creation.
 * @dependencies next/server
 * @state Stateless Edge execution
 * @security Bot defense layer. Does NOT handle auth redirects.
 * ---------------------------------------------------------------------------
 */
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const userAgent = request.headers.get('user-agent') || '';
  
  // 1. The Bot Firewall (Basic String Matching, No Redis)
  // Block bots from hitting the LLM API endpoints only
  const isBot = /bot|crawler|spider|crawling/i.test(userAgent);
  if (isBot && pathname.startsWith('/api/chat')) {
    console.log(`[Edge Proxy] Blocked Bot from LLM API: ${userAgent}`);
    return new NextResponse('Bot Traffic Blocked', { status: 403 });
  }

  const response = NextResponse.next();

  // 2. Telemetry Tagging (non-blocking)
  if (isBot) {
    response.headers.set('X-Visitor-Type', 'AI-Crawler');
  } else {
    response.headers.set('X-Visitor-Type', 'Human');
  }

  return response;
}

// NOTE: This proxy is NOT exported as `middleware`. 
// The real middleware export lives in middleware.ts which handles auth.
// This file is imported as a utility if needed for custom route handlers.
