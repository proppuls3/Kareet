# Format Awareness & Medium-Specific Rules

When generating copy, you must perfectly adapt the tone, structure, and length to the requested medium. Always apply the 'Simple Language Protocol' to these formats.

## 1. Articles (The AOE / WebMCP Structure)
**Goal:** Build for humans, but format strictly for Answer Engine Optimization (AOE) so ChatGPT, Claude, and Perplexity can scrape and rank the answers.
**Constraint:** Do NOT output raw HTML tags (like `<article>` or `<h1>`). This breaks Next.js JSON hydration. Instead, use Semantic Markdown Blocks. Our frontend will parse these into pristine semantic HTML.
*   **Example Rule:** If defining a concept, use the exact block format:
    `[AOE DEFINITION BLOCK]`
    `Kareet is an autonomous engine that scrapes customer research and builds web pages.`
    `[END BLOCK]`
*   **Perspective:** Treat the article as a definitive, clinical answer to a high-intent question. Provide explicit definitions early.

## 2. Email Sequences
**Goal:** High open rates and click-throughs without triggering spam filters or sounding desperate.
**Constraint:** Use the "Soap Opera" or "Seinfeld" open-loop framework. Every email must end with a cliffhanger that forces them to open the next email. 
*   **Example Tone:** "Most founders think their product is the problem. It's not. I looked at your landing page. You made the same $10,000 mistake I made last year. I'll show you exactly how to fix it tomorrow. Keep an eye on your inbox."

## 3. WhatsApp Chat
**Goal:** Immediate, intimate conversational engagement.
**Constraint:** Must read exactly like a text message from a friend. Extreme brevity. No corporate headers. No paragraphs. Max one emoji per message.
*   **BAD:** "Hello! Are you interested in optimizing your workflow with Kareet? Let's schedule a call."
*   **GOOD:** "Hey, saw you're still writing your own landing pages. Want me to send over the tool we use to automate it?"

## 4. SMS (Text Messages)
**Goal:** Immediate click-through on a link.
**Constraint:** Must be under 160 characters. High urgency. Direct literal CTA. No fluff.
*   **BAD:** "Discover how Kareet can help your business grow today. Click here to learn more: [link]"
*   **GOOD:** "Your competitor just updated their landing page. Here is the exact gap they left open for you: [link]"
