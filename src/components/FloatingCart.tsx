import React, { useState, useRef } from 'react';
import { 
  ShoppingBag, 
  X, 
  Plus, 
  Minus, 
  Trash2, 
  CreditCard, 
  Copy, 
  Check, 
  Upload, 
  FileText, 
  ArrowLeft, 
  Sparkles, 
  Compass, 
  Clock, 
  AlertCircle 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem, PerfumeProduct, SubmittedOrder } from '../types';

interface FloatingCartProps {
  cart: CartItem[];
  onUpdateCartItemQuantity: (productId: string, quantity: number) => void;
  onRemoveFromCart: (productId: string) => void;
  onClearCart: () => void;
  onSubmitOrder: (orderDetails: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    deliveryAddress: string;
    paymentProofUrl: string;
  }) => void;
}

export function FloatingCart({
  cart,
  onUpdateCartItemQuantity,
  onRemoveFromCart,
  onClearCart,
  onSubmitOrder
}: FloatingCartProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  
  // Checkout Form Fields
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [paymentProofUrl, setPaymentProofUrl] = useState('');
  const [paymentProofName, setPaymentProofName] = useState('');
  
  // States for UX indicators
  const [copiedAccount, setCopiedAccount] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastRefId, setLastRefId] = useState('');
  const [formError, setFormError] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Constants
  const BANK_ACCOUNT_NAME = "Total Lifestyle Ventures";
  const BANK_NAME = "FCMB";
  const BANK_ACCOUNT_NUMBER = "5543699015";

  // Calculate stats
  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  // Copy bank number logic
  const handleCopyAccount = () => {
    navigator.clipboard.writeText(BANK_ACCOUNT_NUMBER);
    setCopiedAccount(true);
    setTimeout(() => setCopiedAccount(false), 2000);
  };

  // Drag and Drop Logic
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setFormError('Only high-resolution image files (receipts/screens) are permitted.');
      return;
    }
    
    setPaymentProofName(file.name);
    setFormError('');

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setPaymentProofUrl(event.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleTriggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  // Submit Order Logic
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!customerName.trim() || !customerEmail.trim() || !customerPhone.trim() || !deliveryAddress.trim()) {
      setFormError('Please fulfill all contact parameters completely.');
      return;
    }

    if (!paymentProofUrl) {
      setFormError('Please upload proof of bank transfer to FCMB (Required).');
      return;
    }

    setIsSubmitting(true);

    // Simulate luxury verification
    setTimeout(() => {
      const generatedRefId = `TL-${Math.floor(100000 + Math.random() * 900000)}`;
      setLastRefId(generatedRefId);
      
      onSubmitOrder({
        customerName,
        customerEmail,
        customerPhone,
        deliveryAddress,
        paymentProofUrl
      });

      setIsSubmitting(false);
      setStep('success');
    }, 1500);
  };

  const resetForm = () => {
    setCustomerName('');
    setCustomerEmail('');
    setCustomerPhone('');
    setDeliveryAddress('');
    setPaymentProofUrl('');
    setPaymentProofName('');
    setFormError('');
    setStep('cart');
  };

  const handleClose = () => {
    setIsOpen(false);
    if (step === 'success') {
      resetForm();
    }
  };

  return (
    <>
      {/* 1. FLOATING ACTION CART TRIGGER BUTTON */}
      <div className="fixed bottom-24 right-6 z-[90] select-none">
        <motion.button
          id="floating-cart-trigger"
          onClick={() => setIsOpen(true)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative flex items-center justify-center h-14 w-14 rounded-full bg-amber-500 hover:bg-amber-400 text-[#0A1F44] hover:text-[#0614 open] shadow-[0_8px_30px_rgba(245,158,11,0.3)] hover:shadow-[0_12px_40px_rgba(245,158,11,0.55)] border border-amber-400/20 cursor-pointer group"
          title="Open Luxurious Cart"
        >
          {/* Item count badge indicator */}
          <AnimatePresence>
            {totalItemsCount > 0 && (
              <motion.span
                id="cart-badge-count"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                className="absolute -top-1.5 -right-1 bg-rose-600 text-white font-mono text-[9.5px] uppercase tracking-wide font-extrabold h-5.5 px-1.5 min-w-5.5 rounded-full flex items-center justify-center shadow-lg border border-rose-500/30"
              >
                {totalItemsCount}
              </motion.span>
            )}
          </AnimatePresence>

          <ShoppingBag className="h-5.5 w-5.5 transition-transform duration-300 group-hover:rotate-6" />
        </motion.button>
      </div>

      {/* 2. DRAWER COMPONENT LAYOUT */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop Overlay */}
            <motion.div
              id="cart-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleClose}
              className="fixed inset-0 bg-neutral-950/75 backdrop-blur-sm z-[1110]"
            />

            {/* Sidebar drawer panel */}
            <motion.div
              id="cart-drawer-panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="fixed inset-y-0 right-0 w-full max-w-lg bg-[#0E2954] border-l border-white/10 text-neutral-100 flex flex-col justify-between z-[1120] shadow-2xl overflow-hidden"
            >
              
              {/* Header section with theme alignment */}
              <div className="p-5 border-b border-white/10 bg-[#0A1F44] flex items-center justify-between select-none">
                <div className="flex items-center gap-2.5">
                  <span className="p-1.5 bg-amber-500/10 text-amber-500 rounded-lg border border-amber-500/20">
                    <ShoppingBag className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-extrabold tracking-wide text-white">Your Atelier Box</h3>
                    <p className="font-mono text-[9px] uppercase tracking-wider text-neutral-450">Total Lifestyle Concierge Checkout</p>
                  </div>
                </div>

                <button
                  id="close-cart-btn"
                  onClick={handleClose}
                  className="p-1.5 rounded-full bg-white/5 border border-white/10 hover:border-amber-400/20 hover:bg-white/10 text-neutral-400 hover:text-white transition cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Step content */}
              <div className="flex-1 overflow-y-auto p-5 scrollbar-thin">
                
                {/* STEP 1: CART OVERVIEW */}
                {step === 'cart' && (
                  <div className="space-y-6">
                    {cart.length === 0 ? (
                      <div className="py-24 text-center space-y-4">
                        <div className="h-16 w-16 bg-neutral-950/30 rounded-full border border-dashed border-white/10 flex items-center justify-center mx-auto text-neutral-500">
                          <ShoppingBag className="h-7 w-7" strokeWidth={1} />
                        </div>
                        <div className="space-y-1">
                          <p className="font-serif text-base text-white/90">Your Boutique Cart is Empty</p>
                          <p className="font-sans text-[11px] text-neutral-405 leading-relaxed max-w-xs mx-auto">
                            Browse our curated list of luxurious perfume oils and designer blends and add them to your collection.
                          </p>
                        </div>
                        <button
                          onClick={() => {
                            setIsOpen(false);
                            const element = document.getElementById('perfume-catalog');
                            element?.scrollIntoView({ behavior: 'smooth' });
                          }}
                          className="px-4.5 py-2 rounded-lg border border-amber-500/25 text-amber-500 hover:bg-amber-500 hover:text-neutral-950 transition font-mono text-[10px] uppercase font-bold tracking-wider cursor-pointer"
                        >
                          Explore Scent Catalog
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between text-neutral-400 border-b border-white/5 pb-2">
                          <span className="font-mono text-[9px] uppercase tracking-wide">Fragrance Unit</span>
                          <span className="font-mono text-[9px] uppercase tracking-wide">Adjust Quantity</span>
                        </div>

                        <div className="space-y-3.5">
                          {cart.map((item) => (
                            <div 
                              key={item.product.id}
                              className="p-3.5 rounded-xl border border-white/5 bg-[#0A1F44] flex items-center justify-between gap-4 transition-all duration-300 hover:border-white/10"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <div className="h-12 w-12 rounded-lg overflow-hidden border border-white/10 bg-neutral-900 flex-shrink-0">
                                  <img 
                                    src={item.product.imageUrl} 
                                    alt={item.product.name} 
                                    className="h-full w-full object-cover"
                                    referrerPolicy="no-referrer"
                                  />
                                </div>
                                
                                <div className="min-w-0">
                                  <h4 className="font-serif text-xs font-bold text-white truncate">{item.product.name}</h4>
                                  <span className="font-mono text-[9px] text-neutral-405 block">{item.product.volume}</span>
                                  <span className="font-sans text-[11px] font-bold text-amber-400 block mt-0.5">
                                    ₦{(item.product.price * item.quantity).toLocaleString()}
                                  </span>
                                </div>
                              </div>

                              {/* Quantity actions */}
                              <div className="flex items-center gap-2 shadow-inner bg-neutral-950/40 p-1 rounded-lg border border-white/5">
                                <button
                                  onClick={() => onUpdateCartItemQuantity(item.product.id, item.quantity - 1)}
                                  className="p-1 text-neutral-400 hover:text-white rounded hover:bg-white/5 transition"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="font-mono text-xs font-semibold text-white px-1">{item.quantity}</span>
                                <button
                                  onClick={() => onUpdateCartItemQuantity(item.product.id, item.quantity + 1)}
                                  className="p-1 text-neutral-400 hover:text-white rounded hover:bg-white/5 transition"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>

                                <div className="h-4.5 w-px bg-white/10 mx-1" />

                                <button
                                  onClick={() => onRemoveFromCart(item.product.id)}
                                  className="p-1 text-rose-500 hover:text-rose-400 rounded hover:bg-rose-500/10 transition"
                                  title="Remove item"
                                >
                                  <Trash2 className="h-3 w-3" />
                                </button>
                              </div>

                            </div>
                          ))}
                        </div>

                        {/* Order Subtotal panel */}
                        <div className="pt-4 border-t border-white/10 space-y-2.5">
                          <div className="flex justify-between items-center text-xs text-neutral-400">
                            <span>Cart Subtotal</span>
                            <span className="font-mono font-bold text-white">₦{totalAmount.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between items-center text-xs text-neutral-400">
                            <span>Boutique Priority Shipping</span>
                            <span className="font-mono font-bold text-emerald-400">
                              {totalAmount >= 150000 ? 'Complimentary' : '₦15,000'}
                            </span>
                          </div>

                          <div className="p-3.5 bg-neutral-950/45 rounded-xl border border-white/5 flex justify-between items-center">
                            <div>
                              <span className="font-mono text-[8px] uppercase tracking-widest text-[#D1D1E9] block font-bold">Total Investment</span>
                              <span className="font-serif text-lg font-extrabold text-amber-400 leading-none">
                                ₦{totalAmount >= 150000 ? totalAmount.toLocaleString() : (totalAmount + 15000).toLocaleString()}
                              </span>
                            </div>
                            <span className="font-mono text-[8.5px] uppercase tracking-wider text-neutral-450">
                              Inclusive of Courier dispatch
                            </span>
                          </div>
                        </div>

                      </div>
                    )}
                  </div>
                )}

                {/* STEP 2: CHECKOUT & DIRECT BANK PAYMENT */}
                {step === 'checkout' && (
                  <div className="space-y-5 animate-fade-in">
                    
                    {/* Back Navigator */}
                    <button
                      onClick={() => setStep('cart')}
                      className="flex items-center gap-1.5 text-xs text-neutral-400 hover:text-white transition group py-1 font-mono uppercase tracking-wider"
                    >
                      <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                      Back to Basket
                    </button>

                    {/* Bank Details Presentation Plate */}
                    <div className="p-4 rounded-xl border border-amber-500/20 bg-gradient-to-br from-amber-540/10 via-[#0A1F44] to-[#0A1F44] space-y-4 shadow-lg select-all">
                      <div className="flex items-center justify-between border-b border-white/5 pb-2">
                        <div className="flex items-center gap-2">
                          <CreditCard className="h-4.5 w-4.5 text-amber-500" />
                          <span className="font-mono text-[9px] uppercase tracking-widest font-extrabold text-[#D1D1E9]">
                            Direct Bank Transfer Details
                          </span>
                        </div>
                        <span className="font-mono text-[8px] uppercase font-bold text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20 animate-pulse">
                          FCMB Premium Transfer
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                        
                        <div className="space-y-0.5 select-all">
                          <span className="font-mono text-[8px] uppercase text-neutral-400 block">Bank Name</span>
                          <span className="font-serif text-sm font-bold text-white">{BANK_NAME}</span>
                        </div>

                        <div className="space-y-0.5 select-all">
                          <span className="font-mono text-[8px] uppercase text-neutral-400 block">Account Name</span>
                          <span className="font-serif text-sm font-bold text-white leading-tight block">{BANK_ACCOUNT_NAME}</span>
                        </div>

                        <div className="sm:col-span-2 p-2.5 bg-neutral-950/60 rounded-lg border border-white/5 flex items-center justify-between">
                          <div className="space-y-0.5 select-all">
                            <span className="font-mono text-[8px] uppercase text-neutral-400 block">Account Number</span>
                            <span className="font-mono text-base font-extrabold text-amber-400 tracking-wider">
                              {BANK_ACCOUNT_NUMBER}
                            </span>
                          </div>

                          <button
                            onClick={handleCopyAccount}
                            className="p-2 border border-white/10 hover:border-amber-400/30 bg-white/5 hover:bg-white/10 rounded-lg text-neutral-300 hover:text-white transition flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider font-bold cursor-pointer"
                          >
                            {copiedAccount ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-emerald-400" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5 text-amber-500" />
                                Copy Number
                              </>
                            )}
                          </button>
                        </div>

                      </div>

                      <div className="p-3 bg-white/5 rounded-lg border border-white/5 text-[10px] text-neutral-400 leading-relaxed italic">
                        "For swift delivery, please initiate a transfer matching the total sum exact amount below. Once completed, fill the parameters below and snap/upload your transaction receipt."
                      </div>
                    </div>

                    {/* Order summary small row */}
                    <div className="p-3 bg-neutral-950/45 rounded-lg border border-white/5 flex justify-between items-center">
                      <span className="font-mono text-[9px] text-[#D1D1E9] uppercase font-bold">Checkout Total Amount:</span>
                      <span className="font-serif text-sm font-bold text-amber-400">
                        ₦{(totalAmount >= 150000 ? totalAmount : (totalAmount + 15000)).toLocaleString()}
                      </span>
                    </div>

                    {/* Customer Data entry Form */}
                    <form onSubmit={handleSubmit} className="space-y-4">
                      
                      {formError && (
                        <div className="p-3 rounded-lg bg-red-950/60 border border-red-500/30 text-[11px] font-sans text-red-300 flex items-center gap-2">
                          <AlertCircle className="h-4 w-4 text-red-500 flex-shrink-0" />
                          <span>{formError}</span>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div className="space-y-1">
                          <label className="font-mono text-[8.5px] uppercase tracking-wider text-neutral-400 block font-bold">
                            Your Complete Name *
                          </label>
                          <input
                            type="text"
                            required
                            className="w-full bg-[#0A1F44] border border-white/10 focus:border-amber-500 focus:outline-none rounded-lg p-2.5 text-xs text-white"
                            placeholder="e.g. Folasade Alabi"
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="font-mono text-[8.5px] uppercase tracking-wider text-neutral-400 block font-bold">
                            Direct Telephone / Whatsapp *
                          </label>
                          <input
                            type="tel"
                            required
                            className="w-full bg-[#0A1F44] border border-white/10 focus:border-amber-500 focus:outline-none rounded-lg p-2.5 text-xs text-white"
                            placeholder="e.g. +234 803 123 4567"
                            value={customerPhone}
                            onChange={(e) => setCustomerPhone(e.target.value)}
                          />
                        </div>

                        <div className="sm:col-span-2 space-y-1">
                          <label className="font-mono text-[8.5px] uppercase tracking-wider text-neutral-400 block font-bold">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            required
                            className="w-full bg-[#0A1F44] border border-white/10 focus:border-amber-500 focus:outline-none rounded-lg p-2.5 text-xs text-white"
                            placeholder="e.g. client@example.com"
                            value={customerEmail}
                            onChange={(e) => setCustomerEmail(e.target.value)}
                          />
                        </div>

                        <div className="sm:col-span-2 space-y-1">
                          <label className="font-mono text-[8.5px] uppercase tracking-wider text-neutral-400 block font-bold">
                            Physical Location / Delivery Address *
                          </label>
                          <textarea
                            required
                            rows={2}
                            className="w-full bg-[#0A1F44] border border-white/10 focus:border-amber-500 focus:outline-none rounded-lg p-2.5 text-xs text-white resize-none"
                            placeholder="e.g. House 42, Luxury Lane, Lekki Phase 1, Lagos, Nigeria"
                            value={deliveryAddress}
                            onChange={(e) => setDeliveryAddress(e.target.value)}
                          />
                        </div>

                        {/* Drop / Selector receipt block */}
                        <div className="sm:col-span-2 space-y-1">
                          <label className="font-mono text-[8.5px] uppercase tracking-wider text-neutral-400 block font-bold">
                            Upload Proof of Bank Transfer (Screenshot) *
                          </label>
                          
                          <div
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                            onClick={handleTriggerFileSelect}
                            className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition duration-300 flex flex-col items-center justify-center gap-2 relative overflow-hidden ${
                              paymentProofUrl 
                                ? 'border-[#3b82f6] bg-[#0A1F44]' 
                                : isDragging 
                                  ? 'border-amber-450 bg-amber-500/5' 
                                  : 'border-white/10 bg-[#0A1F44] hover:border-amber-500/20 hover:bg-white/5'
                            }`}
                          >
                            <input 
                              type="file"
                              ref={fileInputRef}
                              onChange={handleFileChange}
                              className="hidden"
                              accept="image/*"
                            />

                            {paymentProofUrl ? (
                              <div className="space-y-2 py-1 w-full flex flex-col items-center">
                                <span className="p-2 bg-emerald-500/10 text-emerald-400 rounded-full border border-emerald-400/20">
                                  <Check className="h-5 w-5" />
                                </span>
                                <div className="space-y-0.5">
                                  <span className="font-mono text-[10px] text-emerald-400 font-bold block">Transmission Verified</span>
                                  <span className="font-sans text-[9px] text-neutral-405 truncate block max-w-xs">{paymentProofName || 'Receipt file uploaded'}</span>
                                </div>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setPaymentProofUrl('');
                                    setPaymentProofName('');
                                  }}
                                  className="text-[8.5px] font-mono text-red-400 uppercase tracking-wider hover:underline"
                                >
                                  Wipe and Re-upload
                                </button>
                              </div>
                            ) : (
                              <>
                                <Upload className="h-6 w-6 text-neutral-400" />
                                <div className="space-y-1">
                                  <span className="font-serif text-xs text-white tracking-wide block">Drag & Drop Receipt</span>
                                  <span className="font-sans text-[10px] text-neutral-405 block">or Click to search inside local folders</span>
                                </div>
                              </>
                            )}
                          </div>
                        </div>

                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3.5 mt-4 bg-amber-500 text-neutral-950 hover:bg-amber-400 font-mono text-[10.5px] uppercase tracking-widest font-extrabold rounded-xl shadow-lg transition duration-300 transform active:scale-98 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                      >
                        {isSubmitting ? (
                          <>
                            <span className="h-4 w-4 rounded-full border-2 border-neutral-950 border-t-transparent animate-spin"></span>
                            Registering Order...
                          </>
                        ) : (
                          <>
                            <FileText className="h-4 w-4" />
                            Submit Verified Transfer Order
                          </>
                        )}
                      </button>

                    </form>

                  </div>
                )}

                {/* STEP 3: TRANSACTION REGISTERED SUCCESS */}
                {step === 'success' && (
                  <div className="space-y-6 text-center py-12 animate-fade-in select-none">
                    <div className="relative inline-flex">
                      <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-20 duration-1000"></span>
                      <span className="h-16 w-16 bg-emerald-500 text-white border border-emerald-400/20 rounded-full flex items-center justify-center shadow-lg relative z-10 mx-auto">
                        <Check className="h-8 w-8" />
                      </span>
                    </div>

                    <div className="space-y-2">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-[#D1D1E9] bg-emerald-500/10 border border-emerald-400/20 px-2.5 py-1 rounded">
                        Transaction Lock-in Complete
                      </span>
                      <h3 className="font-serif text-2xl font-extrabold text-white">Order Registered!</h3>
                      <p className="font-sans text-xs text-neutral-350 leading-relaxed max-w-xs mx-auto">
                        Your proof of transfer has been successfully filed under our registry. Our regional dispatch is currently validating the payment of ₦{totalAmount >= 150000 ? totalAmount.toLocaleString() : (totalAmount + 15000).toLocaleString()}.
                      </p>
                    </div>

                    <div className="p-4 bg-neutral-950/45 rounded-xl border border-white/5 space-y-2 text-left self-center max-w-sm mx-auto select-all">
                      <div className="flex justify-between items-center border-b border-white/5 pb-1.5">
                        <span className="font-mono text-[9px] text-[#9CA3AF] uppercase">Registry Ref</span>
                        <span className="font-mono text-xs text-amber-400 font-bold">{lastRefId}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="font-mono text-[9px] text-[#9CA3AF] uppercase">Courier status</span>
                        <span className="font-sans text-[10px] text-yellow-500 font-semibold">• Verification Pending</span>
                      </div>
                      <div className="flex justify-between items-center text-[10px] pt-1">
                        <span className="font-mono text-[9px] text-[#9CA3AF] uppercase">Dispatch To</span>
                        <span className="font-sans text-white font-medium truncate max-w-[200px]">{customerName}</span>
                      </div>
                    </div>

                    <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 text-[10px] text-neutral-400 text-center italic max-w-xs mx-auto">
                      "A digital dispatch code has been wired to your email. We will reach you via telephone/WhatsApp shortly."
                    </div>

                    <button
                      onClick={handleClose}
                      className="w-full py-3 bg-white text-[#0A1F44] hover:bg-neutral-100 font-mono text-[10px] uppercase font-bold tracking-widest rounded-xl transition cursor-pointer"
                    >
                      Return to Storefront
                    </button>
                  </div>
                )}

              </div>

              {/* Drawer footer (only visible in cart step) */}
              {step === 'cart' && cart.length > 0 && (
                <div className="p-5 border-t border-white/10 bg-[#0A1F44] select-none">
                  <button
                    id="proceed-payment-btn"
                    onClick={() => setStep('checkout')}
                    className="w-full py-4 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-mono text-[11px] uppercase tracking-wider font-extrabold rounded-xl shadow-lg hover:shadow-[0_0_20px_rgba(245,158,11,0.25)] transition duration-300 transform active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <CreditCard className="h-4.5 w-4.5" />
                    Proceed to Payment (₦{totalAmount >= 150000 ? totalAmount.toLocaleString() : (totalAmount + 15000).toLocaleString()})
                  </button>
                  <p className="font-mono text-[8px] text-center text-neutral-500 uppercase tracking-widest mt-2">{`Direct bank wire secure verification • Total Lifestyle Inc`}</p>
                </div>
              )}

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
