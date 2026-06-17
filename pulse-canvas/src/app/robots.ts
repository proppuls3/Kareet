import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        // 1. AI SEARCH & REAL-TIME CITATION CRAWLERS (Drives high-intent traffic)
        userAgent: [
          'Googlebot',            // Google Search & AI Overviews
          'Bingbot',              // Bing Search & Copilot
          'OAI-SearchBot',        // OpenAI SearchGPT & Search Index
          'ChatGPT-User',         // User-triggered ChatGPT browsing/actions
          'PerplexityBot',        // Perplexity AI search and grounding
          'ClaudeBot',            // Anthropic real-time chat citations
          'Claude-SearchBot',     // Anthropic search indexer
          'Claude-User',          // User-triggered Claude link browsing
          'meta-externalagent',   // Meta AI search and chat citations
          'meta-externalfetcher',  // Meta Content fetching
          'Applebot',             // Siri & Safari Search indexing
          'GrokBot',              // xAI / Grok search indexing
          'DuckDuckBot'           // DuckDuckGo search
        ],
        allow: '/',
      },
      {
        // 2. SOCIAL MEDIA LINK PREVIEW BOTS (Enables rich link card previews on sharing)
        userAgent: [
          'facebookexternalhit',  // Facebook/Instagram link previews
          'LinkedInBot',          // LinkedIn link previews
          'Twitterbot',           // X (Twitter) card previews
          'Slackbot'              // Slack chat previews
        ],
        allow: '/',
      },
      {
        // 3. AI TRAINING DATA CRAWLERS (Optional / Allowed by default; blocked on FinTech/Regulated)
        userAgent: [
          'GPTBot',               // OpenAI offline training model crawler
          'anthropic-ai',         // Anthropic offline training model crawler
          'Google-Extended',      // Google Gemini offline training model opt-out
          'Applebot-Extended',    // Apple AI offline training opt-out
          'xai-crawler'           // xAI offline training crawler
        ],
        allow: '/',
      },
      {
        // 4. COMPETITOR SPY BOTS (Always Blocked to protect campaign layouts and keywords)
        userAgent: [
          'AhrefsBot',
          'SemrushBot',
          'MJ12bot',
          'Rogerbot',
          'DotBot'
        ],
        disallow: '/',
      }
    ],
    sitemap: 'https://grow.clientdomain.com/sitemap.xml',
  };
}
