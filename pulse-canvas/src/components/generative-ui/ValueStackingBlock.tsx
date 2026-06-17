/**
 * CODEFILE SCHEMA
 * ---------------------------------------------------------------------------
 * @filename src/components/generative-ui/ValueStackingBlock.tsx
 * @purpose Renders the interactive Hormozi Offer grid to calculate perceived value.
 * @dependencies react, lucide-react
 * @state Stateless React Component (Calculates props dynamically)
 * @security Safe for public Edge rendering. No PII.
 * ---------------------------------------------------------------------------
 */
import React from 'react';
import { Check, Plus, Equal } from 'lucide-react';

interface StackItem {
  id: string;
  name: string;
  value: number;
}

interface ValueStackingBlockProps {
  coreOffer: StackItem;
  bonuses: StackItem[];
  actualPrice: number;
}

/**
 * Value Stacking Block (The "Hormozi Offer")
 * Interactive grid that visually itemizes bonuses and calculates total 
 * perceived value vs. actual price.
 */
export function ValueStackingBlock({ coreOffer, bonuses, actualPrice }: ValueStackingBlockProps) {
  const totalValue = coreOffer.value + bonuses.reduce((acc, curr) => acc + curr.value, 0);

  return (
    <section className="my-16 max-w-4xl mx-auto px-4">
      <div className="bg-neutral-900 rounded-3xl p-8 md:p-12 text-white shadow-2xl relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-green-500/20 blur-[100px] rounded-full pointer-events-none" />

        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center tracking-tight">
          Here is exactly what you are getting:
        </h2>

        <div className="space-y-4 relative z-10">
          {/* Core Offer */}
          <div className="flex justify-between items-center p-4 bg-neutral-800/50 rounded-xl border border-neutral-700/50">
            <div className="flex items-center gap-3">
              <Check className="text-green-400 w-6 h-6" />
              <span className="text-xl font-medium">{coreOffer.name}</span>
            </div>
            <span className="text-neutral-400 font-mono text-lg line-through">
              ${coreOffer.value.toLocaleString()} Value
            </span>
          </div>

          {/* Bonuses */}
          {bonuses.map((bonus) => (
            <React.Fragment key={bonus.id}>
              <div className="flex justify-center -my-2 relative z-20">
                <div className="bg-neutral-800 p-1 rounded-full border border-neutral-700">
                  <Plus className="w-5 h-5 text-neutral-400" />
                </div>
              </div>
              <div className="flex justify-between items-center p-4 bg-neutral-800/30 rounded-xl border border-neutral-700/30">
                <div className="flex items-center gap-3">
                  <div className="bg-green-500/20 text-green-400 text-xs font-bold uppercase px-2 py-1 rounded">Bonus</div>
                  <span className="text-lg text-neutral-200">{bonus.name}</span>
                </div>
                <span className="text-neutral-400 font-mono line-through">
                  ${bonus.value.toLocaleString()} Value
                </span>
              </div>
            </React.Fragment>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-neutral-800 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <p className="text-neutral-400 uppercase tracking-widest text-sm font-semibold mb-2">Total Perceived Value</p>
              <p className="text-3xl font-mono text-neutral-300 line-through">${totalValue.toLocaleString()}</p>
            </div>
            
            <div className="hidden md:flex">
              <Equal className="w-8 h-8 text-neutral-600" />
            </div>

            <div className="text-center md:text-right bg-green-500/10 p-6 rounded-2xl border border-green-500/20 w-full md:w-auto">
              <p className="text-green-400 uppercase tracking-widest text-sm font-semibold mb-2">Your Price Today</p>
              <p className="text-5xl font-bold text-white tracking-tight">${actualPrice.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
