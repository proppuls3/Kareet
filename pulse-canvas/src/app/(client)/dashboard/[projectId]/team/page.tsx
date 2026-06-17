import React from 'react';
import Link from 'next/link';
import { Users, UserPlus, Shield, ChevronLeft, Mail, ShieldAlert } from 'lucide-react';

export default function TeamAccessPage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-neutral-50 font-sans selection:bg-purple-500/30 flex flex-col">
      {/* Top Navbar */}
      <nav className="h-16 border-b border-neutral-800/50 flex items-center px-8 justify-between bg-neutral-950/80 backdrop-blur-md shrink-0">
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="text-neutral-500 hover:text-white transition-colors">
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <div className="flex items-center gap-2 text-sm text-neutral-400 font-medium">
            <Link href="/dashboard" className="hover:text-white transition-colors">Acme Corp Funnel</Link>
            <span>/</span>
            <span className="text-white">Team Access</span>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-xs font-medium text-neutral-400 flex items-center gap-2">
            <ShieldAlert className="w-3 h-3 text-purple-400" /> Agency Tier
          </div>
        </div>
      </nav>

      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight mb-2 flex items-center gap-3">
              <Users className="w-8 h-8 text-blue-400" />
              Project Team
            </h1>
            <p className="text-neutral-400">Manage who has access to the Acme Corp Funnel project.</p>
          </div>
          <button className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl font-bold hover:bg-blue-500 transition-all shadow-[0_0_15px_rgba(59,130,246,0.2)]">
            <UserPlus className="w-5 h-5" /> Invite Member
          </button>
        </div>

        {/* Invite Section */}
        <div className="bg-neutral-900/50 border border-neutral-800 rounded-2xl p-6 mb-8 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-neutral-800 text-neutral-400">
            <Mail className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <input 
              type="email" 
              placeholder="Enter email address to invite..." 
              className="w-full bg-transparent border-none text-white outline-none placeholder-neutral-600"
            />
          </div>
          <select className="bg-neutral-950 border border-neutral-800 text-sm text-neutral-300 rounded-lg px-3 py-2 outline-none">
            <option>Editor</option>
            <option>Viewer</option>
            <option>Admin</option>
          </select>
          <button className="px-4 py-2 bg-white text-black text-sm font-bold rounded-lg hover:bg-neutral-200 transition-colors">
            Send Invite
          </button>
        </div>

        {/* Team Members List */}
        <div className="bg-neutral-900/50 border border-neutral-800 rounded-2xl overflow-hidden">
          {/* List Header */}
          <div className="grid grid-cols-12 gap-4 p-4 border-b border-neutral-800 bg-neutral-900/80 text-xs font-bold text-neutral-500 uppercase tracking-widest">
            <div className="col-span-5">Member</div>
            <div className="col-span-3">Role</div>
            <div className="col-span-3">Status</div>
            <div className="col-span-1"></div>
          </div>

          {/* Member 1 (Owner) */}
          <div className="grid grid-cols-12 gap-4 p-4 items-center border-b border-neutral-800/50 hover:bg-neutral-800/20 transition-colors">
            <div className="col-span-5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center font-bold text-white">
                ME
              </div>
              <div>
                <div className="font-bold text-white">Agency Owner</div>
                <div className="text-xs text-neutral-500">owner@agency.com</div>
              </div>
            </div>
            <div className="col-span-3 flex items-center gap-2">
              <Shield className="w-4 h-4 text-purple-400" />
              <span className="text-sm font-medium text-purple-300">Owner</span>
            </div>
            <div className="col-span-3">
              <span className="px-2 py-1 bg-green-500/10 text-green-400 text-xs font-medium rounded-full border border-green-500/20">Active</span>
            </div>
          </div>

          {/* Member 2 (Editor) */}
          <div className="grid grid-cols-12 gap-4 p-4 items-center border-b border-neutral-800/50 hover:bg-neutral-800/20 transition-colors">
            <div className="col-span-5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center font-bold text-white">
                JC
              </div>
              <div>
                <div className="font-bold text-white">Junior Copywriter</div>
                <div className="text-xs text-neutral-500">jc@agency.com</div>
              </div>
            </div>
            <div className="col-span-3">
              <select className="bg-transparent border border-neutral-700 text-sm text-neutral-300 rounded px-2 py-1 outline-none focus:border-blue-500">
                <option selected>Editor</option>
                <option>Viewer</option>
              </select>
            </div>
            <div className="col-span-3">
              <span className="px-2 py-1 bg-green-500/10 text-green-400 text-xs font-medium rounded-full border border-green-500/20">Active</span>
            </div>
            <div className="col-span-1 flex justify-end">
              <button className="text-neutral-600 hover:text-red-400 text-sm font-medium transition-colors">Revoke</button>
            </div>
          </div>

          {/* Member 3 (Client) */}
          <div className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-neutral-800/20 transition-colors">
            <div className="col-span-5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-neutral-700 flex items-center justify-center font-bold text-white">
                CL
              </div>
              <div>
                <div className="font-bold text-white">Client Lead (Acme)</div>
                <div className="text-xs text-neutral-500">client@acmecorp.com</div>
              </div>
            </div>
            <div className="col-span-3">
              <select className="bg-transparent border border-neutral-700 text-sm text-neutral-300 rounded px-2 py-1 outline-none focus:border-blue-500">
                <option>Editor</option>
                <option selected>Viewer</option>
              </select>
            </div>
            <div className="col-span-3">
              <span className="px-2 py-1 bg-yellow-500/10 text-yellow-400 text-xs font-medium rounded-full border border-yellow-500/20">Pending Invite</span>
            </div>
            <div className="col-span-1 flex justify-end">
              <button className="text-neutral-600 hover:text-red-400 text-sm font-medium transition-colors">Revoke</button>
            </div>
          </div>
          
        </div>
      </main>
    </div>
  );
}
