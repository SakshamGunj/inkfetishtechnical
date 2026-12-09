'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Loader2,
  Lock,
  MapPin,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import {
  pollLamoPaymentStatus,
  readRememberedLamoOrderIds,
  rememberLamoOrderId,
  saveLamoPaidState,
  verifyLamoPaymentStatus,
} from '@/lib/loveAtMinusOneVerifyClient';
import { LAMO_MRP, LAMO_PRICES } from '@/lib/loveAtMinusOneConfig';

export type SelectedPackage = 'standard' | 'premium';

interface CoAuthorCheckoutDrawerProps {
  open: boolean;
  initialPackage?: SelectedPackage | null;
  onClose: () => void;
}

interface AuthorFormState {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  instagram: string;
  houseNo: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

const INDIAN_STATES_AND_UTS = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry',
] as const;

const STORAGE_KEY = 'lamo_2027_author_checkout';

const PACKAGE_SUMMARY = {
  standard: {
    name: 'Standard Author',
    price: LAMO_PRICES.standard,
    mrp: LAMO_MRP.standard,
    badge: 'Digital + Global Listing',
    perks: [
      'Published Co-Author + Official ISBN',
      'Amazon, Flipkart & Goodreads listing',
      'Personal Author Website (yourname.inkfetish.in)',
      'Digital Certificate & ₹10,000 Solo Credit',
    ],
  },
  premium: {
    name: 'Premium Author Box',
    price: LAMO_PRICES.premium,
    mrp: LAMO_MRP.premium,
    badge: 'Physical Kit Delivery',
    perks: [
      'Everything in Standard Edition',
      'Physical book delivered to your home 📦',
      'Laminated Certificate + Medal of Honor',
      'Writer’s Portfolio Kit & Printed Letter',
    ],
  },
} as const;

function loadCashfreeSdk(): Promise<any> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined') {
      reject(new Error('Window unavailable'));
      return;
    }
    if ((window as any).Cashfree) {
      resolve((window as any).Cashfree);
      return;
    }
    const existing = document.getElementById('cashfree-sdk') as HTMLScriptElement | null;
    if (existing) {
      existing.addEventListener('load', () => resolve((window as any).Cashfree));
      existing.addEventListener('error', () => reject(new Error('Failed to load Cashfree SDK')));
      return;
    }
    const script = document.createElement('script');
    script.id = 'cashfree-sdk';
    script.src = 'https://sdk.cashfree.com/js/v3/cashfree.js';
    script.async = true;
    script.onload = () => resolve((window as any).Cashfree);
    script.onerror = () => reject(new Error('Failed to load Cashfree SDK'));
    document.head.appendChild(script);
  });
}

export function CoAuthorCheckoutDrawer({
  open,
  initialPackage = null,
  onClose,
}: CoAuthorCheckoutDrawerProps) {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [packageType, setPackageType] = useState<SelectedPackage | null>(initialPackage);
  const [form, setForm] = useState<AuthorFormState>({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    instagram: '',
    houseNo: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });
  const [error, setError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isVerifyingRecovery, setIsVerifyingRecovery] = useState(false);
  const [hasAttemptedPayment, setHasAttemptedPayment] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const addressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setPackageType(initialPackage);
      setStep(1);
      setError('');
      setStatusMessage('');
      setIsProcessing(false);
      setIsVerifyingRecovery(false);
      setHasAttemptedPayment(readRememberedLamoOrderIds().length > 0);

      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as Partial<AuthorFormState>;
          setForm((prev) => ({
            ...prev,
            customerName: parsed.customerName || prev.customerName,
            customerEmail: parsed.customerEmail || prev.customerEmail,
            customerPhone: parsed.customerPhone || prev.customerPhone,
            instagram: parsed.instagram || prev.instagram,
            houseNo: parsed.houseNo || prev.houseNo,
            address: parsed.address || prev.address,
            city: parsed.city || prev.city,
            state: parsed.state || prev.state,
            pincode: parsed.pincode || prev.pincode,
          }));
        }
      } catch {
        // ignore storage read errors
      }
    }
  }, [open, initialPackage]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isProcessing) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, isProcessing, onClose]);

  useEffect(() => {
    if (open) {
      loadCashfreeSdk().catch(() => {});
    }
  }, [open]);

  const updateField = (key: keyof AuthorFormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (error) setError('');
  };

  // Fire-and-forget non-blocking Firebase lead sync (never blocks or freezes UI)
  const syncLeadToFirebaseBackground = (payload: Record<string, unknown>) => {
    try {
      void fetch('/api/love-at-minus-one/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        keepalive: true,
      }).catch(() => {});
    } catch {
      // Never block UI on background sync failures
    }
  };

  const handleContinueToPackage = (e: React.FormEvent) => {
    e.preventDefault();
    const name = form.customerName.trim();
    const email = form.customerEmail.trim();
    const phoneDigits = form.customerPhone.replace(/\D/g, '');

    if (name.length < 2) {
      setError('Please enter your author name as you want it printed in the book.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (phoneDigits.length < 10) {
      setError('Please enter a valid 10-digit WhatsApp / mobile number.');
      return;
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(form));
    } catch {
      // ignore
    }

    // Push Step 1 details to Firebase in the background without blocking Step 2
    syncLeadToFirebaseBackground({
      customerName: name,
      customerEmail: email,
      customerPhone: phoneDigits.slice(-10),
      stage: 'DETAILS_ENTERED',
    });

    setError('');
    setStep(2);
  };

  const handleSelectPackage = (pkg: SelectedPackage) => {
    setPackageType(pkg);
    setError('');

    // Push selected package to Firebase in the background without blocking UI
    syncLeadToFirebaseBackground({
      customerName: form.customerName.trim(),
      customerEmail: form.customerEmail.trim(),
      customerPhone: form.customerPhone.replace(/\D/g, '').slice(-10),
      packageType: pkg,
      stage: 'PACKAGE_SELECTED',
    });

    if (pkg === 'premium') {
      window.setTimeout(() => {
        addressRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 160);
    }
  };

  // Auto-verify silently when user returns to tab from UPI app while on Step 2
  useEffect(() => {
    if (!open || step !== 2 || !hasAttemptedPayment) return;
    const handleReturnCheck = async () => {
      if (document.visibilityState && document.visibilityState !== 'visible') return;
      const result = await verifyLamoPaymentStatus({
        orderIds: readRememberedLamoOrderIds(),
        phone: form.customerPhone.replace(/\D/g, '').slice(-10),
        email: form.customerEmail.trim(),
      });
      if (result.paid) {
        unlockPortalAfterVerifiedPayment(
          result.orderId || readRememberedLamoOrderIds()[0] || '',
          result.packageType || packageType || 'standard'
        );
      }
    };
    window.addEventListener('focus', handleReturnCheck);
    document.addEventListener('visibilitychange', handleReturnCheck);
    return () => {
      window.removeEventListener('focus', handleReturnCheck);
      document.removeEventListener('visibilitychange', handleReturnCheck);
    };
  }, [open, step, hasAttemptedPayment, form.customerPhone, form.customerEmail, packageType]);

  const unlockPortalAfterVerifiedPayment = (
    verifiedOrderId: string,
    verifiedPackage: SelectedPackage
  ) => {
    saveLamoPaidState({
      packageType: verifiedPackage,
      orderId: verifiedOrderId,
      customerName: form.customerName.trim(),
      customerPhone: form.customerPhone.replace(/\D/g, '').slice(-10),
      customerEmail: form.customerEmail.trim(),
    });

    setPackageType(verifiedPackage);
    setStep(3);
    setIsProcessing(false);
    setIsVerifyingRecovery(false);
    setStatusMessage('');
    setError('');

    window.setTimeout(() => {
      router.push(
        `/love-at-minus-one/submit/${verifiedPackage}?order_id=${encodeURIComponent(
          verifiedOrderId
        )}&paid=1`
      );
    }, 800);
  };

  const handleManualVerifyRecovery = async () => {
    if (isProcessing || isVerifyingRecovery) return;
    setError('');
    setIsVerifyingRecovery(true);
    setStatusMessage('Checking your payment status with Cashfree...');

    try {
      const result = await pollLamoPaymentStatus({
        orderIds: readRememberedLamoOrderIds(),
        phone: form.customerPhone.replace(/\D/g, '').slice(-10),
        email: form.customerEmail.trim(),
        attempts: 3,
      });

      if (result.paid) {
        unlockPortalAfterVerifiedPayment(
          result.orderId || readRememberedLamoOrderIds()[0] || '',
          result.packageType || packageType || 'standard'
        );
        return;
      }

      setError(
        result.failureReason ||
          'No completed payment found yet. If money was deducted via UPI, wait 10–15 seconds and tap "Already Paid? Verify Payment" again.'
      );
    } catch {
      setError('Could not reach payment verification. Please try again in a moment.');
    } finally {
      setIsVerifyingRecovery(false);
      setStatusMessage('');
    }
  };

  const handlePayAndUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!packageType) {
      setError(
        `Please select Standard Author (₹${LAMO_PRICES.standard}) or Premium Author Box (₹${LAMO_PRICES.premium}) to continue.`
      );
      return;
    }

    if (packageType === 'premium') {
      const pinDigits = form.pincode.replace(/\D/g, '');
      if (
        !form.houseNo.trim() ||
        !form.address.trim() ||
        !form.city.trim() ||
        !form.state.trim() ||
        pinDigits.length < 6
      ) {
        setError(
          'Please complete your delivery address (house/flat no., full address, city, state, and 6-digit PIN code) for your Premium Author Box.'
        );
        addressRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...form, packageType }));
    } catch {
      // ignore
    }

    setIsProcessing(true);
    setStatusMessage('Creating your secure Cashfree order...');

    try {
      const createRes = await fetch('/api/love-at-minus-one/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          packageType,
          customerName: form.customerName.trim(),
          customerEmail: form.customerEmail.trim(),
          customerPhone: form.customerPhone.replace(/\D/g, '').slice(-10),
          houseNo: packageType === 'premium' ? form.houseNo.trim() : '',
          address: packageType === 'premium' ? form.address.trim() : '',
          city: packageType === 'premium' ? form.city.trim() : '',
          state: packageType === 'premium' ? form.state.trim() : '',
          pincode: packageType === 'premium' ? form.pincode.replace(/\D/g, '').slice(0, 6) : '',
        }),
      });

      const orderData = await createRes.json();

      if (!createRes.ok || !orderData.payment_session_id) {
        throw new Error(orderData.error || 'Could not start payment. Please try again.');
      }

      // Remember order ID before launching modal so recovery works even if tab/UPI interrupts
      rememberLamoOrderId(orderData.order_id);
      setHasAttemptedPayment(true);

      setStatusMessage('Opening Cashfree checkout...');
      const CashfreeCtor = await loadCashfreeSdk();
      const mode =
        orderData.cashfree_mode || process.env.NEXT_PUBLIC_CASHFREE_MODE || 'sandbox';
      const cashfree = CashfreeCtor({ mode });

      const checkoutResult = await cashfree.checkout({
        paymentSessionId: orderData.payment_session_id,
        redirectTarget: '_modal',
      });

      // Always poll backend across all remembered orders (even if modal reported error/close during UPI switch)
      setStatusMessage('Confirming payment with Cashfree...');
      const verifyResult = await pollLamoPaymentStatus({
        orderId: orderData.order_id,
        orderIds: readRememberedLamoOrderIds(),
        phone: form.customerPhone.replace(/\D/g, '').slice(-10),
        email: form.customerEmail.trim(),
        attempts: 4,
      });

      if (verifyResult.paid) {
        unlockPortalAfterVerifiedPayment(
          verifyResult.orderId || orderData.order_id,
          verifyResult.packageType || packageType
        );
        return;
      }

      const reason =
        verifyResult.failureReason ||
        checkoutResult?.error?.message ||
        'Payment was cancelled or could not be completed. You can retry safely below.';
      throw new Error(reason);
    } catch (err: any) {
      setError(err?.message || 'Something went wrong while initiating payment.');
      setIsProcessing(false);
      setStatusMessage('');
    }
  };

  const activePkg = packageType ? PACKAGE_SUMMARY[packageType] : null;

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lamo-modal-title"
        >
          {/* Soft Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => !isProcessing && onClose()}
            className="absolute inset-0 bg-[#181414]/60 backdrop-blur-xs"
          />

          {/* Clean Centered Split-Panel Modal (Bottom Sheet on Mobile, Split Modal on Tablet/Desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.99 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-4xl bg-white text-[#181414] rounded-t-2xl sm:rounded-2xl border border-[#E7DFD6] shadow-[0_32px_80px_-20px_rgba(24,20,20,0.38)] max-h-[94svh] sm:max-h-[90svh] grid grid-cols-1 md:grid-cols-12 overflow-hidden"
          >
            {/* LEFT PANEL: Book & Edition Summary (Frost Ice to Warm Ivory — Tablet & Desktop) */}
            <aside className="hidden md:flex md:col-span-5 bg-gradient-to-b from-[#EEF6FD] via-[#F7FAFD] to-[#FAF7F2] border-r border-[#D8E7F5] p-5 lg:p-8 flex-col justify-between">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <img
                    src="https://res.cloudinary.com/dde8ekuuu/image/upload/v1796760266/WhatsApp_Image_2026-12-09_at_1.23.25_AM_ymhddd.jpg"
                    alt="Love at -1°C Book Cover"
                    className="w-20 aspect-[2/3] object-cover rounded-md shadow-md shrink-0"
                  />
                  <div className="space-y-1">
                    <p className="lamo-mono text-[10px] uppercase tracking-[0.18em] text-[#C41E2B] font-bold">
                      Winter Anthology 2027
                    </p>
                    <h3 className="lamo-serif text-xl font-semibold text-[#181414] leading-snug">
                      Love at -1°C
                    </h3>
                    <p className="text-xs text-[#5D5551]">
                      Launching Jan 2, 2027 · Inkfetish Publications
                    </p>
                  </div>
                </div>

                {/* Live Selected Package Summary (Only shows package price once selected) */}
                {activePkg ? (
                  <div className="rounded-xl bg-white border border-[#E7DFD6] p-5 space-y-3.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C41E2B]">
                          {activePkg.badge}
                        </p>
                        <p className="lamo-serif text-lg font-semibold text-[#181414] mt-0.5">
                          {activePkg.name}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="lamo-serif text-2xl font-bold text-[#181414]">
                          ₹{activePkg.price}
                        </span>
                        <span className="block text-[11px] text-[#8E8580] line-through">
                          ₹{activePkg.mrp.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-2 pt-3 border-t border-[#F0EAE2]">
                      {activePkg.perks.map((perk) => (
                        <li key={perk} className="flex items-start gap-2 text-xs text-[#463F3C]">
                          <Check className="w-3.5 h-3.5 text-[#C41E2B] mt-0.5 shrink-0" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div className="rounded-xl bg-white border border-[#D8E7F5] p-5 space-y-3">
                    <p className="lamo-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#24527A]">
                      Co-Author Registration
                    </p>
                    <p className="lamo-serif text-lg font-semibold text-[#181414]">
                      200 Writers · All Languages
                    </p>
                    <ul className="space-y-2 pt-2.5 border-t border-[#F0EAE2]">
                      {[
                        'Official ISBN-registered print & digital edition',
                        'Personal Author Website (yourname.inkfetish.in)',
                        'Promoted to 216,000+ digital followers',
                        `Choose Standard (₹${LAMO_PRICES.standard}) or Premium (₹${LAMO_PRICES.premium}) next`,
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-[#463F3C]">
                          <Check className="w-3.5 h-3.5 text-[#24527A] mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Instant Portal Unlock Note */}
                <div className="rounded-xl bg-[#C41E2B]/[0.06] border border-[#C41E2B]/18 p-4 flex items-start gap-2.5 text-xs text-[#3A3330]">
                  <Sparkles className="w-4 h-4 text-[#C41E2B] mt-0.5 shrink-0" />
                  <span>
                    <strong className="text-[#181414]">Instant Writer Portal:</strong> Right after payment, your manuscript submission portal opens immediately with your details pre-filled.
                  </span>
                </div>
              </div>

              <div className="pt-6 border-t border-[#EAE2D9] flex items-center justify-between text-[11px] text-[#6E6662]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C41E2B]" /> Secured by Cashfree
                </span>
                <span>100% Author Copyright</span>
              </div>
            </aside>

            {/* RIGHT PANEL: Clean White Interactive Form */}
            <div className="md:col-span-7 flex flex-col max-h-[94svh] sm:max-h-[90svh] bg-white">
              {/* Mobile Grab Handle */}
              <div className="pt-2.5 pb-0.5 flex justify-center sm:hidden shrink-0">
                <span className="w-10 h-1 rounded-full bg-[#D9D0C7]" aria-hidden="true" />
              </div>

              {/* Top Header */}
              <div className="px-5 sm:px-8 pt-4 sm:pt-6 pb-3.5 sm:pb-4 border-b border-[#EFE9E2] flex items-start justify-between gap-3 shrink-0">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src="https://res.cloudinary.com/dde8ekuuu/image/upload/v1796760266/WhatsApp_Image_2026-12-09_at_1.23.25_AM_ymhddd.jpg"
                    alt=""
                    className="md:hidden w-10 aspect-[2/3] object-cover rounded-xs shadow-xs shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-semibold text-[#C41E2B] uppercase tracking-wider mb-0.5">
                      <span>Step {step} of 3</span>
                      <span className="text-[#D4CBC2]">·</span>
                      <span className="text-[#6E6662] font-medium truncate">
                        {step === 1 && 'Author Details'}
                        {step === 2 && 'Edition & Payment'}
                        {step === 3 && 'Writer Portal Unlocked'}
                      </span>
                    </div>
                    <h2
                      id="lamo-modal-title"
                      className="lamo-serif text-xl sm:text-2xl font-semibold text-[#181414] leading-tight"
                    >
                      {step === 1 && 'Reserve Your Co-Author Spot'}
                      {step === 2 && 'Select Your Edition'}
                      {step === 3 && 'Payment Verified'}
                    </h2>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => !isProcessing && onClose()}
                  disabled={isProcessing}
                  aria-label="Close checkout"
                  className="lamo-focus w-9 h-9 rounded-full border border-[#E7DFD6] flex items-center justify-center text-[#5D5551] hover:text-[#181414] hover:border-[#181414] transition-colors cursor-pointer shrink-0 disabled:opacity-40"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollable Form Area */}
              <div className="overflow-y-auto px-5 sm:px-8 py-5 sm:py-6 flex-1">
                {/* Mobile-only instant portal & Cashfree reassurance */}
                {step !== 3 && (
                  <div className="md:hidden mb-5 rounded-xl bg-[#FAF7F2] border border-[#EAE2D9] px-3.5 py-3 space-y-2 text-xs text-[#3A3330]">
                    <div className="flex items-start gap-2">
                      <Sparkles className="w-4 h-4 text-[#C41E2B] mt-0.5 shrink-0" />
                      <span>
                        <strong className="text-[#181414]">Instant Writer Portal:</strong> Right after payment, your manuscript submission portal opens immediately with your details pre-filled.
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#5D5551] pl-6">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#C41E2B] shrink-0" />
                      <span>Secured by Cashfree</span>
                    </div>
                  </div>
                )}

                {/* STEP 1: AUTHOR DETAILS */}
                {step === 1 && (
                  <form onSubmit={handleContinueToPackage} className="space-y-4" noValidate>
                    <div>
                      <label
                        htmlFor="lamo-author-name"
                        className="block text-xs font-semibold text-[#3A3330] mb-1.5"
                      >
                        Author Name (As Printed in the Book) <span className="text-[#C41E2B]">*</span>
                      </label>
                      <input
                        id="lamo-author-name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="e.g. Ananya Sharma"
                        value={form.customerName}
                        onChange={(e) => updateField('customerName', e.target.value)}
                        className="lamo-focus w-full px-3.5 py-3 rounded-lg bg-white border border-[#D9D0C7] text-[#181414] placeholder:text-[#9C928C] text-base sm:text-sm focus:border-[#C41E2B] transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="lamo-author-email"
                          className="block text-xs font-semibold text-[#3A3330] mb-1.5"
                        >
                          Email Address <span className="text-[#C41E2B]">*</span>
                        </label>
                        <input
                          id="lamo-author-email"
                          type="email"
                          required
                          autoComplete="email"
                          placeholder="you@example.com"
                          value={form.customerEmail}
                          onChange={(e) => updateField('customerEmail', e.target.value)}
                          className="lamo-focus w-full px-3.5 py-3 rounded-lg bg-white border border-[#D9D0C7] text-[#181414] placeholder:text-[#9C928C] text-base sm:text-sm focus:border-[#C41E2B] transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="lamo-author-phone"
                          className="block text-xs font-semibold text-[#3A3330] mb-1.5"
                        >
                          WhatsApp Number <span className="text-[#C41E2B]">*</span>
                        </label>
                        <input
                          id="lamo-author-phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          placeholder="10-digit mobile number"
                          value={form.customerPhone}
                          onChange={(e) => updateField('customerPhone', e.target.value)}
                          className="lamo-focus w-full px-3.5 py-3 rounded-lg bg-white border border-[#D9D0C7] text-[#181414] placeholder:text-[#9C928C] text-base sm:text-sm focus:border-[#C41E2B] transition-colors"
                        />
                      </div>
                    </div>

                    {error && (
                      <div
                        role="alert"
                        className="text-xs text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-xl px-4 py-3 space-y-2.5"
                      >
                        <p className="font-medium leading-relaxed">{error}</p>
                        {hasAttemptedPayment && (
                          <button
                            type="button"
                            onClick={handleManualVerifyRecovery}
                            disabled={isVerifyingRecovery || isProcessing}
                            className="lamo-focus inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#FCA5A5] text-[#991B1B] hover:bg-[#FFF5F5] text-[11px] font-semibold cursor-pointer disabled:opacity-50"
                          >
                            <RefreshCw
                              className={`w-3.5 h-3.5 ${isVerifyingRecovery ? 'animate-spin' : ''}`}
                            />
                            <span>Already Paid? Verify My Payment</span>
                          </button>
                        )}
                      </div>
                    )}

                    {!error && hasAttemptedPayment && !isProcessing && (
                      <div className="flex items-center justify-between gap-3 rounded-xl bg-[#EEF5FC] border border-[#CFE2F4] px-3.5 py-2.5 text-xs text-[#24527A]">
                        <span>Already completed payment on UPI/Card?</span>
                        <button
                          type="button"
                          onClick={handleManualVerifyRecovery}
                          disabled={isVerifyingRecovery}
                          className="lamo-focus shrink-0 font-semibold underline underline-offset-2 hover:text-[#181414] cursor-pointer disabled:opacity-50"
                        >
                          {isVerifyingRecovery ? 'Checking...' : 'Verify Status'}
                        </button>
                      </div>
                    )}

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="lamo-focus lamo-cta-shine w-full py-3.5 px-6 rounded-lg bg-[#C41E2B] hover:bg-[#9E1520] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <span>Continue to Select Package</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                )}

                {/* STEP 2: PACKAGE SELECTION + INSTANT ADDRESS FOR ₹699 */}
                {step === 2 && (
                  <form id="lamo-checkout-step2" onSubmit={handlePayAndUnlock} className="space-y-5" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {/* Standard ₹499 */}
                      <button
                        type="button"
                        onClick={() => handleSelectPackage('standard')}
                        className={`lamo-focus text-left p-4 rounded-xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                          packageType === 'standard'
                            ? 'border-[#181414] bg-[#FAF7F2]'
                            : 'border-[#E7DFD6] bg-white hover:border-[#C7BDB3]'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-[#5D5551]">Standard Author</span>
                            <span
                              className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                                packageType === 'standard'
                                  ? 'bg-[#181414] border-[#181414] text-white'
                                  : 'border-[#C7BDB3]'
                              }`}
                            >
                              {packageType === 'standard' && <Check className="w-2.5 h-2.5" />}
                            </span>
                          </div>
                          <p className="lamo-serif text-2xl font-bold text-[#181414] mt-1.5">
                            ₹{LAMO_PRICES.standard}{' '}
                            <span className="text-xs text-[#8E8580] line-through font-sans font-normal">
                              ₹{LAMO_MRP.standard.toLocaleString('en-IN')}
                            </span>
                          </p>
                          <ul className="mt-2.5 space-y-1.5 text-[11.5px] leading-snug text-[#463F3C]">
                            <li>✅ Personal author website (yourname.inkfetish.in)</li>
                            <li>✅ Digital certificate &amp; appreciation letter + Published in the anthology</li>
                          </ul>
                        </div>
                      </button>

                      {/* Premium ₹699 */}
                      <button
                        type="button"
                        onClick={() => handleSelectPackage('premium')}
                        className={`lamo-focus text-left p-4 rounded-xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                          packageType === 'premium'
                            ? 'border-[#C41E2B] bg-[#FFF8F8]'
                            : 'border-[#E7DFD6] bg-white hover:border-[#C7BDB3]'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-xs font-semibold text-[#C41E2B]">
                                Premium Box
                              </span>
                              <span className="text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full bg-[#C41E2B] text-white">
                                Physical Kit Delivery
                              </span>
                            </div>
                            <span
                              className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                                packageType === 'premium'
                                  ? 'bg-[#C41E2B] border-[#C41E2B] text-white'
                                  : 'border-[#C7BDB3]'
                              }`}
                            >
                              {packageType === 'premium' && <Check className="w-2.5 h-2.5" />}
                            </span>
                          </div>
                          <p className="lamo-serif text-2xl font-bold text-[#181414] mt-1.5">
                            ₹{LAMO_PRICES.premium}{' '}
                            <span className="text-xs text-[#8E8580] line-through font-sans font-normal">
                              ₹{LAMO_MRP.premium.toLocaleString('en-IN')}
                            </span>
                          </p>
                          <p className="mt-2 text-[11px] font-semibold text-[#C41E2B]">
                            Everything in Standard +
                          </p>
                          <ul className="mt-1 space-y-1.5 text-[11.5px] leading-snug text-[#463F3C]">
                            <li>✅ Physical book delivered to your home 📦</li>
                            <li>✅ Laminated Certificate + Medal of Honor</li>
                          </ul>
                        </div>
                      </button>
                    </div>

                    {/* INSTANT DELIVERY ADDRESS FIELDS FOR ₹699 PREMIUM */}
                    <AnimatePresence initial={false}>
                      {packageType === 'premium' && (
                        <motion.div
                          ref={addressRef}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.24, ease: 'easeOut' }}
                          className="overflow-hidden"
                        >
                          <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E7DFD6] space-y-3.5">
                            <div className="flex items-center gap-2 text-[#181414]">
                              <MapPin className="w-4 h-4 text-[#C41E2B] shrink-0" />
                              <div>
                                <p className="text-xs font-semibold">
                                  Doorstep Delivery Address (for your ₹{LAMO_PRICES.premium} Premium Box)
                                </p>
                              </div>
                            </div>

                            <div>
                              <label
                                htmlFor="lamo-house-no"
                                className="block text-[11px] font-semibold text-[#463F3C] mb-1"
                              >
                                House / Flat / Floor No. <span className="text-[#C41E2B]">*</span>
                              </label>
                              <input
                                id="lamo-house-no"
                                type="text"
                                required
                                placeholder="e.g., Flat 4B, House No. 12, 2nd Floor"
                                value={form.houseNo}
                                onChange={(e) => updateField('houseNo', e.target.value)}
                                className="lamo-focus w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#D9D0C7] text-[#181414] placeholder:text-[#9C928C] text-base sm:text-sm focus:border-[#C41E2B]"
                              />
                            </div>

                            <div>
                              <label
                                htmlFor="lamo-address"
                                className="block text-[11px] font-semibold text-[#463F3C] mb-1"
                              >
                                Full Address / Street / Landmark <span className="text-[#C41E2B]">*</span>
                              </label>
                              <input
                                id="lamo-address"
                                type="text"
                                required
                                placeholder="Building, Street, Locality, Nearby Landmark"
                                value={form.address}
                                onChange={(e) => updateField('address', e.target.value)}
                                className="lamo-focus w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#D9D0C7] text-[#181414] placeholder:text-[#9C928C] text-base sm:text-sm focus:border-[#C41E2B]"
                              />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              <div>
                                <label
                                  htmlFor="lamo-city"
                                  className="block text-[11px] font-semibold text-[#463F3C] mb-1"
                                >
                                  City <span className="text-[#C41E2B]">*</span>
                                </label>
                                <input
                                  id="lamo-city"
                                  type="text"
                                  required
                                  placeholder="New Delhi"
                                  value={form.city}
                                  onChange={(e) => updateField('city', e.target.value)}
                                  className="lamo-focus w-full px-3 py-2.5 rounded-lg bg-white border border-[#D9D0C7] text-[#181414] placeholder:text-[#9C928C] text-base sm:text-sm focus:border-[#C41E2B]"
                                />
                              </div>
                              <div>
                                <label
                                  htmlFor="lamo-state"
                                  className="block text-[11px] font-semibold text-[#463F3C] mb-1"
                                >
                                  State <span className="text-[#C41E2B]">*</span>
                                </label>
                                <select
                                  id="lamo-state"
                                  required
                                  value={form.state}
                                  onChange={(e) => updateField('state', e.target.value)}
                                  className="lamo-focus w-full px-3 py-2.5 rounded-lg bg-white border border-[#D9D0C7] text-[#181414] text-base sm:text-sm focus:border-[#C41E2B]"
                                >
                                  <option value="" disabled>
                                    Select State
                                  </option>
                                  {INDIAN_STATES_AND_UTS.map((st) => (
                                    <option key={st} value={st}>
                                      {st}
                                    </option>
                                  ))}
                                </select>
                              </div>
                              <div>
                                <label
                                  htmlFor="lamo-pincode"
                                  className="block text-[11px] font-semibold text-[#463F3C] mb-1"
                                >
                                  PIN Code <span className="text-[#C41E2B]">*</span>
                                </label>
                                <input
                                  id="lamo-pincode"
                                  type="text"
                                  inputMode="numeric"
                                  maxLength={6}
                                  required
                                  placeholder="110001"
                                  value={form.pincode}
                                  onChange={(e) =>
                                    updateField(
                                      'pincode',
                                      e.target.value.replace(/\D/g, '').slice(0, 6)
                                    )
                                  }
                                  className="lamo-focus w-full px-3 py-2.5 rounded-lg bg-white border border-[#D9D0C7] text-[#181414] placeholder:text-[#9C928C] text-base sm:text-sm focus:border-[#C41E2B]"
                                />
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {error && (
                      <div
                        role="alert"
                        className="text-xs text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-xl px-4 py-3 space-y-2.5"
                      >
                        <p className="font-medium leading-relaxed">{error}</p>
                        {hasAttemptedPayment && (
                          <button
                            type="button"
                            onClick={handleManualVerifyRecovery}
                            disabled={isVerifyingRecovery || isProcessing}
                            className="lamo-focus inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#FCA5A5] text-[#991B1B] hover:bg-[#FFF5F5] text-[11px] font-semibold cursor-pointer disabled:opacity-50"
                          >
                            <RefreshCw
                              className={`w-3.5 h-3.5 ${isVerifyingRecovery ? 'animate-spin' : ''}`}
                            />
                            <span>Already Paid? Verify My Payment</span>
                          </button>
                        )}
                      </div>
                    )}

                    {!error && hasAttemptedPayment && !isProcessing && (
                      <div className="flex items-center justify-between gap-3 rounded-xl bg-[#EEF5FC] border border-[#CFE2F4] px-3.5 py-2.5 text-xs text-[#24527A]">
                        <span>Already completed payment on UPI/Card?</span>
                        <button
                          type="button"
                          onClick={handleManualVerifyRecovery}
                          disabled={isVerifyingRecovery}
                          className="lamo-focus shrink-0 font-semibold underline underline-offset-2 hover:text-[#181414] cursor-pointer disabled:opacity-50"
                        >
                          {isVerifyingRecovery ? 'Checking...' : 'Verify Status'}
                        </button>
                      </div>
                    )}

                    {statusMessage && (
                      <div className="flex items-center gap-2 text-xs text-[#3A3330] bg-[#FAF7F2] border border-[#E7DFD6] rounded-lg px-3.5 py-2.5">
                        <Loader2 className="w-4 h-4 animate-spin text-[#C41E2B] shrink-0" />
                        <span>{statusMessage}</span>
                      </div>
                    )}
                  </form>
                )}

                {/* STEP 3: INSTANT UNLOCK */}
                {step === 3 && (
                  <div className="py-10 text-center space-y-4">
                    <div className="w-12 h-12 mx-auto rounded-full bg-[#DCFCE7] text-[#15803D] flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h3 className="lamo-serif text-2xl font-semibold text-[#181414]">
                      Welcome, {form.customerName.split(' ')[0] || 'Author'}
                    </h3>
                    <p className="text-sm text-[#5D5551] max-w-sm mx-auto">
                      Your {activePkg?.name || 'Co-Author'} (₹{activePkg?.price || 499}) payment is confirmed. Opening your Writer Submission Portal now...
                    </p>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() =>
                          router.push(`/love-at-minus-one/submit/${packageType}?paid=1`)
                        }
                        className="lamo-focus inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#C41E2B] hover:bg-[#9E1520] text-white text-sm font-semibold cursor-pointer"
                      >
                        <span>Open Writer Submission Portal</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Sticky Bottom Footer for Step 2 (Always Visible + iOS Safe Area) */}
              {step === 2 && (
                <div className="px-5 sm:px-8 pt-3.5 pb-[max(0.9rem,env(safe-area-inset-bottom))] sm:py-4 border-t border-[#EFE9E2] bg-white shrink-0 flex items-center gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    disabled={isProcessing}
                    onClick={() => setStep(1)}
                    className="lamo-focus min-h-[46px] px-3.5 sm:px-4 py-3 rounded-lg border border-[#D9D0C7] hover:border-[#181414] text-xs sm:text-sm font-medium text-[#3A3330] flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 disabled:opacity-40"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <button
                    type="submit"
                    form="lamo-checkout-step2"
                    disabled={isProcessing || !packageType}
                    className="lamo-focus lamo-cta-shine flex-1 min-h-[46px] py-3 px-4 sm:px-5 rounded-lg bg-[#C41E2B] hover:bg-[#9E1520] text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Processing...</span>
                      </>
                    ) : !activePkg ? (
                      <span>Select a Package Above to Pay</span>
                    ) : (
                      <>
                        <Lock className="w-3.5 h-3.5 shrink-0" />
                        <span>{`Pay ₹${activePkg.price} & Open Writer Portal`}</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
