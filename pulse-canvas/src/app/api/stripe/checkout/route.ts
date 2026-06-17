import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

// This would typically use the stripe-node library
// import Stripe from 'stripe';
// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2023-10-16' });

export async function POST(request: Request) {
  try {
    const payload = await request.text();
    // Validate signature in production
    // const sig = request.headers.get('stripe-signature') as string;
    // const event = stripe.webhooks.constructEvent(payload, sig, process.env.STRIPE_WEBHOOK_SECRET!);
    
    // For now, we simulate parsing the event
    const event = JSON.parse(payload);

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object;
      
      // We expect the client to pass the user_id in the client_reference_id
      const userId = session.client_reference_id;
      
      if (userId) {
        // Connect to Supabase to top up credits
        const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
        const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!; // Must use service role to bypass RLS
        
        const supabase = createClient(supabaseUrl, supabaseKey);
        
        // Add 500 credits for a standard top-up (amount would depend on the Stripe Price ID)
        await supabase.rpc('increment_credits', { user_id_param: userId, amount: 500 });
        
        console.log(`[Stripe Webhook] Successfully added 500 credits to user ${userId}`);
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Stripe Webhook Error:', error);
    return NextResponse.json({ error: 'Webhook handler failed' }, { status: 400 });
  }
}
