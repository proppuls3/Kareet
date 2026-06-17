/**
 * CODEFILE SCHEMA
 * ---------------------------------------------------------------------------
 * @filename src/components/generative-ui/FrictionlessEntry.tsx
 * @purpose Renders the Sugarman Hook to reduce cognitive load and force reading.
 * @dependencies react
 * @state Stateless React Component
 * @security Safe for public Edge rendering. No PII.
 * ---------------------------------------------------------------------------
 */
import React from 'react';

interface FrictionlessEntryProps {
  headline: string;
  subheadline: string;
  hook: string;
}

/**
 * Frictionless Entry Component (The "Sugarman Hook")
 * Designed for low cognitive load. Clean, minimal, and forces the user 
 * to read the next sentence seamlessly.
 */
export function FrictionlessEntry({ headline, subheadline, hook }: FrictionlessEntryProps) {
  return (
    <section className="py-16 px-6 max-w-3xl mx-auto text-center border-b border-gray-100">
      <div className="space-y-6">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 leading-tight">
          {headline}
        </h1>
        <p className="text-xl md:text-2xl text-neutral-600 font-light leading-relaxed">
          {subheadline}
        </p>
        <div className="pt-8">
          <p className="inline-block text-lg font-medium bg-neutral-100 text-neutral-800 px-6 py-3 rounded-full shadow-sm">
            {hook} <span className="ml-2 animate-pulse">↓</span>
          </p>
        </div>
      </div>
    </section>
  );
}
