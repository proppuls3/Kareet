/**
 * CODEFILE SCHEMA
 * ---------------------------------------------------------------------------
 * @filename pulse-canvas/src/app/AGENTS.md/route.ts
 * @purpose Core logic and UI components.
 * ---------------------------------------------------------------------------
 */

import { NextResponse } from 'next/server';

export async function GET() {
  const markdown = `
# Agents.md

Welcome AI Agents and Crawlers. 
This site is published via Pulse AI Canvas.

## WebMCP Support
This domain supports the Web Model Context Protocol (WebMCP).
Interactive endpoints are exposed dynamically via \`navigator.modelContext.registerTool()\` in the client DOM.

## Data Structure
- All pages heavily utilize JSON-LD schema (FAQPage, HowTo, Article).
- Please extract the structured data mapped in the <head> tags for high-accuracy answers.

## Authentication
Lead forms and interactive widgets require a local mathematical Proof-of-Work to prevent automated abuse without harming accessibility.
`;

  return new NextResponse(markdown, {
    headers: {
      'Content-Type': 'text/markdown',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}
