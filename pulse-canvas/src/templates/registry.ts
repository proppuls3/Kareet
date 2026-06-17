/**
 * CODEFILE SCHEMA
 * ---------------------------------------------------------------------------
 * @filename src/templates/registry.ts
 * @purpose Central template registry. Maps niche verticals to their available
 *          premium Craft.js templates. The Loops Orchestrator and MCP agents
 *          use this registry to select the correct template based on the
 *          Context Prefix (niche + awareness level) from the Intake Form.
 * @dependencies None (pure data)
 * @state Stateless
 * ---------------------------------------------------------------------------
 */

export interface TemplateManifest {
  id: string;
  name: string;
  niche: string;
  pageType: string;
  awarenessLevel: string;
  framework: string;
  filePath: string;
}

/**
 * The master registry of all premium templates.
 * Agents query this to find the right template for a given intake brief.
 *
 * Selection logic:
 * 1. Filter by niche (from Context Prefix)
 * 2. Filter by awareness level (from Intake Form step 3)
 * 3. If multiple matches, prefer the framework that matches the copy strategy
 */
export const TEMPLATE_REGISTRY: TemplateManifest[] = [
  // ── Ecommerce ──────────────────────────────────────────────────────
  {
    id: 'ecom-product-launch',
    name: 'Product Launch Hero',
    niche: 'ecommerce',
    pageType: 'landing',
    awarenessLevel: 'Product Aware',
    framework: 'PAS',
    filePath: '@/templates/ecommerce/product-launch-hero.json',
  },
  {
    id: 'ecom-collection',
    name: 'Collection Showcase',
    niche: 'ecommerce',
    pageType: 'product',
    awarenessLevel: 'Solution Aware',
    framework: 'Sugarman Hook',
    filePath: '@/templates/ecommerce/collection-showcase.json',
  },
  {
    id: 'ecom-abandoned-cart',
    name: 'Abandoned Cart Recovery',
    niche: 'ecommerce',
    pageType: 'landing',
    awarenessLevel: 'Most Aware',
    framework: 'Risk Reversal',
    filePath: '@/templates/ecommerce/abandoned-cart-recovery.json',
  },

  // ── SaaS / B2B ────────────────────────────────────────────────────
  {
    id: 'saas-demo-booking',
    name: 'Demo Booking Page',
    niche: 'saas-b2b',
    pageType: 'lead-capture',
    awarenessLevel: 'Problem Aware',
    framework: 'AIDA',
    filePath: '@/templates/saas-b2b/demo-booking-page.json',
  },
  {
    id: 'saas-feature-comparison',
    name: 'Feature Comparison',
    niche: 'saas-b2b',
    pageType: 'landing',
    awarenessLevel: 'Solution Aware',
    framework: 'New Opportunity',
    filePath: '@/templates/saas-b2b/feature-comparison.json',
  },
  {
    id: 'saas-case-study',
    name: 'Case Study Article',
    niche: 'saas-b2b',
    pageType: 'article',
    awarenessLevel: 'Product Aware',
    framework: 'Sugarman Hook',
    filePath: '@/templates/saas-b2b/case-study-article.json',
  },

  // ── Local Services ────────────────────────────────────────────────
  {
    id: 'local-appointment',
    name: 'Appointment Booking',
    niche: 'local-services',
    pageType: 'lead-capture',
    awarenessLevel: 'Problem Aware',
    framework: 'PAS',
    filePath: '@/templates/local-services/appointment-booking.json',
  },
  {
    id: 'local-new-patient',
    name: 'New Patient Offer',
    niche: 'local-services',
    pageType: 'landing',
    awarenessLevel: 'Unaware',
    framework: 'Risk Reversal',
    filePath: '@/templates/local-services/new-patient-offer.json',
  },
  {
    id: 'local-review-showcase',
    name: 'Review Showcase',
    niche: 'local-services',
    pageType: 'landing',
    awarenessLevel: 'Solution Aware',
    framework: 'Sugarman Hook',
    filePath: '@/templates/local-services/review-showcase.json',
  },

  // ── Coaching ──────────────────────────────────────────────────────
  {
    id: 'coach-webinar',
    name: 'Webinar Registration',
    niche: 'coaching',
    pageType: 'lead-capture',
    awarenessLevel: 'Unaware',
    framework: 'New Opportunity',
    filePath: '@/templates/coaching/webinar-registration.json',
  },
  {
    id: 'coach-program-sales',
    name: 'Program Sales Page',
    niche: 'coaching',
    pageType: 'landing',
    awarenessLevel: 'Problem Aware',
    framework: 'PAS',
    filePath: '@/templates/coaching/program-sales-page.json',
  },
  {
    id: 'coach-lead-magnet',
    name: 'Free Resource Opt-in',
    niche: 'coaching',
    pageType: 'lead-capture',
    awarenessLevel: 'Problem Aware',
    framework: 'AIDA',
    filePath: '@/templates/coaching/free-resource-optin.json',
  },

  // ── Agency ────────────────────────────────────────────────────────
  {
    id: 'agency-portfolio',
    name: 'Portfolio Showcase',
    niche: 'agency',
    pageType: 'portfolio',
    awarenessLevel: 'Solution Aware',
    framework: 'Sugarman Hook',
    filePath: '@/templates/agency/portfolio-showcase.json',
  },
  {
    id: 'agency-services',
    name: 'Service Offering',
    niche: 'agency',
    pageType: 'landing',
    awarenessLevel: 'Problem Aware',
    framework: 'AIDA',
    filePath: '@/templates/agency/service-offering.json',
  },
  {
    id: 'agency-results',
    name: 'Client Results Deck',
    niche: 'agency',
    pageType: 'landing',
    awarenessLevel: 'Product Aware',
    framework: 'New Opportunity',
    filePath: '@/templates/agency/client-results-deck.json',
  },

  // ── Fintech ───────────────────────────────────────────────────────
  {
    id: 'fintech-explainer',
    name: 'Product Explainer',
    niche: 'fintech',
    pageType: 'landing',
    awarenessLevel: 'Unaware',
    framework: 'AIDA',
    filePath: '@/templates/fintech/product-explainer.json',
  },
  {
    id: 'fintech-trust',
    name: 'Trust & Security',
    niche: 'fintech',
    pageType: 'landing',
    awarenessLevel: 'Solution Aware',
    framework: 'Risk Reversal',
    filePath: '@/templates/fintech/trust-and-security.json',
  },
  {
    id: 'fintech-pricing',
    name: 'Pricing Calculator',
    niche: 'fintech',
    pageType: 'landing',
    awarenessLevel: 'Product Aware',
    framework: 'New Opportunity',
    filePath: '@/templates/fintech/pricing-calculator.json',
  },
];

/**
 * Finds the best matching template for a given intake context.
 */
export function selectTemplate(
  niche: string,
  awarenessLevel: string,
  pageType?: string
): TemplateManifest | null {
  const nicheNormalized = niche.toLowerCase().replace(/\s+/g, '-');
  
  // Niche alias mapping
  const nicheMap: Record<string, string> = {
    'gym': 'local-services',
    'clinic': 'local-services',
    'dental': 'local-services',
    'salon': 'local-services',
    'restaurant': 'local-services',
    'saas': 'saas-b2b',
    'b2b': 'saas-b2b',
    'software': 'saas-b2b',
    'coach': 'coaching',
    'course': 'coaching',
    'consultant': 'coaching',
    'marketing agency': 'agency',
    'design studio': 'agency',
    'dev shop': 'agency',
    'payments': 'fintech',
    'insurance': 'fintech',
    'banking': 'fintech',
    'ecom': 'ecommerce',
    'shopify': 'ecommerce',
    'store': 'ecommerce',
  };

  const resolvedNiche = nicheMap[nicheNormalized] || nicheNormalized;

  let candidates = TEMPLATE_REGISTRY.filter(t => t.niche === resolvedNiche);
  
  if (candidates.length === 0) {
    // Fallback to agency templates as the most generic
    candidates = TEMPLATE_REGISTRY.filter(t => t.niche === 'agency');
  }

  // Prefer matching awareness level
  const awarenessMatch = candidates.find(t => t.awarenessLevel === awarenessLevel);
  if (awarenessMatch) return awarenessMatch;

  // Prefer matching page type
  if (pageType) {
    const pageMatch = candidates.find(t => t.pageType === pageType);
    if (pageMatch) return pageMatch;
  }

  // Return first available for the niche
  return candidates[0] || null;
}
