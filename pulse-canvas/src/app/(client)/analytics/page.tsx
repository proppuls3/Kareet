/**
 * CODEFILE SCHEMA
 * ---------------------------------------------------------------------------
 * @filename pulse-canvas/src/app/(client)/analytics/page.tsx
 * @purpose Generates the telemetry dashboard using Recharts and Framer Motion.
 * ---------------------------------------------------------------------------
 */

'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity, Users, MousePointerClick, Zap } from 'lucide-react';

// Mock Data for MVP Telemetry Dashboard
const data = [
  { name: 'Mon', visitors: 4000, conversion: 2400 },
  { name: 'Tue', visitors: 3000, conversion: 1398 },
  { name: 'Wed', visitors: 2000, conversion: 9800 },
  { name: 'Thu', visitors: 2780, conversion: 3908 },
  { name: 'Fri', visitors: 1890, conversion: 4800 },
  { name: 'Sat', visitors: 2390, conversion: 3800 },
  { name: 'Sun', visitors: 3490, conversion: 4300 },
];

export default function AnalyticsPage() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <div className="min-h-screen bg-gray-50/50 p-8 pt-24">
      <motion.div 
        className="max-w-6xl mx-auto space-y-8"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={itemVariants} className="flex flex-col gap-2">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900">Telemetry</h1>
          <p className="text-gray-500">Real-time edge performance and funnel conversions.</p>
        </motion.div>

        {/* Aura Metrics Grid */}
        <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <motion.div variants={itemVariants} className="bg-white/80 backdrop-blur-md border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center gap-3 text-aura-primary mb-2">
              <Users className="w-5 h-5" />
              <span className="font-semibold text-sm tracking-wider uppercase">Unique Visitors</span>
            </div>
            <div className="text-3xl font-black text-gray-900">24,592</div>
            <div className="text-sm text-green-500 mt-2 flex items-center gap-1">+14% vs last week</div>
          </motion.div>

          <motion.div variants={itemVariants} className="bg-white/80 backdrop-blur-md border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center gap-3 text-aura-primary mb-2">
              <MousePointerClick className="w-5 h-5" />
              <span className="font-semibold text-sm tracking-wider uppercase">Conversions</span>
            </div>
            <div className="text-3xl font-black text-gray-900">1,842</div>
            <div className="text-sm text-green-500 mt-2 flex items-center gap-1">+8.2% vs last week</div>
          </motion.div>

          <motion.div variants={itemVariants} className="bg-aura-primary/5 backdrop-blur-md border border-aura-primary/20 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center gap-3 text-aura-primary mb-2">
              <Activity className="w-5 h-5" />
              <span className="font-semibold text-sm tracking-wider uppercase">Avg. Bounce Rate</span>
            </div>
            <div className="text-3xl font-black text-aura-primary">42.1%</div>
            <div className="text-sm text-aura-primary/80 mt-2 flex items-center gap-1">Optimal Range</div>
          </motion.div>

          <motion.div variants={itemVariants} className="bg-white/80 backdrop-blur-md border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center gap-3 text-aura-primary mb-2">
              <Zap className="w-5 h-5" />
              <span className="font-semibold text-sm tracking-wider uppercase">Edge Latency</span>
            </div>
            <div className="text-3xl font-black text-gray-900">42ms</div>
            <div className="text-sm text-gray-500 mt-2 flex items-center gap-1">Global P95</div>
          </motion.div>
        </motion.div>

        {/* The Aura Chart */}
        <motion.div variants={itemVariants} className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-6">30-Day Conversion Velocity</h2>
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={data}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--aura-primary)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--aura-primary)" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorConversion" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#82ca9d" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#82ca9d" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF'}} dx={-10} />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="visitors" stroke="var(--aura-primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorVisitors)" />
                <Area type="monotone" dataKey="conversion" stroke="#82ca9d" strokeWidth={3} fillOpacity={1} fill="url(#colorConversion)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

      </motion.div>
    </div>
  );
}
