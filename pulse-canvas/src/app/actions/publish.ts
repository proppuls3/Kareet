/**
 * CODEFILE SCHEMA
 * ---------------------------------------------------------------------------
 * @filename pulse-canvas/src/app/actions/publish.ts
 * @purpose Core logic and UI components.
 * ---------------------------------------------------------------------------
 */

'use server';

import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { headers } from "next/headers";

// Simulated Redis Client (In production, supply valid UPSTASH credentials in .env)
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL || 'https://mock-url',
  token: process.env.UPSTASH_REDIS_REST_TOKEN || 'mock-token',
});

// Create tier-specific daily limits
const freeLimit = new Ratelimit({
  redis: redis,
  limiter: Ratelimit.fixedWindow(3, "1 d"),
  analytics: false,
});

const paidLimit = new Ratelimit({
  redis: redis,
  limiter: Ratelimit.fixedWindow(5, "1 d"),
  analytics: false,
});

export async function publishArticle(data: {
  title: string;
  slug: string;
  tiptap_json: Record<string, unknown>;
  published_at?: string; 
}) {
  const headersList = await headers();
  const tier = headersList.get('x-user-tier') || 'free';
  const userId = 'mock-user-id'; 

  // 1. UPSTASH RATE LIMITING (Anti-Slop Engine)
  const limiter = tier === 'free' ? freeLimit : paidLimit;
  const { success } = await limiter.limit(userId);

  // 2. TIER-BASED ENFORCEMENT
  let spamWarning = null;

  if (!success) {
    if (tier === 'free') {
      // HARD BLOCK for Free Tier
      return {
        error: true,
        message: "Publishing failed. Due to strict anti-spam rules, free accounts are limited to 3 articles per day. Please schedule this article for tomorrow."
      };
    } else {
      // WARNING for Lite/Elite Tier
      spamWarning = "Warning: You have reached your 5 article daily limit. Google's spam algorithms penalize high-volume AI content. We strongly recommend scheduling your remaining articles to preserve your domain authority.";
    }
  }

  // 3. SCHEDULING LOGIC
  let status = 'draft';
  if (data.published_at) {
    const publishDate = new Date(data.published_at);
    if (publishDate > new Date()) {
      status = 'scheduled';
      // The Supabase pg_cron job we set up will automatically flip this to 'published' 
      // when the timestamp passes.
    } else {
      status = 'published';
    }
  } else {
    status = 'published';
  }

  // 4. DATABASE INSERT (Simulated Supabase Insert)
  /*
  const { data: article, error } = await supabase.from('articles').insert({
    author_id: userId,
    title: data.title,
    slug: data.slug,
    tiptap_json: data.tiptap_json,
    is_published: status === 'published',
    published_at: data.published_at || new Date().toISOString(),
  });
  */

  return {
    success: true,
    status: status,
    warning: spamWarning,
    message: status === 'scheduled' ? `Successfully scheduled for ${data.published_at}` : "Successfully published!"
  };
}
