/**
 * CODEFILE SCHEMA
 * ---------------------------------------------------------------------------
 * @filename pulse-canvas/src/app/(client)/dashboard/layout.tsx
 * @purpose Core logic and UI components.
 * ---------------------------------------------------------------------------
 */

import { ReactNode, Suspense } from 'react';
import Link from 'next/link';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen">
      <Suspense fallback={<div className="min-h-screen bg-[#09090b] flex items-center justify-center text-green-500 font-mono text-sm animate-pulse">Initializing Neural Link...</div>}>
        {children}
      </Suspense>

      {/* Floating Aura Navigation */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-white/70 backdrop-blur-xl border border-white/20 shadow-xl rounded-full px-8 py-3 flex items-center gap-8 z-50">
        <Link href="/dashboard" className="text-sm font-bold text-gray-800 hover:text-[var(--aura-primary)] transition-colors">
          Canvas
        </Link>
        <Link href="/analytics" className="text-sm font-bold text-gray-800 hover:text-[var(--aura-primary)] transition-colors">
          Telemetry
        </Link>
      </div>
    </div>
  );
}
