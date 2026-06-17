"use client";

import React, { useState } from "react";
import Link from "next/link";
import AnimatedLogo from "@/components/AnimatedLogo";

/* ------------------------------------------------------------------ */
/*  JSON-LD structured data for SoftwareApplication                    */
/* ------------------------------------------------------------------ */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Kareet",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  offers: [
    {
      "@type": "Offer",
      price: "69",
      priceCurrency: "USD",
      name: "Starter",
    },
    {
      "@type": "Offer",
      price: "149",
      priceCurrency: "USD",
      name: "Growth",
    },
    {
      "@type": "Offer",
      price: "499",
      priceCurrency: "USD",
      name: "Scale",
    },
  ],
  description:
    "Build landing pages that say what your visitors actually want to hear.",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    ratingCount: "312",
  },
};

/* ================================================================== */
/*  MARKETING PAGE                                                     */
/* ================================================================== */
export default function MarketingPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (email.trim()) setSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-white text-zinc-800 font-sans selection:bg-indigo-100 selection:text-indigo-600">
      {/* ---- JSON-LD ---- */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ================================================================ */}
      {/*  1. NAV — sticky, light                                          */}
      {/* ================================================================ */}
      <nav className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur border-b border-zinc-200/60">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <AnimatedLogo className="w-8 h-8" />
            <span className="text-[18px] font-medium tracking-tight text-zinc-800">
              Kareet
            </span>
          </Link>

          {/* Nav links — hidden on small screens for simplicity */}
          <div className="hidden md:flex items-center gap-8 text-[14px] text-zinc-600">
            <Link
              href="#problem"
              className="hover:text-indigo-600 transition-colors duration-200 ease-out"
            >
              Why Kareet
            </Link>
            <Link
              href="#how-it-works"
              className="hover:text-indigo-600 transition-colors duration-200 ease-out"
            >
              How It Works
            </Link>
            <Link
              href="#features"
              className="hover:text-indigo-600 transition-colors duration-200 ease-out"
            >
              Features
            </Link>
            <Link
              href="#pricing"
              className="hover:text-indigo-600 transition-colors duration-200 ease-out"
            >
              Pricing
            </Link>
          </div>

          {/* CTA */}
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="text-[14px] font-medium text-zinc-600 hover:text-indigo-600 transition-colors duration-200 ease-out"
            >
              Log in
            </Link>
            <Link
              href="/login"
              className="px-5 py-2 bg-indigo-600 text-white text-[14px] font-medium rounded-md hover:bg-indigo-700 transition-colors duration-200 ease-out"
            >
              Try it free
            </Link>
          </div>
        </div>
      </nav>

      {/* ================================================================ */}
      {/*  2. HERO                                                         */}
      {/* ================================================================ */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[12px] tracking-widest font-medium uppercase text-indigo-600 mb-6">
            LANDING PAGES THAT CONVERT
          </p>

          <h1 className="text-[36px] md:text-[56px] tracking-tighter leading-[1.1] font-medium text-zinc-800 mb-6">
            Pages your visitors actually read.
          </h1>

          <p className="text-[16px] leading-relaxed text-zinc-600 max-w-[65ch] mx-auto mb-10">
            You spend hours on a landing page, hit publish, and nobody sticks
            around. We help you write clear, simple pages that keep your
            visitors reading — and clicking.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/login"
              className="w-full sm:w-auto px-8 py-3.5 bg-indigo-600 text-white text-[16px] font-medium rounded-md hover:bg-indigo-700 transition-colors duration-200 ease-out"
            >
              Build your first page free
            </Link>
            <span className="text-[14px] text-zinc-600">
              No credit card needed
            </span>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/*  3. TRUST BAR                                                    */}
      {/* ================================================================ */}
      <section className="border-y border-zinc-200/60 bg-zinc-50 py-10 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-[28px] font-medium tracking-tight text-zinc-800">
              2,400+
            </p>
            <p className="text-[14px] text-zinc-600 mt-1">Pages built</p>
          </div>
          <div>
            <p className="text-[28px] font-medium tracking-tight text-zinc-800">
              38%
            </p>
            <p className="text-[14px] text-zinc-600 mt-1">
              Avg. conversion lift
            </p>
          </div>
          <div>
            <p className="text-[28px] font-medium tracking-tight text-zinc-800">
              890+
            </p>
            <p className="text-[14px] text-zinc-600 mt-1">Teams using it</p>
          </div>
          <div>
            <p className="text-[28px] font-medium tracking-tight text-zinc-800">
              4.8 ★
            </p>
            <p className="text-[14px] text-zinc-600 mt-1">
              Average rating
            </p>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/*  4. PROBLEM                                                      */}
      {/* ================================================================ */}
      <section id="problem" className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <p className="text-[12px] tracking-widest font-medium uppercase text-indigo-600 mb-4">
            THE REAL PROBLEM
          </p>

          <h2
            className="text-[32px] tracking-tight leading-[1.2] font-medium text-zinc-800 mb-8"
          >
            Your landing pages sound like a robot wrote them.
          </h2>

          <div className="space-y-6 text-[16px] leading-relaxed text-zinc-600 max-w-[65ch]">
            <p>
              You&apos;ve tried page builders before. You picked a template,
              swapped in your logo, and typed something like &quot;Leverage
              synergies to drive holistic growth.&quot; Your visitors had no
              idea what you meant. They left.
            </p>
            <p>
              Or you hired a copywriter, waited two weeks, and got back five
              paragraphs of fluff that could describe any company on earth.
              Your bounce rate stayed the same.
            </p>
            <p>
              The truth is simple: your visitors want to know three things.
              What do you do? Why should they care? What happens when they
              click? If your page can&apos;t answer those in ten seconds, you
              lose them.
            </p>
          </div>

          {/* Voice-of-customer quotes */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-zinc-50 border border-zinc-200/60 rounded-lg p-6">
              <p className="text-[14px] text-zinc-600 italic leading-relaxed">
                &quot;I spent $4,000 on a landing page and our conversion rate
                went down. The copy was full of buzzwords nobody understood.&quot;
              </p>
              <p className="text-[13px] text-zinc-800 font-medium mt-3">
                — Marketing lead, Series A startup
              </p>
            </div>
            <div className="bg-zinc-50 border border-zinc-200/60 rounded-lg p-6">
              <p className="text-[14px] text-zinc-600 italic leading-relaxed">
                &quot;Every template looked the same. I changed the colors and
                logo but the words still felt generic. My mom asked what my
                company does and I couldn&apos;t explain it from the page.&quot;
              </p>
              <p className="text-[13px] text-zinc-800 font-medium mt-3">
                — Founder, e-commerce brand
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/*  5. HOW IT WORKS                                                 */}
      {/* ================================================================ */}
      <section id="how-it-works" className="py-20 px-6 bg-zinc-50 border-y border-zinc-200/60">
        <div className="max-w-5xl mx-auto">
          <p className="text-[12px] tracking-widest font-medium uppercase text-indigo-600 mb-4 text-center">
            THREE SIMPLE STEPS
          </p>

          <h2 className="text-[32px] tracking-tight leading-[1.2] font-medium text-zinc-800 mb-12 text-center">
            You go from blank page to live in minutes.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Step 1 */}
            <div className="bg-white border border-zinc-200/60 rounded-lg p-6">
              <div className="w-10 h-10 rounded-md bg-indigo-600 text-white flex items-center justify-center text-[16px] font-medium mb-4">
                1
              </div>
              <h3 className="text-[20px] font-bold leading-[1.3] text-zinc-800 mb-2">
                Tell us about your business
              </h3>
              <p className="text-[16px] leading-relaxed text-zinc-600">
                You answer a few short questions about what you sell and who
                your customers are. No forms with fifty fields — just the
                basics.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white border border-zinc-200/60 rounded-lg p-6">
              <div className="w-10 h-10 rounded-md bg-indigo-600 text-white flex items-center justify-center text-[16px] font-medium mb-4">
                2
              </div>
              <h3 className="text-[20px] font-bold leading-[1.3] text-zinc-800 mb-2">
                Pick a layout and make it yours
              </h3>
              <p className="text-[16px] leading-relaxed text-zinc-600">
                You choose from clean, tested layouts. Then you tweak colors,
                images, and text until it feels like yours. Everything stays
                easy to read.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white border border-zinc-200/60 rounded-lg p-6">
              <div className="w-10 h-10 rounded-md bg-indigo-600 text-white flex items-center justify-center text-[16px] font-medium mb-4">
                3
              </div>
              <h3 className="text-[20px] font-bold leading-[1.3] text-zinc-800 mb-2">
                Publish and watch your numbers
              </h3>
              <p className="text-[16px] leading-relaxed text-zinc-600">
                You hit publish and your page is live. You can see how many
                people visit, how long they stay, and how many of them take
                action.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/*  6. FEATURES — 2×2 bento grid                                    */}
      {/* ================================================================ */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-[12px] tracking-widest font-medium uppercase text-indigo-600 mb-4 text-center">
            WHAT YOU GET
          </p>

          <h2 className="text-[32px] tracking-tight leading-[1.2] font-medium text-zinc-800 mb-12 text-center">
            Everything you need, nothing you don&apos;t.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Feature 1 */}
            <div className="bg-zinc-50 border border-zinc-200/60 rounded-lg p-6">
              <div className="w-10 h-10 rounded-md bg-indigo-600/10 text-indigo-600 flex items-center justify-center mb-4">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </div>
              <h3 className="text-[20px] font-bold leading-[1.3] text-zinc-800 mb-2">
                Copy that sounds like you
              </h3>
              <p className="text-[16px] leading-relaxed text-zinc-600">
                You don&apos;t get cookie-cutter marketing speak. Your words
                match the way you actually talk to your customers, so your page
                feels honest and real.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-zinc-50 border border-zinc-200/60 rounded-lg p-6">
              <div className="w-10 h-10 rounded-md bg-indigo-600/10 text-indigo-600 flex items-center justify-center mb-4">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-[20px] font-bold leading-[1.3] text-zinc-800 mb-2">
                Live conversion tracking
              </h3>
              <p className="text-[16px] leading-relaxed text-zinc-600">
                You see exactly how many visitors click your buttons, fill out
                your forms, and become customers. No guessing, no extra tools
                needed.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-zinc-50 border border-zinc-200/60 rounded-lg p-6">
              <div className="w-10 h-10 rounded-md bg-indigo-600/10 text-indigo-600 flex items-center justify-center mb-4">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-[20px] font-bold leading-[1.3] text-zinc-800 mb-2">
                Looks great on every screen
              </h3>
              <p className="text-[16px] leading-relaxed text-zinc-600">
                Your page works on phones, tablets, and desktops without you
                touching a single setting. We handle the layout so you can
                focus on your message.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-zinc-50 border border-zinc-200/60 rounded-lg p-6">
              <div className="w-10 h-10 rounded-md bg-indigo-600/10 text-indigo-600 flex items-center justify-center mb-4">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-[20px] font-bold leading-[1.3] text-zinc-800 mb-2">
                Fast pages, happy visitors
              </h3>
              <p className="text-[16px] leading-relaxed text-zinc-600">
                Your pages load in under two seconds. Your visitors won&apos;t
                wait around for a slow site, and neither will search engines.
                Speed is built in.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/*  7. PRICING PREVIEW                                              */}
      {/* ================================================================ */}
      <section id="pricing" className="py-20 px-6 bg-zinc-50 border-y border-zinc-200/60">
        <div className="max-w-5xl mx-auto">
          <p className="text-[12px] tracking-widest font-medium uppercase text-indigo-600 mb-4 text-center">
            SIMPLE PRICING
          </p>

          <h2 className="text-[32px] tracking-tight leading-[1.2] font-medium text-zinc-800 mb-4 text-center">
            Pick the plan that fits your stage.
          </h2>

          <p className="text-[16px] leading-relaxed text-zinc-600 max-w-[65ch] mx-auto text-center mb-12">
            Every plan includes your own dashboard, conversion tracking, and
            fast hosting. You can upgrade or cancel at any time.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Starter */}
            <div className="bg-white border border-zinc-200/60 rounded-lg p-6 flex flex-col">
              <h3 className="text-[20px] font-bold leading-[1.3] text-zinc-800">
                Starter
              </h3>
              <p className="text-[14px] text-zinc-600 mt-1 mb-6">
                For solo founders testing an idea.
              </p>
              <p className="text-[36px] font-medium tracking-tight text-zinc-800">
                $69
                <span className="text-[16px] text-zinc-600 font-normal">
                  /mo
                </span>
              </p>
              <ul className="mt-6 space-y-3 text-[14px] text-zinc-600 flex-1">
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 mt-0.5">✓</span>
                  1 published page
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 mt-0.5">✓</span>
                  Basic conversion tracking
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 mt-0.5">✓</span>
                  Custom domain
                </li>
              </ul>
              <Link
                href="/pricing"
                className="mt-6 block text-center px-6 py-3 border border-zinc-200/60 rounded-md text-[14px] font-medium text-zinc-800 hover:border-indigo-600 hover:text-indigo-600 transition-colors duration-200 ease-out"
              >
                See full details
              </Link>
            </div>

            {/* Growth — highlighted */}
            <div className="bg-white border-2 border-indigo-600 rounded-lg p-6 flex flex-col relative">
              <span className="absolute -top-3 left-6 bg-indigo-600 text-white text-[11px] font-medium tracking-wider uppercase px-3 py-0.5 rounded-full">
                POPULAR
              </span>
              <h3 className="text-[20px] font-bold leading-[1.3] text-zinc-800">
                Growth
              </h3>
              <p className="text-[14px] text-zinc-600 mt-1 mb-6">
                For small teams ready to grow.
              </p>
              <p className="text-[36px] font-medium tracking-tight text-zinc-800">
                $149
                <span className="text-[16px] text-zinc-600 font-normal">
                  /mo
                </span>
              </p>
              <ul className="mt-6 space-y-3 text-[14px] text-zinc-600 flex-1">
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 mt-0.5">✓</span>
                  5 published pages
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 mt-0.5">✓</span>
                  A/B testing built in
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 mt-0.5">✓</span>
                  Team collaboration
                </li>
              </ul>
              <Link
                href="/pricing"
                className="mt-6 block text-center px-6 py-3 bg-indigo-600 text-white rounded-md text-[14px] font-medium hover:bg-indigo-700 transition-colors duration-200 ease-out"
              >
                See full details
              </Link>
            </div>

            {/* Scale */}
            <div className="bg-white border border-zinc-200/60 rounded-lg p-6 flex flex-col">
              <h3 className="text-[20px] font-bold leading-[1.3] text-zinc-800">
                Scale
              </h3>
              <p className="text-[14px] text-zinc-600 mt-1 mb-6">
                For companies running many campaigns.
              </p>
              <p className="text-[36px] font-medium tracking-tight text-zinc-800">
                $499
                <span className="text-[16px] text-zinc-600 font-normal">
                  /mo
                </span>
              </p>
              <ul className="mt-6 space-y-3 text-[14px] text-zinc-600 flex-1">
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 mt-0.5">✓</span>
                  Unlimited pages
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 mt-0.5">✓</span>
                  Priority support
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 mt-0.5">✓</span>
                  Custom integrations
                </li>
              </ul>
              <Link
                href="/pricing"
                className="mt-6 block text-center px-6 py-3 border border-zinc-200/60 rounded-md text-[14px] font-medium text-zinc-800 hover:border-indigo-600 hover:text-indigo-600 transition-colors duration-200 ease-out"
              >
                See full details
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/*  8. RISK REVERSAL CTA — email capture                            */}
      {/* ================================================================ */}
      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-zinc-50 border border-zinc-200/60 rounded-full px-4 py-1.5 mb-8">
            <svg className="w-4 h-4 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span className="text-[13px] font-medium text-zinc-800">
              14-day money-back guarantee
            </span>
          </div>

          <h2 className="text-[32px] tracking-tight leading-[1.2] font-medium text-zinc-800 mb-4">
            See it for yourself, risk-free.
          </h2>

          <p className="text-[16px] leading-relaxed text-zinc-600 max-w-[65ch] mx-auto mb-8">
            Enter your email and we&apos;ll set up a free workspace for you.
            You can build your first page today. If you don&apos;t like it,
            you pay nothing.
          </p>

          {submitted ? (
            <div className="bg-zinc-50 border border-zinc-200/60 rounded-lg p-6">
              <p className="text-[16px] text-zinc-800 font-medium">
                You&apos;re in! Check your inbox for the next step.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row items-center gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full flex-1 px-4 py-3 border border-zinc-200/60 rounded-md text-[14px] text-zinc-800 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 transition-colors duration-200 ease-out"
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 bg-indigo-600 text-white text-[14px] font-medium rounded-md hover:bg-indigo-700 transition-colors duration-200 ease-out whitespace-nowrap"
              >
                Start building for free
              </button>
            </form>
          )}

          <p className="text-[13px] text-zinc-600 mt-4">
            No credit card needed · Cancel any time · Your data stays yours
          </p>
        </div>
      </section>

      {/* ================================================================ */}
      {/*  9. FOOTER                                                       */}
      {/* ================================================================ */}
      <footer className="border-t border-zinc-200/60 py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <AnimatedLogo className="w-6 h-6" />
            <span className="text-[14px] font-medium text-zinc-800">
              Kareet
            </span>
          </div>

          <div className="flex items-center gap-6 text-[14px] text-zinc-600">
            <Link
              href="/privacy"
              className="hover:text-indigo-600 transition-colors duration-200 ease-out"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-indigo-600 transition-colors duration-200 ease-out"
            >
              Terms of Service
            </Link>
          </div>

          <p className="text-[13px] text-zinc-600">
            © 2026 Kareet. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
