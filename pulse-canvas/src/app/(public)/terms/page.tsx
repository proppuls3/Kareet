"use client";
import React from 'react';
import Link from 'next/link';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans p-12 max-w-3xl mx-auto">
      <div className="mb-12">
        <Link href="/" className="text-indigo-600 font-bold text-sm hover:underline">&larr; Back to Home</Link>
      </div>
      <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
      
      <div className="space-y-6 text-zinc-700 leading-relaxed">
        <p>
          Welcome to Kareet. By accessing or using our generative UI and copywriting orchestration platform, you agree to comply with and be bound by these terms.
        </p>

        <h2 className="text-2xl font-bold text-zinc-900 mt-8">1. License and Usage</h2>
        <p>
          You retain all rights and ownership to the copy drafts, Penpot SVG files, and marketing assets generated through our platform. Kareet claims no intellectual property rights over the output of the 3-LLM peer review engine on your behalf.
        </p>

        <h2 className="text-2xl font-bold text-zinc-900 mt-8">2. Data Retention and Deletion</h2>
        <p>
          To maintain strict compliance with global privacy regulations, all telemetry, visitor data, and form submissions routed through Kareet are subject to an absolute 30-day data deletion limit. We do not provide long-term archiving of visitor data. It is your responsibility to route leads to your own CRM.
        </p>

        <h2 className="text-2xl font-bold text-zinc-900 mt-8">3. AI Service Availability</h2>
        <p>
          The platform routes queries to external foundation models (OpenAI, Anthropic, Google). We do not guarantee 100% uptime of these third-party APIs. In the event of API degradation, the system will gracefully fall back to alternative models.
        </p>

        <div className="mt-12 pt-8 border-t border-zinc-200">
          <p className="text-sm text-zinc-500">Last updated: June 2026</p>
        </div>
      </div>
    </div>
  );
}
