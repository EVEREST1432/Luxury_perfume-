/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sparkles, Medal, Heart, Shield, Award, Users, Quote } from 'lucide-react';

interface AboutUsProps {
  ambientTheme?: 'alabaster' | 'obsidian' | 'rose' | 'sage';
}

export function AboutUs({ ambientTheme = 'alabaster' }: AboutUsProps) {
  const isDark = true;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-20">
      
      {/* Editorial Hero Intro */}
      <div className="text-center max-w-3xl mx-auto space-y-6">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-amber-600 font-semibold">
          Our Heritage
        </span>
        <h1 className={`font-serif text-4xl sm:text-5xl font-bold tracking-tight leading-none ${
          isDark ? 'text-white' : 'text-neutral-900'
        }`}>
          Crafting Liquid Emotions
        </h1>
        <div className="w-24 h-[2px] mx-auto bg-gradient-to-r from-pink-400 via-amber-400 to-cyan-400 my-4 rounded-full"></div>
        <p className={`text-lg font-sans leading-relaxed font-light ${
          isDark ? 'text-neutral-300' : 'text-neutral-600'
        }`}>
          Founded on the philosophy that a fragrance is the most intimate form of self-expression,{' '}
          <strong className={`font-semibold ${isDark ? 'text-white' : 'text-neutral-800'}`}>
            TOTAL LIFESTYLE LUXURY PERFUME
          </strong>{' '}
          curates extraordinary aromatic symphonies. We believe fragrance shouldn't merely scent your presence;
          it must define your lifestyle.
        </p>
      </div>

      {/* Two-Column Decorative Block */}
      <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center p-6 sm:p-12 rounded-3xl border transition-colors duration-500 ${
        isDark 
          ? 'bg-[#0E2954] border-white/5 text-neutral-100' 
          : 'bg-neutral-50/50 border-neutral-105 shadow-sm text-neutral-800'
      }`}>
        
        {/* Story copy */}
        <div className="space-y-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-pink-500 font-bold block">
            THE ALCHEMY OF PURITY
          </span>
          <h2 className={`font-serif text-3xl font-bold leading-tight ${
            isDark ? 'text-white' : 'text-neutral-900'
          }`}>
            Indulging in Rare Botanicals and Pure Essential Oils
          </h2>
          <p className={`font-sans leading-relaxed font-light text-sm sm:text-base ${
            isDark ? 'text-neutral-300' : 'text-neutral-650'
          }`}>
            Unlike mass-manufactured alcohol sprays that evaporate rapidly and mask natural radiance, our specialized concentration method revolves around pure fragrance oils (Attars) and slow-aged infusions. We harvest Damask Roses at dawn, mature premium sandalwood woodchips, and select organic materials that respond uniquely to your pulse points.
          </p>
          <p className={`font-sans leading-relaxed font-light text-sm sm:text-base ${
            isDark ? 'text-neutral-300' : 'text-neutral-650'
          }`}>
            Every bottle represents a pledge of purity—non-alcoholic formulations that bond intimately with your skin, evolving throughout the day to release multi-layered top, heart, and base notes that echo your internal vibrancy.
          </p>
          
          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className={`border p-4 rounded-xl transition-colors duration-500 ${
              isDark ? 'border-white/10 bg-[#0A1F44]' : 'border-neutral-200/60 bg-white'
            }`}>
              <span className={`block font-serif text-3xl font-bold ${isDark ? 'text-white' : 'text-neutral-900'}`}>100%</span>
              <span className="text-xs text-neutral-400 font-mono tracking-wider uppercase">Alcohol-Free Oils</span>
            </div>
            <div className={`border p-4 rounded-xl transition-colors duration-500 ${
              isDark ? 'border-white/10 bg-[#0A1F44]' : 'border-neutral-200/60 bg-white'
            }`}>
              <span className={`block font-serif text-3xl font-bold ${isDark ? 'text-white' : 'text-neutral-900'}`}>24Hr+</span>
              <span className="text-xs text-neutral-400 font-mono tracking-wider uppercase">Scent Persistence</span>
            </div>
          </div>
        </div>

        {/* Visual Brand Elements representation */}
        <div className={`relative flex justify-center items-center p-8 rounded-3xl min-h-[350px] overflow-hidden border transition-colors duration-500 ${
          isDark 
            ? 'bg-gradient-to-tr from-amber-500/10 via-pink-400/5 to-cyan-500/10 border-white/5' 
            : 'bg-gradient-to-tr from-amber-500/5 via-pink-400/5 to-cyan-500/5 border-white'
        }`}>
          <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
          
          {/* Aesthetic geometric shapes and color gradients representing Pink, Blue, Gold, and Cyan */}
          <div className="absolute top-12 left-12 w-32 h-32 rounded-full bg-pink-400/20 blur-2xl animate-pulse"></div>
          <div className="absolute bottom-12 right-12 w-36 h-36 rounded-full bg-cyan-400/20 blur-2xl animate-luxury"></div>
          <div className="absolute top-1/3 right-8 w-24 h-24 rounded-full bg-blue-500/10 blur-xl"></div>
          <div className="absolute top-1/2 left-1/3 w-28 h-28 rounded-full bg-yellow-400/15 blur-xl"></div>

          {/* Central artistic concept plaque */}
          <div className={`relative z-10 p-8 rounded-2xl shadow-xl max-w-sm text-center space-y-4 border transition-colors duration-500 ${
            isDark ? 'bg-[#0A1F44] border-white/10' : 'bg-white/90 border-neutral-100'
          }`}>
            <div className={`inline-flex p-3 rounded-full border ${
              isDark ? 'bg-neutral-900/60 border-neutral-700' : 'bg-amber-50 border-amber-200/50'
            }`}>
              <Sparkles className="h-6 w-6 animate-spin text-amber-500" style={{ animationDuration: '6s' }} />
            </div>
            <h3 className={`font-serif text-xl font-bold ${isDark ? 'text-white' : 'text-neutral-950'}`}>
              Hand-Poured Prestige
            </h3>
            <p className={`font-sans text-xs leading-relaxed ${isDark ? 'text-neutral-400' : 'text-neutral-500'}`}>
              "We measure our success not by the thousands of bottles sold, but by the confidence sparked when our unisex blends react to your warmth."
            </p>
            <div className="font-serif text-xs font-semibold text-amber-600 uppercase tracking-widest pt-2">
              — Total Lifestyle Team
            </div>
          </div>
        </div>

      </div>

      {/* Meet the Founder & C.E.O Section - Elegant Split Screen Layout */}
      <div className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center rounded-3xl border p-6 sm:p-12 shadow-sm transition-colors duration-500 ${
        isDark 
          ? 'bg-[#0E2954] border-white/5 text-neutral-150' 
          : 'bg-white border-neutral-150 shadow-sm text-neutral-800'
      }`}>
        
        {/* Left Column (5 of 12 columns): Elegant Photo Portraying Half-Display Frame */}
        <div className="lg:col-span-5 relative group overflow-hidden rounded-2xl border border-neutral-200/40 bg-neutral-950 shadow-2xl min-h-[460px] md:min-h-[500px] flex items-stretch">
          <img 
            src="https://i.ibb.co/TM561VsB/IMG-20260525-WA0145-1.jpg" 
            alt="Everest Prime - C.E.O of Total Lifestyle" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105 z-0 pointer-events-none brightness-[0.92] group-hover:brightness-[0.88] object-top"
            referrerPolicy="no-referrer"
          />
          {/* Ambient visual overlay vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/20 to-transparent z-10 pointer-events-none"></div>
          
          {/* Plaque placed inside the image */}
          <div className="absolute bottom-6 left-6 right-6 z-20 p-4 rounded-xl bg-black/50 backdrop-blur-md border border-white/10 text-white space-y-1">
            <span className="font-mono text-[9px] uppercase tracking-widest text-amber-400 font-extrabold block">Executive Leadership</span>
            <h4 className="font-serif text-lg font-bold tracking-wide">C.E.O & Visionary Founder</h4>
            <span className="font-sans text-[10px] text-neutral-350 block">Total Lifestyle Luxury Fragrances</span>
          </div>
        </div>

        {/* Right Column (7 of 12 columns): The Creator's Manifesto */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center gap-2">
            <div className="h-px w-8 bg-amber-500"></div>
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-amber-600 font-bold block">
              Founder's Creed
            </span>
          </div>
          
          <h2 className={`font-serif text-3xl sm:text-4xl font-bold leading-tight ${
            isDark ? 'text-white' : 'text-neutral-955'
          }`}>
            A Letter From Our C.E.O
          </h2>
          
          <div className="relative pl-6 border-l-2 border-amber-500/65 space-y-4">
            <Quote className="absolute -left-3 -top-3 h-8 w-8 text-amber-500/10 fill-amber-500/5 rotate-180" />
            
            <p className={`font-sans font-light text-sm sm:text-base leading-relaxed ${
              isDark ? 'text-neutral-300' : 'text-neutral-650'
            }`}>
              "Total Lifestyle is born out of a profound passion to convert scent into a wearable badge of prestige, success, and pure personal luxury. Our perfumes do not rely on aggressive synthetic chemicals; instead, they integrate directly with your body chemistry, ensuring that your scent signature remains persistently elegant and distinctively yours."
            </p>
            <p className={`font-sans font-light text-sm sm:text-base leading-relaxed ${
              isDark ? 'text-neutral-300' : 'text-neutral-650'
            }`}>
              "When you wear our carefully distilled premium perfume lines, you are not just sporting a fragrance. You are stating your commitment to excellence, declaring your exquisite standards, and carrying a legacy of master artisanal formulation."
            </p>
          </div>

          <div className={`pt-6 border-t flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${
            isDark ? 'border-neutral-800' : 'border-neutral-200/60'
          }`}>
            <div className="space-y-0.5">
              <span className={`block font-serif text-xl font-extrabold tracking-wide ${
                isDark ? 'text-white' : 'text-neutral-900'
              }`}>
                Everest Prime
              </span>
              <span className="text-xs text-neutral-500 font-mono tracking-wider uppercase block">
                Founder, Chief Executive Officer
              </span>
              <span className="text-[10px] text-amber-600 font-mono block">
                Office in Lekki, Lagos, Nigeria
              </span>
            </div>
            
            <div className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider font-extrabold self-start sm:self-center ${
              isDark ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'bg-neutral-950 text-white'
            }`}>
              Nigeria / Worldwide
            </div>
          </div>
        </div>

      </div>

      {/* Core Values / Why Choose Us */}
      <div className="space-y-8">
        <div className="text-center space-y-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-500 font-bold">
            The Golden Standard
          </span>
          <h2 className={`font-serif text-2xl sm:text-3xl font-bold ${
            isDark ? 'text-white' : 'text-neutral-900'
          }`}>
            Our Commitment to Excellence
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className={`p-6 rounded-2xl border hover:shadow-lg transition-all duration-300 space-y-4 group ${
            isDark 
              ? 'border-white/5 bg-[#0E2954] text-[#E0DDD8]' 
              : 'border-neutral-100 bg-white'
          }`}>
            <div className="h-12 w-12 rounded-xl bg-pink-950/40 border border-pink-500/20 flex items-center justify-center text-pink-400 group-hover:scale-110 transition-transform">
              <Award className="h-6 w-6" />
            </div>
            <h3 className={`font-serif text-lg font-bold ${isDark ? 'text-white' : 'text-neutral-900'}`}>
              Artisanal Designing
            </h3>
            <p className={`font-sans text-xs sm:text-sm leading-relaxed font-light ${
              isDark ? 'text-neutral-400' : 'text-neutral-505'
            }`}>
              We collaborate with world-leading niche perfumers to design timeless, classic attractions that represent your bold character.
            </p>
          </div>

          <div className={`p-6 rounded-2xl border hover:shadow-lg transition-all duration-300 space-y-4 group ${
            isDark 
              ? 'border-white/5 bg-[#0E2954] text-[#E0DDD8]' 
              : 'border-neutral-100 bg-white'
          }`}>
            <div className="h-12 w-12 rounded-xl bg-amber-950/40 border border-amber-500/20 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
              <Shield className="h-6 w-6" />
            </div>
            <h3 className={`font-serif text-lg font-bold ${isDark ? 'text-white' : 'text-neutral-900'}`}>
              Unrivaled Quality
            </h3>
            <p className={`font-sans text-xs sm:text-sm leading-relaxed font-light ${
              isDark ? 'text-neutral-400' : 'text-neutral-505'
            }`}>
              Every drop goes through rigorous testing. Only the most consistent synthetic-free oil bases represent our luxurious gift sets.
            </p>
          </div>

          <div className={`p-6 rounded-2xl border hover:shadow-lg transition-all duration-300 space-y-4 group ${
            isDark 
              ? 'border-white/5 bg-[#0E2954] text-[#E0DDD8]' 
              : 'border-neutral-100 bg-white'
          }`}>
            <div className="h-12 w-12 rounded-xl bg-cyan-950/40 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
              <Users className="h-6 w-6" />
            </div>
            <h3 className={`font-serif text-lg font-bold ${isDark ? 'text-white' : 'text-neutral-900'}`}>
              Bespoke Experiences
            </h3>
            <p className={`font-sans text-xs sm:text-sm leading-relaxed font-light ${
              isDark ? 'text-neutral-400' : 'text-neutral-505'
            }`}>
              We guide fragrance selection for weddings, special corporate event sets, and individuals seeking their eternal iconic scent signature.
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}
