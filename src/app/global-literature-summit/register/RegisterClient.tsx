'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { load } from '@cashfreepayments/cashfree-js';
import { doc, setDoc, arrayUnion, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import {
  rememberGlobalSummitOrderId,
  readRememberedGlobalSummitOrderIds,
  saveGlobalSummitDraftReg,
  readGlobalSummitDraftReg,
  clearGlobalSummitDraft,
  verifyGlobalSummitPaymentStatus,
  pollGlobalSummitPaymentStatus,
} from '@/lib/globalSummitVerifyClient';

const GLOBAL_SUMMIT_COLLECTION = 'global_literature_summit_2026';
const SUMMIT_FEE_INR = 599;

const CATEGORIES = [
  { id: 'Poetry, Quotes & Shayari', roman: 'I', label: 'Poetry, Quotes & Shayari' },
  {
    id: 'Short Story, Micro Fiction & Letters',
    roman: 'II',
    label: 'Short Story, Micro Fiction & Letters',
  },
  { id: 'Novels & Novellas', roman: 'III', label: 'Novels & Novellas' },
];

const AGE_DIVISIONS = [
  { id: 'Gen-Z Age Group (15–35 Years)', label: 'Gen-Z Age Group', range: '15 – 35 Years' },
  { id: 'Senior Age Group (35–75 Years)', label: 'Senior Age Group', range: '35 – 75 Years' },
];

interface CountryOption {
  code: string;
  name: string;
  dial: string;
  flag: string;
}

const COUNTRIES: CountryOption[] = [
  { code: 'IN', name: 'India', dial: '+91', flag: '🇮🇳' },
  { code: 'US', name: 'United States', dial: '+1', flag: '🇺🇸' },
  { code: 'GB', name: 'United Kingdom', dial: '+44', flag: '🇬🇧' },
  { code: 'CA', name: 'Canada', dial: '+1', flag: '🇨🇦' },
  { code: 'AU', name: 'Australia', dial: '+61', flag: '🇦🇺' },
  { code: 'AE', name: 'United Arab Emirates', dial: '+971', flag: '🇦🇪' },
  { code: 'SG', name: 'Singapore', dial: '+65', flag: '🇸🇬' },
  { code: 'DE', name: 'Germany', dial: '+49', flag: '🇩🇪' },
  { code: 'FR', name: 'France', dial: '+33', flag: '🇫🇷' },
  { code: 'NP', name: 'Nepal', dial: '+977', flag: '🇳🇵' },
  { code: 'BD', name: 'Bangladesh', dial: '+880', flag: '🇧🇩' },
  { code: 'LK', name: 'Sri Lanka', dial: '+94', flag: '🇱🇰' },
  { code: 'PK', name: 'Pakistan', dial: '+92', flag: '🇵🇰' },
  { code: 'MY', name: 'Malaysia', dial: '+60', flag: '🇲🇾' },
  { code: 'NZ', name: 'New Zealand', dial: '+64', flag: '🇳🇿' },
  { code: 'SA', name: 'Saudi Arabia', dial: '+966', flag: '🇸🇦' },
  { code: 'QA', name: 'Qatar', dial: '+974', flag: '🇶🇦' },
  { code: 'OM', name: 'Oman', dial: '+968', flag: '🇴🇲' },
  { code: 'KW', name: 'Kuwait', dial: '+965', flag: '🇰🇼' },
  { code: 'ZA', name: 'South Africa', dial: '+27', flag: '🇿🇦' },
  { code: 'PH', name: 'Philippines', dial: '+63', flag: '🇵🇭' },
  { code: 'JP', name: 'Japan', dial: '+81', flag: '🇯🇵' },
  { code: 'NG', name: 'Nigeria', dial: '+234', flag: '🇳🇬' },
  { code: 'KE', name: 'Kenya', dial: '+254', flag: '🇰🇪' },
  { code: 'OTHER', name: 'Other Country', dial: '+', flag: '🌍' },
];

export default function RegisterClient() {
  const searchParams = useSearchParams();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState<CountryOption>(COUNTRIES[0]);
  const [countryOpen, setCountryOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0].id);
  const [ageDivision, setAgeDivision] = useState(AGE_DIVISIONS[0].id);
  const [registrationId, setRegistrationId] = useState('');
  const [docId, setDocId] = useState('');
  const [submittedFolio, setSubmittedFolio] = useState<string | null>(null);
  const [paidOrderId, setPaidOrderId] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string>('');
  const [isCheckingPayment, setIsCheckingPayment] = useState(false);
  const [cashfree, setCashfree] = useState<Awaited<ReturnType<typeof load>> | null>(null);

  const dropdownRef = useRef<HTMLDivElement>(null);

  // 1. Pre-load Cashfree JS v3 SDK
  useEffect(() => {
    const initCashfree = async () => {
      try {
        const mode = (process.env.NEXT_PUBLIC_CASHFREE_MODE || 'production') as
          | 'sandbox'
          | 'production';
        const cf = await load({ mode });
        setCashfree(cf);
      } catch (err) {
        console.error('Failed to load Cashfree SDK:', err);
      }
    };
    initCashfree();
  }, []);

  const unlockPaidRegistration = useCallback(
    (params: {
      regId: string;
      targetDocId: string;
      orderId?: string;
      name?: string;
      userEmail?: string;
      userPhone?: string;
      userCategory?: string;
      userAgeDivision?: string;
      userCountryCode?: string;
      userCountryDial?: string;
    }) => {
      setRegistrationId(params.regId);
      setDocId(params.targetDocId);
      setSubmittedFolio(params.regId);
      if (params.orderId) setPaidOrderId(params.orderId);
      if (params.name) setFullName(params.name);
      if (params.userEmail) setEmail(params.userEmail);
      if (params.userPhone) setPhone(params.userPhone);
      if (params.userCategory) setCategory(params.userCategory);
      if (params.userAgeDivision) setAgeDivision(params.userAgeDivision);
      setError(null);

      saveGlobalSummitDraftReg({
        docId: params.targetDocId,
        registrationId: params.regId,
        fullName: params.name || fullName.trim(),
        email: params.userEmail || email.trim().toLowerCase(),
        phone: params.userPhone || phone,
        countryCode: params.userCountryCode || country.code,
        countryDial: params.userCountryDial || country.dial,
        category: params.userCategory || category,
        ageDivision: params.userAgeDivision || ageDivision,
        amount: SUMMIT_FEE_INR,
        paymentStatus: 'PAID',
        paidOrderId: params.orderId,
      });

      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [ageDivision, category, country.code, country.dial, email, fullName, phone]
  );

  // 2. Restore saved draft & run background payment verification (on mount, return_url, focus & visibilitychange)
  useEffect(() => {
    const cleanOrderQueryFromUrl = () => {
      try {
        const url = new URL(window.location.href);
        if (url.searchParams.has('order_id') || url.searchParams.has('reg_id')) {
          url.searchParams.delete('order_id');
          url.searchParams.delete('reg_id');
          const nextSearch = url.searchParams.toString();
          window.history.replaceState(
            {},
            '',
            `${url.pathname}${nextSearch ? `?${nextSearch}` : ''}${url.hash}`
          );
        }
      } catch {
        // ignore URL cleanup errors
      }
    };

    const runRecoveryCheck = async () => {
      const savedDraft = readGlobalSummitDraftReg();
      const savedOrderIds = readRememberedGlobalSummitOrderIds();
      const params = new URLSearchParams(window.location.search);
      const urlOrderId = params.get('order_id') || '';
      const urlRegId = params.get('reg_id') || '';

      if (urlOrderId) {
        rememberGlobalSummitOrderId(urlOrderId);
      }

      if (savedDraft) {
        if (savedDraft.fullName) setFullName((prev) => prev || savedDraft.fullName);
        if (savedDraft.email) setEmail((prev) => prev || savedDraft.email);
        if (savedDraft.phone) setPhone((prev) => prev || savedDraft.phone);
        if (savedDraft.countryCode) {
          const matched = COUNTRIES.find((c) => c.code === savedDraft.countryCode);
          if (matched) setCountry(matched);
        }
        if (savedDraft.category) setCategory(savedDraft.category);
        if (savedDraft.ageDivision) setAgeDivision(savedDraft.ageDivision);
        if (savedDraft.registrationId) setRegistrationId(savedDraft.registrationId);
        if (savedDraft.docId) setDocId(savedDraft.docId);

        if (savedDraft.paymentStatus === 'PAID' && savedDraft.registrationId && savedDraft.paidOrderId) {
          setSubmittedFolio(savedDraft.registrationId);
          setPaidOrderId(savedDraft.paidOrderId);
          // Silently re-verify against backend in the background so localStorage alone is never trusted blindly
          void verifyGlobalSummitPaymentStatus({
            orderId: savedDraft.paidOrderId,
            orderIds: savedOrderIds,
            docId: savedDraft.docId,
            registrationId: savedDraft.registrationId,
            email: savedDraft.email,
            phone: savedDraft.phone,
          }).then((bgCheck) => {
            if (!bgCheck.paid && bgCheck.status && bgCheck.status !== 'ERROR') {
              setSubmittedFolio(null);
              saveGlobalSummitDraftReg({ ...savedDraft, paymentStatus: 'PENDING' });
            }
          });
          return;
        }
      } else if (urlRegId) {
        setRegistrationId(urlRegId);
        setDocId(urlRegId);
      }

      const allOrderIds = Array.from(
        new Set([...savedOrderIds, ...(urlOrderId ? [urlOrderId] : [])].filter(Boolean))
      );

      if (
        allOrderIds.length > 0 ||
        urlRegId ||
        savedDraft?.docId ||
        savedDraft?.registrationId
      ) {
        setIsCheckingPayment(true);
        const checkFn = urlOrderId
          ? pollGlobalSummitPaymentStatus
          : verifyGlobalSummitPaymentStatus;
        const verified = await checkFn({
          orderId: urlOrderId || allOrderIds[0],
          orderIds: allOrderIds,
          docId: urlRegId || savedDraft?.docId,
          registrationId: urlRegId || savedDraft?.registrationId,
          email: savedDraft?.email,
          phone: savedDraft?.phone,
        });
        setIsCheckingPayment(false);

        if (verified.paid) {
          const reg = verified.registration;
          const nextRegId =
            reg?.registrationId ||
            urlRegId ||
            savedDraft?.registrationId ||
            `GLS-2026-${Math.floor(100000 + Math.random() * 900000)}`;
          const nextDocId = reg?.docId || verified.docId || urlRegId || savedDraft?.docId || nextRegId;

          setRegistrationId(nextRegId);
          setDocId(nextDocId);
          setSubmittedFolio(nextRegId);
          if (verified.orderId) setPaidOrderId(verified.orderId);
          setError(null);

          if (reg) {
            if (reg.fullName) setFullName(reg.fullName);
            if (reg.email) setEmail(reg.email);
            if (reg.category) setCategory(reg.category);
            if (reg.ageDivision) setAgeDivision(reg.ageDivision);
          }

          saveGlobalSummitDraftReg({
            docId: nextDocId,
            registrationId: nextRegId,
            fullName: reg?.fullName || savedDraft?.fullName || '',
            email: reg?.email || savedDraft?.email || '',
            phone: savedDraft?.phone || reg?.whatsapp || '',
            countryCode: savedDraft?.countryCode || 'IN',
            countryDial: reg?.countryDial || savedDraft?.countryDial || '+91',
            category: reg?.category || savedDraft?.category || CATEGORIES[0].id,
            ageDivision: reg?.ageDivision || savedDraft?.ageDivision || AGE_DIVISIONS[0].id,
            amount: reg?.amount || SUMMIT_FEE_INR,
            paymentStatus: 'PAID',
            paidOrderId: verified.orderId,
          });

          if (urlOrderId) {
            cleanOrderQueryFromUrl();
          }
        } else {
          // Keep unpaid / failed-payment users strictly on the form with their details preserved
          const reg = verified.registration;
          if (reg) {
            if (reg.fullName) setFullName((prev) => prev || reg.fullName);
            if (reg.email) setEmail((prev) => prev || reg.email);
            if (reg.category) setCategory(reg.category);
            if (reg.ageDivision) setAgeDivision(reg.ageDivision);
            if (reg.registrationId) setRegistrationId(reg.registrationId);
            if (reg.docId) setDocId(reg.docId);
          }

          if (urlOrderId) {
            setError(
              'Payment was not completed. Your details are saved below — tap Pay & Join Summit to complete your registration.'
            );
            cleanOrderQueryFromUrl();
          }
        }
      }
    };

    runRecoveryCheck();

    // Auto-verify in background when user switches back from GPay / PhonePe / Paytm UPI app
    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === 'visible') {
        const draft = readGlobalSummitDraftReg();
        const ids = readRememberedGlobalSummitOrderIds();
        if (draft && draft.paymentStatus !== 'PAID' && (ids.length > 0 || draft.docId)) {
          runRecoveryCheck();
        }
      }
    };

    window.addEventListener('focus', handleVisibilityOrFocus);
    document.addEventListener('visibilitychange', handleVisibilityOrFocus);
    return () => {
      window.removeEventListener('focus', handleVisibilityOrFocus);
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
    };
  }, []);

  useEffect(() => {
    const catParam = searchParams.get('category');
    const ageParam = searchParams.get('age');

    if (catParam) {
      const lower = catParam.toLowerCase();
      if (
        lower.includes('short') ||
        lower.includes('micro') ||
        lower.includes('letter') ||
        lower.includes('fiction')
      ) {
        setCategory(CATEGORIES[1].id);
      } else if (
        lower.includes('novel') ||
        lower.includes('novella') ||
        lower.includes('essay')
      ) {
        setCategory(CATEGORIES[2].id);
      } else {
        setCategory(CATEGORIES[0].id);
      }
    }

    if (ageParam) {
      if (ageParam.toLowerCase().includes('senior')) {
        setAgeDivision(AGE_DIVISIONS[1].id);
      } else if (ageParam.toLowerCase().includes('gen')) {
        setAgeDivision(AGE_DIVISIONS[0].id);
      }
    }
  }, [searchParams]);

  // Close country dropdown on outside click or Escape
  useEffect(() => {
    if (!countryOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCountryOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCountryOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [countryOpen]);

  const handlePhoneChange = (raw: string) => {
    const digitsOnly = raw.replace(/\D/g, '');
    if (country.code === 'IN') {
      setPhone(digitsOnly.slice(0, 10));
    } else {
      setPhone(digitsOnly);
    }
  };

  const handleCountrySelect = (c: CountryOption) => {
    setCountry(c);
    setCountryOpen(false);
    setCountrySearch('');
    if (c.code === 'IN' && phone.length > 10) {
      setPhone(phone.slice(0, 10));
    }
  };

  const filteredCountries = COUNTRIES.filter(
    (c) =>
      c.name.toLowerCase().includes(countrySearch.toLowerCase()) ||
      c.dial.includes(countrySearch)
  );

  const handleManualVerifyPayment = async () => {
    setError(null);
    const savedDraft = readGlobalSummitDraftReg();
    const savedOrderIds = readRememberedGlobalSummitOrderIds();
    const cleanEmail = email.trim().toLowerCase() || savedDraft?.email || '';
    const cleanPhone = phone.replace(/\D/g, '') || savedDraft?.phone || '';

    if (
      savedOrderIds.length === 0 &&
      !docId &&
      !savedDraft?.docId &&
      !registrationId &&
      !savedDraft?.registrationId &&
      !cleanEmail &&
      !cleanPhone
    ) {
      setError('Enter your registered Email or WhatsApp number above, then click Verify Payment.');
      return;
    }

    setIsCheckingPayment(true);
    const verified = await verifyGlobalSummitPaymentStatus({
      orderIds: savedOrderIds,
      docId: docId || savedDraft?.docId,
      registrationId: registrationId || savedDraft?.registrationId,
      email: cleanEmail,
      phone: cleanPhone,
    });
    setIsCheckingPayment(false);

    if (verified.paid) {
      const reg = verified.registration;
      const nextRegId =
        reg?.registrationId ||
        registrationId ||
        savedDraft?.registrationId ||
        `GLS-2026-${Math.floor(100000 + Math.random() * 900000)}`;
      const nextDocId = reg?.docId || verified.docId || docId || savedDraft?.docId || nextRegId;

      unlockPaidRegistration({
        regId: nextRegId,
        targetDocId: nextDocId,
        orderId: verified.orderId,
        name: reg?.fullName || fullName.trim() || savedDraft?.fullName,
        userEmail: reg?.email || cleanEmail,
        userPhone: cleanPhone,
        userCategory: reg?.category || category,
        userAgeDivision: reg?.ageDivision || ageDivision,
        userCountryCode: country.code,
        userCountryDial: reg?.countryDial || country.dial,
      });
    } else {
      setError(
        'No completed payment found yet for this order. If money was deducted via UPI, wait 10 seconds and tap Verify again, or retry payment above.'
      );
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setError('Please enter your full name, email address, and phone number.');
      return;
    }

    if (country.code === 'IN' && phone.length !== 10) {
      setError('Please enter a valid 10-digit Indian phone / WhatsApp number.');
      return;
    }

    if (country.code !== 'IN' && phone.length < 6) {
      setError('Please enter a valid phone / WhatsApp number.');
      return;
    }

    const cleanName = fullName.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = phone.replace(/\D/g, '');
    const regCode =
      registrationId || docId || `GLS-2026-${Math.floor(100000 + Math.random() * 900000)}`;
    const targetDocId = docId || regCode;

    setRegistrationId(regCode);
    setDocId(targetDocId);
    setIsSubmitting(true);
    setSubmitStatus('Opening Secure Checkout...');

    // 1. Save draft locally BEFORE creating order so user never loses typed details
    saveGlobalSummitDraftReg({
      docId: targetDocId,
      registrationId: regCode,
      fullName: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      countryCode: country.code,
      countryDial: country.dial,
      category,
      ageDivision,
      amount: SUMMIT_FEE_INR,
      paymentStatus: 'PENDING',
    });

    // 1b. Non-blocking pre-save in Firestore
    void setDoc(
      doc(db, GLOBAL_SUMMIT_COLLECTION, targetDocId),
      {
        registrationId: regCode,
        docId: targetDocId,
        fullName: cleanName,
        email: cleanEmail,
        whatsapp: `${country.dial} ${cleanPhone}`.trim(),
        rawPhone: cleanPhone,
        countryCode: country.code,
        countryDial: country.dial,
        category,
        ageDivision,
        entriesAllowed: 2,
        amount: SUMMIT_FEE_INR,
        contestName: 'The Annual Global Literature Summit 2026',
        updated_at: new Date().toISOString(),
      },
      { merge: true }
    ).catch(() => {});

    try {
      // 2. Load Cashfree SDK and create server-side order in parallel
      const defaultMode = (process.env.NEXT_PUBLIC_CASHFREE_MODE || 'production') as
        | 'sandbox'
        | 'production';
      const cfPromise = cashfree ? Promise.resolve(cashfree) : load({ mode: defaultMode });

      const orderResPromise = fetch('/api/global-literature-summit/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
          countryCode: country.code,
          countryDial: country.dial,
          category,
          ageDivision,
          registrationId: regCode,
          docId: targetDocId,
        }),
      });

      const [initialCf, res] = await Promise.all([cfPromise, orderResPromise]);
      let cfInstance = initialCf;
      const orderData = await res.json();

      if (!res.ok) {
        throw new Error(orderData.error || 'Failed to initiate payment order.');
      }

      const nextDocId = orderData.docId || targetDocId;
      const nextRegCode = orderData.registrationId || regCode;
      setDocId(nextDocId);
      setRegistrationId(nextRegCode);

      // If server confirms this folio is already PAID, unlock immediately without double-charging
      if (orderData.already_paid) {
        unlockPaidRegistration({
          regId: nextRegCode,
          targetDocId: nextDocId,
          orderId: orderData.order_id,
          name: cleanName,
          userEmail: cleanEmail,
          userPhone: cleanPhone,
          userCategory: category,
          userAgeDivision: ageDivision,
          userCountryCode: country.code,
          userCountryDial: country.dial,
        });
        setIsSubmitting(false);
        setSubmitStatus('');
        return;
      }

      // Sync Cashfree SDK mode with server response (sandbox vs production)
      if (orderData.mode && orderData.mode !== defaultMode) {
        cfInstance = await load({ mode: orderData.mode });
      }
      if (cfInstance && !cashfree) {
        setCashfree(cfInstance);
      }

      if (!cfInstance) {
        throw new Error('Payment gateway could not be initialized. Please refresh and try again.');
      }

      // 3. Remember order_id in localStorage + Firestore BEFORE launching modal
      rememberGlobalSummitOrderId(orderData.order_id);
      saveGlobalSummitDraftReg({
        docId: nextDocId,
        registrationId: nextRegCode,
        fullName: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
        countryCode: country.code,
        countryDial: country.dial,
        category,
        ageDivision,
        amount: SUMMIT_FEE_INR,
        paymentStatus: 'PENDING',
      });

      void setDoc(
        doc(db, GLOBAL_SUMMIT_COLLECTION, nextDocId),
        {
          cashfree_order_id: orderData.order_id,
          cashfree_order_ids: arrayUnion(orderData.order_id),
          updated_at: new Date().toISOString(),
        },
        { merge: true }
      ).catch(() => {});

      // 4. Launch Cashfree Checkout Modal (with automatic _self redirect fallback for in-app browsers)
      let result: { error?: unknown; redirect?: boolean; paymentDetails?: unknown } | undefined;
      try {
        result = await cfInstance.checkout({
          paymentSessionId: orderData.payment_session_id,
          redirectTarget: '_modal',
        });
      } catch (modalErr) {
        console.warn('Modal checkout fallback to _self redirect:', modalErr);
        await cfInstance.checkout({
          paymentSessionId: orderData.payment_session_id,
          redirectTarget: '_self',
        });
        return;
      }

      // 5. If modal closed with error or user cancelled — still do a background check in case UPI approved
      if (result?.error) {
        setSubmitStatus('Checking payment status...');
        const quickCheck = await verifyGlobalSummitPaymentStatus({
          orderId: orderData.order_id,
          orderIds: readRememberedGlobalSummitOrderIds(),
          docId: nextDocId,
          registrationId: nextRegCode,
          email: cleanEmail,
          phone: cleanPhone,
        });

        if (quickCheck.paid) {
          void setDoc(
            doc(db, GLOBAL_SUMMIT_COLLECTION, nextDocId),
            {
              payment_status: 'PAID',
              status: 'REGISTERED_PAID',
              cashfree_order_id: quickCheck.orderId || orderData.order_id,
              paidAt: serverTimestamp(),
            },
            { merge: true }
          ).catch(() => {});

          unlockPaidRegistration({
            regId: nextRegCode,
            targetDocId: nextDocId,
            orderId: quickCheck.orderId || orderData.order_id,
            name: cleanName,
            userEmail: cleanEmail,
            userPhone: cleanPhone,
            userCategory: category,
            userAgeDivision: ageDivision,
            userCountryCode: country.code,
            userCountryDial: country.dial,
          });
          setIsSubmitting(false);
          setSubmitStatus('');
          return;
        }

        setError(
          'Payment was not completed. Your details are saved — tap Pay & Join Summit to try again.'
        );
        setIsSubmitting(false);
        setSubmitStatus('');
        return;
      }

      // 6. Never trust client SDK result alone — poll backend verification (GET /pg/orders/{order_id})
      setSubmitStatus('Verifying payment...');
      const verified = await pollGlobalSummitPaymentStatus({
        orderId: orderData.order_id,
        orderIds: readRememberedGlobalSummitOrderIds(),
        docId: nextDocId,
        registrationId: nextRegCode,
        email: cleanEmail,
        phone: cleanPhone,
      });

      if (verified.paid) {
        void setDoc(
          doc(db, GLOBAL_SUMMIT_COLLECTION, nextDocId),
          {
            payment_status: 'PAID',
            status: 'REGISTERED_PAID',
            cashfree_order_id: verified.orderId || orderData.order_id,
            paidAt: serverTimestamp(),
          },
          { merge: true }
        ).catch(() => {});

        unlockPaidRegistration({
          regId: nextRegCode,
          targetDocId: nextDocId,
          orderId: verified.orderId || orderData.order_id,
          name: cleanName,
          userEmail: cleanEmail,
          userPhone: cleanPhone,
          userCategory: category,
          userAgeDivision: ageDivision,
          userCountryCode: country.code,
          userCountryDial: country.dial,
        });
      } else {
        setError(
          'Payment was not confirmed yet. If you just approved UPI, wait a few seconds and tap "Already Paid? Verify Payment" below.'
        );
      }
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'Unable to process payment right now. Please try again.';
      setError(msg);
    } finally {
      setIsSubmitting(false);
      setSubmitStatus('');
    }
  };

  return (
    <div
      className="min-h-screen w-full relative overflow-x-clip md:py-6 lg:py-8 selection:bg-[#7E0C16] selection:text-[#F8E7BF]"
      style={{
        fontFamily: 'var(--font-eb-garamond), Georgia, serif',
        backgroundColor: '#070203',
        backgroundImage:
          'radial-gradient(ellipse at 82% 16%, rgba(142, 12, 24, 0.48) 0%, rgba(58, 5, 11, 0.35) 38%, rgba(7, 2, 3, 0.98) 76%), radial-gradient(ellipse at 12% 76%, rgba(112, 9, 19, 0.34) 0%, transparent 55%)',
      }}
    >
      {/* Subtle crimson sunburst rays on desktop outer margins */}
      <style jsx global>{`
        @keyframes gls-reg-shimmer {
          0% {
            transform: translateX(-140%) skewX(-22deg);
          }
          55%, 100% {
            transform: translateX(260%) skewX(-22deg);
          }
        }
        .gls-reg-cta-shine {
          animation: gls-reg-shimmer 2.6s ease-in-out infinite;
          will-change: transform;
        }
      `}</style>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-[0.18] hidden md:block"
        style={{
          backgroundImage:
            'repeating-conic-gradient(from 0deg at 88% 22%, rgba(180, 18, 32, 0.28) 0deg 2deg, transparent 2deg 7deg)',
        }}
      />

      {/* Centered Obsidian-Crimson Museum Folio */}
      <main
        className="relative mx-auto w-full max-w-[680px] min-h-screen md:min-h-0 text-[#EFE0BE] shadow-[0_0_100px_rgba(0,0,0,0.92)]"
        style={{ backgroundColor: '#110507' }}
      >
        {/* ── VISUAL HERO HEADER (Compact on mobile so form sits right above the fold) ── */}
        <header className="relative bg-[#110507]">
          <div className="relative w-full h-[130px] sm:h-[195px] overflow-hidden">
            <div
              className="absolute inset-0"
              style={{
                maskImage:
                  'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 42%, rgba(0,0,0,0.35) 78%, rgba(0,0,0,0) 100%)',
                WebkitMaskImage:
                  'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 42%, rgba(0,0,0,0.35) 78%, rgba(0,0,0,0) 100%)',
              }}
            >
              <img
                src="/images/gls/hero-salon.webp"
                alt="Classical literary salon"
                className="w-full h-full object-cover object-center brightness-[0.72] contrast-[1.08]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-tr from-[#2A0408]/50 via-transparent to-[#540710]/35"
              />
            </div>

            {/* Top Dark Vignette */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-24 pointer-events-none"
              style={{
                background:
                  'linear-gradient(to bottom, rgba(7, 2, 3, 0.88), transparent)',
              }}
            />

            {/* Top Row: Back Link + Subtle ink.fetish Trust Strip */}
            <div
              className="absolute top-3 sm:top-4 inset-x-0 z-20 flex items-center justify-between gap-2 px-3.5 sm:px-8"
              style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
            >
              <Link
                href="/global-literature-summit"
                className="group inline-flex items-center gap-1.5 px-3.5 py-1.5 min-h-[34px] sm:min-h-[36px] rounded-[4px] border border-[#E8C47A]/45 bg-[#160408]/75 backdrop-blur-md text-[12px] sm:text-[13px] font-semibold text-[#FFF2CE] shadow-[0_4px_14px_rgba(0,0,0,0.5)] hover:bg-[#5E0912]/75 hover:border-[#F5D894]/80 hover:text-white active:scale-[0.97] transition-all"
              >
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F2CE7C] transition-transform group-hover:-translate-x-0.5"
                  aria-hidden="true"
                >
                  <path d="M12.5 5L7.5 10L12.5 15" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>Back</span>
              </Link>

              <div className="inline-flex items-center gap-2">
                <img
                  src="/images/inkfetish_logo.webp"
                  alt="ink.fetish logo"
                  className="w-5 h-5 rounded-full object-cover ring-1 ring-[#E8C47A]/80"
                />
                <span className="text-[10px] sm:text-[11px] font-medium text-[#FFF2CE]">
                  An Initiative by <span className="text-[#F5D690]">ink.fetish</span>
                </span>
              </div>
            </div>
          </div>

          {/* Official Transparent 3D Gold Summit Logo Floating Over Dissolve */}
          <div className="relative z-10 -mt-11 sm:-mt-14 px-5 sm:px-10 text-center">
            <div className="mx-auto w-full max-w-[235px] sm:max-w-[340px]">
              <img
                src="/images/gls/summit-logo-2026.webp"
                alt="The Annual Global Literature Summit 2026"
                className="w-full h-auto select-none drop-shadow-[0_10px_28px_rgba(0,0,0,0.85)]"
              />
            </div>
          </div>
        </header>

        {/* ── SIMPLE FROSTED GLASSMORPHISM REGISTRATION CARD ── */}
        <section className="relative px-3.5 sm:px-9 pt-4 pb-[max(2.25rem,env(safe-area-inset-bottom))]">
          {/* Soft ambient crimson & gold glow orbs behind the glass card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 left-1/4 w-64 h-64 rounded-full bg-[#9E0E1F]/30 blur-[90px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-10 right-1/6 w-56 h-56 rounded-full bg-[#D4A048]/15 blur-[85px]"
          />

          {submittedFolio ? (
            /* Wax-Sealed Glass Confirmation Card */
            <div className="relative rounded-[4px] border border-[#E8C47A]/22 bg-white/[0.045] backdrop-blur-xl p-7 sm:p-10 text-center shadow-[inset_0_1px_0_rgba(255,244,210,0.14),0_24px_64px_rgba(0,0,0,0.72)]">
              <div className="relative z-10">
                <div className="mx-auto w-14 h-14 rounded-full bg-[#7A0B16]/90 border border-[#F0CE87]/60 text-[#FFF4CE] flex items-center justify-center text-xl shadow-[0_0_26px_rgba(122,11,22,0.85)]">
                  ✦
                </div>
                <p
                  className="mt-4 text-[10.5px] uppercase tracking-[0.24em] text-[#E3B96A]"
                  style={{ fontFamily: 'var(--font-cinzel), serif' }}
                >
                  Payment Verified · Registration Sealed
                </p>
                <p
                  className="mt-1 text-[28px] sm:text-[32px] leading-[1.2] py-0.5 bg-gradient-to-b from-[#FFF4CE] via-[#E8BE6E] to-[#B07A28] bg-clip-text text-transparent font-semibold tracking-[0.06em]"
                  style={{ fontFamily: 'var(--font-cinzel), serif' }}
                >
                  {submittedFolio}
                </p>
                <p
                  className="mt-1 inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#6E0B15]/75 border border-[#E8C47A]/45 text-[10.5px] font-semibold text-[#FFE8A8]"
                  style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
                >
                  <span>₹{SUMMIT_FEE_INR} Paid · 2 Entries Unlocked</span>
                  {paidOrderId && (
                    <span className="text-[#DFC89F]/80 font-normal">· {paidOrderId}</span>
                  )}
                </p>
                <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.6] text-[#DFC89F] max-w-[420px] mx-auto">
                  Thank you, <strong className="text-[#FFF2CE] font-medium">{fullName}</strong>.
                  Your seat under <strong className="text-[#FFF2CE] font-medium">{category}</strong>{' '}
                  (<span className="italic text-[#F0CE87]">{ageDivision}</span>) is confirmed.
                </p>

                {/* Instant Maintenance Notice for Submission Portal */}
                <div
                  className="mt-4 mx-auto max-w-[440px] rounded-[4px] border border-[#E8C47A]/40 bg-[#4A060E]/55 px-4 py-3 text-center"
                  style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
                >
                  <p className="text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.14em] text-[#FFE8A8]">
                    ✦ Submission Portal Notice ✦
                  </p>
                  <p className="mt-1 text-[12px] sm:text-[13px] leading-[1.5] text-[#FFF4DC]">
                    Our Submission Portal is currently under instant maintenance and{' '}
                    <strong className="text-[#FFE8A8]">will be live by 11:00 PM</strong>.
                  </p>
                  <p className="mt-1 text-[11px] text-[#DFC89F]">
                    Your registration &amp; 2-entry pass are 100% secured. We&rsquo;ll also share
                    your direct submission link on{' '}
                    <span className="text-[#FFF2CE]">
                      {country.dial} {phone}
                    </span>{' '}
                    &amp;{' '}
                    <span className="underline decoration-[#C89B54]/70 break-all">{email}</span>.
                  </p>
                </div>

                <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Link
                    href="/global-literature-summit"
                    className="w-full sm:w-auto rounded-[4px] inline-flex items-center justify-center px-7 py-3 min-h-[46px] bg-gradient-to-r from-[#B98537] via-[#E8C272] to-[#BD893A] text-[#140406] font-semibold text-[11.5px] uppercase tracking-[0.2em]"
                    style={{ fontFamily: 'var(--font-cinzel), serif' }}
                  >
                    Return to Summit
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      clearGlobalSummitDraft();
                      setSubmittedFolio(null);
                      setPaidOrderId('');
                      setRegistrationId('');
                      setDocId('');
                      setFullName('');
                      setEmail('');
                      setPhone('');
                    }}
                    className="w-full sm:w-auto rounded-[4px] inline-flex items-center justify-center px-5 py-3 min-h-[46px] text-[11px] uppercase tracking-[0.18em] border border-[#E8C47A]/25 bg-white/[0.03] text-[#F0CE87] hover:bg-white/[0.08] transition-colors cursor-pointer"
                    style={{ fontFamily: 'var(--font-cinzel), serif' }}
                  >
                    Register Another
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div>
              {/* Simple Editorial Writer Pass Crest Above Form */}
              <div className="mb-3.5 sm:mb-4 flex items-center justify-center gap-2.5 sm:gap-3">
                <span
                  aria-hidden="true"
                  className="h-[1px] w-8 sm:w-12 bg-gradient-to-r from-transparent to-[#E8C47A]/60"
                />
                <span
                  className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border border-[#E8C47A]/45 bg-[#2A060C]/75 backdrop-blur-md text-[9.5px] sm:text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[#F5D894] shadow-[0_4px_16px_rgba(0,0,0,0.45)]"
                  style={{ fontFamily: 'var(--font-cinzel), serif' }}
                >
                  <span aria-hidden="true" className="text-[#E8C47A]">✦</span>
                  <span>Writer Pass · 2026 Edition</span>
                  <span aria-hidden="true" className="text-[#E8C47A]">✦</span>
                </span>
                <span
                  aria-hidden="true"
                  className="h-[1px] w-8 sm:w-12 bg-gradient-to-l from-transparent to-[#E8C47A]/60"
                />
              </div>

              <div className="relative rounded-[4px] border border-[#E8C47A]/20 bg-white/[0.04] backdrop-blur-xl p-4 sm:p-7 shadow-[inset_0_1px_0_rgba(255,244,210,0.14),0_24px_70px_rgba(0,0,0,0.68)]">
              {/* Form Header */}
              <div className="relative z-10 text-center pb-3.5 border-b border-[#E8C47A]/15">
                <h1
                  className="text-[22px] sm:text-[30px] leading-[1.18] py-0.5 bg-gradient-to-b from-[#FFF6D6] via-[#EBC577] to-[#B07A28] bg-clip-text text-transparent font-normal"
                  style={{ fontFamily: 'var(--font-cinzel), serif' }}
                >
                  Registration Form
                </h1>
                <p
                  className="mt-1 text-[11px] sm:text-[12px] text-[#DFC89F]/90"
                  style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
                >
                  ₹599 Joining Fee · 2 Entries / Submissions
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                className="relative z-10 mt-4 space-y-3.5 sm:space-y-4"
                noValidate
              >
                {isCheckingPayment && (
                  <div
                    role="status"
                    className="rounded-[4px] border border-[#E8C47A]/40 bg-[#4A060E]/60 px-3.5 py-2.5 text-center text-[11.5px] text-[#FFE8A8]"
                    style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
                  >
                    ✦ Checking your payment status with Cashfree...
                  </div>
                )}
                {/* 1. Full Name */}
                <div>
                  <label
                    htmlFor="reg-name"
                    className="block text-[9.5px] sm:text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#EBC577] mb-1"
                    style={{ fontFamily: 'var(--font-cinzel), serif' }}
                  >
                    Full Name *
                  </label>
                  <div className="relative">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#E3B96A]/65"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-4 h-4">
                        <circle cx="12" cy="8" r="3.5" />
                        <path d="M5 19.5 C5.8 16, 18.2 16, 19 19.5" />
                      </svg>
                    </span>
                    <input
                      id="reg-name"
                      type="text"
                      autoComplete="name"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full min-h-[42px] sm:min-h-[46px] rounded-[4px] bg-black/35 backdrop-blur-md border border-[#E8C47A]/20 pl-10 pr-3.5 py-2 text-[15px] sm:text-[14.5px] text-[#FFF6DE] placeholder:text-[#9E8562] hover:border-[#E8C47A]/38 focus:outline-none focus:bg-black/50 focus:border-[#F0CE87]/75 focus:ring-2 focus:ring-[#E8C47A]/15 transition-all"
                      style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
                    />
                  </div>
                </div>

                {/* 2. Email Address */}
                <div>
                  <label
                    htmlFor="reg-email"
                    className="block text-[9.5px] sm:text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#EBC577] mb-1"
                    style={{ fontFamily: 'var(--font-cinzel), serif' }}
                  >
                    Email Address *
                  </label>
                  <div className="relative">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#E3B96A]/65"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-4 h-4">
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <path d="M4 7l8 6 8-6" />
                      </svg>
                    </span>
                    <input
                      id="reg-email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full min-h-[42px] sm:min-h-[46px] rounded-[4px] bg-black/35 backdrop-blur-md border border-[#E8C47A]/20 pl-10 pr-3.5 py-2 text-[15px] sm:text-[14.5px] text-[#FFF6DE] placeholder:text-[#9E8562] hover:border-[#E8C47A]/38 focus:outline-none focus:bg-black/50 focus:border-[#F0CE87]/75 focus:ring-2 focus:ring-[#E8C47A]/15 transition-all"
                      style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
                    />
                  </div>
                </div>

                {/* 3. Phone / WhatsApp with Real Country Selector (Pre-filled India +91 · 10-digit cap for IN, unlimited for other countries) */}
                <div ref={dropdownRef} className="relative z-50">
                  <div className="flex items-center justify-between mb-1">
                    <label
                      htmlFor="reg-phone"
                      className="block text-[9.5px] sm:text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#EBC577]"
                      style={{ fontFamily: 'var(--font-cinzel), serif' }}
                    >
                      Phone / WhatsApp *
                    </label>
                    <span
                      className="text-[10px] text-[#C8A874]"
                      style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
                    >
                      {country.code === 'IN' ? `${phone.length}/10 digits` : 'International'}
                    </span>
                  </div>

                  <div className="flex items-stretch">
                    {/* Country Selector Trigger */}
                    <button
                      type="button"
                      onClick={() => setCountryOpen((prev) => !prev)}
                      aria-expanded={countryOpen}
                      aria-label="Select country dial code"
                      className="shrink-0 min-h-[42px] sm:min-h-[46px] rounded-l-[4px] bg-black/45 backdrop-blur-md border border-r-0 border-[#E8C47A]/20 px-2.5 sm:px-3 flex items-center gap-1.5 text-[13px] text-[#FFF4DC] hover:bg-white/[0.06] hover:border-[#E8C47A]/40 focus:outline-none transition-all cursor-pointer"
                      style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
                    >
                      <span className="text-[15px] leading-none">{country.flag}</span>
                      <span className="font-medium text-[#F5D894]">{country.dial}</span>
                      <svg
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className={`w-3.5 h-3.5 text-[#C89B54] transition-transform ${
                          countryOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </button>

                    {/* Phone Number Input */}
                    <input
                      id="reg-phone"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      required
                      value={phone}
                      maxLength={country.code === 'IN' ? 10 : undefined}
                      onChange={(e) => handlePhoneChange(e.target.value)}
                      placeholder={
                        country.code === 'IN' ? '9876543210' : 'Enter phone number'
                      }
                      className="w-full min-h-[42px] sm:min-h-[46px] rounded-r-[4px] bg-black/35 backdrop-blur-md border border-[#E8C47A]/20 px-3 py-2 text-[15px] sm:text-[14.5px] text-[#FFF6DE] placeholder:text-[#9E8562] hover:border-[#E8C47A]/38 focus:outline-none focus:bg-black/50 focus:border-[#F0CE87]/75 focus:ring-2 focus:ring-[#E8C47A]/15 transition-all"
                      style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
                    />
                  </div>

                  {/* Country Dropdown Popover (Solid opaque dark background + z-50 so nothing bleeds through) */}
                  {countryOpen && (
                    <div
                      className="absolute left-0 top-full mt-1.5 z-50 w-full sm:w-[300px] rounded-[4px] border border-[#E8C47A]/45 bg-[#160508] shadow-[0_24px_60px_rgba(0,0,0,0.95)] overflow-hidden"
                      style={{
                        fontFamily: '"Plus Jakarta Sans", Inter, sans-serif',
                        backgroundColor: '#160508',
                      }}
                    >
                      <div className="p-2 border-b border-[#E8C47A]/15">
                        <input
                          type="text"
                          value={countrySearch}
                          onChange={(e) => setCountrySearch(e.target.value)}
                          placeholder="Search country or code..."
                          autoFocus
                          className="w-full rounded-[4px] bg-black/45 border border-[#E8C47A]/20 px-3 py-1.5 text-[13px] text-[#FFF4DC] placeholder:text-[#9E8562] focus:outline-none focus:border-[#F0CE87]/60"
                        />
                      </div>
                      <ul className="max-h-[210px] overflow-y-auto divide-y divide-white/[0.04]">
                        {filteredCountries.map((c) => {
                          const selected = c.code === country.code;
                          return (
                            <li key={c.code}>
                              <button
                                type="button"
                                onClick={() => handleCountrySelect(c)}
                                className={`w-full px-3.5 py-2.5 text-left text-[13px] flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                  selected
                                    ? 'bg-[#6E0B15]/70 text-[#FFF4CE]'
                                    : 'text-[#E8D5B3] hover:bg-white/[0.06]'
                                }`}
                              >
                                <span className="flex items-center gap-2.5 truncate">
                                  <span className="text-[16px]">{c.flag}</span>
                                  <span className="truncate">{c.name}</span>
                                </span>
                                <span className="text-[12px] font-semibold text-[#E8C47A] shrink-0">
                                  {c.dial}
                                </span>
                              </button>
                            </li>
                          );
                        })}
                        {filteredCountries.length === 0 && (
                          <li className="px-3.5 py-3 text-[12px] text-[#9E8562] text-center">
                            No country found
                          </li>
                        )}
                      </ul>
                    </div>
                  )}
                </div>

                {/* 4. Category — Compact Frosted Glass Crimson-Gold Pills */}
                <div>
                  <span
                    className="block text-[9.5px] sm:text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#EBC577] mb-1.5"
                    style={{ fontFamily: 'var(--font-cinzel), serif' }}
                  >
                    Category *
                  </span>
                  <div className="grid grid-cols-1 gap-1.5 sm:gap-2">
                    {CATEGORIES.map((item) => {
                      const active = category === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setCategory(item.id)}
                          className={`w-full text-left rounded-[4px] px-3.5 py-2 min-h-[40px] sm:min-h-[44px] border backdrop-blur-md flex items-center justify-between gap-3 transition-all cursor-pointer ${
                            active
                              ? 'bg-[#7A0B16]/55 border-[#F0CE87]/65 text-[#FFF6DC] shadow-[inset_0_1px_0_rgba(255,244,210,0.2),0_6px_16px_rgba(122,11,22,0.35)]'
                              : 'bg-black/28 border-[#E8C47A]/16 text-[#DFC89F] hover:border-[#E8C47A]/38 hover:bg-white/[0.04]'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span
                              className={`text-[10.5px] font-semibold tracking-[0.12em] ${
                                active ? 'text-[#FFE49E]' : 'text-[#C89B54]'
                              }`}
                              style={{ fontFamily: 'var(--font-cinzel), serif' }}
                            >
                              {item.roman}.
                            </span>
                            <span
                              className="text-[15.5px] sm:text-[17px] font-medium"
                              style={{ fontFamily: 'var(--font-cormorant), serif' }}
                            >
                              {item.label}
                            </span>
                          </div>
                          <span
                            aria-hidden="true"
                            className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center transition-all ${
                              active
                                ? 'bg-[#F5D894] border-[#FFF6DE] shadow-[0_0_8px_rgba(245,216,148,0.7)]'
                                : 'border-[#E8C47A]/35'
                            }`}
                          >
                            {active && (
                              <span className="w-1.5 h-1.5 rounded-full bg-[#1A0407]" />
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 5. Age Division — Compact Frosted Glass Tiles with Clear Age Ranges */}
                <div>
                  <span
                    className="block text-[9.5px] sm:text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#EBC577] mb-1.5"
                    style={{ fontFamily: 'var(--font-cinzel), serif' }}
                  >
                    Age Division *
                  </span>
                  <div className="grid grid-cols-2 gap-2.5">
                    {AGE_DIVISIONS.map((div) => {
                      const active = ageDivision === div.id;
                      return (
                        <button
                          key={div.id}
                          type="button"
                          onClick={() => setAgeDivision(div.id)}
                          className={`relative rounded-[4px] px-3 py-2.5 border backdrop-blur-md flex flex-col items-center text-center transition-all cursor-pointer ${
                            active
                              ? 'bg-[#7A0B16]/55 border-[#F0CE87]/70 shadow-[inset_0_1px_0_rgba(255,244,210,0.22),0_6px_16px_rgba(122,11,22,0.38)]'
                              : 'bg-black/28 border-[#E8C47A]/16 hover:border-[#E8C47A]/40 hover:bg-white/[0.04]'
                          }`}
                        >
                          <span
                            className={`inline-flex items-center px-2 py-[1px] rounded-full text-[9px] sm:text-[10px] font-semibold tracking-[0.06em] border ${
                              active
                                ? 'bg-[#E8C47A]/20 border-[#F5D894]/70 text-[#FFE8A8]'
                                : 'bg-black/35 border-[#E8C47A]/25 text-[#D4BE9A]'
                            }`}
                            style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
                          >
                            {div.range}
                          </span>
                          <p
                            className="mt-1.5 text-[15.5px] sm:text-[18px] leading-[1.15] font-semibold text-[#FFF4DC]"
                            style={{ fontFamily: 'var(--font-cormorant), serif' }}
                          >
                            {div.label}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Instant Submission Reassurance Line */}
                <p
                  className="text-center text-[11.5px] sm:text-[12.5px] font-medium text-[#E8C47A] pt-0.5"
                  style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
                >
                  ✦ Your submission form will open instantly after payment.
                </p>

                {error && (
                  <p
                    role="alert"
                    className="text-[13px] italic text-[#F28B82] text-center"
                  >
                    {error}
                  </p>
                )}

                {/* Primary Brushed-Gold Submit CTA */}
                <div className="pt-1 space-y-2.5">
                  <button
                    type="submit"
                    disabled={isSubmitting || isCheckingPayment}
                    className="relative overflow-hidden w-full rounded-[4px] inline-flex items-center justify-center gap-2 py-3 min-h-[48px] bg-gradient-to-r from-[#B88334] via-[#F2CE7C] to-[#BC8738] text-[#140406] font-extrabold text-[13.5px] sm:text-[14.5px] tracking-[0.04em] shadow-[inset_0_1px_0_rgba(255,252,240,0.65),0_10px_28px_rgba(212,162,76,0.38)] hover:brightness-105 active:scale-[0.99] disabled:opacity-65 disabled:cursor-not-allowed transition-all cursor-pointer"
                    style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
                  >
                    <span
                      aria-hidden="true"
                      className="gls-reg-cta-shine pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/70 to-transparent"
                    />
                    <span className="relative z-10">
                      {isSubmitting
                        ? submitStatus || 'Opening Secure Checkout...'
                        : 'Pay ₹599 & Join Summit'}
                    </span>
                    {!isSubmitting && (
                      <span aria-hidden="true" className="relative z-10">
                        →
                      </span>
                    )}
                  </button>

                  {/* Manual Recovery Button for UPI Background Approvals */}
                  <div className="text-center">
                    <button
                      type="button"
                      onClick={handleManualVerifyPayment}
                      disabled={isSubmitting || isCheckingPayment}
                      className="text-[11px] text-[#D7C29E] hover:text-[#FFE8A8] underline underline-offset-4 decoration-[#C89B54]/50 disabled:opacity-50 transition-colors cursor-pointer"
                      style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
                    >
                      {isCheckingPayment
                        ? 'Verifying payment...'
                        : 'Already paid via UPI / Card? Click to Verify Payment'}
                    </button>
                  </div>
                </div>
              </form>
              </div>
            </div>
          )}

          {/* Compact Trust Strip Below Form */}
          <div
            className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[10.5px] sm:text-[11.5px] text-[#D4BE9A]"
            style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
          >
            <span>✦ Trusted by 4,500+ Writers</span>
            <span aria-hidden="true" className="text-[#C89B54]">·</span>
            <span>MSME &amp; GST Registered</span>
            <span aria-hidden="true" className="text-[#C89B54]">·</span>
            <span>100% Online Mode</span>
          </div>
        </section>
      </main>
    </div>
  );
}
