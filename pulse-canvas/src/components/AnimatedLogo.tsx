/**
 * CODEFILE SCHEMA
 * ---------------------------------------------------------------------------
 * @filename src/components/AnimatedLogo.tsx
 * @purpose Renders the 3D Origami Book Logo with the small tool at the end
 * @dependencies react, tailwindcss
 * ---------------------------------------------------------------------------
 */
'use client';

import React from 'react';

export default function AnimatedLogo({ className = '' }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg 
        viewBox="0 0 64 64" 
        className="w-full h-full overflow-visible drop-shadow-[0_10px_15px_rgba(0,0,0,0.5)]"
      >
        <defs>
          <linearGradient id="origami-left" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f4f4f5" />
            <stop offset="100%" stopColor="#d4d4d8" />
          </linearGradient>
          <linearGradient id="origami-right" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#e4e4e7" />
          </linearGradient>
          
          <linearGradient id="tool-neon" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>

          <filter id="tool-glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* --- 3D ORIGAMI BOOK --- */}
        {/* Left Page (Slightly Darker for depth) */}
        <path 
          d="M 32 52 L 12 40 L 12 16 L 32 28 Z"
          fill="url(#origami-left)"
          stroke="#a1a1aa"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        {/* Right Page (Brighter) */}
        <path 
          d="M 32 52 L 52 40 L 52 16 L 32 28 Z"
          fill="url(#origami-right)"
          stroke="#d4d4d8"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        {/* Center Spine Crease */}
        <path 
          d="M 32 28 L 32 52"
          stroke="#a1a1aa"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* --- THE SMALL TOOL (Cursor/Sparkle hybrid) AT THE END --- */}
        {/* Floating at the top right of the open book */}
        <g transform="translate(42, 6) scale(1.2)">
          <path
            d="M 10 6 L 2 2 L 6 10 L 8 7 L 12 11 L 14 9 L 10 5 Z"
            fill="url(#tool-neon)"
            filter="url(#tool-glow)"
          />
        </g>
      </svg>
    </div>
  );
}
