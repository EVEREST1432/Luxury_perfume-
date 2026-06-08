import React, { useState } from 'react';
import { CustomerReview } from '../types';
import { Star, MessageSquarePlus, CheckCircle, Shield, Award, Sparkles, Send, X, ThumbsUp } from 'lucide-react';

interface ReviewsSectionProps {
  reviews: CustomerReview[];
  onAddReview: (review: Omit<CustomerReview, 'id' | 'date' | 'verified'>) => void;
}

export function ReviewsSection({ reviews, onAddReview }: ReviewsSectionProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [filterRating, setFilterRating] = useState<number | 'All'>('All');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) return setError('Please share your name with us.');
    if (!title.trim()) return setError('Please provide a short summary title.');
    if (!comment.trim()) return setError('Please write itemised or service feedback.');

    onAddReview({
      name: name.trim(),
      location: location.trim() || 'Nigeria',
      rating,
      title: title.trim(),
      comment: comment.trim()
    });

    setSuccess(true);
    // Reset fields
    setName('');
    setLocation('');
    setRating(5);
    setTitle('');
    setComment('');

    setTimeout(() => {
      setSuccess(false);
      setIsFormOpen(false);
    }, 2500);
  };

  const filteredReviews = filterRating === 'All' 
    ? reviews 
    : reviews.filter(r => r.rating === filterRating);

  return (
    <div id="reviews-section" className="py-16 bg-[#0E2954]/50 border-y border-white/5 relative overflow-hidden select-none">
      {/* Visual background atmospheric elements */}
      <div className="absolute top-1/3 left-10 w-96 h-96 rounded-full bg-indigo-500/5 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-5 w-80 h-80 rounded-full bg-pink-500/5 blur-3xl pointer-events-none"></div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Title Block Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b border-white/10 pb-8">
          <div className="space-y-2">
            <span className="font-mono text-[10px] tracking-[0.3em] font-extrabold uppercase text-amber-500 flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              Service Testimonies
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-white leading-none">
              Boutique Client Reviews
            </h2>
            <p className="font-sans text-neutral-350 text-xs sm:text-sm font-light max-w-xl">
              Real feedback from distinguished clients regarding smell persistence, worldwide concierge assistance, and custom presentation aesthetics.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 sm:self-end">
            <button
              onClick={() => setIsFormOpen(true)}
              className="px-5 py-3 rounded-xl font-mono text-xs uppercase tracking-wider font-extrabold bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 text-neutral-950 hover:opacity-95 hover:scale-[1.02] shadow-[0_4px_15px_rgba(245,158,11,0.25)] transition duration-300 cursor-pointer flex items-center gap-2"
            >
              <MessageSquarePlus className="h-4 w-4" />
              Write A Review
            </button>
          </div>
        </div>

        {/* Corporate Trust Badges Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-4 bg-[#0A1F44] rounded-2xl border border-white/5 p-6 shadow-md">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-wider font-bold text-white">100% Secured Attar</h4>
              <p className="text-[10px] text-neutral-400">Durable undiluted base formulas</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-500">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-wider font-bold text-white">Atelier Master Signature</h4>
              <p className="text-[10px] text-neutral-400">Created by international master artists</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-500">
              <CheckCircle className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-wider font-bold text-white">Worldwide Ingress</h4>
              <p className="text-[10px] text-neutral-400">Reliable local courier & VIP services</p>
            </div>
          </div>
        </div>

        {/* Dynamic Reviews Filtering Bar */}
        <div className="flex items-center justify-between gap-4 flex-wrap bg-[#0E2954] p-3 rounded-xl border border-white/5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 mr-2">Filter By Rating:</span>
            {(['All', 5, 4, 3] as const).map((r) => {
              const isActive = filterRating === r;
              return (
                <button
                  key={r.toString()}
                  onClick={() => setFilterRating(r)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono tracking-wider transition-all cursor-pointer ${
                    isActive 
                      ? 'bg-amber-500 text-neutral-950 font-bold shadow-md'
                      : 'bg-[#0A1F44] border border-white/10 text-neutral-350 hover:bg-white/5'
                  }`}
                >
                  {r === 'All' ? 'All Reviews' : `${r} Star`}
                </button>
              );
            })}
          </div>

          <span className="font-mono text-[10px] text-neutral-400 select-none bg-[#0A1F44] px-3 py-1 rounded-lg border border-white/5">
            Showing <strong>{filteredReviews.length}</strong> luxurious testimonies
          </span>
        </div>

        {/* Reviews Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredReviews.map((rev) => (
            <div 
              key={rev.id} 
              className="p-6 rounded-2xl border border-white/5 bg-[#0E2954]/60 backdrop-blur-md shadow-lg space-y-4 hover:border-amber-500/20 transition-all duration-300 relative group overflow-hidden"
            >
              {/* Star Rating & Verified tag */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star 
                      key={i} 
                      className={`h-3.5 w-3.5 ${i < rev.rating ? 'text-amber-500 fill-amber-500' : 'text-white/10'}`} 
                    />
                  ))}
                  <span className="font-mono text-[10px] font-bold text-amber-500 ml-2">({rev.rating}.0)</span>
                </div>

                {rev.verified && (
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono text-[8px] uppercase tracking-wider font-extrabold flex items-center gap-1">
                    <CheckCircle className="h-2.5 w-2.5" />
                    Verified Customer Purchase
                  </span>
                )}
              </div>

              {/* Title & Comment */}
              <div className="space-y-1.5">
                <h3 className="font-serif text-base sm:text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                  "{rev.title}"
                </h3>
                <p className="font-sans text-xs text-neutral-300 leading-relaxed font-light italic">
                  {rev.comment}
                </p>
              </div>

              {/* Separator */}
              <div className="border-t border-white/10 pt-3 flex items-center justify-between">
                <div>
                  <h4 className="font-serif text-xs font-bold text-white tracking-wide">{rev.name}</h4>
                  <span className="font-mono text-[9px] text-neutral-450">{rev.location || 'Boutique Patrons'}</span>
                </div>
                <div className="text-right">
                  <span className="font-mono text-[9px] text-neutral-500 block uppercase">{rev.date}</span>
                </div>
              </div>

              {/* Subtle design hover element */}
              <div className="absolute right-3 bottom-3 opacity-10 group-hover:opacity-40 transition-opacity pointer-events-none">
                <Shield className="h-10 w-10 text-neutral-500 fill-neutral-500/50" />
              </div>
            </div>
          ))}
        </div>

        {/* Modal review writing layout */}
        {isFormOpen && (
          <div className="fixed inset-0 z-[150] bg-neutral-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-fade-in select-none">
            <div className="w-full max-w-lg bg-[#0E2954] border border-white/10 rounded-2xl shadow-2xl p-6 sm:p-8 space-y-6 relative max-h-[90vh] overflow-y-auto">
              
              <button 
                onClick={() => setIsFormOpen(false)}
                className="absolute top-5 right-5 p-1.5 rounded-full border border-white/10 text-neutral-400 hover:text-white hover:bg-white/5 transition cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>

              <div className="space-y-1 text-center">
                <div className="mx-auto h-12 w-12 rounded-full bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-500 mb-2">
                  <MessageSquarePlus className="h-6 w-6" />
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">Share Your Testimony</h3>
                <p className="font-sans text-[11px] text-neutral-350 font-light max-w-xs mx-auto">
                  Your feedback helps us perfect our concentrated oils and international mail shipping protocols.
                </p>
              </div>

              {success ? (
                <div className="p-8 text-center bg-[#0A1F44] rounded-xl border border-emerald-500/20 text-emerald-400 space-y-2 animate-pulse">
                  <CheckCircle className="h-8 w-8 text-emerald-400 mx-auto" />
                  <h4 className="font-serif font-bold text-sm">Review Submitted Successfully!</h4>
                  <p className="font-mono text-[10px] text-neutral-400 uppercase tracking-widest">
                    Your testimony has been published live. Thank you!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="p-3 bg-red-950/40 border border-red-500/25 text-[11px] text-red-400 rounded-lg font-sans">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    {/* Your Name */}
                    <div className="space-y-1">
                      <label className="font-mono text-[9px] uppercase tracking-widest font-bold text-neutral-300 block">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        className="w-full bg-[#0A1F44] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500"
                        placeholder="e.g. Adebisi Kola"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>

                    {/* Location */}
                    <div className="space-y-1">
                      <label className="font-mono text-[9px] uppercase tracking-widest font-bold text-neutral-300 block">
                        Your Location
                      </label>
                      <input
                        type="text"
                        className="w-full bg-[#0A1F44] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                        placeholder="e.g. Lagos, Nigeria"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Rating Selector */}
                  <div className="space-y-1">
                    <label className="font-mono text-[9px] uppercase tracking-widest font-bold text-neutral-300 block">
                      Fragrance & Service Rating *
                    </label>
                    <div className="flex gap-2 bg-[#0A1F44] p-2.5 rounded-xl border border-white/15">
                      {[1, 2, 3, 4, 5].map((stars) => (
                        <button
                          key={stars}
                          type="button"
                          onClick={() => setRating(stars)}
                          className="p-1 hover:scale-110 active:scale-95 transition-transform"
                        >
                          <Star 
                            className={`h-6 w-6 cursor-pointer ${
                              stars <= rating 
                                ? 'text-amber-500 fill-amber-500' 
                                : 'text-neutral-600 hover:text-amber-500/60'
                            }`}
                          />
                        </button>
                      ))}
                      <span className="font-mono text-xs text-amber-500 font-bold ml-auto self-center bg-[#0E2954] px-2.5 py-1 rounded border border-white/10">
                        {rating} Star{rating > 1 ? 's' : ''} (Excellent)
                      </span>
                    </div>
                  </div>

                  {/* Review Title Summary */}
                  <div className="space-y-1">
                    <label className="font-mono text-[9px] uppercase tracking-widest font-bold text-neutral-300 block">
                      Review Title Summary *
                    </label>
                    <input
                      type="text"
                      className="w-full bg-[#0A1F44] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500"
                      placeholder="e.g. Absolute best scent durability and stellar assistance!"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                    />
                  </div>

                  {/* Comment Details */}
                  <div className="space-y-1">
                    <label className="font-mono text-[9px] uppercase tracking-widest font-bold text-neutral-300 block">
                      Your Testimony & Experience Details *
                    </label>
                    <textarea
                      rows={3}
                      className="w-full bg-[#0A1F44] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 resize-none"
                      placeholder="Detail how the longevity felt, how our team coordinated on WhatsApp, or the prestige velvet packaging aesthetics..."
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl font-mono text-xs uppercase tracking-widest font-extrabold bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 text-neutral-950 hover:shadow-lg transition flex items-center justify-center gap-2 cursor-pointer mt-2"
                  >
                    <Send className="h-4 w-4" />
                    Publish Testimony
                  </button>
                </form>
              )}

              <p className="font-mono text-[8px] text-center text-neutral-450 tracking-wider">
                TOTAL LIFESTYLE REPUTATION ASSURANCE & PRIVACY SECURED
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
