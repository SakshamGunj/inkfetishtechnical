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
} from 'lucide-react';
import { BookQuillEmblem } from '@/components/contests/GreatIndianPoetryChallengeClient';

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
      'Fully High-Quality Laminated Certificate',
      'Premium Big Medal',
      'Official Merit Appreciation Letter',
      'Safe Protective Packaging & Pan-India Dispatch',
    ],
  },
  {
    id: 'with-book',
    badge: 'PACKAGE 02 · WITH BOOK',
    name: 'Complete Anthology Kit',
    price: 549,
    costNote: 'You are paying only Printing + Packaging + Team Labour charges',
    highlight: true,
    items: [
      '"The Poets of 21st Century" Official Anthology Book (Where Your Poem Is Published with Your Real Name)',
      'Fully High-Quality Laminated Certificate',
      'Premium Big Medal',
      'Official Merit Appreciation Letter',
      'Safe Protective Box Packaging & Pan-India Dispatch',
    ],
  },
];

const OFFICIAL_BOOK_COVER =
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796769244/A_National_Poetry_Anthology_Book_Cover_1_n1rcr8.png';

const OFFICIAL_BOOK_KIT_PREVIEW =
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796769432/ChatGPT_Image_Dec_9_2026_04_01_32_AM_1_kxaigu.png';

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

export default function GreatIndianPoetryKitClient() {
  const [selectedPackage, setSelectedPackage] = useState<PackageId>('with-book');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [orderSubmitted, setOrderSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    whatsapp: '',
    email: '',
    address: '',
    cityState: '',
    pincode: '',
  });

  const activePkg =
    KIT_PACKAGES.find((p) => p.id === selectedPackage) || KIT_PACKAGES[1];

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 640px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!isDrawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isDrawerOpen]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectPackage = (pkgId: PackageId) => {
    setSelectedPackage(pkgId);
    setOrderSubmitted(false);
    setIsDrawerOpen(true);
  };

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderSubmitted(true);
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

        .canvas-grain {
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.055'/%3E%3C/svg%3E");
        }
      `}</style>

      {/* ══════════════════════════════════════════════════════════════════════
          1. HERO SECTION — SAME ROYAL BLUE POSTER AESTHETIC
         ══════════════════════════════════════════════════════════════════════ */}
      <section className="relative royal-poster-bg pt-9 pb-12 sm:pt-14 sm:pb-16 px-5 sm:px-6 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 canvas-grain" />
        <div className="pointer-events-none absolute top-[32%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] sm:w-[600px] h-[280px] sm:h-[600px] rounded-full bg-blue-500/25 blur-[90px] sm:blur-[110px]" />
        <div className="pointer-events-none absolute top-[22%] left-1/2 -translate-x-1/2 w-[220px] sm:w-[420px] h-[160px] rounded-full bg-pink-400/10 blur-[80px]" />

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
            <button
              type="button"
              onClick={() => scrollToSection('packages-section')}
              className="w-full rounded-full bg-white hover:bg-blue-50 text-[#010B2E] py-3.5 sm:py-4 px-6 text-xs sm:text-base font-extrabold uppercase tracking-[0.18em] sm:tracking-[0.22em] shadow-[0_8px_30px_rgba(255,255,255,0.28)] active:scale-[0.99] transition-all duration-300"
            >
              CHOOSE YOUR KIT PACKAGE
            </button>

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
          1.5 COMPACT 2-ROW COMMUNITY & UNBOXING IMAGE SLIDER
         ══════════════════════════════════════════════════════════════════════ */}
      <section className="relative bg-[#010B2E] py-5 sm:py-7 border-t border-white/10 overflow-hidden">
        <p className="text-center text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-blue-200/80 font-semibold mb-3 px-4">
          REAL POETS &amp; UNBOXINGS ACROSS INDIA
        </p>

        <div className="relative space-y-2">
          {/* Soft Left/Right Edge Fades */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-16 bg-gradient-to-r from-[#010B2E] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-16 bg-gradient-to-l from-[#010B2E] to-transparent z-10" />

          {/* Row 1: Sliding Left */}
          <div className="w-full overflow-hidden">
            <div className="flex w-max gap-2 animate-scroll-left motion-reduce:[animation-play-state:paused]">
              {[...GALLERY_ROW_1, ...GALLERY_ROW_1].map((url, idx) => (
                <div
                  key={`kit-r1-${idx}`}
                  className="h-24 sm:h-28 md:h-32 shrink-0 overflow-hidden rounded-lg border border-white/15 bg-white p-0.5 shadow-sm"
                >
                  <img
                    src={url}
                    alt="Inkfetish poet unboxing printed kit and book"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-auto rounded-md object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Row 2: Sliding Right */}
          <div className="w-full overflow-hidden">
            <div className="flex w-max gap-2 animate-scroll-right motion-reduce:[animation-play-state:paused]">
              {[...GALLERY_ROW_2, ...GALLERY_ROW_2].map((url, idx) => (
                <div
                  key={`kit-r2-${idx}`}
                  className="h-24 sm:h-28 md:h-32 shrink-0 overflow-hidden rounded-lg border border-white/15 bg-white p-0.5 shadow-sm"
                >
                  <img
                    src={url}
                    alt="Inkfetish poet with printed certificate and keepsake"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-auto rounded-md object-contain"
                  />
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
        <div className="pointer-events-none absolute inset-0 canvas-grain" />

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
            {/* Sliding Active Pill */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute top-1.5 bottom-1.5 left-1.5 w-[calc(50%-6px)] rounded-xl bg-white shadow-[0_6px_22px_rgba(255,255,255,0.28)] transition-transform duration-300 ease-out ${
                selectedPackage === 'with-book' ? 'translate-x-full' : 'translate-x-0'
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

            {/* Tab 2: With Book */}
            <button
              type="button"
              role="tab"
              aria-selected={selectedPackage === 'with-book'}
              onClick={() => setSelectedPackage('with-book')}
              className={`relative z-10 flex items-center justify-center gap-2 py-3 px-2.5 rounded-xl transition-colors duration-200 ${
                selectedPackage === 'with-book'
                  ? 'text-[#010B2E]'
                  : 'text-blue-100/80 hover:text-white'
              }`}
            >
              <span className="absolute -top-2.5 right-2.5 inline-flex items-center gap-0.5 rounded-full bg-gradient-to-r from-pink-400 to-amber-300 text-[#010B2E] text-[9px] font-black uppercase tracking-wider px-2 py-0.5 shadow-sm">
                <Sparkles className="w-2.5 h-2.5" />
                Popular
              </span>
              <BookOpen
                className={`w-4 h-4 shrink-0 ${
                  selectedPackage === 'with-book' ? 'text-[#052691]' : 'text-pink-200/85'
                }`}
              />
              <div className="text-left">
                <span className="block text-xs sm:text-sm font-extrabold leading-tight">
                  With Book
                </span>
                <span
                  className={`block text-[11px] font-bold leading-tight mt-0.5 ${
                    selectedPackage === 'with-book' ? 'text-[#052691]' : 'text-blue-200/70'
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
              className="relative rounded-3xl bg-white text-[#010B2E] shadow-[0_20px_55px_rgba(0,6,36,0.7)] overflow-hidden"
            >
            {/* Subtle Top Accent Bar */}
            <div
              className={`h-1.5 w-full ${
                activePkg.highlight
                  ? 'bg-gradient-to-r from-[#052691] via-pink-400 to-amber-300'
                  : 'bg-[#052691]'
              }`}
            />

            <div className="p-6 sm:p-7">
              {/* Top Row: Badge + Book Status Pill */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] px-2.5 py-1 rounded-full bg-[#052691] text-white">
                  {activePkg.badge}
                </span>
                {activePkg.highlight ? (
                  <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-pink-700 bg-pink-100 px-2.5 py-1 rounded-full">
                    <BookOpen className="w-3 h-3" />
                    Includes Book
                  </span>
                ) : (
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full">
                    Keepsake Only
                  </span>
                )}
              </div>

              {/* Package Name */}
              <h3 className="text-xl sm:text-2xl font-black tracking-tight text-[#010B2E]">
                {activePkg.name}
              </h3>

              {/* Price Display */}
              <div className="mt-3 pb-4 border-b border-slate-200">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-black text-[#052691]">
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
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#052691]" />
                      <span className="text-slate-800 font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Primary Order CTA — Opens Delivery Drawer */}
              <div className="mt-6 pt-2">
                <button
                  type="button"
                  onClick={() => handleSelectPackage(activePkg.id)}
                  className="w-full rounded-xl bg-[#052691] hover:bg-[#031966] text-white py-3.5 px-5 text-xs sm:text-sm font-extrabold uppercase tracking-wider shadow-lg active:scale-[0.99] transition-all flex items-center justify-center gap-2"
                >
                  <span>
                    Order {activePkg.id === 'with-book' ? 'With Book' : 'Without Book'} Kit (₹
                    {activePkg.price})
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
            </motion.div>
          </AnimatePresence>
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
        {isDrawerOpen && (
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
            onClick={() => setIsDrawerOpen(false)}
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
                onClick={() => setIsDrawerOpen(false)}
                aria-label="Close drawer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white shrink-0 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {orderSubmitted ? (
              <div className="rounded-2xl bg-emerald-500/15 border border-emerald-400/50 p-5 text-center space-y-3 my-auto">
                <CheckCircle2 className="w-10 h-10 text-emerald-300 mx-auto" />
                <h3 className="text-base font-extrabold text-white">
                  Demo Order Preview Ready!
                </h3>
                <p className="text-xs text-blue-100/90 leading-relaxed">
                  Selected: <strong className="text-white">{activePkg.name} (₹{activePkg.price})</strong> for{' '}
                  <strong className="text-white">{formData.fullName}</strong>. Payment &amp; database submission will be connected once final kit details &amp; pricing are confirmed.
                </p>
                <div className="flex items-center justify-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setOrderSubmitted(false)}
                    className="rounded-lg bg-white text-[#010B2E] text-xs font-bold px-4 py-2"
                  >
                    Edit Details
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsDrawerOpen(false)}
                    className="rounded-lg bg-white/10 border border-white/20 text-white text-xs font-bold px-4 py-2"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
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

                {/* Delivery Address */}
                <div>
                  <label className="block text-[11px] font-medium text-blue-100/90 mb-1">
                    Full Delivery Address *
                  </label>
                  <input
                    type="text"
                    required
                    autoComplete="street-address"
                    placeholder="House/Flat No., Street, Landmark"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full rounded-lg bg-white text-[#010B2E] font-medium px-3 py-2.5 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-pink-300"
                  />
                </div>

                {/* City/State + Pincode */}
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="col-span-2">
                    <label className="block text-[11px] font-medium text-blue-100/90 mb-1">
                      City &amp; State *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Jaipur, Rajasthan"
                      value={formData.cityState}
                      onChange={(e) => setFormData({ ...formData, cityState: e.target.value })}
                      className="w-full rounded-lg bg-white text-[#010B2E] font-medium px-3 py-2.5 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-pink-300"
                    />
                  </div>

                  <div>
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

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full rounded-xl bg-gradient-to-r from-amber-300 via-yellow-200 to-pink-200 hover:brightness-105 text-[#010B2E] font-extrabold text-sm py-3.5 px-5 shadow-md active:scale-[0.99] transition-all flex items-center justify-center gap-2"
                >
                  <span>Proceed ({activePkg.id === 'with-book' ? 'With Book' : 'Without Book'} · ₹{activePkg.price})</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <p className="flex items-center justify-center gap-1.5 text-[11px] text-blue-200/80 pt-0.5 pb-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                  <span>100% Optional · Zero Profit · Cost Only</span>
                </p>
              </form>
            )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
