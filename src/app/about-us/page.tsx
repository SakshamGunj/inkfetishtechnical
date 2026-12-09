'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import {
  SelectionBox,
  WashiSticker,
} from '@/components/home/NotebookPrimitives';
import {
  BookOpen,
  Users,
  Globe,
  Feather,
  ShieldCheck,
  Star,
  MoveRight,
  Instagram,
  MessageCircle,
  Mail,
  Award,
} from 'lucide-react';

const TRUST_WRITER_AVATARS = [
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775926450/WhatsApp_Image_2026-04-11_at_7.20.21_PM_1_-compressed_hgkckw.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775926445/WhatsApp_Image_2026-04-11_at_7.20.21_PM-compressed_fxtkcv.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897600/WhatsApp_Image_2026-04-09_at_2.59.25_PM-compressed_in2led.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897599/WhatsApp_Image_2026-04-09_at_2.53.04_PM-compressed_wsnhmu.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897599/WhatsApp_Image_2026-04-07_at_8.39.44_PM-compressed_ztxsge.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897598/WhatsApp_Image_2026-04-07_at_8.39.44_PM_2_-compressed_hfr0wv.webp',
];

const JOURNEY_MILESTONES = [
  {
    year: '2019',
    badge: 'THE BEGINNING',
    accent: 'bg-[#FEF08A]',
    title: 'Inkfetish Begins in New Delhi',
    desc: 'Born as an independent community for Indian poets and storytellers tired of closed-door publishing gatekeepers.',
  },
  {
    year: '2023',
    badge: 'FIRST BESTSELLER',
    accent: 'bg-[#FCE7F3]',
    title: 'Love at Minus One — 120+ Co-Authors',
    desc: 'Our breakout romance anthology united 120 voices in print across Amazon, Flipkart, and the Inkfetish Bookstore.',
  },
  {
    year: '2024',
    badge: 'NATIONAL STAGE',
    accent: 'bg-[#DBEAFE]',
    title: 'Petals & Scars & Shakespeare Award',
    desc: 'Launched our flagship poetry honours and debut poetry collective — selling 48 printed copies within 32 hours.',
  },
  {
    year: '2025',
    badge: 'SUMMITS & LEAGUES',
    accent: 'bg-[#D1FAE5]',
    title: 'AuthorVerse Summit & National Contests',
    desc: 'Expanded to 15+ writing events, retreats, and literary summits with blind merit judging and verified certificates.',
  },
  {
    year: '2026',
    badge: 'TODAY',
    accent: 'bg-[#F5C531]',
    title: '4,500+ Writers · ₹5.25 Lakh+ Distributed',
    desc: 'Officially MSME/Udyam & GST registered, shipping physical trophies, medals, and ISBN books nationwide with 98%+ delivery.',
  },
];

const CORE_PILLARS = [
  {
    icon: BookOpen,
    iconBg: 'bg-[#DBEAFE]',
    title: 'Real Books in Print',
    desc: 'We believe your words belong on paper. Every solo book and anthology ends with a real, ISBN-registered physical edition you are proud to hold.',
  },
  {
    icon: Users,
    iconBg: 'bg-[#D1FAE5]',
    title: '2 Lakh+ Writer Community',
    desc: 'A warm, growing literary family across India cheering each other on through contests, open mics, magazines, and co-author collectives.',
  },
  {
    icon: Globe,
    iconBg: 'bg-[#FEF08A]',
    title: 'Nationwide & Global Reach',
    desc: 'From Amazon and Flipkart to 15+ global digital channels — we help independent writers reach real readers far beyond their inner circle.',
  },
  {
    icon: Feather,
    iconBg: 'bg-[#FCE7F3]',
    title: 'Pure Merit & 100% Copyright',
    desc: 'No gatekeepers and no follower-count bias. You always retain 100% ownership of your writing while competing and publishing on pure craft.',
  },
];

export default function AboutUsPage() {
  return (
    <div className="notebook-paper min-h-screen overflow-x-clip font-jakarta text-[#18181B] selection:bg-[#F5C531] selection:text-[#18181B]">
      <Navbar />

      <main>
        {/* 1. TOP RATING RIBBON (Matches Home & Contests) */}
        <div className="mt-14 border-b border-[#18181B]/12 bg-[#D1FAE5] py-2 md:mt-16">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-2 px-4 text-center">
            <span className="flex items-center gap-0.5" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-3 w-3 fill-[#F5C531] text-[#18181B]"
                />
              ))}
            </span>
            <span className="font-jakarta text-xs font-bold text-[#18181B] sm:text-[13px]">
              <strong className="font-extrabold">4.8/5</strong> Star Rating
              Across Google &amp; All Social Media
            </span>
          </div>
        </div>

        {/* 2. CENTERED EDITORIAL MASTHEAD HERO (Distinct Layout for About Us) */}
        <section className="py-8 md:py-18">
          <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
            <p className="mb-1.5 font-script text-xl text-[#52525B] sm:mb-2 sm:text-3xl">
              estd. 2019 · new delhi, india
            </p>

            <div className="mb-4 flex justify-center sm:mb-5">
              <SelectionBox className="bg-[#FAF8F3]/85">
                <span className="block px-3.5 py-1 font-pixel text-2xl font-normal uppercase leading-none tracking-[0.04em] text-[#18181B] sm:px-4 sm:text-5xl">
                  ABOUT INKFETISH
                </span>
              </SelectionBox>
            </div>

            <h1 className="mx-auto mb-3.5 max-w-3xl font-jakarta text-[1.65rem] font-extrabold leading-[1.2] tracking-tight text-[#18181B] sm:mb-5 sm:text-4xl md:text-5xl">
              A home built by writers, for writers who{' '}
              <span className="inline-block bg-[#F5C531] px-2 py-0.5 leading-[1.15]">
                refuse to stay in drafts.
              </span>
            </h1>

            <p className="mx-auto mb-5 max-w-2xl font-jakarta text-[13px] leading-relaxed text-[#52525B] sm:mb-6 sm:text-base">
              Inkfetish Publications is an independent Indian publishing house,
              contest platform, and literary community of 2 Lakh+ readers —
              built to help honest voices get published, rewarded, and read.
            </p>

            {/* Trusted by 3,900+ Writers Avatar Pill */}
            <div className="mx-auto mb-8 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 rounded-2xl border border-[#18181B]/12 bg-white/90 px-4 py-2.5 shadow-xs">
              <div className="flex items-center -space-x-1.5">
                {TRUST_WRITER_AVATARS.map((url, idx) => (
                  <img
                    key={url}
                    src={url}
                    alt={`Inkfetish writer ${idx + 1}`}
                    decoding="async"
                    className="h-6 w-6 rounded-full border-2 border-white object-cover shadow-xs"
                  />
                ))}
              </div>
              <span className="font-jakarta text-xs font-semibold text-[#18181B]">
                Trusted by <strong className="font-extrabold">3,900+</strong>{' '}
                writers across India
              </span>
            </div>

            <div className="flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <Link
                href="/services"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#18181B] bg-[#18181B] px-6 py-3.5 font-monoLabel text-[13px] font-bold uppercase tracking-wider text-white shadow-[0_6px_18px_rgba(24,24,27,0.18)] transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#3B82F6] hover:bg-[#3B82F6] sm:w-auto"
              >
                <span>PUBLISH YOUR BOOK</span>
                <MoveRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contests"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#18181B]/25 bg-[#D1FAE5] px-6 py-3.5 font-monoLabel text-[13px] font-bold uppercase tracking-wider text-[#18181B] shadow-xs transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#18181B] hover:bg-[#F5C531] sm:w-auto"
              >
                <span>EXPLORE CONTESTS</span>
              </Link>
            </div>

            {/* Wide Editorial Brand & Snapshot Card */}
            <div className="mt-8 grid grid-cols-1 overflow-hidden rounded-2xl border border-[#18181B]/15 bg-white text-left shadow-sm sm:mt-12 lg:grid-cols-12">
              <div className="flex items-center justify-center border-b border-[#18181B]/10 bg-[#FAF8F3] p-4 sm:p-8 lg:col-span-6 lg:border-r lg:border-b-0">
                <img
                  src="https://res.cloudinary.com/dde8ekuuu/image/upload/v1796069634/inkfetish_text_logo_branding_1_1_1_fenzs4.png"
                  alt="Inkfetish Publications brand identity"
                  fetchPriority="high"
                  className="mx-auto block h-auto w-full max-w-[240px] object-contain sm:max-w-md"
                />
              </div>

              <div className="grid grid-cols-2 divide-x divide-y divide-[#18181B]/10 lg:col-span-6">
                {[
                  { stat: '2019', label: 'Year Founded', sub: 'New Delhi, India' },
                  { stat: '2 Lakh+', label: 'Literary Community', sub: 'Readers & writers' },
                  { stat: '4,500+', label: 'Active Writers', sub: 'Across 22+ states' },
                  { stat: '₹5.25L+', label: 'Prizes Distributed', sub: '98%+ physical delivery' },
                ].map((item) => (
                  <div key={item.label} className="flex flex-col justify-center p-4 sm:p-7">
                    <p className="font-jakarta text-xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl">
                      {item.stat}
                    </p>
                    <p className="mt-0.5 font-jakarta text-xs font-bold text-[#18181B] sm:mt-1 sm:text-sm">
                      {item.label}
                    </p>
                    <p className="mt-0.5 font-monoLabel text-[9px] uppercase tracking-wider text-[#52525B] sm:text-[10px]">
                      {item.sub}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. ASYMMETRIC STORY LETTER + VERTICAL JOURNEY TIMELINE */}
        <section className="border-y border-[#18181B]/12 bg-white/85 py-10 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
              {/* Left Sticky Editorial Story Letter */}
              <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
                <div className="mb-3">
                  <WashiSticker tone="mint">OUR ORIGIN STORY</WashiSticker>
                </div>
                <p className="mb-1 font-script text-2xl text-[#52525B]">
                  why we started
                </p>
                <h2 className="mb-5 font-jakarta text-3xl font-extrabold tracking-tight text-[#18181B] sm:text-4xl">
                  Tearing down the walls around Indian publishing.
                </h2>

                <div className="space-y-4 font-jakarta text-sm leading-relaxed text-[#52525B] sm:text-base">
                  <p>
                    When we started Inkfetish in 2019, we noticed something
                    frustrating: thousands of deeply moving poems and stories
                    written across India were sitting forgotten in phone notes
                    and diaries because traditional publishing felt closed,
                    expensive, and intimidating.
                  </p>
                  <p>
                    So we built an alternative — a writer-first publishing
                    house and literary arena where talent comes first. No
                    industry connections required. No follower minimums. Just
                    honest writing, transparent blind judging, and real books
                    you can hold in your hands.
                  </p>
                  <p>
                    From our first poetry festival to 15+ national writing
                    events, co-author ISBN anthologies, solo book launches, and
                    magazines — we are still driven by the exact same promise we
                    made on day one.
                  </p>
                </div>

                <div className="mt-6 border-t border-[#18181B]/12 pt-4">
                  <p className="font-script text-2xl text-[#18181B]">
                    — Team Inkfetish, New Delhi
                  </p>
                  <p className="font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#52525B]">
                    PUBLISHING THE LEGENDS OF TOMORROW, TODAY
                  </p>
                </div>
              </div>

              {/* Right Vertical Milestone Timeline */}
              <div className="lg:col-span-7">
                <ol className="space-y-4">
                  {JOURNEY_MILESTONES.map((m) => (
                    <li
                      key={m.year}
                      className="flex flex-col gap-3 rounded-2xl border border-[#18181B]/12 bg-[#FAF8F3] p-5 shadow-xs sm:flex-row sm:items-start sm:gap-5 sm:p-6"
                    >
                      <div className="flex shrink-0 items-center gap-2 sm:w-28 sm:flex-col sm:items-start">
                        <span className="font-pixel text-4xl leading-none text-[#18181B]">
                          {m.year}
                        </span>
                        <span
                          className={`rounded-md px-2 py-0.5 font-monoLabel text-[9px] font-bold uppercase tracking-wider text-[#18181B] ${m.accent}`}
                        >
                          {m.badge}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1 border-t border-[#18181B]/10 pt-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-5">
                        <h3 className="font-jakarta text-lg font-extrabold tracking-tight text-[#18181B]">
                          {m.title}
                        </h3>
                        <p className="mt-1 font-jakarta text-sm leading-relaxed text-[#52525B]">
                          {m.desc}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* 4. OUR MOTTO + 4 CORE PILLARS (Warm Butter-Yellow Stationery Band) */}
        <section className="border-b border-[#18181B]/12 bg-[#F7E8B5]/70 py-14 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <div className="mb-3 flex justify-center">
                <WashiSticker tone="mint">OUR MOTTO</WashiSticker>
              </div>
              <blockquote className="font-jakarta text-2xl font-extrabold leading-snug tracking-tight text-[#18181B] sm:text-3xl md:text-4xl">
                &ldquo;We do everything that helps writers in this world grow,
                showcase their craft, and reach the masses — until the end of
                time.&rdquo;
              </blockquote>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {CORE_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="flex items-start gap-4 rounded-2xl border border-[#18181B]/12 bg-white p-6 shadow-xs sm:p-7"
                  >
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#18181B]/12 text-[#18181B] ${pillar.iconBg}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-jakarta text-lg font-extrabold tracking-tight text-[#18181B]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 font-jakarta text-sm leading-relaxed text-[#52525B]">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. OFFICIAL ACCOUNTABILITY & MSME / GST REGISTRATION (Dark Ink Band) */}
        <section className="border-b border-[#18181B] bg-[#18181B] py-14 text-white md:py-18">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-white/15 bg-white/5 p-6 sm:p-10">
              <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#F5C531] px-3 py-1 font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#18181B]">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>OFFICIALLY REGISTERED &amp; ACCOUNTABLE</span>
                  </div>
                  <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    Built on Transparency, Legal Compliance &amp; Writer Trust.
                  </h2>
                  <p className="mt-3 font-jakarta text-sm leading-relaxed text-white/80 sm:text-base">
                    We are officially registered under{' '}
                    <strong className="text-white">MSME / Udyam</strong> and{' '}
                    <strong className="text-white">GST</strong>, ensuring
                    greater accountability and transparency across every solo
                    publishing contract, contest prize payout, and physical
                    award shipment.
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap gap-2.5 lg:flex-col">
                  <span className="rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-center font-monoLabel text-xs font-bold uppercase tracking-wider text-[#F5C531]">
                    MSME · UDYAM REGISTERED
                  </span>
                  <span className="rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-center font-monoLabel text-xs font-bold uppercase tracking-wider text-[#D1FAE5]">
                    GST COMPLIANT
                  </span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/15 pt-6">
                {[
                  { label: 'Copyright & IP Policy', href: '/copyright-policy' },
                  { label: 'Refund Policy', href: '/refund-policy' },
                  { label: 'Grievance Redressal', href: '/grievance-policy' },
                  { label: 'Writer Support Center', href: '/support' },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 font-monoLabel text-[11px] font-bold uppercase tracking-wider text-white/85 transition-colors hover:border-[#F5C531] hover:bg-[#F5C531] hover:text-[#18181B]"
                  >
                    <span>{link.label}</span>
                    <MoveRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. FOLLOW & CONNECT BAND (Sage-Mint — Matches Home's 2 Instagram Cards + Direct Desk) */}
        <section className="bg-[#D1FAE5]/70 py-14 md:py-18">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 text-center">
              <p className="mb-1 font-script text-2xl text-[#18181B]/75">
                join our world of words
              </p>
              <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl">
                Connect With Inkfetish
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <a
                href="https://www.instagram.com/ink.fetish/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-[#18181B]/15 bg-white p-5 shadow-xs transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#18181B]/40"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#18181B]/12 bg-[#FCE7F3] text-[#18181B]">
                    <Instagram className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-jakarta text-base font-extrabold text-[#18181B]">
                      @ink.fetish
                    </p>
                    <p className="font-jakarta text-xs text-[#52525B]">
                      2 Lakh+ writers &amp; daily poetry community
                    </p>
                  </div>
                </div>
                <MoveRight className="h-4 w-4 shrink-0 text-[#18181B] transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="https://www.instagram.com/inkfetishpublications/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-[#18181B]/15 bg-white p-5 shadow-xs transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#18181B]/40"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#18181B]/12 bg-[#FEF08A] text-[#18181B]">
                    <Award className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-jakarta text-base font-extrabold text-[#18181B]">
                      @inkfetishpublications
                    </p>
                    <p className="font-jakarta text-xs text-[#52525B]">
                      Book launches, contests &amp; official updates
                    </p>
                  </div>
                </div>
                <MoveRight className="h-4 w-4 shrink-0 text-[#18181B] transition-transform group-hover:translate-x-1" />
              </a>
            </div>

            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="https://wa.me/919216681908?text=Hi%20Inkfetish%2C%20I%20would%20love%20to%20connect%20with%20your%20team."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#18181B] bg-[#18181B] px-6 py-3.5 font-monoLabel text-[13px] font-bold uppercase tracking-wider text-white shadow-sm transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#3B82F6] hover:bg-[#3B82F6] sm:w-auto"
              >
                <MessageCircle className="h-4 w-4 text-[#F5C531]" aria-hidden="true" />
                <span>WHATSAPP +91 92166 81908</span>
              </a>
              <a
                href="mailto:help@inkfetish.in"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#18181B]/20 bg-white px-6 py-3.5 font-monoLabel text-[13px] font-bold uppercase tracking-wider text-[#18181B] shadow-xs transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#18181B] hover:bg-[#F5C531] sm:w-auto"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>HELP@INKFETISH.IN</span>
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
