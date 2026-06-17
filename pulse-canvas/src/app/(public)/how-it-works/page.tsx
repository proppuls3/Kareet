import Link from 'next/link';
import AnimatedLogo from '@/components/AnimatedLogo';

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "How Kareet Works — Pages That Sell",
  "description":
    "We build landing pages in three steps: we listen to your buyers, write words that sell, and design a page that converts. Your site also shows up when AI answers questions.",
  "publisher": {
    "@type": "Organization",
    "name": "Kareet",
  },
};

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-white text-zinc-800 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ── Nav ── */}
      <nav className="w-full border-b border-zinc-200/60 bg-white/70 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <AnimatedLogo className="w-8 h-8" />
            <span className="font-bold text-xl tracking-tight text-zinc-800">
              Kareet
            </span>
          </Link>
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="text-sm text-zinc-600 hover:text-zinc-800 transition-colors font-medium"
            >
              Home
            </Link>
            <Link
              href="/pricing"
              className="text-sm text-zinc-600 hover:text-zinc-800 transition-colors font-medium"
            >
              Pricing
            </Link>
          </div>
        </div>
      </nav>

      <main>
        {/* ── Hero ── */}
        <section className="pt-24 pb-20 px-6 max-w-4xl mx-auto text-center">
          <p className="text-[12px] tracking-widest uppercase text-indigo-600 font-medium mb-6">
            THREE STEPS TO A PAGE THAT SELLS
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-[56px] font-medium tracking-tighter text-zinc-800 leading-[1.1] mb-6">
            How your pages get built.
          </h1>
          <p className="text-[16px] leading-relaxed text-zinc-600 max-w-[65ch] mx-auto">
            We build every page in three clear steps. First, we find out what
            your buyers actually care about. Then we write the words that move
            them to act. Finally, we put it all into a clean page layout that
            looks great and loads fast. The whole process is designed so your
            page does one thing well: turn visitors into customers.
          </p>
        </section>

        {/* ── Step 1 ── */}
        <section
          id="step-1"
          className="py-20 px-6 border-t border-zinc-200/60"
        >
          <div className="max-w-5xl mx-auto">
            <p className="text-[12px] tracking-widest uppercase text-indigo-600 font-medium mb-4">
              STEP 1
            </p>
            <h2
              id="step-1-heading"
              className="text-[28px] md:text-[32px] font-medium tracking-tight text-zinc-800 mb-4"
            >
              We listen to your buyers
            </h2>
            <p className="text-[16px] leading-relaxed text-zinc-600 max-w-[65ch] mb-10">
              Before we write a single word, we go where your buyers already
              talk — Reddit threads, review sites, social media comments, and
              support tickets. We read what they complain about, what they wish
              existed, and the exact phrases they use. That way, your page speaks
              their language from the very first line.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <article className="bg-zinc-50 border border-zinc-200/60 p-8 rounded-xl">
                <h3 className="text-[20px] font-bold text-zinc-800 mb-3">
                  We listen to what your buyers actually say online
                </h3>
                <p className="text-[16px] leading-relaxed text-zinc-600 max-w-[65ch]">
                  We comb through real conversations your buyers are already
                  having. We pull out their frustrations, desires, and the words
                  they use so your page feels like it was written just for them.
                </p>
              </article>

              <article className="bg-zinc-50 border border-zinc-200/60 p-8 rounded-xl">
                <h3 className="text-[20px] font-bold text-zinc-800 mb-3">
                  We match your message to how ready your buyer is
                </h3>
                <p className="text-[16px] leading-relaxed text-zinc-600 max-w-[65ch]">
                  Some visitors already know they need you. Others are just
                  learning about the problem. We adjust the tone and the
                  argument so the page meets every reader exactly where they are.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* ── Step 2 ── */}
        <section
          id="step-2"
          className="py-20 px-6 border-t border-zinc-200/60"
        >
          <div className="max-w-5xl mx-auto">
            <p className="text-[12px] tracking-widest uppercase text-indigo-600 font-medium mb-4">
              STEP 2
            </p>
            <h2
              id="step-2-heading"
              className="text-[28px] md:text-[32px] font-medium tracking-tight text-zinc-800 mb-4"
            >
              We write words that sell
            </h2>
            <p className="text-[16px] leading-relaxed text-zinc-600 max-w-[65ch] mb-10">
              Great copy does not sound like marketing. It sounds like a smart
              friend explaining why this thing is worth your time. We write every
              headline, every paragraph, and every button label with one rule:
              if you would not say it out loud in a coffee shop, we rewrite it.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <article className="bg-zinc-50 border border-zinc-200/60 p-8 rounded-xl">
                <h3 className="text-[20px] font-bold text-zinc-800 mb-3">
                  We focus your message on one clear idea
                </h3>
                <p className="text-[16px] leading-relaxed text-zinc-600 max-w-[65ch]">
                  Every page we build is about one reader, one problem, one
                  offer, and one action. We strip away anything that distracts
                  so your visitor knows exactly what to do next.
                </p>
              </article>

              <article className="bg-zinc-50 border border-zinc-200/60 p-8 rounded-xl">
                <h3 className="text-[20px] font-bold text-zinc-800 mb-3">
                  We kill the jargon
                </h3>
                <p className="text-[16px] leading-relaxed text-zinc-600 max-w-[65ch]">
                  No buzzwords. No filler. We run every sentence through a
                  simplicity check and rewrite it until a ten-year-old could
                  understand it. Simple words sell better than clever ones.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* ── Step 3 ── */}
        <section
          id="step-3"
          className="py-20 px-6 border-t border-zinc-200/60"
        >
          <div className="max-w-5xl mx-auto">
            <p className="text-[12px] tracking-widest uppercase text-indigo-600 font-medium mb-4">
              STEP 3
            </p>
            <h2
              id="step-3-heading"
              className="text-[28px] md:text-[32px] font-medium tracking-tight text-zinc-800 mb-4"
            >
              We build your page layout
            </h2>
            <p className="text-[16px] leading-relaxed text-zinc-600 max-w-[65ch] mb-10">
              Words need a home. We place your copy into a clean layout with
              bold headlines, easy-to-read paragraphs, and clear buttons that
              guide visitors toward one action. Nothing flashy — just a page
              that feels calm, trustworthy, and easy to use.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <article className="bg-zinc-50 border border-zinc-200/60 p-8 rounded-xl">
                <h3 className="text-[20px] font-bold text-zinc-800 mb-3">
                  A drag-and-drop editor that keeps your design intact
                </h3>
                <p className="text-[16px] leading-relaxed text-zinc-600 max-w-[65ch]">
                  You can rearrange sections whenever you want without breaking
                  the layout. We build the page with reusable blocks so your
                  design always stays consistent and polished.
                </p>
              </article>

              <article className="bg-zinc-50 border border-zinc-200/60 p-8 rounded-xl">
                <h3 className="text-[20px] font-bold text-zinc-800 mb-3">
                  Clean hierarchy that guides the eye
                </h3>
                <p className="text-[16px] leading-relaxed text-zinc-600 max-w-[65ch]">
                  We use size, spacing, and contrast to lead your visitor from
                  the headline to the button. Every element on the page has a
                  job: move the reader one step closer to saying yes.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* ── AI Citations ── */}
        <section
          id="ai-citations"
          className="py-20 px-6 border-t border-zinc-200/60"
        >
          <div className="max-w-5xl mx-auto">
            <p className="text-[12px] tracking-widest uppercase text-indigo-600 font-medium mb-4">
              BEYOND SEARCH
            </p>
            <h2
              id="ai-citations-heading"
              className="text-[28px] md:text-[32px] font-medium tracking-tight text-zinc-800 mb-4"
            >
              Your site shows up when AI answers questions
            </h2>
            <p className="text-[16px] leading-relaxed text-zinc-600 max-w-[65ch] mb-10">
              People are starting to ask ChatGPT, Google AI, and Perplexity
              instead of typing into a search bar. We make sure your site is
              built so those AI tools can read it, understand it, and recommend
              your brand when someone asks a question you can answer.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <article className="bg-zinc-50 border border-zinc-200/60 p-8 rounded-xl">
                <h3 className="text-[20px] font-bold text-zinc-800 mb-3">
                  Clean website code that AI search engines can read
                </h3>
                <p className="text-[16px] leading-relaxed text-zinc-600 max-w-[65ch]">
                  We structure your page with clean code and proper labels so AI
                  models can easily scan, understand, and cite your content when
                  someone asks a relevant question.
                </p>
              </article>

              <article className="bg-zinc-50 border border-zinc-200/60 p-8 rounded-xl">
                <h3 className="text-[20px] font-bold text-zinc-800 mb-3">
                  One clear path to conversion
                </h3>
                <p className="text-[16px] leading-relaxed text-zinc-600 max-w-[65ch]">
                  Every page flows in one direction: toward your goal. Whether
                  that is a purchase or a signup form, we guide visitors step by
                  step so they do not drop off along the way.
                </p>
              </article>

              <article className="bg-zinc-50 border border-zinc-200/60 p-8 rounded-xl">
                <h3 className="text-[20px] font-bold text-zinc-800 mb-3">
                  Your brand stays consistent everywhere
                </h3>
                <p className="text-[16px] leading-relaxed text-zinc-600 max-w-[65ch]">
                  We keep your look and voice alive across your website, emails,
                  and every other place your brand shows up. Your customers get
                  the same experience no matter where they find you.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-20 px-6 text-center border-t border-zinc-200/60 bg-zinc-50">
          <h2 className="text-[28px] md:text-[32px] font-medium tracking-tight text-zinc-800 mb-4">
            See which plan fits you
          </h2>
          <p className="text-[16px] leading-relaxed text-zinc-600 max-w-[65ch] mx-auto mb-8">
            You have the message. We have the process. Pick a plan and we will
            start building your page this week.
          </p>
          <Link
            href="/pricing"
            className="inline-block px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-md transition-colors shadow-sm text-[16px]"
          >
            View pricing
          </Link>
        </section>
      </main>
    </div>
  );
}
