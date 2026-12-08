'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  Feather,
  Globe,
  Pause,
  Play,
  Plus,
  ShoppingBag,
  Sparkles,
  Star,
} from 'lucide-react';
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

const TRUST_WRITER_AVATARS = [
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775926450/WhatsApp_Image_2026-04-11_at_7.20.21_PM_1_-compressed_hgkckw.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775926445/WhatsApp_Image_2026-04-11_at_7.20.21_PM-compressed_fxtkcv.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897600/WhatsApp_Image_2026-04-09_at_2.59.25_PM-compressed_in2led.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897599/WhatsApp_Image_2026-04-09_at_2.53.04_PM-compressed_wsnhmu.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897599/WhatsApp_Image_2026-04-07_at_8.39.44_PM-compressed_ztxsge.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897598/WhatsApp_Image_2026-04-07_at_8.39.44_PM_2_-compressed_hfr0wv.webp',
];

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

const PREVIOUS_WRITERS_COLLAGES = [
  {
    url: 'https://res.cloudinary.com/dde8ekuuu/image/upload/f_auto,q_auto,w_1200/v1793560521/Screenshot_2026-11-02_at_12.41.34_AM_a2hm5g.png',
    alt: 'Inkfetish Previous Writers & Winners Gallery 1',
  },
  {
    url: 'https://res.cloudinary.com/dde8ekuuu/image/upload/f_auto,q_auto,w_1200/v1793560519/Screenshot_2026-11-02_at_12.37.24_AM_y0u0av.png',
    alt: 'Inkfetish Previous Writers & Winners Gallery 2',
  },
  {
    url: 'https://res.cloudinary.com/dde8ekuuu/image/upload/f_auto,q_auto,w_1200/v1793560517/Screenshot_2026-11-02_at_12.41.23_AM_g8yees.png',
    alt: 'Inkfetish Previous Writers & Winners Gallery 3',
  },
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

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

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
          {/* Inkfetish Logo + Editorial Serif Wordmark */}
          <Link
            href="/"
            className="lamo-focus flex shrink-0 items-center gap-2.5"
            aria-label="Inkfetish Home"
          >
            <span className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-white/30 bg-white shadow-xs sm:h-9 sm:w-9">
              <img
                src="/images/inkfetish_logo.png"
                alt="Inkfetish Publication"
                className="h-[85%] w-[85%] object-contain"
              />
            </span>
            <span className="flex items-baseline gap-2">
              <span className="lamo-serif text-base sm:text-lg font-semibold text-white">
                Inkfetish
              </span>
              <span className="hidden sm:inline text-white/40">/</span>
              <span className="hidden sm:inline lamo-mono text-[10px] uppercase tracking-[0.2em] text-[#F5D6C6]">
                Love at Minus One
              </span>
            </span>
          </Link>

          <nav aria-label="Page sections" className="hidden md:flex items-center gap-5 lg:gap-7 text-xs uppercase tracking-[0.16em] text-white/80">
            <a href="#about" className="lamo-focus hover:text-white transition-colors">
              About
            </a>
            <a
              href="#privileges"
              onClick={(e) => scrollToSection(e, 'privileges')}
              className="lamo-focus hover:text-white transition-colors"
            >
              Benefits
            </a>
            <a href="#editions" className="lamo-focus hover:text-white transition-colors">
              Editions
            </a>
            <a href="#faq" className="lamo-focus hover:text-white transition-colors">
              FAQ
            </a>
          </nav>

          {/* 4.9★ Google Verified Reviews Pill */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/12 border border-white/25 backdrop-blur-xs text-[10px] sm:text-xs font-medium text-white shrink-0">
            <Star className="w-3.5 h-3.5 fill-[#F5C531] text-[#F5C531] shrink-0" aria-hidden="true" />
            <span className="font-semibold">4.9</span>
            <span className="text-white/80 hidden sm:inline">Google Verified Reviews</span>
            <span className="text-white/80 sm:hidden">Google Reviews</span>
          </div>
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
              href="#privileges"
              onClick={(e) => scrollToSection(e, 'privileges')}
              className="lamo-focus w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-6 sm:px-7 py-3.5 rounded-full border border-white/40 bg-white/10 hover:bg-white/20 text-white text-sm font-medium backdrop-blur-xs transition-colors"
            >
              See Co-Author Benefits
            </a>
          </div>

          {/* Trusted by 3,900+ Authors Avatar Row (Matching Home Hero) */}
          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
            <div className="flex -space-x-2.5">
              {TRUST_WRITER_AVATARS.map((url, idx) => (
                <img
                  key={`trust-avatar-${idx}`}
                  src={url}
                  alt="Published Inkfetish author"
                  loading="lazy"
                  decoding="async"
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover border-2 border-[#FAF3EC]/90 shadow-md"
                />
              ))}
            </div>
            <p className="text-xs sm:text-sm text-white/90 font-medium">
              Trusted by <strong className="text-white font-semibold">3,900+ Authors</strong> across India
            </p>
          </div>
        </motion.div>

        {/* Quiet Bottom Hero Metadata Strip */}
        <div className="relative z-20 w-full max-w-6xl mx-auto px-4 sm:px-8 pb-6 sm:pb-7 flex flex-wrap items-center justify-center sm:justify-between gap-2 text-[9px] sm:text-[10px] lamo-mono uppercase tracking-[0.16em] sm:tracking-[0.2em] text-white/75 text-center sm:text-left">
          <span>134+ / 200 Joined · 66 Spots Remaining · Official ISBN</span>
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
          <div className="max-w-6xl mx-auto px-4 sm:px-8 mb-8 sm:mb-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="space-y-2">
              <span className="inline-block lamo-mono text-[10px] uppercase tracking-[0.22em] px-3 py-1 rounded-full bg-white border border-[#EAE2D9] text-[#C41E2B] font-bold">
                Real Authors · Real Books
              </span>
              <h2 className="lamo-serif text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-tight text-[#181414] leading-[1.08]">
                Community &amp; <span className="italic font-normal text-[#C41E2B]">Published Authors</span>
              </h2>
              <p className="lamo-book-font italic text-base sm:text-lg text-[#5D5551]">
                Real faces across India unboxing their printed books, certificates, and honours.
              </p>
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
                    className="h-44 shrink-0 overflow-hidden rounded-xl border border-[#EAE2D9] bg-white p-1 shadow-xs sm:h-52 md:h-64"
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
                    className="h-44 shrink-0 overflow-hidden rounded-xl border border-[#CFE2F4] bg-white p-1 shadow-xs sm:h-52 md:h-64"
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
                  Second Edition · Official ISBN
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

              {/* Clean Details Grid (Launch Date, Languages, Categories, Word Limit — Theme Removed) */}
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 pt-5 border-t border-[#EAE2D9]">
                <div className="space-y-1">
                  <dt className="lamo-mono text-[10px] uppercase tracking-[0.18em] text-[#24527A] font-bold">
                    Launch Date
                  </dt>
                  <dd className="lamo-serif text-base sm:text-lg font-medium text-[#181414]">
                    January 2, 2027
                  </dd>
                </div>

                <div className="space-y-1">
                  <dt className="lamo-mono text-[10px] uppercase tracking-[0.18em] text-[#C41E2B] font-bold">
                    Languages
                  </dt>
                  <dd className="lamo-serif text-base sm:text-lg font-medium text-[#181414]">
                    All Languages Accepted
                  </dd>
                </div>

                <div className="space-y-1 sm:col-span-2 pt-3 border-t border-[#F0EAE2]">
                  <dt className="lamo-mono text-[10px] uppercase tracking-[0.18em] text-[#24527A] font-bold">
                    Categories
                  </dt>
                  <dd className="text-sm font-medium text-[#181414]">
                    Poetry, Short Stories, Personal Experiences &amp; Creative Writing.
                  </dd>
                </div>
              </dl>

              {/* Important: Limited Co-Authorship Box */}
              <div className="rounded-xl bg-[#EEF5FC] border border-[#CFE2F4] p-4 sm:p-5 space-y-2.5">
                <p className="lamo-mono text-[10px] uppercase tracking-[0.18em] text-[#24527A] font-bold">
                  Important · Limited Co-Authorship
                </p>
                <p className="text-sm text-[#181414] font-medium">
                  We are strictly accepting only <strong>200 co-authors</strong> for this edition.
                </p>
                <div className="flex flex-wrap items-center gap-2.5 pt-0.5 text-xs font-semibold">
                  <span className="px-3 py-1 rounded-full bg-white border border-[#CFE2F4] text-[#24527A]">
                    134+ spots already filled
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#C41E2B] text-white">
                    Only 66 spots remaining
                  </span>
                </div>
              </div>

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
            {/* Bold Centered Editorial Section Heading */}
            <div className="max-w-2xl mx-auto text-center space-y-3">
              <span className="inline-block lamo-mono text-[10px] uppercase tracking-[0.24em] px-3.5 py-1 rounded-full bg-[#EEF5FC] border border-[#CFE2F4] text-[#24527A] font-bold">
                What Every Co-Author Gets
              </span>
              <h2 className="lamo-serif text-4xl sm:text-5xl lg:text-[56px] font-semibold tracking-tight text-[#181414] leading-[1.05]">
                Co-Author <span className="italic font-normal text-[#C41E2B]">Benefits</span>
              </h2>
              <p className="lamo-book-font italic text-base sm:text-xl text-[#5D5551]">
                Six permanent literary credentials &amp; keepsakes built to turn your words into an author career.
              </p>
              <div className="w-12 h-[2px] bg-[#C41E2B] mx-auto pt-0.5" aria-hidden="true" />
            </div>

            {/* Revolving Circular Medallion Showcase Around Mini Book Cover */}
            <div className="lamo-orbit-stage relative mx-auto my-2 flex items-center justify-center w-full max-w-[440px] h-[290px] sm:h-[370px] select-none overflow-visible">
              {/* Soft Frost Ambient Halo */}
              <div
                aria-hidden="true"
                className="absolute w-[155px] h-[155px] sm:w-[210px] sm:h-[210px] rounded-full bg-[#DCEEFF]/55 blur-2xl pointer-events-none"
              />

              {/* Outer & Inner Editorial Orbit Rings */}
              <div
                aria-hidden="true"
                className="absolute w-[196px] h-[196px] sm:w-[276px] sm:h-[276px] rounded-full border border-dashed border-[#B9D4EE]"
              />
              <div
                aria-hidden="true"
                className="absolute w-[128px] h-[128px] sm:w-[174px] sm:h-[174px] rounded-full border border-[#E5DDD4]"
              />

              {/* Center Mini Book Cover */}
              <div className="relative z-10 flex flex-col items-center">
                <div className="p-1.5 rounded-lg bg-gradient-to-b from-[#EEF5FC] to-white border border-[#CFE2F4] shadow-[0_18px_36px_-12px_rgba(36,82,122,0.34)]">
                  <img
                    src="https://res.cloudinary.com/dde8ekuuu/image/upload/v1796760266/WhatsApp_Image_2026-12-09_at_1.23.25_AM_ymhddd.jpg"
                    alt="Love at Minus One mini cover"
                    loading="lazy"
                    className="w-[56px] sm:w-[74px] aspect-[2/3] object-cover rounded-xs"
                  />
                </div>
              </div>

              {/* Continuously Revolving Orbit Track with Perfect Round Circular Bubbles */}
              <div className="lamo-orbit-ring absolute w-[196px] h-[196px] sm:w-[276px] sm:h-[276px]">
                {/* Small decorative orbit dots on the other two axes */}
                <span
                  aria-hidden="true"
                  className="absolute top-[14%] right-[14%] w-2 h-2 rounded-full bg-[#C41E2B]/50"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-[14%] left-[14%] w-2 h-2 rounded-full bg-[#24527A]/45"
                />

                {/* Round Circle Bubble 1 — Starts Top-Left */}
                <div className="absolute top-[14%] left-[14%] -translate-x-1/2 -translate-y-1/2">
                  <div className="lamo-orbit-bubble">
                    <div className="w-[96px] h-[96px] sm:w-[122px] sm:h-[122px] rounded-full bg-gradient-to-br from-white via-[#F4F9FD] to-[#E6F1FC] border border-[#BDD7F0] ring-4 ring-white/85 shadow-[0_14px_30px_-8px_rgba(36,82,122,0.22)] flex flex-col items-center justify-center text-center px-2.5 sm:px-3">
                      <span className="lamo-mono text-[7px] sm:text-[8px] uppercase tracking-[0.16em] text-[#24527A] font-bold mb-0.5 sm:mb-1">
                        Included
                      </span>
                      <span className="lamo-serif text-[10px] sm:text-xs font-semibold text-[#181414] leading-tight">
                        Publishing Certificate for Everyone
                      </span>
                    </div>
                  </div>
                </div>

                {/* Round Circle Bubble 2 — Starts Bottom-Right */}
                <div className="absolute bottom-[14%] right-[14%] translate-x-1/2 translate-y-1/2">
                  <div className="lamo-orbit-bubble">
                    <div className="w-[96px] h-[96px] sm:w-[122px] sm:h-[122px] rounded-full bg-gradient-to-br from-white via-[#FFF9F9] to-[#FCECEE] border border-[#EABEC3] ring-4 ring-white/85 shadow-[0_14px_30px_-8px_rgba(196,30,43,0.2)] flex flex-col items-center justify-center text-center px-2.5 sm:px-3">
                      <span className="lamo-mono text-[7px] sm:text-[8px] uppercase tracking-[0.16em] text-[#C41E2B] font-bold mb-0.5 sm:mb-1">
                        Official
                      </span>
                      <span className="lamo-serif text-[10px] sm:text-xs font-semibold text-[#181414] leading-tight">
                        Appreciation Letter of Publication
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Unique 12-Column Editorial Benefits Grid with Crisp Literary Icons */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
              {/* 01 — Featured Wide Dark Editorial Card (Official ISBN & Print Credit) */}
              <article className="md:col-span-7 rounded-2xl bg-[#1A0E10] text-[#FAF3EC] border border-[#3B191E] p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-6 items-center overflow-hidden shadow-[0_18px_40px_-22px_rgba(26,14,16,0.55)]">
                <div className="sm:col-span-8 space-y-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#C41E2B]/25 border border-[#F5C6AA]/35 text-[#F5C6AA] flex items-center justify-center shrink-0">
                      <BookOpen className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="lamo-mono text-[10px] uppercase tracking-[0.18em] text-[#F5C6AA] block">
                        01 · ISBN-13 Registered
                      </span>
                      <span className="text-[11px] text-white/60">Permanent Published Credential</span>
                    </div>
                  </div>
                  <h3 className="lamo-serif text-2xl lg:text-[26px] font-medium text-white leading-snug">
                    Official ISBN &amp; Print Credit
                  </h3>
                  <p className="text-sm text-[#FAF3EC]/80 leading-relaxed">
                    Your name printed inside an official ISBN-registered anthology —{' '}
                    <strong className="text-white font-semibold">searchable on Amazon &amp; Google forever</strong>.
                  </p>
                </div>
                <div className="sm:col-span-4">
                  <img
                    src="/images/love_minus_one_collage_1_1767182636843.webp"
                    alt="Frosted crimson rose resting on a snowy wooden bench"
                    className="w-full h-40 sm:h-44 object-cover rounded-xl border border-white/15"
                    loading="lazy"
                  />
                </div>
              </article>

              {/* 02 — Frosted Ice-Blue Domain Preview Card (Personal Author Website) */}
              <article className="md:col-span-5 rounded-2xl bg-gradient-to-br from-[#EAF3FC] via-[#F4F9FD] to-white border border-[#CFE2F4] p-6 sm:p-8 flex flex-col justify-between gap-5 shadow-[0_14px_34px_-22px_rgba(36,82,122,0.28)]">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white border border-[#BFD7EE] text-[#24527A] flex items-center justify-center shrink-0 shadow-xs">
                      <Globe className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="lamo-mono text-[10px] uppercase tracking-[0.18em] text-[#24527A] font-bold block">
                        02 · Permanent Portfolio
                      </span>
                      <span className="text-[11px] text-[#495B6B]">Yours to Keep &amp; Share</span>
                    </div>
                  </div>
                  <h3 className="lamo-serif text-2xl lg:text-[26px] font-medium text-[#181414] leading-snug">
                    Personal Author Website
                  </h3>
                  <p className="text-sm text-[#3E556B] leading-relaxed">
                    Your own author profile with your bio, portrait, and published work — ready for Instagram &amp; LinkedIn.
                  </p>
                </div>

                {/* Live Domain Pill Visual */}
                <div className="rounded-xl bg-white border border-[#CFE2F4] px-3.5 py-2.5 flex items-center gap-2.5 shadow-xs">
                  <span className="flex gap-1 shrink-0" aria-hidden="true">
                    <span className="w-2 h-2 rounded-full bg-[#C41E2B]/70" />
                    <span className="w-2 h-2 rounded-full bg-[#24527A]/45" />
                    <span className="w-2 h-2 rounded-full bg-[#D9D0C7]" />
                  </span>
                  <span className="lamo-mono text-xs text-[#24527A] font-semibold truncate">
                    yourname.inkfetish.in
                  </span>
                </div>
              </article>

              {/* 03 — Global Storefronts Card */}
              <article className="md:col-span-4 rounded-2xl bg-white border border-[#EAE2D9] p-6 sm:p-7 flex flex-col justify-between gap-4 hover:border-[#C41E2B]/40 transition-colors">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-full bg-[#FFF5F5] border border-[#F2C2C7] text-[#C41E2B] flex items-center justify-center shrink-0">
                      <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <span className="lamo-mono text-[10px] uppercase tracking-[0.16em] text-[#C41E2B] font-bold">
                      03 · 150+ Countries
                    </span>
                  </div>
                  <h3 className="lamo-serif text-xl sm:text-2xl font-medium text-[#181414]">
                    Amazon, Flipkart &amp; Kindle
                  </h3>
                  <p className="text-sm text-[#5D5551] leading-relaxed">
                    Paperback and digital distribution across India and international bookstores, plus Goodreads.
                  </p>
                </div>
              </article>

              {/* 04 — Printed Bio Folio Card */}
              <article className="md:col-span-4 rounded-2xl bg-white border border-[#EAE2D9] p-6 sm:p-7 flex flex-col justify-between gap-4 hover:border-[#181414]/40 transition-colors">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-full bg-[#FAF7F2] border border-[#DFD6CC] text-[#181414] flex items-center justify-center shrink-0">
                      <Feather className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <span className="lamo-mono text-[10px] uppercase tracking-[0.16em] text-[#5D5551] font-bold">
                      04 · Printed Folio
                    </span>
                  </div>
                  <h3 className="lamo-serif text-xl sm:text-2xl font-medium text-[#181414]">
                    Dedicated Author Bio Page
                  </h3>
                  <p className="text-sm text-[#5D5551] leading-relaxed">
                    Your photograph, literary bio, and poem or prose typeset cleanly inside the printed book.
                  </p>
                </div>
              </article>

              {/* 05 — Verified Certificate Card */}
              <article className="md:col-span-4 rounded-2xl bg-white border border-[#CFE2F4] p-6 sm:p-7 flex flex-col justify-between gap-4 hover:border-[#24527A]/50 transition-colors">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-full bg-[#EEF5FC] border border-[#CFE2F4] text-[#24527A] flex items-center justify-center shrink-0">
                      <Award className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <span className="lamo-mono text-[10px] uppercase tracking-[0.16em] text-[#24527A] font-bold">
                      05 · Digital + Framed
                    </span>
                  </div>
                  <h3 className="lamo-serif text-xl sm:text-2xl font-medium text-[#181414]">
                    Verified Author Certificate
                  </h3>
                  <p className="text-sm text-[#5D5551] leading-relaxed">
                    Official publication certificate — digital in Standard, framed &amp; doorstep-delivered in Premium.
                  </p>
                </div>
              </article>

              {/* 06 — Full-Width Signature Crimson Spotlight Banner (216K+ & ₹10,000 Credit) */}
              <article className="md:col-span-12 rounded-2xl bg-gradient-to-r from-[#B81C28] via-[#A61722] to-[#8C111B] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-[0_18px_40px_-20px_rgba(184,28,40,0.45)]">
                <div className="flex items-start gap-4 max-w-2xl">
                  <div className="w-11 h-11 rounded-full bg-white/15 border border-white/30 text-[#F5D6C6] flex items-center justify-center shrink-0 mt-0.5">
                    <Sparkles className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5">
                    <span className="lamo-mono text-[10px] uppercase tracking-[0.18em] text-[#F5D6C6] block">
                      06 · Community Spotlight + Solo Book Scholarship
                    </span>
                    <h3 className="lamo-serif text-2xl sm:text-3xl font-medium text-white leading-snug">
                      216K+ Spotlight &amp; ₹10,000 Solo Book Credit
                    </h3>
                    <p className="text-sm text-white/85 leading-relaxed">
                      Launch announcement to Inkfetish’s 216,000+ audience plus a{' '}
                      <strong className="text-white">₹10,000 Scholarship Credit</strong> toward publishing your own solo book.
                    </p>
                  </div>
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
            <div className="max-w-2xl mx-auto text-center space-y-3">
              <span className="inline-block lamo-mono text-[10px] uppercase tracking-[0.24em] px-3.5 py-1 rounded-full bg-[#FFF2F3] border border-[#F2C2C7] text-[#C41E2B] font-bold">
                Co-Author Editions
              </span>
              <h2 className="lamo-serif text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-tight text-[#181414] leading-[1.06]">
                Choose Your <span className="italic font-normal text-[#C41E2B]">Publishing Package</span>
              </h2>
              <p className="lamo-book-font italic text-base sm:text-xl text-[#5D5551]">
                Your Writer Submission Portal opens instantly after payment so you can submit right away.
              </p>
              <div className="w-12 h-[2px] bg-[#C41E2B] mx-auto" aria-hidden="true" />
            </div>

            {/* High-Contrast Luxury Package Cards (Side-by-side from md / tablet up) */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-7 items-stretch">
              {/* Standard Author — Crisp Frosted Ice-Blue Edition */}
              <div className="md:col-span-5 rounded-2xl bg-gradient-to-b from-[#EFF6FD] via-white to-white border border-[#CFE2F4] p-7 sm:p-8 lg:p-9 flex flex-col justify-between shadow-[0_18px_45px_-28px_rgba(36,82,122,0.28)]">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="lamo-mono text-[10px] uppercase tracking-[0.2em] text-[#24527A] font-bold">
                      Standard Edition
                    </span>
                    <span className="lamo-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#E6F1FC] text-[#24527A] font-semibold">
                      Digital + ISBN
                    </span>
                  </div>

                  <div className="mt-4 pb-6 border-b border-[#DCEAF6] flex items-end justify-between gap-3">
                    <div>
                      <h3 className="lamo-serif text-2xl lg:text-3xl font-medium text-[#181414]">
                        Standard Author
                      </h3>
                      <p className="text-xs text-[#5D5551] mt-1">
                        Everything to become a published co-author.
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="lamo-serif text-4xl font-bold text-[#181414]">₹{LAMO_PRICES.standard}</span>
                      <span className="block text-xs text-[#7D8E9E] line-through">₹{LAMO_MRP.standard.toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3.5">
                    {[
                      'Published Co-Author in Love at Minus One',
                      'Official ISBN Registration & Print Listing',
                      'Amazon, Flipkart & Goodreads Availability',
                      'Personal Author Website (yourname.inkfetish.in)',
                      'Verified Digital Author Certificate',
                      'E-Appreciation Letter & Lifetime Copyright',
                      '₹10,000 Solo Book Scholarship Credit',
                    ].map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm text-[#354656]">
                        <span className="mt-0.5 w-5 h-5 rounded-full bg-[#E8F2FC] text-[#24527A] flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3" />
                        </span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-[#E6EFF8] space-y-2.5">
                  <button
                    type="button"
                    onClick={() => openCheckout('standard')}
                    className="lamo-focus w-full min-h-[50px] py-3.5 px-6 rounded-full border-2 border-[#24527A] text-[#24527A] hover:bg-[#24527A] hover:text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>{paidState ? primaryCtaLabel : 'Select Standard Edition'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-center text-[11px] text-[#6E7F91]">
                    Instant Writer Submission Portal unlock
                  </p>
                </div>
              </div>

              {/* Premium Author Box — Collector's Crimson-Velvet Keepsake Card */}
              <div className="md:col-span-7 rounded-2xl bg-gradient-to-br from-[#250A0E] via-[#19070A] to-[#110406] text-[#FAF3EC] border-2 border-[#C41E2B]/75 p-7 sm:p-8 lg:p-10 flex flex-col justify-between relative overflow-hidden shadow-[0_28px_70px_-24px_rgba(184,28,40,0.5)]">
                {/* Subtle Warm Crimson Glow */}
                <div
                  aria-hidden="true"
                  className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#C41E2B]/25 blur-3xl pointer-events-none"
                />

                <div className="relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="lamo-mono text-[10px] uppercase tracking-[0.2em] text-[#F5C6AA] font-bold">
                      Collector’s Keepsake Box
                    </span>
                    <span className="lamo-mono text-[10px] uppercase tracking-wider px-3 py-1 rounded-full bg-[#C41E2B] text-white font-semibold shadow-sm">
                      Most Chosen · Physical Kit Delivery
                    </span>
                  </div>

                  <div className="mt-4 pb-6 border-b border-white/12 flex items-end justify-between gap-3">
                    <div>
                      <h3 className="lamo-serif text-2xl sm:text-3xl font-medium text-white">
                        Premium Author Box
                      </h3>
                      <p className="text-xs sm:text-sm text-white/70 mt-1">
                        The complete physical bookshop keepsake delivered to your doorstep.
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="lamo-serif text-4xl sm:text-5xl font-bold text-white">₹{LAMO_PRICES.premium}</span>
                      <span className="block text-xs text-white/45 line-through">₹{LAMO_MRP.premium.toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  {/* Inside the Box Visual Pills */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {[
                      'Printed Paperback Book',
                      'Framed Certificate',
                      'Medal of Honor',
                      'Keepsake Kit',
                    ].map((pill) => (
                      <span
                        key={pill}
                        className="text-[11px] font-medium px-3 py-1 rounded-full bg-white/[0.08] border border-white/15 text-[#F7D7C4]"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>

                  <ul className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-3.5">
                    {[
                      'Everything included in Standard Edition',
                      'Physical Paperback Book Delivered Home',
                      'Framed Official Co-Author Certificate',
                      'Inkfetish Medal of Honor',
                      'Writer’s Portfolio Keepsake Kit',
                      'Printed Editorial Appreciation Letter',
                      'Priority Featured Bio Placement',
                    ].map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-white/95">
                        <span className="mt-0.5 w-5 h-5 rounded-full bg-[#C41E2B]/30 border border-[#F5C6AA]/40 text-[#F5C6AA] flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3" />
                        </span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative z-10 mt-8 pt-6 border-t border-white/12 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => openCheckout('premium')}
                    className="lamo-focus w-full min-h-[52px] py-4 px-6 rounded-full bg-[#C41E2B] hover:bg-[#DC2636] text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-[0_14px_32px_rgba(196,30,43,0.42)] transition-all cursor-pointer"
                  >
                    <span>
                      {paidState ? primaryCtaLabel : `Claim Premium Author Box (₹${LAMO_PRICES.premium})`}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-center text-[11px] text-white/60">
                    Doorstep Pan-India Delivery · Secured by Cashfree · Instant Portal Unlock
                  </p>
                </div>
              </div>
            </div>

            {/* Editorial Process Timeline + Digital Reach Bar */}
            <div className="pt-12 sm:pt-16 border-t border-[#EAE2D9] space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start">
                {/* Left Heading Column */}
                <div className="md:col-span-4 space-y-3">
                  <span className="inline-block lamo-mono text-[10px] uppercase tracking-[0.22em] px-3 py-1 rounded-full bg-[#EEF5FC] border border-[#CFE2F4] text-[#24527A] font-bold">
                    15-Day Publishing Track
                  </span>
                  <h3 className="lamo-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#181414] leading-[1.05]">
                    The <span className="italic font-normal text-[#C41E2B]">Process</span>
                  </h3>
                  <p className="lamo-book-font italic text-base sm:text-lg text-[#5D5551] leading-relaxed">
                    Four transparent steps from reserving your slot to launching live with 200 co-authors.
                  </p>
                  <div className="w-10 h-[2px] bg-[#24527A]" aria-hidden="true" />
                </div>

                {/* Right Vertical Editorial Spine Timeline */}
                <div className="md:col-span-8 relative pl-7 sm:pl-9 space-y-4">
                  <div
                    aria-hidden="true"
                    className="absolute left-3 sm:left-3.5 top-4 bottom-4 w-px bg-gradient-to-b from-[#24527A] via-[#CFE2F4] to-[#C41E2B]"
                  />

                  {PATHWAY.map((step, idx) => {
                    const isFinal = idx === PATHWAY.length - 1;
                    return (
                      <div
                        key={step.num}
                        className={`relative p-5 sm:p-6 border transition-colors ${
                          isFinal
                            ? 'bg-[#EEF5FC] border-[#CFE2F4]'
                            : 'bg-[#FAF7F2] border-[#EAE2D9]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute -left-[29px] sm:-left-[35px] top-5 w-7 h-7 rounded-full flex items-center justify-center lamo-mono text-[10px] font-bold border-2 border-white shadow-xs ${
                            isFinal
                              ? 'bg-[#C41E2B] text-white'
                              : 'bg-[#24527A] text-white'
                          }`}
                        >
                          {step.num}
                        </span>
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                          <h4 className="lamo-serif text-lg sm:text-xl font-medium text-[#181414]">
                            {step.title}
                          </h4>
                          <span className="lamo-mono text-[10px] uppercase tracking-[0.18em] text-[#6E6662] shrink-0">
                            Step {step.num}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm text-[#5D5551] leading-relaxed">
                          {step.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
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

              {/* Previous Writers & Winners 3-Image Gallery (Matching Home & Contests) */}
              <div className="pt-6 space-y-6">
                <div className="max-w-2xl mx-auto text-center space-y-2.5">
                  <span className="inline-block lamo-mono text-[10px] uppercase tracking-[0.22em] px-3 py-1 rounded-full bg-[#EEF5FC] border border-[#CFE2F4] text-[#24527A] font-bold">
                    Glimpses From Past Editions
                  </span>
                  <h3 className="lamo-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight text-[#181414] leading-[1.08]">
                    Our Previous <span className="italic font-normal text-[#C41E2B]">Writers &amp; Winners</span>
                  </h3>
                  <p className="lamo-book-font italic text-base sm:text-lg text-[#5D5551]">
                    Celebrating poets, storytellers, and certified authors from our previous national editions across India.
                  </p>
                </div>

                <div className="max-w-5xl mx-auto space-y-3 sm:space-y-4">
                  {PREVIOUS_WRITERS_COLLAGES.map((item) => (
                    <div
                      key={item.url}
                      className="overflow-hidden rounded-2xl border border-[#EAE2D9] bg-[#FAF7F2] p-1.5 sm:p-2 shadow-xs"
                    >
                      <img
                        src={item.url}
                        alt={item.alt}
                        loading="lazy"
                        decoding="async"
                        className="block h-auto w-full rounded-xl object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. 2-COLUMN SPLIT FAQ */}
        <section id="faq" className="bg-[#FAF7F2] border-b border-[#EAE2D9]">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 py-14 sm:py-20 lg:py-24 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-16">
            <div className="md:col-span-4 space-y-3">
              <span className="inline-block lamo-mono text-[10px] uppercase tracking-[0.22em] px-3 py-1 rounded-full bg-white border border-[#EAE2D9] text-[#C41E2B] font-bold">
                Editorial Desk Answers
              </span>
              <h2 className="lamo-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#181414] leading-[1.06]">
                Frequently Asked <span className="italic font-normal text-[#C41E2B]">Questions</span>
              </h2>
              <p className="lamo-book-font italic text-base sm:text-lg text-[#5D5551]">
                Everything you need to know before reserving your co-author spot.
              </p>
              <div className="w-10 h-[2px] bg-[#C41E2B]" aria-hidden="true" />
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
                  66 co-author spots remaining · Launching January 2nd, 2027.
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

      {/* Editorial Publisher Footer — About Inkfetish Publications */}
      <footer className="bg-[#FAF7F2] border-t border-[#EAE2D9]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start">
            {/* Brand & About Inkfetish Publications */}
            <div className="md:col-span-6 space-y-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-white border border-[#EAE2D9] p-1.5 flex items-center justify-center shrink-0 shadow-xs">
                  <img
                    src="/images/inkfetish_logo.png"
                    alt="Inkfetish Publications Logo"
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <div>
                  <p className="lamo-serif text-lg font-semibold text-[#181414] leading-tight">
                    Inkfetish Publications
                  </p>
                  <p className="lamo-mono text-[10px] uppercase tracking-[0.18em] text-[#C41E2B] font-bold">
                    India’s Writers Community
                  </p>
                </div>
              </div>
              <p className="text-sm text-[#5D5551] leading-relaxed max-w-md">
                Inkfetish Publications is India’s fastest-growing literary house — home to{' '}
                <strong className="text-[#181414]">216,000+ readers &amp; followers</strong>,{' '}
                <strong className="text-[#181414]">3,900+ published authors</strong>, and{' '}
                <strong className="text-[#181414]">50+ ISBN-registered anthologies</strong>. We help writers turn their words into permanent books while keeping 100% copyright.
              </p>
            </div>

            {/* Explore Links */}
            <div className="md:col-span-3 space-y-3">
              <p className="lamo-mono text-[10px] uppercase tracking-[0.2em] text-[#24527A] font-bold">
                Explore
              </p>
              <ul className="space-y-2 text-sm text-[#5D5551]">
                <li>
                  <Link href="/anthologies" className="lamo-focus hover:text-[#181414] transition-colors">
                    All Anthologies
                  </Link>
                </li>
                <li>
                  <Link href="/contests" className="lamo-focus hover:text-[#181414] transition-colors">
                    Writing Contests
                  </Link>
                </li>
                <li>
                  <Link href="/about-us" className="lamo-focus hover:text-[#181414] transition-colors">
                    About Inkfetish
                  </Link>
                </li>
                <li>
                  <a
                    href="https://instagram.com/inkfetish"
                    target="_blank"
                    rel="noreferrer"
                    className="lamo-focus hover:text-[#C41E2B] transition-colors"
                  >
                    Instagram (@inkfetish)
                  </a>
                </li>
              </ul>
            </div>

            {/* Support & Legal */}
            <div className="md:col-span-3 space-y-3">
              <p className="lamo-mono text-[10px] uppercase tracking-[0.2em] text-[#24527A] font-bold">
                Policies &amp; Desk
              </p>
              <ul className="space-y-2 text-sm text-[#5D5551]">
                <li>
                  <a
                    href="mailto:support@inkfetish.in"
                    className="lamo-focus hover:text-[#181414] transition-colors"
                  >
                    support@inkfetish.in
                  </a>
                </li>
                <li>
                  <Link href="/privacy-policy" className="lamo-focus hover:text-[#181414] transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms-and-conditions" className="lamo-focus hover:text-[#181414] transition-colors">
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <Link href="/refund-policy" className="lamo-focus hover:text-[#181414] transition-colors">
                    Refund Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-[#E5DDD4] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6E6662] text-center sm:text-left">
            <p>© 2027 Love at Minus One · Powered by Inkfetish Publications</p>
            <p className="lamo-mono text-[10px] uppercase tracking-[0.16em] text-[#24527A]">
              New Delhi, India · Official ISBN Publisher
            </p>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Bar (Safe-Area Aware) */}
      <div className="fixed bottom-0 inset-x-0 z-50 md:hidden bg-white/95 backdrop-blur-md border-t border-[#EAE2D9] px-3.5 pt-2.5 pb-[max(0.7rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(24,20,20,0.08)] flex items-center justify-between gap-2.5">
        <div className="min-w-0">
          <p className="lamo-serif text-sm font-semibold text-[#181414] truncate">Love at Minus One</p>
          <p className="text-[10px] text-[#C41E2B] font-medium truncate">
            {paidState
              ? 'Payment verified · Ready to submit'
              : `66 spots left · ₹${LAMO_PRICES.standard} / ₹${LAMO_PRICES.premium}`}
          </p>
        </div>
        <button
          type="button"
          onClick={() => openCheckout()}
          className="lamo-focus shrink-0 min-h-[42px] px-3.5 py-2 rounded-full bg-[#C41E2B] text-white text-[11px] font-semibold cursor-pointer whitespace-nowrap"
        >
          {paidState ? 'Submit Entry' : 'Join Love at Minus One'}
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
