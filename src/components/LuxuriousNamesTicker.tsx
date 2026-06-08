import React from 'react';
import { Sparkles, Crown, Gem, Flame, Flower, ShieldCheck, Heart, Droplet, Star } from 'lucide-react';
import { PerfumeProduct } from '../types';

interface LuxuriousNamesTickerProps {
  products: PerfumeProduct[];
  onSelectPerfume: (productName: string) => void;
}

export function LuxuriousNamesTicker({ products, onSelectPerfume }: LuxuriousNamesTickerProps) {
  // Extract and compile unique luxury perfume collections names along with custom details
  const uniquePerfumes = products.length > 0 ? products : [
    { id: 'fb-1', name: 'Sultry Oud Royale', category: 'Oil Perfume' as const, accent: 'text-amber-450' },
    { id: 'fb-2', name: 'The Empress Collection', category: 'Gift Set' as const, accent: 'text-pink-400' },
    { id: 'fb-3', name: 'Oud Satin Mood Glow', category: 'Classic Attraction' as const, accent: 'text-indigo-400' },
    { id: 'fb-4', name: 'Eclipse Unisex EDP', category: 'Unisex Fragrance' as const, accent: 'text-blue-400' },
    { id: 'fb-5', name: 'Classic Golden Attraction', category: 'Classic Attraction' as const, accent: 'text-yellow-500' },
    { id: 'fb-6', name: 'Parisienne Bloom Extraordinaire', category: 'Designer Perfume' as const, accent: 'text-rose-400' },
    { id: 'fb-7', name: 'Royal Amber Oil', category: 'Oil Perfume' as const, accent: 'text-amber-500' },
    { id: 'fb-8', name: 'Azure Breeze Intense', category: 'Body Spray' as const, accent: 'text-cyan-405' },
    { id: 'fb-9', name: 'Verve Magnifique', category: 'Designer Perfume' as const, accent: 'text-emerald-400' },
    { id: 'fb-10', name: 'Vanilla Velvet Mist', category: 'Body Spray' as const, accent: 'text-pink-300' }
  ];

  // Icons array to rotate
  const separatorIcons = [
    <Crown className="h-3.5 w-3.5 text-amber-550 shrink-0" />,
    <Sparkles className="h-3.5 w-3.5 text-pink-500 shrink-0 animate-pulse" />,
    <Gem className="h-3.2 w-3.2 text-cyan-400 shrink-0" />,
    <Flame className="h-3.5 w-3.5 text-orange-400 shrink-0" />,
    <Flower className="h-3.5 w-3.5 text-rose-400 shrink-0" />,
    <Heart className="h-3.2 w-3.2 text-red-400 shrink-0" />,
    <Droplet className="h-3.5 w-3.5 text-blue-450 shrink-0" />,
    <Star className="h-3.5 w-3.5 text-yellow-450 shrink-0 fill-yellow-450/20" />
  ];

  // Double the list to ensure seamless transition in the marquee
  const items = [...uniquePerfumes, ...uniquePerfumes, ...uniquePerfumes];

  return (
    <div className="w-full bg-gradient-to-r from-neutral-950 via-[#0A1F44] to-neutral-950 border-y border-white/10 py-5 overflow-hidden select-none relative group/ticker shadow-[inset_0_1px_4px_rgba(0,0,0,0.6)]">
      
      {/* Absolute left & right blur shading to hide edges softly */}
      <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-neutral-950 to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-neutral-950 to-transparent z-10 pointer-events-none" />

      {/* Ticker header layout with high-contrast text tags */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-2 flex items-center justify-between text-neutral-400">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-3.5 w-3.5 text-amber-550" />
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] font-extrabold text-[#D1D1E9]">
            Curated Collector Vault
          </span>
        </div>
        <span className="font-mono text-[8px] uppercase tracking-wider text-amber-500 bg-amber-550/10 px-2 py-0.5 rounded border border-amber-500/20">
          Click Perfume To Filter • Hover To Pause
        </span>
      </div>

      {/* Infinite scrolling block container */}
      <div className="flex overflow-hidden relative w-full items-center py-2">
        <div className="animate-marquee whitespace-nowrap flex items-center gap-12">
          {items.map((perf, index) => {
            // Pick a separator icon based on index
            const selectIcon = separatorIcons[index % separatorIcons.length];
            
            return (
              <div 
                key={`${perf.id || perf.name}-${index}`} 
                onClick={() => onSelectPerfume(perf.name)}
                className="inline-flex items-center gap-10 cursor-pointer"
              >
                {/* Perfume item element block */}
                <div className="inline-flex items-center gap-3 group/item">
                  
                  {/* Subtle index indicator */}
                  <span className="font-mono text-[8px] text-neutral-500 font-medium tracking-tighter opacity-80 group-hover/item:text-amber-500 transition-colors">
                    [{String((index % uniquePerfumes.length) + 1).padStart(2, '0')}]
                  </span>

                  {/* Scent Class pill */}
                  <span className="font-mono text-[8px] uppercase tracking-widest text-[#9CA3AF] bg-white/5 group-hover/item:bg-white/10 px-2 py-0.5 rounded border border-white/5 group-hover/item:border-amber-400/20 transition-all duration-350">
                    {perf.category || 'Atelier'}
                  </span>

                  {/* Perfume Main Signature Name */}
                  <span className="font-serif text-sm md:text-base font-extrabold text-white group-hover/item:text-amber-400 group-hover/item:scale-102 transition-all duration-300 tracking-wider flex items-center gap-1">
                    {perf.name}
                  </span>

                  {/* Instant hint */}
                  <span className="text-[7.5px] font-mono text-neutral-500 opacity-0 group-hover/item:opacity-100 transition-opacity duration-300">
                    ➔ Explore
                  </span>

                </div>

                {/* Symmetrical separator */}
                <div className="opacity-60 scale-95 hover:scale-110 transition-transform">
                  {selectIcon}
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
