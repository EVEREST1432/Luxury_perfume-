/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, ArrowRight, ShieldCheck, ShoppingBag, Eye, Heart } from 'lucide-react';
import { PerfumeBottleVisual } from './PerfumeBottleVisual';
import { LuxuryColor } from '../types';

interface HeroProps {
  onLearnMoreClick: () => void;
  onExploreProductsClick: () => void;
}

export function Hero({ onLearnMoreClick, onExploreProductsClick }: HeroProps) {
  // Rotate highlighted features live
  const [activeColor, setActiveColor] = useState<LuxuryColor>('gold');

  const colorHighlights = {
    gold: {
      title: 'Sultry Oud Royale',
      subtitle: 'The Gold Standard of Attars',
      desc: 'Formulated with the rarest Cambodian Oud and distilled Saffron. Absolute nobility.',
      tag: 'Classic Attraction',
      buttonTone: 'bg-amber-500 hover:bg-amber-600 focus:ring-amber-450 text-white shadow-amber-500/10'
    },
    pink: {
      title: 'Parisienne Bloom Absolute',
      subtitle: 'A Symphony of Roses & Aldehydes',
      desc: 'Elegant Damask Rose absolute layered with premium French aldehydes. Eternal femininity.',
      tag: 'Designer Perfume',
      buttonTone: 'bg-pink-500 hover:bg-pink-600 focus:ring-pink-450 text-white shadow-pink-500/10'
    },
    blue: {
      title: 'Eclipse Unisex EDP',
      subtitle: 'Mystery Transcending Gender Boundaries',
      desc: 'Intoxicating sweet Pink Grapefruit offset by rich Blue Iris and warm Amberwood.',
      tag: 'Unisex Fragrance',
      buttonTone: 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-550 text-white shadow-blue-500/10'
    },
    cyan: {
      title: 'Azure Breeze Marine',
      subtitle: 'The Freshness of Atlantic Winds',
      desc: 'Crisp, cooling Bergamot fused with Sea Salt and coastal Sage. Instant clarity.',
      tag: 'Body Spray',
      buttonTone: 'bg-cyan-500 hover:bg-cyan-600 focus:ring-cyan-450 text-white shadow-cyan-500/10'
    }
  };

  const selectedHighlight = colorHighlights[activeColor];

  return (
    <div className="relative overflow-hidden bg-[#0A1F44] py-8 sm:py-16 border-b border-white/5 select-none">
      
      {/* Background radial atmosphere glow matching primary colors */}
      <div className="absolute inset-0 pointer-events-none">
        <div className={`absolute top-1/4 right-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl transition-all duration-1000 ${
          activeColor === 'gold' ? 'bg-yellow-400' :
          activeColor === 'pink' ? 'bg-pink-400' :
          activeColor === 'blue' ? 'bg-blue-400' : 'bg-cyan-400'
        }`}></div>
        <div className="absolute top-10 left-10 w-48 h-48 rounded-full bg-neutral-200/20 blur-2xl"></div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Vision Statement and Interactive Accent Colors selector */}
          <div className="space-y-8 text-center lg:text-left">
            
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-[#0E2954] shadow-sm animate-fade-in">
              <span className="flex h-2 w-2 rounded-full bg-amber-500 animate-pulse"></span>
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] font-semibold text-neutral-300">
                Luxurious Oil Perfumes & Sprays
              </span>
              <Sparkles className="h-3 w-3 text-amber-500" />
            </div>

            <div className="space-y-4">
              <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-[0.95]">
                SET YOUR <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-amber-500 to-cyan-500">
                  FOOTPRINT
                </span>
              </h1>
              <p className="font-serif text-lg italic text-amber-500 tracking-wider">
                "Where pure lifestyle encounters fine perfume chemistry."
              </p>
            </div>

            <p className="font-sans text-neutral-300 text-sm sm:text-base leading-relaxed font-light max-w-lg mx-auto lg:mx-0">
              Discover <strong className="font-semibold text-white">TOTAL LIFESTYLE LUXURY PERFUME</strong>. Sourced globally, hand-formulated locally. Experience long-persisting magical oil extractions, premium body sprays, and royal gift sets.
            </p>

            {/* Quick Actions with Stunning Hover-Attractive styling */}
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-4">
              <button
                onClick={onExploreProductsClick}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-neutral-950 via-neutral-900 to-neutral-800 hover:from-amber-600 hover:to-pink-600 text-white font-mono text-xs uppercase tracking-[0.2em] font-extrabold shadow-lg shadow-neutral-950/15 hover:shadow-xl hover:shadow-pink-500/10 hover:scale-[1.06] hover:-translate-y-0.5 active:scale-[0.98] active:translate-y-0 cursor-pointer transition-all duration-300 flex items-center justify-center gap-2"
              >
                <ShoppingBag className="h-4.5 w-4.5 text-amber-400" />
                Explore Collection
              </button>
              
              <button
                onClick={onLearnMoreClick}
                className="w-full sm:w-auto px-8 py-4 rounded-xl border-2 border-white/20 hover:border-cyan-400 hover:text-cyan-400 font-mono text-xs uppercase tracking-[0.2em] font-extrabold hover:scale-[1.06] hover:-translate-y-0.5 active:scale-[0.98] active:translate-y-0 transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer bg-transparent text-white hover:shadow-lg hover:shadow-cyan-500/10"
              >
                Our Heritage Story
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Accent interactive selector (Pink, Blue, Gold, Cyan) */}
            <div className="pt-4 space-y-3">
              <div className="font-mono text-[9px] uppercase tracking-wider text-neutral-400 font-bold block">
                Interactive Aura Blending Palette:
              </div>
              
              <div className="flex justify-center lg:justify-start gap-4">
                {(['gold', 'pink', 'blue', 'cyan'] as LuxuryColor[]).map((col) => {
                  const label = {
                    gold: 'Imperial Gold',
                    pink: 'Princess Pink',
                    blue: 'Eclipse Blue',
                    cyan: 'Azure Cyan'
                  }[col];

                  const styleBg = {
                    gold: 'bg-yellow-500 ring-yellow-250 border-yellow-200',
                    pink: 'bg-pink-500 ring-pink-250 border-pink-200',
                    blue: 'bg-blue-600 ring-blue-250 border-blue-200',
                    cyan: 'bg-cyan-500 ring-cyan-250 border-cyan-200'
                  }[col];

                  return (
                    <button
                      key={col}
                      onClick={() => setActiveColor(col)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-xl border transition-all cursor-pointer ${
                        activeColor === col 
                          ? `${styleBg} text-white shadow-md font-semibold ring-2 scale-105` 
                          : 'bg-[#0E2954] hover:bg-[#13346B] text-neutral-300 border-white/5'
                      }`}
                    >
                      <span className={`h-2.5 w-2.5 rounded-full ${
                        activeColor === col ? 'bg-white' : styleBg.split(' ')[0]
                      }`}></span>
                      <span className="font-mono text-[9px] uppercase tracking-wider">
                        {label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Column: Dynamic Luxe Duo - Live Image & Interactive Distillation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            
            {/* Card 1: Exquisite Genuine Boutique Collection Photograph */}
            <div className="relative group overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-900 shadow-xl min-h-[380px] md:min-h-[440px] flex items-end">
              <img 
                src="https://i.ibb.co/gZ1NpL0C/IMG-20260530-WA0044.jpg" 
                alt="Total Lifestyle Luxury Boutique Collection" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110 z-0 pointer-events-none brightness-[0.85] group-hover:brightness-[0.75]"
                referrerPolicy="no-referrer"
              />
              {/* Luxury gold wash ambient glow overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent z-10 transition-colors duration-500 group-hover:via-amber-950/20" />
              
              {/* Floating top premium badge */}
              <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5">
                <span className="px-2.5 py-1 rounded-full bg-amber-500 text-neutral-950 text-[8.5px] font-mono uppercase tracking-[0.2em] font-extrabold shadow-lg backdrop-blur-md">
                  Premium Atelier
                </span>
              </div>

              {/* Bottom label copy */}
              <div className="relative z-20 p-5 space-y-1 select-none pointer-events-none transition-transform duration-300 group-hover:translate-y-[-2px]">
                <span className="font-mono text-[8px] text-amber-400 uppercase tracking-widest font-extrabold">Signature Display</span>
                <h4 className="font-serif text-base font-bold text-white tracking-wide">
                  Total Lifestyle Atelier
                </h4>
                <p className="font-sans text-[10px] text-neutral-300 font-light opacity-95 leading-relaxed">
                  Our raw physical collection, exhibiting status, enduring presence, and pure attraction.
                </p>
              </div>
            </div>

            {/* Card 2: Interactive Digital Scent Distillation Tool */}
            <div className="relative group overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-b from-[#0E2954] to-[#0A1F44]/50 p-5 pt-14 min-h-[380px] md:min-h-[440px] flex flex-col justify-between shadow-md hover:shadow-xl transition-all duration-300">
              
              {/* Top floating active state indicator */}
              <div className="absolute top-4 left-4 right-4 bg-[#0E2954] border border-white/10 rounded-xl p-2 px-3 shadow-sm select-none z-20 flex items-center justify-between">
                <div>
                  <span className="font-mono text-[6.5px] tracking-widest text-neutral-350 uppercase block">Distilling Aura</span>
                  <span className="font-serif text-xs font-bold text-white block truncate max-w-[120px]">
                    {selectedHighlight.title}
                  </span>
                </div>
                <span className="text-[8.5px] font-mono text-amber-600 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded-full font-semibold">
                  {selectedHighlight.tag}
                </span>
              </div>

              {/* Central Premium Perfume Glass Bottle presentation */}
              <div className="flex-grow flex items-center justify-center relative z-10 scale-95 duration-550 group-hover:scale-103 transition-transform py-6">
                <PerfumeBottleVisual 
                  primaryColor={activeColor} 
                  icon={
                    activeColor === 'gold' ? 'crown' :
                    activeColor === 'pink' ? 'flower' :
                    activeColor === 'blue' ? 'sparkles' : 'wind'
                  } 
                  size="lg" 
                  hovered={true}
                />
              </div>

              {/* Bottom description banner and formula details */}
              <div className="bg-[#0E2954] border border-white/10 rounded-xl p-3.5 shadow-md z-20 space-y-1.5 select-none text-left">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[8px] uppercase tracking-wider text-pink-400 font-extrabold">
                    {selectedHighlight.subtitle}
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-[#0A1F44] font-mono text-[7px] uppercase text-neutral-300 font-bold scale-90 origin-right">
                    Pure Essence
                  </span>
                </div>
                <p className="font-sans text-[10.5px] text-[#D1D1E9] leading-relaxed font-light">
                  {selectedHighlight.desc}
                </p>
              </div>

            </div>

          </div>

        </div>
      </div>

    </div>
  );
}
