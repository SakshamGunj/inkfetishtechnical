'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, Pause, Play, Plus } from 'lucide-react';
import {
  CoAuthorCheckoutDrawer,
  type SelectedPackage,
} from './CoAuthorCheckoutDrawer';
import { LAMO_MRP, LAMO_PRICES } from '@/lib/loveAtMinusOneConfig';
import {
  readLamoCheckoutDraft,
  readLamoPaidState,
  readLamoSubmittedCount,
  readRememberedLamoOrderIds,
  saveLamoPaidState,
  verifyLamoPaymentStatus,
  type LamoPaidState,
} from '@/lib/loveAtMinusOneVerifyClient';

const PATHWAY = [
  { num: '01', title: 'Reserve & Submit', desc: 'Pick your edition and open the Writer Portal instantly after payment.' },
  { num: '02', title: 'Editorial Review', desc: 'Our New Delhi desk proofs and prepares your piece and author bio.' },
  { num: '03', title: 'ISBN & Printing', desc: 'Registered under official ISBN and prepared for print & digital stores.' },
  { num: '04', title: 'Jan 2, 2027 Launch', desc: 'Unveil the book live on Zoom with 200 co-authors worldwide.' },
];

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
];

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
];

const FAQS = [
  {
    q: 'What genres and languages are accepted?',
    a: 'Poetry, micro-fiction, letters, and short prose are all welcome in English, Hindi (Devanagari or Roman), and Hinglish.',
  },
  {
    q: 'Do I retain 100% copyright over my writing?',
    a: 'Yes. You keep full copyright of your work permanently. Inkfetish only receives non-exclusive rights to publish your piece in Love at Minus One.',
  },
  {
    q: 'When does the Writer Submission Portal open?',
    a: 'Immediately after payment — you are taken directly to your pre-filled submission portal to submit your poem or story right away.',
  },
  {
    q: `What is the difference between Standard (₹${LAMO_PRICES.standard}) and Premium Box (₹${LAMO_PRICES.premium})?`,
    a: 'Standard includes full anthology publication, official ISBN, Amazon/Flipkart/Goodreads listing, personal author website, digital certificate, and ₹10,000 solo-book credit. Premium Box adds your physical paperback book delivered home, framed certificate, Medal of Honor, Writer’s Portfolio Kit, and printed appreciation letter.',
  },
  {
    q: 'When does Love at Minus One launch?',
    a: 'The Winter Anthology 2027 launches on January 2nd, 2027 in a live Zoom celebration with all 200 co-authors, built on our 15-day publishing track.',
  },
];

export function LoveAtMinusOneLanding() {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPkg, setSelectedPkg] = useState<SelectedPackage | null>(null);
  const [galleryPaused, setGalleryPaused] = useState(false);
  const [paidState, setPaidState] = useState<LamoPaidState | null>(null);
  const [submittedCount, setSubmittedCount] = useState(0);

  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroBgY = useTransform(scrollYProgress, [0, 1], prefersReduced ? ['0%', '0%'] : ['0%', '22%']);
  const heroContentY = useTransform(scrollYProgress, [0, 1], prefersReduced ? ['0%', '0%'] : ['0%', '28%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  // Silent localStorage + backend background verification on mount and tab return
  useEffect(() => {
    let active = true;

    const syncLocalAndVerify = async () => {
      const localPaid = readLamoPaidState();
      if (localPaid) {
        if (!active) return;
        setPaidState(localPaid);
        setSubmittedCount(readLamoSubmittedCount(localPaid.packageType));
        return;
      }

      // Even if user closed browser mid-UPI without returning, silently check backend using remembered order IDs or phone
      const orderIds = readRememberedLamoOrderIds();
      const draft = readLamoCheckoutDraft();
      const phone = draft?.customerPhone?.replace(/\D/g, '').slice(-10) || '';
      const email = draft?.customerEmail?.trim() || '';

      if (orderIds.length === 0 && phone.length < 10) return;

      const result = await verifyLamoPaymentStatus({
        orderIds,
        phone,
        email,
      });

      if (active && result.paid) {
        const pkg: SelectedPackage =
          result.packageType || draft?.packageType || 'standard';
        saveLamoPaidState({
          packageType: pkg,
          orderId: result.orderId || orderIds[0] || '',
          customerName: draft?.customerName,
          customerPhone: phone,
          customerEmail: email,
        });
        const updated = readLamoPaidState();
        if (updated) {
          setPaidState(updated);
          setSubmittedCount(readLamoSubmittedCount(updated.packageType));
        }
      }
    };

    void syncLocalAndVerify();

    const handleVisibilityOrFocus = () => {
      if (document.visibilityState && document.visibilityState !== 'visible') return;
      void syncLocalAndVerify();
    };

    window.addEventListener('focus', handleVisibilityOrFocus);
    document.addEventListener('visibilitychange', handleVisibilityOrFocus);
    return () => {
      active = false;
      window.removeEventListener('focus', handleVisibilityOrFocus);
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
    };
  }, []);

  const primaryCtaLabel = paidState
    ? submittedCount >= 2
      ? 'View Your Submissions'
      : submittedCount === 1
      ? 'Submit 2nd Entry'
      : 'Submit Your Entry'
    : 'Become a Published Author';

  const shortCtaLabel = paidState
    ? submittedCount >= 2
      ? 'Your Entries'
      : 'Submit Your Entry'
    : 'Become a Co-Author';

  const openCheckout = (pkg: SelectedPackage | null = null) => {
    if (paidState) {
      router.push(`/love-at-minus-one/submit/${paidState.packageType}`);
      return;
    }
    setSelectedPkg(pkg);
    setModalOpen(true);
  };

  return (
    <div className="lamo-landing min-h-screen bg-white text-[#181414] selection:bg-[#C41E2B]/15 selection:text-[#9E1520] pb-24 md:pb-0">
      {/* 1. FULL-BLEED PAINTERLY PARALLAX HERO (First Section Only) */}
      <section
        ref={heroRef}
        className="relative min-h-[84svh] sm:min-h-[90svh] lg:min-h-[94svh] flex flex-col justify-between overflow-hidden bg-[#26060A] text-[#FAF3EC]"
      >
        {/* Parallax Painterly Crimson Clouds Backdrop */}
        <motion.div
          style={{ y: heroBgY }}
          aria-hidden="true"
          className="absolute inset-0 -top-12 -bottom-12 pointer-events-none"
        >
          <img
            src="/images/lamo-painterly-clouds.jpg"
            alt=""
            className="w-full h-full object-cover object-center opacity-95"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#26060A]/55 via-[#3B0810]/25 to-[#1F0508]/75" />
        </motion.div>

        {/* Minimal Transparent Masthead Floating Over Parallax Hero */}
        <header className="relative z-20 w-full max-w-6xl mx-auto px-4 sm:px-8 pt-5 sm:pt-6 flex items-center justify-between gap-3">
          <Link href="/" className="lamo-focus flex items-baseline gap-2">
            <span className="lamo-serif text-base sm:text-lg font-semibold text-white">Inkfetish</span>
            <span className="hidden sm:inline text-white/40">/</span>
            <span className="hidden sm:inline lamo-mono text-[10px] uppercase tracking-[0.2em] text-[#F5D6C6]">
              Love at Minus One
            </span>
          </Link>

          <nav aria-label="Page sections" className="hidden md:flex items-center gap-5 lg:gap-7 text-xs uppercase tracking-[0.16em] text-white/80">
            <a href="#about" className="lamo-focus hover:text-white transition-colors">
              About
            </a>
            <a href="#privileges" className="lamo-focus hover:text-white transition-colors">
              Benefits
            </a>
            <a href="#editions" className="lamo-focus hover:text-white transition-colors">
              Editions
            </a>
            <a href="#faq" className="lamo-focus hover:text-white transition-colors">
              FAQ
            </a>
          </nav>

          <button
            type="button"
            onClick={() => openCheckout()}
            className="lamo-focus inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2 rounded-full bg-white text-[#9E1520] hover:bg-[#FAF7F2] text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer shrink-0"
          >
            <span>{shortCtaLabel}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </header>

        {/* Centered Parallax Title & CTAs */}
        <motion.div
          style={{ y: heroContentY, opacity: heroOpacity }}
          className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center my-auto py-12 sm:py-16 space-y-5 sm:space-y-6"
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            <span className="lamo-mono text-[9px] sm:text-[10px] uppercase tracking-[0.2em] px-3 py-1 rounded-full bg-[#DCEEFF]/20 border border-[#CFE2F4]/45 text-[#E8F4FF] backdrop-blur-xs">
              -1°C · Winter Anthology 2027
            </span>
            <span className="lamo-mono text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-[#F7D7C4]">
              Launching Jan 2, 2027
            </span>
          </div>

          <h1 className="lamo-serif text-[44px] sm:text-7xl lg:text-[90px] font-normal tracking-[0.03em] leading-[0.98] text-white uppercase drop-shadow-[0_12px_36px_rgba(24,4,8,0.6)]">
            Love at
            <span className="block italic font-normal lowercase tracking-normal text-[#F7D7C4] mt-1">
              minus one
            </span>
          </h1>

          <p className="lamo-book-font italic text-lg sm:text-2xl text-white/90 max-w-xl mx-auto px-2">
            “Some hearts freeze before they ever break.”
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-3.5 pt-2 max-w-md sm:max-w-none mx-auto">
            <button
              type="button"
              onClick={() => openCheckout()}
              className="lamo-focus w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-3.5 rounded-full bg-[#C41E2B] hover:bg-[#A61722] text-white text-sm font-semibold shadow-[0_14px_34px_rgba(20,4,8,0.45)] transition-colors cursor-pointer"
            >
              <span>{primaryCtaLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <a
              href="#editions"
              className="lamo-focus w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-6 sm:px-7 py-3.5 rounded-full border border-white/40 bg-white/10 hover:bg-white/20 text-white text-sm font-medium backdrop-blur-xs transition-colors"
            >
              {`Compare Editions (₹${LAMO_PRICES.standard} / ₹${LAMO_PRICES.premium})`}
            </a>
          </div>
        </motion.div>

        {/* Quiet Bottom Hero Metadata Strip */}
        <div className="relative z-20 w-full max-w-6xl mx-auto px-4 sm:px-8 md:pr-28 pb-6 sm:pb-7 flex flex-wrap items-center justify-center sm:justify-between gap-2 text-[9px] sm:text-[10px] lamo-mono uppercase tracking-[0.16em] sm:tracking-[0.2em] text-white/75 text-center sm:text-left">
          <span>132 / 200 Joined · 68 Spots Left · Official ISBN</span>
          <a href="#about" className="lamo-focus hover:text-white transition-colors hidden sm:inline">
            Scroll to Explore ↓
          </a>
        </div>
      </section>

      <main>
        {/* 1B. COMMUNITY & PUBLISHED AUTHORS 2-ROW SLIDING GALLERY (Right After Hero) */}
        <section
          aria-label="Published Authors & Winners Gallery"
          className="overflow-hidden bg-[#FAF7F2] border-b border-[#EAE2D9] py-10 sm:py-14 md:py-16"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-8 mb-6 sm:mb-7 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-center sm:text-left">
            <div>
              <p className="lamo-mono text-[10px] uppercase tracking-[0.2em] text-[#C41E2B] font-bold">
                Real Authors, Real Books &amp; Real Honours
              </p>
              <h2 className="lamo-serif text-xl sm:text-3xl font-normal text-[#181414] mt-1">
                Community &amp; Published Authors Gallery
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setGalleryPaused((p) => !p)}
              aria-label={galleryPaused ? 'Play gallery reel' : 'Pause gallery reel'}
              className="lamo-focus inline-flex shrink-0 items-center gap-2 rounded-full border border-[#D9D0C7] bg-white px-4 py-2 lamo-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#181414] hover:border-[#C41E2B] hover:text-[#C41E2B] transition-colors cursor-pointer"
            >
              {galleryPaused ? (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>

          <div className="space-y-2.5 sm:space-y-3">
            {/* Row 1: Sliding Left */}
            <div className="w-full overflow-hidden">
              <div
                className="flex w-max gap-2 animate-scroll-left motion-reduce:[animation-play-state:paused] sm:gap-3"
                style={{
                  animationPlayState: galleryPaused ? 'paused' : 'running',
                }}
              >
                {[...GALLERY_ROW_1, ...GALLERY_ROW_1].map((url, idx) => (
                  <div
                    key={`lamo-r1-${idx}`}
                    className="h-32 shrink-0 overflow-hidden rounded-xl border border-[#EAE2D9] bg-white p-1 shadow-xs sm:h-48 md:h-60"
                  >
                    <img
                      src={url}
                      alt="Inkfetish published author with printed book"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-auto rounded-lg object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Row 2: Sliding Right */}
            <div className="w-full overflow-hidden">
              <div
                className="flex w-max gap-2 animate-scroll-right motion-reduce:[animation-play-state:paused] sm:gap-3"
                style={{
                  animationPlayState: galleryPaused ? 'paused' : 'running',
                }}
              >
                {[...GALLERY_ROW_2, ...GALLERY_ROW_2].map((url, idx) => (
                  <div
                    key={`lamo-r2-${idx}`}
                    className="h-32 shrink-0 overflow-hidden rounded-xl border border-[#CFE2F4] bg-white p-1 shadow-xs sm:h-48 md:h-60"
                  >
                    <img
                      src={url}
                      alt="Inkfetish published author with certificate and medal"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-auto rounded-lg object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 2. ABOUT THE BOOK — CLEAN FOCUSED 2-COLUMN EDITORIAL SPREAD */}
        <section id="about" className="bg-white border-b border-[#EAE2D9]">
          <div className="max-w-5xl mx-auto px-4 sm:px-8 py-14 sm:py-20 lg:py-28 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-10 lg:gap-16 items-center">
            {/* Left: Book Cover in Frosted Ice Frame */}
            <div className="md:col-span-5 flex justify-center">
              <div className="w-full max-w-[280px] sm:max-w-[310px] bg-gradient-to-b from-[#EAF3FC] via-[#F4F8FC] to-[#FAF7F2] border border-[#CFE2F4] p-6 sm:p-8 flex flex-col items-center">
                <img
                  src="https://res.cloudinary.com/dde8ekuuu/image/upload/v1796760266/WhatsApp_Image_2026-12-09_at_1.23.25_AM_ymhddd.jpg"
                  alt="Love at Minus One — Official Winter Anthology Book Cover"
                  className="w-[185px] sm:w-[225px] aspect-[2/3] object-cover shadow-[0_22px_44px_-14px_rgba(36,82,122,0.3)]"
                />
                <p className="mt-4 sm:mt-5 lamo-mono text-[10px] uppercase tracking-[0.14em] text-[#3E6487] text-center whitespace-nowrap">
                  First Edition · Official ISBN
                </p>
              </div>
            </div>

            {/* Right: Focused Invitation & Key Details */}
            <div className="md:col-span-7 space-y-5 sm:space-y-6">
              <span className="inline-block lamo-mono text-[10px] uppercase tracking-[0.22em] px-3 py-1 rounded-full bg-[#EEF5FC] border border-[#CFE2F4] text-[#24527A] font-bold">
                Calling 200 Writers
              </span>

              <h2 className="lamo-serif text-2xl sm:text-3xl lg:text-[42px] font-normal text-[#181414] leading-[1.18]">
                If you write about love, we are looking for{' '}
                <span className="italic text-[#C41E2B]">200 writers</span> to be part of Love at Minus One.
              </h2>

              <p className="text-sm sm:text-base text-[#463F3C] leading-[1.78]">
                <strong className="font-semibold text-[#181414]">Love at Minus One</strong> is a winter-themed poetry and prose anthology about love after it breaks — the empty space, the &ldquo;minus one&rdquo; that stays behind, and the courage of turning memory into print.
              </p>

              {/* Clean 3-Item Details Strip */}
              <dl className="grid grid-cols-1 sm:grid-cols-3 divide-y divide-[#EAE2D9] sm:divide-y-0 gap-0 sm:gap-4 pt-5 border-t border-[#EAE2D9]">
                <div className="py-3 sm:py-0 space-y-1">
                  <dt className="lamo-mono text-[10px] uppercase tracking-[0.18em] text-[#24527A] font-bold">
                    Launch Date
                  </dt>
                  <dd className="lamo-serif text-base sm:text-lg font-medium text-[#181414]">
                    January 2, 2027
                  </dd>
                </div>

                <div className="py-3 sm:py-0 space-y-1 sm:border-l sm:border-[#EAE2D9] sm:pl-4">
                  <dt className="lamo-mono text-[10px] uppercase tracking-[0.18em] text-[#C41E2B] font-bold">
                    Languages
                  </dt>
                  <dd className="lamo-serif text-base sm:text-lg font-medium text-[#181414]">
                    All Languages Accepted
                  </dd>
                </div>

                <div className="py-3 sm:py-0 space-y-1 sm:border-l sm:border-[#EAE2D9] sm:pl-4">
                  <dt className="lamo-mono text-[10px] uppercase tracking-[0.18em] text-[#5D5551] font-bold">
                    Theme
                  </dt>
                  <dd className="lamo-serif text-base sm:text-lg font-medium text-[#181414]">
                    Love, Heartbreak &amp; Healing
                  </dd>
                </div>
              </dl>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => openCheckout()}
                  className="lamo-focus w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#C41E2B] hover:bg-[#9E1520] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>{paidState ? primaryCtaLabel : 'Reserve Your Co-Author Spot'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 3. BENEFITS — UNIQUE ASYMMETRIC EDITORIAL SHOWCASE */}
        <section id="privileges" className="bg-[#FAF7F2] border-b border-[#EAE2D9]">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 py-14 sm:py-20 lg:py-28 space-y-8 sm:space-y-12">
            {/* Single Bold Editorial Heading */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4">
              <div>
                <p className="lamo-mono text-[10px] uppercase tracking-[0.24em] text-[#24527A] font-bold mb-2">
                  What Every Co-Author Gets
                </p>
                <h2 className="lamo-serif text-3xl sm:text-5xl font-normal text-[#181414] leading-none">
                  Benefits
                </h2>
              </div>
              <p className="text-sm text-[#5D5551] max-w-md">
                Six permanent literary credentials and keepsakes designed to turn your writing into a real published author career.
              </p>
            </div>

            {/* Unique 12-Column Asymmetric Literary Showcase (Tablet + Desktop Grid) */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
              {/* 01 — Featured Wide Dark Editorial Card (Official ISBN & Print Credit) */}
              <article className="md:col-span-7 bg-[#1A0E10] text-[#FAF3EC] border border-[#3B191E] p-6 sm:p-8 lg:p-9 grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-6 items-center overflow-hidden">
                <div className="sm:col-span-8 space-y-3 sm:space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="lamo-mono text-xs text-[#F5C6AA] font-bold">01</span>
                    <span className="lamo-mono text-[10px] uppercase tracking-[0.18em] px-2.5 py-0.5 border border-[#F5C6AA]/35 text-[#F5C6AA]">
                      ISBN-13 Registered
                    </span>
                  </div>
                  <h3 className="lamo-serif text-2xl lg:text-3xl font-normal text-white leading-snug">
                    Official ISBN &amp; Print Credit
                  </h3>
                  <p className="text-sm text-[#FAF3EC]/75 leading-relaxed">
                    Your name published in an ISBN-registered anthology, searchable on Amazon and Google permanently.
                  </p>
                </div>
                <div className="sm:col-span-4">
                  <img
                    src="/images/love_minus_one_collage_1_1767182636843.webp"
                    alt="Frosted crimson rose resting on a snowy wooden bench"
                    className="w-full h-44 sm:h-44 lg:h-48 object-cover border border-white/15"
                    loading="lazy"
                  />
                </div>
              </article>

              {/* 02 — Frosted Ice-Blue Domain Preview Card (Personal Author Website) */}
              <article className="md:col-span-5 bg-gradient-to-br from-[#EAF3FC] via-[#F3F8FD] to-white border border-[#CFE2F4] p-6 sm:p-8 lg:p-9 flex flex-col justify-between gap-5 sm:gap-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="lamo-mono text-xs text-[#24527A] font-bold">02</span>
                    <span className="lamo-mono text-[10px] uppercase tracking-[0.16em] text-[#24527A]">
                      Permanent Portfolio
                    </span>
                  </div>
                  <h3 className="lamo-serif text-2xl lg:text-3xl font-normal text-[#181414] leading-snug">
                    Personal Author Website
                  </h3>
                  <p className="text-sm text-[#3E556B] leading-relaxed">
                    A permanent author portfolio with your bio, portrait, and published work — ready to share in your bio.
                  </p>
                </div>

                {/* Live Domain Pill Visual */}
                <div className="bg-white border border-[#CFE2F4] px-3.5 py-2.5 flex items-center gap-2.5">
                  <span className="flex gap-1 shrink-0" aria-hidden="true">
                    <span className="w-2 h-2 rounded-full bg-[#C41E2B]/60" />
                    <span className="w-2 h-2 rounded-full bg-[#CFE2F4]" />
                    <span className="w-2 h-2 rounded-full bg-[#E7DFD6]" />
                  </span>
                  <span className="lamo-mono text-xs text-[#24527A] truncate">
                    yourname.inkfetish.in
                  </span>
                </div>
              </article>

              {/* 03 — Global Storefronts Card */}
              <article className="md:col-span-4 bg-white border border-[#EAE2D9] border-t-2 border-t-[#C41E2B] p-6 sm:p-7 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="lamo-mono text-xs text-[#C41E2B] font-bold">03</span>
                    <span className="lamo-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6662]">
                      150+ Countries
                    </span>
                  </div>
                  <h3 className="lamo-serif text-xl sm:text-2xl font-normal text-[#181414]">
                    Amazon, Flipkart &amp; Kindle
                  </h3>
                  <p className="text-sm text-[#5D5551] leading-relaxed">
                    Paperback and digital distribution across India and 150+ international territories, plus Goodreads.
                  </p>
                </div>
              </article>

              {/* 04 — Printed Bio Folio Card */}
              <article className="md:col-span-4 bg-white border border-[#EAE2D9] border-t-2 border-t-[#181414] p-6 sm:p-7 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="lamo-mono text-xs text-[#181414] font-bold">04</span>
                    <span className="lamo-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6662]">
                      Printed Folio
                    </span>
                  </div>
                  <h3 className="lamo-serif text-xl sm:text-2xl font-normal text-[#181414]">
                    Dedicated Author Bio Page
                  </h3>
                  <p className="text-sm text-[#5D5551] leading-relaxed">
                    Your photograph, literary bio, and poem or prose typeset cleanly inside the book.
                  </p>
                </div>
              </article>

              {/* 05 — Verified Certificate Card */}
              <article className="md:col-span-4 bg-white border border-[#CFE2F4] border-t-2 border-t-[#24527A] p-6 sm:p-7 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="lamo-mono text-xs text-[#24527A] font-bold">05</span>
                    <span className="lamo-mono text-[10px] uppercase tracking-[0.16em] text-[#24527A]">
                      Digital + Framed
                    </span>
                  </div>
                  <h3 className="lamo-serif text-xl sm:text-2xl font-normal text-[#181414]">
                    Verified Author Certificate
                  </h3>
                  <p className="text-sm text-[#5D5551] leading-relaxed">
                    Official publication certificate — digital in Standard, framed and doorstep-delivered in Premium.
                  </p>
                </div>
              </article>

              {/* 06 — Full-Width Signature Crimson Spotlight Banner (199K+ & ₹10,000 Credit) */}
              <article className="md:col-span-12 bg-[#B81C28] text-white p-6 sm:p-8 lg:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                    <span className="lamo-mono text-xs text-[#F5D6C6] font-bold">06</span>
                    <span className="lamo-mono text-[10px] uppercase tracking-[0.18em] text-white/80">
                      Community Spotlight + Solo Book Scholarship
                    </span>
                  </div>
                  <h3 className="lamo-serif text-2xl sm:text-3xl font-normal text-white">
                    199K+ Spotlight &amp; ₹10,000 Solo Book Credit
                  </h3>
                  <p className="text-sm text-white/85 leading-relaxed">
                    Launch announcement to Inkfetish’s 199K+ writers community plus a ₹10,000 Scholarship Credit toward publishing your own solo book.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => openCheckout()}
                  className="lamo-focus w-full md:w-auto min-h-[48px] shrink-0 inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#9E1520] hover:bg-[#FAF7F2] text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>{paidState ? primaryCtaLabel : 'Reserve Your Spot'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </article>
            </div>
          </div>
        </section>

        {/* 5. CO-AUTHOR EDITIONS (CONTRAST FROST VS. COLLECTOR CRIMSON) + TIMELINE */}
        <section id="editions" className="bg-white border-b border-[#EAE2D9]">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 py-14 sm:py-20 lg:py-28 space-y-14 sm:space-y-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4">
              <div className="space-y-2">
                <p className="lamo-mono text-[10px] uppercase tracking-[0.22em] text-[#C41E2B] font-bold">
                  Co-Author Editions
                </p>
                <h2 className="lamo-serif text-3xl sm:text-5xl font-normal text-[#181414]">
                  Choose your publishing package.
                </h2>
              </div>
              <p className="text-sm text-[#5D5551] max-w-sm">
                Your Writer Submission Portal opens instantly after payment so you can submit your manuscript right away.
              </p>
            </div>

            {/* High-Contrast Architectural Split Cards (Side-by-side from md / tablet up) */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6 items-stretch">
              {/* Standard Author ₹499 — Frosted Ice Panel */}
              <div className="md:col-span-5 bg-[#F4F9FD] border border-[#CFE2F4] p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <p className="lamo-mono text-[10px] uppercase tracking-[0.2em] text-[#24527A] font-bold">
                    Standard Edition · Winter Frost
                  </p>
                  <div className="mt-3 flex items-baseline justify-between gap-3">
                    <h3 className="lamo-serif text-2xl lg:text-3xl font-medium text-[#181414]">
                      Standard Author
                    </h3>
                    <div className="text-right shrink-0">
                      <span className="lamo-serif text-3xl font-bold text-[#181414]">₹{LAMO_PRICES.standard}</span>
                      <span className="block text-xs text-[#7D8E9E] line-through">₹{LAMO_MRP.standard.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                  <ul className="mt-6 space-y-3 border-t border-[#D6E6F5] pt-5">
                    {[
                      'Published Co-Author in Love at Minus One',
                      'Official ISBN Registration & Print Listing',
                      'Amazon, Flipkart & Goodreads Availability',
                      'Personal Author Website (yourname.inkfetish.in)',
                      'Verified Digital Author Certificate',
                      'E-Appreciation Letter & Lifetime Copyright',
                      '₹10,000 Solo Book Scholarship Credit',
                    ].map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-[#354656]">
                        <Check className="w-4 h-4 text-[#24527A] mt-0.5 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => openCheckout('standard')}
                  className="lamo-focus mt-8 w-full min-h-[48px] py-3.5 px-6 border border-[#24527A] text-[#24527A] hover:bg-[#24527A] hover:text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>{paidState ? primaryCtaLabel : 'Select Standard Edition'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Premium Author Box ₹699 — Collector's Dark Crimson-Charcoal Panel */}
              <div className="md:col-span-7 bg-[#1A0E10] text-[#FAF3EC] border border-[#3B191E] p-6 sm:p-8 lg:p-10 flex flex-col justify-between relative overflow-hidden">
                <div className="relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="lamo-mono text-[10px] uppercase tracking-[0.2em] text-[#F5C6AA] font-bold">
                      Most Popular · Keepsake Box
                    </p>
                    <span className="lamo-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 bg-[#C41E2B] text-white">
                      Best Value
                    </span>
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-3">
                    <h3 className="lamo-serif text-2xl lg:text-3xl font-medium text-white">
                      Premium Author Box
                    </h3>
                    <div className="text-right shrink-0">
                      <span className="lamo-serif text-3xl sm:text-4xl font-bold text-white">₹{LAMO_PRICES.premium}</span>
                      <span className="block text-xs text-white/45 line-through">₹{LAMO_MRP.premium.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                  <ul className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-3 border-t border-white/15 pt-5">
                    {[
                      'Everything included in Standard Edition',
                      'Physical Paperback Book Delivered Home',
                      'Framed Official Co-Author Certificate',
                      'Inkfetish Medal of Honor',
                      'Writer’s Portfolio Keepsake Kit',
                      'Printed Editorial Appreciation Letter',
                      'Priority Featured Bio Placement',
                    ].map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-white/90">
                        <Check className="w-4 h-4 text-[#F5C6AA] mt-0.5 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => openCheckout('premium')}
                  className="lamo-focus relative z-10 mt-8 w-full min-h-[48px] py-4 px-6 bg-[#C41E2B] hover:bg-[#D92636] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>
                    {paidState ? primaryCtaLabel : `Claim Premium Author Box (₹${LAMO_PRICES.premium})`}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Connected Horizontal 15-Day Pathway + Digital Reach Bar */}
            <div className="pt-10 sm:pt-14 border-t border-[#EAE2D9] space-y-10 sm:space-y-12">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                {PATHWAY.map((step) => (
                  <div key={step.num} className="relative pt-4 sm:pt-5 border-t-2 border-[#CFE2F4] space-y-1.5 sm:space-y-2">
                    <span className="lamo-mono text-[11px] text-[#C41E2B] font-bold block">
                      STEP {step.num}
                    </span>
                    <h3 className="lamo-serif text-lg sm:text-xl font-medium text-[#181414]">{step.title}</h3>
                    <p className="text-sm text-[#5D5551] leading-relaxed">{step.desc}</p>
                  </div>
                ))}
              </div>

              <div className="bg-gradient-to-r from-[#EEF5FC] via-[#FAF7F2] to-[#FAF7F2] border border-[#CFE2F4] px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
                <div className="space-y-1">
                  <p className="lamo-mono text-[10px] uppercase tracking-[0.2em] text-[#24527A] font-bold">
                    Digital Reach &amp; Promotion
                  </p>
                  <p className="lamo-serif text-lg sm:text-2xl text-[#181414] leading-snug">
                    Distributed &amp; promoted digitally through an audience of{' '}
                    <span className="text-[#C41E2B] font-semibold">216,000+ followers</span>.
                  </p>
                </div>
                <span className="lamo-mono text-xs uppercase tracking-[0.18em] px-4 py-2 bg-white border border-[#CFE2F4] text-[#24527A] font-bold shrink-0">
                  216K+ Reach
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 6. 2-COLUMN SPLIT FAQ */}
        <section id="faq" className="bg-[#FAF7F2] border-b border-[#EAE2D9]">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 py-14 sm:py-20 lg:py-24 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-16">
            <div className="md:col-span-4 space-y-2.5">
              <p className="lamo-mono text-[10px] uppercase tracking-[0.22em] text-[#C41E2B] font-bold">
                FAQ
              </p>
              <h2 className="lamo-serif text-3xl sm:text-4xl font-normal text-[#181414] leading-tight">
                Frequently asked questions.
              </h2>
              <p className="text-sm text-[#5D5551]">
                Everything you need to know before reserving your co-author spot.
              </p>
            </div>

            <div className="md:col-span-8 border-t border-[#DFD6CC]">
              {FAQS.map((faq) => (
                <details key={faq.q} className="lamo-faq border-b border-[#DFD6CC]">
                  <summary className="lamo-focus flex items-center justify-between gap-4 sm:gap-6 py-4 sm:py-5 cursor-pointer">
                    <span className="lamo-serif text-base sm:text-lg font-medium text-[#181414]">{faq.q}</span>
                    <Plus className="lamo-faq-plus w-4 h-4 text-[#C41E2B] shrink-0 transition-transform duration-200" />
                  </summary>
                  <p className="pb-5 pr-4 sm:pr-8 text-sm text-[#5D5551] leading-relaxed">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 7. SPLIT EDITORIAL CLOSING BANNER */}
        <section className="bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16 lg:py-20">
            <div className="grid grid-cols-1 md:grid-cols-12 border border-[#EAE2D9] overflow-hidden">
              <div className="md:col-span-7 bg-[#EEF5FC] p-7 sm:p-10 lg:p-12 flex flex-col justify-center space-y-2.5 sm:space-y-3">
                <p className="lamo-mono text-[10px] uppercase tracking-[0.22em] text-[#24527A] font-bold">
                  -1°C · Winter Anthology 2027
                </p>
                <h2 className="lamo-serif text-2xl sm:text-4xl font-normal text-[#181414] leading-tight">
                  Ready to see your name in print?
                </h2>
                <p className="text-sm text-[#495B6B]">
                  68 co-author spots remaining · Launching January 2nd, 2027.
                </p>
              </div>
              <div className="md:col-span-5 bg-[#B81C28] p-7 sm:p-10 lg:p-12 flex flex-col justify-center items-start md:items-center gap-3.5 text-white">
                <button
                  type="button"
                  onClick={() => openCheckout()}
                  className="lamo-focus w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#9E1520] hover:bg-[#FAF7F2] text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>{primaryCtaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <span className="lamo-mono text-[10px] uppercase tracking-[0.18em] text-white/80">
                  {paidState ? 'Payment Verified · Portal Unlocked' : 'Instant Writer Portal Access'}
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="bg-white border-t border-[#EAE2D9]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 md:pr-28 py-7 sm:py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6E6662] text-center sm:text-left">
          <p>© 2027 Love at Minus One · Inkfetish Publications</p>
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6">
            <Link href="/anthologies" className="lamo-focus hover:text-[#181414]">
              Anthologies
            </Link>
            <Link href="/privacy-policy" className="lamo-focus hover:text-[#181414]">
              Privacy
            </Link>
            <Link href="/terms-and-conditions" className="lamo-focus hover:text-[#181414]">
              Terms
            </Link>
            <a
              href="https://instagram.com/inkfetish"
              target="_blank"
              rel="noreferrer"
              className="lamo-focus hover:text-[#C41E2B]"
            >
              Instagram
            </a>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Bar (Safe-Area Aware) */}
      <div className="fixed bottom-0 inset-x-0 z-50 md:hidden bg-white/95 backdrop-blur-md border-t border-[#EAE2D9] px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(24,20,20,0.08)] flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="lamo-serif text-sm font-semibold text-[#181414] truncate">Love at Minus One</p>
          <p className="text-[11px] text-[#C41E2B] font-medium">
            {paidState
              ? 'Payment verified · Ready to submit'
              : `68 spots left · ₹${LAMO_PRICES.standard} / ₹${LAMO_PRICES.premium}`}
          </p>
        </div>
        <button
          type="button"
          onClick={() => openCheckout()}
          className="lamo-focus shrink-0 min-h-[42px] px-5 py-2.5 rounded-full bg-[#C41E2B] text-white text-xs font-semibold cursor-pointer"
        >
          {paidState ? 'Submit Entry' : 'Join Now'}
        </button>
      </div>

      {/* Clean Centered Split-Panel Checkout Modal */}
      <CoAuthorCheckoutDrawer
        open={modalOpen}
        initialPackage={selectedPkg}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
