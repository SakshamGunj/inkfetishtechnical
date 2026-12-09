'use client';

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  BookOpen,
  Package,
  HeartHandshake,
  Truck,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  X,
  Loader2,
  RefreshCw,
  Check,
  MapPin,
} from 'lucide-react';
import { BookQuillEmblem } from '@/components/contests/GreatIndianPoetryChallengeClient';
import {
  GipcKitPaidReceipt,
  pollGipcKitPaymentStatus,
  readGipcKitDraft,
  readGipcKitPaidReceipt,
  readRememberedGipcKitOrderIds,
  rememberGipcKitOrderId,
  saveGipcKitDraft,
  saveGipcKitPaidReceipt,
  verifyGipcKitPaymentStatus,
} from '@/lib/gipcKitVerifyClient';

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

type PackageId = 'without-book' | 'with-book';

interface KitPackage {
  id: PackageId;
  badge: string;
  name: string;
  price: number;
  costNote: string;
  highlight?: boolean;
  items: string[];
}

const KIT_PACKAGES: KitPackage[] = [
  {
    id: 'without-book',
    badge: 'PACKAGE 01 · WITHOUT BOOK',
    name: 'Essential Poet Kit',
    price: 399,
    costNote: 'You are paying only Printing + Packaging + Team Labour charges',
    items: [
      'High-Quality Laminated Certificate',
      'Premium Medal (Big Dial)',
      'Official Merit Appreciation Letter',
      'Safe Protective Packaging & Pan-India Dispatch',
    ],
  },
  {
    id: 'with-book',
    badge: 'PACKAGE 02 · WITH BOOK',
    name: 'Premium Poet Kit',
    price: 599,
    costNote: 'You are paying only Printing + Packaging + Team Labour charges',
    highlight: true,
    items: [
      '"The Poets of 21st Century" Official Anthology Book (Where Your Poem Is Published with Your Real Name)',
      'High-Quality Laminated Certificate',
      'Premium Medal (Big Dial)',
      'Official Merit Appreciation Letter',
      'Safe Protective Box Packaging & Pan-India Dispatch',
    ],
  },
];

function optimizeCloudinary(url: string, transform: string): string {
  return url.replace('/image/upload/', `/image/upload/${transform}/`);
}

const OFFICIAL_BOOK_COVER = optimizeCloudinary(
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796769244/A_National_Poetry_Anthology_Book_Cover_1_n1rcr8.png',
  'f_auto,q_auto,w_520'
);

const OFFICIAL_BOOK_KIT_PREVIEW = optimizeCloudinary(
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796769432/ChatGPT_Image_Dec_9_2026_04_01_32_AM_1_kxaigu.png',
  'f_auto,q_auto,w_520'
);

const GALLERY_ROW_1 = [
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897600/WhatsApp_Image_2026-04-09_at_2.59.25_PM-compressed_in2led.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074779/kjz1kupw8bcguf8zyljh_fsybmu.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897599/WhatsApp_Image_2026-04-09_at_2.53.04_PM-compressed_wsnhmu.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897599/WhatsApp_Image_2026-04-07_at_8.39.44_PM-compressed_ztxsge.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074778/rgvixl7qa3sbhsnwoey2_yf60xj.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897598/WhatsApp_Image_2026-04-07_at_8.39.44_PM_2_-compressed_hfr0wv.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897598/WhatsApp_Image_2026-04-07_at_8.39.44_PM_1_-compressed_gjnlck.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074776/fsuoadfm7ilholq1wnfi_yzexyh.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897597/WhatsApp_Image_2026-04-04_at_12.20.06_PM_1_-compressed_lrqjv2.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897597/WhatsApp_Image_2026-04-03_at_10.52.05_AM_2_-compressed_m2qlui.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074756/cfp0qmflwa2tyyohgn7k_qexays.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897597/WhatsApp_Image_2026-04-03_at_10.52.05_AM_1_-compressed_uphqxg.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897596/WhatsApp_Image_2026-04-03_at_10.52.04_AM_1_-compressed_pp9tww.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074754/c0w9hczpz3lvilypim0k_xozmwm.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897596/WhatsApp_Image_2026-04-02_at_5.42.20_PM-compressed_sq3utn.webp',
].map((u) => optimizeCloudinary(u, 'f_auto,q_auto,w_240,h_240,c_fill,g_auto'));

const GALLERY_ROW_2 = [
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1776100331/WhatsApp_Image_2026-04-13_at_9.06.50_PM-compressed_f54p62.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074780/ypbbmtdcnvxzvcwzpnyu_wcbo2r.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1776100331/WhatsApp_Image_2026-04-13_at_9.06.50_PM_1_-compressed_bla9w8.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1776100331/WhatsApp_Image_2026-04-13_at_9.06.49_PM-compressed_krdg8g.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074778/wpbjmzc94im3gzne0mqg_rni5yw.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1776100330/WhatsApp_Image_2026-04-13_at_9.06.49_PM_1_-compressed_ylopb7.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1776100330/WhatsApp_Image_2026-04-13_at_9.06.50_PM_2_-compressed_nrkzf4.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074776/h5tem2olvtadqsg879rn_abrooc.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1776100330/WhatsApp_Image_2026-04-13_at_8.12.24_PM-compressed_skr10b.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775926450/WhatsApp_Image_2026-04-11_at_7.20.21_PM_1_-compressed_hgkckw.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074762/cwphxbiwsmqxqw0c2ych_j9sxef.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775926445/WhatsApp_Image_2026-04-11_at_7.20.21_PM-compressed_fxtkcv.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897595/WhatsApp_Image_2026-04-02_at_5.17.33_PM_3_-compressed_kosajj.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074758/dpqv5jptmtgzffmlcdxm_qjnlz2.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897594/WhatsApp_Image_2026-04-02_at_5.17.33_PM_2_-compressed_sz4wld.webp',
].map((u) => optimizeCloudinary(u, 'f_auto,q_auto,w_240,h_240,c_fill,g_auto'));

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
  'Delhi (NCT)',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry',
];

export default function GreatIndianPoetryKitClient() {
  const [selectedPackage, setSelectedPackage] = useState<PackageId>('with-book');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [paidOrder, setPaidOrder] = useState<GipcKitPaidReceipt | null>(null);
  const [isVerifyingReturn, setIsVerifyingReturn] = useState(false);
  const [returnVerifyError, setReturnVerifyError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isVerifyingRecovery, setIsVerifyingRecovery] = useState(false);
  const [hasAttemptedPayment, setHasAttemptedPayment] = useState(false);
  const [paymentError, setPaymentError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [copiedId, setCopiedId] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    whatsapp: '',
    email: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });

  const activePkg =
    KIT_PACKAGES.find((p) => p.id === selectedPackage) || KIT_PACKAGES[1];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Helper to commit a backend-verified PAID order to state + localStorage
  const commitVerifiedPaidOrder = (params: {
    orderId: string;
    packageId?: PackageId;
    packageName?: string;
    amount?: number;
    fullName?: string;
    whatsapp?: string;
    email?: string;
    address?: string;
    city?: string;
    state?: string;
    cityState?: string;
    pincode?: string;
    paidAt?: string;
  }) => {
    const draft = readGipcKitDraft();
    const existing = readGipcKitPaidReceipt();
    const pkgId: PackageId =
      params.packageId || existing?.packageId || draft?.packageId || selectedPackage;
    const pkgMeta = KIT_PACKAGES.find((p) => p.id === pkgId) || KIT_PACKAGES[1];

    const resolvedCity = params.city || formData.city || existing?.city || draft?.city || '';
    const resolvedState = params.state || formData.state || existing?.state || draft?.state || '';
    const resolvedCityState =
      params.cityState ||
      [resolvedCity, resolvedState].filter(Boolean).join(', ') ||
      existing?.cityState ||
      draft?.cityState ||
      '';

    const saved = saveGipcKitPaidReceipt({
      orderId: params.orderId,
      packageId: pkgId,
      packageName:
        params.packageName ||
        (pkgId === 'with-book'
          ? 'Premium Poet Kit (With Book)'
          : 'Essential Poet Kit (Without Book)'),
      amount: params.amount || pkgMeta.price,
      fullName: params.fullName || formData.fullName || existing?.fullName || draft?.fullName || '',
      whatsapp: params.whatsapp || formData.whatsapp || existing?.whatsapp || draft?.whatsapp || '',
      email: params.email || formData.email || existing?.email || draft?.email || '',
      address: params.address || formData.address || existing?.address || draft?.address || '',
      city: resolvedCity,
      state: resolvedState,
      cityState: resolvedCityState,
      pincode: params.pincode || formData.pincode || existing?.pincode || draft?.pincode || '',
      paidAt: params.paidAt || existing?.paidAt || new Date().toISOString(),
      backendVerified: true,
    });

    setPaidOrder(saved);
    setIsDrawerOpen(false);
    setPaymentError('');
    setStatusMessage('');
    setReturnVerifyError('');
  };

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 640px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Load localStorage state, prefill draft, handle Cashfree return URL, & run background verification
  useEffect(() => {
    const savedPaid = readGipcKitPaidReceipt();
    if (savedPaid) {
      setPaidOrder(savedPaid);
    }

    const draft = readGipcKitDraft();
    if (draft) {
      setFormData((prev) => ({
        fullName: draft.fullName || prev.fullName,
        whatsapp: draft.whatsapp || prev.whatsapp,
        email: draft.email || prev.email,
        address: draft.address || prev.address,
        city: draft.city || prev.city,
        state: draft.state || prev.state,
        pincode: draft.pincode || prev.pincode,
      }));
      if (draft.packageId) {
        setSelectedPackage(draft.packageId);
      }
    }

    const rememberedIds = readRememberedGipcKitOrderIds();
    if (rememberedIds.length > 0) {
      setHasAttemptedPayment(true);
    }

    // Check if returning from Cashfree redirect (?order_id=...)
    const params = new URLSearchParams(window.location.search);
    const returnOrderId = params.get('order_id');

    if (returnOrderId) {
      rememberGipcKitOrderId(returnOrderId);
      setIsVerifyingReturn(true);
      setReturnVerifyError('');

      void pollGipcKitPaymentStatus({
        orderId: returnOrderId,
        orderIds: [returnOrderId, ...rememberedIds],
        phone: draft?.whatsapp || savedPaid?.whatsapp,
        email: draft?.email || savedPaid?.email,
        attempts: 5,
      }).then((result) => {
        setIsVerifyingReturn(false);
        // Clean URL query params
        try {
          window.history.replaceState({}, '', '/great-indian-poetry-challenge/kit');
        } catch {
          // ignore history error
        }

        if (result.paid && result.orderId) {
          commitVerifiedPaidOrder({
            orderId: result.orderId,
            packageId: result.packageId,
            packageName: result.packageName,
            amount: result.amount,
            fullName: result.fullName,
            whatsapp: result.whatsapp,
            email: result.email,
            address: result.address,
            city: result.city,
            state: result.state,
            cityState: result.cityState,
            pincode: result.pincode,
            paidAt: result.paidAt,
          });
          setTimeout(() => scrollToSection('packages-section'), 150);
        } else if (!savedPaid) {
          setReturnVerifyError(
            result.failureReason ||
              'Payment could not be confirmed yet. If amount was deducted, tap "Verify Payment" below.'
          );
        }
      });
      return;
    }

    // Silent background verification on page load (handles closed-tab UPI payments seamlessly)
    const phoneToVerify = savedPaid?.whatsapp || draft?.whatsapp || '';
    const emailToVerify = savedPaid?.email || draft?.email || '';
    const orderIdsToVerify = Array.from(
      new Set([...(savedPaid?.orderId ? [savedPaid.orderId] : []), ...rememberedIds])
    );

    if (orderIdsToVerify.length > 0 || phoneToVerify.length === 10) {
      const verifier = !savedPaid && orderIdsToVerify.length > 0
        ? pollGipcKitPaymentStatus({
            orderId: orderIdsToVerify[0],
            orderIds: orderIdsToVerify,
            phone: phoneToVerify,
            email: emailToVerify,
            attempts: 2,
          })
        : verifyGipcKitPaymentStatus({
            orderId: savedPaid?.orderId || orderIdsToVerify[0],
            orderIds: orderIdsToVerify,
            phone: phoneToVerify,
            email: emailToVerify,
          });

      void verifier.then((result) => {
        if (result.paid && result.orderId) {
          commitVerifiedPaidOrder({
            orderId: result.orderId,
            packageId: result.packageId,
            packageName: result.packageName,
            amount: result.amount,
            fullName: result.fullName,
            whatsapp: result.whatsapp,
            email: result.email,
            address: result.address,
            city: result.city,
            state: result.state,
            cityState: result.cityState,
            pincode: result.pincode,
            paidAt: result.paidAt,
          });
        }
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto background-verify whenever user returns from a UPI app (GPay/PhonePe/Paytm) to this tab
  useEffect(() => {
    if (paidOrder || !hasAttemptedPayment) return;

    let checking = false;
    const runTabReturnCheck = async () => {
      if (checking || document.visibilityState === 'hidden') return;
      const rememberedIds = readRememberedGipcKitOrderIds();
      const draft = readGipcKitDraft();
      const phone = formData.whatsapp || draft?.whatsapp || '';
      if (rememberedIds.length === 0 && phone.length !== 10) return;

      checking = true;
      try {
        const result = await verifyGipcKitPaymentStatus({
          orderId: rememberedIds[0],
          orderIds: rememberedIds,
          phone,
          email: formData.email || draft?.email || '',
        });
        if (result.paid && result.orderId) {
          commitVerifiedPaidOrder({
            orderId: result.orderId,
            packageId: result.packageId,
            packageName: result.packageName,
            amount: result.amount,
            fullName: result.fullName,
            whatsapp: result.whatsapp,
            email: result.email,
            address: result.address,
            city: result.city,
            state: result.state,
            cityState: result.cityState,
            pincode: result.pincode,
            paidAt: result.paidAt,
          });
          setIsProcessing(false);
        }
      } finally {
        checking = false;
      }
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        void runTabReturnCheck();
      }
    };
    const onFocus = () => {
      void runTabReturnCheck();
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('focus', onFocus);
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('focus', onFocus);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paidOrder, hasAttemptedPayment, formData.whatsapp, formData.email]);

  useEffect(() => {
    if (!isDrawerOpen) return;
    // Preload Cashfree JS SDK while user enters their delivery details for instant launch
    void loadCashfreeSdk().catch(() => {});

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isProcessing) setIsDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isDrawerOpen, isProcessing]);

  const handleSelectPackage = (pkgId: PackageId) => {
    if (paidOrder) {
      scrollToSection('packages-section');
      return;
    }
    setSelectedPackage(pkgId);
    setPaymentError('');
    setStatusMessage('');
    setIsDrawerOpen(true);
  };

  const handleCopyOrderId = () => {
    if (!paidOrder?.orderId) return;
    navigator.clipboard?.writeText(paidOrder.orderId);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  const handleVerifyExistingPayment = async () => {
    setIsVerifyingRecovery(true);
    setPaymentError('');
    setReturnVerifyError('');
    setStatusMessage('Verifying your payment with Cashfree...');

    const rememberedIds = readRememberedGipcKitOrderIds();
    const result = await pollGipcKitPaymentStatus({
      orderIds: rememberedIds,
      phone: formData.whatsapp,
      email: formData.email,
      attempts: 3,
    });

    setIsVerifyingRecovery(false);
    setStatusMessage('');

    if (result.paid && result.orderId) {
      commitVerifiedPaidOrder({
        orderId: result.orderId,
        packageId: result.packageId,
        packageName: result.packageName,
        amount: result.amount,
        fullName: result.fullName,
        whatsapp: result.whatsapp,
        email: result.email,
        address: result.address,
        city: result.city,
        state: result.state,
        cityState: result.cityState,
        pincode: result.pincode,
        paidAt: result.paidAt,
      });
      setTimeout(() => scrollToSection('packages-section'), 150);
    } else {
      const msg =
        result.failureReason ||
        'No completed payment found yet. If money was deducted, please wait 30 seconds and try verifying again.';
      setPaymentError(msg);
      if (!isDrawerOpen) setReturnVerifyError(msg);
    }
  };

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (paidOrder || isProcessing) return;

    setPaymentError('');
    setStatusMessage('');

    const cleanPhone = formData.whatsapp.replace(/\D/g, '');
    const cleanPin = formData.pincode.replace(/\D/g, '');
    const combinedCityState = [formData.city.trim(), formData.state.trim()].filter(Boolean).join(', ');

    if (formData.fullName.trim().length < 2) {
      setPaymentError('Please enter your full name.');
      return;
    }
    if (cleanPhone.length !== 10) {
      setPaymentError('Please enter a valid 10-digit WhatsApp number.');
      return;
    }
    if (!formData.email.trim().includes('@')) {
      setPaymentError('Please enter a valid email address.');
      return;
    }
    if (
      formData.address.trim().length < 5 ||
      !formData.city.trim() ||
      !formData.state.trim() ||
      cleanPin.length !== 6
    ) {
      setPaymentError(
        'Please enter your complete delivery address (House/Area), City, State, and 6-digit Pincode.'
      );
      return;
    }

    // Save draft locally so details survive redirects / refreshes
    saveGipcKitDraft({
      ...formData,
      cityState: combinedCityState,
      whatsapp: cleanPhone,
      pincode: cleanPin,
      packageId: selectedPackage,
    });

    setIsProcessing(true);
    setStatusMessage('Creating secure Cashfree order...');

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 12000);
      let res: Response;
      try {
        res = await fetch('/api/great-indian-poetry-challenge/kit/create-order', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            packageId: selectedPackage,
            fullName: formData.fullName.trim(),
            whatsapp: cleanPhone,
            email: formData.email.trim().toLowerCase(),
            address: formData.address.trim(),
            city: formData.city.trim(),
            state: formData.state.trim(),
            cityState: combinedCityState,
            pincode: cleanPin,
          }),
          signal: controller.signal,
        });
      } finally {
        clearTimeout(timeoutId);
      }

      const data = await res.json();

      if (!res.ok) {
        setPaymentError(data.error || 'Could not initiate payment. Please try again.');
        setStatusMessage('');
        setIsProcessing(false);
        return;
      }

      // Server-side duplicate protection: user already paid with this WhatsApp number
      if (data.already_paid && data.order_id) {
        commitVerifiedPaidOrder({
          orderId: data.order_id,
          packageId: data.package_id,
          packageName: data.package_name,
          amount: data.amount,
          fullName: data.full_name,
          whatsapp: data.whatsapp,
          email: data.email,
          address: data.address,
          city: data.city,
          state: data.state,
          cityState: data.city_state,
          pincode: data.pincode,
          paidAt: data.paid_at,
        });
        setIsProcessing(false);
        setTimeout(() => scrollToSection('packages-section'), 150);
        return;
      }

      if (!data.payment_session_id || !data.order_id) {
        setPaymentError('Invalid payment session returned. Please try again.');
        setStatusMessage('');
        setIsProcessing(false);
        return;
      }

      rememberGipcKitOrderId(data.order_id);
      setHasAttemptedPayment(true);
      setStatusMessage('Opening Cashfree secure checkout...');

      const CashfreeConstructor = await loadCashfreeSdk();
      const cashfree = CashfreeConstructor({
        mode: data.cashfree_mode === 'sandbox' ? 'sandbox' : 'production',
      });

      const checkoutResult = await cashfree.checkout({
        paymentSessionId: data.payment_session_id,
        redirectTarget: '_modal',
      });

      // If browser redirected away, return_url handler takes over on return
      if (checkoutResult?.redirect) {
        return;
      }

      // Always verify with backend (never trust client modal result alone!)
      setStatusMessage('Verifying payment with Cashfree...');
      const verifyResult = await pollGipcKitPaymentStatus({
        orderId: data.order_id,
        orderIds: [data.order_id],
        phone: cleanPhone,
        email: formData.email.trim().toLowerCase(),
        attempts: 4,
      });

      if (verifyResult.paid && verifyResult.orderId) {
        commitVerifiedPaidOrder({
          orderId: verifyResult.orderId,
          packageId: verifyResult.packageId || selectedPackage,
          packageName: verifyResult.packageName,
          amount: verifyResult.amount,
          fullName: verifyResult.fullName || formData.fullName.trim(),
          whatsapp: verifyResult.whatsapp || cleanPhone,
          email: verifyResult.email || formData.email.trim().toLowerCase(),
          address: verifyResult.address || formData.address.trim(),
          city: verifyResult.city || formData.city.trim(),
          state: verifyResult.state || formData.state.trim(),
          cityState: verifyResult.cityState || combinedCityState,
          pincode: verifyResult.pincode || cleanPin,
          paidAt: verifyResult.paidAt,
        });
        setIsProcessing(false);
        setTimeout(() => scrollToSection('packages-section'), 150);
      } else {
        setStatusMessage('');
        setPaymentError(
          verifyResult.failureReason ||
            checkoutResult?.error?.message ||
            'Payment was not completed. If money was deducted, click "Already Paid? Verify Payment" below.'
        );
        setIsProcessing(false);
      }
    } catch (err: any) {
      console.error('Cashfree kit checkout error:', err);
      setStatusMessage('');
      setPaymentError(err?.message || 'Unable to launch payment gateway. Please try again.');
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#010B2E] text-white font-['Poppins',sans-serif] selection:bg-pink-400 selection:text-[#010B2E] relative overflow-x-hidden">
      {/* Same Royal Blue Poster Styles as Challenge Page */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Damion&family=Poppins:wght@400;500;600;700;800;900&family=Satisfy&display=swap');

        .font-poetry-script {
          font-family: 'Damion', 'Satisfy', cursive;
        }

        .royal-poster-bg {
          background:
            radial-gradient(circle at 50% 34%, rgba(16, 82, 240, 0.94) 0%, rgba(5, 38, 145, 0.96) 46%, rgba(1, 11, 48, 1) 100%);
        }

        .royal-section-bg {
          background:
            radial-gradient(circle at 50% 0%, rgba(12, 62, 198, 0.5) 0%, rgba(2, 14, 58, 0.98) 70%, rgba(1, 9, 38, 1) 100%);
        }

        @keyframes kit-marquee-left {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }

        @keyframes kit-marquee-right {
          0% { transform: translate3d(-50%, 0, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }

        .kit-track-left {
          display: flex;
          width: max-content;
          will-change: transform;
          backface-visibility: hidden;
          animation: kit-marquee-left 36s linear infinite;
        }

        .kit-track-right {
          display: flex;
          width: max-content;
          will-change: transform;
          backface-visibility: hidden;
          animation: kit-marquee-right 36s linear infinite;
        }

        @keyframes gold-shimmer-sweep {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .gold-shiny-pill {
          background: linear-gradient(120deg, #FDE68A 0%, #F59E0B 35%, #FEF3C7 55%, #D97706 80%, #FCD34D 100%);
          background-size: 220% 220%;
          animation: gold-shimmer-sweep 4s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .kit-track-left,
          .kit-track-right,
          .gold-shiny-pill {
            animation: none;
          }
        }
      `}</style>

      {/* ══════════════════════════════════════════════════════════════════════
          1. HERO SECTION — SAME ROYAL BLUE POSTER AESTHETIC
         ══════════════════════════════════════════════════════════════════════ */}
      <section className="relative royal-poster-bg pt-9 pb-12 sm:pt-14 sm:pb-16 px-5 sm:px-6 overflow-hidden">
        <div className="pointer-events-none absolute top-[32%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] sm:w-[540px] h-[260px] sm:h-[540px] rounded-full bg-blue-500/20 blur-[70px] sm:blur-[100px]" />

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center">
          {/* INITIATIVE BY ink.fetish */}
          <div className="mb-2 sm:mb-4">
            <p className="text-[10px] sm:text-sm tracking-[0.28em] uppercase font-medium text-white/90 mb-0.5">
              INITIATIVE BY
            </p>
            <div className="text-2xl sm:text-4xl font-extrabold tracking-[-0.04em] text-white leading-none">
              ink.fetish
            </div>
          </div>

          {/* OPEN BOOK & QUILL ARTWORK */}
          <div className="w-full my-1 sm:my-2">
            <BookQuillEmblem className="w-full max-w-[230px] xs:max-w-[260px] sm:max-w-[360px]" />
          </div>

          {/* STACKED TITLE TYPOGRAPHY */}
          <div className="mt-1 sm:mt-2 flex flex-col items-center select-none">
            <span className="text-[1.6rem] xs:text-[1.85rem] sm:text-5xl font-extrabold tracking-[-0.03em] text-white leading-[1.02] drop-shadow-[0_4px_20px_rgba(0,10,50,0.5)]">
              The Great
            </span>

            <h1 className="flex flex-col items-center">
              <span className="text-[3.2rem] xs:text-[3.7rem] sm:text-[6rem] font-black lowercase tracking-[-0.045em] text-white leading-[0.86] drop-shadow-[0_6px_25px_rgba(0,10,50,0.55)]">
                indian
              </span>
              <span className="font-poetry-script text-[2.85rem] xs:text-[3.3rem] sm:text-[5.2rem] text-white leading-[0.9] -mt-1 sm:-mt-2 px-3 drop-shadow-[0_6px_24px_rgba(0,12,60,0.75)]">
                official kit
              </span>
            </h1>
          </div>

          {/* ZERO-PROFIT PROMISE BADGE */}
          <div className="mt-6 max-w-md rounded-2xl bg-[#020E3B]/75 border border-white/20 px-4 py-3.5 text-center backdrop-blur-sm">
            <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.18em] text-pink-200 mb-1">
              <HeartHandshake className="w-3.5 h-3.5 text-pink-300" />
              <span>
                MADE WITH LOVE · BY <span className="lowercase tracking-normal">ink.fetish</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed">
              We&apos;re not keeping a single rupee of profit here — it simply covers{' '}
              <strong className="text-white">printing, packaging &amp; our hardworking team</strong>, so you can hold a piece of your poetry journey in your hands.
            </p>
          </div>

          {/* 3-COLUMN MICRO STRIP (Matches Challenge Poster) */}
          <div className="w-full max-w-2xl mt-7 sm:mt-10 grid grid-cols-3 divide-x divide-white/30">
            <div className="px-2 sm:px-4 flex flex-col items-center text-center">
              <HeartHandshake className="w-5 h-5 sm:w-6 sm:h-6 text-white mb-1.5" />
              <span className="text-[8px] sm:text-[11px] uppercase tracking-[0.06em] sm:tracking-[0.14em] text-white/80 font-medium leading-tight mb-0.5">
                OUR PROFIT
              </span>
              <span className="text-xs sm:text-lg font-extrabold text-white leading-tight">
                ₹0 Profit
              </span>
            </div>

            <div className="px-2 sm:px-4 flex flex-col items-center text-center">
              <BookOpen className="w-5 h-5 sm:w-6 sm:h-6 text-white mb-1.5" />
              <span className="text-[8px] sm:text-[11px] uppercase tracking-[0.06em] sm:tracking-[0.14em] text-white/80 font-medium leading-tight mb-0.5">
                OPTIONS
              </span>
              <span className="text-xs sm:text-lg font-extrabold text-white leading-tight">
                2 Packages
              </span>
            </div>

            <div className="px-2 sm:px-4 flex flex-col items-center text-center">
              <Truck className="w-5 h-5 sm:w-6 sm:h-6 text-white mb-1.5" />
              <span className="text-[8px] sm:text-[11px] uppercase tracking-[0.06em] sm:tracking-[0.14em] text-white/80 font-medium leading-tight mb-0.5">
                DELIVERY RATE
              </span>
              <span className="text-xs sm:text-lg font-extrabold text-white leading-tight">
                98% India
              </span>
            </div>
          </div>

          {/* PRIMARY WHITE CTA BUTTON + DELIVERY TRUST LINE */}
          <div className="mt-8 sm:mt-10 w-full max-w-sm flex flex-col items-center gap-3">
            {paidOrder ? (
              <button
                type="button"
                onClick={() => scrollToSection('packages-section')}
                className="w-full rounded-full bg-emerald-400 hover:bg-emerald-300 text-[#010B2E] py-3.5 sm:py-4 px-6 text-xs sm:text-sm font-black uppercase tracking-[0.16em] shadow-[0_8px_30px_rgba(52,211,153,0.35)] active:scale-[0.99] transition-all duration-300 flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>KIT ALREADY PURCHASED · VIEW ORDER</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => scrollToSection('packages-section')}
                className="w-full rounded-full bg-white hover:bg-blue-50 text-[#010B2E] py-3.5 sm:py-4 px-6 text-xs sm:text-base font-extrabold uppercase tracking-[0.18em] sm:tracking-[0.22em] shadow-[0_8px_30px_rgba(255,255,255,0.28)] active:scale-[0.99] transition-all duration-300"
              >
                CHOOSE YOUR KIT PACKAGE
              </button>
            )}

            <div className="inline-flex items-start sm:items-center justify-center gap-1.5 text-[11px] sm:text-xs font-medium text-blue-100/90 leading-relaxed max-w-xs sm:max-w-sm">
              <Truck className="w-3.5 h-3.5 text-emerald-300 shrink-0 mt-0.5 sm:mt-0" />
              <span>
                Shipped via India&apos;s top courier partners depending on your location
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          1.5 COMPACT 2-ROW COMMUNITY & UNBOXING IMAGE SLIDER (GPU-SMOOTH)
         ══════════════════════════════════════════════════════════════════════ */}
      <section className="relative bg-[#010B2E] py-5 sm:py-7 border-t border-white/10 overflow-hidden">
        <p className="text-center text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-blue-200/80 font-semibold mb-3 px-4">
          REAL POETS &amp; UNBOXINGS ACROSS INDIA
        </p>

        <div className="relative space-y-2">
          {/* Soft Left/Right Edge Fades */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-16 bg-gradient-to-r from-[#010B2E] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-16 bg-gradient-to-l from-[#010B2E] to-transparent z-10" />

          {/* Row 1: Seamless GPU Sliding Left */}
          <div className="w-full overflow-hidden">
            <div className="kit-track-left">
              {[0, 1].map((dup) => (
                <div
                  key={`r1-group-${dup}`}
                  aria-hidden={dup === 1}
                  className="flex shrink-0 gap-2 pr-2"
                >
                  {GALLERY_ROW_1.map((url, idx) => (
                    <div
                      key={`kit-r1-${dup}-${idx}`}
                      className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-white/10 shadow-sm"
                    >
                      <img
                        src={url}
                        alt={dup === 0 ? 'Inkfetish poet unboxing printed kit and book' : ''}
                        width={128}
                        height={128}
                        loading="eager"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Row 2: Seamless GPU Sliding Right */}
          <div className="w-full overflow-hidden">
            <div className="kit-track-right">
              {[0, 1].map((dup) => (
                <div
                  key={`r2-group-${dup}`}
                  aria-hidden={dup === 1}
                  className="flex shrink-0 gap-2 pr-2"
                >
                  {GALLERY_ROW_2.map((url, idx) => (
                    <div
                      key={`kit-r2-${dup}-${idx}`}
                      className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-white/10 shadow-sm"
                    >
                      <img
                        src={url}
                        alt={dup === 0 ? 'Inkfetish poet with printed certificate and keepsake' : ''}
                        width={128}
                        height={128}
                        loading="eager"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          2. PUBLISHED BOOK ANNOUNCEMENT + INTERACTIVE PACKAGE SELECTOR
         ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="packages-section"
        className="relative royal-section-bg py-10 sm:py-16 px-4 sm:px-6 border-t border-white/10"
      >
        <div className="relative z-10 max-w-lg mx-auto space-y-8">
          {/* ── OFFICIAL BOOK PUBLISHED ANNOUNCEMENT CARD (HIGHLIGHTED) ── */}
          <div className="relative rounded-3xl p-[1.5px] bg-gradient-to-br from-amber-200/80 via-pink-300/70 to-blue-400/60 shadow-[0_18px_50px_rgba(0,6,36,0.75)]">
            <div className="rounded-[1.42rem] bg-gradient-to-b from-[#062078] to-[#021042] p-5 sm:p-6 flex flex-col items-center gap-5">
              {/* Two Images Side-by-Side */}
              <div className="grid grid-cols-2 gap-3 w-full max-w-[340px] sm:max-w-[380px]">
                <div className="rounded-2xl overflow-hidden bg-[#010B2E] border-2 border-amber-200/40 shadow-[0_12px_28px_rgba(0,0,0,0.6)] p-1 flex items-center justify-center">
                  <img
                    src={OFFICIAL_BOOK_COVER}
                    alt="The Poets of 21st Century — Official National Poetry Anthology Book Cover"
                    className="w-full h-full rounded-xl object-contain"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden bg-[#010B2E] border-2 border-pink-200/40 shadow-[0_12px_28px_rgba(0,0,0,0.6)] p-1 flex items-center justify-center">
                  <img
                    src={OFFICIAL_BOOK_KIT_PREVIEW}
                    alt="The Poets of 21st Century — Official Anthology & Kit Preview"
                    className="w-full h-full rounded-xl object-contain"
                  />
                </div>
              </div>

              <div className="space-y-3 text-center">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-300/20 border border-amber-200/50 px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-amber-200">
                  <Sparkles className="w-3 h-3 text-amber-300" />
                  OFFICIAL BOOK · PUBLISHED FOR FREE
                </span>

                <h2 className="text-base sm:text-lg font-black text-white leading-snug">
                  Yes, Your Poetry Is Published in Book / Anthology called{' '}
                  <span className="inline-block text-amber-200 underline decoration-pink-300/80 underline-offset-4">
                    &ldquo;The Poets of 21st Century&rdquo;
                  </span>
                  !
                </h2>

                <ul className="space-y-2 text-left text-xs sm:text-[13px] text-blue-50/95">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                    <span>
                      Official anthology featuring all poems from{' '}
                      <strong className="text-white">The Great Indian Free Poetry Challenge</strong>.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                    <span>
                      Published <strong className="text-emerald-200">100% Free</strong> with your{' '}
                      <strong className="text-white">real name &amp; original poem</strong>.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-pink-300 shrink-0 mt-0.5" />
                    <span>
                      Choose your kit <strong className="text-white">With the Book</strong>{' '}
                      (featuring your name &amp; poem) or{' '}
                      <strong className="text-white">Without the Book</strong>.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {isVerifyingReturn ? (
            <div className="rounded-3xl bg-[#031554]/95 border border-white/25 p-8 text-center space-y-3 shadow-xl">
              <Loader2 className="w-9 h-9 text-amber-300 animate-spin mx-auto" />
              <h3 className="text-lg font-extrabold text-white">
                Verifying Your Payment...
              </h3>
              <p className="text-xs sm:text-sm text-blue-100/85">
                Confirming your kit order directly with Cashfree. Please wait a moment.
              </p>
            </div>
          ) : paidOrder ? (
            /* ── ALREADY PURCHASED CONFIRMED STATE (NO OPTION TO BUY AGAIN) ── */
            <div className="rounded-3xl p-[1.5px] bg-gradient-to-br from-emerald-300/90 via-teal-300/70 to-blue-400/60 shadow-[0_20px_55px_rgba(0,6,36,0.75)]">
              <div className="rounded-[1.42rem] bg-[#021247] p-6 sm:p-7 space-y-5">
                <div className="text-center space-y-2.5">
                  <div className="w-14 h-14 rounded-full bg-emerald-400/20 border-2 border-emerald-400 flex items-center justify-center mx-auto shadow-[0_0_28px_rgba(52,211,153,0.35)]">
                    <CheckCircle2 className="w-8 h-8 text-emerald-300" />
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 border border-emerald-300/40 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-emerald-300">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    PAYMENT VERIFIED · ORDER CONFIRMED
                  </span>

                  <h2 className="text-xl sm:text-2xl font-black text-white leading-snug">
                    You Have Already Purchased Your Official Kit!
                  </h2>

                  <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed max-w-md mx-auto">
                    Thank you{paidOrder.fullName ? `, ${paidOrder.fullName.split(' ')[0]}` : ''}! Your order is verified and confirmed with our team — no need to order again. Courier &amp; dispatch updates will be shared on your WhatsApp &amp; Email.
                  </p>
                </div>

                {/* Verified Receipt Summary Card */}
                <div className="rounded-2xl bg-white text-[#010B2E] p-4 sm:p-5 space-y-3.5 shadow-lg">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <div className="min-w-0">
                      <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 block">
                        Verified Order ID
                      </span>
                      <span className="text-xs sm:text-sm font-black text-[#052691] break-all">
                        {paidOrder.orderId}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyOrderId}
                      className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#052691] px-2.5 py-1.5 text-xs font-bold transition-colors"
                    >
                      {copiedId ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <span>Copy</span>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2.5">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider font-bold text-emerald-700 block">
                        Selected Kit
                      </span>
                      <span className="text-xs sm:text-sm font-extrabold text-[#010B2E]">
                        {paidOrder.packageName}
                      </span>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-[10px] uppercase font-bold text-emerald-700 block">
                        Paid
                      </span>
                      <span className="text-base font-black text-emerald-700">
                        ₹{paidOrder.amount}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    {paidOrder.fullName && (
                      <div>
                        <span className="text-[10px] uppercase font-bold text-slate-400 block">
                          Poet Name
                        </span>
                        <span className="font-bold text-slate-900">{paidOrder.fullName}</span>
                      </div>
                    )}
                    {paidOrder.whatsapp && (
                      <div>
                        <span className="text-[10px] uppercase font-bold text-slate-400 block">
                          WhatsApp
                        </span>
                        <span className="font-bold text-slate-900">+91 {paidOrder.whatsapp}</span>
                      </div>
                    )}
                    {paidOrder.email && (
                      <div className="sm:col-span-2">
                        <span className="text-[10px] uppercase font-bold text-slate-400 block">
                          Email
                        </span>
                        <span className="font-semibold text-slate-700 break-all">
                          {paidOrder.email}
                        </span>
                      </div>
                    )}
                    {(paidOrder.address || paidOrder.cityState || paidOrder.pincode) && (
                      <div className="sm:col-span-2 pt-1 border-t border-slate-100">
                        <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold text-slate-400 mb-0.5">
                          <MapPin className="w-3 h-3 text-[#052691]" />
                          Delivery Address
                        </span>
                        <p className="font-semibold text-slate-800 leading-relaxed">
                          {[paidOrder.address, paidOrder.cityState, paidOrder.pincode]
                            .filter(Boolean)
                            .join(', ')}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <p className="text-center text-[11px] text-emerald-200/90 font-medium">
                  🔒 Verified by backend · Saved on this device · Need help? Email{' '}
                  <a
                    href="mailto:help@inkfetish.in"
                    className="underline font-bold text-white"
                  >
                    help@inkfetish.in
                  </a>
                </p>
              </div>
            </div>
          ) : (
            <>
              {returnVerifyError && (
                <div className="rounded-2xl bg-amber-400/15 border border-amber-300/50 p-4 text-center space-y-2.5">
                  <p className="text-xs sm:text-sm font-semibold text-amber-100">
                    {returnVerifyError}
                  </p>
                  <button
                    type="button"
                    onClick={handleVerifyExistingPayment}
                    disabled={isVerifyingRecovery}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white text-[#010B2E] font-extrabold text-xs px-4 py-2 shadow-sm disabled:opacity-60"
                  >
                    <RefreshCw
                      className={`w-3.5 h-3.5 ${isVerifyingRecovery ? 'animate-spin' : ''}`}
                    />
                    <span>{isVerifyingRecovery ? 'Verifying...' : 'Verify Payment Now'}</span>
                  </button>
                </div>
              )}

              <div className="text-center space-y-1.5 pt-1">
                <p className="text-[11px] uppercase tracking-[0.25em] text-pink-200 font-semibold">
                  CHOOSE YOUR KEEPSAKE
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Pick Your Official Kit
                </h2>
                <p className="text-xs sm:text-sm text-blue-100/80">
                  Switch between <strong className="text-white">With Book</strong> or{' '}
                  <strong className="text-white">Without Book</strong> — both at cost only, zero profit.
                </p>
              </div>

              {/* ── UNIQUE SLIDING PACKAGE TOGGLE ── */}
              <div
                className="relative grid grid-cols-2 p-1.5 rounded-2xl bg-[#010B2E]/90 border border-white/20 shadow-[0_12px_35px_rgba(0,4,24,0.65)]"
                role="tablist"
                aria-label="Choose kit package"
              >
                {/* Sliding Active Pill (Shiny Gold for With Book, Crisp White for Without Book) */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-1.5 bottom-1.5 left-1.5 w-[calc(50%-6px)] rounded-xl transition-all duration-300 ease-out ${
                    selectedPackage === 'with-book'
                      ? 'translate-x-full gold-shiny-pill shadow-[0_6px_26px_rgba(245,158,11,0.5)] ring-1 ring-amber-200/80'
                      : 'translate-x-0 bg-white shadow-[0_6px_22px_rgba(255,255,255,0.28)]'
                  }`}
                />

                {/* Tab 1: Without Book */}
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedPackage === 'without-book'}
                  onClick={() => setSelectedPackage('without-book')}
                  className={`relative z-10 flex items-center justify-center gap-2 py-3 px-2.5 rounded-xl transition-colors duration-200 ${
                    selectedPackage === 'without-book'
                      ? 'text-[#010B2E]'
                      : 'text-blue-100/80 hover:text-white'
                  }`}
                >
                  <Package
                    className={`w-4 h-4 shrink-0 ${
                      selectedPackage === 'without-book' ? 'text-[#052691]' : 'text-blue-200/75'
                    }`}
                  />
                  <div className="text-left">
                    <span className="block text-xs sm:text-sm font-extrabold leading-tight">
                      Without Book
                    </span>
                    <span
                      className={`block text-[11px] font-bold leading-tight mt-0.5 ${
                        selectedPackage === 'without-book' ? 'text-[#052691]' : 'text-blue-200/70'
                      }`}
                    >
                      ₹{KIT_PACKAGES[0].price}
                    </span>
                  </div>
                </button>

                {/* Tab 2: With Book (Shiny Golden Accent) */}
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedPackage === 'with-book'}
                  onClick={() => setSelectedPackage('with-book')}
                  className={`relative z-10 flex items-center justify-center gap-2 py-3 px-2.5 rounded-xl transition-colors duration-200 ${
                    selectedPackage === 'with-book'
                      ? 'text-[#3B1D00]'
                      : 'text-amber-200/95 hover:text-amber-100'
                  }`}
                >
                  <span className="absolute -top-2.5 right-2.5 inline-flex items-center gap-0.5 rounded-full gold-shiny-pill text-[#3B1D00] border border-amber-100 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 shadow-sm">
                    <Sparkles className="w-2.5 h-2.5" />
                    Popular
                  </span>
                  <BookOpen
                    className={`w-4 h-4 shrink-0 ${
                      selectedPackage === 'with-book' ? 'text-[#78350F]' : 'text-amber-300'
                    }`}
                  />
                  <div className="text-left">
                    <span className="block text-xs sm:text-sm font-extrabold leading-tight">
                      With Book
                    </span>
                    <span
                      className={`block text-[11px] font-extrabold leading-tight mt-0.5 ${
                        selectedPackage === 'with-book' ? 'text-[#78350F]' : 'text-amber-300/90'
                      }`}
                    >
                      ₹{KIT_PACKAGES[1].price}
                    </span>
                  </div>
                </button>
              </div>

              {/* ── SINGLE ACTIVE PACKAGE CARD ── */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePkg.id}
                  initial={{ opacity: 0, y: 10, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.985 }}
                  transition={{ duration: 0.24, ease: [0.32, 0.72, 0, 1] }}
                  className={`relative rounded-3xl bg-white text-[#010B2E] overflow-hidden ${
                    activePkg.highlight
                      ? 'ring-2 ring-amber-300/90 shadow-[0_20px_60px_rgba(245,158,11,0.32)]'
                      : 'shadow-[0_20px_55px_rgba(0,6,36,0.7)]'
                  }`}
                >
                  {/* Top Accent Bar */}
                  <div
                    className={`h-2 w-full ${
                      activePkg.highlight ? 'gold-shiny-pill' : 'bg-[#052691]'
                    }`}
                  />

                  <div className="p-6 sm:p-7">
                    {/* Top Row: Badge + Book Status Pill */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`text-[10px] font-extrabold uppercase tracking-[0.16em] px-2.5 py-1 rounded-full ${
                          activePkg.highlight
                            ? 'bg-gradient-to-r from-[#92400E] via-[#B45309] to-[#D97706] text-amber-50 shadow-sm'
                            : 'bg-[#052691] text-white'
                        }`}
                      >
                        {activePkg.badge}
                      </span>
                      {activePkg.highlight && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-[#92400E] bg-amber-100 border border-amber-300/80 px-2.5 py-1 rounded-full">
                          <BookOpen className="w-3 h-3 text-[#B45309]" />
                          Includes Book
                        </span>
                      )}
                    </div>

                    {/* Package Name (Golden for Premium Poet Kit) */}
                    <h3
                      className={`text-xl sm:text-2xl font-black tracking-tight ${
                        activePkg.highlight
                          ? 'bg-gradient-to-r from-[#92400E] via-[#D97706] to-[#B45309] bg-clip-text text-transparent'
                          : 'text-[#010B2E]'
                      }`}
                    >
                      {activePkg.name}
                    </h3>

                    {/* Price Display */}
                    <div className="mt-3 pb-4 border-b border-slate-200">
                      <div className="flex items-baseline gap-2">
                        <span
                          className={`text-3xl sm:text-4xl font-black ${
                            activePkg.highlight ? 'text-[#B45309]' : 'text-[#052691]'
                          }`}
                        >
                          ₹{activePkg.price}
                        </span>
                        <span className="text-xs font-semibold text-slate-500">
                          All-Inclusive · Cost Only
                        </span>
                      </div>
                      <p className="text-[11px] mt-1 font-semibold text-emerald-700">
                        {activePkg.costNote}
                      </p>
                    </div>

                    {/* What's Inside */}
                    <div className="mt-4">
                      <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-slate-400 mb-2.5">
                        WHAT&apos;S INCLUDED IN THIS KIT
                      </p>
                      <ul className="space-y-2.5 text-xs sm:text-sm">
                        {activePkg.items.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                activePkg.highlight ? 'text-[#D97706]' : 'text-[#052691]'
                              }`}
                            />
                            <span className="text-slate-800 font-medium">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Primary Order CTA — Opens Delivery Drawer */}
                    <div className="mt-6 pt-2 space-y-2.5">
                      <button
                        type="button"
                        onClick={() => handleSelectPackage(activePkg.id)}
                        className={`w-full rounded-xl py-3.5 px-5 text-xs sm:text-sm font-extrabold uppercase tracking-wider shadow-lg active:scale-[0.99] transition-all flex items-center justify-center gap-2 ${
                          activePkg.highlight
                            ? 'gold-shiny-pill text-[#3B1D00] border border-amber-300 hover:brightness-105'
                            : 'bg-[#052691] hover:bg-[#031966] text-white'
                        }`}
                      >
                        <span>
                          Order {activePkg.id === 'with-book' ? 'With Book' : 'Without Book'} Kit (₹
                          {activePkg.price})
                        </span>
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      {hasAttemptedPayment && (
                        <button
                          type="button"
                          onClick={handleVerifyExistingPayment}
                          disabled={isVerifyingRecovery}
                          className="w-full rounded-xl bg-slate-100 hover:bg-slate-200 text-[#052691] font-bold text-xs py-2.5 px-4 transition-colors flex items-center justify-center gap-1.5 disabled:opacity-60"
                        >
                          <RefreshCw
                            className={`w-3.5 h-3.5 ${isVerifyingRecovery ? 'animate-spin' : ''}`}
                          />
                          <span>
                            {isVerifyingRecovery
                              ? 'Verifying Your Payment...'
                              : 'Already Paid Earlier? Verify Payment'}
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </>
          )}
        </div>
      </section>

      {/* ── MINIMAL ROYAL BLUE FOOTER ── */}
      <footer className="bg-[#010720] border-t border-white/10 py-10 px-5 text-center">
        <div className="max-w-3xl mx-auto flex flex-col items-center space-y-1.5">
          <p className="text-[9px] tracking-[0.28em] uppercase text-blue-200/70">
            INITIATIVE BY
          </p>
          <p className="text-xl font-extrabold tracking-[-0.04em] text-white">
            ink.fetish
          </p>
          <p className="text-[11px] text-blue-200/50 pt-1">
            © {new Date().getFullYear()} Inkfetish Publication
          </p>
        </div>
      </footer>

      {/* ══════════════════════════════════════════════════════════════════════
          ORDER DRAWER (Smooth premium open & close animation)
         ══════════════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {isDrawerOpen && !paidOrder && (
          <motion.div
            key="kit-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
            className="fixed inset-0 z-50 flex items-end sm:items-stretch sm:justify-end bg-black/70 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Kit Delivery Details Drawer"
            onClick={() => {
              if (!isProcessing) setIsDrawerOpen(false);
            }}
          >
            <motion.div
              key="kit-drawer-panel"
              initial={isDesktop ? { x: '100%' } : { y: '100%' }}
              animate={isDesktop ? { x: 0 } : { y: 0 }}
              exit={isDesktop ? { x: '100%' } : { y: '100%' }}
              transition={{
                duration: 0.42,
                ease: [0.32, 0.72, 0, 1],
              }}
              className="w-full sm:max-w-md max-h-[92vh] sm:max-h-screen overflow-y-auto rounded-t-3xl sm:rounded-none sm:rounded-l-3xl bg-[#04185E] border-t sm:border-t-0 sm:border-l border-white/20 shadow-[0_-16px_60px_rgba(0,4,24,0.9)] p-5 sm:p-7 flex flex-col will-change-transform"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Mobile Drag Handle */}
              <div className="w-10 h-1 rounded-full bg-white/30 mx-auto mb-4 sm:hidden" />

              {/* Drawer Header */}
              <div className="flex items-start justify-between gap-3 pb-4 mb-4 border-b border-white/15">
                <div>
                  <span className="inline-block text-[10px] font-bold uppercase tracking-[0.2em] text-pink-200 mb-0.5">
                    COST-ONLY DISPATCH · ₹0 PROFIT
                  </span>
                  <h2 className="text-lg sm:text-xl font-extrabold text-white">
                    Delivery Details
                  </h2>
                </div>
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={() => setIsDrawerOpen(false)}
                  aria-label="Close drawer"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white shrink-0 transition-colors disabled:opacity-40"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleOrderSubmit} className="space-y-3 flex-1 flex flex-col">
                {/* Full Name */}
                <div>
                  <label className="block text-[11px] font-medium text-blue-100/90 mb-1">
                    Full Name (As on Certificate &amp; Letter) *
                  </label>
                  <input
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your full name"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full rounded-lg bg-white text-[#010B2E] font-medium px-3 py-2.5 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-pink-300"
                  />
                </div>

                {/* WhatsApp */}
                <div>
                  <label className="block text-[11px] font-medium text-blue-100/90 mb-1">
                    WhatsApp Number *
                  </label>
                  <div className="flex rounded-lg overflow-hidden bg-white focus-within:ring-2 focus-within:ring-pink-300">
                    <span className="inline-flex items-center px-2.5 bg-slate-100 border-r border-slate-200 text-xs font-bold text-[#052691]">
                      +91
                    </span>
                    <input
                      type="tel"
                      inputMode="numeric"
                      required
                      maxLength={10}
                      autoComplete="tel"
                      placeholder="10-digit number"
                      value={formData.whatsapp}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          whatsapp: e.target.value.replace(/\D/g, '').slice(0, 10),
                        })
                      }
                      className="w-full bg-white text-[#010B2E] font-medium px-2.5 py-2.5 text-sm placeholder:text-slate-400 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-[11px] font-medium text-blue-100/90 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full rounded-lg bg-white text-[#010B2E] font-medium px-3 py-2.5 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-pink-300"
                  />
                </div>

                {/* Full Delivery Address (House No. / Area / Street / Landmark) */}
                <div>
                  <label className="block text-[11px] font-medium text-blue-100/90 mb-1">
                    Full Delivery Address (House / Flat No., Area, Street &amp; Landmark) *
                  </label>
                  <textarea
                    rows={2}
                    required
                    autoComplete="street-address"
                    placeholder="e.g. House No. 42, Shanti Nagar, Near Main Market..."
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full rounded-lg bg-white text-[#010B2E] font-medium px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-pink-300 leading-snug resize-none"
                  />
                </div>

                {/* City + Pincode */}
                <div className="grid grid-cols-5 gap-2.5">
                  <div className="col-span-3">
                    <label className="block text-[11px] font-medium text-blue-100/90 mb-1">
                      City / Town *
                    </label>
                    <input
                      type="text"
                      required
                      autoComplete="address-level2"
                      placeholder="e.g. Jaipur"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full rounded-lg bg-white text-[#010B2E] font-medium px-3 py-2.5 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-pink-300"
                    />
                  </div>

                  <div className="col-span-2">
                    <label className="block text-[11px] font-medium text-blue-100/90 mb-1">
                      Pincode *
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      required
                      maxLength={6}
                      autoComplete="postal-code"
                      placeholder="302001"
                      value={formData.pincode}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          pincode: e.target.value.replace(/\D/g, '').slice(0, 6),
                        })
                      }
                      className="w-full rounded-lg bg-white text-[#010B2E] font-medium px-3 py-2.5 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-pink-300"
                    />
                  </div>
                </div>

                {/* State Dropdown (All Indian States & UTs) */}
                <div>
                  <label className="block text-[11px] font-medium text-blue-100/90 mb-1">
                    State / Union Territory *
                  </label>
                  <select
                    required
                    autoComplete="address-level1"
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className={`w-full rounded-lg bg-white font-medium px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-pink-300 ${
                      formData.state ? 'text-[#010B2E]' : 'text-slate-400'
                    }`}
                  >
                    <option value="" disabled>
                      Select your State / UT
                    </option>
                    {INDIAN_STATES_AND_UTS.map((st) => (
                      <option key={st} value={st} className="text-[#010B2E]">
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Transparent Total Strip */}
                <div className="rounded-xl bg-[#010B2E]/70 border border-white/15 px-3.5 py-2.5 flex items-center justify-between text-xs mt-1">
                  <div>
                    <span className="text-blue-200 block text-[10px] uppercase tracking-wider font-semibold">
                      {activePkg.name}
                    </span>
                    <span className="text-[11px] text-emerald-300 font-medium">
                      You are paying only Printing + Packaging + Team Labour charges
                    </span>
                  </div>
                  <span className="text-lg font-black text-white">₹{activePkg.price}</span>
                </div>

                {paymentError && (
                  <div className="rounded-xl bg-red-500/20 border border-red-400/60 px-3.5 py-2.5 text-xs font-medium text-red-100 leading-relaxed">
                    {paymentError}
                  </div>
                )}

                {statusMessage && (
                  <div className="rounded-xl bg-blue-500/20 border border-blue-300/40 px-3.5 py-2.5 text-xs font-semibold text-blue-100 flex items-center gap-2">
                    <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0 text-amber-300" />
                    <span>{statusMessage}</span>
                  </div>
                )}

                {/* Submit / Pay Button */}
                <button
                  type="submit"
                  disabled={isProcessing || isVerifyingRecovery}
                  className="w-full rounded-xl bg-gradient-to-r from-amber-300 via-yellow-200 to-pink-200 hover:brightness-105 text-[#010B2E] font-extrabold text-sm py-3.5 px-5 shadow-md active:scale-[0.99] transition-all flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-[#010B2E]" />
                      <span>Please Wait...</span>
                    </>
                  ) : (
                    <>
                      <span>
                        Pay ₹{activePkg.price} ({activePkg.id === 'with-book' ? 'With Book' : 'Without Book'})
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                {hasAttemptedPayment && (
                  <button
                    type="button"
                    onClick={handleVerifyExistingPayment}
                    disabled={isVerifyingRecovery || isProcessing}
                    className="w-full rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-xs py-2.5 px-4 transition-all flex items-center justify-center gap-1.5 disabled:opacity-50"
                  >
                    <RefreshCw
                      className={`w-3.5 h-3.5 ${isVerifyingRecovery ? 'animate-spin' : ''}`}
                    />
                    <span>
                      {isVerifyingRecovery ? 'Verifying Payment...' : 'Already Paid? Verify Payment'}
                    </span>
                  </button>
                )}

                <p className="flex items-center justify-center gap-1.5 text-[11px] text-blue-200/80 pt-0.5 pb-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                  <span>Secured by Cashfree · UPI / Cards / NetBanking</span>
                </p>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
