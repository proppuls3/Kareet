/**
 * CODEFILE SCHEMA
 * ---------------------------------------------------------------------------
 * @filename pulse-canvas/src/components/AdStreamer.tsx
 * @purpose Core logic and UI components.
 * ---------------------------------------------------------------------------
 */

import React, { Suspense } from 'react';
import { headers } from 'next/headers';

async function AdContent({ category }: { category: string }) {
  // 1. Read the Tier that was injected by middleware.ts (Zero DB Lookup!)
  const headersList = await headers();
  const tier = headersList.get('x-user-tier') || 'free';

  // 2. Fetch specific ad based on Entity Cluster / Category
  // We simulate a network delay here to show why PPR and Suspense are critical.
  await new Promise(resolve => setTimeout(resolve, 800));

  if (tier === 'elite') {
    // 100/0 Layout: Pure white-labeled content, no ads.
    return null;
  }

  if (tier === 'lite') {
    // 95/5 Layout: Just a tiny viral badge
    return (
      <div className="w-full text-center p-2 text-xs text-gray-400 border-t border-gray-100 mt-8">
        Powered by <a href="https://pulseai.app" className="font-bold text-blue-500">Pulse AI Canvas</a>
      </div>
    );
  }

  // Free Tier Layout: 80/20 Split
  // We show a targeted promotional card (e.g. promoting Echo or Signal)
  return (
    <div className="w-full bg-blue-50 border border-blue-100 rounded-xl p-6 mt-8 shadow-sm">
      <h4 className="text-sm font-bold text-blue-800 uppercase tracking-wide">Sponsored Content ({category})</h4>
      <p className="text-blue-900 mt-2 font-medium">
        Want to generate articles like this completely autonomously? Try <span className="font-bold">Pulse AI Echo</span> today.
      </p>
      <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700 transition">
        Learn More
      </button>
    </div>
  );
}

export default function AdStreamer({ category = 'General' }: { category?: string }) {
  return (
    <Suspense fallback={<div className="w-full h-32 bg-gray-100 animate-pulse rounded-xl mt-8"></div>}>
      <AdContent category={category} />
    </Suspense>
  );
}
