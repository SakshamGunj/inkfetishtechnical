'use client';

import React from 'react';
import Link from 'next/link';
import { MoveRight } from 'lucide-react';
import { SelectionBox, SmileySeal, TapedPolaroid } from './NotebookPrimitives';

interface CtaBlockProps {
  title: string;
  desc: string;
  ctaText: string;
  link: string;
}

export function HomeCtaSection({ title, desc, ctaText, link }: CtaBlockProps) {
  return (
    <section className="py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="border border-[#18181B] bg-[#161618] p-8 text-center text-white shadow-[6px_6px_0_0_#F5C531] sm:p-12">
          <h3 className="mb-3 font-jakarta text-2xl font-extrabold tracking-tight sm:text-3xl">
            {title}
          </h3>
          <p className="mx-auto mb-7 max-w-xl font-jakarta text-sm text-white/75 sm:text-base">
            {desc}
          </p>
          <Link
            href={link}
            className="inline-flex items-center gap-2 bg-[#F5C531] px-6 py-3.5 font-monoLabel text-xs font-bold uppercase tracking-wider text-[#18181B] transition-colors hover:bg-white"
          >
            <span>{ctaText}</span>
            <MoveRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

const DISTRIBUTION_PARTNERS = [
  {
    name: 'Amazon',
    src: '/images/dist_amazon.png',
    alt: 'Amazon',
    tapeClass: 'bg-[#DBEAFE]',
  },
  {
    name: 'Flipkart',
    src: '/images/dist_flipkart.png',
    alt: 'Flipkart',
    tapeClass: 'bg-[#FEF08A]',
  },
  {
    name: 'Kindle',
    src: '/images/dist_kindle.png',
    alt: 'Amazon Kindle',
    tapeClass: 'bg-[#D1FAE5]',
  },
  {
    name: 'Goodreads',
    src: '/images/dist_goodreads.png',
    alt: 'Goodreads',
    tapeClass: 'bg-[#FCE7F3]',
  },
  {
    name: 'Instagram',
    src: '/images/dist_instagram.png',
    alt: 'Instagram',
    tapeClass: 'bg-[#EDE9FE]',
  },
];

export function HomeFooterCta() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Distribution Tape Strip (Screen 9 Top) */}
        <div className="mb-20 text-center">
          <p className="mb-7 font-script text-2xl text-[#52525B] sm:text-3xl">
            published &amp; distributed on
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            {DISTRIBUTION_PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className="relative flex h-14 min-w-[124px] items-center justify-center border border-[#18181B]/12 bg-white px-4 py-2.5 shadow-[0_6px_16px_rgba(24,24,27,0.06)]"
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-2 left-1/2 h-3.5 w-12 -translate-x-1/2 -rotate-1 border border-[#18181B]/10 opacity-90 ${partner.tapeClass}`}
                />
                <img
                  src={partner.src}
                  alt={partner.alt}
                  loading="lazy"
                  className="h-7 w-auto max-w-[92px] object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Smiley Seal + Selection-Box LET'S PUBLISH + Flanking Polaroids + Manila Notepad (Screens 9 & 10) */}
        <div className="scroll-reveal flex flex-col items-center text-center">
          <SmileySeal className="mb-4" />

          <p className="mb-3 font-script text-2xl text-[#52525B] sm:text-3xl">
            say hi — your chapter starts here
          </p>

          <SelectionBox tag="READY TO PRINT" className="mb-10 bg-[#FAF8F3]/75">
            <h2 className="px-5 py-2 font-pixel text-6xl font-normal uppercase leading-[0.86] tracking-[0.02em] text-[#18181B] sm:px-8 sm:text-7xl md:text-8xl">
              LET&apos;S PUBLISH
            </h2>
          </SelectionBox>

          <div className="flex w-full items-center justify-center gap-8 lg:gap-12">
            {/* Left Polaroid (Desktop) */}
            <div className="hidden w-52 shrink-0 lg:block">
              <TapedPolaroid
                src="/images/petals_scars_1.jpg"
                alt="Petals and Scars paperback"
                caption="In print & held"
                tapeColor="pink"
                rotateClass="-rotate-6"
                aspectClass="aspect-square"
              />
            </div>

            {/* Centered Warm Manila Notepad Card */}
            <div className="w-full max-w-xl border border-[#18181B]/20 bg-[#F7E8B5] p-7 text-center shadow-[0_14px_32px_rgba(24,24,27,0.08)] sm:p-10">
              <p className="mb-4 font-monoLabel text-[11px] font-bold uppercase leading-relaxed tracking-wider text-[#18181B]">
                GOT A MANUSCRIPT, A CONTEST QUESTION, OR READY TO SEE YOUR NAME
                ON A PRINTED COVER? WE&apos;D LOVE TO HEAR FROM YOU.
              </p>

              <p className="mb-7 font-jakarta text-sm leading-relaxed text-[#18181B]/80">
                Talk to us — no pressure, no sales pitch. Every message is read
                personally by our editorial team.
              </p>

              <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href="/services"
                  className="inline-flex w-full items-center justify-center gap-2 border border-[#18181B] bg-[#18181B] px-6 py-3.5 font-monoLabel text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#3B82F6] sm:w-auto"
                >
                  <span>PUBLISH YOUR BOOK</span>
                  <MoveRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center border border-[#18181B] bg-white px-6 py-3.5 font-monoLabel text-xs font-bold uppercase tracking-wider text-[#18181B] transition-colors hover:bg-[#F5C531] sm:w-auto"
                >
                  BOOK FREE CONSULTATION
                </Link>
              </div>
            </div>

            {/* Right Polaroid (Desktop) */}
            <div className="hidden w-52 shrink-0 lg:block">
              <TapedPolaroid
                src="/margins-mockup.png"
                alt="The Margins printed book mockup"
                caption="Your book next?"
                tapeColor="blue"
                rotateClass="rotate-6"
                aspectClass="aspect-square"
              />
            </div>
          </div>

          {/* Micro Status + Email + Quick Footer Pills */}
          <div className="mt-10 flex flex-col items-center gap-4">
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-monoLabel text-[10px] font-bold uppercase tracking-[0.18em] text-[#52525B]">
              <span className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#10B981]"
                />
                OPEN FOR MANUSCRIPTS, CONTESTS &amp; ANTHOLOGIES
              </span>
              <span>·</span>
              <a
                href="mailto:help@inkfetish.in"
                className="underline decoration-[#18181B]/30 underline-offset-4 hover:text-[#18181B]"
              >
                help@inkfetish.in
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <a
                href="https://instagram.com/ink.fetish"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#18181B]/25 bg-white px-3.5 py-1.5 font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#18181B] transition-colors hover:bg-[#FF5C8A]"
              >
                INSTAGRAM
              </a>
              <Link
                href="/contests"
                className="border border-[#18181B]/25 bg-white px-3.5 py-1.5 font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#18181B] transition-colors hover:bg-[#F5C531]"
              >
                CONTESTS
              </Link>
              <Link
                href="/anthologies"
                className="border border-[#18181B]/25 bg-white px-3.5 py-1.5 font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#18181B] transition-colors hover:bg-[#4ADE80]"
              >
                ANTHOLOGIES
              </Link>
              <Link
                href="/bookstore"
                className="border border-[#18181B]/25 bg-white px-3.5 py-1.5 font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#18181B] transition-colors hover:bg-[#DBEAFE]"
              >
                BOOKSTORE
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
