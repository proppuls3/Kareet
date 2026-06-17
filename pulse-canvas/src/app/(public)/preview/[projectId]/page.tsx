import React from 'react';
import { CheckCircle2, MessageSquare, ArrowRight, LayoutTemplate, MessageCircle } from 'lucide-react';

export default function WhiteLabelClientPortal() {
  // In a real app, these colors and logos would be fetched from the Agency's settings
  // tied to the projectId in the URL.
  const agencyTheme = {
    primary: 'bg-emerald-600',
    primaryText: 'text-emerald-500',
    primaryBorder: 'border-emerald-500/30',
    primaryBgLight: 'bg-emerald-500/10',
    logo: 'ACME AGENCY'
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-neutral-50 font-sans selection:bg-emerald-500/30 pb-32">
      
      {/* Agency Branded Header - ZERO KAREET BRANDING */}
      <nav className={`h-20 border-b ${agencyTheme.primaryBorder} flex items-center px-10 justify-between bg-black/50 backdrop-blur-xl sticky top-0 z-50`}>
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-black font-black text-xl tracking-tighter">
            A
          </div>
          <span className="font-extrabold tracking-widest uppercase text-sm text-neutral-300">
            {agencyTheme.logo}
          </span>
        </div>
        <div className="flex items-center gap-4 text-sm font-medium">
          <span className="text-neutral-500">Client Portal:</span>
          <span className="text-white">TechFlow Landing Page</span>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 pt-20">
        
        <header className="mb-20 text-center">
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${agencyTheme.primaryBgLight} border ${agencyTheme.primaryBorder} text-sm ${agencyTheme.primaryText} mb-6 font-bold tracking-widest uppercase`}>
            Phase 1 Deliverables
          </div>
          <h1 className="text-5xl font-black mb-6 tracking-tight leading-tight">
            Conversion Architecture <br/> & Campaign Assets
          </h1>
          <p className="text-xl text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Review the market telemetry and the generative assets constructed for the upcoming TechFlow launch.
          </p>
        </header>

        {/* Section 1: The Telemetry (Gap & VoC) */}
        <section className="mb-24">
          <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
            <span className={`w-8 h-8 rounded-full ${agencyTheme.primaryBgLight} flex items-center justify-center ${agencyTheme.primaryText} text-sm font-black`}>1</span>
            Market Telemetry
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 hover:border-neutral-700 transition-colors">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-neutral-400" />
                Voice of Customer
              </h3>
              <p className="text-neutral-400 leading-relaxed mb-6">
                We mined Reddit and X for discussions around competitor CRMs. The primary friction point is <span className="text-white font-bold">"Setup takes too long"</span> and <span className="text-white font-bold">"Data migration is a nightmare."</span>
              </p>
              <div className="p-4 bg-black rounded-xl border border-neutral-800 text-sm font-mono text-neutral-500">
                Data Confidence: 94% <br/>
                Sources Analyzed: 1,240 posts
              </div>
            </div>

            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 hover:border-neutral-700 transition-colors">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <ArrowRight className="w-5 h-5 text-neutral-400" />
                The Attack Vector
              </h3>
              <p className="text-neutral-400 leading-relaxed mb-6">
                Competitors are selling "Advanced Features." We will sell <span className="text-white font-bold">"Instant Migration."</span> We removed all tech-jargon from the copy to pass the 5th-grade Coffee Shop Test.
              </p>
              <div className="p-4 bg-black rounded-xl border border-neutral-800 text-sm font-mono text-neutral-500">
                Strategy: Risk Reversal <br/>
                Awareness Level: Solution Aware
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: The Generative Assets */}
        <section className="mb-24">
          <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
            <span className={`w-8 h-8 rounded-full ${agencyTheme.primaryBgLight} flex items-center justify-center ${agencyTheme.primaryText} text-sm font-black`}>2</span>
            Campaign Assets
          </h2>

          <div className="bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl">
            <div className="border-b border-neutral-800 bg-black/50 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <LayoutTemplate className="w-5 h-5 text-neutral-500" />
                <span className="font-bold text-sm">Hero Section (Web)</span>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${agencyTheme.primaryBgLight} ${agencyTheme.primaryText}`}>Ready to Deploy</span>
            </div>
            
            {/* Mocked Generative UI Output */}
            <div className="p-12 bg-white text-black flex flex-col items-center text-center">
              <div className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 font-bold text-sm mb-6">
                Stop Losing Data
              </div>
              <h1 className="text-5xl font-black tracking-tight mb-6 max-w-2xl">
                Migrate your entire CRM in exactly 14 minutes.
              </h1>
              <p className="text-xl text-neutral-600 mb-10 max-w-xl">
                Don't let data migration hold your sales team hostage. TechFlow imports your history instantly, or we pay you $500.
              </p>
              <button className="px-8 py-4 bg-black text-white rounded-xl font-bold text-lg hover:bg-neutral-800 transition-colors shadow-xl shadow-black/20">
                Start Free Migration
              </button>
            </div>
          </div>
        </section>

      </main>

      {/* Floating Action Bar (Approval) */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-neutral-900 border border-neutral-700 p-4 rounded-2xl shadow-2xl flex items-center gap-6 z-50">
        <div className="text-sm font-medium text-neutral-400">
          Ready to launch the campaign?
        </div>
        <div className="flex items-center gap-3">
          <button className="px-6 py-3 bg-neutral-800 text-white rounded-xl font-bold text-sm hover:bg-neutral-700 transition-colors flex items-center gap-2">
            <MessageSquare className="w-4 h-4" /> Request Revision
          </button>
          <button className={`px-6 py-3 ${agencyTheme.primary} text-white rounded-xl font-bold text-sm hover:opacity-90 transition-colors flex items-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.3)]`}>
            <CheckCircle2 className="w-4 h-4" /> Approve Assets
          </button>
        </div>
      </div>

    </div>
  );
}
