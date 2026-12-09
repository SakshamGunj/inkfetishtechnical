'use client';

import React from 'react';
import Link from 'next/link';
import { MoveRight } from 'lucide-react';

const FEATURED_WORKS = [
  {
    title: 'Petals & Scars',
    tabLabel: 'PUBLISHED 2024 · 48 SOLD IN 32 HRS',
    tabClass: 'bg-[#F3ECE0] text-[#18181B] border border-b-0 border-[#18181B]/15',
    cardClass: 'bg-white border border-[#18181B]/15',
    desc: 'Our first winners’ collection. 48 printed copies sold in the first 32 hours — writers held it and cried.',
    image: '/images/petals_scars_1.jpg',
    alt: 'Petals and Scars printed anthology open spread and cover',
    href: '/anthologies',
  },
  {
    title: 'Shakespeare & What Remained',
    tabLabel: 'PUBLISHED 2025 · 178 CO-AUTHORS',
    tabClass: 'bg-[#18181B] text-white',
    cardClass: 'bg-[#18181B] text-white border border-[#18181B]',
    desc: 'A poetry anthology born from fierce national competition. The kind of book that makes you sit quietly.',
    image: '/images/shakespeare_front_cover_with_bg.jpg',
    alt: 'Shakespeare and What Remained physical book standing on wooden desk',
    href: '/anthologies',
  },
  {
    title: 'Love at -1°C',
    tabLabel: 'PUBLISHED 2025 · 200 AUTHORS',
    tabClass: 'bg-[#F5C531] text-[#18181B] border border-b-0 border-[#18181B]/20',
    cardClass: 'bg-white border border-[#18181B]/15',
    desc: '200 writers. 200 ways to write about love. One unforgettable printed collection that captured all of it.',
    image: '/images/love-at-minus-one-cover.jpg',
    alt: 'Love at Minus One poetry anthology front cover',
    href: '/anthologies',
  },
  {
    title: 'The Margins',
    tabLabel: 'SEASON 2 · TOP 200 POETS',
    tabClass: 'bg-[#B7F0CC] text-[#18181B] border border-b-0 border-[#18181B]/15',
    cardClass: 'bg-white border border-[#18181B]/15',
    desc: 'Presenting the top 200 poets from Poetry Festival Season 2 — where stories live between the lines.',
    image: '/margins-mockup.png',
    alt: 'The Margins Season 2 poetry anthology book mockup',
    href: '/anthologies',
  },
];

export function HomeAnthologyHighlight() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="mb-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 font-script text-2xl text-[#52525B]">
              printed &amp; held across india
            </p>
            <h2 className="font-pixel text-5xl font-normal uppercase leading-none tracking-[0.02em] text-[#18181B] sm:text-6xl md:text-7xl">
              FEATURED WORKS
            </h2>
          </div>

          <Link
            href="/bookstore"
            className="inline-flex items-center gap-2 border border-[#18181B] bg-white px-4 py-2.5 font-monoLabel text-xs font-bold uppercase tracking-wider text-[#18181B] shadow-[3px_3px_0_0_rgba(24,24,27,0.12)] transition-colors hover:bg-[#F5C531]"
          >
            <span>EXPLORE BOOKSTORE</span>
            <MoveRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* 2x2 Folder-Tabbed Gallery */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
          {FEATURED_WORKS.map((work) => {
            const isDark = work.cardClass.includes('bg-[#18181B]');
            return (
              <Link
                key={work.title}
                href={work.href}
                className="scroll-reveal group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
              >
                <div
                  className={`folder-tab-clip inline-block px-4 py-1.5 pr-8 font-monoLabel text-[10px] font-bold uppercase tracking-wider ${work.tabClass}`}
                >
                  {work.tabLabel}
                </div>

                <div
                  className={`overflow-hidden p-4 shadow-[5px_5px_0_0_rgba(24,24,27,0.08)] sm:p-5 ${work.cardClass}`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#F3ECE0]">
                    <img
                      src={work.image}
                      alt={work.alt}
                      loading="lazy"
                      className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-jakarta text-xl font-extrabold tracking-tight sm:text-2xl">
                        {work.title}
                      </h3>
                      <p
                        className={`mt-1.5 font-jakarta text-sm leading-relaxed ${
                          isDark ? 'text-white/75' : 'text-[#52525B]'
                        }`}
                      >
                        {work.desc}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center border transition-colors ${
                        isDark
                          ? 'border-white/25 text-white group-hover:bg-[#F5C531] group-hover:text-[#18181B]'
                          : 'border-[#18181B]/20 text-[#18181B] group-hover:bg-[#18181B] group-hover:text-white'
                      }`}
                    >
                      <MoveRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
