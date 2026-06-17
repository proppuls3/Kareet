/**
 * CODEFILE SCHEMA
 * ---------------------------------------------------------------------------
 * @filename src/app/api/telemetry/route.ts
 * @purpose Telemetry API Endpoint for the Backward Loop.
 * @dependencies next/server
 * @state Stateless API Route
 * @security 100% Cookieless. No IP logging.
 * ---------------------------------------------------------------------------
 */
import { NextResponse } from 'next/server';

/**
 * Phase 4.2: Cookieless Telemetry Endpoint
 * Receives anonymous interactions from the Generative UI components
 * and forwards them to the Python MCP Webhook Router.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, component, scrollDepth } = body;

    // We do NOT log IPs. This is 100% cookieless and anonymous.
    console.log(`[Telemetry Received] Action: ${action} | Component: ${component} | Scroll: ${scrollDepth}%`);

    // Map the incoming action to views and clicks counts for the conversion-physics engine
    const views = action === 'view' ? 1 : 1; // Any interaction counts as a view context
    const clicks = action === 'click' ? 1 : 0; // Click signals active conversion

    const mcpServerUrl = process.env.MCP_SERVER_URL || 'http://localhost:10000';
    
    try {
      const response = await fetch(`${mcpServerUrl}/webhook/telemetry`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          component_id: component || 'unknown',
          views,
          clicks,
        }),
      });

      if (!response.ok) {
        console.error(`[Telemetry Forward Error] Starlette Server status: ${response.status}`);
      } else {
        const result = await response.json();
        console.log(`[Telemetry Forwarded Successfully] Result:`, result);
      }
    } catch (fetchErr) {
      console.warn(`[Telemetry Forward Warning] Could not connect to Python MCP server: ${(fetchErr as Error).message}`);
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Invalid telemetry payload' }, { status: 400 });
  }
}
