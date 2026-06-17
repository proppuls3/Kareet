import os
import asyncio
import base64
import sys

# Define absolute paths
artifacts_dir = r"C:\Users\User\.gemini\antigravity\brain\03e05d13-efb5-4826-a522-136a189f262d"
html_path = os.path.join(artifacts_dir, "kareet_mcp_guide.html")
pdf_path = os.path.join(artifacts_dir, "kareet_mcp_guide.pdf")

# Read the server.py source code
server_code_raw = ""
try:
    server_py_path = r"c:\Users\User\Desktop\Writer Canvas\canvas-mcp-server\server.py"
    with open(server_py_path, "r", encoding="utf-8") as f:
        server_code_raw = f.read()
except Exception as e:
    server_code_raw = f"# Error reading server.py: {str(e)}"

# Escape HTML special characters in code to render safely
server_code_escaped = (
    server_code_raw.replace("&", "&amp;")
    .replace("<", "&lt;")
    .replace(">", "&gt;")
    .replace('"', "&quot;")
    .replace("'", "&#x27;")
)

# HTML Content definition
html_content = f"""<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Kareet MCP Platform & Design Guide</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');
        
        @page {{
            size: A4;
            margin: 20mm 20mm 20mm 20mm;
            @bottom-right {{
                content: counter(page);
                font-family: 'Inter', sans-serif;
                font-size: 9pt;
                color: #888;
            }}
        }}
        
        body {{
            font-family: 'Inter', sans-serif;
            color: #1f2937;
            line-height: 1.6;
            font-size: 10.5pt;
            background-color: #ffffff;
            margin: 0;
            padding: 0;
        }}
        
        h1, h2, h3, h4 {{
            color: #111827;
            font-weight: 700;
            line-height: 1.25;
        }}
        
        h1 {{
            font-size: 28pt;
            margin-top: 0;
            margin-bottom: 10px;
            letter-spacing: -0.02em;
            color: #4f46e5;
        }}
        
        h2 {{
            font-size: 18pt;
            margin-top: 30px;
            margin-bottom: 15px;
            border-bottom: 1px solid #e5e7eb;
            padding-bottom: 8px;
            letter-spacing: -0.015em;
            page-break-after: avoid;
        }}
        
        h3 {{
            font-size: 13pt;
            margin-top: 20px;
            margin-bottom: 10px;
            page-break-after: avoid;
        }}
        
        p {{
            margin-top: 0;
            margin-bottom: 15px;
        }}
        
        code {{
            font-family: 'JetBrains Mono', monospace;
            font-size: 9pt;
            background-color: #f3f4f6;
            padding: 2px 6px;
            border-radius: 4px;
            color: #2563eb;
        }}
        
        pre {{
            font-family: 'JetBrains Mono', monospace;
            font-size: 8.5pt;
            background-color: #f9fafb;
            border: 1px solid #e5e7eb;
            padding: 15px;
            border-radius: 8px;
            overflow-x: auto;
            white-space: pre-wrap;
            word-wrap: break-word;
            margin-bottom: 20px;
        }}
        
        .cover-page {{
            page-break-after: always;
            height: 100vh;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: flex-start;
            padding-top: 50mm;
        }}
        
        .cover-badge {{
            background-color: #e0e7ff;
            color: #4338ca;
            font-size: 10pt;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            padding: 6px 12px;
            border-radius: 20px;
            margin-bottom: 20px;
        }}
        
        .cover-subtitle {{
            font-size: 14pt;
            color: #4b5563;
            margin-bottom: 60px;
            font-weight: 500;
        }}
        
        .meta-table {{
            margin-top: auto;
            width: 100%;
            border-collapse: collapse;
        }}
        
        .meta-table td {{
            padding: 8px 0;
            font-size: 10pt;
            border-bottom: 1px solid #f3f4f6;
        }}
        
        .meta-label {{
            font-weight: 600;
            color: #6b7280;
            width: 150px;
        }}
        
        .meta-val {{
            color: #111827;
        }}
        
        .table-container {{
            margin-bottom: 20px;
            overflow-x: auto;
        }}
        
        table.data-table {{
            width: 100%;
            border-collapse: collapse;
            font-size: 9.5pt;
        }}
        
        table.data-table th, table.data-table td {{
            border: 1px solid #e5e7eb;
            padding: 10px 12px;
            text-align: left;
        }}
        
        table.data-table th {{
            background-color: #f9fafb;
            font-weight: 600;
            color: #374151;
        }}
        
        table.data-table tr:nth-child(even) {{
            background-color: #fbfbfb;
        }}
        
        .section-break {{
            page-break-before: always;
        }}
        
        .alert-box {{
            background-color: #fef3c7;
            border-left: 4px solid #d97706;
            color: #92400e;
            padding: 12px 16px;
            border-radius: 6px;
            margin-bottom: 20px;
            font-size: 9.5pt;
        }}
        
        .alert-box strong {{
            font-weight: 700;
        }}
    </style>
</head>
<body>

    <!-- 1. COVER PAGE -->
    <div class="cover-page">
        <div class="cover-badge">Platform Manual</div>
        <h1>Kareet MCP Engine &amp; Design Guide</h1>
        <div class="cover-subtitle">Visual Hierarchy, Stack Architecture, copywriting rules, and MCP Server Reference.</div>
        
        <table class="meta-table">
            <tr>
                <td class="meta-label">Author</td>
                <td class="meta-val">Kareet Core Development Team</td>
            </tr>
            <tr>
                <td class="meta-label">Core Tech Stack</td>
                <td class="meta-val">Next.js (App Router), Tiptap, Craft.js, React Hook Form, Zod, shadcn/ui</td>
            </tr>
            <tr>
                <td class="meta-label">Model Context Protocol</td>
                <td class="meta-val">Python MCP SDK v1.2.0 (Render SSE Mode)</td>
            </tr>
            <tr>
                <td class="meta-label">Date</td>
                <td class="meta-val">June 2026</td>
            </tr>
        </table>
    </div>

    <!-- 2. SECTION: THE MAIN CORE ARCHITECTURE -->
    <div class="section-break">
        <h2>1. Core Architecture &amp; Tech Stack</h2>
        <p>Kareet is built on a clean, scalable stack designed specifically to balance visual presentation, page speed, and discoverability. It strictly avoids visual bloat and vendor lock-in by utilizing headless libraries where layout configuration is needed and structured schemas for SEO/GEO citation.</p>
        
        <h3>The Full Stack Blueprint</h3>
        <div class="table-container">
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Page Type</th>
                        <th>Editor Library</th>
                        <th>AI Role</th>
                        <th>Schema &amp; Layout Enforcement</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><strong>Article / Blog</strong></td>
                        <td>Tiptap (ProseMirror wrapper)</td>
                        <td>Fills body content</td>
                        <td><code>exportDOM()</code> overrides + Article / FAQPage JSON-LD metadata</td>
                    </tr>
                    <tr>
                        <td><strong>Landing Page</strong></td>
                        <td>Craft.js (Headless React builder)</td>
                        <td>Fills slot properties</td>
                        <td>Custom semantic templates enforce WebPage / Product JSON-LD</td>
                    </tr>
                    <tr>
                        <td><strong>Lead / Captures Forms</strong></td>
                        <td>React Hook Form + Zod + shadcn/ui</td>
                        <td>Generates field validations</td>
                        <td>Zod schema guarantees type safety and error state display</td>
                    </tr>
                </tbody>
            </table>
        </div>
        
        <h3>Component Roles &amp; Integration</h3>
        <ul>
            <li><strong>Articles (Tiptap)</strong>: Fosters rich textual layouts. By writing custom <code>exportDOM()</code> overrides, every editor node is guaranteed to output clean semantic HTML5 (like <code>&lt;article&gt;</code>, <code>&lt;section&gt;</code>, <code>&lt;aside&gt;</code>). A custom FAQ block extension automatically generates a compliant <code>FAQPage</code> schema on document save.</li>
            <li><strong>Landing Pages (Craft.js)</strong>: Uses Craft.js as a headless React page builder. We bring our own custom, styling-enforced React components. Craft.js handles layout drag-and-drop state, preventing the AI or content writers from breaking the structural HTML, which guarantees high AEO/GEO indexing scores.</li>
            <li><strong>Forms (shadcn/ui + Zod)</strong>: We couple React Hook Form with Zod schemas and pre-built shadcn components (input, checkbox, select, textarea). This guarantees fast, non-blocking rendering, type safety, and clean layouts that align with our design tokens.</li>
        </ul>
    </div>

    <!-- 3. SECTION: COPYWRITING & MESSAGE PROTOCOLS -->
    <div class="section-break">
        <h2>2. Copywriting &amp; Persuasion Protocols</h2>
        <p>Our copywriting engine is structured strictly on Eugene Schwartz's awareness levels and the Rule of One (RIOA). We strictly enforce outcomes-based language, stripping away technical jargon in public-facing interfaces.</p>
        
        <div class="alert-box">
            <strong>CRITICAL RULE (Outcome Over Mechanics):</strong><br>
            <code>(the client wants the dream outcome not the technical noise)</code><br>
            Never sell the coding stack, complex integrations, or backend databases to a client who only cares about brand story, trust, and conversion. Speak directly to visual principles, credibility, and brand outcomes.
        </div>

        <h3>The Rule of One (RIOA)</h3>
        <ul>
            <li><strong>One Reader</strong>: Hyper-specific target demographic (e.g., "A freelance copywriter making $4k/mo" instead of "anyone who writes").</li>
            <li><strong>One Idea</strong>: The page's core thesis (e.g., "AI isn't killing your job; per-word pricing is.").</li>
            <li><strong>One Offer</strong>: The literal product. (e.g., "Kareet Lite Tier $49/mo").</li>
            <li><strong>One Action (CTA)</strong>: Literal, action-oriented button copy (e.g., "View the price that fits you" instead of "Start free trial").</li>
        </ul>
        
        <h3>Eugene Schwartz's 5 Levels of Awareness</h3>
        <div class="table-container">
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Awareness Level</th>
                        <th>Customer State</th>
                        <th>Copywriting Strategy &amp; Framework</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><strong>1. Unaware</strong></td>
                        <td>Does not know they have a problem.</td>
                        <td>Storytelling, secrets, and revealing the hidden friction.</td>
                    </tr>
                    <tr>
                        <td><strong>2. Problem Aware</strong></td>
                        <td>Knows the pain, but not the solution.</td>
                        <td>PAS Framework (Pain, Agitate, Solve). Highlight frustrations.</td>
                    </tr>
                    <tr>
                        <td><strong>3. Solution Aware</strong></td>
                        <td>Knows solutions exist, but not your product.</td>
                        <td>Sugarman Hook. Interrupt patterns to prove you are different.</td>
                    </tr>
                    <tr>
                        <td><strong>4. Product Aware</strong></td>
                        <td>Comparing you against competitors.</td>
                        <td>Hormozi Value Stack. Value bundling and risk reversal.</td>
                    </tr>
                    <tr>
                        <td><strong>5. Most Aware</strong></td>
                        <td>Ready to buy, needs the offer details.</td>
                        <td>Direct Offer. Clear pricing, literals CTAs, and urgency.</td>
                    </tr>
                </tbody>
            </table>
        </div>

        <h3>Outcome Copywriting Examples (What NOT to do vs. What to do)</h3>
        <p><strong>Example 1: Landing Page Aesthetics</strong><br>
        * <em>NOT:</em> "Soft White Aesthetics: We enforce strict typography math. Massive headings paired with small, highly legible body text."<br>
        * <em>DO:</em> "UI Design Rules: Effective UI design relies on visual hierarchy, color theory, and structured layouts. We pair clear headlines with highly legible body text."</p>
        
        <p><strong>Example 2: Page Editor</strong><br>
        * <em>NOT:</em> "The UX Mismatch: Kareet completely bypasses drag-and-drop builders. Instead, it generates high-status Generative UI components via an autonomous MCP."<br>
        * <em>DO:</em> "Headless Page Builder: We design the user experience to help you deliver those words in an effortless way that leads to only one thing: conversion. By using a headless editor, we keep your HTML templates intact."</p>

        <p><strong>Example 3: AI Citations</strong><br>
        * <em>NOT:</em> "The Twin Payload Architecture: Standard websites output HTML soup. Every page generates a Visible UI object and an Invisible JSON-LD Schema."<br>
        * <em>DO:</em> "Future-Proof Site: Your words and site are made to get cited by AI. We write clean, semantic HTML and structure metadata so AI search models can easily understand and recommend your brand."</p>
    </div>

    <!-- 4. SECTION: DESIGN RULES & TOKENS -->
    <div class="section-break">
        <h2>3. Design System &amp; Visual Hierarchy</h2>
        <p>Kareet's user interface is styled to represent authority and premium build. It uses white-on-gray layering paired with a high-contrast charcoal and indigo accent system.</p>
        
        <h3>Typography Scale</h3>
        <ul>
            <li><strong>Hero Headings (H1)</strong>: <code>text-4xl md:text-5xl lg:text-[56px]</code>, tracking: <code>tracking-tighter</code>, line-height: <code>leading-[1.1]</code>. Avoid cartoonishly massive 72px headings to prevent layout clutter.</li>
            <li><strong>Section Titles (H2)</strong>: <code>text-[28px] md:text-[32px]</code>, tracking: <code>tracking-tight</code>.</li>
            <li><strong>Card / Feature Titles (H3)</strong>: <code>text-[18px] md:text-[20px]</code>, font-weight: <code>font-bold</code>.</li>
            <li><strong>Body Text</strong>: <code>text-[15px] md:text-[16px]</code>, line-height: <code>leading-relaxed</code>.</li>
        </ul>

        <h3>Color Tokens &amp; Contrast</h3>
        <div class="table-container">
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Design Element</th>
                        <th>Tailwind CSS Class</th>
                        <th>Hex Value</th>
                        <th>Purpose / Contrast Rule</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><strong>Primary Background</strong></td>
                        <td><code>bg-white</code></td>
                        <td><code>#FFFFFF</code></td>
                        <td>Clean, pure canvas that feels spacious.</td>
                    </tr>
                    <tr>
                        <td><strong>Bento Cards / Layer bg</strong></td>
                        <td><code>bg-zinc-50/50</code></td>
                        <td><code>#F9FAFB</code></td>
                        <td>Subtle contrast boundary for layout sections.</td>
                    </tr>
                    <tr>
                        <td><strong>Primary Text</strong></td>
                        <td><code>text-zinc-800</code></td>
                        <td><code>#27272A</code></td>
                        <td>Stark, readable, high-authority text.</td>
                    </tr>
                    <tr>
                        <td><strong>Secondary Description</strong></td>
                        <td><code>text-zinc-650</code></td>
                        <td><code>#4B5563</code></td>
                        <td>Maintains a readable 5.8:1 contrast on white.</td>
                    </tr>
                    <tr>
                        <td><strong>Primary Actions / Accent</strong></td>
                        <td><code>bg-indigo-600</code> / <code>text-indigo-600</code></td>
                        <td><code>#4F46E5</code></td>
                        <td>Indigo-Violet signature accent for focal points.</td>
                    </tr>
                    <tr>
                        <td><strong>Footer bg</strong></td>
                        <td><code>bg-zinc-50/80</code></td>
                        <td><code>#F9FAFB</code></td>
                        <td>Layered divider from main page contents.</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>

    <!-- 5. SECTION: FULL MCP SERVER SOURCE CODE -->
    <div class="section-break">
        <h2>4. Model Context Protocol (MCP) Server</h2>
        <p>The Python MCP Server serves as the bridge between Kareet's Next.js web application and the LLM pipeline. It dynamically exposes database resources, expert copywriting rules, and mathematical calculation tools to the AI model during generation.</p>
        
        <h3>Server Capabilities</h3>
        <ul>
            <li><strong>Supabase Resource Scoping</strong>: Exposes the <code>business-fact-sheet://current</code> resource to keep the AI anchored to onboarding details.</li>
            <li><strong>Omnichannel Repurposing</strong>: Rewrites published pages into email newsletters, Twitter threads, and LinkedIn carousels.</li>
            <li><strong>Scout sentiment analysis</strong>: Connects to public Reddit feeds and Grok's X firehose to mine 10 structured complaints.</li>
            <li><strong>High-Fidelity PDF Export</strong>: Employs headless Playwright to capture dynamic layout renders and write brochures.</li>
        </ul>

        <h3>Python Server Source Code (`server.py`)</h3>
        <pre><code>{server_code_escaped}</code></pre>
    </div>

    <!-- 6. SECTION: SYSTEM SKILLS DIRECTORY -->
    <div class="section-break">
        <h2>5. Core Platform Skills Directory</h2>
        <p>Kareet integrates a wide collection of specialized skills. These skills run in the background to fetch clinical, genetic, chemical, and publishing statistics, verifying claims and ensuring high-authority citations.</p>
        
        <div class="table-container">
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Skill Name</th>
                        <th>Domain / Purpose</th>
                        <th>Description &amp; Integration</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><strong>uniprot-database</strong></td>
                        <td>Proteomics</td>
                        <td>Access protein metadata, sequence data, and functional annotations.</td>
                    </tr>
                    <tr>
                        <td><strong>pubchem-database</strong></td>
                        <td>Cheminformatics</td>
                        <td>Search compounds, CIDs, SMILES, and bioactivity databases.</td>
                    </tr>
                    <tr>
                        <td><strong>clinical-trials-database</strong></td>
                        <td>Clinical Studies</td>
                        <td>Query ClinicalTrials.gov NCT IDs, recruiting states, and eligibility criteria.</td>
                    </tr>
                    <tr>
                        <td><strong>literature-search-openalex</strong></td>
                        <td>Scholarly Index</td>
                        <td>Query paper citation counts, author h-index, and resolve DOIs.</td>
                    </tr>
                    <tr>
                        <td><strong>ensembl-database</strong></td>
                        <td>Genomics</td>
                        <td>Resolve genes, transcript coordinates, and variant effect predictions.</td>
                    </tr>
                    <tr>
                        <td><strong>jaspar-database</strong></td>
                        <td>Regulatory Genom.</td>
                        <td>Query transcription factor binding profiles and position matrices.</td>
                    </tr>
                    <tr>
                        <td><strong>encode-ccres-database</strong></td>
                        <td>Epigenomics</td>
                        <td>Query cis-regulatory elements across ENCODE cell models.</td>
                    </tr>
                    <tr>
                        <td><strong>openfda-database</strong></td>
                        <td>Regulatory Medicine</td>
                        <td>Check FDA recalls, adverse drug events, labeling, and shortages.</td>
                    </tr>
                    <tr>
                        <td><strong>pubmed-database</strong></td>
                        <td>Medical Literature</td>
                        <td>Search PubMed abstracts and extract open-access texts.</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>

</body>
</html>
"""

# Write the HTML file to disk
try:
    with open(html_path, "w", encoding="utf-8") as f:
        f.write(html_content)
    print(f"HTML guide generated at: {html_path}")
except Exception as e:
    print(f"Failed to write HTML file: {str(e)}")
    sys.exit(1)

# Render PDF using Playwright
async def render_pdf():
    from playwright.async_api import async_playwright
    print("Launching playwright Chromium...")
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page()
        
        # Load the HTML file directly
        file_url = "file:///" + html_path.replace("\\", "/")
        print(f"Loading page: {file_url}")
        await page.goto(file_url, wait_until="networkidle")
        
        # Give Google fonts and page layout some time to render
        await asyncio.sleep(1)
        
        print(f"Printing PDF to: {pdf_path}")
        await page.pdf(
            path=pdf_path,
            format="A4",
            print_background=True,
            margin={"top": "15mm", "right": "15mm", "bottom": "15mm", "left": "15mm"}
        )
        
        await browser.close()
    print("PDF generation complete!")

asyncio.run(render_pdf())
