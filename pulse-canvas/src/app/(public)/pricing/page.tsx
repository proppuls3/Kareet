import React from 'react';
import Link from 'next/link';
import AnimatedLogo from '@/components/AnimatedLogo';

// ============================================================================
// The Twin Payload: WebMCP Output
// ============================================================================
const pageData = {
  invisible_json_ld: {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "Kareet Software Engine",
    "description": "Answer Engine Optimization software and Generative UI builder.",
    "offers": [
      {
        "@type": "Offer",
        "name": "Freelancer",
        "price": "69.00",
        "priceCurrency": "USD"
      },
      {
        "@type": "Offer",
        "name": "Ecom",
        "price": "149.00",
        "priceCurrency": "USD"
      },
      {
        "@type": "Offer",
        "name": "Lead Gen",
        "price": "499.00",
        "priceCurrency": "USD"
      },
      {
        "@type": "Offer",
        "name": "Agency / Enterprise",
        "price": "999.00",
        "priceCurrency": "USD"
      }
    ]
  },
  visible_ui_data: {
    design_tokens: {
      theme: "light",
      primary_bg: "bg-white",
      text_primary: "text-zinc-800",
      text_secondary: "text-zinc-600",
      accent: "text-indigo-600",
      border: "border-zinc-200/60",
      card_bg: "bg-zinc-50/50",
      logo_gradient: "bg-gradient-to-tr from-indigo-600 to-violet-400"
    },
    navigation: {
      brand: "Kareet",
      links: [
        { label: "Home", href: "/" },
        { label: "How It Works", href: "/how-it-works" }
      ],
      cta: { label: "Login", href: "/login" }
    },
    header: {
      badge: "Transparent Pricing",
      titlePrimary: "Choose Your",
      titleHighlight: "Plan.",
      description: "Deploy the plan that builds your brand today and secures AI citations tomorrow. All plans feature flat platform rates with soft quota limits and utility overage billing."
    },
    pricing_tiers: [
      {
        id: "freelancer",
        name: "Freelancer",
        description: "For solo professionals building hosted portfolio pages.",
        price: "$69",
        features: [
          "1 Hosted Portfolio Project",
          "Single User / Solo Operator",
          "VoC Research & Copywriting Engine",
          "Limit: 50 AI generations/mo",
          "Overage utility billing beyond limit"
        ],
        cta: "Start Freelancing",
        highlight: false,
        whyChoose: {
          title: "Why Freelancer?",
          benefits: [
            "You stop spending 6 hours researching what your clients' customers actually want. The engine does it for you in minutes.",
            "You charge more per project because your copy is backed by real market data, not guesswork.",
            "You keep full creative control. The system drafts — you edit and own the final output."
          ]
        }
      },
      {
        id: "ecom",
        name: "Ecom",
        badge: "Growth Brands",
        description: "Invite your team to collaborate on your Shopify store.",
        price: "$149",
        features: [
          "1 Shopify Store Project",
          "Multi-User (3 collaborative seats)",
          "Shopify sync + Klaviyo email flows",
          "Slack webhook integration",
          "Limit: 150 generations & 50k tracking events/mo"
        ],
        cta: "Start Ecom",
        highlight: true,
        whyChoose: {
          title: "Why Ecom?",
          benefits: [
            "Your product descriptions finally sound like your best customers talking, not like a robot listing specs.",
            "Your email flows match what shoppers are actually worried about — returns, sizing, trust — so they buy instead of bouncing.",
            "Your team stays aligned. Three people can work on copy at the same time without overwriting each other."
          ]
        }
      },
      {
        id: "leadgen",
        name: "Lead Gen",
        description: "Build pages that turn cold traffic into booked calls.",
        price: "$499",
        features: [
          "1 B2B Company Project",
          "Multi-User (5 collaborative seats)",
          "Clay/Clearbit lead enrichment",
          "IP de-anonymization & Slack alerts",
          "Limit: 300 gen, 1k enrich, 5k reveals/mo"
        ],
        cta: "Start Lead Gen",
        highlight: false,
        whyChoose: {
          title: "Why Lead Gen?",
          benefits: [
            "You find out which companies are visiting your site — even if they never fill out a form.",
            "Your sales team gets Slack alerts the moment a high-value prospect lands on your pricing page.",
            "You stop wasting ad spend on landing pages that look good but don't book calls."
          ]
        }
      }
    ],
    enterprise_tier: {
      id: "agency",
      badge: "Multi-Tenant Leverage",
      name: "Agency / Enterprise",
      description: "Run every client project under one roof. Each workspace is fully isolated. Your team sees only what they need to see.",
      price: "$999",
      features: [
        "Unlimited isolated project workspaces",
        "Unlimited seat allocation with granular roles",
        "Bring Your Own API Key overflow support",
        "White-label client portals with your branding",
        "Conversion tracking across all accounts"
      ],
      cta: "Go Agency",
      whyChoose: {
        title: "Why Agency?",
        benefits: [
          "You bill your clients for the output, not the hours. The engine does the research and drafting — your team just polishes.",
          "Your clients get a branded portal that looks like it's yours, not ours. They never see our name.",
          "You manage 20 clients from one dashboard instead of logging into 20 different tools."
        ]
      }
    }
  }
};

export default function PricingPage() {
  const data = pageData.visible_ui_data;

  return (
    <div className={`min-h-screen ${data.design_tokens.primary_bg} ${data.design_tokens.text_primary} font-sans selection:bg-indigo-100 selection:text-indigo-900`}>
      
      {/* Invisible JSON-LD Payload for AI Crawlers */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageData.invisible_json_ld) }}
      />

      {/* Navigation */}
      <nav className={`w-full border-b ${data.design_tokens.border} bg-white/70 backdrop-blur-xl sticky top-0 z-50`}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <AnimatedLogo className="w-8 h-8" />
            <span className="font-bold text-xl tracking-tight text-zinc-800">{data.navigation.brand}</span>
          </Link>
          <div className="flex items-center gap-6">
            {data.navigation.links.map((link) => (
              <Link key={link.label} href={link.href} className={`text-sm ${data.design_tokens.text_secondary} hover:text-zinc-800 transition-colors font-medium`}>
                {link.label}
              </Link>
            ))}
            <Link href={data.navigation.cta.href} className="text-sm font-semibold px-5 py-2 bg-zinc-800 text-white rounded-md hover:bg-zinc-700 transition-colors shadow-sm">
              {data.navigation.cta.label}
            </Link>
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-16 px-6 max-w-6xl mx-auto">
        {/* Header */}
        <header className="text-center max-w-3xl mx-auto mb-14">
          <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${data.design_tokens.card_bg} border ${data.design_tokens.border} text-xs font-bold uppercase tracking-wider mb-6 shadow-sm ${data.design_tokens.accent}`}>
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
            <span>{data.header.badge}</span>
          </div>
          <h1 className={`text-4xl md:text-5xl lg:text-[56px] font-extrabold mb-6 tracking-tighter text-zinc-800 leading-tight`}>
            {data.header.titlePrimary} <span className={data.design_tokens.accent}>{data.header.titleHighlight}</span>
          </h1>
          <p className={`text-[17px] ${data.design_tokens.text_secondary} leading-relaxed font-medium max-w-2xl mx-auto`}>
            {data.header.description}
          </p>
        </header>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {data.pricing_tiers.map((tier) => (
            <div 
              key={tier.id} 
              className={`p-10 rounded-xl ${data.design_tokens.card_bg} border flex flex-col relative transition-all shadow-sm ${
                tier.highlight 
                  ? "border-indigo-500 shadow-[0_10px_40px_rgba(79,70,229,0.06)] md:-translate-y-4" 
                  : `${data.design_tokens.border} hover:border-zinc-350 hover:shadow-md`
              }`}
            >
              {tier.badge && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[10px] font-bold px-3 py-1 rounded-b-md uppercase tracking-wider shadow-sm">
                  {tier.badge}
                </div>
              )}
              <h3 className={`text-[24px] font-bold mb-2 text-zinc-800`}>{tier.name}</h3>
              <p className={`${data.design_tokens.text_secondary} text-sm mb-8 h-12 font-medium`}>{tier.description}</p>
              <div className="mb-8">
                <span className={`text-[48px] font-bold text-zinc-800 tracking-tight`}>{tier.price}</span>
                <span className={`${data.design_tokens.text_secondary} font-medium`}>/mo</span>
              </div>
              <ul className="space-y-4 mb-10 flex-1">
                {tier.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <svg className={`w-5 h-5 ${data.design_tokens.accent} shrink-0 mt-0.5`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    <span className={`text-zinc-700 font-medium text-[15px]`}>{feature}</span>
                  </li>
                ))}
              </ul>
              <form action="/api/billing/checkout" method="POST">
                <button className={`w-full py-4 rounded-md font-semibold transition-all shadow-sm ${
                  tier.highlight 
                    ? "bg-indigo-600 text-white hover:bg-indigo-700 shadow-md" 
                    : "bg-white text-zinc-750 border border-zinc-200/80 hover:bg-zinc-50"
                }`}>
                  {tier.cta}
                </button>
              </form>

              {/* Why Choose This Tier — Benefits, not features */}
              {(tier as any).whyChoose && (
                <div className="mt-8 pt-6 border-t border-zinc-200/60">
                  <h4 className="text-[14px] font-bold text-indigo-600 uppercase tracking-wider mb-4">{(tier as any).whyChoose.title}</h4>
                  <ul className="space-y-3">
                    {(tier as any).whyChoose.benefits.map((benefit: string, bIdx: number) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 shrink-0" />
                        <span className="text-[14px] text-zinc-600 leading-relaxed">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Enterprise / White-Label Tier */}
        <div className={`p-10 rounded-xl ${data.design_tokens.card_bg} border ${data.design_tokens.border} flex flex-col md:flex-row items-center justify-between gap-8 hover:border-zinc-350 hover:shadow-md transition-all relative overflow-hidden shadow-sm`}>
          
          <div className="flex-1 relative z-10">
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-150 border border-zinc-200/60 text-[10px] font-bold uppercase tracking-widest mb-4 shadow-sm ${data.design_tokens.accent}`}>
              <span>{data.enterprise_tier.badge}</span>
            </div>
            <h3 className={`text-[32px] font-bold mb-3 text-zinc-800 tracking-tight`}>{data.enterprise_tier.name}</h3>
            <p className={`${data.design_tokens.text_secondary} text-[16px] leading-relaxed max-w-2xl font-medium`}>
              {data.enterprise_tier.description}
            </p>
          </div>
          
          <div className="flex-1 md:border-l border-zinc-200/60 md:pl-10 relative z-10">
            <ul className="space-y-4 mb-8 md:mb-0">
              {data.enterprise_tier.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <svg className={`w-5 h-5 ${data.design_tokens.accent} shrink-0 mt-0.5`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  <span className={`text-zinc-700 font-medium`}>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-center md:text-right shrink-0 relative z-10">
            <div className="mb-6">
              <span className={`text-[48px] font-bold text-zinc-800 tracking-tight`}>{data.enterprise_tier.price}</span>
              <span className={`${data.design_tokens.text_secondary} font-medium`}>/mo</span>
            </div>
            <form action="/api/billing/checkout" method="POST">
              <button className="px-8 py-4 rounded-md font-semibold bg-zinc-800 text-white hover:bg-zinc-700 transition-colors shadow-sm">
                {data.enterprise_tier.cta}
              </button>
            </form>

            {/* Why Choose Agency — Benefits deep dive */}
            {(data.enterprise_tier as any).whyChoose && (
              <div className="mt-6 pt-4 border-t border-zinc-200/40">
                <h4 className="text-[14px] font-bold text-indigo-600 uppercase tracking-wider mb-3">{(data.enterprise_tier as any).whyChoose.title}</h4>
                <ul className="space-y-2">
                  {(data.enterprise_tier as any).whyChoose.benefits.map((benefit: string, bIdx: number) => (
                    <li key={bIdx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 shrink-0" />
                      <span className="text-[14px] text-zinc-600 leading-relaxed">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

      </main>
    </div>
  );
}
