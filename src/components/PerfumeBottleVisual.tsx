/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Flower, 
  Sparkles, 
  Droplet, 
  Flame, 
  Crown, 
  Gift, 
  Wind, 
  Heart,
  Sparkle
} from 'lucide-react';
import { LuxuryColor, PerfumeIconType } from '../types';

interface PerfumeBottleVisualProps {
  primaryColor: LuxuryColor;
  icon: PerfumeIconType;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  hovered?: boolean;
  className?: string;
}

export function PerfumeBottleVisual({
  primaryColor,
  icon,
  size = 'md',
  hovered = false,
  className = ''
}: PerfumeBottleVisualProps) {
  
  // Map color definitions
  const colorMap = {
    pink: {
      liquid: 'bg-gradient-to-b from-pink-300 via-pink-400 to-rose-500',
      glow: 'shadow-[0_0_25px_rgba(236,72,153,0.3)]',
      border: 'border-pink-300/40',
      bgLight: 'bg-pink-50',
      text: 'text-pink-600',
      accentGradients: 'from-pink-400 to-rose-600'
    },
    blue: {
      liquid: 'bg-gradient-to-b from-sky-300 via-blue-400 to-indigo-600',
      glow: 'shadow-[0_0_25px_rgba(59,130,246,0.3)]',
      border: 'border-blue-300/40',
      bgLight: 'bg-blue-50',
      text: 'text-blue-600',
      accentGradients: 'from-blue-400 to-indigo-600'
    },
    gold: {
      liquid: 'bg-gradient-to-b from-amber-200 via-yellow-400 to-amber-600',
      glow: 'shadow-[0_0_25px_rgba(234,179,8,0.3)]',
      border: 'border-yellow-200/40',
      bgLight: 'bg-amber-50',
      text: 'text-amber-600',
      accentGradients: 'from-amber-300 to-yellow-600'
    },
    cyan: {
      liquid: 'bg-gradient-to-b from-cyan-300 via-cyan-400 to-teal-600',
      glow: 'shadow-[0_0_25px_rgba(6,182,212,0.3)]',
      border: 'border-cyan-300/40',
      bgLight: 'bg-cyan-50',
      text: 'text-cyan-600',
      accentGradients: 'from-cyan-400 to-teal-600'
    }
  };

  const selectedColor = colorMap[primaryColor] || colorMap.gold;

  // Render the Lucide Icon inside the bottle label
  const renderIcon = (colorClass: string, sizeClass: number) => {
    switch (icon) {
      case 'flower':
        return <Flower className={colorClass} size={sizeClass} strokeWidth={1.5} />;
      case 'sparkles':
        return <Sparkles className={colorClass} size={sizeClass} strokeWidth={1.5} />;
      case 'droplet':
        return <Droplet className={colorClass} size={sizeClass} strokeWidth={1.5} />;
      case 'flame':
        return <Flame className={colorClass} size={sizeClass} strokeWidth={1.5} />;
      case 'crown':
        return <Crown className={colorClass} size={sizeClass} strokeWidth={1.5} />;
      case 'gift':
        return <Gift className={colorClass} size={sizeClass} strokeWidth={1.5} />;
      case 'wind':
        return <Wind className={colorClass} size={sizeClass} strokeWidth={1.5} />;
      case 'heart':
        return <Heart className={colorClass} size={sizeClass} strokeWidth={1.5} />;
      default:
        return <Sparkle className={colorClass} size={sizeClass} strokeWidth={1.5} />;
    }
  };

  // Dimensions based on size preset
  const sizeClasses = {
    sm: {
      container: 'w-24 h-36',
      cap: 'w-10 h-7',
      neck: 'w-6 h-2',
      body: 'w-24 h-26 rounded-xl border-[3px]',
      label: 'w-14 h-14 rounded-md',
      iconSize: 16
    },
    md: {
      container: 'w-40 h-56',
      cap: 'w-16 h-10',
      neck: 'w-10 h-3 animate-pulse',
      body: 'w-40 h-40 rounded-2xl border-[4px]',
      label: 'w-22 h-22 rounded-lg',
      iconSize: 24
    },
    lg: {
      container: 'w-52 h-72',
      cap: 'w-22 h-14',
      neck: 'w-14 h-4',
      body: 'w-52 h-52 rounded-[28px] border-[5px]',
      label: 'w-28 h-28 rounded-xl',
      iconSize: 32
    },
    xl: {
      container: 'w-64 h-84',
      cap: 'w-28 h-18',
      neck: 'w-16 h-5',
      body: 'w-64 h-60 rounded-[36px] border-[6px]',
      label: 'w-36 h-36 rounded-2xl',
      iconSize: 40
    }
  }[size];

  return (
    <div 
      className={`relative flex flex-col items-center justify-end ${sizeClasses.container} mx-auto transition-transform duration-500 ease-out ${hovered ? 'scale-105' : ''} ${className}`}
    >
      {/* Sparkles / Aura Floating around the bottle when hovered */}
      {hovered && (
        <div className="absolute inset-x-0 -top-8 bottom-0 pointer-events-none flex justify-center items-center">
          <Sparkle className="absolute top-2 left-6 text-yellow-400 animate-spin text-xs opacity-70" size={14} />
          <Sparkles className="absolute -top-4 right-10 text-pink-300 animate-bounce text-[10px] opacity-70" size={16} />
          <Sparkle className="absolute bottom-12 -left-2 text-cyan-400 animate-pulse text-xs opacity-60" size={12} />
          <div className={`absolute inset-0 bg-radial from-transparent to-transparent opacity-30 blur-2xl rounded-full ${selectedColor.glow}`}></div>
        </div>
      )}

      {/* 1. Dynamic Luxury Cap (Ribbed or gold shiny finish) */}
      <div 
        className={`relative ${sizeClasses.cap} rounded-t-lg bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-600 border border-amber-500/20 shadow-md flex justify-center items-center overflow-hidden transition-all duration-500 group-hover:brightness-110`}
      >
        {/* Cap reflective shine */}
        <div className="absolute inset-y-0 left-1/4 w-1 bg-white/40 blur-[1px] transform -skew-x-12"></div>
        <div className="absolute inset-y-0 left-1/3 w-3 bg-white/20 blur-[2px] transform -skew-x-12"></div>
        {/* Ribbed lines on gold cap */}
        <div className="absolute inset-0 flex justify-around opacity-20">
          <div className="w-[1px] h-full bg-black"></div>
          <div className="w-[1px] h-full bg-black"></div>
          <div className="w-[1px] h-full bg-black"></div>
          <div className="w-[1px] h-full bg-black"></div>
          <div className="w-[1px] h-full bg-black"></div>
        </div>
      </div>

      {/* 2. Neck of the Bottle (Gold sprayer collar) */}
      <div className={`${sizeClasses.neck} bg-gradient-to-r from-yellow-300 to-amber-500 shadow-inner border-x border-amber-600/30`}></div>

      {/* 3. The Perfume Bottle Body */}
      <div 
        className={`relative ${sizeClasses.body} bg-white/10 backdrop-blur-[2px] border-white/90 shadow-xl overflow-hidden flex items-center justify-center transition-all duration-500 ${selectedColor.glow} ${hovered ? 'border-amber-400/90' : ''}`}
      >
        {/* Thick elegant glass border highlights */}
        <div className="absolute inset-0 border-[2px] border-white/30 rounded-[inherit] pointer-events-none"></div>

        {/* Liquid level inside representing luxury filling */}
        <div 
          className={`absolute bottom-0 inset-x-0 rounded-b-[inherit] ${selectedColor.liquid} transition-all duration-700 ease-out`}
          style={{ 
            height: hovered ? '82%' : '76%',
            opacity: 0.9 
          }}
        >
          {/* Liquid highlight / light source */}
          <div className="absolute inset-y-0 left-0 w-1/3 bg-white/20 blur-sm"></div>
          <div className="absolute top-0 inset-x-0 h-4 bg-white/30 blur-[2px] rounded-t-full"></div>
          
          {/* Moving fluid wave simulation when hovered */}
          {hovered && (
            <div className="absolute top-[-2px] inset-x-0 h-2 bg-white/40 animate-pulse rounded-full opacity-60"></div>
          )}
        </div>

        {/* Glass reflection shine across the face of the bottle (Diagonal Luxury Cut) */}
        <div className="absolute inset-y-0 left-[-50%] w-[100%] bg-gradient-to-r from-transparent via-white/20 to-transparent transform rotate-45 pointer-events-none transition-transform duration-1000"></div>

        {/* 4. Elegant Minimalist Centered Label */}
        <div 
          className={`relative z-10 ${sizeClasses.label} bg-white/95 border border-amber-500/20 shadow-md shadow-black/5 flex flex-col items-center justify-center gap-1 overflow-hidden p-1 transition-transform duration-500 ${hovered ? 'scale-105' : ''}`}
        >
          {/* Label fine border double-line look */}
          <div className="absolute inset-0.5 border border-amber-700/10 pointer-events-none"></div>

          {/* Scent icon representation */}
          <div className="transition-transform duration-700 ease-out hover:rotate-12">
            {renderIcon(`text-amber-600 ${selectedColor.text}`, sizeClasses.iconSize)}
          </div>

          {/* Luxury label brand monolog print */}
          <span className="font-serif text-[7px] uppercase tracking-[0.2em] font-bold text-neutral-800 scale-90">
            TOTAL LIFESTYLE
          </span>
          <span className="font-sans text-[5px] uppercase tracking-[0.1em] text-neutral-500 font-medium font-mono">
            PARFUM
          </span>
        </div>

        {/* Bottom thick glass base finish */}
        <div className="absolute bottom-0 inset-x-0 h-3 bg-white/10 border-t border-white/20"></div>
      </div>
    </div>
  );
}
