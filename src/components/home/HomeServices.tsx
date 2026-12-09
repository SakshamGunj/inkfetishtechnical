'use client';

import React from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Palette,
  Edit3,
  Globe,
  TrendingUp,
  Package,
  MoveRight,
} from 'lucide-react';

const SERVICES = [
  {
    num: '01 / IDENTITY',
    title: 'ISBN & Official Registration',
    desc: 'Your book receives an official government-registered ISBN — the international identity that makes you a recognized, published author. We handle all paperwork.',
    icon: ShieldCheck,
    cardClass: 'bg-[#DBEAFE]',
    tapeClass: 'bg-[#FEF08A]/90',
  },
  {
    num: '02 / CRAFT',
    title: 'Hand-Crafted Cover Design',
    desc: 'No generic templates. Every Inkfetish cover is designed from scratch with intentional typography and bespoke visual art.',
    quote: 'Readers absolutely judge books by their cover.',
    icon: Palette,
    cardClass: 'bg-[#FEF08A]',
    tapeClass: 'bg-[#DBEAFE]/90',
  },
  {
    num: '03 / POLISH',
    title: 'Manuscript Editing',
    desc: 'Professional structural editing, line editing, and proofreading. Your voice stays unmistakably yours while craft reaches bookstore standards.',
    icon: Edit3,
    cardClass: 'bg-[#D1FAE5]',
    tapeClass: 'bg-[#FCE7F3]/90',
  },
  {
    num: '04 / PRESENCE',
    title: 'Dedicated Author Website',
    desc: 'Every serious author deserves an online home. We build clean, fast author showcase pages that tell your story and link directly to your books.',
    icon: Globe,
    cardClass: 'bg-[#FCE7F3]',
    tapeClass: 'bg-[#DBEAFE]/90',
  },
  {
    num: '05 / RETURNS',
    title: '70%–100% Author Royalties',
    desc: 'You wrote every word. You deserve every rupee. Our transparent royalty model gives authors maximum returns on every single copy sold.',
    icon: TrendingUp,
    cardClass: 'bg-[#F3ECE0]',
    tapeClass: 'bg-[#D1FAE5]/90',
  },
  {
    num: '06 / CARE',
    title: 'White-Glove Production',
    desc: 'From first manuscript call to physical box delivery, we treat every book like it matters. One editorial contact, clear timelines, zero surprises.',
    icon: Package,
    cardClass: 'bg-[#EDE9FE]',
    tapeClass: 'bg-[#FEF08A]/90',
  },
];

export function HomeServices() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 text-center">
          <p className="mb-2 font-script text-2xl text-[#52525B]">
            your book, done right
          </p>
          <h2 className="mb-3 font-pixel text-5xl font-normal uppercase leading-none tracking-[0.02em] text-[#18181B] sm:text-6xl md:text-7xl">
            WHAT WE BUILD
          </h2>
          <p className="mx-auto max-w-xl font-jakarta text-sm text-[#52525B] sm:text-base">
            Everything your book needs to go from raw manuscript to a finished
            edition readers hold with pride.
          </p>
        </div>

        {/* 6 Pastel Sticky-Note Spec Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.num}
                className={`scroll-reveal relative flex flex-col border border-[#18181B]/15 p-7 shadow-[4px_4px_0_0_rgba(24,24,27,0.08)] motion-safe:transition-transform motion-safe:duration-200 motion-safe:hover:-translate-y-1 ${service.cardClass}`}
              >
                {/* Top Masking Tape */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-2.5 left-1/2 h-4 w-16 -translate-x-1/2 -rotate-1 border border-[#18181B]/10 ${service.tapeClass}`}
                />

                <div className="mb-5 flex items-center justify-between">
                  <span className="font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#18181B]/70">
                    {service.num}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center border border-[#18181B]/15 bg-white text-[#18181B]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <h3 className="mb-3 font-jakarta text-xl font-extrabold tracking-tight text-[#18181B]">
                  {service.title}
                </h3>

                <p className="flex-grow font-jakarta text-sm leading-relaxed text-[#18181B]/80">
                  {service.desc}
                </p>

                {service.quote && (
                  <p className="mt-4 border-t border-[#18181B]/15 pt-3 font-script text-xl text-[#18181B]">
                    &ldquo;{service.quote}&rdquo;
                  </p>
                )}
              </article>
            );
          })}
        </div>

        {/* Bottom Dual Action Strip */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Link
            href="/services"
            className="group flex flex-col justify-between border border-[#18181B] bg-[#161618] p-8 text-white shadow-[5px_5px_0_0_rgba(245,197,49,0.75)] transition-colors hover:bg-[#1f1f23]"
          >
            <div>
              <p className="mb-2 font-monoLabel text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5C531]">
                PACKAGES &amp; PRICING
              </p>
              <h3 className="font-jakarta text-2xl font-extrabold tracking-tight sm:text-3xl">
                See Full Publishing Packages.
              </h3>
            </div>
            <div className="mt-8 inline-flex items-center gap-2 font-monoLabel text-xs font-bold uppercase tracking-wider text-[#F5C531] group-hover:text-white">
              <span>VIEW DETAILS</span>
              <MoveRight
                className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                aria-hidden="true"
              />
            </div>
          </Link>

          <div className="flex flex-col justify-between border-2 border-[#18181B] bg-white p-8 shadow-[5px_5px_0_0_rgba(24,24,27,0.1)]">
            <div>
              <p className="mb-2 font-monoLabel text-[10px] font-bold uppercase tracking-[0.2em] text-[#3B82F6]">
                FREE CONSULTATION
              </p>
              <p className="font-hand text-xl leading-relaxed text-[#18181B] sm:text-2xl">
                &ldquo;Not sure where to start? Talk to us — no pressure, no
                sales pitch. Just a real conversation about your book.&rdquo;
              </p>
            </div>
            <div className="mt-6">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border border-[#18181B] bg-[#F5C531] px-5 py-3 font-monoLabel text-xs font-bold uppercase tracking-wider text-[#18181B] transition-colors hover:bg-[#18181B] hover:text-white"
              >
                <span>BOOK A FREE CONSULTATION</span>
                <MoveRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
