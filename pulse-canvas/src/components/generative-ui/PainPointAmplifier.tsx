/**
 * CODEFILE SCHEMA
 * ---------------------------------------------------------------------------
 * @filename src/components/generative-ui/PainPointAmplifier.tsx
 * @purpose Renders the high-contrast Kennedy Agitation block.
 * @dependencies react, lucide-react
 * @state Stateless React Component
 * @security Safe for public Edge rendering. No PII.
 * ---------------------------------------------------------------------------
 */
import React from 'react';
import { AlertOctagon } from 'lucide-react';

interface PainPointAmplifierProps {
  painPoint: string;
  agitationText: string;
  consequence: string;
}

/**
 * Pain-Point Amplifier (The "Kennedy Agitation")
 * High contrast, urgent text block designed to highlight customer friction.
 */
export function PainPointAmplifier({ painPoint, agitationText, consequence }: PainPointAmplifierProps) {
  return (
    <section className="my-12 max-w-3xl mx-auto">
      <div className="relative overflow-hidden rounded-2xl bg-red-50 border border-red-100 p-8 md:p-10">
        <div className="absolute top-0 left-0 w-2 h-full bg-red-600" />
        
        <div className="flex items-start gap-4">
          <div className="bg-red-100 p-3 rounded-full shrink-0">
            <AlertOctagon className="w-8 h-8 text-red-600" />
          </div>
          
          <div className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 tracking-tight">
              {painPoint}
            </h2>
            <p className="text-lg text-neutral-700 leading-relaxed">
              {agitationText}
            </p>
            <div className="mt-6 pt-6 border-t border-red-200">
              <p className="font-semibold text-red-800 uppercase tracking-widest text-sm mb-1">
                The Harsh Reality
              </p>
              <p className="text-red-900 italic font-medium text-lg">
                &quot;{consequence}&quot;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
