'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { BookOpen, TrendingUp, Trophy, Layers, MoveRight } from 'lucide-react';
import { TapedPolaroid } from './NotebookPrimitives';

type NoteTabKey = 'story' | 'mission' | 'standard';

const NOTE_TABS: Record<
  NoteTabKey,
  {
    label: string;
    tabBg: string;
    heading: string;
    pullQuote: string;
    paragraphs: string[];
    photoSrc: string;
    photoAlt: string;
    photoCaption: string;
    photoTape: 'blue' | 'yellow' | 'mint' | 'pink';
    metrics: { label: string; value: string }[];
  }
> = {
  story: {
    label: 'OUR STORY',
    tabBg: 'bg-[#F5C531] text-[#18181B]',
    heading: 'Tired of Watching Good Writers Get Bad Deals.',
    pullQuote:
      '“Most platforms print a template and call it published. That’s printing — not publishing.”',
    paragraphs: [
      'Inkfetish Publications began with a simple frustration: talented Indian writers settling for copy-paste book covers, forgotten contest submissions, and platforms that treated manuscripts like spreadsheets.',
      'We started small in 2019 — one poetry contest, 120 writers, a ₹50,000 prize pool, and a promise kept. Three anthologies and four national contests later, 1,155+ writers have competed and ₹5,75,000+ has been awarded.',
    ],
    photoSrc: '/images/anwesha-profile.jpg',
    photoAlt: 'Inkfetish published author Anwesha portrait',
    photoCaption: 'real authors, real print',
    photoTape: 'pink',
    metrics: [
      { label: 'FIRST CONTEST', value: '120 Writers · ₹50,000' },
      { label: 'TOTAL PRIZE POOL PAID', value: '₹5,75,000+' },
      { label: 'PRINTED ANTHOLOGIES', value: '3+ Editions Shipped' },
    ],
  },
  mission: {
    label: 'MISSION',
    tabBg: 'bg-[#FF5C8A] text-white',
    heading: 'Make Serious Publishing Accessible to Every Writer.',
    pullQuote:
      '“Your voice deserves bookstore-grade craft — never gatekeepers or hidden compromises.”',
    paragraphs: [
      'Traditional gatekeepers turned away thousands of original Indian voices while print-on-demand mills rushed out unedited PDFs with generic covers.',
      'Our mission is straightforward: help serious writers publish tangible books with bespoke design, compete in transparent national leagues, and keep 70%–100% of the royalties they earned.',
    ],
    photoSrc: '/images/iwl_kit.png',
    photoAlt: 'Indian Writers League Golden Quill trophy and certificate kit',
    photoCaption: 'winner kits & honour',
    photoTape: 'yellow',
    metrics: [
      { label: 'ROYALTY SHARE', value: '70% – 100% to Author' },
      { label: 'COMMUNITY', value: '2 Lakh+ Writers' },
      { label: 'DISTRIBUTION', value: 'Amazon · Flipkart · Global' },
    ],
  },
  standard: {
    label: 'STANDARD',
    tabBg: 'bg-[#3B82F6] text-white',
    heading: 'If We Wouldn’t Be Proud of It, We Don’t Publish It.',
    pullQuote:
      '“Every cover, ISBN, medal, and paperback leaves our desk with our name behind it.”',
    paragraphs: [
      'Every cover is illustrated and typeset intentionally. Every ISBN is officially registered. Every competition kit, medal, and printed paperback is shipped with a documented 98%+ fulfillment track record.',
      'Transparent timelines, honest pricing, and zero fine print — built as a long-term creative home from your first poem to your fifth novel.',
    ],
    photoSrc: '/margins-mockup.png',
    photoAlt: 'The Margins printed poetry anthology mockup',
    photoCaption: 'bookstore-grade editions',
    photoTape: 'blue',
    metrics: [
      { label: 'FULFILLMENT RATE', value: '98%+ Verified Delivery' },
      { label: 'COVER CRAFT', value: '100% Custom Typography' },
      { label: 'SUPPORT', value: 'Dedicated Editorial Point' },
    ],
  },
};

export function HomeAbout() {
  const [activeTab, setActiveTab] = useState<NoteTabKey>('story');
  const current = NOTE_TABS[activeTab];

  return (
    <section id="about-inkfetish" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Curved Notebook Pencil Arc + Monumental ABOUT INKFETISH Header */}
        <div className="mb-12 flex flex-col items-center text-center">
          <svg
            viewBox="0 0 1000 56"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="mb-4 h-10 w-full max-w-4xl text-[#18181B]/20"
          >
            <path
              d="M12 46C280 4 720 4 988 46"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>

          <p className="mb-2 font-script text-2xl text-[#52525B] sm:text-3xl">
            about inkfetish!
          </p>

          <h2 className="mb-5 font-pixel text-5xl font-normal uppercase leading-none tracking-[0.02em] text-[#18181B] sm:text-6xl md:text-7xl">
            ABOUT INKFETISH
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="border border-[#18181B]/25 bg-[#F5C531] px-3 py-1 font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#18181B] shadow-[2px_2px_0_0_rgba(24,24,27,0.1)]">
              MAIN INFO
            </span>
            <span className="border border-[#18181B]/30 bg-white px-3.5 py-1 font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#18181B]">
              ESTD 2019 · NEW DELHI · 2,00,000+ WRITERS
            </span>
          </div>
        </div>

        {/* 3-Column Polaroid + Handwritten Introduction Spread */}
        <div className="scroll-reveal mb-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="mx-auto w-full max-w-[260px] lg:col-span-3 lg:max-w-none">
            <TapedPolaroid
              src="/images/petals_scars_1.jpg"
              alt="Petals and Scars printed anthology held open"
              caption="48 books sold in 32 hrs"
              tapeColor="blue"
              rotateClass="-rotate-3"
              aspectClass="aspect-square"
            />
          </div>

          <div className="lg:col-span-6">
            <p className="text-center font-hand text-[1.35rem] leading-[1.6] text-[#18181B] sm:text-[1.6rem]">
              Inkfetish Publications is India&apos;s independent publishing house
              &amp; creative home for{' '}
              <span className="underline decoration-[#F5C531] decoration-4 underline-offset-4">
                2,00,000+ poets, storytellers, and debut authors.
              </span>{' '}
              ✦ We turn quiet manuscripts into bookstore-grade printed books,
              host transparent national contests with real prize money, and
              build lasting author careers — without templates or gatekeepers. ✒️
            </p>
          </div>

          <div className="mx-auto w-full max-w-[260px] lg:col-span-3 lg:max-w-none">
            <TapedPolaroid
              src="/images/shakespeare_front_cover_with_bg.jpg"
              alt="Shakespeare and What Remained poetry anthology cover"
              caption="178 co-authors in print"
              tapeColor="yellow"
              rotateClass="rotate-3"
              aspectClass="aspect-square"
            />
          </div>
        </div>

        {/* 4 Vibrant Brick Capability Pills */}
        <div className="scroll-reveal mx-auto mb-16 grid max-w-3xl grid-cols-1 gap-3.5 sm:grid-cols-2">
          <Link
            href="/services"
            className="flex items-center justify-between border border-[#18181B]/20 bg-[#F5C531] px-5 py-3.5 text-[#18181B] shadow-[3px_3px_0_0_rgba(24,24,27,0.14)] motion-safe:transition-transform motion-safe:hover:-translate-y-0.5"
          >
            <span className="font-jakarta text-base font-extrabold tracking-tight">
              Book Publishing
            </span>
            <span className="flex h-8 w-8 items-center justify-center bg-white/80 text-[#18181B]">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>

          <Link
            href="/services"
            className="flex items-center justify-between border border-[#18181B]/20 bg-[#10B981] px-5 py-3.5 text-white shadow-[3px_3px_0_0_rgba(24,24,27,0.14)] motion-safe:transition-transform motion-safe:hover:-translate-y-0.5"
          >
            <span className="font-jakarta text-base font-extrabold tracking-tight">
              70%–100% Royalties
            </span>
            <span className="flex h-8 w-8 items-center justify-center bg-white/20 text-white">
              <TrendingUp className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>

          <Link
            href="/contests"
            className="flex items-center justify-between border border-[#18181B]/20 bg-[#F43F8E] px-5 py-3.5 text-white shadow-[3px_3px_0_0_rgba(24,24,27,0.14)] motion-safe:transition-transform motion-safe:hover:-translate-y-0.5"
          >
            <span className="font-jakarta text-base font-extrabold tracking-tight">
              National Contests
            </span>
            <span className="flex h-8 w-8 items-center justify-center bg-white/20 text-white">
              <Trophy className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>

          <Link
            href="/anthologies"
            className="flex items-center justify-between border border-[#18181B]/20 bg-[#3B82F6] px-5 py-3.5 text-white shadow-[3px_3px_0_0_rgba(24,24,27,0.14)] motion-safe:transition-transform motion-safe:hover:-translate-y-0.5"
          >
            <span className="font-jakarta text-base font-extrabold tracking-tight">
              Printed Anthologies
            </span>
            <span className="flex h-8 w-8 items-center justify-center bg-white/20 text-white">
              <Layers className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        </div>

        {/* Seamless Stacked Bookmark Notebook Card */}
        <div className="scroll-reveal mx-auto max-w-4xl">
          <div className="flex flex-col md:flex-row md:items-start">
            {/* Flush-Joined Bookmark Tabs */}
            <div
              role="tablist"
              aria-label="About Inkfetish notebook tabs"
              className="flex flex-row gap-1.5 md:mt-6 md:flex-col md:gap-2"
            >
              {(Object.keys(NOTE_TABS) as NoteTabKey[]).map((key) => {
                const item = NOTE_TABS[key];
                const isSelected = activeTab === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    id={`about-tab-${key}`}
                    aria-selected={isSelected}
                    aria-controls="about-tab-panel"
                    onClick={() => setActiveTab(key)}
                    className={`relative border border-[#18181B]/25 px-3.5 py-2.5 text-left font-monoLabel text-[10px] font-bold uppercase tracking-wider transition-all md:-mr-[1px] md:w-32 md:rounded-l-md md:border-r-0 ${
                      item.tabBg
                    } ${
                      isSelected
                        ? 'z-20 opacity-100 shadow-[2px_2px_0_0_rgba(24,24,27,0.12)]'
                        : 'z-10 opacity-80 hover:opacity-100'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* White Notebook Sheet */}
            <div
              id="about-tab-panel"
              role="tabpanel"
              aria-labelledby={`about-tab-${activeTab}`}
              className="relative z-10 flex-1 border border-[#18181B]/20 bg-white p-6 shadow-[6px_6px_0_0_rgba(24,24,27,0.08)] sm:p-10"
            >
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#18181B]/10 pb-3">
                <span className="bg-[#FAF8F3] px-2.5 py-1 font-monoLabel text-[10px] font-bold uppercase tracking-widest text-[#18181B]">
                  NOTEBOOK // {current.label}
                </span>
                <span className="font-script text-lg text-[#52525B]">
                  estd 2019 · New Delhi
                </span>
              </div>

              {/* 2-Column Top Content + Embedded Corner Polaroid */}
              <div className="mb-6 flex flex-col items-start gap-6 sm:flex-row">
                <div className="flex-1">
                  <h3 className="mb-3 font-jakarta text-xl font-extrabold tracking-tight text-[#18181B] sm:text-2xl">
                    {current.heading}
                  </h3>

                  <p className="mb-4 border-l-4 border-[#F5C531] pl-3.5 font-hand text-xl leading-snug text-[#18181B]">
                    {current.pullQuote}
                  </p>

                  <div className="space-y-3 font-jakarta text-sm leading-relaxed text-[#52525B] sm:text-base">
                    {current.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </div>

                {/* Embedded Corner Photo (Screen 4 Inspiration) */}
                <div className="hidden w-36 shrink-0 pt-1 sm:block">
                  <TapedPolaroid
                    src={current.photoSrc}
                    alt={current.photoAlt}
                    caption={current.photoCaption}
                    tapeColor={current.photoTape}
                    rotateClass="rotate-2"
                    aspectClass="aspect-square"
                    className="p-2 pb-3"
                  />
                </div>
              </div>

              {/* Proof Metrics */}
              <div className="grid grid-cols-1 gap-3 border-t border-[#18181B]/10 pt-5 sm:grid-cols-3">
                {current.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="border border-[#18181B]/10 bg-[#FAF8F3] px-3.5 py-2.5"
                  >
                    <p className="font-monoLabel text-[9px] font-bold uppercase tracking-wider text-[#52525B]">
                      {metric.label}
                    </p>
                    <p className="mt-1 font-jakarta text-sm font-bold text-[#18181B]">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Bottom Full Story CTA Link */}
              <div className="mt-5 flex justify-end border-t border-[#18181B]/10 pt-4">
                <Link
                  href="/about-us"
                  className="inline-flex items-center gap-2 font-monoLabel text-xs font-bold uppercase tracking-wider text-[#18181B] underline decoration-[#F5C531] decoration-2 underline-offset-4 transition-colors hover:text-[#3B82F6]"
                >
                  <span>READ OUR FULL STORY</span>
                  <MoveRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
