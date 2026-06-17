/**
 * CODEFILE SCHEMA
 * ---------------------------------------------------------------------------
 * @filename pulse-canvas/src/app/api/webmcp/execute/route.ts
 * @purpose Core logic and UI components.
 * ---------------------------------------------------------------------------
 */

import { NextResponse } from 'next/server';
import { verifyPoW } from '@/utils/pow';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    // 1. EXTRACT PAYLOAD
    const { 
      tool_name, 
      tool_args, 
      pow_prefix, 
      pow_nonce
    } = body;

    // 2. VERIFY PROOF OF WORK (Anti-Spam)
    // The target difficulty must match the one sent to the client (e.g., 3)
    const TARGET_DIFFICULTY = 3; 
    const isValidPoW = verifyPoW(pow_prefix, pow_nonce, TARGET_DIFFICULTY);
    
    if (!isValidPoW) {
      return NextResponse.json(
        { error: 'Invalid Proof-of-Work. Action rejected.' },
        { status: 403 }
      );
    }

    // 3. ACTION ROUTER
    if (tool_name === 'submit_lead_form') {
      const { article_id, author_id, email } = tool_args;
      
      if (!article_id || !author_id || !email) {
        return NextResponse.json(
          { error: 'Missing required lead fields.' },
          { status: 400 }
        );
      }

      // 4. DATABASE INSERTION (Simulated Supabase)
      /*
      const { data, error } = await supabase.from('leads').insert({
        article_id,
        author_id,
        ai_agent_name: ai_agent_name || 'Canvas MCP',
        lead_data: { email, name, question }
      });
      */

      return NextResponse.json({ 
        success: true, 
        message: 'Lead successfully submitted and recorded.' 
      });
      
    } else {
      return NextResponse.json(
        { error: `Tool ${tool_name} not recognized or not supported.` },
        { status: 400 }
      );
    }

  } catch (error) {
    console.error('WebMCP Error:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
