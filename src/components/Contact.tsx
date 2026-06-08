/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquareCode, CheckCircle2, Copy, ExternalLink } from 'lucide-react';
import { ContactSubmission } from '../types';

interface ContactProps {
  onAddSubmission: (submission: Omit<ContactSubmission, 'id' | 'date' | 'read'>) => void;
}

export function Contact({ onAddSubmission }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [lastSubmittedData, setLastSubmittedData] = useState<{name: string; email: string; subject: string; message: string} | null>(null);
  const [copiedStatus, setCopiedStatus] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setError('Please fill in all requested fields to submit your inquiry.');
      return;
    }

    try {
      const draft = { name, email, subject, message };
      onAddSubmission(draft);
      setLastSubmittedData(draft);
      setSubmitted(true);

      // Distill beautiful, professional mail content
      const mailBody = `Hello Total Lifestyle Luxury Perfume,\n\nYou have received a new luxury consultation submission on your website from ${name}.\n\n==================================\nCONSULTATION DETAILS:\n==================================\n👤 Contact Name:  ${name}\n✉️ Sender Email:   ${email}\n📌 Topic Subject:  ${subject}\n\n📝 Detailed Inquiry:\n"${message}"\n\n==================================\nThis email has been drafted automatically. Please click "Send" inside your email client to reach total luxury.`;
      const mailtoUrl = `mailto:lifestyleluxury925@gmail.com?subject=${encodeURIComponent('[Total Luxury Consultation] ' + subject)}&body=${encodeURIComponent(mailBody)}`;
      
      // Open native email composer
      window.location.href = mailtoUrl;

      // Reset form
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setError('Unable to dispatch message. Please try again.');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      
      {/* Title Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-pink-400 font-bold">
          Bespoke Consultation
        </span>
        <h1 className="font-serif text-4xl font-bold text-white tracking-tight">
          Inquire with our Curators
        </h1>
        <p className="font-sans text-neutral-300 text-sm sm:text-base leading-relaxed font-light">
          Whether organizing custom wedding packages, ordering premium gift sets, or specifying a signature designer blend—our master curators are delighted to assist.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
        
        {/* Left Column: Premium Contact Details */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="rounded-2xl border border-white/5 bg-[#0E2954] p-6 sm:p-8 space-y-6 shadow-sm">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-white">
              The Atelier House
            </h2>
            <div className="h-[2px] w-12 bg-amber-400 rounded-full"></div>
            
            <p className="font-sans text-xs sm:text-sm text-neutral-300 leading-relaxed font-light">
              Visit our boutique showroom to experience pure oil blending firsthand under the guidance of our fragrance architects.
            </p>

            <div className="space-y-4 pt-2">
              
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 flex-shrink-0 rounded-lg bg-pink-950/40 border border-pink-500/20 text-pink-400 flex items-center justify-center">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-white">Showroom & Headquarters</h4>
                  <p className="font-sans text-xs text-neutral-305 font-light mt-0.5">
                    Lekki, Lagos, Nigeria <br />
                    Serving Luxury Fragrances - Nigeria & Worldwide
                  </p>
                </div>
              </div>

              <a href="mailto:lifestyleluxury925@gmail.com" className="flex items-start gap-4 p-2 -m-2 rounded-xl hover:bg-white/5 active:scale-[0.98] transition-all duration-350 cursor-pointer group">
                <div className="h-10 w-10 flex-shrink-0 rounded-lg bg-cyan-950/40 border border-cyan-500/20 text-cyan-450 flex items-center justify-center group-hover:scale-105 transition-all">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-white group-hover:text-cyan-400 transition-colors">Digital Inquiries</h4>
                  <p className="font-sans text-xs text-neutral-305 font-light mt-0.5">
                    lifestyleluxury925@gmail.com <br />
                    concierge@total-lifestyle-perfume.com
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-4">
                <div className="h-10 w-10 flex-shrink-0 rounded-lg bg-amber-950/40 border border-amber-500/20 text-amber-450 flex items-center justify-center">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-white">Direct Concierge</h4>
                  <p className="font-sans text-xs text-neutral-305 font-light mt-0.5">
                    Available worldwide via WhatsApp & Email <br />
                    Response within minutes
                  </p>
                </div>
              </div>

            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-neutral-400 font-mono text-[9px] uppercase tracking-wider">
              <span>Monday — Sunday</span>
              <span>10:00 AM — 8:00 PM</span>
            </div>
          </div>

          {/* Scent selector badge */}
          <div className="rounded-2xl bg-gradient-to-tr from-[#0E2954] via-[#113161] to-[#0A1F44] border border-white/5 p-6 flex items-start gap-4">
            <div className="h-10 w-10 bg-[#0A1F44] border border-white/10 rounded-lg flex items-center justify-center shadow-sm text-amber-500 animate-spin" style={{ animationDuration: '10s' }}>
              <MessageSquareCode className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <h4 className="font-serif text-sm font-bold text-white">Real-time Connection</h4>
              <p className="font-sans text-xs text-neutral-300 leading-relaxed font-light">
                Submissions dispatch directly to our administrators dashboard immediately. We respond within 4 business hours.
              </p>
            </div>
          </div>

        </div>

        {/* Right Column: Interactive Consultation Formulation Form */}
        <div className="lg:col-span-3">
          
          <div className="rounded-2xl border border-white/5 bg-[#0E2954] p-6 sm:p-8 shadow-sm space-y-6">
            
            <div className="space-y-1">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-white">
                Dispatch Your Intent
              </h2>
              <p className="font-sans text-xs text-neutral-300 font-light">
                Fill the fields below to send a secure message directly to our in-house database.
              </p>
            </div>

            {submitted && lastSubmittedData ? (
              <div className="p-6 rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-250 text-neutral-800 space-y-5 animate-fade-in text-left">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-emerald-150 border border-emerald-250 text-emerald-700 rounded-full flex items-center justify-center animate-bounce">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-emerald-900">Inquiry Prepared Successfully!</h3>
                    <p className="font-sans text-[10.5px] text-emerald-700">Message logged inside our local database.</p>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <p className="font-sans text-xs sm:text-xs leading-relaxed text-neutral-600 font-light">
                    Your inquiry details have been saved. To ensure your request is delivered directly to the curators, it will be emailed to <strong className="font-semibold text-neutral-900 border-b border-dashed border-emerald-400 pb-0.5">lifestyleluxury925@gmail.com</strong>.
                  </p>

                  <div className="p-3 bg-white/70 rounded-xl border border-emerald-150/60 font-sans text-xs space-y-1 bg-white select-all select-none">
                    <div className="flex justify-between items-center text-[9px] uppercase tracking-wider font-mono text-neutral-400 border-b pb-1.5 mb-1.5">
                      <span>Message Draft Summary</span>
                      <span className="text-emerald-600 font-bold">To: lifestyleluxury925@gmail.com</span>
                    </div>
                    <div><span className="font-mono text-[9px] uppercase text-neutral-400 select-none">From:</span> {lastSubmittedData.name} ({lastSubmittedData.email})</div>
                    <div><span className="font-mono text-[9px] uppercase text-neutral-400 select-none">Subject:</span> [Total Luxury] {lastSubmittedData.subject}</div>
                    <div className="pt-1.5 border-t border-dashed mt-1.5 italic text-neutral-500 line-clamp-2">
                       "{lastSubmittedData.message}"
                    </div>
                  </div>
                </div>

                {/* Highly intuitive interactive buttons of pure luxury */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=lifestyleluxury925@gmail.com&su=${encodeURIComponent('[Total Luxury Consultation] ' + lastSubmittedData.subject)}&body=${encodeURIComponent(
                      `Hello Total Lifestyle Luxury Perfume,\n\nYou have received a new luxury consultation submission on your website from ${lastSubmittedData.name}.\n\n==================================\nCONSULTATION DETAILS:\n==================================\n👤 Contact Name:  ${lastSubmittedData.name}\n✉️ Sender Email:   ${lastSubmittedData.email}\n📌 Topic Subject:  ${lastSubmittedData.subject}\n\n📝 Detailed Inquiry:\n"${lastSubmittedData.message}"\n\n==================================\nThis email has been drafted automatically.`
                    )}`}
                    target="_blank"
                    className="px-3.5 py-2.5 rounded-lg bg-emerald-650 text-white text-[10.5px] font-mono uppercase tracking-wider hover:bg-emerald-700 active:scale-95 transition-all text-center font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Send via Web Gmail
                  </a>

                  <button
                    onClick={() => {
                      const mailBodyText = `Hello Total Lifestyle Luxury Perfume,\n\nYou have received a new luxury consultation submission on your website from ${lastSubmittedData.name}.\n\n==================================\nCONSULTATION DETAILS:\n==================================\n👤 Contact Name:  ${lastSubmittedData.name}\n✉️ Sender Email:   ${lastSubmittedData.email}\n📌 Topic Subject:  ${lastSubmittedData.subject}\n\n📝 Detailed Inquiry:\n"${lastSubmittedData.message}"\n\n==================================\nThis email has been drafted automatically.`;
                      const copyText = `To: lifestyleluxury925@gmail.com\nSubject: [Total Luxury Consultation] ${lastSubmittedData.subject}\n\n${mailBodyText}`;
                      navigator.clipboard.writeText(copyText);
                      setCopiedStatus(true);
                      setTimeout(() => setCopiedStatus(false), 2000);
                    }}
                    className="px-3.5 py-2.5 rounded-lg border border-emerald-300 text-emerald-850 hover:bg-emerald-100/50 text-[10.5px] font-mono uppercase tracking-wider active:scale-95 transition-all font-bold flex items-center justify-center gap-1.5 cursor-pointer bg-white"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    {copiedStatus ? 'Copied Details!' : 'Copy Email Details'}
                  </button>

                  <a
                    href={`mailto:lifestyleluxury925@gmail.com?subject=${encodeURIComponent('[Total Luxury Consultation] ' + lastSubmittedData.subject)}&body=${encodeURIComponent(
                      `Hello Total Lifestyle Luxury Perfume,\n\nYou have received a new luxury consultation submission on your website from ${lastSubmittedData.name}.\n\n==================================\nCONSULTATION DETAILS:\n==================================\n👤 Contact Name:  ${lastSubmittedData.name}\n✉️ Sender Email:   ${lastSubmittedData.email}\n📌 Topic Subject:  ${lastSubmittedData.subject}\n\n📝 Detailed Inquiry:\n"${lastSubmittedData.message}"\n\n==================================\nThis email has been drafted automatically.`
                    )}`}
                    className="sm:col-span-2 px-3 py-1.5 text-[9px] uppercase tracking-wider text-neutral-450 text-center font-mono hover:text-neutral-700 transition"
                  >
                    Or trigger default mail native client app
                  </a>
                </div>

                <div className="pt-4 border-t border-emerald-250/50 flex justify-between items-center">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-3 py-1.5 rounded-lg bg-neutral-900 text-white text-[9px] font-mono tracking-wider uppercase hover:bg-neutral-800 transition"
                  >
                    ← Send another inquiry
                  </button>
                  <span className="font-mono text-[8.5px] text-neutral-400 uppercase">
                    lifestyleluxury925@gmail.com
                  </span>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {error && (
                  <div className="p-3 rounded-lg bg-red-950/40 border border-red-500/20 text-xs font-sans text-red-500 font-medium font-medium">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div className="space-y-1">
                    <label className="font-mono text-[10px] uppercase font-bold tracking-wider text-neutral-300">Your Full Name *</label>
                    <input
                      type="text"
                      className="w-full rounded-lg bg-[#0A1F44] border border-white/10 px-3.5 py-2.5 font-sans text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-pink-400 focus:border-pink-400"
                      placeholder="e.g. Jean Dupont"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>

                  {/* Email field */}
                  <div className="space-y-1">
                    <label className="font-mono text-[10px] uppercase font-bold tracking-wider text-neutral-300">Email Address *</label>
                    <input
                      type="email"
                      className="w-full rounded-lg bg-[#0A1F44] border border-white/10 px-3.5 py-2.5 font-sans text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-cyan-400 focus:border-cyan-400"
                      placeholder="e.g. jean@paris.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>

                {/* Subject field */}
                <div className="space-y-1">
                  <label className="font-mono text-[10px] uppercase font-bold tracking-wider text-neutral-300">Inquiry Subject *</label>
                  <input
                    type="text"
                    className="w-full rounded-lg bg-[#0A1F44] border border-white/10 px-3.5 py-2.5 font-sans text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500"
                    placeholder="e.g. Wholesale inquiry, Bespoke Oil Blend..."
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                  />
                </div>

                {/* Message field */}
                <div className="space-y-1">
                  <label className="font-mono text-[10px] uppercase font-bold tracking-wider text-neutral-300">Detail Your Request *</label>
                  <textarea
                    rows={5}
                    className="w-full rounded-lg bg-[#0A1F44] border border-white/10 px-3.5 py-2.5 font-sans text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-indigo-400 focus:border-indigo-400 resize-none"
                    placeholder="Explain the notes, counts, dates, or specifications of interest to you..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                {/* Submit button with Gold & Pink gradient - stunningly attractive hover styling */}
                <button
                  type="submit"
                  className="w-full py-4.5 rounded-xl bg-gradient-to-r from-pink-500 via-amber-500 to-cyan-500 text-white font-mono text-xs uppercase tracking-[0.2em] font-extrabold shadow-md hover:shadow-2xl hover:shadow-amber-500/30 hover:scale-[1.02] hover:-translate-y-0.5 active:scale-[0.99] active:translate-y-0 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer relative overflow-hidden group"
                >
                  <div className="absolute inset-0 w-full h-full bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <Send className="h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform duration-300" />
                  <span>Dispatch Consultation Inquiry</span>
                </button>

              </form>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}
