import os
import asyncio
import sys

# Define absolute paths
workspace_dir = r"C:\Users\User\Desktop\Writer Canvas"
app_dir = os.path.join(workspace_dir, "pulse-canvas")
html_path = os.path.join(app_dir, "marketing_cro_temp.html")
pdf_path = os.path.join(app_dir, "16-6-26 Features and Ideas (Marketing CRO).pdf")

# HTML Content definition with the corrected 4-tier matrix and details
html_content = """<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>16-6-26 Features and Ideas (Marketing CRO)</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');
        
        @page {
            size: A4;
            margin: 20mm 20mm 20mm 20mm;
            @bottom-right {
                content: counter(page);
                font-family: 'Inter', sans-serif;
                font-size: 9pt;
                color: #888;
            }
        }
        
        body {
            font-family: 'Inter', sans-serif;
            color: #27272A; /* text-zinc-800 style */
            line-height: 1.6;
            font-size: 10.5pt;
            background-color: #ffffff;
            margin: 0;
            padding: 0;
        }
        
        h1, h2, h3, h4 {
            color: #18181B; /* text-zinc-900 style */
            font-weight: 700;
            line-height: 1.25;
        }
        
        h1 {
            font-size: 26pt;
            margin-top: 0;
            margin-bottom: 12px;
            letter-spacing: -0.02em;
            color: #4f46e5; /* Electric indigo */
        }
        
        h2 {
            font-size: 17pt;
            margin-top: 35px;
            margin-bottom: 15px;
            border-bottom: 1px solid #e4e4e7;
            padding-bottom: 8px;
            letter-spacing: -0.015em;
            page-break-after: avoid;
        }
        
        h3 {
            font-size: 12pt;
            margin-top: 22px;
            margin-bottom: 10px;
            page-break-after: avoid;
            color: #3f3f46;
        }
        
        p {
            margin-top: 0;
            margin-bottom: 15px;
            color: #4b5563; /* text-zinc-650 style */
        }
        
        code {
            font-family: 'JetBrains Mono', monospace;
            font-size: 9pt;
            background-color: #f4f4f5;
            padding: 2px 6px;
            border-radius: 4px;
            color: #4f46e5;
        }
        
        pre {
            font-family: 'JetBrains Mono', monospace;
            font-size: 8.5pt;
            background-color: #fafafa;
            border: 1px solid #e4e4e7;
            padding: 15px;
            border-radius: 8px;
            overflow-x: auto;
            white-space: pre-wrap;
            word-wrap: break-word;
            margin-bottom: 20px;
        }
        
        .cover-page {
            page-break-after: always;
            height: 100vh;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: flex-start;
            padding-top: 40mm;
        }
        
        .cover-badge {
            background-color: #eeebff;
            color: #4f46e5;
            font-size: 9.5pt;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            padding: 6px 12px;
            border-radius: 20px;
            margin-bottom: 20px;
        }
        
        .cover-subtitle {
            font-size: 14pt;
            color: #4b5563;
            margin-bottom: 60px;
            font-weight: 500;
            line-height: 1.5;
        }
        
        .meta-table {
            margin-top: auto;
            width: 100%;
            border-collapse: collapse;
        }
        
        .meta-table td {
            padding: 10px 0;
            font-size: 9.5pt;
            border-bottom: 1px solid #f4f4f5;
        }
        
        .meta-label {
            font-weight: 600;
            color: #71717a;
            width: 150px;
        }
        
        .meta-val {
            color: #27272a;
        }
        
        .table-container {
            margin-bottom: 25px;
            overflow-x: auto;
        }
        
        table.data-table {
            width: 100%;
            border-collapse: collapse;
            font-size: 9.5pt;
            margin-top: 10px;
        }
        
        table.data-table th, table.data-table td {
            border: 1px solid #e4e4e7;
            padding: 10px 12px;
            text-align: left;
            vertical-align: top;
        }
        
        table.data-table th {
            background-color: #fafafa;
            font-weight: 600;
            color: #27272a;
        }
        
        table.data-table tr:nth-child(even) {
            background-color: #fcfcfc;
        }
        
        .section-break {
            page-break-before: always;
        }
        
        .alert-box {
            background-color: #fffbeb;
            border-left: 4px solid #d97706;
            color: #b45309;
            padding: 14px 18px;
            border-radius: 6px;
            margin-bottom: 20px;
            font-size: 9.5pt;
        }
        
        .alert-box.info {
            background-color: #eef2ff;
            border-left: 4px solid #4f46e5;
            color: #3730a3;
        }
        
        .alert-box strong {
            font-weight: 700;
        }
        
        ul, ol {
            padding-left: 20px;
            margin-bottom: 15px;
        }
        
        li {
            margin-bottom: 8px;
            color: #4b5563;
        }
        
        .feature-tag {
            display: inline-block;
            font-size: 8pt;
            font-weight: 600;
            background-color: #f4f4f5;
            color: #3f3f46;
            padding: 2px 6px;
            border-radius: 4px;
            margin-right: 5px;
            margin-bottom: 5px;
        }
        
        .feature-tag.accent {
            background-color: #eeebff;
            color: #4f46e5;
        }

        /* Matrix Styles */
        .matrix { width: 100%; border-collapse: collapse; font-size: 9.5pt; margin-top: 15px; }
        .matrix th { font-size: 9pt; font-weight: 600; text-transform: uppercase; letter-spacing: .05em; color: #71717a; padding: 10px; text-align: center; border-bottom: 1px solid #e4e4e7; background-color: #fafafa; }
        .matrix th:first-child { text-align: left; }
        .matrix td { padding: 10px; border-bottom: 1px solid #e4e4e7; color: #27272a; vertical-align: middle; line-height: 1.4; text-align: center; }
        .matrix td:first-child { text-align: left; font-size: 9.5pt; font-weight: 500; }
        .matrix tr:last-child td { border-bottom: none; }
        .matrix tr:hover td { background: #fafafa; }
        .check { color: #16a34a; font-weight: bold; font-size: 11pt; }
        .cross { color: #d1d5db; font-size: 10pt; }
        .group-header td { background: #f4f4f5; font-size: 9pt; font-weight: 600; text-transform: uppercase; letter-spacing: .05em; color: #71717a; padding: 8px 10px; text-align: left; }
        .badge { font-size: 8px; font-weight: 600; padding: 1px 6px; border-radius: 4px; vertical-align: middle; margin-left: 4px; text-transform: uppercase; }
        .badge-new { background: #ecfdf5; color: #047857; }
        .badge-fix { background: #eff6ff; color: #1d4ed8; }
        
        .tier-header { text-align: center; }
        .tier-pill { display: inline-block; font-size: 8pt; font-weight: 600; padding: 2px 8px; border-radius: 20px; margin-bottom: 4px; }
        .t1-pill { background: #eff6ff; color: #1d4ed8; }
        .t2-pill { background: #ecfdf5; color: #047857; }
        .t3-pill { background: #fffbeb; color: #b45309; }
        .t4-pill { background: #fef2f2; color: #b91c1c; }
        .tier-name { display: block; font-size: 9.5pt; font-weight: 600; color: #18181b; }
        .tier-buyer { display: block; font-size: 8pt; color: #71717a; margin-top: 2px; }

        /* changelog */
        .changelog { margin-top: 20px; }
        .change-item { display: flex; align-items: flex-start; gap: 12px; padding: 12px 0; border-bottom: 1px solid #e4e4e7; }
        .change-item:last-child { border-bottom: none; }
        .change-tag { font-size: 8pt; font-weight: 600; padding: 2px 8px; border-radius: 4px; flex-shrink: 0; margin-top: 2px; text-transform: uppercase; }
        .tag-fix { background: #eff6ff; color: #1d4ed8; }
        .tag-new { background: #ecfdf5; color: #047857; }
        .change-text { font-size: 9.5pt; color: #18181b; line-height: 1.5; font-weight: 600; }
        .change-sub { font-size: 9pt; color: #71717a; margin-top: 2px; }
        .eyebrow { font-size: 8.5pt; letter-spacing: 0.05em; text-transform: uppercase; color: #71717a; font-weight: 600; margin-top: 25px; margin-bottom: 10px; border-top: 1px solid #e4e4e7; padding-top: 15px; }
    </style>
</head>
<body>
 
    <!-- 1. COVER PAGE -->
    <div class="cover-page">
        <div class="cover-badge">Roadmap &amp; Specifications</div>
        <h1>16-6-26 Features and Ideas (Marketing CRO)</h1>
        <div class="cover-subtitle">A comprehensive platform blueprint defining the four corrected pricing bands, server-side data ingestion, vector memory architectures, de-anonymization engines, and edge subdomain routing.</div>
        
        <table class="meta-table">
            <tr>
                <td class="meta-label">Document ID</td>
                <td class="meta-val">KRT-CRO-16-6-26-V5</td>
            </tr>
            <tr>
                <td class="meta-label">Core Philosophy</td>
                <td class="meta-val">Outcomes-Based Copywriting &amp; Zero-Risk Headless Integrations</td>
            </tr>
            <tr>
                <td class="meta-label">Key Systems</td>
                <td class="meta-val">Upstash Vector, Craft.js Canvas API, Reverse IP Edge-Reveal, DNS subdomains</td>
            </tr>
            <tr>
                <td class="meta-label">Date Compiled</td>
                <td class="meta-val">June 16, 2026</td>
            </tr>
        </table>
    </div>

    <!-- 2. SECTION: THE 4 TIERS -->
    <div class="section-break">
        <h2>1. The Corrected 4-Tier Feature Matrix</h2>
        <p>Kareet is structured into four clear, value-accumulating bands. This ensures that the upgrade path is mathematically and operationally obvious. Multi-user team collaboration is introduced early at Tier 2 to support team operations on single store assets, while multi-project workspace isolation is reserved exclusively for Tier 4 (Agency).</p>
        
        <div class="table-container">
            <table class="matrix">
                <thead>
                    <tr>
                        <th style="width: 40%">Capability</th>
                        <th>
                            <div class="tier-header">
                                <span class="tier-pill t1-pill">T1</span>
                                <span class="tier-name">Freelancer</span>
                                <span class="tier-buyer">$49–99/mo</span>
                            </div>
                        </th>
                        <th>
                            <div class="tier-header">
                                <span class="tier-pill t2-pill">T2</span>
                                <span class="tier-name">Ecom</span>
                                <span class="tier-buyer">$149–299/mo</span>
                            </div>
                        </th>
                        <th>
                            <div class="tier-header">
                                <span class="tier-pill t3-pill">T3</span>
                                <span class="tier-name">Lead Gen</span>
                                <span class="tier-buyer">$499–999/mo</span>
                            </div>
                        </th>
                        <th>
                            <div class="tier-header">
                                <span class="tier-pill t4-pill">T4</span>
                                <span class="tier-name">Agency</span>
                                <span class="tier-buyer">$999–2k+/mo</span>
                            </div>
                        </th>
                    </tr>
                </thead>
                <tbody>

                    <!-- CORE -->
                    <tr class="group-header"><td colspan="5">Core Band — Included in all tiers</td></tr>
                    <tr>
                        <td>VoC research (Reddit + X)</td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                    </tr>
                    <tr>
                        <td>Research files delivered</td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                    </tr>
                    <tr>
                        <td>Penpot design output &amp; copy visualization</td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                    </tr>
                    <tr>
                        <td>Direct response copy frameworks (PAS, Sugarman, Hormozi)</td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                    </tr>
                    <tr>
                        <td>AEO / GEO schema output</td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                    </tr>
                    <tr>
                        <td>Omnichannel repurposing (Email, LinkedIn, X formats)</td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                    </tr>
                    <tr>
                        <td>PDF + SVG vector export</td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                    </tr>

                    <!-- FREELANCER -->
                    <tr class="group-header"><td colspan="5">Freelancer band (T1 specific)</td></tr>
                    <tr>
                        <td>Hosted portfolio site <span class="badge badge-new">new</span></td>
                        <td><span class="check">✔</span></td>
                        <td><span class="cross">—</span></td>
                        <td><span class="cross">—</span></td>
                        <td><span class="check">✔</span></td>
                    </tr>
                    <tr>
                        <td>Article publishing &amp; brand management <span class="badge badge-new">new</span></td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                    </tr>
                    <tr>
                        <td>Agency tier recommended in-app</td>
                        <td><span class="check">✔</span></td>
                        <td><span class="cross">—</span></td>
                        <td><span class="cross">—</span></td>
                        <td><span class="cross">—</span></td>
                    </tr>

                    <!-- ECOM -->
                    <tr class="group-header"><td colspan="5">Ecom band (T2 and above)</td></tr>
                    <tr>
                        <td>Shopify product sync</td>
                        <td><span class="cross">—</span></td>
                        <td><span class="check">✔</span></td>
                        <td><span class="cross">—</span></td>
                        <td><span class="check">✔</span></td>
                    </tr>
                    <tr>
                        <td>Klaviyo email flows</td>
                        <td><span class="cross">—</span></td>
                        <td><span class="check">✔</span></td>
                        <td><span class="cross">—</span></td>
                        <td><span class="check">✔</span></td>
                    </tr>
                    <tr>
                        <td>Ad attribution (server-side tracking) <span class="badge badge-fix">T2-T4</span></td>
                        <td><span class="cross">—</span></td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                    </tr>
                    <tr>
                        <td>AEO / GEO metrics dashboard</td>
                        <td><span class="cross">—</span></td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                    </tr>
                    <tr>
                        <td>Site hosting + domain management</td>
                        <td><span class="cross">—</span></td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                    </tr>
                    <tr>
                        <td><strong>Multi-user collaboration &amp; team seats</strong> (Single-Project) <span class="badge badge-fix">T2-T4</span></td>
                        <td><span class="cross">—</span></td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                    </tr>

                    <!-- LEAD GEN -->
                    <tr class="group-header"><td colspan="5">Lead Gen band (T3 and above)</td></tr>
                    <tr>
                        <td>IP de-anonymization (company-level)</td>
                        <td><span class="cross">—</span></td>
                        <td><span class="cross">—</span></td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                    </tr>
                    <tr>
                        <td>In-flight lead enrichment (Clay + Clearbit)</td>
                        <td><span class="cross">—</span></td>
                        <td><span class="cross">—</span></td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                    </tr>
                    <tr>
                        <td>Calendar routing (Cal.com / Chili Piper)</td>
                        <td><span class="cross">—</span></td>
                        <td><span class="cross">—</span></td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                    </tr>
                    <tr>
                        <td>Email integration (Loops.so + sequencing) <span class="badge badge-fix">T3-T4</span></td>
                        <td><span class="cross">—</span></td>
                        <td><span class="cross">—</span></td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                    </tr>
                    <tr>
                        <td>Attio CRM integration</td>
                        <td><span class="cross">—</span></td>
                        <td><span class="cross">—</span></td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                    </tr>
                    <tr>
                        <td>Outbound sequence generation</td>
                        <td><span class="cross">—</span></td>
                        <td><span class="cross">—</span></td>
                        <td><span class="check">✔</span></td>
                        <td><span class="check">✔</span></td>
                    </tr>

                    <!-- AGENCY -->
                    <tr class="group-header"><td colspan="5">Agency band (T4 only)</td></tr>
                    <tr>
                        <td><strong>Multi-project workspaces</strong> (Isolated Environments) <span class="badge badge-fix">T4 only</span></td>
                        <td><span class="cross">—</span></td>
                        <td><span class="cross">—</span></td>
                        <td><span class="cross">—</span></td>
                        <td><span class="check">✔</span></td>
                    </tr>
                    <tr>
                        <td>Campaign folder isolation per client</td>
                        <td><span class="cross">—</span></td>
                        <td><span class="cross">—</span></td>
                        <td><span class="cross">—</span></td>
                        <td><span class="check">✔</span></td>
                    </tr>
                    <tr>
                        <td>Full Kareet token allocation</td>
                        <td><span class="cross">—</span></td>
                        <td><span class="cross">—</span></td>
                        <td><span class="cross">—</span></td>
                        <td><span class="check">✔</span></td>
                    </tr>
                    <tr>
                        <td>BYOK (overflow only, above plan limit)</td>
                        <td><span class="cross">—</span></td>
                        <td><span class="cross">—</span></td>
                        <td><span class="cross">—</span></td>
                        <td><span class="check">✔</span></td>
                    </tr>
                    <tr>
                        <td>Token gauge dashboard</td>
                        <td><span class="cross">—</span></td>
                        <td><span class="cross">—</span></td>
                        <td><span class="cross">—</span></td>
                        <td><span class="check">✔</span></td>
                    </tr>
                    <tr>
                        <td>Telemetry auto-pivot across clients</td>
                        <td><span class="cross">—</span></td>
                        <td><span class="cross">—</span></td>
                        <td><span class="cross">—</span></td>
                        <td><span class="check">✔</span></td>
                    </tr>
                    <tr>
                        <td>White-label ready output</td>
                        <td><span class="cross">—</span></td>
                        <td><span class="cross">—</span></td>
                        <td><span class="cross">—</span></td>
                        <td><span class="check">✔</span></td>
                    </tr>

                </tbody>
            </table>
        </div>

        <p class="eyebrow">Corrections made in this pass</p>
        <div class="changelog">
            <div class="change-item">
                <span class="change-tag tag-fix">fixed</span>
                <div>
                    <div class="change-text">Ad attribution moved from T2-only to T2, T3, and T4.</div>
                    <div class="change-sub">A Lead Gen consultant or Agency running paid campaigns needs attribution just as much as an Ecom store. Server-side attribution is a horizontal capability once you're paying for hosting.</div>
                </div>
            </div>
            <div class="change-item">
                <span class="change-tag tag-fix">fixed</span>
                <div>
                    <div class="change-text">Multi-user collaboration &amp; team seats (Single-Project) moved down to T2 and T3.</div>
                    <div class="change-sub">Single-brand operators (Ecom or Lead Gen) need to invite copywriters, designers, or agency partners to collaborate inside their brand workspace. For transparency and operational velocity, team login/seats are enabled for T2, T3, and T4.</div>
                </div>
            </div>
            <div class="change-item">
                <span class="change-tag tag-fix">fixed</span>
                <div>
                    <div class="change-text">Multi-project workspaces (Isolated Environments) established as the primary differentiator for T4.</div>
                    <div class="change-sub">A solo dropshipper managing three Shopify stores or an agency running multiple separate B2B client campaigns requires absolute data and domain isolation. T4 acts as the multi-tenant upgrade trigger, allowing unlimited isolated client project workspaces (each with its own team seat collaboration).</div>
                </div>
            </div>
            <div class="change-item">
                <span class="change-tag tag-fix">fixed</span>
                <div>
                    <div class="change-text">Email integration (Loops.so + sequencing) confirmed as T3 and T4.</div>
                    <div class="change-sub">It lives in the enrichment pipeline — after IP reveal and lead scoring, the outbound email sequence is the action trigger. Loops.so is not an Ecom feature, it's a lead nurture feature. T3 is exactly right.</div>
                </div>
            </div>
            <div class="change-item">
                <span class="change-tag tag-new">confirmed</span>
                <div>
                    <div class="change-text">Feature grouping restructured into four clear bands: Core (all tiers), Ecom (T2+), Lead Gen (T3+), Agency (T4 only).</div>
                    <div class="change-sub">This makes the upgrade value obvious — each tier band adds a complete capability layer, not just individual features.</div>
                </div>
            </div>
        </div>
    </div>

    <!-- 3. SECTION: THE STRUCTURAL CLARIFICATION -->
    <div class="section-break">
        <h2>2. Dynamic Workspace Structures: Multi-User Collaboration vs. Multi-Project Isolation</h2>
        <p>We enforce a clear separation between seat segmentation (multi-user collaboration) and project segmentation (multi-project isolation). In this model, multi-user seats are introduced early at Tier 2 to support team and agency collaboration on a single brand, while multi-project environment isolation serves as the primary upgrade differentiator reserved for Tier 4 (Agency):</p>
        
        <h3>A. Multi-User Collaboration (T2 and T3 — Single-Project Workspace)</h3>
        <ul>
            <li><strong>The Profile</strong>: Single-brand Ecom businesses (T2) or Lead Gen companies (T3) who operate a single store or B2B pipeline but need their team to collaborate. Flat-project billing with multi-seat licenses.</li>
            <li><strong>The Mechanism</strong>: A single project workspace (e.g. one Shopify store or one B2B company pipeline) shared by multiple user accounts.
                <ul>
                    <li>An Ecom brand can invite their internal copywriter, strategist, and external agency partners to write copy, review VoC research, and manage site pages together, maintaining absolute transparency and collaboration.</li>
                    <li>A Lead Gen startup can add multiple team members to manage their Cal.com calendar routing and Attio CRM contacts within their single company workspace.</li>
                </ul>
            </li>
        </ul>

        <h3>B. Multi-Project &amp; Multi-User Isolation (T4 Only — Multi-Tenant Agency Model)</h3>
        <ul>
            <li><strong>The Profile</strong>: Growth agencies managing portfolios of different clients, dropshippers running multiple product stores, or B2B marketing consultants running campaigns for multiple accounts.</li>
            <li><strong>The Mechanism</strong>: <strong>Unlimited isolated projects (workspaces) combined with team collaboration seats.</strong>
                <ul>
                    <li><strong>Multi-Project Differentiator</strong>: Each client brand or Shopify store is housed in a separate, isolated project workspace. This guarantees 100% tenant-level data isolation, ensuring that Shopify Store A's VoC data, Klaviyo flows, and ad tracking pixels never bleed into Shopify Store B.</li>
                    <li><strong>Collaborative Seats</strong>: The agency can add multiple user accounts to the parent workspace and assign them to specific client projects. Role-based access control (Admin, Editor, Viewer, and custom roles) defines who can publish or edit creative assets. We support customized, deep role granularity beyond standard Admin and Editor definitions from day one.</li>
                </ul>
            </li>
        </ul>
    </div>

    <!-- 4. SECTION: DATA INGESTION & CACHING -->
    <div class="section-break">
        <h2>3. Data Ingestion &amp; Caching Methodologies</h2>
        <p>Direct web scraping of modern channels is fragile and heavily blocked. To guarantee high uptime and performance, Kareet utilizes an asynchronous, cached data pipeline for its Voice of Customer (VoC) mining.</p>
        
        <h3>A. Reddit Scraping Methodology</h3>
        <p>To avoid Cloudflare blocks, 403 errors, and 429 rate limits, we use a scheduled, cached architecture rather than real-time user-session scraping:</p>
        <ul>
            <li><strong>Bi-Monthly Background Crawler</strong>: Every 14 days, a background script queries target subreddits using rotating residential proxies. Traffic is distributed evenly to avoid triggering IP blocks.</li>
            <li><strong>Niche Subreddit Mapping</strong>: Data is scraped from high-signal communities corresponding to our design system niches (e.g. B2B SaaS, Luxury D2C, High-Ticket Agency).</li>
            <li><strong>The Hybrid Search Model</strong>: During active user campaigns, the agent combines this deep, pre-mined local database with a lightweight, real-time Google Search API query to extract brand-specific customer reviews safely.</li>
        </ul>

        <h3>B. Vector Embedding &amp; Upstash Storage</h3>
        <p>To ensure retrieval is fast enough for dynamic page compilation, the pre-mined VoC data is vector-indexed using <strong>Upstash Vector</strong>:</p>
        <ul>
            <li><strong>Infrastructure Synergy</strong>: Since the Kareet backend already utilizes Upstash Redis, using Upstash Vector keeps our edge serverless stack completely unified.</li>
            <li><strong>Eugene Schwartz Segmentation</strong>: Scraping text is embedded and tagged with metadata representing the prospect's level of awareness (e.g. <code>awareness: problem-aware</code>).</li>
            <li><strong>Low Latency Retrieval</strong>: When a user initiates a copywriting task, the agent embeds the product bio and queries Upstash Vector. The database returns the top 10 most relevant customer objections in under 50ms.</li>
        </ul>

        <h3>C. X (Twitter) Ingestion Engine</h3>
        <p>To capture trending customer discussions and real-time social proof, the agent accesses public X data streams to extract high-sentiment quotes and draft realistic testimonials and objection counters.</p>
    </div>

    <!-- 5. SECTION: ENRICHMENT & DE-ANONYMIZATION -->
    <div class="section-break">
        <h2>4. In-Flight Enrichment &amp; Visitor De-anonymization</h2>
        <p>The Lead Gen and Agency tiers prioritize conversion and outbound opportunity generation. We use two advanced server-side data pipelines to enrich information before and after a user interacts with a form.</p>
        
        <div class="alert-box info">
            <strong>GDPR &amp; PDPL Legal Compliance Boundary:</strong><br>
            Under the EU General Data Protection Regulation (GDPR) and the UAE Personal Data Protection Law (PDPL), identifying the *company* associated with an IP address is fully compliant. We do not attempt to de-anonymize the *individual* visitor without their consent. B2B company-level reveal remains safe and legal.
        </div>

        <h3>A. IP De-anonymization &amp; Visitor Reveal (Capturing the 98% who bounce)</h3>
        <p>Since 98% of landing page visitors leave without submitting a form, we capture company intent data at the server edge:</p>
        <ol>
            <li><strong>Reverse IP Lookup</strong>: When an anonymous visitor requests a hosted page, our edge server looks up their IP address against corporate networks.</li>
            <li><strong>Company Profile Mapping</strong>: The lookup reveals the company name, industry, and scale (e.g., a visitor from <code>Stripe.com</code>).</li>
            <li><strong>Outbound Trigger Loop</strong>: The agent detects the bounced company, references their industry, and automatically generates a personalized LinkedIn or cold email outbound sequence for the client's sales team.</li>
        </ol>

        <h3>B. In-Flight Data Enrichment &amp; Lead Routing (Speed-to-Lead)</h3>
        <p>When a visitor fills out a form, we capture their email address and enrich their profile dynamically before redirecting them:</p>
        <ul>
            <li><strong>Real-Time API Lookup</strong>: As the visitor types their email (e.g., <code>john@stripe.com</code>), the background agent calls Clearbit or Clay API.</li>
            <li><strong>Data Appending</strong>: The lookup instantly retrieves company size, annual revenue, funding stage, and the visitor's likely job title.</li>
            <li><strong>Dynamic Calendar Routing</strong>:
                <ul>
                    <li>If the profile matches an <em>enterprise whale</em> (>500 employees), the landing page dynamically opens a <strong>Cal.com</strong> scheduling widget for an Enterprise AE.</li>
                    <li>If the profile is a <em>small business</em>, they are redirected to a standard product demo page.</li>
                </ul>
            </li>
        </ul>
    </div>

    <!-- 6. SECTION: HOSTING & ROUTING -->
    <div class="section-break">
        <h2>5. Hosting, Migrations, and Domain Routing</h2>
        <p>Kareet acts as a high-speed, secure hosting platform. We optimize delivery at the network edge to ensure maximum page speed, pristine semantic HTML code, and seamless domain routing.</p>

        <h3>A. Full Site Hosting &amp; Migrations</h3>
        <ul>
            <li><strong>Edge Delivery</strong>: All pages generated via Kareet's Craft.js and Tiptap architectures are hosted and rendered at the serverless edge (Next.js App Router deployed on Vercel/Cloudflare). Pages load in **under 400ms** globally.</li>
            <li><strong>Automated Migrations</strong>: The agent incorporates an import tool that takes a client's old WordPress, Webflow, or static HTML website, parses the DOM, cleans out obsolete code, and maps the components to our design system's clean React templates.</li>
        </ul>

        <h3>B. Domain Routing &amp; Proxying (Zero-Migration Setup)</h3>
        <p>Clients do not need to migrate their entire website to use Kareet. They can route specific conversion assets using two methods:</p>
        
        <div class="table-container">
            <table class="data-table">
                <thead>
                    <tr>
                        <th style="width: 25%;">Routing Method</th>
                        <th style="width: 25%;">DNS/Proxy Configuration</th>
                        <th style="width: 50%;">Use Case &amp; Benefits</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><strong>CNAME Subdomain</strong></td>
                        <td><code>CNAME resources.company.com &rarr; domains.kareet.com</code></td>
                        <td>Perfect for hosting landing pages, resource centers, or blogs separate from the core marketing domain. No main site downtime risk.</td>
                    </tr>
                    <tr>
                        <td><strong>Reverse Proxy Rewrite</strong></td>
                        <td>Cloudflare Worker / Next.js Rewrite rule mapping <code>/articles/*</code> to Kareet backend.</td>
                        <td>Perfect for keeping pages under the primary domain subdirectory. Allows the brand to capture 100% of the SEO/AOE authority under their main domain.</td>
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
    print(f"HTML temp file generated at: {html_path}")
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
    
    # Remove temp HTML file
    if os.path.exists(html_path):
        os.remove(html_path)
    print("PDF generation complete!")

asyncio.run(render_pdf())
