import React from 'react';
import Link from 'next/link';
import {
  Plus,
  Users,
  FolderKanban,
  MoreVertical,
  LayoutTemplate,
  Activity,
  Coins,
} from 'lucide-react';
import AnimatedLogo from '@/components/AnimatedLogo';

export default function DashboardProjectHub() {
  // TODO: Fetch credits from Supabase in production (e.g. user.billing.credits)
  const userCredits = 500;

  return (
    <div className="min-h-screen bg-[#09090B] text-[#FAFAFA] font-sans selection:bg-indigo-500/30">
      {/* ── Sticky Top Nav ── */}
      <nav className="h-16 border-b border-[#27272A] flex items-center px-8 justify-between bg-[#09090B]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8">
            <AnimatedLogo />
          </div>
          <span className="font-bold tracking-tight text-xl text-[#FAFAFA]">
            Kareet
          </span>
        </div>

        <div className="flex items-center gap-6">
          {/* Credit display – should be fetched from Supabase in production */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#18181B] border border-[#27272A]">
            <Coins className="w-4 h-4 text-[#6366F1]" />
            <span className="text-xs font-bold text-[#6366F1]">
              {userCredits} Credits
            </span>
          </div>

          {/* Tier Badge */}
          <div className="px-3 py-1.5 rounded-lg bg-[#18181B] border border-[#27272A] text-xs font-medium text-[#A1A1AA]">
            Agency Tier
          </div>

          {/* Avatar */}
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 border border-[#27272A]" />
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* ── Header ── */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight mb-2 flex items-center gap-3 text-[#FAFAFA]">
              <FolderKanban className="w-8 h-8 text-[#6366F1]" />
              Your Projects
            </h1>
            <p className="text-[#A1A1AA]">
              Manage your copy, designs, and analytics.
            </p>
          </div>

          <button className="flex items-center gap-2 bg-[#6366F1] text-white px-5 py-3 rounded-xl font-bold hover:bg-indigo-400 transition-all shadow-[0_0_15px_rgba(99,102,241,0.25)]">
            <Plus className="w-5 h-5" />
            New Project
          </button>
        </div>

        {/* ── Projects Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Project Card 1 – Approved */}
          <Link href="/dashboard/prj_123/canvas" className="group">
            <div className="bg-[#18181B] border border-[#27272A] rounded-2xl p-6 hover:border-[#6366F1]/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(99,102,241,0.1)] flex flex-col h-full">
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 rounded-xl bg-indigo-500/10 text-[#6366F1] border border-indigo-500/20">
                  <LayoutTemplate className="w-6 h-6" />
                </div>
                <button className="text-[#A1A1AA] hover:text-[#FAFAFA]">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>

              <h3 className="text-xl font-bold mb-2 text-[#FAFAFA] group-hover:text-[#6366F1] transition-colors">
                SaaS Landing Page Redesign
              </h3>
              <p className="text-sm text-[#A1A1AA] mb-6 flex-1">
                Copy approved. Ready to export. We&apos;ve finalized the page
                layout so your team can start building.
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-[#27272A]">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                  <Activity className="w-4 h-4" />
                  Approved
                </div>

                {/* Team Avatars */}
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    <div className="w-6 h-6 rounded-full border border-[#27272A] bg-blue-500" />
                    <div className="w-6 h-6 rounded-full border border-[#27272A] bg-green-500" />
                  </div>
                  <Users className="w-4 h-4 text-[#A1A1AA] ml-1" />
                </div>
              </div>
            </div>
          </Link>

          {/* Project Card 2 – Researching */}
          <Link href="/dashboard/prj_456/canvas" className="group">
            <div className="bg-[#18181B] border border-[#27272A] rounded-2xl p-6 hover:border-[#6366F1]/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(99,102,241,0.1)] flex flex-col h-full">
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 rounded-xl bg-indigo-500/10 text-[#6366F1] border border-indigo-500/20">
                  <LayoutTemplate className="w-6 h-6" />
                </div>
                <button className="text-[#A1A1AA] hover:text-[#FAFAFA]">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>

              <h3 className="text-xl font-bold mb-2 text-[#FAFAFA] group-hover:text-[#6366F1] transition-colors">
                Q3 Product Launch Campaign
              </h3>
              <p className="text-sm text-[#A1A1AA] mb-6 flex-1">
                Researching your market. We&apos;re gathering customer feedback
                to shape the messaging before we draft.
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-[#27272A]">
                <div className="flex items-center gap-2 text-xs font-medium text-yellow-400">
                  <Activity className="w-4 h-4" />
                  Researching your market
                </div>

                {/* Team Avatars */}
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    <div className="w-6 h-6 rounded-full border border-[#27272A] bg-purple-500" />
                  </div>
                  <Users className="w-4 h-4 text-[#A1A1AA] ml-1" />
                </div>
              </div>
            </div>
          </Link>
        </div>
      </main>
    </div>
  );
}
