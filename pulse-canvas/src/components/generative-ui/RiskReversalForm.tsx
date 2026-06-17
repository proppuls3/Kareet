/**
 * CODEFILE SCHEMA
 * ---------------------------------------------------------------------------
 * @filename src/components/generative-ui/RiskReversalForm.tsx
 * @purpose Client component for Lead Capture and dynamic guarantees.
 * @dependencies react, lucide-react
 * @state Client-side state (email input, submission status)
 * @security WARNING: Collects PII (Email). Sends to Edge Telemetry API.
 * ---------------------------------------------------------------------------
 */
'use client';

import React, { useState } from 'react';
import { ShieldCheck, ArrowRight } from 'lucide-react';

interface RiskReversalFormProps {
  guaranteeHeadline: string;
  guaranteeText: string;
  ctaText: string;
}

/**
 * Risk-Reversal Form
 * Lead capture component paired with dynamic guarantee badges.
 */
export function RiskReversalForm({ guaranteeHeadline, guaranteeText, ctaText }: RiskReversalFormProps) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      try {
        await fetch('/api/forms/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, formId: 'risk-reversal-form' })
        });
        setSubmitted(true);
      } catch (err) {
        console.error("Form submission failed", err);
      }
    }
  };

  const handleBlur = () => {
    if (email.length > 0 && !submitted) {
      // Telemetry Drop-off tracking
      fetch('/api/telemetry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ event: 'field_dropoff', field: 'email', partialValueLength: email.length })
      }).catch(() => {});
    }
  };

  return (
    <section className="my-16 max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl border border-neutral-200 shadow-xl overflow-hidden">
        {/* The Form Header */}
        <div className="p-8 md:p-10 pb-6 text-center">
          <h3 className="text-2xl font-bold text-neutral-900 mb-2">Ready to scale without the risk?</h3>
          <p className="text-neutral-500 mb-8">Enter your best email below to unlock instant access.</p>
          
          {submitted ? (
            <div className="bg-green-50 text-green-800 p-4 rounded-xl font-medium flex items-center justify-center gap-2">
              <ShieldCheck className="w-5 h-5" /> Access Granted. Check your inbox.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input 
                type="email" 
                placeholder="Enter your email address..." 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={handleBlur}
                className="w-full px-5 py-4 text-lg border border-neutral-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black transition-all"
              />
              <button 
                type="submit"
                className="w-full bg-black hover:bg-neutral-800 text-white font-semibold text-lg py-4 rounded-xl flex items-center justify-center gap-2 transition-colors"
              >
                {ctaText} <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          )}
        </div>

        {/* The Risk Reversal Footer */}
        <div className="bg-neutral-50 p-6 md:px-10 border-t border-neutral-100 flex items-start gap-4">
          <div className="bg-white p-2 rounded-full shadow-sm shrink-0 border border-neutral-200">
            <ShieldCheck className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <h4 className="font-semibold text-neutral-900">{guaranteeHeadline}</h4>
            <p className="text-sm text-neutral-600 mt-1 leading-relaxed">
              {guaranteeText}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
