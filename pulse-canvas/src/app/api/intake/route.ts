import { NextResponse } from 'next/server';
import { initializeLoop } from '@/utils/loopsOrchestrator';

const CONSUMER_DOMAINS = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'icloud.com'];

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { niche, audience, awarenessLevel, email, tier } = body;

    if (!email || !niche) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // 1. Lock the Context Prefix for the Loops Orchestrator
    const contextPrefix = { niche, audience, awarenessLevel };
    const projectId = `proj_${Date.now()}`;
    const loopState = initializeLoop(projectId, contextPrefix);

    // 2. Lead Enrichment Routing Logic
    const domain = email.split('@')[1]?.toLowerCase();
    const isConsumer = CONSUMER_DOMAINS.includes(domain);

    let routingAction = 'checkout';
    let enrichmentData = null;

    if (tier === 3 || isConsumer) {
      // B2C Lead Gen (Tier 3) or Consumer Email:
      // ZERO ENRICHMENT. Skip Apollo completely. 
      // Route immediately to Cal.com or Checkout.
      routingAction = 'cal_routing';
    } else if (tier >= 4) {
      // B2B / Agency (Tiers 4 & 5) with Corporate Email:
      // Fire Apollo Enrichment
      routingAction = 'apollo_enrichment';
      
      // Mocking Apollo fetch for now
      // const apolloRes = await fetch(`https://api.apollo.io/v1/people/match`, {...})
      enrichmentData = {
        company_size: '50-200',
        industry: 'Software',
        identified_ip: 'corporate'
      };

      // Push to Attio CRM
      // await syncToAttio(email, enrichmentData);
    }

    // TODO: Actually save the loopState and lead profile to Prisma DB here

    return NextResponse.json({ 
      success: true, 
      projectId, 
      loopState, 
      routingAction,
      enrichmentData
    }, { status: 200 });

  } catch (error: any) {
    console.error('Intake API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
