/**
 * CODEFILE SCHEMA
 * ---------------------------------------------------------------------------
 * @filename pulse-canvas/src/app/.well-known/agents.json/route.ts
 * @purpose Core logic and UI components.
 * ---------------------------------------------------------------------------
 */

import { NextResponse } from 'next/server';

export async function GET() {
  const agentsJson = {
    "$schema": "https://json.schemastore.org/agents.json",
    "version": "1.0",
    "name": "Pulse AI Canvas Publisher",
    "description": "A structurally optimized publishing platform designed for AEO and agentic interaction.",
    "contact": "support@pulseai.app",
    "capabilities": {
      "supports_webmcp": true,
      "schema_type": "FAQPage, Article"
    },
    "rules": [
      {
        "agent": "*",
        "allow": ["/"]
      }
    ]
  };

  return NextResponse.json(agentsJson, {
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}
