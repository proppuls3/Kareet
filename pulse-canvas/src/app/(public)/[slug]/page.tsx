/**
 * CODEFILE SCHEMA
 * ---------------------------------------------------------------------------
 * @filename src/app/(public)/[slug]/page.tsx
 * @purpose Public Dynamic Route for Custom Domain Edge rendering.
 * @dependencies react, next/navigation, generative-ui components
 * @state Server-Side Rendered (SSR)
 * @security Exposes Semantic HTML publicly. Hydrates React components.
 * ---------------------------------------------------------------------------
 */
import React from 'react';
import { notFound } from 'next/navigation';

import { FrictionlessEntry } from '@/components/generative-ui/FrictionlessEntry';
import { RiskReversalForm } from '@/components/generative-ui/RiskReversalForm';

// Phase 3.2: Custom Domain Edge Routing
// This page is completely Server-Side Rendered (SSR) for perfect AEO indexation.
export default async function PublicArticlePage() {
  // 1. Fetch the static HTML content from the database
  const article = {
    title: "How to Scale Operations",
    // This represents the Semantic HTML saved by the LexicalSerializer
    staticHtmlContent: "<p>The biggest bottleneck in agency growth is fulfillment.</p><h2>The Solution</h2><p>Automate your client onboarding with AI.</p>",
  };

  if (!article) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
      {/* 
        Phase 3.3: Client Hydration & Generative UI 
        The top hook is a React component that hydrates. 
      */}
      <FrictionlessEntry 
        headline={article.title}
        subheadline="The exact framework we use to handle 50+ clients."
        hook="Read the blueprint below"
      />

      {/* 
        Phase 3.1: The Static Text (The Trojan Horse)
        This clean HTML is perfectly readable by Perplexity and Google SGE. 
      */}
      <article 
        className="max-w-3xl mx-auto prose prose-lg py-12 px-6"
        dangerouslySetInnerHTML={{ __html: article.staticHtmlContent }}
      />

      {/* 
        Phase 3.3: Interactive Hydration 
        The Risk-Reversal Form loads at the bottom for lead capture.
      */}
      <RiskReversalForm 
        guaranteeHeadline="100% Free Blueprint"
        guaranteeText="No credit card required. We hate spam as much as you do."
        ctaText="Send me the full SOP"
      />
    </main>
  );
}
