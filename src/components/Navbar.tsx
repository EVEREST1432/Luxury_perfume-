/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShieldAlert, Menu, X, Sparkles, Heart } from 'lucide-react';

interface NavbarProps {
  currentPage: 'home' | 'about' | 'vision' | 'contact' | 'admin';
  setCurrentPage: (page: 'home' | 'about' | 'vision' | 'contact' | 'admin') => void;
  isAdminUnlocked: boolean;
  unreadCount: number;
}

export function Navbar({ 
  currentPage, 
  setCurrentPage, 
  isAdminUnlocked,
  unreadCount 
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Elegant navigation links
  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'vision', label: 'Our Vision' },
    { id: 'contact', label: 'Contact' },
  ] as const;

  return (
    <nav className="sticky top-0 z-[100] w-full border-b border-white/5 bg-[#0A1F44]/90 backdrop-blur-[12px] shadow-sm transition-all duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          
          {/* Logo / Brand Header */}
          <div 
            onClick={() => setCurrentPage('home')}
            className="flex cursor-pointer items-center gap-2 group"
          >
            <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-amber-300 via-pink-400 to-indigo-500 p-[2px] shadow-sm group-hover:scale-105 transition-transform duration-300">
              <div className="flex h-full w-full items-center justify-center rounded-full bg-[#0A1F44]">
                <Heart className="h-5 w-5 text-amber-500 animate-pulse fill-amber-500/10" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg font-bold tracking-[0.15em] text-white sm:text-xl md:tracking-[0.25em]">
                TOTAL LIFESTYLE
              </span>
              <span className="font-sans text-[9px] font-semibold tracking-[0.4em] text-amber-600 uppercase">
                Luxury Perfume
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:gap-8">
            <div className="flex space-x-6">
              {navLinks.map((link) => {
                const isActive = currentPage === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => {
                      setCurrentPage(link.id);
                      setIsOpen(false);
                    }}
                    className={`relative font-sans text-sm tracking-wider uppercase transition-colors duration-300 py-2 ${
                      isActive 
                        ? 'font-semibold text-white' 
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-1/4 right-1/4 h-[2px] bg-gradient-to-r from-pink-400 via-amber-400 to-cyan-400 rounded-full"></span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="h-6 w-[1px] bg-white/10"></div>

            {/* Admin Dashboard Entry Icon Button (Lock symbol) */}
            <button
              onClick={() => setCurrentPage('admin')}
              title={isAdminUnlocked ? "Manage Store Dashboard" : "Unlock Admin Dashboard"}
              className={`relative flex items-center justify-center h-10 w-10 rounded-full border transition-all duration-300 ${
                currentPage === 'admin'
                  ? 'bg-amber-500 text-white border-amber-600 shadow-glow shadow-amber-500/20'
                  : isAdminUnlocked
                    ? 'bg-amber-950/40 border-amber-500/30 text-amber-500 hover:bg-amber-950/80 hover:scale-105'
                    : 'bg-[#0E2954] border-white/10 text-neutral-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <ShieldAlert className="h-5 w-5" strokeWidth={1.8} />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-red-550 text-[9px] font-bold text-white leading-none scale-90 shadow-md">
                  {unreadCount}
                </span>
              )}
              {isAdminUnlocked && (
                <span className="absolute -bottom-1 -right-1 flex h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-[#0A1F44]"></span>
              )}
            </button>
          </div>

          {/* Mobile Right Controls - Admin Icon and Burger */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={() => {
                setCurrentPage('admin');
                setIsOpen(false);
              }}
              className={`relative flex items-center justify-center h-9 w-9 rounded-full border ${
                currentPage === 'admin'
                  ? 'bg-amber-500 text-white border-amber-600'
                  : 'bg-[#0E2954] border-white/10 text-neutral-300'
              }`}
            >
              <ShieldAlert className="h-4.5 w-4.5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[8px] font-bold text-white">
                  {unreadCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-lg p-2 text-neutral-300 hover:bg-white/5 hover:text-white focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="border-t border-white/5 bg-[#0A1F44] px-4 py-3 md:hidden space-y-2 animate-fade-in">
          {navLinks.map((link) => {
            const isActive = currentPage === link.id;
            return (
              <button
                key={link.id}
                onClick={() => {
                  setCurrentPage(link.id);
                  setIsOpen(false);
                }}
                className={`block w-full rounded-lg px-4 py-3 text-left font-sans text-[13px] tracking-wider uppercase font-medium transition-colors ${
                  isActive 
                    ? 'bg-amber-950/40 text-amber-400 border border-amber-500/20' 
                    : 'text-neutral-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </div>
      )}
    </nav>
  );
}
