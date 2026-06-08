/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Lock, 
  Unlock, 
  Trash2, 
  Plus, 
  Edit, 
  Sparkles, 
  X, 
  Eye, 
  Volume, 
  FolderCheck, 
  ShieldCheck, 
  Check, 
  Mail, 
  RefreshCw, 
  Tag, 
  FileText,
  AlertCircle,
  Upload,
  Image,
  Link,
  CreditCard
} from 'lucide-react';
import { 
  PerfumeProduct, 
  PerfumeCategory, 
  LuxuryColor, 
  PerfumeIconType, 
  ContactSubmission,
  SubmittedOrder
} from '../types';
import { PerfumeBottleVisual } from './PerfumeBottleVisual';

interface AdminDashboardProps {
  products: PerfumeProduct[];
  setProducts: React.Dispatch<React.SetStateAction<PerfumeProduct[]>>;
  submissions: ContactSubmission[];
  setSubmissions: React.Dispatch<React.SetStateAction<ContactSubmission[]>>;
  orders?: SubmittedOrder[];
  setOrders?: React.Dispatch<React.SetStateAction<SubmittedOrder[]>>;
  isAdminUnlocked: boolean;
  setIsAdminUnlocked: (status: boolean) => void;
  onResetToDefault: () => void;
}

export function AdminDashboard({
  products,
  setProducts,
  submissions,
  setSubmissions,
  orders = [],
  setOrders = () => {},
  isAdminUnlocked,
  setIsAdminUnlocked,
  onResetToDefault
}: AdminDashboardProps) {
  
  // Dashboard right column tab switcher: 'mail' | 'orders'
  const [activeRightTab, setActiveRightTab] = useState<'mail' | 'orders'>('mail');
  
  // Modal to zoom image receipt proof
  const [selectedReceiptUrl, setSelectedReceiptUrl] = useState<string | null>(null);

  // Login State
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');

  // Editing state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form Fields
  const [name, setName] = useState('');
  const [category, setCategory] = useState<PerfumeCategory>('Oil Perfume');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState<number>(100);
  const [volume, setVolume] = useState('100ml Eau de Parfum');
  const [primaryColor, setPrimaryColor] = useState<LuxuryColor>('gold');
  const [scentProfile, setScentProfile] = useState('');
  const [icon, setIcon] = useState<PerfumeIconType>('crown');
  const [intensity, setIntensity] = useState<number>(4);
  const [inStock, setInStock] = useState(true);
  const [isNew, setIsNew] = useState(false);

  // Note notes
  const [topNote, setTopNote] = useState('');
  const [heartNote, setHeartNote] = useState('');
  const [baseNote, setBaseNote] = useState('');

  // Image Upload Fields
  const [imageUrl, setImageUrl] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [uploadMethod, setUploadMethod] = useState<'upload' | 'url'>('upload');
  
  // Ref for hidden file input button trigger
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  // Form Errors
  const [formError, setFormError] = useState('');

  // Password submission
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    if (passwordInput === 'mama123') {
      setIsAdminUnlocked(true);
      setPasswordInput('');
    } else {
      setLoginError('Invalid access passphrase. Please verify the code and re-try.');
    }
  };

  const handleLogout = () => {
    setIsAdminUnlocked(false);
  };

  // Open Form for Adding New Product
  const openAddForm = () => {
    setEditingId(null);
    setName('');
    setCategory('Oil Perfume');
    setDescription('');
    setPrice(45000);
    setVolume('100ml Eau de Parfum');
    setPrimaryColor('gold');
    setScentProfile('Rose, Sandalwood & Sweet Musk');
    setIcon('crown');
    setIntensity(4);
    setInStock(true);
    setIsNew(true);
    setTopNote('Sweet Bergamot, Pink Peppercorn');
    setHeartNote('Velvet Rose Petals, Sandalwood');
    setBaseNote('Creamy Vanilla Milk, Accord Oud');
    setImageUrl('https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&q=80&w=600');
    setUploadMethod('upload');
    setFormError('');
    setIsFormOpen(true);
  };

  // Open Form for Editing Existing Product
  const openEditForm = (product: PerfumeProduct) => {
    setEditingId(product.id);
    setName(product.name);
    setCategory(product.category);
    setDescription(product.description);
    setPrice(product.price);
    setVolume(product.volume);
    setPrimaryColor(product.primaryColor);
    setScentProfile(product.scentProfile);
    setIcon(product.icon);
    setIntensity(product.intensity);
    setInStock(product.inStock);
    setIsNew(!!product.isNew);
    setTopNote(product.notes?.top || 'Bergamot, Citrus');
    setHeartNote(product.notes?.heart || 'Jasmine, Cedarwood');
    setBaseNote(product.notes?.base || 'White Amber, Vanilla');
    setImageUrl(product.imageUrl || '');
    setUploadMethod(product.imageUrl?.startsWith('data:') ? 'upload' : 'url');
    setFormError('');
    setIsFormOpen(true);
  };

  // Delete product
  const handleDeleteProduct = (id: string) => {
    if (confirm('Are you absolutely certain you want to delete this luxurious fragrance from our listing?')) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  // Form Submission (Add/Edit)
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!name.trim()) return setFormError('Product Name is required.');
    if (!description.trim()) return setFormError('Product Description is required.');
    if (!scentProfile.trim()) return setFormError('Scent Profile is required.');
    if (!volume.trim()) return setFormError('Liquid Volume format is required.');
    if (price <= 0) return setFormError('Price must be greater than zero.');

    const notesObj = {
      top: topNote.trim() || 'Sparkling Citrus',
      heart: heartNote.trim() || 'Soft Petals',
      base: baseNote.trim() || 'Warm Woods'
    };

    if (editingId) {
      // Editing
      setProducts(prev => prev.map(p => p.id === editingId ? {
        ...p,
        name,
        category,
        description,
        price: Number(price),
        volume,
        primaryColor,
        scentProfile,
        icon,
        intensity: Number(intensity),
        inStock,
        isNew,
        imageUrl,
        notes: notesObj
      } : p));
    } else {
      // Assign an attractive premium Unsplash image corresponding to the chosen luxury primary color
      const defaultImages: Record<LuxuryColor, string> = {
        gold: 'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&q=80&w=600',
        pink: 'https://images.unsplash.com/photo-1588405748373-122b2321bc31?auto=format&fit=crop&q=80&w=600',
        blue: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&q=80&w=600',
        cyan: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=600'
      };

      // Adding New
      const newProduct: PerfumeProduct = {
        id: 'user-' + Date.now().toString(),
        name,
        category,
        description,
        price: Number(price),
        volume,
        primaryColor,
        scentProfile,
        icon,
        intensity: Number(intensity),
        inStock,
        isNew,
        imageUrl: imageUrl.trim() || defaultImages[primaryColor],
        notes: notesObj
      };
      setProducts(prev => [newProduct, ...prev]);
    }

    setIsFormOpen(false);
  };

  // Manage submissions (Messages)
  const handleToggleRead = (id: string) => {
    setSubmissions(prev => prev.map(sub => sub.id === id ? { ...sub, read: !sub.read } : sub));
  };

  const handleDeleteSubmission = (id: string) => {
    if (confirm('Delete this user message permanent?')) {
      setSubmissions(prev => prev.filter(sub => sub.id !== id));
    }
  };

  // Render Login page if not unlocked
  if (!isAdminUnlocked) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center">
        <div className="rounded-3xl border border-neutral-150 bg-white p-8 shadow-xl space-y-6">
          <div className="mx-auto h-16 w-16 bg-amber-50 rounded-full flex items-center justify-center text-amber-500 border border-amber-200">
            <Lock className="h-8 w-8 animate-pulse" />
          </div>

          <div className="space-y-2">
            <h1 className="font-serif text-3xl font-bold text-neutral-900">Atelier Suite</h1>
            <p className="font-sans text-xs text-neutral-500 font-light max-w-xs mx-auto">
              Access to Total Lifestyle product manager. Enter credentials to customize inventory.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {loginError && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs font-sans text-red-650 font-medium">
                {loginError}
              </div>
            )}

            <div className="space-y-1 text-left relative group/hint">
              <div className="flex justify-between items-center">
                <label className="font-mono text-[9px] uppercase tracking-widest font-bold text-neutral-500 block">
                  Dashboard Passphrase *
                </label>
                <span className="font-mono text-[8px] text-amber-600 uppercase opacity-40 group-hover/hint:opacity-100 transition-opacity duration-300">
                  Hover for cue
                </span>
              </div>
              <input
                type="password"
                className="w-full rounded-lg border border-neutral-250 px-4 py-3 font-sans text-xs sm:text-sm text-neutral-800 text-center tracking-widest focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 hover:border-neutral-400 transition-colors"
                placeholder="••••••••"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                autoFocus
              />
              {/* password hint revealed on hover */}
              <div className="absolute right-0 bottom-full mb-1.5 text-[9.5px] font-mono text-neutral-700 bg-neutral-50 border border-neutral-200 px-3 py-1.5 rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.06)] opacity-0 scale-95 origin-bottom-right group-hover/hint:opacity-100 group-hover/hint:scale-100 transition-all duration-300 pointer-events-none select-none z-50">
                Unlock code is: <span className="text-amber-600 font-extrabold select-all">mama123</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-neutral-950 font-mono text-xs uppercase tracking-widest font-bold text-white rounded-lg shadow-md hover:bg-neutral-850 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              <Unlock className="h-4 w-4" />
              Unlock Portal
            </button>
          </form>

          <div className="pt-4 border-t border-neutral-100 text-center">
            <span className="font-mono text-[9px] text-neutral-405 block">
              TOTAL LIFESTYLE LUXURY PERFUME INC.
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Calculate statistics
  const totalFragrances = products.length;
  const inStockCount = products.filter(p => p.inStock).length;
  const oilPerfumesCount = products.filter(p => p.category === 'Oil Perfume').length;
  const classicAttractionsCount = products.filter(p => p.category === 'Classic Attraction').length;
  const unreadMessages = submissions.filter(sub => !sub.read).length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10 animate-fade-in">
      
      {/* Header and Logout */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-neutral-100 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-600 font-bold">Admin Workspace Active</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-neutral-900 mt-1">
            Storefront Intelligence
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          {/* Reset to defaults helper button */}
          <button
            onClick={() => {
              if (confirm('This will wipe customized changes and restore the beautiful initial 6-perfume collection. Proceed?')) {
                onResetToDefault();
              }
            }}
            className="px-4 py-2 text-xs font-mono uppercase tracking-wider text-neutral-600 border border-neutral-200 rounded-lg hover:bg-neutral-50 transition flex items-center gap-1.5"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Restore Factory Defaults
          </button>

          <button
            onClick={handleLogout}
            className="px-4 py-2 text-xs font-mono uppercase tracking-wider text-white bg-red-650 rounded-lg hover:bg-red-750 transition flex items-center gap-1.5"
          >
            <Lock className="h-3.5 w-3.5" />
            Lock Portal
          </button>
        </div>
      </div>

      {/* Dashboard Statistical Panel */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 animate-fade-in">
        
        <div className="p-4 rounded-xl border border-neutral-150 bg-white space-y-1 select-none transition-all duration-300 hover:scale-[1.03] hover:shadow-md hover:border-neutral-300 md:hover:-translate-y-1 cursor-pointer">
          <span className="text-neutral-400 font-mono text-[9px] uppercase tracking-wider block">Total Fragrances</span>
          <span className="text-3xl font-serif font-bold text-neutral-900 block">{totalFragrances}</span>
          <span className="text-[10px] text-neutral-500 font-sans block bg-neutral-50 px-1.5 py-0.5 rounded w-fit">Catalog Size</span>
        </div>

        <div className="p-4 rounded-xl border border-neutral-150 bg-white space-y-1 select-none transition-all duration-300 hover:scale-[1.03] hover:shadow-md hover:border-neutral-300 md:hover:-translate-y-1 cursor-pointer">
          <span className="text-neutral-400 font-mono text-[9px] uppercase tracking-wider block">Available Now</span>
          <span className="text-3xl font-serif font-bold text-neutral-900 block">{inStockCount}</span>
          <span className="text-[10px] text-emerald-600 font-sans block bg-emerald-50 px-1.5 py-0.5 rounded w-fit">{totalFragrances - inStockCount} Out of Stock</span>
        </div>

        <div className="p-4 rounded-xl border border-neutral-150 bg-white space-y-1 transition-all duration-300 hover:scale-[1.03] hover:shadow-md hover:border-neutral-300 md:hover:-translate-y-1 cursor-pointer">
          <span className="text-neutral-400 font-mono text-[9px] uppercase tracking-wider block">Concentrated Oils</span>
          <span className="text-3xl font-serif font-bold text-neutral-900 block">{oilPerfumesCount}</span>
          <span className="text-[10px] text-pink-600 font-sans block bg-pink-50 px-1.5 py-0.5 rounded w-fit font-semibold">Pure Oils</span>
        </div>

         <div className="p-4 rounded-xl border border-neutral-150 bg-white space-y-1 select-none transition-all duration-300 hover:scale-[1.03] hover:shadow-md hover:border-neutral-300 md:hover:-translate-y-1 cursor-pointer">
          <span className="text-neutral-400 font-mono text-[9px] uppercase tracking-wider block">Classic Attraction</span>
          <span className="text-3xl font-serif font-bold text-neutral-900 block">{classicAttractionsCount}</span>
          <span className="text-[10px] text-amber-600 font-sans block bg-amber-50 px-1.5 py-0.5 rounded w-fit font-semibold">Signatures</span>
        </div>

        <div className="p-4 rounded-xl border border-amber-250 bg-amber-50/50 space-y-1 transition-all duration-300 hover:scale-[1.03] hover:shadow-md hover:border-amber-400 md:hover:-translate-y-1 cursor-pointer" onClick={() => setActiveRightTab('mail')}>
          <span className="text-neutral-550 font-mono text-[9px] uppercase tracking-wider block font-bold">Unread Mail</span>
          <span className="text-3xl font-serif font-bold text-amber-700 block">{unreadMessages}</span>
          <span className="text-[10px] text-amber-800 font-sans block bg-amber-100 px-1.5 py-0.5 rounded w-fit">{submissions.length} Total Mail</span>
        </div>

        <div className="p-4 rounded-xl border border-indigo-250 bg-indigo-50/50 space-y-1 transition-all duration-300 hover:scale-[1.03] hover:shadow-md hover:border-indigo-400 md:hover:-translate-y-1 cursor-pointer" onClick={() => setActiveRightTab('orders')}>
          <span className="text-neutral-550 font-mono text-[9px] uppercase tracking-wider block font-bold">Direct Orders</span>
          <span className="text-3xl font-serif font-bold text-indigo-700 block">{orders.length}</span>
          <span className="text-[10px] text-indigo-800 font-sans block bg-indigo-100 px-1.5 py-0.5 rounded w-fit">
            {orders.filter(o => o.status === 'Pending').length} Pending Proof
          </span>
        </div>

      </div>

      {/* Main split system: Left manages products, Right manages contact submissions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Products Manager Column */}
        <div className="lg:col-span-7 space-y-6">
          
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <h2 className="font-serif text-2xl font-bold text-neutral-950">Luxury Collection Listings</h2>
              <p className="font-sans text-xs text-neutral-500">Manage, edit settings, delete or adjust pricing parameters in real time.</p>
            </div>
            
            <button
              onClick={openAddForm}
              className="px-3.5 py-2 rounded-lg bg-indigo-650 hover:bg-indigo-755 text-white font-mono text-xs uppercase tracking-wide flex items-center gap-1 shadow transition-all active:scale-95 cursor-pointer font-bold"
            >
              <Plus className="h-4 w-4" />
              Add Perfume
            </button>
          </div>

          {/* List layout */}
          <div className="space-y-3">
            {products.length === 0 ? (
              <div className="p-8 text-center rounded-2xl border border-dashed border-neutral-200 bg-neutral-50 space-y-3">
                <AlertCircle className="h-8 w-8 text-neutral-400 mx-auto" strokeWidth={1.5} />
                <p className="font-sans text-sm text-neutral-500">No products posted on your website currently.</p>
                <button 
                  onClick={onResetToDefault}
                  className="px-3 py-1.5 rounded-lg border text-xs bg-white text-neutral-700 font-mono"
                >
                  Load Pre-formulated Products
                </button>
              </div>
            ) : (
              products.map((p) => {
                const colorBorders = {
                  pink: 'hover:border-pink-300',
                  blue: 'hover:border-blue-300',
                  gold: 'hover:border-yellow-400',
                  cyan: 'hover:border-cyan-300'
                }[p.primaryColor];

                return (
                  <div 
                    key={p.id}
                    className={`p-4 rounded-xl border border-neutral-150 bg-white shadow-sm flex items-start gap-4 transition-all duration-300 hover:scale-[1.015] hover:shadow-md cursor-pointer ${colorBorders}`}
                  >
                    {/* Small visual and actual image thumbnail group */}
                    <div className="flex-shrink-0 flex items-center gap-2">
                      <div className="bg-neutral-50 p-1.5 rounded-lg border border-neutral-100 flex items-center justify-center" title="Digital Scent Blueprint Symbol">
                        <PerfumeBottleVisual primaryColor={p.primaryColor} icon={p.icon} size="sm" />
                      </div>
                      
                      {p.imageUrl ? (
                        <div className="relative h-12 w-12 rounded-lg overflow-hidden border border-neutral-150 bg-neutral-100 group">
                          <img 
                            src={p.imageUrl} 
                            alt={p.name} 
                            className="h-full w-full object-cover" 
                            referrerPolicy="no-referrer"
                          />
                          <button
                            onClick={() => {
                              openEditForm(p);
                              // Simple scroll or focus attention to upload
                              setTimeout(() => {
                                fileInputRef.current?.scrollWithIntoView?.();
                              }, 150);
                            }}
                            className="absolute inset-0 bg-neutral-950/75 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-[8px] font-bold text-white font-mono uppercase tracking-wide transition-opacity cursor-pointer text-center"
                            title="Replace product image"
                          >
                            <Upload className="h-3 w-3 mb-0.5 text-indigo-300" />
                            Replace
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => openEditForm(p)}
                          className="h-12 w-12 rounded-lg border border-dashed border-neutral-300 hover:border-indigo-400 bg-neutral-50 hover:bg-indigo-50 flex flex-col items-center justify-center text-neutral-400 hover:text-indigo-600 transition cursor-pointer"
                          title="Add Perfume Image"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span className="text-[7px] font-mono uppercase tracking-wider">Image</span>
                        </button>
                      )}
                    </div>

                    {/* Meta info */}
                    <div className="flex-grow min-w-0 space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono text-[9px] uppercase tracking-wider bg-neutral-100 px-1.5 py-0.5 rounded text-neutral-600 font-bold">
                          {p.category}
                        </span>
                        
                        <span className={`h-2.5 w-2.5 rounded-full`} style={{ 
                          backgroundColor: {
                            pink: '#ec4899',
                            blue: '#3b82f6',
                            gold: '#eab308',
                            cyan: '#06b6d4'
                          }[p.primaryColor]
                        }}></span>

                        {!p.inStock && (
                          <span className="font-mono text-[8.5px] uppercase font-bold tracking-wider text-red-650 bg-red-50 px-1 rounded">
                            Sold Out
                          </span>
                        )}
                      </div>

                      <h3 className="font-serif text-lg font-bold text-neutral-900 leading-tight truncate">
                        {p.name}
                      </h3>

                      <p className="font-sans text-xs text-neutral-500 leading-relaxed font-light line-clamp-2">
                        {p.description}
                      </p>

                      <div className="pt-2 flex items-center gap-4 text-xs font-mono">
                        <span className="text-neutral-900 font-bold font-sans text-sm">₦{p.price.toLocaleString()}</span>
                        <span className="text-neutral-400">|</span>
                        <span className="text-neutral-500">{p.volume}</span>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex flex-col gap-1.5">
                      <button
                        onClick={() => openEditForm(p)}
                        title="Edit Item Details"
                        className="px-2 py-1.5 rounded-lg text-neutral-500 hover:text-neutral-900 hover:bg-neutral-50 border border-neutral-150 transition"
                      >
                        <Edit className="h-3.5 w-3.5" />
                      </button>

                      <button
                        onClick={() => handleDeleteProduct(p.id)}
                        title="Delete Item From Store"
                        className="px-2 py-1.5 rounded-lg text-red-500 hover:text-white hover:bg-red-500 border border-red-150 hover:border-red-600 transition"
                      >
                        <Trash2 className="h-3.5 w-3.5" strokeWidth={1.8} />
                      </button>
                    </div>

                  </div>
                );
              })
            )}
          </div>

        </div>

        {/* Submissions & Orders Column */}
        <div className="lg:col-span-5 space-y-6 bg-neutral-50/70 p-6 rounded-2xl border border-neutral-150 shadow-inner flex flex-col h-full">
          
          {/* Dual Tab bar triggers */}
          <div className="flex border-b border-neutral-200">
            <button
              onClick={() => setActiveRightTab('mail')}
              className={`flex-1 pb-3 text-center border-b-2 font-mono text-[10px] uppercase font-extrabold tracking-wider transition ${
                activeRightTab === 'mail'
                  ? 'border-amber-500 text-neutral-950'
                  : 'border-transparent text-neutral-400 hover:text-neutral-700'
              }`}
            >
              Mailbox ({submissions.length})
            </button>
            <button
              onClick={() => setActiveRightTab('orders')}
              className={`flex-1 pb-3 text-center border-b-2 font-mono text-[10px] uppercase font-extrabold tracking-wider transition ${
                activeRightTab === 'orders'
                  ? 'border-indigo-600 text-neutral-950'
                  : 'border-transparent text-neutral-400 hover:text-neutral-700'
              }`}
            >
              Orders ({orders.length})
            </button>
          </div>

          {activeRightTab === 'mail' && (
            <div className="space-y-4 animate-fade-in flex-1">
              <div className="space-y-0.5">
                <h2 className="font-serif text-xl font-bold text-neutral-950 flex items-center gap-2">
                  <Mail className="h-4.5 w-4.5 text-neutral-800" />
                  Inquiries Mailbox
                </h2>
                <p className="font-sans text-[11px] text-neutral-500">Transmissions captured from the Contact module.</p>
              </div>

              <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
                {submissions.length === 0 ? (
                  <div className="p-8 text-center rounded-xl bg-white border border-neutral-150 text-neutral-400 space-y-2">
                    <Mail className="h-6 w-6 mx-auto text-neutral-300" />
                    <p className="font-sans text-xs font-light">Inbox currently empty. No messages submitted yet.</p>
                  </div>
                ) : (
                  submissions.map((sub) => {
                    return (
                      <div 
                        key={sub.id} 
                        className={`p-4 rounded-xl border bg-white shadow-sm transition-all duration-300 hover:scale-[1.015] hover:shadow-md hover:border-black/10 space-y-3 relative cursor-pointer ${
                          sub.read 
                            ? 'border-neutral-150 opacity-90' 
                            : 'border-amber-300 bg-[#FFFDF5]'
                        }`}
                      >
                        {/* Header bar of message */}
                        <div className="flex justify-between items-start gap-4">
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <h4 className="font-serif text-sm font-bold text-neutral-900 truncate">
                                {sub.name}
                              </h4>
                              {!sub.read && (
                                <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse"></span>
                              )}
                            </div>
                            <a 
                              href={`mailto:${sub.email}`}
                              className="font-mono text-[9px] text-neutral-400 hover:text-indigo-600 font-medium truncate block"
                            >
                              {sub.email}
                            </a>
                          </div>

                          {/* Display Date formatted */}
                          <span className="font-mono text-[8.5px] text-neutral-400 select-none">
                            {new Date(sub.date).toLocaleDateString()}
                          </span>
                        </div>

                        {/* Subject */}
                        <div className="border-t border-b border-neutral-100 py-1.5 font-sans text-xs text-neutral-800">
                          <span className="font-semibold text-neutral-500 uppercase tracking-widest text-[8px] font-mono mr-1">
                            Subj:
                          </span>
                          {sub.subject}
                        </div>

                        {/* Message Body */}
                        <p className="font-sans text-xs text-neutral-600 leading-relaxed font-light whitespace-pre-wrap italic">
                          "{sub.message}"
                        </p>

                        {/* Action buttons */}
                        <div className="flex items-center justify-between pt-2 border-t border-neutral-100">
                          <button
                            onClick={() => handleToggleRead(sub.id)}
                            className={`px-2 py-1 rounded font-mono text-[9px] uppercase tracking-wider transition cursor-pointer ${
                              sub.read 
                                ? 'bg-neutral-100 text-neutral-500 hover:bg-neutral-200' 
                                : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-bold border border-emerald-200'
                            }`}
                          >
                            {sub.read ? 'Mark Unread' : 'Mark as Read'}
                          </button>

                          <button
                            onClick={() => handleDeleteSubmission(sub.id)}
                            className="text-red-500 hover:text-red-750 p-1 rounded hover:bg-red-50 transition cursor-pointer"
                            title="Delete inquiry message"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>

                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}

          {activeRightTab === 'orders' && (
            <div className="space-y-4 animate-fade-in flex-1">
              <div className="space-y-0.5">
                <h2 className="font-serif text-xl font-bold text-neutral-950 flex items-center gap-2">
                  <CreditCard className="h-4.5 w-4.5 text-[#0A1F44]" />
                  Direct Transfer Orders
                </h2>
                <p className="font-sans text-[11px] text-neutral-500">Order registrations submitted with FCMB bank transfer receipts.</p>
              </div>

              <div className="space-y-3.5 max-h-[500px] overflow-y-auto pr-1">
                {orders.length === 0 ? (
                  <div className="p-8 text-center rounded-xl bg-white border border-neutral-150 text-neutral-400 space-y-2">
                    <CreditCard className="h-6 w-6 mx-auto text-neutral-300" />
                    <p className="font-sans text-xs font-light">Registry currently empty. No orders submitted yet.</p>
                  </div>
                ) : (
                  orders.map((order) => {
                    const statusStyles = {
                      'Pending': 'bg-yellow-50 text-yellow-700 border-yellow-250',
                      'Approved': 'bg-emerald-50 text-emerald-700 border-emerald-200',
                      'Declined': 'bg-red-50 text-red-600 border-red-250'
                    }[order.status];

                    return (
                      <div 
                        key={order.id} 
                        className={`p-4 rounded-xl border bg-white shadow-sm space-y-3 relative border-neutral-150 transition-all ${
                          order.status === 'Pending' ? 'border-l-4 border-l-yellow-500' : 
                          order.status === 'Approved' ? 'border-l-4 border-l-emerald-500' : 'border-l-4 border-l-red-550'
                        }`}
                      >
                        {/* Reference header */}
                        <div className="flex items-center justify-between gap-2 border-b border-neutral-100 pb-2">
                          <div>
                            <span className="font-mono text-xs font-extrabold text-neutral-900 block">{order.referenceId}</span>
                            <span className="font-mono text-[8px] text-neutral-450 block">{new Date(order.date).toLocaleDateString()} at {new Date(order.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                          </div>

                          <span className={`px-2 py-0.5 rounded text-[8.5px] font-mono uppercase font-bold border ${statusStyles}`}>
                            {order.status}
                          </span>
                        </div>

                        {/* Customer Info Box */}
                        <div className="text-xs space-y-1 bg-neutral-50 p-2.5 rounded-lg border border-neutral-100 select-all">
                          <div>
                            <span className="font-mono text-[7.5px] text-neutral-405 uppercase font-bold mr-1.5">CLIENT:</span>
                            <span className="font-serif font-bold text-neutral-900">{order.customerName}</span>
                          </div>
                          <div>
                            <span className="font-mono text-[7.5px] text-neutral-405 uppercase font-bold mr-1.5">PHONE:</span>
                            <span className="font-mono text-[10.5px] font-semibold text-neutral-800">{order.customerPhone}</span>
                          </div>
                          <div>
                            <span className="font-mono text-[7.5px] text-neutral-405 uppercase font-bold mr-1.5">EMAIL:</span>
                            <span className="font-sans text-neutral-700">{order.customerEmail}</span>
                          </div>
                          <div className="pt-1 border-t border-neutral-200 mt-1 select-all">
                            <span className="font-mono text-[7.5px] text-neutral-405 uppercase font-bold mr-1.5">DELIVERY TO:</span>
                            <p className="font-sans text-neutral-700 leading-tight inline">{order.deliveryAddress}</p>
                          </div>
                        </div>

                        {/* Ordered Items summary list */}
                        <div className="space-y-1.5">
                          <span className="font-mono text-[8px] text-neutral-400 uppercase tracking-wider font-bold block">Purchased Bouquet</span>
                          <div className="space-y-1">
                            {order.items.map((item, idx) => (
                              <div key={idx} className="flex items-center justify-between text-xs text-neutral-700 font-sans">
                                <span className="truncate max-w-[200px]">{item.product.name} ({item.product.volume.split(' ')[0]})</span>
                                <span className="font-mono text-neutral-500 font-medium">Qty: {item.quantity}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Summary total */}
                        <div className="pt-2 border-t border-neutral-100 flex items-center justify-between">
                          <div>
                            <span className="font-mono text-[7.5px] text-neutral-400 uppercase font-bold">Paid Total</span>
                            <span className="font-sans text-sm font-extrabold text-[#0E2954] block">₦{order.totalAmount.toLocaleString()}</span>
                          </div>

                          {order.paymentProofUrl && (
                            <button
                              onClick={() => setSelectedReceiptUrl(order.paymentProofUrl || null)}
                              className="px-2.5 py-1.5 rounded-lg font-mono text-[9px] uppercase tracking-wider font-bold bg-[#0A1F44] hover:bg-[#0E2954] text-amber-500 hover:text-white transition cursor-pointer flex items-center gap-1 border border-[#0A1F44]"
                            >
                              <Eye className="h-3.5 w-3.5" />
                              View Receipt
                            </button>
                          )}
                        </div>

                        {/* Status switching & delete order */}
                        <div className="pt-2.5 border-t border-neutral-100 flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono text-[8px] uppercase tracking-wide text-neutral-400 font-bold mr-1">Status:</span>
                            
                            <button
                              onClick={() => {
                                setOrders(prev => prev.map(o => o.id === order.id ? { ...o, status: 'Approved' } : o));
                              }}
                              className={`p-1 rounded text-[8px] font-mono font-bold uppercase ${
                                order.status === 'Approved' ? 'bg-emerald-500 text-white' : 'bg-neutral-100 text-neutral-500 hover:bg-emerald-50 hover:text-emerald-600'
                              }`}
                            >
                              Approve
                            </button>

                            <button
                              onClick={() => {
                                setOrders(prev => prev.map(o => o.id === order.id ? { ...o, status: 'Declined' } : o));
                              }}
                              className={`p-1 rounded text-[8px] font-mono font-bold uppercase ${
                                order.status === 'Declined' ? 'bg-red-500 text-white' : 'bg-neutral-100 text-neutral-500 hover:bg-red-550/10 hover:text-red-500'
                              }`}
                            >
                              Decline
                            </button>
                          </div>

                          <button
                            onClick={() => {
                              if (confirm('Permanently remove this order from local storefront registry?')) {
                                setOrders(prev => prev.filter(o => o.id !== order.id));
                              }
                            }}
                            className="text-red-400 hover:text-red-750 p-1 rounded hover:bg-red-50 transition cursor-pointer"
                            title="Delete custom order record"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>

                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}

        </div>

      </div>

      {/* Expanded Receipt Viewer Portal Overlay modal */}
      {selectedReceiptUrl && (
        <div 
          className="fixed inset-0 z-[140] bg-neutral-950/80 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setSelectedReceiptUrl(null)}
        >
          <div className="bg-[#0A1F44] p-3 rounded-2xl border border-white/10 max-w-lg w-full relative animate-fade-in cursor-default" onClick={e => e.stopPropagation()}>
            <button
              onClick={() => setSelectedReceiptUrl(null)}
              className="absolute top-4 right-4 z-50 p-1.5 rounded-full bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800 transition cursor-pointer"
            >
              <X className="h-4.5 w-4.5" />
            </button>
            <div className="flex items-center gap-2 border-b border-white/5 pb-2.5 mb-2.5 select-none">
              <CreditCard className="h-4 w-4 text-amber-500" />
              <h3 className="font-serif text-sm font-semibold text-white">Client Payment Proof Receipt</h3>
            </div>
            
            <div className="aspect-[4/5] rounded-xl overflow-hidden bg-neutral-950/95 border border-white/5 flex items-center justify-center">
              <img 
                src={selectedReceiptUrl}
                alt="Direct Bank Transfer Receipt" 
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <div className="pt-2 text-center select-none">
              <span className="font-mono text-[8.5px] uppercase text-neutral-500">Total Lifestyle Concierge Ledger Verified • Click outer boundaries to close</span>
            </div>
          </div>
        </div>
      )}

      {/* Adding / Editing Modal Portal */}
      {isFormOpen && (
        <div className="fixed inset-0 z-[110] bg-neutral-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
          <div className="xl:py-8 my-auto w-full max-w-2xl bg-white rounded-2xl border border-neutral-200 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="p-5 border-b border-neutral-100 flex items-center justify-between bg-neutral-50/50">
              <div className="flex items-center gap-2">
                <span className="p-1.5 bg-indigo-50 text-indigo-600 rounded">
                  <Sparkles className="h-4 w-4" />
                </span>
                <h3 className="font-serif text-xl font-bold text-neutral-900">
                  {editingId ? 'Edit Scent Formulation' : 'Design New Fragrance'}
                </h3>
              </div>
              <button 
                onClick={() => setIsFormOpen(false)}
                className="p-1 rounded-full text-neutral-400 hover:bg-neutral-100 transition"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Scroll area */}
            <div className="p-6 overflow-y-auto space-y-6 flex-grow">
              
              <form onSubmit={handleSaveProduct} className="space-y-4">
                
                {formError && (
                  <div className="p-3 bg-red-50 border border-red-200 text-xs text-red-650 font-sans font-medium rounded-lg">
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1">
                    <label className="font-mono text-[9px] uppercase tracking-wider font-bold text-neutral-600">Scent Label/Name *</label>
                    <input
                      type="text"
                      className="w-full rounded-lg border border-neutral-250 px-3 py-2 font-sans text-xs text-neutral-800 focus:outline-none focus:ring-1 focus:ring-indigo-400"
                      placeholder="e.g. Amber Mystic"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>

                  {/* Category Selection explicitly */}
                  <div className="space-y-1">
                    <label className="font-mono text-[9px] uppercase tracking-wider font-bold text-neutral-600">Collection Category *</label>
                    <select
                      className="w-full rounded-lg border border-neutral-250 px-3 py-2 font-sans text-xs text-neutral-800 bg-white focus:outline-none focus:ring-1 focus:ring-indigo-400 h-9.5"
                      value={category}
                      onChange={(e) => setCategory(e.target.value as PerfumeCategory)}
                    >
                      <option value="Oil Perfume">Oil Perfume</option>
                      <option value="Body Spray">Body Spray</option>
                      <option value="Gift Set">Gift Set</option>
                      <option value="Unisex Fragrance">Unisex Fragrance</option>
                      <option value="Designer Perfume">Designer Perfume</option>
                      <option value="Classic Attraction">Classic Attraction</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Price */}
                  <div className="space-y-1">
                    <label className="font-mono text-[9px] uppercase tracking-wider font-bold text-neutral-600">Price (Naira ₦) *</label>
                    <input
                      type="number"
                      className="w-full rounded-lg border border-neutral-250 px-3 py-2 font-sans text-xs text-neutral-800 focus:outline-none focus:ring-1 focus:ring-indigo-400"
                      placeholder="e.g. 45000"
                      value={price || ''}
                      onChange={(e) => setPrice(Number(e.target.value))}
                    />
                  </div>

                  {/* Volume packaging */}
                  <div className="space-y-1">
                    <label className="font-mono text-[9px] uppercase tracking-wider font-bold text-neutral-600">Bottle / Volume Size *</label>
                    <input
                      type="text"
                      className="w-full rounded-lg border border-neutral-250 px-3 py-2 font-sans text-xs text-neutral-800 focus:outline-none focus:ring-1 focus:ring-indigo-400"
                      placeholder="e.g. 100ml EDP"
                      value={volume}
                      onChange={(e) => setVolume(e.target.value)}
                    />
                  </div>

                  {/* Scent Profile summary */}
                  <div className="space-y-1">
                    <label className="font-mono text-[9px] uppercase tracking-wider font-bold text-neutral-600">Main Scent Profile *</label>
                    <input
                      type="text"
                      className="w-full rounded-lg border border-neutral-250 px-3 py-2 font-sans text-xs text-neutral-800 focus:outline-none focus:ring-1 focus:ring-indigo-400"
                      placeholder="e.g. Vanilla, Oud & Caramel"
                      value={scentProfile}
                      onChange={(e) => setScentProfile(e.target.value)}
                    />
                  </div>
                </div>

                {/* Real-time Portrait/Image Upload Inspection with Drag-and-Drop and Custom Presets */}
                <div className="p-4 rounded-xl border border-neutral-150 bg-neutral-50/55 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-2 border-b border-neutral-200/60 font-sans">
                    <div className="space-y-0.5">
                      <span className="font-mono text-[10px] uppercase tracking-widest font-bold text-neutral-700 flex items-center gap-1.5">
                        <Image className="h-3.5 w-3.5 text-amber-500 animate-pulse" />
                        Signature Product Photography *
                      </span>
                      <p className="text-[9.5px] text-neutral-450">
                        Inspect and upload your authentic product photography before publishing.
                      </p>
                    </div>

                    {/* Method Tabs */}
                    <div className="flex rounded-lg bg-neutral-200 p-0.5 text-xs font-mono self-start sm:self-center">
                      <button
                        type="button"
                        onClick={() => setUploadMethod('upload')}
                        className={`px-2.5 py-1 rounded-md transition-all flex items-center gap-1 cursor-pointer ${
                          uploadMethod === 'upload'
                            ? 'bg-white text-neutral-900 font-bold shadow-sm'
                            : 'text-neutral-500 hover:text-neutral-900'
                        }`}
                      >
                        <Upload className="h-3 w-3" />
                        File Upload
                      </button>
                      <button
                        type="button"
                        onClick={() => setUploadMethod('url')}
                        className={`px-2.5 py-1 rounded-md transition-all flex items-center gap-1 cursor-pointer ${
                          uploadMethod === 'url'
                            ? 'bg-white text-neutral-900 font-bold shadow-sm'
                            : 'text-neutral-500 hover:text-neutral-900'
                        }`}
                      >
                        <Link className="h-3 w-3" />
                        Web URL
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                    {/* Method Content */}
                    <div className="md:col-span-8">
                      {uploadMethod === 'upload' ? (
                        <div
                          onDragOver={(e) => {
                            e.preventDefault();
                            setIsDragging(true);
                          }}
                          onDragLeave={() => setIsDragging(false)}
                          onDrop={(e) => {
                            e.preventDefault();
                            setIsDragging(false);
                            const file = e.dataTransfer.files?.[0];
                            if (file) {
                              const reader = new FileReader();
                              reader.onload = (event) => {
                                if (event.target?.result) {
                                  setImageUrl(event.target.result as string);
                                }
                              };
                              reader.readAsDataURL(file);
                            }
                          }}
                          className={`border-2 border-dashed rounded-xl p-5 text-center transition-all relative flex flex-col items-center justify-center gap-2 select-none min-h-[120px] ${
                            isDragging
                              ? 'border-indigo-500 bg-indigo-50/40'
                              : 'border-neutral-250 bg-white hover:border-neutral-405'
                          }`}
                        >
                          <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                const reader = new FileReader();
                                reader.onload = (event) => {
                                  if (event.target?.result) {
                                    setImageUrl(event.target.result as string);
                                  }
                                };
                                reader.readAsDataURL(file);
                              }
                            }}
                          />
                          <div className="mx-auto h-8 w-8 text-neutral-400 bg-neutral-100 rounded-full flex items-center justify-center border border-neutral-200">
                            <Upload className="h-4 w-4 text-indigo-650" />
                          </div>
                          <div className="space-y-1.5 z-10">
                            <button
                              type="button"
                              onClick={() => fileInputRef.current?.click()}
                              className="px-4 py-2 rounded-lg bg-indigo-650 hover:bg-indigo-755 text-white font-mono text-[9.5px] uppercase tracking-wider font-extrabold shadow-md hover:scale-[1.03] active:scale-95 transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 mx-auto"
                            >
                              <Upload className="h-3 w-3" />
                              Upload Product Image to Inspect
                            </button>
                            <p className="font-sans text-[10.5px] text-neutral-500">
                              or drag & drop your image file here
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <label className="font-mono text-[9px] uppercase tracking-wider font-bold text-neutral-500 block">
                            Direct Image Web URL *
                          </label>
                          <div className="relative">
                            <input
                              type="url"
                              className="w-full rounded-lg border border-neutral-250 pl-3 pr-24 py-2 font-sans text-xs text-neutral-800 focus:outline-none focus:ring-1 focus:ring-indigo-400"
                              placeholder="e.g. https://images.unsplash.com/photo-..."
                              value={imageUrl}
                              onChange={(e) => setImageUrl(e.target.value)}
                            />
                            <button
                              type="button"
                              onClick={() => setImageUrl('https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&q=80&w=600')}
                              className="absolute right-1 text-[8.5px] top-[4px] font-mono tracking-wide px-2 py-1 bg-neutral-950 text-white rounded hover:bg-neutral-800"
                            >
                              Luxury Presets
                            </button>
                          </div>
                          <span className="text-[9.5px] font-sans text-neutral-400 block font-light leading-relaxed">
                            Specify an Unsplash, ImgBB, or social storage image URL address.
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Pre-publication Inspection Sandbox */}
                    <div className="md:col-span-4 flex flex-col items-center justify-center p-3.5 bg-neutral-50/50 border border-neutral-200 rounded-xl space-y-2.5 min-h-[120px]">
                      <span className="font-mono text-[8.5px] uppercase tracking-wider text-neutral-450 font-bold block">
                        Inspection Preview
                      </span>
                      {imageUrl ? (
                        <div className="relative h-18 w-18 rounded-lg overflow-hidden border border-neutral-250 group bg-neutral-900 shadow-md">
                          <img
                            src={imageUrl}
                            alt="Pre-publication verification preview"
                            className="h-full w-full object-cover transition-all group-hover:scale-110"
                            referrerPolicy="no-referrer"
                          />
                          {/* Hover Overlay featuring standard Replace or Remove choices */}
                          <div className="absolute inset-0 bg-neutral-950/85 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center gap-1.5 transition-opacity duration-200">
                            <button
                              type="button"
                              onClick={() => fileInputRef.current?.click()}
                              className="px-1.5 py-0.5 rounded bg-indigo-600 hover:bg-indigo-700 text-white font-mono text-[8px] uppercase font-extrabold cursor-pointer"
                              title="Replace picture"
                            >
                              Replace
                            </button>
                            <button
                              type="button"
                              onClick={() => setImageUrl('')}
                              className="px-1.5 py-0.5 rounded bg-red-650 hover:bg-red-750 text-white font-mono text-[8px] uppercase font-extrabold cursor-pointer"
                              title="Remove picture"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="h-16 w-16 rounded-lg bg-white border border-dashed border-neutral-305 flex flex-col items-center justify-center text-neutral-300">
                          <Image className="h-5 w-5 stroke-1" />
                        </div>
                      )}
                      
                      <div className="flex flex-col items-center gap-1.5">
                        <span className="font-sans text-[8.5px] text-center text-emerald-600 font-extrabold uppercase tracking-wider block bg-emerald-50 px-1.5 py-0.5 rounded">
                          {imageUrl ? 'Picture READY' : 'No Picture Loaded'}
                        </span>
                        
                        {imageUrl && (
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="font-mono text-[8px] text-indigo-650 hover:text-indigo-800 underline uppercase tracking-wider cursor-pointer"
                          >
                            Replace Image
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Scent description */}
                <div className="space-y-1">
                  <label className="font-mono text-[9px] uppercase tracking-wider font-bold text-neutral-600">Fragrance Narrative Description *</label>
                  <textarea
                    rows={3}
                    className="w-full rounded-lg border border-neutral-250 px-3 py-2 font-sans text-xs text-neutral-800 focus:outline-none focus:ring-1 focus:ring-indigo-400 resize-none"
                    placeholder="Describe how the fragrance behaves, whom it represents, and what vibe it exudes..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>

                {/* Luxury Visual Customization without random imagery */}
                <div className="p-4 rounded-xl border border-neutral-150 bg-neutral-50/50 space-y-4">
                  <div className="flex items-center gap-1.5 pb-2 border-b border-neutral-200/50">
                    <span className="font-mono text-[10px] uppercase tracking-widest font-bold text-neutral-700">Digital Bottle Blueprint Settings</span>
                    <span className="text-[9px] text-neutral-500 font-sans italic">(Determines bottle aesthetics)</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Color selection mapping */}
                    <div className="space-y-2">
                      <label className="font-mono text-[9px] uppercase font-bold text-neutral-600 block">Liquid Theme & Core Glow *</label>
                      <div className="flex gap-3">
                        {(['pink', 'blue', 'gold', 'cyan'] as LuxuryColor[]).map((col) => {
                          const bgHex = {
                            pink: 'bg-pink-500 ring-pink-300',
                            blue: 'bg-blue-500 ring-blue-300',
                            gold: 'bg-yellow-500 ring-yellow-300',
                            cyan: 'bg-cyan-500 ring-cyan-300'
                          }[col];
                          
                          return (
                            <button
                              key={col}
                              type="button"
                              onClick={() => setPrimaryColor(col)}
                              className={`h-7 w-7 rounded-full ${bgHex} transition border-2 flex items-center justify-center cursor-pointer ${
                                primaryColor === col 
                                  ? 'ring-4 scale-110 border-white' 
                                  : 'border-transparent hover:scale-105'
                              }`}
                            >
                              {primaryColor === col && <Check className="h-3.5 w-3.5 text-white" />}
                            </button>
                          );
                        })}
                      </div>
                      <span className="text-[9.5px] font-sans text-neutral-400 block mt-1 uppercase font-mono tracking-wide">
                        Selected: {primaryColor} glow
                      </span>
                    </div>

                    {/* Icon configuration */}
                    <div className="space-y-1.5">
                      <label className="font-mono text-[9px] uppercase font-bold text-neutral-600 block">Label Crest Emblem *</label>
                      <div className="grid grid-cols-4 gap-2">
                        {(['flower', 'sparkles', 'droplet', 'flame', 'crown', 'gift', 'wind', 'heart'] as PerfumeIconType[]).map((ic) => {
                          const isSelected = icon === ic;
                          return (
                            <button
                              key={ic}
                              type="button"
                              onClick={() => setIcon(ic)}
                              className={`py-1.5 capitalize rounded-md border text-[10px] tracking-wide font-mono transition cursor-pointer ${
                                isSelected 
                                  ? 'bg-neutral-900 border-neutral-900 text-white font-bold' 
                                  : 'bg-white border-neutral-200 text-neutral-600 hover:bg-neutral-50'
                              }`}
                            >
                              {ic}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Bottle Realtime Preview Panel */}
                  <div className="border border-neutral-100 bg-white rounded-xl p-4 flex flex-col sm:flex-row items-center justify-center gap-6">
                    <div className="text-center sm:text-left space-y-1">
                      <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-400 block">Atelier Preview</span>
                      <h4 className="font-serif text-sm font-bold text-neutral-950">Dynamic Fluid Structure</h4>
                      <p className="font-sans text-[11px] text-neutral-500 leading-relaxed font-light">
                        This vector renders live on the catalog cards using pure CSS properties!
                      </p>
                    </div>
                    <div className="scale-75 h-36 flex items-center justify-center">
                      <PerfumeBottleVisual primaryColor={primaryColor} icon={icon} size="sm" hovered={true} />
                    </div>
                  </div>
                </div>

                {/* Scent intensity and Availability */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  
                  {/* Scent Intensity */}
                  <div className="space-y-1">
                    <label className="font-mono text-[9px] uppercase tracking-wider font-bold text-neutral-600">Fragrance Intensity (1-5 stars) *</label>
                    <input
                      type="range"
                      min={1}
                      max={5}
                      step={1}
                      className="w-full accent-neutral-950 cursor-pointer"
                      value={intensity}
                      onChange={(e) => setIntensity(Number(e.target.value))}
                    />
                    <div className="flex justify-between font-mono text-[9px] text-neutral-400 px-1">
                      <span>Light (1)</span>
                      <span className="font-bold text-neutral-700">Level {intensity}</span>
                      <span>Intense (5)</span>
                    </div>
                  </div>

                  {/* Stock toggle and New toggle */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-center gap-3 bg-neutral-50 px-4 rounded-xl border border-neutral-150 py-3.5">
                      <input
                        type="checkbox"
                        id="inStockAdmin"
                        className="h-4.5 w-4.5 rounded border-neutral-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                        checked={inStock}
                        onChange={(e) => setInStock(e.target.checked)}
                      />
                      <label htmlFor="inStockAdmin" className="font-serif text-xs font-bold text-neutral-800 cursor-pointer select-none">
                        In-Stock and Ready to Ship
                      </label>
                    </div>

                    <div className="flex items-center gap-3 bg-neutral-50 px-4 rounded-xl border border-neutral-150 py-3.5">
                      <input
                        type="checkbox"
                        id="isNewAdmin"
                        className="h-4.5 w-4.5 rounded border-neutral-300 text-amber-600 focus:ring-amber-500 cursor-pointer"
                        checked={isNew}
                        onChange={(e) => setIsNew(e.target.checked)}
                      />
                      <label htmlFor="isNewAdmin" className="font-serif text-xs font-bold text-neutral-800 cursor-pointer select-none">
                        Mark as "New Arrival" Listing
                      </label>
                    </div>
                  </div>

                </div>

                {/* Fragrance Scent Notes structure */}
                <div className="space-y-2 border-t border-neutral-100 pt-4">
                  <span className="font-mono text-[10px] uppercase tracking-widest font-bold text-neutral-700 block">Couture Perfume Scent Notes pyramide</span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="space-y-1">
                      <span className="text-[9px] text-neutral-500 uppercase tracking-widest font-mono font-semibold block">Top Notes (First 15m)</span>
                      <input
                        type="text"
                        className="w-full rounded-lg border border-neutral-250 px-3 py-1.5 font-sans text-xs focus:outline-none focus:ring-1 focus:ring-indigo-400"
                        placeholder="e.g. Citrus, Pear"
                        value={topNote}
                        onChange={(e) => setTopNote(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[9px] text-neutral-500 uppercase tracking-widest font-mono font-semibold block">Heart Notes (3-4 hours)</span>
                      <input
                        type="text"
                        className="w-full rounded-lg border border-neutral-250 px-3 py-1.5 font-sans text-xs focus:outline-none focus:ring-1 focus:ring-indigo-400"
                        placeholder="e.g. Jasmine, Lavender"
                        value={heartNote}
                        onChange={(e) => setHeartNote(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[9px] text-neutral-500 uppercase tracking-widest font-mono font-semibold block">Base Notes (Subsequent days)</span>
                      <input
                        type="text"
                        className="w-full rounded-lg border border-neutral-250 px-3 py-1.5 font-sans text-xs focus:outline-none focus:ring-1 focus:ring-indigo-400"
                        placeholder="e.g. Vanilla, Oakwood"
                        value={baseNote}
                        onChange={(e) => setBaseNote(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                {/* Form controls save */}
                <div className="pt-4 border-t border-neutral-100 flex justify-end gap-3.5">
                  <button
                    type="button"
                    onClick={() => setIsFormOpen(false)}
                    className="px-4 py-2 border border-neutral-200 hover:bg-neutral-50 text-neutral-500 rounded-lg text-xs font-mono uppercase tracking-wider transition"
                  >
                    Discard Changes
                  </button>

                  <button
                    type="submit"
                    className="px-6 py-2 bg-neutral-950 text-white hover:bg-neutral-850 rounded-lg text-xs font-mono uppercase tracking-widest font-bold shadow-md transition"
                  >
                    Save & Publish Listing
                  </button>
                </div>

              </form>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
