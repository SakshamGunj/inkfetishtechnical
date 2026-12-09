'use client';

import React from 'react';
import { WashiSticker } from './NotebookPrimitives';

const RESULT_CARDS = [
  {
    value: '₹5,75,000+',
    label: 'TOTAL PRIZE MONEY PAID',
    sub: 'Awarded directly to Indian writers across national competitions.',
    bgClass: 'bg-[#BFDBFE]',
    tapeClass: 'bg-[#FEF08A]/90',
  },
  {
    value: '1,155+',
    label: 'WRITERS COMPETED',
    sub: 'Poets and storytellers who stepped onto the national stage.',
    bgClass: 'bg-[#FDE68A]',
    tapeClass: 'bg-[#DBEAFE]/90',
  },
  {
    value: '165+',
    label: 'ANTHOLOGY CO-AUTHORS',
    sub: 'Writers published in tangible, ISBN-registered print books.',
    bgClass: 'bg-[#BBF7D0]',
    tapeClass: 'bg-[#FCE7F3]/90',
  },
  {
    value: '98%+',
    label: 'VERIFIED DELIVERY RATE',
    sub: 'Documented fulfillment across prizes, kits, medals, and books.',
    bgClass: 'bg-[#FBCFE8]',
    tapeClass: 'bg-[#D1FAE5]/90',
  },
];

const TIMELINE = [
  {
    year: '2024',
    tag: 'SEASON ONE',
    event: 'Started with one poetry contest. 120 writers. ₹50,000 prize pool.',
  },
  {
    year: '2025',
    tag: 'MOMENTUM',
    event: 'Ran three national events. 715+ writers. ₹2,25,000 paid in prizes.',
  },
  {
    year: '2026',
    tag: 'THE LEAGUE',
    event:
      'Indian Writers League S1. 550+ writers. ₹1,50,000, physical kits & medals.',
  },
  {
    year: '2027',
    tag: 'NEXT CHAPTER',
    event: 'Season 2, new anthologies, and bigger stages. And you’re invited.',
  },
];

const PINBOARD_MOMENTS: {
  src: string;
  alt: string;
  label: string;
  tone: 'mint' | 'yellow' | 'pink' | 'blue' | 'gold' | 'cream';
  rotate: string;
}[] = [
  {
    src: '/images/petals_scars_1.jpg',
    alt: 'Petals and Scars printed anthology spread',
    label: '48 SOLD IN 32H',
    tone: 'mint',
    rotate: '-rotate-2',
  },
  {
    src: '/images/iwl_kit.png',
    alt: 'Golden Quill trophy and winner medal kit',
    label: 'WINNER KITS',
    tone: 'yellow',
    rotate: 'rotate-2',
  },
  {
    src: '/images/anwesha-profile.jpg',
    alt: 'Inkfetish published author Anwesha portrait',
    label: 'OUR AUTHORS',
    tone: 'pink',
    rotate: '-rotate-1',
  },
  {
    src: '/images/bharat-pride-mockup.jpg',
    alt: 'Certificate of Honor and Indian Honor medal',
    label: 'HONOUR MEDALS',
    tone: 'blue',
    rotate: 'rotate-2',
  },
  {
    src: '/images/iwl-season-2-preview.jpg',
    alt: 'Indian Writers League Season 2 crest artwork',
    label: 'IWL SEASON 2',
    tone: 'gold',
    rotate: '-rotate-2',
  },
  {
    src: '/authors/sharmila.jpg',
    alt: 'Published Inkfetish author Sharmila Maitra portrait',
    label: 'PUBLISHED VOICES',
    tone: 'cream',
    rotate: 'rotate-1',
  },
];

export function HomeStats() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Part A: The Results (Screen 8 Layout) */}
        <div className="mb-12 max-w-2xl">
          <h2 className="mb-3 font-script text-4xl font-bold text-[#18181B] sm:text-5xl">
            The results
          </h2>
          <p className="font-jakarta text-sm leading-relaxed text-[#52525B] sm:text-base">
            These aren&apos;t marketing numbers padded for slides. Every rupee
            was paid. Every physical book was shipped. Every writer&apos;s name
            was printed with care.
          </p>
        </div>

        {/* 4 Pastel Taped Metric Cards */}
        <div className="mb-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {RESULT_CARDS.map((card) => (
            <div
              key={card.label}
              className={`scroll-reveal relative border border-[#18181B]/15 p-6 shadow-[4px_4px_0_0_rgba(24,24,27,0.08)] ${card.bgClass}`}
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute -top-2.5 left-1/2 h-4 w-14 -translate-x-1/2 -rotate-2 border border-[#18181B]/10 ${card.tapeClass}`}
              />
              <p className="font-jakarta text-3xl font-extrabold tracking-tight text-[#18181B] sm:text-4xl">
                {card.value}
              </p>
              <p className="mt-2 font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#18181B]">
                {card.label}
              </p>
              <p className="mt-2 font-jakarta text-xs leading-relaxed text-[#18181B]/75">
                {card.sub}
              </p>
            </div>
          ))}
        </div>

        {/* Notebook Growth Timeline */}
        <div className="scroll-reveal mb-20 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TIMELINE.map((item) => (
            <div
              key={item.year}
              className="border border-[#18181B]/15 bg-white p-5 shadow-[3px_3px_0_0_rgba(24,24,27,0.06)]"
            >
              <div className="mb-3 flex items-center justify-between border-b border-[#18181B]/10 pb-2">
                <span className="font-pixel text-3xl font-normal leading-none text-[#18181B]">
                  {item.year}
                </span>
                <span className="bg-[#FAF8F3] px-2 py-0.5 font-monoLabel text-[9px] font-bold uppercase tracking-wider text-[#52525B]">
                  {item.tag}
                </span>
              </div>
              <p className="font-jakarta text-sm leading-relaxed text-[#52525B]">
                {item.event}
              </p>
            </div>
          ))}
        </div>

        {/* Part B: Scrapbook Pinboard (Screen 2 Layout) */}
        <div className="scroll-reveal relative border border-[#18181B]/15 bg-white/75 p-6 shadow-[6px_6px_0_0_rgba(24,24,27,0.08)] sm:p-10">
          <div className="mb-10 text-center">
            <p className="mb-1 font-script text-2xl text-[#52525B]">
              inside inkfetish
            </p>
            <h3 className="font-pixel text-4xl font-normal uppercase leading-none tracking-[0.02em] text-[#18181B] sm:text-5xl">
              JUST REAL BOOKS &amp; REAL MOMENTS
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-6 md:grid-cols-3 md:gap-8">
            {PINBOARD_MOMENTS.map((item) => (
              <div
                key={item.label}
                className={`polaroid-frame relative p-2.5 pb-4 motion-safe:hover:rotate-0 motion-safe:hover:-translate-y-1 ${item.rotate}`}
              >
                <div className="mb-2 flex justify-start">
                  <WashiSticker tone={item.tone}>{item.label}</WashiSticker>
                </div>
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F3ECE0]">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
