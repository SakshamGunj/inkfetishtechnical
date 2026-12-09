'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { useScrollTracking } from '@/lib/analytics/scroll-tracker';
import {
  SelectionBox,
  WashiSticker,
} from '@/components/home/NotebookPrimitives';
import {
  BookOpen,
  Flame,
  Clock,
  Archive,
  MoveRight,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Pause,
  Play,
  Library,
  Sparkles,
} from 'lucide-react';

const BANNER_SLIDES = [
  {
    badge: 'OPEN FOR SUBMISSIONS · POETRY',
    title: 'The Margins — Season 2 Anthology',
    sub: 'ISBN paperback edition · Top 200 voices published across India & worldwide',
    image: '/margins-mockup.png',
    alt: 'The Margins Season 2 poetry anthology book mockup banner',
  },
  {
    badge: 'SIGNATURE EDITION · PUBLISHED',
    title: 'Shakespeare & What Remained',
    sub: '85+ featured poets · Collector print edition & official award anthology',
    image: '/images/shakespeare_front_cover_with_bg.jpg',
    alt: 'Shakespeare and What Remained anthology cover banner',
  },
  {
    badge: 'COMMUNITY FAVOURITE · SOLD 48 IN 32 HRS',
    title: 'Petals & Scars — Debut Poetry Collective',
    sub: '92 co-authors · Premium matte paperback printed & shipped nationwide',
    image: '/images/petals_scars_1.jpg',
    alt: 'Petals and Scars printed anthology spread banner',
  },
  {
    badge: 'BESTSELLER · 120+ CO-AUTHORS',
    title: 'Love at Minus One — Romance Anthology',
    sub: 'ISBN-registered paperback & eBook distributed on Amazon, Flipkart & Inkfetish Store',
    image: '/images/love-at-minus-one-cover.jpg',
    alt: 'Love at Minus One anthology edition banner',
  },
];

type AnthologyTab = 'open' | 'published' | 'upcoming';

interface AnthologyItem {
  id: string;
  status: AnthologyTab;
  statusLabel: string;
  badgeTone: 'mint' | 'yellow' | 'cream' | 'pink' | 'blue';
  title: string;
  meta: string;
  desc: string;
  image: string;
  imageAlt: string;
  cta: string;
  href: string;
}

const ANTHOLOGIES_LIST: AnthologyItem[] = [
  {
    id: 'hearts-under-construction',
    status: 'open',
    statusLabel: 'OPEN NOW',
    badgeTone: 'mint',
    title: 'Hearts Under Construction',
    meta: 'Fiction Anthology · ISBN Print · Co-Author Kit',
    desc: 'A powerful collective of stories about rebuilding, resilience, and healing — open for emerging and seasoned writers.',
    image: '/images/love-at-minus-one-cover.jpg',
    imageAlt: 'Hearts Under Construction fiction anthology preview',
    cta: 'SUBMIT MANUSCRIPT',
    href: '/anthologies/hearts-under-construction',
  },
  {
    id: 'the-margins',
    status: 'open',
    statusLabel: 'OPEN NOW',
    badgeTone: 'mint',
    title: 'The Margins — Season 2',
    meta: 'Poetry Collective · Top 200 in Print',
    desc: 'Our signature seasonal poetry volume curated from Poetry Festival Season 2 with ISBN paperback publication.',
    image: '/margins-mockup.png',
    imageAlt: 'The Margins Season 2 poetry anthology book mockup',
    cta: 'EXPLORE THE MARGINS',
    href: '/anthology/the-margins',
  },
  {
    id: 'suno-bharat',
    status: 'open',
    statusLabel: 'OPEN NOW',
    badgeTone: 'mint',
    title: 'Suno Bharat',
    meta: 'Indian Voices · Multilingual Poetry & Prose',
    desc: 'A contemporary Indian anthology capturing raw voices, regional textures, and stories from every corner of the country.',
    image: '/images/bharat-pride-mockup.jpg',
    imageAlt: 'Suno Bharat anthology edition preview',
    cta: 'VIEW ANTHOLOGY',
    href: '/anthology/suno-bharat',
  },
  {
    id: 'shakespeare-what-remained',
    status: 'published',
    statusLabel: 'PUBLISHED · 2024',
    badgeTone: 'cream',
    title: 'Shakespeare & What Remained',
    meta: '85 Co-Authors · Poetry Anthology · Top Rated',
    desc: 'Our flagship award-companion poetry volume celebrating classic resonance and contemporary Indian lyricism.',
    image: '/images/shakespeare_front_cover_with_bg.jpg',
    imageAlt: 'Shakespeare and What Remained printed book cover',
    cta: 'VIEW EDITION',
    href: '/shakespeare-award-v2',
  },
  {
    id: 'petals-and-scars',
    status: 'published',
    statusLabel: 'PUBLISHED · 2024',
    badgeTone: 'cream',
    title: 'Petals & Scars',
    meta: '92 Co-Authors · Sold 48 Copies in 32 Hours',
    desc: 'A deeply personal debut poetry collective born from our September Writing Competition and loved by readers nationwide.',
    image: '/images/petals_scars_1.jpg',
    imageAlt: 'Petals and Scars printed anthology spread',
    cta: 'BROWSE IN STORE',
    href: '/store',
  },
  {
    id: 'love-at-minus-one',
    status: 'published',
    statusLabel: 'PUBLISHED · 2023',
    badgeTone: 'cream',
    title: 'Love at Minus One',
    meta: '120 Co-Authors · Romance Anthology · Bestseller',
    desc: 'Our bestselling debut collective bringing together 120 voices writing on longing, love, and modern heartbreak.',
    image: '/images/love-at-minus-one-cover.jpg',
    imageAlt: 'Love at Minus One anthology book cover',
    cta: 'BROWSE IN STORE',
    href: '/store',
  },
  {
    id: 'syaahi',
    status: 'published',
    statusLabel: 'PUBLISHED · ARCHIVE',
    badgeTone: 'cream',
    title: 'Syaahi',
    meta: 'Hindi & English Verse · ISBN Print Collective',
    desc: 'An evocative ink-and-paper anthology uniting lyrical shayari, nazms, and modern free verse under one spine.',
    image: '/images/petals_scars_rose_1.jpg',
    imageAlt: 'Syaahi poetry anthology edition',
    cta: 'EXPLORE SYAAHI',
    href: '/anthology/syaahi',
  },
  {
    id: 'honey-and-hurt',
    status: 'upcoming',
    statusLabel: 'UPCOMING EDITION',
    badgeTone: 'yellow',
    title: 'Honey & Hurt',
    meta: 'Curated Poetry & Short Prose · Preview',
    desc: 'A bittersweet collective exploring tenderness, memory, and healing — early interest and previews now open.',
    image: '/images/petals_scars_rose_2.jpg',
    imageAlt: 'Honey and Hurt upcoming anthology preview',
    cta: 'PREVIEW EDITION',
    href: '/anthology/honey-and-hurt',
  },
  {
    id: 'iwl-s2-anthology',
    status: 'upcoming',
    statusLabel: 'UPCOMING · SEASON 2',
    badgeTone: 'yellow',
    title: 'Indian Writers League — Season 2 Anthology',
    meta: 'National Finalists · Collector Hardcover & Paperback',
    desc: 'The official print showcase featuring winning manuscripts from Indian Writers League Season 2.',
    image: '/images/iwl-season-2-preview.jpg',
    imageAlt: 'Indian Writers League Season 2 anthology preview',
    cta: 'VIEW LEAGUE PREVIEW',
    href: '/indian-writers-league-season-2',
  },
];

const ANTHOLOGY_STEPS = [
  {
    step: 'Step 1',
    title: 'Choose Theme',
    position: 'top' as const,
    desc: 'Pick an open anthology collective that resonates with your poetry, fiction, or bilingual verse.',
  },
  {
    step: 'Step 2',
    title: 'Editorial Polish',
    position: 'bottom' as const,
    desc: 'Our editors proofread, sequence, and format your piece alongside your personal author bio.',
  },
  {
    step: 'Step 3',
    title: 'ISBN & Cover',
    position: 'top' as const,
    desc: 'Official ISBN registration, custom cover design, and high-grade matte interior typesetting.',
  },
  {
    step: 'Step 4',
    title: 'Print & Author Kit',
    position: 'bottom' as const,
    desc: 'Listed on Amazon, Flipkart & Inkfetish Store while your printed book & keepsake kit ship home.',
  },
];

const ANTHOLOGY_FAQS = [
  {
    num: '01',
    title: 'Do I receive a real physical paperback copy?',
    body: 'Yes — every anthology is printed as a real ISBN-registered matte paperback (plus eBook), with co-author keepsake packages including printed copies, medals, and official certificates.',
  },
  {
    num: '02',
    title: 'Can first-time writers submit to an anthology?',
    body: 'Absolutely. Over 70% of our 840+ published co-authors saw their name in print for the very first time through an Inkfetish anthology collective.',
  },
  {
    num: '03',
    title: 'Where will readers be able to buy the published book?',
    body: 'All published anthologies are distributed on the Inkfetish Bookstore, Amazon, and Flipkart with verifiable ISBN listings you can showcase on Goodreads and LinkedIn.',
  },
];

const IMPRINT_LEDGER = [
  {
    code: '01',
    title: 'Love at Minus One',
    genre: 'Romance Anthology',
    year: '2023',
    authors: '120',
    status: 'IN PRINT',
  },
  {
    code: '02',
    title: 'Shakespeare & What Remained',
    genre: 'Poetry Anthology',
    year: '2024',
    authors: '85',
    status: 'IN PRINT',
  },
  {
    code: '03',
    title: 'Petals & Scars',
    genre: 'Poetry Collection',
    year: '2024',
    authors: '92',
    status: 'IN PRINT',
  },
  {
    code: '04',
    title: 'Hearts Under Construction & The Margins S2',
    genre: 'Fiction & Poetry',
    year: '2026',
    authors: 'Open Now',
    status: 'ACCEPTING',
  },
];

const AUTHOR_GALLERY = [
  {
    src: 'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897600/WhatsApp_Image_2026-04-09_at_2.59.25_PM-compressed_in2led.webp',
    caption: 'Printed edition delivered',
  },
  {
    src: 'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897599/WhatsApp_Image_2026-04-09_at_2.53.04_PM-compressed_wsnhmu.webp',
    caption: 'Co-author unboxing',
  },
  {
    src: 'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897599/WhatsApp_Image_2026-04-07_at_8.39.44_PM-compressed_ztxsge.webp',
    caption: 'Real books, real readers',
  },
  {
    src: 'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897598/WhatsApp_Image_2026-04-07_at_8.39.44_PM_2_-compressed_hfr0wv.webp',
    caption: 'ISBN print quality',
  },
  {
    src: 'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897597/WhatsApp_Image_2026-04-04_at_12.20.06_PM_1_-compressed_lrqjv2.webp',
    caption: 'Co-author keepsake kit',
  },
  {
    src: 'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775926450/WhatsApp_Image_2026-04-11_at_7.20.21_PM_1_-compressed_hgkckw.webp',
    caption: 'Published across India',
  },
];

export default function AnthologyHubClient() {
  useScrollTracking('/anthologies');
  const [activeFilter, setActiveFilter] = useState<AnthologyTab>('open');
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [openFaq, setOpenFaq] = useState<string | null>('01');

  useEffect(() => {
    if (isPaused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % BANNER_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentSlide = BANNER_SLIDES[activeSlide];
  const visibleAnthologies = ANTHOLOGIES_LIST.filter(
    (item) => item.status === activeFilter
  );

  return (
    <div className="notebook-paper min-h-screen overflow-x-clip font-jakarta text-[#18181B] selection:bg-[#F5C531] selection:text-[#18181B]">
      <Navbar />

      <main>
        {/* 1. SLIM SAGE ANNOUNCEMENT RIBBON (Matches Home) */}
        <div className="mt-14 border-b border-[#18181B]/15 bg-[#D1FAE5] py-2 text-center md:mt-16">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-1 px-4 font-monoLabel text-[10px] font-bold uppercase tracking-[0.18em] text-[#18181B]">
            <span>OFFICIAL PRINT COLLECTIVE</span>
            <span aria-hidden="true" className="text-[#FF5C8A]">✦</span>
            <span>840+ PUBLISHED CO-AUTHORS</span>
            <span aria-hidden="true" className="text-[#FF5C8A]">✦</span>
            <span>ISBN PAPERBACK &amp; EBOOK</span>
          </div>
        </div>

        {/* 2. COMPACT BANNER SLIDESHOW (NO CTA) + 2-COLUMN EDITORIAL HERO */}
        <section className="py-8 md:py-12">
          <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label="Featured anthologies banner slideshow"
              className="relative h-[180px] overflow-hidden border border-[#18181B]/25 bg-[#161618] text-white shadow-[5px_5px_0_0_rgba(24,24,27,0.1)] sm:h-[210px] md:h-[235px]"
            >
              <img
                key={currentSlide.image}
                src={currentSlide.image}
                alt={currentSlide.alt}
                fetchPriority="high"
                className="h-full w-full object-cover object-center opacity-60 transition-opacity duration-500"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#161618]/95 via-[#161618]/75 to-[#161618]/25" />

              <div className="absolute inset-0 flex flex-col justify-between p-4 sm:p-6 md:p-8">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block bg-[#F5C531] px-2.5 py-0.5 font-monoLabel text-[9px] font-bold uppercase tracking-[0.18em] text-[#18181B] sm:text-[10px]">
                    {currentSlide.badge}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveSlide(
                          (prev) =>
                            (prev - 1 + BANNER_SLIDES.length) %
                            BANNER_SLIDES.length
                        )
                      }
                      aria-label="Previous slide"
                      className="flex h-7 w-7 items-center justify-center border border-white/25 bg-black/40 text-white backdrop-blur-xs transition-colors hover:bg-[#F5C531] hover:text-[#18181B]"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsPaused((p) => !p)}
                      aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
                      className="flex h-7 w-7 items-center justify-center border border-white/25 bg-black/40 text-white backdrop-blur-xs transition-colors hover:bg-[#F5C531] hover:text-[#18181B]"
                    >
                      {isPaused ? (
                        <Play className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <Pause className="h-3 w-3" aria-hidden="true" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveSlide((prev) => (prev + 1) % BANNER_SLIDES.length)
                      }
                      aria-label="Next slide"
                      className="flex h-7 w-7 items-center justify-center border border-white/25 bg-black/40 text-white backdrop-blur-xs transition-colors hover:bg-[#F5C531] hover:text-[#18181B]"
                    >
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="max-w-2xl pb-3 sm:pb-2">
                  <h2 className="font-jakarta text-lg font-extrabold leading-tight tracking-tight text-white sm:text-2xl md:text-3xl">
                    {currentSlide.title}
                  </h2>
                  <p className="mt-1 line-clamp-1 font-jakarta text-xs text-white/80 sm:text-sm">
                    {currentSlide.sub}
                  </p>
                </div>
              </div>

              <div className="absolute bottom-2.5 left-1/2 flex -translate-x-1/2 items-center gap-1.5">
                {BANNER_SLIDES.map((s, idx) => (
                  <button
                    key={s.title}
                    type="button"
                    aria-label={`Go to slide ${idx + 1}: ${s.title}`}
                    onClick={() => setActiveSlide(idx)}
                    className={`h-1.5 transition-all ${
                      idx === activeSlide
                        ? 'w-6 bg-[#F5C531]'
                        : 'w-2 bg-white/40 hover:bg-white/75'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* 2-Column Editorial Hero (Matches Home) */}
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="text-center lg:col-span-6 lg:text-left">
                <p className="mb-2 font-script text-2xl text-[#52525B] sm:text-3xl">
                  where your words live in print
                </p>

                <div className="mb-4 flex justify-center lg:justify-start">
                  <SelectionBox className="bg-[#FAF8F3]/85">
                    <h1 className="px-3.5 py-1 font-pixel text-4xl font-normal uppercase leading-none tracking-[0.04em] text-[#18181B] sm:text-5xl">
                      ANTHOLOGIES
                    </h1>
                  </SelectionBox>
                </div>

                <p className="mx-auto mb-6 max-w-lg font-jakarta text-sm leading-relaxed text-[#52525B] sm:text-base lg:mx-0">
                  Become a published co-author in ISBN-registered print
                  collectives with dedicated editorial polish, physical author
                  kits, and nationwide distribution.
                </p>

                <div className="flex flex-col items-center justify-center gap-3.5 sm:flex-row lg:justify-start">
                  <a
                    href="#anthology-directory"
                    onClick={() => setActiveFilter('open')}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#18181B] bg-[#18181B] px-6 py-3.5 font-monoLabel text-[13px] font-bold uppercase tracking-wider text-white shadow-[0_6px_18px_rgba(24,24,27,0.18)] transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#3B82F6] hover:bg-[#3B82F6] sm:w-auto"
                  >
                    <Flame className="h-4 w-4 text-[#F5C531]" aria-hidden="true" />
                    <span>OPEN SUBMISSIONS</span>
                    <MoveRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#imprint-ledger"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#18181B]/25 bg-[#D1FAE5] px-6 py-3.5 font-monoLabel text-[13px] font-bold uppercase tracking-wider text-[#18181B] shadow-[0_4px_14px_rgba(24,24,27,0.08)] transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#18181B] hover:bg-[#F5C531] sm:w-auto"
                  >
                    <Library className="h-4 w-4" aria-hidden="true" />
                    <span>IMPRINT LEDGER</span>
                  </a>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
                  <WashiSticker tone="mint">3 OPEN CALLS</WashiSticker>
                  <WashiSticker tone="yellow">840+ CO-AUTHORS</WashiSticker>
                  <WashiSticker tone="blue">ISBN PRINT EDITIONS</WashiSticker>
                </div>
              </div>

              {/* Right: Fanned 3-Book Anthology Cover Showcase */}
              <div className="lg:col-span-6">
                <div className="relative mx-auto flex max-w-md items-center justify-center py-2 sm:max-w-lg">
                  <div className="relative z-10 -mr-10 w-[38%] -rotate-6 border-2 border-[#18181B]/20 bg-white p-1.5 shadow-[6px_6px_0_0_rgba(24,24,27,0.12)]">
                    <img
                      src="/images/petals_scars_1.jpg"
                      alt="Petals and Scars printed anthology"
                      className="aspect-[2/3] w-full object-cover"
                    />
                  </div>
                  <div className="relative z-20 -mt-5 w-[44%] border-2 border-[#18181B] bg-white p-1.5 shadow-[8px_8px_0_0_rgba(24,24,27,0.16)]">
                    <img
                      src="/margins-mockup.png"
                      alt="The Margins Season 2 poetry anthology cover"
                      className="aspect-[2/3] w-full object-cover"
                    />
                  </div>
                  <div className="relative z-30 -ml-10 mt-5 w-[40%] rotate-6 border-2 border-[#18181B]/25 bg-white p-1.5 shadow-[6px_6px_0_0_rgba(24,24,27,0.14)]">
                    <img
                      src="/images/shakespeare_front_cover_with_bg.jpg"
                      alt="Shakespeare and What Remained cover"
                      className="aspect-[2/3] w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. TABBED ANTHOLOGY DIRECTORY */}
        <section id="anthology-directory" className="scroll-mt-20 border-t border-[#18181B]/12 py-12 md:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col items-start justify-between gap-5 border-b border-[#18181B]/12 pb-5 sm:flex-row sm:items-end">
              <div>
                <p className="mb-1 font-script text-2xl text-[#52525B]">
                  browse by edition status
                </p>
                <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl">
                  Anthology Directory
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Anthology categories"
                className="flex flex-wrap gap-2"
              >
                {[
                  { key: 'open' as const, label: 'OPEN NOW (3)', icon: Flame },
                  { key: 'published' as const, label: 'PUBLISHED (4)', icon: Archive },
                  { key: 'upcoming' as const, label: 'UPCOMING (2)', icon: Clock },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = activeFilter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveFilter(tab.key)}
                      className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 font-monoLabel text-xs font-bold uppercase tracking-wider transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] ${
                        active
                          ? 'border-[#18181B] bg-[#F5C531] text-[#18181B] shadow-sm'
                          : 'border-[#18181B]/20 bg-white text-[#52525B] hover:border-[#18181B] hover:text-[#18181B]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visibleAnthologies.map((book) => (
                <article
                  key={book.id}
                  className="flex flex-col border border-[#18181B]/15 bg-white shadow-[4px_4px_0_0_rgba(24,24,27,0.06)]"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#18181B]/10 bg-[#F3ECE0]">
                    <img
                      src={book.image}
                      alt={book.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="mb-3">
                      <WashiSticker tone={book.badgeTone}>
                        {book.statusLabel}
                      </WashiSticker>
                    </div>

                    <h3 className="mb-1 font-jakarta text-xl font-extrabold tracking-tight text-[#18181B]">
                      {book.title}
                    </h3>
                    <p className="mb-3 font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#3B82F6]">
                      {book.meta}
                    </p>
                    <p className="mb-6 flex-grow font-jakarta text-sm leading-relaxed text-[#52525B]">
                      {book.desc}
                    </p>

                    <Link
                      href={book.href}
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-xl border px-5 py-3 font-monoLabel text-xs font-bold uppercase tracking-wider shadow-xs transition-all motion-safe:hover:-translate-y-0.5 ${
                        book.status === 'open'
                          ? 'border-[#18181B] bg-[#18181B] text-white hover:border-[#3B82F6] hover:bg-[#3B82F6]'
                          : book.status === 'upcoming'
                          ? 'border-[#18181B]/25 bg-[#D1FAE5] text-[#18181B] hover:border-[#18181B] hover:bg-[#F5C531]'
                          : 'border-[#18181B]/25 bg-[#FAF8F3] text-[#18181B] hover:border-[#18181B] hover:bg-[#F5C531]'
                      }`}
                    >
                      <span>{book.cta}</span>
                      <MoveRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. 4-STEP ALTERNATING SAGE TIMELINE (Matches Home) */}
        <section className="border-y border-[#18181B]/15 bg-[#D1FAE5] py-14 md:py-18">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 text-center">
              <p className="mb-1 font-script text-2xl text-[#18181B]/75">
                guided from draft to bookstore
              </p>
              <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl">
                From Manuscript to Print
              </h2>
            </div>

            <div className="hidden lg:block">
              <div className="grid grid-cols-4 gap-6">
                {ANTHOLOGY_STEPS.map((item) => (
                  <div key={item.step} className="flex flex-col justify-end">
                    {item.position === 'top' ? (
                      <div className="pb-6">
                        <p className="font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#18181B]/70">
                          {item.step}
                        </p>
                        <h3 className="mt-0.5 font-jakarta text-lg font-extrabold text-[#18181B]">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 font-jakarta text-xs leading-relaxed text-[#18181B]/80">
                          {item.desc}
                        </p>
                      </div>
                    ) : (
                      <div className="h-24" />
                    )}
                  </div>
                ))}
              </div>

              <div className="relative grid grid-cols-4 items-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-[#18181B]/45"
                />
                {ANTHOLOGY_STEPS.map((item) => (
                  <div key={item.step} className="relative flex justify-start pl-3">
                    <span
                      aria-hidden="true"
                      className={`absolute left-[18px] w-[2px] bg-[#18181B]/45 ${
                        item.position === 'top' ? '-top-5 h-5' : 'top-3.5 h-5'
                      }`}
                    />
                    <span className="relative z-10 flex h-3.5 w-3.5 rounded-full border-2 border-[#18181B] bg-[#F5C531]" />
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-4 gap-6">
                {ANTHOLOGY_STEPS.map((item) => (
                  <div key={item.step}>
                    {item.position === 'bottom' ? (
                      <div className="pt-6">
                        <p className="font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#18181B]/70">
                          {item.step}
                        </p>
                        <h3 className="mt-0.5 font-jakarta text-lg font-extrabold text-[#18181B]">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 font-jakarta text-xs leading-relaxed text-[#18181B]/80">
                          {item.desc}
                        </p>
                      </div>
                    ) : (
                      <div className="h-24" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <ol className="space-y-6 border-l-2 border-[#18181B]/35 pl-6 lg:hidden">
              {ANTHOLOGY_STEPS.map((item) => (
                <li key={item.step} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] top-1 h-3.5 w-3.5 rounded-full border-2 border-[#18181B] bg-[#F5C531]"
                  />
                  <p className="font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#18181B]/70">
                    {item.step}
                  </p>
                  <h3 className="font-jakarta text-lg font-extrabold text-[#18181B]">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-jakarta text-sm leading-relaxed text-[#18181B]/80">
                    {item.desc}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 5. DARK INK IMPRINT LEDGER BAND */}
        <section id="imprint-ledger" className="scroll-mt-20 border-b border-[#18181B] bg-[#18181B] py-14 text-white md:py-18">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="mb-1 font-script text-2xl text-[#F5C531]">
                  published catalogue record
                </p>
                <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  Published Imprint Ledger
                </h2>
              </div>
              <Link
                href="/store"
                className="inline-flex items-center gap-2 border border-white/25 bg-white/10 px-4 py-2 font-monoLabel text-[11px] font-bold uppercase tracking-wider text-white transition-colors hover:border-[#F5C531] hover:bg-[#F5C531] hover:text-[#18181B]"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>VISIT BOOKSTORE</span>
              </Link>
            </div>

            <div className="overflow-x-auto border border-[#18181B] bg-[#FAF8F3] text-[#18181B] shadow-[6px_6px_0_0_rgba(245,197,49,0.4)]">
              <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#18181B]/15 bg-white font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#52525B]">
                    <th className="p-3.5">#</th>
                    <th className="p-3.5">Anthology Title</th>
                    <th className="p-3.5">Genre</th>
                    <th className="p-3.5">Year</th>
                    <th className="p-3.5">Co-Authors</th>
                    <th className="p-3.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#18181B]/10">
                  {IMPRINT_LEDGER.map((row) => (
                    <tr key={row.code} className="hover:bg-white/70">
                      <td className="p-3.5 font-monoLabel text-xs text-[#52525B]">
                        {row.code}
                      </td>
                      <td className="p-3.5 font-jakarta font-bold text-[#18181B]">
                        {row.title}
                      </td>
                      <td className="p-3.5 font-jakarta text-[#52525B]">
                        {row.genre}
                      </td>
                      <td className="p-3.5 font-monoLabel text-xs text-[#52525B]">
                        {row.year}
                      </td>
                      <td className="p-3.5 font-jakarta font-extrabold text-[#18181B]">
                        {row.authors}
                      </td>
                      <td className="p-3.5">
                        <span className="inline-block bg-[#D1FAE5] px-2 py-0.5 font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#18181B]">
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t border-[#18181B]/20 bg-[#F5C531] font-jakarta font-extrabold text-[#18181B]">
                    <td className="p-3.5 font-monoLabel text-[10px] uppercase" colSpan={4}>
                      CUMULATIVE COLLECTIVE IMPACT (ISBN REGISTERED)
                    </td>
                    <td className="p-3.5">840+ Authors</td>
                    <td className="p-3.5 font-monoLabel text-[10px] uppercase">
                      PRINT &amp; DIGITAL
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </section>

        {/* 6. NUMBERED ACCORDION (Matches Home) */}
        <section className="py-14 md:py-18">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <p className="mb-1 font-script text-2xl text-[#52525B]">
                  co-author questions answered
                </p>
                <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl">
                  Anthology <span className="text-[#FF5C8A]">Details</span> &amp;
                  Print Quality
                </h2>
              </div>
              <span
                aria-hidden="true"
                className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#18181B] bg-[#FF5C8A] text-white shadow-[3px_3px_0_0_rgba(24,24,27,0.16)] sm:flex"
              >
                <Sparkles className="h-4 w-4" />
              </span>
            </div>

            <div className="divide-y divide-[#18181B] border-y border-[#18181B] bg-[#FAF8F3]/85">
              {ANTHOLOGY_FAQS.map((item) => {
                const isOpen = openFaq === item.num;
                return (
                  <div key={item.num}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : item.num)}
                      className="flex w-full items-center justify-between gap-4 px-3 py-5 text-left transition-colors hover:bg-white/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] sm:px-5"
                    >
                      <div className="flex items-start gap-4 sm:gap-6">
                        <span className="font-monoLabel text-xs font-bold text-[#52525B]">
                          {item.num}
                        </span>
                        <span className="font-jakarta text-base font-extrabold tracking-tight text-[#18181B] sm:text-lg">
                          {item.title}
                        </span>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#18181B] motion-safe:transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#18181B]/12 bg-white px-4 py-5 sm:px-14">
                        <p className="max-w-2xl font-jakarta text-sm leading-relaxed text-[#52525B]">
                          {item.body}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. SAGE AUTHOR GALLERY STRIP + CENTERED CLOSING CTA */}
        <section id="author-gallery" className="scroll-mt-20 border-t border-[#18181B]/15 bg-[#D1FAE5]/75 py-12 md:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 text-center">
              <p className="mb-1 font-script text-2xl text-[#18181B]/75">
                from manuscript to bookshelf
              </p>
              <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl">
                Authors &amp; Printed Editions
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {AUTHOR_GALLERY.map((photo) => (
                <figure
                  key={photo.src}
                  className="border border-[#18181B]/20 bg-white p-1.5 shadow-[3px_3px_0_0_rgba(24,24,27,0.08)]"
                >
                  <img
                    src={photo.src}
                    alt={`Inkfetish anthology co-author — ${photo.caption}`}
                    loading="lazy"
                    className="aspect-square w-full object-cover"
                  />
                  <figcaption className="mt-1.5 text-center font-script text-base text-[#52525B]">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-[#18181B] bg-[#18181B] py-14">
          <div className="mx-auto max-w-xl px-4 sm:px-6">
            <div className="border-2 border-[#18181B] bg-[#FAF8F3] p-7 text-center shadow-[8px_8px_0_0_rgba(245,197,49,0.55)] sm:p-9">
              <p className="mb-1 font-script text-2xl text-[#52525B]">
                your name on a real spine
              </p>
              <h2 className="mb-2 font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl">
                Ready to See Your Name in Print?
              </h2>
              <p className="mx-auto mb-6 max-w-md font-jakarta text-sm text-[#52525B]">
                Submit to an open anthology collective or reach out to our
                editorial desk about publishing your own solo book.
              </p>
              <div className="flex flex-col items-center justify-center gap-3.5 sm:flex-row">
                <Link
                  href="/anthologies/hearts-under-construction"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#18181B] bg-[#18181B] px-6 py-3.5 font-monoLabel text-[13px] font-bold uppercase tracking-wider text-white shadow-[0_6px_18px_rgba(24,24,27,0.18)] transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#3B82F6] hover:bg-[#3B82F6] sm:w-auto"
                >
                  <span>JOIN OPEN ANTHOLOGY</span>
                  <MoveRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/support"
                  className="inline-flex w-full items-center justify-center rounded-xl border border-[#18181B]/25 bg-[#D1FAE5] px-6 py-3.5 font-monoLabel text-[13px] font-bold uppercase tracking-wider text-[#18181B] shadow-xs transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#18181B] hover:bg-[#F5C531] sm:w-auto"
                >
                  WRITER SUPPORT
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
