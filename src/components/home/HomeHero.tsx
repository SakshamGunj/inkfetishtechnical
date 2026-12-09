'use client';

import React from 'react';
import Link from 'next/link';
import { BookOpen, MoveRight, Trophy, Layers } from 'lucide-react';
import { SelectionBox, WashiSticker } from './NotebookPrimitives';

export function HomeHero() {
  return (
    <section className="relative overflow-x-clip pt-24 pb-16 md:pt-28 md:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-y-6 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-0">
          {/* Block 1: Eyebrow + INKFETISH Wordmark (Top-Left on Desktop, 1st on Mobile) */}
          <div className="flex flex-col items-center text-center lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:items-start lg:self-end lg:text-left">
            {/* Handwritten Script Eyebrow */}
            <p className="mb-4 font-script text-2xl text-[#52525B] sm:text-3xl">
              where writers become authors
            </p>

            {/* Hero Wordmark inside Figma-style Selection Frame */}
            <SelectionBox className="bg-[#FAF8F3]/75 lg:mb-5">
              <h1 className="px-4 py-1.5 font-pixel text-[4.25rem] font-normal leading-[0.82] tracking-[0.02em] text-[#18181B] sm:px-7 sm:text-[6.25rem] lg:text-[6.75rem] xl:text-[7.75rem]">
                INKFETISH
              </h1>
            </SelectionBox>
          </div>

          {/* Block 2: Seamless Sketched Book Graphic (2nd right below INKFETISH on Mobile, Right Column on Desktop) */}
          <div className="flex items-center justify-center lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:row-span-2">
            <div className="relative mx-auto w-full max-w-[340px] sm:max-w-md lg:max-w-none">
              <img
                src="/images/hero-book-graphic.webp"
                alt="Editorial illustration of stacked hardcover books, open literary spread, colorful sticky tabs, botanical leaves, and fountain pen"
                width={1200}
                height={670}
                fetchPriority="high"
                className="block h-auto w-full lg:scale-[1.08]"
              />
            </div>
          </div>

          {/* Block 3: Stickers, Status, Tagline & CTAs (3rd on Mobile, Bottom-Left on Desktop) */}
          <div className="flex flex-col items-center text-center lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:items-start lg:self-start lg:text-left">
            {/* Pastel Washi Sticker Cluster */}
            <div className="mb-5 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
              <WashiSticker tone="mint" className="-rotate-1">
                PREMIUM PUBLISHING
              </WashiSticker>
              <WashiSticker tone="yellow" className="rotate-1">
                <span>
                  <span className="font-jakarta">₹</span>5,75,000+ IN PRIZES
                </span>
              </WashiSticker>
              <WashiSticker tone="gold" className="-rotate-1">
                1,155+ WRITERS
              </WashiSticker>
              <WashiSticker tone="blue" className="rotate-1">
                NEW DELHI · INDIA
              </WashiSticker>
            </div>

            {/* Live Availability Status Strip */}
            <p className="mb-5 max-w-md font-monoLabel text-[10px] font-bold uppercase tracking-[0.16em] text-[#52525B] sm:max-w-none sm:text-[11px]">
              <span
                className="relative mr-2 inline-flex h-2 w-2 align-middle"
                aria-hidden="true"
              >
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
              </span>
              OPEN FOR MANUSCRIPTS, CONTESTS &amp; ANTHOLOGIES
            </p>

            {/* Punchy Tagline with Inline Stickers */}
            <p className="mb-4 max-w-xl font-jakarta text-2xl font-extrabold leading-[1.15] tracking-[-0.03em] text-[#18181B] sm:text-3xl xl:text-[2.45rem]">
              We publish books that{' '}
              <span className="inline-flex align-middle">
                <svg
                  viewBox="0 0 36 36"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="h-7 w-7 sm:h-8 sm:w-8"
                >
                  <circle cx="18" cy="18" r="16" fill="#10B981" />
                  <circle cx="18" cy="18" r="10" fill="#FAF8F3" />
                  <circle cx="18" cy="18" r="5" fill="#10B981" />
                </svg>
              </span>{' '}
              writers are proud to hold.{' '}
              <span className="inline-flex align-middle">
                <svg
                  viewBox="0 0 36 36"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="h-7 w-7 sm:h-8 sm:w-8"
                >
                  <g fill="#FF5C8A">
                    <ellipse cx="18" cy="7" rx="3.5" ry="6" />
                    <ellipse cx="18" cy="29" rx="3.5" ry="6" />
                    <ellipse cx="7" cy="18" rx="6" ry="3.5" />
                    <ellipse cx="29" cy="18" rx="6" ry="3.5" />
                    <ellipse
                      cx="10.2"
                      cy="10.2"
                      rx="3.5"
                      ry="6"
                      transform="rotate(-45 10.2 10.2)"
                    />
                    <ellipse
                      cx="25.8"
                      cy="25.8"
                      rx="3.5"
                      ry="6"
                      transform="rotate(-45 25.8 25.8)"
                    />
                    <ellipse
                      cx="25.8"
                      cy="10.2"
                      rx="3.5"
                      ry="6"
                      transform="rotate(45 25.8 10.2)"
                    />
                    <ellipse
                      cx="10.2"
                      cy="25.8"
                      rx="3.5"
                      ry="6"
                      transform="rotate(45 10.2 25.8)"
                    />
                  </g>
                  <circle cx="18" cy="18" r="4.5" fill="#F5C531" />
                </svg>
              </span>
            </p>

            <p className="mb-8 max-w-lg font-jakarta text-sm leading-relaxed text-[#52525B] sm:text-base">
              Premium book publishing, national writing contests, and celebrated
              print anthologies — built for serious Indian writers.
            </p>

            {/* Primary / Secondary / Tertiary CTAs */}
            <div className="flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap lg:justify-start">
              <Link
                href="/services"
                className="inline-flex w-full items-center justify-center gap-3 border border-[#18181B] bg-[#18181B] px-5 py-3.5 font-monoLabel text-xs font-bold uppercase tracking-wider text-white shadow-[4px_4px_0_0_rgba(59,130,246,0.45)] transition-colors hover:bg-[#27272A] sm:w-auto"
              >
                <span className="flex h-6 w-6 items-center justify-center bg-[#3B82F6] text-white">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>PUBLISH YOUR BOOK</span>
                <MoveRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>

              <Link
                href="/contests"
                className="inline-flex w-full items-center justify-center gap-2 border border-[#18181B] bg-[#F5C531] px-5 py-3.5 font-monoLabel text-xs font-bold uppercase tracking-wider text-[#18181B] shadow-[3px_3px_0_0_rgba(24,24,27,0.14)] transition-colors hover:bg-[#eab308] sm:w-auto"
              >
                <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>JOIN LIVE CONTEST</span>
              </Link>

              <Link
                href="/anthologies"
                className="inline-flex w-full items-center justify-center gap-2 border border-[#18181B]/30 bg-white px-5 py-3.5 font-monoLabel text-xs font-bold uppercase tracking-wider text-[#18181B] transition-colors hover:border-[#18181B] sm:w-auto"
              >
                <Layers className="h-3.5 w-3.5 text-[#FF5C8A]" aria-hidden="true" />
                <span>EXPLORE ANTHOLOGIES</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
