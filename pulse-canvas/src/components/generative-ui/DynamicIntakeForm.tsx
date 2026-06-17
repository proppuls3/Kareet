"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface IntakeData {
  niche: string;
  audience: string;
  awarenessLevel: string;
  email: string;
}

export function DynamicIntakeForm({ tier }: { tier: number }) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<IntakeData>({
    niche: '',
    audience: '',
    awarenessLevel: '',
    email: ''
  });

  const handleChange = (field: keyof IntakeData, value: string) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => setStep(s => s + 1);

  const handleSubmit = async () => {
    setLoading(true);
    // Send to /api/intake/route.ts to lock Context Prefix
    try {
      const response = await fetch('/api/intake', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, tier })
      });
      
      if (response.ok) {
        // Form submitted successfully, proceed to canvas or Cal.com
        window.location.href = `/onboarding/success?tier=${tier}`;
      }
    } catch (error) {
      console.error("Intake submission failed:", error);
    }
    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto p-8 bg-zinc-900 rounded-xl border border-zinc-800 text-zinc-100 shadow-2xl">
      <div className="mb-8">
        <div className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-2">
          Step {step} of 4
        </div>
        <div className="h-1 w-full bg-zinc-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-indigo-500 transition-all duration-500 ease-out"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <h2 className="text-2xl font-semibold">What is your niche or industry?</h2>
            <p className="text-zinc-400">Be specific. e.g., "B2B SaaS for HR Professionals" rather than just "Software".</p>
            <input 
              autoFocus
              type="text" 
              value={data.niche}
              onChange={(e) => handleChange('niche', e.target.value)}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-4 text-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              placeholder="e.g. High-ticket coaching for dentists"
              onKeyDown={(e) => e.key === 'Enter' && data.niche && nextStep()}
            />
            <button 
              onClick={nextStep}
              disabled={!data.niche}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-medium transition-colors"
            >
              Continue &rarr;
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <h2 className="text-2xl font-semibold">Who is your target audience?</h2>
            <p className="text-zinc-400">Describe their pain points and demographics.</p>
            <textarea 
              autoFocus
              rows={4}
              value={data.audience}
              onChange={(e) => handleChange('audience', e.target.value)}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-4 text-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none"
              placeholder="e.g. Clinic owners struggling with no-shows and low patient retention."
            />
            <div className="flex gap-4">
              <button onClick={() => setStep(1)} className="px-6 py-3 bg-zinc-800 hover:bg-zinc-700 rounded-lg font-medium transition-colors">Back</button>
              <button 
                onClick={nextStep}
                disabled={!data.audience}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-medium transition-colors"
              >
                Continue &rarr;
              </button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <h2 className="text-2xl font-semibold">What is their Awareness Level?</h2>
            <div className="grid grid-cols-1 gap-3">
              {['Unaware', 'Problem Aware', 'Solution Aware', 'Product Aware', 'Most Aware'].map(level => (
                <button
                  key={level}
                  onClick={() => { handleChange('awarenessLevel', level); nextStep(); }}
                  className={`p-4 rounded-lg border text-left transition-all ${
                    data.awarenessLevel === level 
                      ? 'bg-indigo-600/20 border-indigo-500 text-indigo-100' 
                      : 'bg-zinc-800 border-zinc-700 hover:border-zinc-500'
                  }`}
                >
                  <span className="font-medium">{level}</span>
                </button>
              ))}
            </div>
            <button onClick={() => setStep(2)} className="px-6 py-3 bg-zinc-800 hover:bg-zinc-700 rounded-lg font-medium transition-colors">Back</button>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div
            key="step4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <h2 className="text-2xl font-semibold">Where should we send the generated assets?</h2>
            <p className="text-zinc-400">
              {tier >= 4 
                ? "We'll automatically enrich this email to detect your company size and route you to the correct team." 
                : "Enter your best email address."}
            </p>
            <input 
              autoFocus
              type="email" 
              value={data.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-4 text-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              placeholder="you@company.com"
              onKeyDown={(e) => e.key === 'Enter' && data.email && handleSubmit()}
            />
            <div className="flex gap-4">
              <button onClick={() => setStep(3)} className="px-6 py-3 bg-zinc-800 hover:bg-zinc-700 rounded-lg font-medium transition-colors">Back</button>
              <button 
                onClick={handleSubmit}
                disabled={!data.email || loading}
                className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-medium transition-colors flex items-center justify-center flex-1"
              >
                {loading ? 'Processing...' : 'Complete & Generate'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
