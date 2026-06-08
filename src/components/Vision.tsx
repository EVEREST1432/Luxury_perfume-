/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Compass, Sparkles, Zap, ShieldCheck, Heart, Moon } from 'lucide-react';

export function Vision() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-16">
      
      {/* Page Title Header */}
      <div className="text-center max-w-3xl mx-auto space-y-6">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-indigo-400 font-semibold font-semibold">
          Our Future & Core Destiny
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white tracking-tight leading-none">
          The Scent of Eternal Identity
        </h1>
        <div className="w-24 h-[2px] mx-auto bg-gradient-to-r from-cyan-400 via-amber-400 to-pink-400 my-4 rounded-full"></div>
        <p className="text-lg font-sans text-neutral-300 leading-relaxed font-light">
          To set the standard of luxurious personal empowerment. We envision an age where scent is recognized as the ultimate silent communicator—bringing balance, timeless confidence, and absolute classic attraction.
        </p>
      </div>

      {/* Bento Grid layout with elegant color panels */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Core Vision Panel - Double Column spans in md */}
        <div className="md:col-span-2 relative overflow-hidden rounded-3xl border border-white/5 p-8 sm:p-10 bg-[#0E2954] shadow-sm flex flex-col justify-between group h-full">
          {/* Subtle gold decoration bubble */}
          <div className="absolute top-0 right-0 h-48 w-48 rounded-full bg-amber-500/5 blur-3xl pointer-events-none group-hover:bg-amber-500/10 transition-colors duration-500"></div>
          
          <div className="space-y-6">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-amber-950/40 border border-amber-500/20 text-amber-450">
              <Compass className="h-6 w-6 animate-pulse" />
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Globalizing Artisanal Prestige
            </h2>
            <p className="font-sans text-neutral-350 text-sm sm:text-base leading-relaxed font-light">
              We look forward to introducing African and European scent fusion to a global audience. Our master objective is to bridge botanical heritage with modern luxury, establishing bespoke fragrance bars in cultural capitals. 
            </p>
            <p className="font-sans text-neutral-350 text-sm sm:text-base leading-relaxed font-light">
              By crafting accessible luxury, we aim to offer multi-layered sensory memories that build timeless personal attachments.
            </p>
          </div>

          <div className="pt-8 flex flex-wrap gap-3">
            <span className="px-3 py-1 rounded-full text-xs font-mono tracking-wider bg-amber-950/40 text-amber-450 border border-amber-500/20">
              #PrestigeHeritage
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-mono tracking-wider bg-indigo-950/40 text-indigo-400 border border-indigo-500/20">
              #CreativeFusion
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-mono tracking-wider bg-pink-950/40 text-pink-400 border border-pink-500/20">
              #GlobalReach
            </span>
          </div>
        </div>        {/* Highlight Card 1: Gold Status */}
        <div className="relative overflow-hidden rounded-3xl border border-amber-500/25 bg-gradient-to-b from-[#0E2954]/90 to-[#0A1F44] p-8 shadow-sm flex flex-col justify-between group">
          <div className="absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-yellow-400/10 blur-xl"></div>
          <div className="space-y-4">
            <div className="h-10 w-10 rounded-lg bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400">
              <Sparkles className="h-5 w-5" />
            </div>
            <span className="font-sans text-[10px] uppercase tracking-widest text-amber-550 font-bold">COMMITMENT I</span>
            <h3 className="font-serif text-xl font-bold text-white">Ethical Sourcing</h3>
            <p className="font-sans text-xs text-neutral-350 leading-relaxed font-light">
              We insist on sustainable farming networks, supporting absolute social equity for farming micro-communities.
            </p>
          </div>
          <div className="pt-6 font-mono text-xs text-amber-450 font-semibold uppercase tracking-wider">
            100% Traceable Ingredients
          </div>
        </div>

        {/* Highlight Card 2: Pink Status */}
        <div className="relative overflow-hidden rounded-3xl border border-pink-500/25 bg-gradient-to-b from-[#0E2954]/90 to-[#0A1F44] p-8 shadow-sm flex flex-col justify-between group">
          <div className="absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-pink-400/10 blur-xl"></div>
          <div className="space-y-4">
            <div className="h-10 w-10 rounded-lg bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400">
              <Heart className="h-5 w-5" />
            </div>
            <span className="font-sans text-[10px] uppercase tracking-widest text-pink-405 font-bold">COMMITMENT II</span>
            <h3 className="font-serif text-xl font-bold text-white">Self-Love Rituals</h3>
            <p className="font-sans text-xs text-neutral-350 leading-relaxed font-light">
              We design routines, encouraging users to make morning bottle applications a holy sanctuary of self-respect.
            </p>
          </div>
          <div className="pt-6 font-mono text-xs text-pink-450 font-semibold uppercase tracking-wider">
            Formulated to Empower
          </div>
        </div>

        {/* Highlight Card 3: Blue & Cyan Status */}
        <div className="md:col-span-2 relative overflow-hidden rounded-3xl border border-cyan-500/25 bg-gradient-to-b from-[#0E2954]/90 to-[#0A1F44] p-8 shadow-sm flex flex-col justify-between group">
          <div className="absolute -bottom-12 -right-12 h-44 w-44 rounded-full bg-cyan-400/10 blur-2xl"></div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
            <div className="sm:col-span-2 space-y-4">
              <div className="h-10 w-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <span className="font-sans text-[10px] uppercase tracking-widest text-cyan-405 font-bold">COMMITMENT III</span>
              <h3 className="font-serif text-xl font-bold text-white">Innovative Eco-Luxury</h3>
              <p className="font-sans text-xs sm:text-sm text-neutral-350 leading-relaxed font-light">
                We design with reusable, heavy glass formats and gold aluminum fittings, reducing the plastic imprint of our packaging down to 0% by the end of this decade.
              </p>
            </div>
            <div className="flex justify-center border border-white/5 p-4 bg-[#0E2954]/90 rounded-2xl">
              <div className="text-center">
                <span className="block font-serif text-3xl font-extrabold text-white">0%</span>
                <span className="text-[10px] text-neutral-355 uppercase tracking-widest font-mono">Waste Objective</span>
              </div>
            </div>
          </div>

          <div className="pt-6 font-mono text-xs text-cyan-450 font-semibold uppercase tracking-wider">
            Rechargeable heavy Glass Cylinders
          </div>
        </div>

      </div>

      {/* Final quote block */}
      <div className="relative p-10 sm:p-14 rounded-3xl bg-neutral-950 text-white overflow-hidden shadow-2xl">
        <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-blue-600/10 blur-3xl"></div>
        <div className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-pink-500/10 blur-3xl"></div>
        <div className="absolute inset-x-20 top-0 h-10 w-40 bg-yellow-500/20 blur-2xl animate-pulse"></div>

        <div className="relative z-10 text-center max-w-2xl mx-auto space-y-6">
          <Moon className="h-10 w-10 text-amber-300 mx-auto animate-pulse" />
          <h2 className="font-serif text-2xl sm:text-3xl font-medium tracking-tight">
            "Your fragrance is the final signature on your canvas. Let it write a timeless masterpiece."
          </h2>
          <div className="font-sans text-xs uppercase tracking-[0.25em] text-neutral-400">
            TOTAL LIFESTYLE LUXURY PERFUME — Set Your Footprint
          </div>
        </div>
      </div>

    </div>
  );
}
