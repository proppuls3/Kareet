/**
 * CODEFILE SCHEMA
 * ---------------------------------------------------------------------------
 * @filename pulse-canvas/src/app/(client)/onboarding/page.tsx
 * @purpose Core logic and UI components.
 * ---------------------------------------------------------------------------
 */

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Building2, ShoppingCart, Wrench, MonitorPlay, TrendingUp, HandCoins, Users } from "lucide-react";
import { useRouter } from "next/navigation";

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [factSheet, setFactSheet] = useState({
    niche: "",
    model: "",
    goal: ""
  });

  const handleNext = (key: keyof typeof factSheet, value: string) => {
    setFactSheet(prev => ({ ...prev, [key]: value }));
    setTimeout(() => setStep(prev => prev + 1), 300); // slight delay for feel
  };

  const handleComplete = async () => {
    // In Phase 1.2 we will save this to Supabase and MCP
    console.log("Saving Fact Sheet:", factSheet);
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6 text-zinc-800">
      <div className="max-w-2xl w-full">
        {step === 1 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h1 className="text-3xl md:text-4xl font-medium tracking-tight mb-8">
              What kind of business are you building?
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <OnboardingCard 
                icon={<Building2 className="w-6 h-6" />}
                title="B2B Software / SaaS"
                desc="Selling software solutions to other businesses."
                onClick={() => handleNext("niche", "B2B SaaS")}
                selected={factSheet.niche === "B2B SaaS"}
              />
              <OnboardingCard 
                icon={<ShoppingCart className="w-6 h-6" />}
                title="E-Commerce"
                desc="Selling physical products directly to consumers."
                onClick={() => handleNext("niche", "E-Commerce")}
                selected={factSheet.niche === "E-Commerce"}
              />
              <OnboardingCard 
                icon={<Wrench className="w-6 h-6" />}
                title="Local Service / Agency"
                desc="Consulting, construction, or done-for-you services."
                onClick={() => handleNext("niche", "Service Agency")}
                selected={factSheet.niche === "Service Agency"}
              />
              <OnboardingCard 
                icon={<MonitorPlay className="w-6 h-6" />}
                title="Creator / Info Product"
                desc="Newsletters, courses, and digital content."
                onClick={() => handleNext("niche", "Creator Info")}
                selected={factSheet.niche === "Creator Info"}
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <p className="text-zinc-400 text-sm mb-4 tracking-wider uppercase font-semibold">Step 2 of 3</p>
            <h1 className="text-3xl md:text-4xl font-medium tracking-tight mb-8">
              How does your business make money?
            </h1>
            <div className="flex flex-col gap-4">
              <OnboardingCard 
                icon={<HandCoins className="w-6 h-6" />}
                title="High Ticket / Invoices"
                desc="Products or services over $1,000. Usually requires a sales call."
                onClick={() => handleNext("model", "High Ticket")}
                selected={factSheet.model === "High Ticket"}
              />
              <OnboardingCard 
                icon={<ShoppingCart className="w-6 h-6" />}
                title="Low Ticket / Impulse Buy"
                desc="Products under $100. Goal is immediate checkout."
                onClick={() => handleNext("model", "Low Ticket")}
                selected={factSheet.model === "Low Ticket"}
              />
              <OnboardingCard 
                icon={<TrendingUp className="w-6 h-6" />}
                title="Recurring Subscription"
                desc="Monthly or annual recurring revenue."
                onClick={() => handleNext("model", "Subscription")}
                selected={factSheet.model === "Subscription"}
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <p className="text-zinc-400 text-sm mb-4 tracking-wider uppercase font-semibold">Final Step</p>
            <h1 className="text-3xl md:text-4xl font-medium tracking-tight mb-8">
              What is the primary goal of your landing pages?
            </h1>
            <div className="flex flex-col gap-4">
              <OnboardingCard 
                icon={<Users className="w-6 h-6" />}
                title="Book Sales Calls / Leads"
                desc="I need people to fill out forms and book time with me."
                onClick={() => {
                  setFactSheet(prev => ({ ...prev, goal: "Leads and Calls" }));
                }}
                selected={factSheet.goal === "Leads and Calls"}
              />
              <OnboardingCard 
                icon={<ShoppingCart className="w-6 h-6" />}
                title="Direct Checkout"
                desc="I need them to click 'Buy Now' and pay immediately."
                onClick={() => {
                  setFactSheet(prev => ({ ...prev, goal: "Immediate Checkout" }));
                }}
                selected={factSheet.goal === "Immediate Checkout"}
              />
            </div>

            {factSheet.goal && (
              <div className="mt-12 animate-in fade-in slide-in-from-bottom-2">
                <Button 
                  size="lg" 
                  className="w-full text-lg h-14 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl"
                  onClick={handleComplete}
                >
                  Save Business Fact Sheet <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}

function OnboardingCard({ icon, title, desc, onClick, selected }: { icon: React.ReactNode, title: string, desc: string, onClick: () => void, selected?: boolean }) {
  return (
    <div 
      onClick={onClick}
      className={`p-6 rounded-2xl border-2 cursor-pointer transition-all duration-200 flex items-start gap-4 ${
        selected 
          ? 'border-indigo-600 bg-indigo-50/50 shadow-sm' 
          : 'border-zinc-200/60 hover:border-zinc-300 hover:bg-zinc-50'
      }`}
    >
      <div className={`p-3 rounded-lg ${selected ? 'bg-indigo-600 text-white' : 'bg-zinc-50 text-zinc-600'}`}>
        {icon}
      </div>
      <div className="flex-1">
        <div className="flex justify-between items-center mb-1">
          <h3 className="font-semibold text-lg">{title}</h3>
          {selected && <CheckCircle2 className="w-5 h-5 text-indigo-600" />}
        </div>
        <p className="text-zinc-500 text-sm leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
