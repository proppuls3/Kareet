/**
 * CODEFILE SCHEMA
 * ---------------------------------------------------------------------------
 * @filename pulse-canvas/src/app/api/chat/route.ts
 * @purpose Core logic and UI components.
 * ---------------------------------------------------------------------------
 */

import { anthropic, createAnthropic } from '@ai-sdk/anthropic';
import { xai } from '@ai-sdk/xai';
import { streamText, generateText } from 'ai';
import { z } from 'zod';
import { createClient } from '@/utils/supabase/server';

// Allow responses up to 5 minutes
export const maxDuration = 300;

export async function POST(req: Request) {
  const { messages } = await req.json();

  // 1. Fetch User Settings & Balance Verification
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
  }

  // Fetch settings to check for BYOK
  const { data: settingsData } = await supabase
    .from('kareet_settings')
    .select('anthropic_api_key')
    .eq('user_id', user.id)
    .single();

  const hasPersonalKey = !!(settingsData && settingsData.anthropic_api_key);

  if (!hasPersonalKey) {
    const { data: creditsData, error: creditsError } = await supabase
      .from('kareet_credits')
      .select('balance')
      .eq('user_id', user.id)
      .single();

    if (creditsError || !creditsData || creditsData.balance <= 0) {
      return new Response(JSON.stringify({ 
        error: "Insufficient Kareet Crystals. Please upgrade your allowance or connect your own Anthropic API Key." 
      }), { status: 402 });
    }
  }

  // Initialize provider dynamically
  const aiProvider = hasPersonalKey 
    ? createAnthropic({ apiKey: settingsData.anthropic_api_key })('claude-3-7-sonnet-latest')
    : anthropic('claude-3-7-sonnet-latest');

  const result = streamText({
    model: aiProvider,
    messages,
    system: "[MCP CONTEXT APPLIED]\nYou are the Brain. You generate high-converting React UI components by calling your tools. Do NOT write raw markdown code; instead, explicitly call the tools provided to render physical UI blocks on the user's dashboard.",
    tools: {
      // 1. The Scout: Grok Interception for Signal
      perform_voc_research: {
        description: 'ECHO/SIGNAL: Mines Voice of Customer data from X (Twitter) firehose.',
        parameters: z.object({
          keyword: z.string().describe("The topic or industry to research on X"),
        }),
        execute: async ({ keyword }: { keyword: string }) => {
          try {
            const { text } = await generateText({
              model: xai('grok-2-latest'),
              prompt: `Access the X firehose. Find 10 recent (last 7 days) high-friction complaints or desires about: ${keyword}. Return as a concise list.`,
            });
            return JSON.stringify({ result: text, source: "X-Firehose" });
          } catch {
            return JSON.stringify({ error: "Failed to connect to X Firehose. Try again." });
          }
        },
      },
      
      // 2. The UI Generation Tool: Instructs the frontend to render the React Component
      renderHormoziOffer: {
        description: 'Renders a high-converting 3-column pricing grid. MUST call this whenever the user asks for a pricing page.',
        parameters: z.object({
          tier1Price: z.string(),
          tier2Price: z.string(),
          tier3Price: z.string(),
        })
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } as any,
    onFinish: async () => {
      // 3. Decrement Credits after successful generation (ONLY if NOT using BYOK)
      if (!hasPersonalKey) {
        const supabaseAdmin = await createClient();
        await supabaseAdmin.rpc('decrement_kareet_credits', {
          user_uuid: user.id,
          amount: 1
        });
      }
    }
  });

  return result.toTextStreamResponse();
}
