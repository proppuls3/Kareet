"use client";
import React from 'react';
import Link from 'next/link';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans p-12 max-w-3xl mx-auto">
      <div className="mb-12">
        <Link href="/" className="text-indigo-600 font-bold text-sm hover:underline">&larr; Back to Home</Link>
      </div>
      <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
      
      <div className="space-y-6 text-zinc-700 leading-relaxed">
        <p>
          At Kareet, we believe your data belongs to you. We strictly adhere to the General Data Protection Regulation (GDPR) and the UAE Personal Data Protection Law (PDPL).
        </p>

        <h2 className="text-2xl font-bold text-zinc-900 mt-8">The 30-Day Deletion Rule</h2>
        <p>
          We operate a strict, automated 30-day data deletion policy. Any analytics data, telemetry tracking, or form entries collected during your use of our forms or landing pages are automatically and permanently purged from our databases 30 days after collection. We do not hold historical visitor data beyond this window.
        </p>

        <h2 className="text-2xl font-bold text-zinc-900 mt-8">Telemetry and Consent</h2>
        <p>
          We do not deploy tracking scripts or record conversion heuristics until explicit consent is granted via our compliance banner. If a user declines, the experience remains completely anonymous.
        </p>

        <h2 className="text-2xl font-bold text-zinc-900 mt-8">Data Enrichment</h2>
        <p>
          For our B2B lead generation tiers, we utilize external enrichment APIs (such as Apollo). This data is passed securely and is subject to the same 30-day retention maximum before being expunged from our operational logs.
        </p>

        <div className="mt-12 pt-8 border-t border-zinc-200">
          <p className="text-sm text-zinc-500">Last updated: June 2026</p>
        </div>
      </div>
    </div>
  );
}
