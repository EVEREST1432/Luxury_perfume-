/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  INITIAL_PRODUCTS, 
  INITIAL_SUBMISSIONS, 
  INITIAL_REVIEWS,
  PerfumeProduct, 
  ContactSubmission, 
  CustomerReview,
  PerfumeCategory,
  LuxuryColor,
  CartItem,
  SubmittedOrder
} from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutUs } from './components/AboutUs';
import { Vision } from './components/Vision';
import { Contact } from './components/Contact';
import { AdminDashboard } from './components/AdminDashboard';
import { PerfumeBottleVisual } from './components/PerfumeBottleVisual';
import { ReviewsSection } from './components/ReviewsSection';
import { LuxuriousNamesTicker } from './components/LuxuriousNamesTicker';
import { FloatingCart } from './components/FloatingCart';
import { 
  Sparkles, 
  Search, 
  Heart, 
  Volume2, 
  Box, 
  Droplets, 
  X, 
  Mail, 
  MapPin, 
  Phone, 
  Gift, 
  ShieldAlert,
  Star,
  ShoppingBag
} from 'lucide-react';

export default function App() {
  // Page virtual navigation state: 'home' | 'about' | 'vision' | 'contact' | 'admin'
  const [currentPage, setCurrentPage] = useState<'home' | 'about' | 'vision' | 'contact' | 'admin'>('home');

  // Active background theme style
  const [ambientTheme, setAmbientTheme] = useState<'alabaster' | 'obsidian' | 'rose' | 'sage'>(() => {
    const saved = localStorage.getItem('total_lifestyle_ambient_theme');
    if (saved === 'alabaster' || saved === 'obsidian' || saved === 'rose' || saved === 'sage') {
      return saved;
    }
    return 'alabaster';
  });

  const [isThemePanelOpen, setIsThemePanelOpen] = useState(false);

  // Load products & submissions from LocalStorage or fallback to initials
  const [products, setProducts] = useState<PerfumeProduct[]>(() => {
    const saved = localStorage.getItem('total_lifestyle_products');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return INITIAL_PRODUCTS;
  });

  // Client submitted orders state
  const [orders, setOrders] = useState<SubmittedOrder[]>(() => {
    const saved = localStorage.getItem('total_lifestyle_orders');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return [];
  });

  // Active shopping cart items
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('total_lifestyle_cart');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return [];
  });

  const [submissions, setSubmissions] = useState<ContactSubmission[]>(() => {
    const saved = localStorage.getItem('total_lifestyle_submissions');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return INITIAL_SUBMISSIONS;
  });

  const [isAdminUnlocked, setIsAdminUnlocked] = useState<boolean>(() => {
    const status = localStorage.getItem('total_lifestyle_admin_unlocked');
    return status === 'true';
  });

  // Home Filter categories
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showNewOnly, setShowNewOnly] = useState<boolean>(false);

  // Load reviews state
  const [reviews, setReviews] = useState<CustomerReview[]>(() => {
    const saved = localStorage.getItem('total_lifestyle_reviews');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return INITIAL_REVIEWS;
  });

  // Scent Pyramide detail Modal selected product
  const [selectedProduct, setSelectedProduct] = useState<PerfumeProduct | null>(null);

  // Sync to LocalStorage on changes
  useEffect(() => {
    localStorage.setItem('total_lifestyle_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('total_lifestyle_submissions', JSON.stringify(submissions));
  }, [submissions]);

  useEffect(() => {
    localStorage.setItem('total_lifestyle_admin_unlocked', isAdminUnlocked ? 'true' : 'false');
  }, [isAdminUnlocked]);

  useEffect(() => {
    localStorage.setItem('total_lifestyle_ambient_theme', ambientTheme);
  }, [ambientTheme]);

  useEffect(() => {
    localStorage.setItem('total_lifestyle_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('total_lifestyle_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('total_lifestyle_orders', JSON.stringify(orders));
  }, [orders]);

  // Cart Actions
  const handleAddToCart = (product: PerfumeProduct) => {
    setCart(prev => {
      const existingIdx = prev.findIndex(item => item.product.id === product.id);
      if (existingIdx > -1) {
        const copy = [...prev];
        copy[existingIdx] = {
          ...copy[existingIdx],
          quantity: copy[existingIdx].quantity + 1
        };
        return copy;
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateCartItemQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(productId);
      return;
    }
    setCart(prev => prev.map(item => item.product.id === productId ? { ...item, quantity } : item));
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleSubmitOrder = (orderDetails: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    deliveryAddress: string;
    paymentProofUrl: string;
  }) => {
    const subtotal = cart.reduce((sum, val) => sum + (val.product.price * val.quantity), 0);
    const shipping = subtotal >= 150000 ? 0 : 15000;
    const orderTotal = subtotal + shipping;

    const newOrder: SubmittedOrder = {
      id: 'order-' + Date.now().toString(),
      items: [...cart],
      totalAmount: orderTotal,
      customerName: orderDetails.customerName,
      customerEmail: orderDetails.customerEmail,
      customerPhone: orderDetails.customerPhone,
      deliveryAddress: orderDetails.deliveryAddress,
      paymentProofUrl: orderDetails.paymentProofUrl,
      status: 'Pending',
      date: new Date().toISOString(),
      referenceId: `REF-TL-${Math.floor(100000 + Math.random() * 900000)}`
    };

    setOrders(prev => [newOrder, ...prev]);
    setCart([]); // Reset Cart
  };

  const handleAddReview = (newRev: Omit<CustomerReview, 'id' | 'date' | 'verified'>) => {
    const fullReview: CustomerReview = {
      id: 'rev-' + Date.now().toString(),
      name: newRev.name,
      rating: newRev.rating,
      title: newRev.title,
      comment: newRev.comment,
      location: newRev.location || 'Nigeria',
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
      verified: true
    };
    setReviews(prev => [fullReview, ...prev]);
  };

  const handleSelectPerfumeFromTicker = (perfumeName: string) => {
    // Scroll to the perfume catalog automatically
    const catalogElement = document.getElementById('perfume-catalog');
    if (catalogElement) {
      catalogElement.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Set search query to the selected perfume name to automatically filter the listing
    setSearchQuery(perfumeName);
    
    // Reset category to 'All' to ensure the product shows up regardless of its category
    setSelectedCategory('All');
    
    // Turn off showNewOnly if it's not marked as new so they can see it
    const matchingProduct = products.find(p => p.name === perfumeName);
    if (matchingProduct && !matchingProduct.isNew) {
      setShowNewOnly(false);
    }
  };

  // Handle contact form submission
  const handleAddSubmission = (newSub: Omit<ContactSubmission, 'id' | 'date' | 'read'>) => {
    const fullSubmission: ContactSubmission = {
      id: 'sub-' + Date.now().toString(),
      name: newSub.name,
      email: newSub.email,
      subject: newSub.subject,
      message: newSub.message,
      date: new Date().toISOString(),
      read: false
    };
    setSubmissions(prev => [fullSubmission, ...prev]);
  };

  // Reset to default helper
  const handleResetToDefault = () => {
    setProducts(INITIAL_PRODUCTS);
    setSubmissions(INITIAL_SUBMISSIONS);
    setReviews(INITIAL_REVIEWS);
    localStorage.removeItem('total_lifestyle_products');
    localStorage.removeItem('total_lifestyle_submissions');
    localStorage.removeItem('total_lifestyle_reviews');
  };

  // Category tags
  const filterCategories = [
    'All',
    'Oil Perfume',
    'Body Spray',
    'Gift Set',
    'Unisex Fragrance',
    'Designer Perfume',
    'Classic Attraction'
  ];

  // Filtered Products
  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.scentProfile.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesNewArrival = !showNewOnly || p.isNew === true;
    return matchesCategory && matchesSearch && matchesNewArrival;
  });

  const unreadMessagesCount = submissions.filter(sub => !sub.read).length;

  const rootThemeClass = 'bg-[#0A1F44] text-neutral-100 selection:bg-amber-950 selection:text-amber-100';

  const isDark = true;

  return (
    <div id="app-root" className={`min-h-screen ${rootThemeClass} flex flex-col font-sans transition-all duration-700`}>
      
      {/* 1. Universal Top Banner (Minimalist Elegant) */}
      <div className="w-full bg-neutral-950 py-2.5 text-center px-4 relative overflow-hidden select-none">
        <span className="font-sans text-[10px] tracking-[0.3em] font-medium text-white/90">
          FREE NATIONWIDE BOUTIQUE SHIPPING ON ORDERS OVER ₦150,000 • CONCIERGE: +234 915 158 9100
        </span>
      </div>

      {/* 2. Responsive Navigation Menu */}
      <Navbar 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        isAdminUnlocked={isAdminUnlocked}
        unreadCount={unreadMessagesCount}
      />

      {/* 3. Render Virtualized Page Screens */}
      <main className="flex-grow">
        
        {currentPage === 'home' && (
          <div className="space-y-12 pb-16 animate-fade-in">
            {/* Hero Banner Showcase */}
            <Hero 
              onLearnMoreClick={() => setCurrentPage('about')}
              onExploreProductsClick={() => {
                const catalogElement = document.getElementById('perfume-catalog');
                if (catalogElement) {
                  catalogElement.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            />

            {/* Scrolling Luxurious Perfume Names Bar */}
            <LuxuriousNamesTicker 
              products={products} 
              onSelectPerfume={handleSelectPerfumeFromTicker}
            />

            {/* Catalog Grid Section with Custom Search Filtering */}
            <div id="perfume-catalog" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10 scroll-mt-24">
              
              {/* Filtration Headers */}
              <div className={`flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b pb-6 ${isDark ? 'border-neutral-850' : 'border-neutral-100'}`}>
                <div className="space-y-1">
                  <span className="font-mono text-xs uppercase tracking-[0.25em] text-amber-600 font-semibold block">
                    Our Collection
                  </span>
                  <h2 className={`font-serif text-3xl sm:text-4xl font-bold tracking-tight leading-none ${isDark ? 'text-white' : 'text-neutral-900'}`}>
                    Exquisite Perfume Blends
                  </h2>
                </div>

                {/* Live Scent Search Box */}
                <div className="relative max-w-xs w-full">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-neutral-400">
                    <Search className="h-4 w-4" />
                  </div>
                  <input
                    type="text"
                    className={`w-full rounded-lg border py-2 pl-9 pr-3 text-xs focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 transition-colors ${
                      isDark 
                        ? 'bg-[#181716] text-neutral-100 placeholder-neutral-500 border-neutral-800' 
                        : 'bg-white text-neutral-855 border-neutral-250 placeholder-neutral-400'
                    }`}
                    placeholder="Search note: Oud, Rose, Citrus..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  {searchQuery && (
                    <button 
                      onClick={() => setSearchQuery('')}
                      className="absolute inset-y-0 right-2 flex items-center pr-1 text-xs text-neutral-400 hover:text-neutral-900"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  )}
                </div>
              </div>

              {/* Categorization Navigation Tags */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                  {filterCategories.map((cat) => {
                    const isActive = selectedCategory === cat;
                    
                    // Style colors based on actual Category context representation
                    return (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-4.5 py-2 rounded-xl text-xs font-mono tracking-wide uppercase border transition duration-300 cursor-pointer ${
                          isActive
                            ? (isDark 
                                ? 'bg-amber-500 text-neutral-950 border-amber-500 font-extrabold shadow-[0_0_15px_rgba(245,158,11,0.25)] scale-102' 
                                : 'bg-neutral-900 text-white border-neutral-900 shadow-sm font-bold scale-102')
                            : (isDark 
                                ? 'bg-[#141312] text-neutral-400 border-neutral-800 hover:bg-neutral-800 hover:text-white' 
                                : 'bg-white text-neutral-505 border-neutral-200 hover:bg-neutral-50 hover:text-neutral-900')
                        }`}
                      >
                        {cat}s
                      </button>
                    );
                  })}
                </div>

                {/* Search query tag helper / "New products" filter toggle button */}
                <button
                  id="new-arrival-filter-toggle"
                  onClick={() => setShowNewOnly(prev => !prev)}
                  className={`px-4.5 py-2.5 rounded-xl text-xs font-mono tracking-wide uppercase border transition duration-300 cursor-pointer flex items-center justify-center gap-2 self-center sm:self-auto ${
                    showNewOnly
                      ? 'bg-amber-500 text-neutral-950 border-amber-500 font-extrabold shadow-[0_0_15px_rgba(245,158,11,0.4)] hover:bg-amber-400'
                      : 'bg-[#141312] text-neutral-400 border-neutral-800 hover:bg-neutral-800 hover:text-white'
                  }`}
                >
                  <Sparkles className={`h-3.5 w-3.5 ${showNewOnly ? 'text-neutral-950 animate-bounce' : 'text-amber-500'}`} />
                  <span>{showNewOnly ? 'Showing New Arrivals' : 'Filter New Products Only'}</span>
                </button>
              </div>

              {/* Products list grid */}
              {filteredProducts.length === 0 ? (
                <div className="p-16 text-center rounded-3xl border border-dashed border-neutral-200 bg-neutral-50/50 space-y-4">
                  <Box className="h-10 w-10 text-neutral-450 mx-auto" strokeWidth={1} />
                  <p className="font-sans text-neutral-500 text-sm">
                    No exquisite scent matches your query "<strong>{searchQuery}</strong>" in the selected category.
                  </p>
                  <button
                    onClick={() => {
                      setSelectedCategory('All');
                      setSearchQuery('');
                    }}
                    className="px-4 py-2 font-mono text-xs uppercase tracking-wider bg-neutral-900 text-white hover:bg-neutral-800 rounded-lg transition"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredProducts.map((product) => {
                    return (
                      <ProductCard 
                        key={product.id} 
                        product={product} 
                        onSelectProduct={setSelectedProduct}
                        onAddToCart={handleAddToCart}
                        ambientTheme={ambientTheme}
                      />
                    );
                  })}
                </div>
              )}

            </div>

            {/* 3.1 Luxury Customer Reviews & Testimonials Section */}
            <ReviewsSection reviews={reviews} onAddReview={handleAddReview} />
          </div>
        )}

        {currentPage === 'about' && <AboutUs ambientTheme={ambientTheme} />}
        {currentPage === 'vision' && <Vision />}
        {currentPage === 'contact' && <Contact onAddSubmission={handleAddSubmission} />}
        {currentPage === 'admin' && (
          <AdminDashboard 
            products={products}
            setProducts={setProducts}
            submissions={submissions}
            setSubmissions={setSubmissions}
            orders={orders}
            setOrders={setOrders}
            isAdminUnlocked={isAdminUnlocked}
            setIsAdminUnlocked={setIsAdminUnlocked}
            onResetToDefault={handleResetToDefault}
          />
        )}

      </main>

      {/* 4. Imperial Footnote Layout */}
      <footer className="bg-neutral-950 text-neutral-400 py-16 border-t border-neutral-850 select-none">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Branding */}
            <div className="space-y-4 col-span-1 md:col-span-1">
              <div className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-amber-500 fill-amber-500/15" />
                <span className="font-serif text-lg tracking-[0.2em] font-extrabold text-white">
                  TOTAL LIFESTYLE
                </span>
              </div>
              <p className="font-sans text-xs text-neutral-500 leading-relaxed font-light">
                Uncompromising luxury formulations, built with highly concentrated oils, classic magnetism, and couture master craft notes. Experience true fragrance longevity.
              </p>
            </div>

            {/* Sitemap Navigation */}
            <div className="space-y-4">
              <h3 className="font-mono text-[10px] uppercase font-bold tracking-widest text-neutral-200">Sitemap</h3>
              <ul className="space-y-2 text-xs font-mono font-light">
                <li><button onClick={() => setCurrentPage('home')} className="hover:text-white transition">Home Page</button></li>
                <li><button onClick={() => setCurrentPage('about')} className="hover:text-white transition">About Us</button></li>
                <li><button onClick={() => setCurrentPage('vision')} className="hover:text-white transition">Our Vision</button></li>
                <li><button onClick={() => setCurrentPage('contact')} className="hover:text-white transition">Bespoke Inquiry</button></li>
              </ul>
            </div>

            {/* Categories access shortcuts */}
            <div className="space-y-4">
              <h3 className="font-mono text-[10px] uppercase font-bold tracking-widest text-neutral-200">The Catalogues</h3>
              <ul className="space-y-2 text-xs font-mono font-light">
                <li>
                  <button 
                    onClick={() => { setSelectedCategory('Oil Perfume'); setCurrentPage('home'); }} 
                    className="hover:text-white text-left transition"
                  >
                    Concentrated Oil Perfumes
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => { setSelectedCategory('Body Spray'); setCurrentPage('home'); }} 
                    className="hover:text-white text-left transition"
                  >
                    Botanical Body Sprays
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => { setSelectedCategory('Gift Set'); setCurrentPage('home'); }} 
                    className="hover:text-white text-left transition"
                  >
                    Royalty Luxury Gift Sets
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => { setSelectedCategory('Unisex Fragrance'); setCurrentPage('home'); }} 
                    className="hover:text-white text-left transition"
                  >
                    Unisex Masterpieces
                  </button>
                </li>
              </ul>
            </div>

            {/* Foot Contact */}
            <div className="space-y-4 font-sans text-xs leading-relaxed font-light">
              <h3 className="font-mono text-[10px] uppercase font-bold tracking-widest text-neutral-200">Global Concierge</h3>
              <div className="flex items-center gap-2 text-neutral-350">
                <MapPin className="h-3.5 w-3.5 text-amber-500" />
                <span>Lekki, Lagos, Nigeria / Worldwide Delivery</span>
              </div>
              <div className="flex items-center gap-2 text-neutral-350 pl-5 text-[11px] italic">
                <span>Boutique Office: Lekki Phase 1, Lagos, Nigeria</span>
              </div>
              <a href="mailto:lifestyleluxury925@gmail.com" className="flex items-center gap-2 text-neutral-550 hover:text-white transition duration-200 cursor-pointer group">
                <Mail className="h-3.5 w-3.5 text-pink-500 group-hover:scale-110 transition-transform" />
                <span className="underline decoration-neutral-800 group-hover:decoration-pink-500 transition-colors">lifestyleluxury925@gmail.com</span>
              </a>
              <div className="flex items-center gap-2 text-neutral-555">
                <Phone className="h-3.5 w-3.5 text-cyan-500" />
                <span>+234 915 158 9100</span>
              </div>
            </div>

          </div>

          {/* Border line separator - with stunning hover-attractive social icons */}
          <div className="pt-8 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex flex-col sm:items-start items-center gap-2">
              <span className="font-mono text-[9px] text-neutral-600 block">
                © 2026 TOTAL LIFESTYLE LUXURY PERFUME. ALL RIGHTS RESERVED.
              </span>
              <div className="flex items-center gap-3">
                <span className="font-mono text-[9px] uppercase tracking-widest text-neutral-500">Discover Us:</span>
                {/* Instagram CTA */}
                <a 
                  href="https://www.instagram.com/totallifestyle_Luxury_Perfume" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2 bg-neutral-900/60 border border-neutral-800 rounded-full text-neutral-400 hover:text-pink-500 hover:border-pink-500 hover:scale-110 hover:shadow-[0_0_15px_rgba(244,114,182,0.35)] transition-all duration-300 cursor-pointer"
                  title="Follow our Instagram atelier"
                >
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                  </svg>
                </a>
                {/* TikTok CTA */}
                <a 
                  href="https://www.tiktok.com/@lifestyle.luxury71" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2 bg-neutral-900/60 border border-neutral-800 rounded-full text-neutral-400 hover:text-cyan-450 hover:border-cyan-400 hover:scale-110 hover:shadow-[0_0_15px_rgba(34,211,238,0.35)] transition-all duration-300 cursor-pointer"
                  title="Watch our TikTok creation process"
                >
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Admin Dashboard Footer Toggle icon */}
            <button
              onClick={() => {
                setCurrentPage('admin');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-wide px-3 py-1.5 rounded-lg border border-neutral-800 text-neutral-500 hover:text-white hover:border-neutral-550 transition cursor-pointer"
            >
              <ShieldAlert className="h-3.5 w-3.5 text-amber-500 animate-pulse" />
              Owner Portal access (mama123)
            </button>
          </div>

        </div>
      </footer>

      {/* Scent Pyramide interactive details Modal overlay */}
      {selectedProduct && (
        <ScentDetailModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Floating Shopping Cart Component */}
      <FloatingCart 
        cart={cart}
        onUpdateCartItemQuantity={handleUpdateCartItemQuantity}
        onRemoveFromCart={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onSubmitOrder={handleSubmitOrder}
      />



      {/* Floating WhatsApp Action Button */}
      <a
        href="https://wa.me/2349151589100?text=Hello%20Total%20Lifestyle%20Luxury%20Perfumes!%20I'm%20interested%20in%20your%20attractive%20perfume%20collection."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-[100] flex items-center justify-center p-4 bg-emerald-500 hover:bg-emerald-400 text-white rounded-full shadow-[0_8px_25px_rgba(16,185,129,0.35)] hover:shadow-[0_12px_35px_rgba(16,185,129,0.55)] border border-emerald-400/20 hover:scale-110 active:scale-95 transition-all duration-300 group cursor-pointer"
        title="Chat on WhatsApp"
        id="whatsapp-floater"
      >
        {/* Pulsing ring visual */}
        <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-25 group-hover:opacity-40 duration-1000"></span>
        
        {/* Custom luxury SVG Whatsapp icon */}
        <svg className="h-5 w-5 relative z-10" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.705 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        
        {/* Soft label text on hover */}
        <span className="absolute right-18 scale-0 group-hover:scale-100 origin-right transition-all duration-300 bg-neutral-900 border border-neutral-800 text-white font-mono text-[9px] uppercase tracking-wider px-3 py-1.5 rounded-lg whitespace-nowrap shadow-xl opacity-95">
          Converse on WhatsApp
        </span>
      </a>

    </div>
  );
}

// Inner Component: ProductCard for display grid
interface ProductCardProps {
  key?: React.Key;
  product: PerfumeProduct;
  onSelectProduct: (product: PerfumeProduct) => void;
  onAddToCart: (product: PerfumeProduct) => void;
  ambientTheme?: 'alabaster' | 'obsidian' | 'rose' | 'sage';
}

function ProductCard({ product, onSelectProduct, onAddToCart, ambientTheme = 'alabaster' }: ProductCardProps) {
  const [hovered, setHovered] = useState(false);

  const isDark = true;

  // Style tags
  const glowStyles = {
    pink: 'hover:shadow-[0_10px_35px_rgba(244,114,182,0.18)] hover:border-pink-300',
    blue: 'hover:shadow-[0_10px_35px_rgba(59,130,246,0.18)] hover:border-blue-300',
    gold: 'hover:shadow-[0_10px_35px_rgba(212,175,55,0.22)] hover:border-amber-400',
    cyan: 'hover:shadow-[0_10px_35px_rgba(6,182,212,0.18)] hover:border-cyan-300'
  }[product.primaryColor];

  const primaryTextColors = {
    pink: 'text-pink-300 bg-pink-950/40 border-pink-900/60',
    blue: 'text-blue-300 bg-blue-950/40 border-blue-900/60',
    gold: 'text-amber-405 bg-amber-950/40 border-amber-900/60',
    cyan: 'text-cyan-300 bg-cyan-950/40 border-cyan-900/60'
  }[product.primaryColor];

  const cardBgClasses = 'bg-[#0E2954] border-white/5 text-neutral-100';

  const textTitleClass = 'text-white';
  const textSubClass = 'text-neutral-350';
  const notesBgClass = 'bg-[#0A1F44]/90 border-white/10 text-neutral-250';
  const priceColorClass = 'text-amber-405 font-bold';
  const borderDividerClass = 'border-white/10';

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`rounded-2xl border p-5 shadow-sm transition-all duration-500 flex flex-col justify-between group h-full relative overflow-hidden ${cardBgClasses} ${glowStyles}`}
    >
      {/* Absolute top badge category */}
      <div className="absolute top-4 left-4 z-30 flex items-center gap-1.5 flex-wrap">
        <span className={`px-2 py-0.5 rounded-full text-[8.5px] font-mono uppercase tracking-widest font-bold border backdrop-blur-md shadow-sm ${primaryTextColors}`}>
          {product.category}
        </span>
        {product.isNew && (
          <span className="px-2 py-0.5 rounded-full text-[8.5px] font-mono uppercase tracking-widest bg-amber-505 text-neutral-950 font-extrabold border border-amber-450 shadow-[0_0_10px_rgba(245,158,11,0.5)] animate-pulse">
            NEW RELEASE
          </span>
        )}
        {!product.inStock && (
          <span className="px-2 py-0.5 rounded-full text-[8.5px] font-mono uppercase tracking-widest bg-red-50 text-red-650 font-bold border border-red-100 shadow-sm">
            Out of Stock
          </span>
        )}
      </div>

      {/* Exquisite Bottle / Real Image Hybrid Container */}
      <div className={`my-3 min-h-[220px] rounded-xl relative overflow-hidden border bg-neutral-900 flex items-center justify-center p-3 select-none ${isDark ? 'border-neutral-800' : 'border-neutral-150'}`}>
        {/* Real Product Photography Background ("Imagines to the website") */}
        <img 
          src={product.imageUrl} 
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-70w ease-out group-hover:scale-110 z-0 pointer-events-none brightness-[0.88] group-hover:brightness-[0.4]"
          referrerPolicy="no-referrer"
        />
        {/* Subtle decorative color cast overlay */}
        <div className="absolute inset-0 bg-neutral-950/20 group-hover:bg-neutral-950/65 transition-colors duration-500 z-10" />

        {/* Hover-revealed interactive digital liquid bottle model */}
        <div className="absolute inset-0 flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition-all duration-500 scale-95 group-hover:scale-100 bg-neutral-950/40 backdrop-blur-[3px] py-4">
          <PerfumeBottleVisual 
            primaryColor={product.primaryColor} 
            icon={product.icon} 
            size="md" 
            hovered={hovered} 
          />
        </div>

        {/* Instruction label overlay at the center base when idle */}
        <div className="absolute bottom-3 right-3 z-20 bg-black/50 text-white/80 font-mono text-[8.5px] uppercase tracking-wider px-2 py-1 rounded border border-white/10 opacity-80 group-hover:opacity-0 transition-opacity">
          HOVER TO DISTILL
        </div>
      </div>

      {/* Body specifications info */}
      <div className="space-y-3.5 flex-grow flex flex-col justify-between">
        
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className={`font-serif text-lg sm:text-xl font-bold truncate tracking-wide group-hover:text-amber-600 transition-colors ${textTitleClass}`}>
              {product.name}
            </h3>
            <span className={`font-mono text-xs font-bold flex-shrink-0 ${isDark ? 'text-neutral-500' : 'text-neutral-450'}`}>
              {product.volume.split(' ')[0]}
            </span>
          </div>

          <p className={`font-sans text-xs leading-relaxed font-light line-clamp-2 ${textSubClass}`}>
            {product.description}
          </p>
        </div>

        {/* Notes profile banner */}
        <div className={`p-2.5 rounded-xl border space-y-1 transition-colors ${notesBgClass}`}>
          <span className={`font-mono text-[7.5px] uppercase tracking-widest font-bold block ${isDark ? 'text-neutral-500' : 'text-neutral-450'}`}>Bouquet Character</span>
          <span className="font-sans text-xs tracking-wide font-semibold truncate block">
            {product.scentProfile}
          </span>
        </div>

        {/* Rating stars line */}
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star 
              key={i} 
              className={`h-3 w-3 ${i < product.intensity ? 'text-amber-500 fill-amber-500' : (isDark ? 'text-neutral-800' : 'text-neutral-200')}`} 
            />
          ))}
          <span className="font-mono text-[9px] text-neutral-400 ml-1.5 uppercase font-medium">Intensity {product.intensity}/5</span>
        </div>

        {/* Price & Primary Interactive Selector (Naira updated, attractive hover CTA) */}
        <div className={`pt-3 border-t flex items-center justify-between ${borderDividerClass}`}>
          <div className="flex flex-col">
            <span className={`font-mono text-[7px] uppercase tracking-widest block ${isDark ? 'text-neutral-500' : 'text-neutral-450'}`}>Investment</span>
            <span className={`font-sans text-base sm:text-lg font-bold ${priceColorClass}`}>₦{product.price.toLocaleString()}</span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={() => onSelectProduct(product)}
              className={`px-3 py-2 rounded-xl font-mono text-[9px] uppercase tracking-wider font-bold transition-all duration-300 cursor-pointer ${
                isDark 
                  ? 'bg-[#1c1b1a] border border-neutral-800 text-neutral-300 hover:bg-neutral-800 hover:text-white' 
                  : 'bg-neutral-50 border border-neutral-200 text-neutral-600 hover:bg-neutral-100'
              }`}
              title="View scent profile botanical details"
            >
              Explore
            </button>
            <button
              onClick={() => onAddToCart(product)}
              className="px-3.5 py-2 rounded-xl font-mono text-[9.5px] uppercase tracking-wider font-extrabold transition-all duration-300 hover:scale-[1.06] active:scale-[0.97] hover:shadow-md cursor-pointer bg-amber-500 hover:bg-amber-400 text-neutral-950 border border-amber-500"
              title="Add this fragrance to shopping cart"
            >
              Add To Cart
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}

// Inner Modal Component: Detailed evaluation of fragrance top, heart, and base notes
interface ScentDetailModalProps {
  product: PerfumeProduct;
  onClose: () => void;
  onAddToCart: (product: PerfumeProduct) => void;
  ambientTheme?: 'alabaster' | 'obsidian' | 'rose' | 'sage';
}

function ScentDetailModal({ product, onClose, onAddToCart, ambientTheme = 'alabaster' }: ScentDetailModalProps) {
  const isDark = true;
  
  const accentGradients = {
    pink: 'from-pink-500 via-rose-500 to-pink-600 border-pink-200',
    blue: 'from-blue-600 via-indigo-600 to-blue-700 border-blue-200',
    gold: 'from-amber-400 via-yellow-500 to-amber-600 border-yellow-200',
    cyan: 'from-cyan-500 via-teal-500 to-cyan-600 border-cyan-200'
  }[product.primaryColor];

  const categoryTones = {
    pink: 'bg-pink-950/50 text-pink-300 border-pink-900/60',
    blue: 'bg-blue-950/50 text-blue-300 border-blue-900/60',
    gold: 'bg-amber-950/50 text-amber-400 border-amber-900/60',
    cyan: 'bg-cyan-950/50 text-cyan-300 border-cyan-900/60'
  }[product.primaryColor];

  const modalBgClass = 'bg-[#0E2954] border-white/5 text-neutral-200';
  const leftColBgClass = 'bg-[#0A1F44] border-white/5';
  const titleColorClass = 'text-white';
  const subTextColorClass = 'text-neutral-350';
  const dividerBorderClass = 'border-white/10';
  const labelColorClass = 'text-neutral-100';

  return (
    <div className="fixed inset-0 z-[120] bg-neutral-950/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fade-in select-none">
      <div className={`w-full max-w-2xl rounded-3xl border shadow-2xl overflow-hidden flex flex-col md:flex-row relative ${modalBgClass}`}>
        
        {/* Absolute Exit button */}
        <button
          onClick={onClose}
          className={`absolute top-4 right-4 z-50 p-1.5 rounded-full shadow hover:scale-105 transition cursor-pointer ${
            isDark 
              ? 'bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white' 
              : 'bg-white/90 border border-neutral-200 text-neutral-500 hover:text-neutral-900'
          }`}
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left column: Render massive digital bottle */}
        <div className={`md:w-1/2 p-8 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r relative overflow-hidden ${leftColBgClass}`}>
          {/* Scent glowing orb background */}
          <div className={`absolute h-48 w-48 rounded-full opacity-10 blur-2xl top-1/4 -left-10 ${
            product.primaryColor === 'gold' ? 'bg-yellow-405' :
            product.primaryColor === 'pink' ? 'bg-pink-405' :
            product.primaryColor === 'blue' ? 'bg-blue-405' : 'bg-cyan-405'
          }`}></div>

          <div className="scale-95 md:scale-105">
            <PerfumeBottleVisual primaryColor={product.primaryColor} icon={product.icon} size="md" hovered={true} />
          </div>

          <div className="mt-6 text-center space-y-1 z-10 w-full px-4">
            <span className="font-mono text-[7px] text-neutral-400 uppercase tracking-widest block">Distillate Model</span>
            <h4 className={`font-serif text-lg font-bold truncate ${titleColorClass}`}>{product.name}</h4>
            <span className={`font-sans text-xs block ${subTextColorClass}`}>{product.volume}</span>
          </div>
        </div>

        {/* Right column: Details structure of top/heart/base notes */}
        <div className="md:w-1/2 p-6 sm:p-8 space-y-6">
          
          <div className="space-y-1.5">
            <span className={`px-2.5 py-1 rounded-full text-[8.5px] font-mono uppercase tracking-[0.2em] font-bold border ${categoryTones}`}>
              {product.category}
            </span>
            <h3 className={`font-serif text-2xl sm:text-3xl font-extrabold mt-2 ${isDark ? 'text-white' : 'text-neutral-950'}`}>
              {product.name}
            </h3>
            <p className={`font-sans text-xs sm:text-sm font-light leading-relaxed ${subTextColorClass}`}>
              {product.description}
            </p>
          </div>

          {/* Scent Pyramide breakdown */}
          <div className="space-y-3.5">
            <span className={`font-mono text-[10px] uppercase tracking-widest font-bold block border-b pb-1.5 ${labelColorClass} ${dividerBorderClass}`}>
              The Botanical Anatomy
            </span>
            
            <div className="space-y-3">
              {/* TOP NOTE */}
              <div className="flex gap-3">
                <div className={`h-8 w-8 flex-shrink-0 rounded-lg border flex flex-col items-center justify-center text-amber-500 font-mono text-[9px] font-bold ${
                  isDark ? 'bg-[#181716] border-neutral-800' : 'bg-neutral-50 border-neutral-150'
                }`}>
                  Top
                </div>
                <div>
                  <h5 className={`font-serif text-xs font-bold tracking-wide ${isDark ? 'text-neutral-100' : 'text-neutral-900'}`}>Top Note (Opening Ascent)</h5>
                  <p className={`font-sans text-[11px] italic mt-0.5 ${subTextColorClass}`}>
                    {product.notes?.top || 'Fresh Squeezed Bergamot, Wild berries'}
                  </p>
                </div>
              </div>

              {/* HEART NOTE */}
              <div className="flex gap-3">
                <div className={`h-8 w-8 flex-shrink-0 rounded-lg border flex flex-col items-center justify-center text-pink-500 font-mono text-[9px] font-bold ${
                  isDark ? 'bg-[#181716] border-neutral-800' : 'bg-neutral-50 border-neutral-150'
                }`}>
                  Core
                </div>
                <div>
                  <h5 className={`font-serif text-xs font-bold tracking-wide ${isDark ? 'text-neutral-100' : 'text-neutral-900'}`}>Heart Note (Core Statement)</h5>
                  <p className={`font-sans text-[11px] italic mt-0.5 ${subTextColorClass}`}>
                    {product.notes?.heart || 'Damask Rose Absolute, Iris, Sandalwood infusion'}
                  </p>
                </div>
              </div>

              {/* BASE NOTE */}
              <div className="flex gap-3">
                <div className={`h-8 w-8 flex-shrink-0 rounded-lg border flex flex-col items-center justify-center text-cyan-600 font-mono text-[9px] font-bold ${
                  isDark ? 'bg-[#181716] border-neutral-800' : 'bg-neutral-50 border-neutral-150'
                }`}>
                  Base
                </div>
                <div>
                  <h5 className={`font-serif text-xs font-bold tracking-wide ${isDark ? 'text-neutral-100' : 'text-neutral-900'}`}>Base Note (Eternal Shadow)</h5>
                  <p className={`font-sans text-[11px] italic mt-0.5 ${subTextColorClass}`}>
                    {product.notes?.base || 'Rich Amberwood, Madagascar Vanilla, Szechuan Patchouli'}
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Pricing and Stock Status footer */}
          <div className={`pt-4 border-t flex items-center justify-between ${dividerBorderClass}`}>
            <div>
              <span className="font-mono text-[8px] uppercase tracking-wider text-neutral-450 block">Retail Investment</span>
              <span className={`font-sans text-xl font-bold ${isDark ? 'text-amber-400' : 'text-neutral-950'}`}>₦{product.price.toLocaleString()}</span>
            </div>

            <div className="text-right">
              <span className="font-mono text-[8px] uppercase tracking-wider text-neutral-450 block">Persistence</span>
              <span className="text-xs text-amber-600 font-sans font-semibold">24hr Pure Attar Base</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 w-full pt-1">
            <button
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              className="flex-1 py-3 px-4 rounded-xl text-center font-mono text-[10px] sm:text-[11px] uppercase font-extrabold tracking-wider bg-amber-500 hover:bg-amber-400 text-neutral-950 hover:scale-[1.02] transition duration-300 cursor-pointer shadow-md flex items-center justify-center gap-2"
            >
              <ShoppingBag className="h-4 w-4" />
              ADD TO CART
            </button>
            <a
              href={`https://wa.me/2349151589100?text=${encodeURIComponent(
                `Hello Total Lifestyle! I would like to purchase:\n\n✨ Product: *${product.name}*\n📦 Category: *${product.category}*\n💧 Volume: *${product.volume}*\n💰 Investment: *₦${product.price.toLocaleString()}*\n🖼️ Reference Image: ${product.imageUrl}\n\nPlease guide me on completing my purchase!`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-3 px-4 rounded-xl text-center font-mono text-[10px] sm:text-[11px] uppercase font-bold tracking-wider bg-emerald-600 hover:bg-emerald-500 text-white hover:scale-[1.02] transition duration-300 cursor-pointer shadow-md flex items-center justify-center gap-2 border border-emerald-500"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.705 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WHATSAPP PURCHASE
            </a>
            {!product.inStock && (
              <div className="py-2.5 px-3 rounded-xl text-center font-mono text-[9px] uppercase font-bold tracking-wider bg-red-950/40 text-red-400 border border-red-900/40 flex items-center justify-center">
                Pre-order Mode
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
