"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, BarChart, Crosshair } from 'lucide-react';

const PERSONAS = [
  {
    id: 'freelancer',
    label: 'Freelancer',
    icon: Sparkles,
    color: 'text-purple-600',
    bgColor: 'bg-purple-100',
    title: 'Need proof to close your next client?',
    description: 'Generate a Mathematical Gap Report. Show them exactly where their current landing page is bleeding money, and prove you have the data to fix it.',
    placeholder: 'Paste your prospect\'s URL...',
    buttonText: 'Generate Gap Report',
  },
  {
    id: 'pro',
    label: 'Pro',
    icon: BarChart,
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
    title: 'Instant Market Research & VoC.',
    description: 'Extract raw Voice of Customer data and uncover deep product gaps without spending 40 hours reading Reddit threads.',
    placeholder: 'Paste competitor URL or product name...',
    buttonText: 'Extract VoC Data',
  },
  {
    id: 'agency',
    label: 'Agency',
    icon: Crosshair,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-100',
    title: 'Evaluate copy against the Kareet standard.',
    description: 'Run an autonomous competitive copy audit. See how your client\'s funnel stacks up against the top 1% of direct response marketing.',
    placeholder: 'Paste landing page URL...',
    buttonText: 'Run Kareet Audit',
  }
];

export default function PersonaEvaluationWidget() {
  const [activeTab, setActiveTab] = useState(0);

  const activePersona = PERSONAS[activeTab];

  return (
    <div className="w-full max-w-4xl mx-auto mt-12">
      {/* Segmented Control */}
      <div className="flex justify-center mb-8">
        <div className="bg-white/50 backdrop-blur-md p-1.5 rounded-full border border-neutral-200/60 shadow-sm flex items-center gap-1">
          {PERSONAS.map((persona, index) => {
            const isActive = index === activeTab;
            const Icon = persona.icon;
            return (
              <button
                key={persona.id}
                onClick={() => setActiveTab(index)}
                className={`relative flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-colors duration-200 ${
                  isActive ? 'text-neutral-900' : 'text-neutral-500 hover:text-neutral-700'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-pill"
                    className="absolute inset-0 bg-white rounded-full shadow-sm border border-neutral-200/50"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <Icon className={`w-4 h-4 ${isActive ? persona.color : 'text-neutral-400'}`} />
                  {persona.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamic Content Box */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activePersona.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="bg-white rounded-3xl p-8 md:p-12 shadow-xl shadow-neutral-200/50 border border-neutral-200/60 relative overflow-hidden"
        >
          {/* Subtle Background Accent */}
          <div className={`absolute -top-24 -right-24 w-64 h-64 rounded-full blur-[80px] opacity-20 pointer-events-none ${activePersona.bgColor}`} />

          <div className="relative z-10 text-center max-w-2xl mx-auto mb-10">
            <h3 className="text-3xl font-extrabold text-neutral-900 mb-4">{activePersona.title}</h3>
            <p className="text-lg text-neutral-600 leading-relaxed">
              {activePersona.description}
            </p>
          </div>

          <div className="relative z-10 flex flex-col md:flex-row items-center gap-3">
            <div className="flex-1 w-full flex items-center px-5 bg-neutral-50 rounded-2xl border border-neutral-200 h-16 focus-within:border-neutral-400 focus-within:ring-4 focus-within:ring-neutral-100 transition-all">
              <span className="text-neutral-400 mr-3 font-mono text-sm">https://</span>
              <input 
                type="text" 
                placeholder={activePersona.placeholder}
                className="bg-transparent border-none outline-none w-full text-neutral-900 placeholder-neutral-400 font-medium"
              />
            </div>
            <button className="h-16 px-8 rounded-2xl bg-neutral-900 text-white font-bold hover:bg-neutral-800 hover:scale-[0.98] transition-all w-full md:w-auto shrink-0 flex items-center justify-center gap-2 shadow-lg shadow-neutral-900/20">
              {activePersona.buttonText}
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
