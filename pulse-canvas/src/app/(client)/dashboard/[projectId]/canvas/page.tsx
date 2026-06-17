/**
 * CODEFILE SCHEMA
 * ---------------------------------------------------------------------------
 * @filename pulse-canvas/src/app/(client)/dashboard/page.tsx
 * @purpose Core logic and UI components.
 * ---------------------------------------------------------------------------
 */

"use client";


import React, { useEffect, useRef, useState } from 'react';
import { Terminal, ChevronRight, Activity, Zap } from 'lucide-react';
import AnimatedLogo from '@/components/AnimatedLogo';
import { useChat } from '@ai-sdk/react';
import { createClient } from '@/utils/supabase/client';

export default function GenerativeDashboard() {
  const { messages, sendMessage, status } = useChat();
  const isLoading = status === 'streaming' || status === 'submitted';
  const [prompt, setPrompt] = useState('');
  const [credits, setCredits] = useState<number | null>(null);
  const supabase = createClient();

  useEffect(() => {
    const fetchCredits = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      
      const { data } = await supabase
        .from('kareet_credits')
        .select('balance')
        .eq('user_id', user.id)
        .single();
        
      if (data) {
        setCredits(data.balance);
      }
    };
    
    fetchCredits();
    
    // Set up realtime listener for credit deductions
    const channel = supabase
      .channel('schema-db-changes')
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'kareet_credits' },
        (payload) => {
          setCredits(payload.new.balance);
        }
      )
      .subscribe();
      
    return () => {
      supabase.removeChannel(channel);
    };
  }, [supabase]);

  const submitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;
    sendMessage({ role: 'user', parts: [{ type: 'text', text: prompt }] });
    setPrompt('');
  };

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="min-h-screen bg-[#09090b] text-neutral-50 font-sans flex overflow-hidden selection:bg-purple-500/30">
      
      {/* PANEL 1: Context Sidebar (Left) */}
      <aside className="w-72 border-r border-neutral-800 bg-neutral-950/50 backdrop-blur-md flex flex-col justify-between p-6 h-screen sticky top-0 shrink-0">
        <div>
          <div className="flex items-center gap-3 mb-10">
            <div className="w-8 h-8"><AnimatedLogo /></div>
            <span className="font-bold tracking-tight text-xl">Kareet</span>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                <Activity className="w-3 h-3" /> Context Engine
              </h3>
              <div className="bg-neutral-900/50 border border-neutral-800 rounded-xl p-4 text-sm text-neutral-400 space-y-3">
                <div className="flex justify-between items-center border-b border-neutral-800/50 pb-2">
                  <span>Niche</span> <span className="text-white font-medium">B2B SaaS</span>
                </div>
                <div className="flex justify-between items-center border-b border-neutral-800/50 pb-2">
                  <span>Model</span> <span className="text-white font-medium">High Ticket</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Tone</span> <span className="text-white font-medium">Clinical</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-3">Integrations</h3>
              <div className="flex items-center gap-3 text-sm text-blue-400 bg-blue-500/10 px-4 py-3 rounded-xl border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.1)]">
                <div className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                </div>
                <span className="font-semibold tracking-wide text-xs uppercase">Scout: X Firehose</span>
              </div>
            </div>
          </div>
        </div>

        {/* The Fuel Gauge */}
        <div className="bg-neutral-900/80 border border-neutral-800 rounded-2xl p-5 shadow-2xl relative overflow-hidden group">
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600/20 to-blue-600/20 blur opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none" />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest flex items-center gap-1.5">
                <Zap className="w-3 h-3 text-purple-400" /> Compute
              </span>
              <span className="text-xs font-mono text-neutral-300">
                {credits !== null ? `${credits} / 50` : '...'}
              </span>
            </div>
            <div className="w-full bg-neutral-950 rounded-full h-2 border border-neutral-800 overflow-hidden shadow-inner">
              <div 
                className="bg-gradient-to-r from-purple-600 to-blue-500 h-full rounded-full relative transition-all duration-1000 ease-out" 
                style={{ width: `${Math.max(0, Math.min(100, (credits || 0) / 50 * 100))}%` }}
              >
                <div className="absolute top-0 right-0 bottom-0 left-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.4),transparent)] -translate-x-full animate-[shimmer_2s_infinite]" />
              </div>
            </div>
            <div className="flex justify-between items-center mt-3">
              <p className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold">Growth Tier</p>
              <button className="text-[10px] text-purple-400 hover:text-purple-300 transition-colors uppercase font-bold tracking-widest">Upgrade</button>
            </div>
          </div>
        </div>
      </aside>

      {/* PANEL 2: The Physical Canvas (Center) */}
      <main className="flex-1 flex flex-col relative h-screen bg-[#0a0a0c]">
        <header className="h-16 border-b border-neutral-800/50 flex items-center px-8 justify-between shrink-0 bg-transparent">
          <div className="flex items-center gap-2 text-sm text-neutral-500 font-medium">
            <span>Campaigns</span> <ChevronRight className="w-4 h-4" /> <span className="text-white">Landing Page Revamp</span>
          </div>
          <button className="px-5 py-2 bg-white text-black text-xs font-bold uppercase tracking-widest rounded-lg hover:bg-neutral-200 transition-all shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]">
            Publish
          </button>
        </header>

        {/* The Editor Area */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 flex justify-center custom-scrollbar pb-32">
          <div className="w-full max-w-4xl bg-neutral-900/20 border border-neutral-800/30 min-h-[800px] rounded-2xl shadow-2xl p-16">
            
            <h1 className="text-5xl font-black text-white mb-6 outline-none placeholder-neutral-700 leading-tight" contentEditable suppressContentEditableWarning>
              The Next Evolution of AI Copy
            </h1>
            <p className="text-xl text-neutral-500 mb-8 outline-none placeholder-neutral-800 leading-relaxed font-light" contentEditable suppressContentEditableWarning>
              Start typing here, or use the Command Terminal below to deploy the Conversion Physics engine...
            </p>

            {/* Render AI Chat and Tool Invocations */}
            <div className="space-y-8 mt-12">
              {messages.map((m) => (
                <div key={m.id} className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                  {/* Normal Text response from Brain */}
                  {m.role === 'assistant' && (m as any).parts && (
                    <div className="text-white mt-4 text-lg font-light leading-relaxed whitespace-pre-wrap">
                      {(m as any).parts.filter((p: any) => p.type === 'text').map((p: any) => p.text).join('')}
                    </div>
                  )}

                  {/* Generative UI Block Renderings */}
                  {(m as any).toolInvocations?.map((toolInvocation: any) => {
                    const { toolName, toolCallId, state } = toolInvocation;

                    if (state === 'call') {
                      return (
                        <div key={toolCallId} className="text-purple-400 animate-pulse text-sm font-mono mt-4 flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
                          {toolName === 'perform_voc_research' ? 'Scout: Accessing X Firehose...' : 'Brain: Hydrating Component...'}
                        </div>
                      );
                    }

                    if (state === 'result') {
                      if (toolName === 'perform_voc_research') {
                        return (
                          <div key={toolCallId} className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl font-mono text-xs text-neutral-300 mt-6 shadow-xl">
                            <div className="text-blue-500 font-bold mb-4 uppercase tracking-widest flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping" />
                              [Scout Live X-Sentiment Mined]
                            </div>
                            <div className="whitespace-pre-wrap">{toolInvocation.result.result}</div>
                          </div>
                        );
                      }
                    }

                    // For tool calls that do not have a server-side result but need to be rendered on the client (like renderHormoziOffer)
                    // we render it even while 'call' state, or once completed.
                    if (toolName === 'renderHormoziOffer') {
                      const { tier1Price, tier2Price, tier3Price } = toolInvocation.args;
                      return (
                        <div key={toolCallId} className="grid grid-cols-1 md:grid-cols-3 gap-6 border border-neutral-800/50 p-6 rounded-2xl bg-neutral-950 mt-8 relative overflow-hidden group">
                          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600/30 to-blue-600/30 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition duration-1000 pointer-events-none" />
                          
                          <div className="p-8 border border-neutral-800 rounded-xl relative bg-[#09090b] z-10 flex flex-col justify-between items-center text-center hover:border-neutral-700 transition-colors">
                            <span className="text-neutral-500 font-bold text-xs tracking-widest uppercase mb-6">Solo</span>
                            <span className="text-5xl font-black text-white">{tier1Price || '$49'}</span>
                            <button className="mt-8 px-6 py-2 rounded-lg border border-neutral-700 text-sm hover:bg-neutral-800 transition-colors">Select Plan</button>
                          </div>
                          
                          <div className="p-8 border-2 border-purple-500 rounded-xl shadow-[0_0_30px_rgba(168,85,247,0.15)] relative bg-[#09090b] z-10 flex flex-col justify-between items-center text-center md:scale-105">
                            <span className="text-purple-400 font-bold text-xs tracking-widest uppercase mb-6 flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" /> Growth
                            </span>
                            <span className="text-6xl font-black text-white">{tier2Price || '$149'}</span>
                            <button className="mt-8 px-6 py-3 rounded-lg bg-purple-600 text-white font-bold text-sm hover:bg-purple-500 transition-colors w-full">Start Free Trial</button>
                          </div>
                          
                          <div className="p-8 border border-neutral-800 rounded-xl relative bg-[#09090b] z-10 flex flex-col justify-between items-center text-center hover:border-neutral-700 transition-colors">
                            <span className="text-neutral-500 font-bold text-xs tracking-widest uppercase mb-6">Enterprise</span>
                            <span className="text-5xl font-black text-white">{tier3Price || '$499'}</span>
                            <button className="mt-8 px-6 py-2 rounded-lg border border-neutral-700 text-sm hover:bg-neutral-800 transition-colors">Contact Sales</button>
                          </div>
                        </div>
                      );
                    }

                    return null;
                  })}
                </div>
              ))}
              
              {isLoading && !messages.some(m => (m as any).toolInvocations?.some((t: any) => t.state === 'call')) && (
                <div className="text-purple-400 animate-pulse text-sm font-mono mt-4 flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
                  Brain processing request...
                </div>
              )}
            </div>

          </div>
        </div>

        {/* PANEL 3: The Command Terminal (Bottom Floating) */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-full max-w-3xl px-4">
          <form onSubmit={submitForm} className="bg-neutral-950/90 border border-neutral-800 p-2 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl flex items-center gap-3 relative group">
            <div className="absolute -inset-[1px] bg-gradient-to-r from-purple-500/20 via-transparent to-blue-500/20 rounded-2xl opacity-50 group-hover:opacity-100 transition duration-500 pointer-events-none" />
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20 shrink-0 ml-1 z-10">
              <Terminal className="w-4 h-4 text-purple-400" />
            </div>
            
            <input 
              type="text" 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              disabled={isLoading}
              placeholder="Command the Brain. (e.g. 'Deploy Scout to find VoC and generate a pricing grid')"
              className="flex-1 bg-transparent border-none outline-none text-white text-sm placeholder-neutral-600 font-mono z-10 disabled:opacity-50"
            />
            
            <button 
              type="submit"
              disabled={isLoading || !prompt.trim()}
              className="h-10 px-6 rounded-xl bg-purple-600 text-white text-xs uppercase tracking-widest font-bold hover:bg-purple-500 transition-colors shrink-0 flex items-center gap-2 shadow-[0_0_20px_rgba(168,85,247,0.3)] z-10 disabled:opacity-50"
            >
              Execute
              <ChevronRight className="w-4 h-4" />
            </button>
          </form>
        </div>

      </main>

    </div>
  );
}
