import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, formId = "risk-reversal-form" } = body;

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    // Attio/Loops.so Bridge Simulation
    const attioWebhook = process.env.ATTIO_WEBHOOK_URL;
    if (attioWebhook) {
      try {
        await fetch(attioWebhook, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, source: formId })
        });
      } catch (err) {
        console.error("Attio Bridge Failed:", err);
      }
    }

    return NextResponse.json({ success: true, message: "Lead captured successfully" });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
