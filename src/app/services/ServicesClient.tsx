'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import {
  SelectionBox,
  WashiSticker,
} from '@/components/home/NotebookPrimitives';
import {
  BookOpen,
  PenTool,
  Palette,
  Globe,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  MoveRight,
  ChevronDown,
  Star,
  Award,
  FileCheck2,
  PhoneCall,
  Rocket,
  Users,
  Send,
} from 'lucide-react';

const TRUST_WRITER_AVATARS = [
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775926450/WhatsApp_Image_2026-04-11_at_7.20.21_PM_1_-compressed_hgkckw.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775926445/WhatsApp_Image_2026-04-11_at_7.20.21_PM-compressed_fxtkcv.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897600/WhatsApp_Image_2026-04-09_at_2.59.25_PM-compressed_in2led.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897599/WhatsApp_Image_2026-04-09_at_2.53.04_PM-compressed_wsnhmu.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897599/WhatsApp_Image_2026-04-07_at_8.39.44_PM-compressed_ztxsge.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897598/WhatsApp_Image_2026-04-07_at_8.39.44_PM_2_-compressed_hfr0wv.webp',
];

const DELIVERABLES = [
  {
    icon: PenTool,
    iconBg: 'bg-[#D1FAE5]',
    title: 'Human Editing & Proofreading',
    desc: 'Line-by-line editorial refinement by real editors who protect your authentic voice and rhythm.',
  },
  {
    icon: Palette,
    iconBg: 'bg-[#FEF08A]',
    title: 'Original Custom Cover Art',
    desc: 'Zero recycled templates or generic AI covers — bespoke typography and cover art tailored to your genre.',
  },
  {
    icon: BookOpen,
    iconBg: 'bg-[#DBEAFE]',
    title: 'Clean Interior Typesetting',
    desc: 'Bookstore-grade margins, chapter headers, and print-ready layout for matte paperback & hardcover editions.',
  },
  {
    icon: Globe,
    iconBg: 'bg-[#FCE7F3]',
    title: 'ISBN & Nationwide Distribution',
    desc: 'Official Indian ISBN registration, barcode, and listings across Amazon, Flipkart, Inkfetish Store & eBook stores.',
  },
  {
    icon: Award,
    iconBg: 'bg-[#F7E8B5]',
    title: 'Book Launch & Author Kit',
    desc: 'Author copies, launch creatives, collector certificates, and spotlight across our 2 Lakh+ reader community.',
  },
  {
    icon: FileCheck2,
    iconBg: 'bg-[#D1FAE5]',
    title: '100% Copyright & Royalties',
    desc: 'You keep full legal ownership of your manuscript with clear, transparent royalty reporting on every copy sold.',
  },
];

const PUBLISHING_PROGRAMS = [
  {
    num: '01',
    badge: 'FLAGSHIP ACCELERATOR',
    badgeBg: 'bg-[#F5C531] text-[#18181B]',
    cardAccent: 'bg-[#D1FAE5]/35',
    icon: Rocket,
    iconBg: 'bg-[#F5C531]',
    title: 'Author Launchpad Program',
    tagline: 'From manuscript to a recognised, launched author brand.',
    desc: 'Our structured publishing and launch accelerator built for debut and indie authors who want more than just an Amazon upload — complete editorial production, author positioning, launch creatives, and guided reader growth.',
    highlights: [
      'Complete solo book editing, custom cover & ISBN setup',
      '1-on-1 author branding, launch kit & positioning roadmap',
      'Featured spotlight across our 2 Lakh+ Indian reader network',
    ],
    callUrl:
      'https://wa.me/919216681908?text=Hi%20Inkfetish%2C%20I%20want%20to%20schedule%20a%20call%20and%20enrol%20in%20the%20Author%20Launchpad%20Program.',
    detailHref: '/launchpad',
    detailLabel: 'VIEW LAUNCHPAD',
  },
  {
    num: '02',
    badge: 'NATIONWIDE INITIATIVE',
    badgeBg: 'bg-[#FF5C8A] text-white',
    cardAccent: 'bg-[#F7E8B5]/45',
    icon: Users,
    iconBg: 'bg-[#FCE7F3]',
    title: 'Indian Author Movement',
    tagline: 'Helping emerging Indian voices get published & read nationwide.',
    desc: 'A community-backed publishing initiative created to put new Indian poets, storytellers, and thinkers on bookshelves across the country — with accessible publishing tracks, curated editions, and collective literary reach.',
    highlights: [
      'Solo book & curated co-author anthology tracks available',
      'Official ISBN print & digital distribution across India',
      'Community showcase, printed edition & verified author certificate',
    ],
    callUrl:
      'https://wa.me/919216681908?text=Hi%20Inkfetish%2C%20I%20want%20to%20schedule%20a%20call%20and%20enquire%20about%20the%20Indian%20Author%20Movement.',
    detailHref: null,
    detailLabel: null,
  },
  {
    num: '03',
    badge: 'CUSTOM ASSISTED',
    badgeBg: 'bg-[#18181B] text-[#F5C531]',
    cardAccent: 'bg-white',
    icon: BookOpen,
    iconBg: 'bg-[#D1FAE5]',
    title: 'Solo Book Publishing',
    tagline: 'Bespoke end-to-end publishing tailored to your exact book.',
    desc: 'For poetry collections, novels, short stories, and non-fiction — handled by real New Delhi editors and custom cover designers while you retain 100% legal copyright and transparent royalties.',
    highlights: [
      'Human line-by-line proofreading & bookstore-grade typesetting',
      'Original custom cover art with zero recycled templates',
      'Amazon, Flipkart, Inkfetish Store & global eBook availability',
    ],
    callUrl:
      'https://wa.me/919216681908?text=Hi%20Inkfetish%2C%20I%20want%20to%20schedule%20a%20call%20for%20Solo%20Book%20Publishing.',
    detailHref: null,
    detailLabel: null,
  },
];

const COMPARISON_ROWS = [
  {
    feature: 'Cover Design',
    others: 'Recycled ₹200 templates, stock layouts & generic AI covers',
    inkfetish: '100% original custom cover art crafted specifically for your story',
  },
  {
    feature: 'Editing & Proofreading',
    others: 'Automated formatting tools with zero real human reading',
    inkfetish: 'Real New Delhi editors who read & refine every single page',
  },
  {
    feature: 'Author Programs & Launch',
    others: 'Print & upload only — no structured launch or author-growth track',
    inkfetish: 'Enrolable Author Launchpad Program & Indian Author Movement',
  },
  {
    feature: 'Packages & Pricing',
    others: 'Rigid ₹15,000–₹50,000+ one-size packages with hidden upsells',
    inkfetish: 'Custom transparent plan built around your exact book & budget',
  },
  {
    feature: 'Reader Reach & Visibility',
    others: 'Printed and forgotten the day after upload',
    inkfetish: 'Launch assets & spotlight across our 2 Lakh+ Indian reader community',
  },
  {
    feature: 'Copyright & Royalties',
    others: 'Confusing clauses, lock-ins, and unclear royalty reporting',
    inkfetish: '100% author copyright with clear, transparent royalty payouts',
  },
  {
    feature: 'Support & Accountability',
    others: 'Slow ticket queues or unverified freelance operators',
    inkfetish: 'MSME / Udyam & GST registered publisher with direct WhatsApp desk',
  },
];

const ROADMAP_STEPS = [
  {
    num: '01',
    title: 'Discovery Call',
    desc: 'A focused 30-minute call (starts at ₹500) to review your manuscript, goals, and custom publishing roadmap.',
  },
  {
    num: '02',
    title: 'Edit & Design',
    desc: 'Human proofreading, interior typesetting, and original cover design with your approval at every milestone.',
  },
  {
    num: '03',
    title: 'ISBN & Print',
    desc: 'Official ISBN assignment, print proof verification, and crisp matte paperback or hardcover production.',
  },
  {
    num: '04',
    title: 'Launch & Royalties',
    desc: 'Live on Amazon, Flipkart & Inkfetish Store — your author copies ship home and royalties start flowing.',
  },
];

const PUBLISHING_FAQS = [
  {
    num: '01',
    title: 'What genres and languages can I publish with Inkfetish?',
    body: 'We publish poetry collections, fiction novels, short story anthologies, memoirs, and non-fiction in English, Hindi, and Hinglish.',
  },
  {
    num: '02',
    title: 'Do I keep 100% copyright to my book?',
    body: 'Yes — always. You retain full intellectual property and copyright ownership of your manuscript. Inkfetish acts strictly as your publishing and distribution partner under a clear written agreement.',
  },
  {
    num: '03',
    title: 'How long does it take to publish a solo book?',
    body: 'Most solo books go from manuscript submission to live print & digital availability in 3 to 5 weeks, depending on editing depth and cover revisions.',
  },
  {
    num: '04',
    title: 'Why does the consultation call start at ₹500?',
    body: 'The ₹500 slot booking ensures you get dedicated 1-on-1 time with our senior editorial desk to map out your exact manuscript needs, timeline, and transparent cost — with zero pushy sales pitch.',
  },
  {
    num: '05',
    title: 'Can I order physical author copies for family and events?',
    body: 'Yes! Your publishing plan includes author copies, and you can reorder additional copies anytime at author-subsidised printing rates with tracked nationwide shipping.',
  },
];

const WHATSAPP_PUBLISHING_URL =
  'https://wa.me/919216681908?text=Hi%20Inkfetish%2C%20I%20would%20like%20to%20book%20a%20publishing%20consultation%20for%20my%20book.';

export default function ServicesClient() {
  const [openFaq, setOpenFaq] = useState<string | null>('01');

  return (
    <div className="notebook-paper min-h-screen overflow-x-clip font-jakarta text-[#18181B] selection:bg-[#F5C531] selection:text-[#18181B]">
      <Navbar />

      <main>
        {/* 1. TOP RATING RIBBON (Matches Site-Wide Strip) */}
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

        {/* 2. ASYMMETRIC STUDIO HERO (Left Pitch + Right Book Spec Sheet Card) */}
        <section className="py-8 md:py-18">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-12">
              {/* Left Pitch Column */}
              <div className="text-center lg:col-span-7 lg:text-left">
                <p className="mb-1.5 font-script text-xl text-[#52525B] sm:mb-2 sm:text-3xl">
                  solo book publishing &amp; book launches
                </p>

                <div className="mb-4 flex justify-center sm:mb-5 lg:justify-start">
                  <SelectionBox className="bg-[#FAF8F3]/85">
                    <span className="block px-3 py-1 font-pixel text-2xl font-normal uppercase leading-none tracking-[0.04em] text-[#18181B] sm:px-3.5 sm:text-5xl">
                      BOOK PUBLISHING
                    </span>
                  </SelectionBox>
                </div>

                <h1 className="mb-3.5 font-jakarta text-[1.65rem] font-extrabold leading-[1.2] tracking-tight text-[#18181B] sm:mb-5 sm:text-4xl md:text-[2.75rem]">
                  Your book deserves real editorial craft —{' '}
                  <span className="inline-block bg-[#F5C531] px-2 py-0.5 leading-[1.15]">
                    not a cheap template.
                  </span>
                </h1>

                <p className="mx-auto mb-5 max-w-xl font-jakarta text-[13px] leading-relaxed text-[#52525B] sm:mb-6 sm:text-base lg:mx-0">
                  Real human editors, bespoke cover design, official ISBN
                  registration, and nationwide Amazon &amp; Flipkart
                  distribution — built around your book while you keep 100%
                  copyright.
                </p>

                {/* Trusted by 3,900+ Writers Avatar Pill */}
                <div className="mx-auto mb-7 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 rounded-2xl border border-[#18181B]/12 bg-white/90 px-4 py-2.5 shadow-xs lg:mx-0 lg:justify-start">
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

                <div className="flex flex-col items-center justify-center gap-3.5 sm:flex-row lg:justify-start">
                  <a
                    href={WHATSAPP_PUBLISHING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#18181B] bg-[#18181B] px-6 py-3.5 font-monoLabel text-[13px] font-bold uppercase tracking-wider text-white shadow-[0_6px_18px_rgba(24,24,27,0.18)] transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#3B82F6] hover:bg-[#3B82F6] sm:w-auto"
                  >
                    <PhoneCall className="h-4 w-4 text-[#F5C531]" aria-hidden="true" />
                    <span>SCHEDULE A CALL</span>
                    <MoveRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#18181B]/25 bg-[#D1FAE5] px-6 py-3.5 font-monoLabel text-[13px] font-bold uppercase tracking-wider text-[#18181B] shadow-xs transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#18181B] hover:bg-[#F5C531] sm:w-auto"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>DO ENQUIRY</span>
                  </Link>
                </div>
              </div>

              {/* Right Column: Tactile Book Spec Sheet Card (Distinct Publishing Visual) */}
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-[#18181B]/15 bg-white shadow-sm">
                  <div className="border-b border-[#18181B]/10 bg-[#FAF8F3] p-5">
                    <img
                      src="/images/hero-book-graphic.webp"
                      alt="Hand-crafted Inkfetish print and digital book illustration"
                      width={1200}
                      height={670}
                      fetchPriority="high"
                      className="mx-auto block h-auto w-full max-w-xs object-contain"
                    />
                  </div>
                  <div className="divide-y divide-[#18181B]/10 px-5 py-2">
                    {[
                      { k: 'PROGRAMS', v: 'Launchpad · Indian Author Movement' },
                      { k: 'COPYRIGHT', v: '100% Author Owned' },
                      { k: 'DISTRIBUTION', v: 'Amazon · Flipkart · Global' },
                      { k: 'CONSULTATION', v: 'Schedule a Call · Starts at ₹500' },
                    ].map((row) => (
                      <div
                        key={row.k}
                        className="flex items-center justify-between gap-3 py-3 text-xs"
                      >
                        <span className="font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#52525B]">
                          {row.k}
                        </span>
                        <span className="text-right font-jakarta font-extrabold text-[#18181B]">
                          {row.v}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2.5 ENROLABLE PUBLISHING PROGRAMS */}
        <section
          id="programs"
          className="scroll-mt-20 border-t border-[#18181B]/12 bg-[#FAF8F3]/90 py-14 md:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex flex-col items-center justify-between gap-4 text-center md:flex-row md:items-end md:text-left">
              <div>
                <div className="mb-3 flex justify-center md:justify-start">
                  <WashiSticker tone="yellow">OPEN FOR ENROLMENT</WashiSticker>
                </div>
                <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl md:text-4xl">
                  Publishing Programs You Can{' '}
                  <span className="inline-block bg-[#D1FAE5] px-2 py-0.5">
                    Enrol In
                  </span>
                </h2>
                <p className="mt-2 max-w-2xl font-jakarta text-sm text-[#52525B] sm:text-base">
                  Choose the publishing track that matches your journey — from
                  our flagship Author Launchpad Program to the Indian Author
                  Movement and custom Solo Book Publishing.
                </p>
              </div>
              <div className="hidden shrink-0 flex-wrap items-center justify-center gap-2.5 md:flex">
                <a
                  href={WHATSAPP_PUBLISHING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#18181B] bg-[#18181B] px-5 py-3 font-monoLabel text-xs font-bold uppercase tracking-wider text-white transition-all hover:border-[#3B82F6] hover:bg-[#3B82F6]"
                >
                  <PhoneCall className="h-3.5 w-3.5 text-[#F5C531]" aria-hidden="true" />
                  <span>SCHEDULE A CALL</span>
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#18181B]/20 bg-white px-5 py-3 font-monoLabel text-xs font-bold uppercase tracking-wider text-[#18181B] transition-all hover:border-[#18181B] hover:bg-[#F5C531]"
                >
                  <span>DO ENQUIRY</span>
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {PUBLISHING_PROGRAMS.map((program) => {
                const Icon = program.icon;
                return (
                  <div
                    key={program.title}
                    className={`flex flex-col justify-between rounded-2xl border border-[#18181B]/15 p-6 shadow-sm transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#18181B]/35 sm:p-7 ${program.cardAccent}`}
                  >
                    <div>
                      <div className="mb-4 flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center rounded-full px-3 py-1 font-monoLabel text-[10px] font-bold uppercase tracking-wider ${program.badgeBg}`}
                        >
                          {program.badge}
                        </span>
                        <span className="font-monoLabel text-xs font-bold text-[#52525B]">
                          {program.num}
                        </span>
                      </div>

                      <span
                        className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#18181B]/15 text-[#18181B] ${program.iconBg}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>

                      <h3 className="font-jakarta text-xl font-extrabold tracking-tight text-[#18181B]">
                        {program.title}
                      </h3>
                      <p className="mt-1 font-jakarta text-xs font-bold text-[#18181B]/80">
                        {program.tagline}
                      </p>
                      <p className="mt-3 font-jakarta text-sm leading-relaxed text-[#52525B]">
                        {program.desc}
                      </p>

                      <ul className="mt-5 space-y-2.5 border-t border-[#18181B]/10 pt-4">
                        {program.highlights.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 font-jakarta text-xs font-semibold text-[#18181B]"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex flex-col gap-2.5 pt-2">
                      <a
                        href={program.callUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#18181B] bg-[#18181B] px-5 py-3 font-monoLabel text-xs font-bold uppercase tracking-wider text-white transition-all hover:border-[#3B82F6] hover:bg-[#3B82F6]"
                      >
                        <PhoneCall className="h-3.5 w-3.5 text-[#F5C531]" aria-hidden="true" />
                        <span>SCHEDULE A CALL</span>
                        <MoveRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      <div className="flex gap-2">
                        <Link
                          href="/contact"
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#18181B]/20 bg-white px-4 py-2.5 font-monoLabel text-[11px] font-bold uppercase tracking-wider text-[#18181B] transition-all hover:border-[#18181B] hover:bg-[#F5C531]"
                        >
                          <span>DO ENQUIRY</span>
                        </Link>
                        {program.detailHref && program.detailLabel && (
                          <Link
                            href={program.detailHref}
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#18181B]/20 bg-[#D1FAE5] px-4 py-2.5 font-monoLabel text-[11px] font-bold uppercase tracking-wider text-[#18181B] transition-all hover:border-[#18181B] hover:bg-[#F5C531]"
                          >
                            <span>{program.detailLabel}</span>
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. 6-CARD PUBLISHING DELIVERABLES BENTO GRID */}
        <section
          id="deliverables"
          className="scroll-mt-20 border-y border-[#18181B]/12 bg-white/85 py-14 md:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 text-center">
              <p className="mb-1 font-script text-2xl text-[#52525B]">
                everything your manuscript needs
              </p>
              <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl md:text-4xl">
                What&apos;s Included in Publishing
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
              {DELIVERABLES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#18181B]/12 bg-[#FAF8F3] p-4 shadow-xs transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#18181B]/30 sm:p-6"
                  >
                    <span
                      className={`mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#18181B]/12 text-[#18181B] sm:mb-4 sm:h-11 sm:w-11 ${item.iconBg}`}
                    >
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mb-1 font-jakarta text-sm font-extrabold leading-snug tracking-tight text-[#18181B] sm:mb-1.5 sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="font-jakarta text-xs leading-relaxed text-[#52525B] sm:text-sm">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. MARKET COMPARISON TABLE (What Others in the Market Offer vs. What Inkfetish Offers) */}
        <section
          id="compare"
          className="scroll-mt-20 border-b border-[#18181B]/12 bg-[#F7E8B5]/70 py-14 md:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 text-center">
              <div className="mb-3 flex justify-center">
                <WashiSticker tone="mint">HONEST MARKET COMPARISON</WashiSticker>
              </div>
              <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl md:text-4xl">
                What Others in the Market Offer vs.{' '}
                <span className="inline-block bg-[#F5C531] px-2 py-0.5">
                  What We Offer
                </span>
              </h2>
              <p className="mx-auto mt-2.5 max-w-2xl font-jakarta text-sm text-[#52525B] sm:text-base">
                Compare how typical self-publishing companies operate against
                Inkfetish Publications before investing in your book.
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#18181B]/15 bg-white shadow-sm">
              {/* Desktop 3-Column Header */}
              <div className="hidden grid-cols-12 border-b border-[#18181B]/12 bg-[#FAF8F3] md:grid">
                <div className="col-span-3 px-6 py-4 font-monoLabel text-xs font-bold uppercase tracking-wider text-[#18181B]">
                  What Matters
                </div>
                <div className="col-span-4 border-l border-[#18181B]/10 px-6 py-4 font-monoLabel text-xs font-bold uppercase tracking-wider text-[#52525B]">
                  Others in the Market
                </div>
                <div className="col-span-5 bg-[#18181B] px-6 py-4 font-monoLabel text-xs font-bold uppercase tracking-wider text-[#F5C531]">
                  Inkfetish Publications
                </div>
              </div>

              <div className="divide-y divide-[#18181B]/10">
                {COMPARISON_ROWS.map((row) => (
                  <div
                    key={row.feature}
                    className="grid grid-cols-1 md:grid-cols-12"
                  >
                    <div className="bg-[#FAF8F3]/75 px-5 py-3.5 font-jakarta text-sm font-extrabold text-[#18181B] md:col-span-3 md:bg-transparent md:px-6 md:py-4">
                      {row.feature}
                    </div>
                    <div className="flex items-start gap-2.5 px-5 py-3.5 text-sm text-[#52525B] md:col-span-4 md:border-l md:border-[#18181B]/10 md:px-6 md:py-4">
                      <XCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#EF4444]/80"
                        aria-hidden="true"
                      />
                      <div>
                        <span className="mb-0.5 block font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#EF4444]/80 md:hidden">
                          Others in the Market
                        </span>
                        <span>{row.others}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5 border-t border-[#18181B]/8 bg-[#D1FAE5]/30 px-5 py-3.5 text-sm font-semibold text-[#18181B] md:col-span-5 md:border-t-0 md:border-l md:px-6 md:py-4">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]"
                        aria-hidden="true"
                      />
                      <div>
                        <span className="mb-0.5 block font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#10B981] md:hidden">
                          Inkfetish Publications
                        </span>
                        <span>{row.inkfetish}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Inline Schedule Call / Do Enquiry Bar below Comparison */}
            <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#18181B]/15 bg-white px-6 py-5 shadow-xs sm:flex-row">
              <div className="text-center sm:text-left">
                <p className="font-jakarta text-base font-extrabold text-[#18181B]">
                  Want a transparent quote for your manuscript?
                </p>
                <p className="font-jakarta text-xs text-[#52525B] sm:text-sm">
                  Talk directly with our editorial desk — zero pushy sales pitch.
                </p>
              </div>
              <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
                <a
                  href={WHATSAPP_PUBLISHING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#18181B] bg-[#18181B] px-5 py-3 font-monoLabel text-xs font-bold uppercase tracking-wider text-white transition-all hover:border-[#3B82F6] hover:bg-[#3B82F6]"
                >
                  <PhoneCall className="h-3.5 w-3.5 text-[#F5C531]" aria-hidden="true" />
                  <span>SCHEDULE A CALL</span>
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#18181B]/25 bg-[#D1FAE5] px-5 py-3 font-monoLabel text-xs font-bold uppercase tracking-wider text-[#18181B] transition-all hover:border-[#18181B] hover:bg-[#F5C531]"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>DO ENQUIRY</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 5. CUSTOM PUBLISHING PLAN & ₹500 CONSULTATION SPLIT */}
        <section id="pricing" className="scroll-mt-20 py-14 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="mb-1 font-script text-2xl text-[#52525B]">
                  built around your exact manuscript
                </p>
                <h2 className="mb-4 font-jakarta text-3xl font-extrabold tracking-tight text-[#18181B] sm:text-4xl">
                  We don&apos;t force one-size-fits-all packages.
                </h2>
                <p className="mb-6 max-w-xl font-jakarta text-sm leading-relaxed text-[#52525B] sm:text-base">
                  Every book is different — a 60-page poetry chapbook
                  shouldn&apos;t pay for the same plan as a 350-page novel. We
                  build a transparent publishing plan tailored to your book,
                  timeline, and budget.
                </p>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    {
                      title: 'No Surprises',
                      desc: 'Every single cost explained upfront before you agree.',
                    },
                    {
                      title: 'No Pressure',
                      desc: 'Pick only the services your manuscript actually needs.',
                    },
                    {
                      title: 'Flexible Timeline',
                      desc: 'Scheduled cleanly around your launch goal.',
                    },
                    {
                      title: 'MSME & GST Registered',
                      desc: 'Official accountability, receipts & written agreement.',
                    },
                  ].map((promise) => (
                    <div
                      key={promise.title}
                      className="rounded-xl border border-[#18181B]/12 bg-white p-4 shadow-xs"
                    >
                      <p className="flex items-center gap-2 font-jakarta text-sm font-extrabold text-[#18181B]">
                        <CheckCircle2
                          className="h-4 w-4 text-[#10B981]"
                          aria-hidden="true"
                        />
                        <span>{promise.title}</span>
                      </p>
                      <p className="mt-1 font-jakarta text-xs text-[#52525B]">
                        {promise.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Dark Ink Consultation Card */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-[#18181B] bg-[#18181B] p-7 text-white shadow-[0_18px_40px_rgba(24,24,27,0.22)] sm:p-9">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5C531] px-3 py-1 font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#18181B]">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    <span>START HERE</span>
                  </span>

                  <h3 className="mt-4 font-jakarta text-2xl font-extrabold leading-tight sm:text-3xl">
                    Schedule Your Editorial Call —{' '}
                    <span className="text-[#F5C531]">Starts at ₹500</span>
                  </h3>

                  <p className="mt-3 font-jakarta text-sm leading-relaxed text-white/80">
                    Reserve a 30-minute 1-on-1 publishing session with our New
                    Delhi desk. You&apos;ll walk away with an exact editing,
                    cover, print, and launch roadmap before spending anything
                    else.
                  </p>

                  <div className="mt-7 flex flex-col gap-3">
                    <a
                      href={WHATSAPP_PUBLISHING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F5C531] px-6 py-3.5 font-monoLabel text-[13px] font-bold uppercase tracking-wider text-[#18181B] transition-all motion-safe:hover:-translate-y-0.5 hover:bg-white"
                    >
                      <PhoneCall className="h-4 w-4" aria-hidden="true" />
                      <span>SCHEDULE A CALL</span>
                      <MoveRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <Link
                      href="/contact"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 font-monoLabel text-[13px] font-bold uppercase tracking-wider text-white transition-all hover:border-white hover:bg-white/20"
                    >
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>DO ENQUIRY</span>
                    </Link>
                  </div>

                  <p className="mt-5 flex items-center justify-center gap-1.5 font-monoLabel text-[10px] uppercase tracking-wider text-white/60">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#D1FAE5]" aria-hidden="true" />
                    <span>MSME / Udyam &amp; GST Registered Publisher</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. 4-STEP NUMBERED PUBLISHING ROADMAP (Sage-Mint Card Grid) */}
        <section className="border-y border-[#18181B]/12 bg-[#D1FAE5] py-14 md:py-18">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 text-center">
              <p className="mb-1 font-script text-2xl text-[#18181B]/75">
                from draft to bookshelf in 3–5 weeks
              </p>
              <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl">
                Your 4-Step Publishing Roadmap
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {ROADMAP_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="rounded-2xl border border-[#18181B]/12 bg-white p-4 shadow-xs sm:p-6"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#F5C531] font-monoLabel text-xs font-bold text-[#18181B] sm:h-9 sm:w-9">
                    {step.num}
                  </span>
                  <h3 className="mt-3 font-jakarta text-sm font-extrabold text-[#18181B] sm:mt-4 sm:text-lg">
                    {step.title}
                  </h3>
                  <p className="mt-1 font-jakarta text-xs leading-relaxed text-[#52525B] sm:mt-1.5 sm:text-sm">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. PUBLISHING FAQ ACCORDION */}
        <section className="py-14 md:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <p className="mb-1 font-script text-2xl text-[#52525B]">
                  clear answers before you publish
                </p>
                <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl">
                  Publishing <span className="text-[#FF5C8A]">FAQs</span>
                </h2>
              </div>
              <Link
                href="/support"
                className="hidden rounded-xl border border-[#18181B]/20 bg-white px-4 py-2.5 font-monoLabel text-[11px] font-bold uppercase tracking-wider text-[#18181B] shadow-xs transition-all hover:border-[#18181B] hover:bg-[#F5C531] sm:inline-block"
              >
                SUPPORT DESK →
              </Link>
            </div>

            <div className="divide-y divide-[#18181B] border-y border-[#18181B] bg-[#FAF8F3]/85">
              {PUBLISHING_FAQS.map((item) => {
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

        {/* 8. CLOSING DARK CTA BAND */}
        <section className="border-t border-[#18181B] bg-[#18181B] py-14">
          <div className="mx-auto max-w-xl px-4 sm:px-6">
            <div className="rounded-2xl border border-[#18181B] bg-[#FAF8F3] p-7 text-center shadow-[0_18px_40px_rgba(0,0,0,0.3)] sm:p-9">
              <p className="mb-1 font-script text-2xl text-[#52525B]">
                your identity, protected
              </p>
              <h2 className="mb-2 font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl">
                Ready to Build Your Book Right?
              </h2>
              <p className="mx-auto mb-6 max-w-md font-jakarta text-sm text-[#52525B]">
                Schedule a call with our editorial desk on WhatsApp or send an
                enquiry for Author Launchpad, Indian Author Movement, or Solo
                Book Publishing.
              </p>
              <div className="flex flex-col items-center justify-center gap-3.5 sm:flex-row">
                <a
                  href={WHATSAPP_PUBLISHING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#18181B] bg-[#18181B] px-6 py-3.5 font-monoLabel text-[13px] font-bold uppercase tracking-wider text-white shadow-[0_6px_18px_rgba(24,24,27,0.18)] transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#3B82F6] hover:bg-[#3B82F6] sm:w-auto"
                >
                  <PhoneCall className="h-4 w-4 text-[#F5C531]" aria-hidden="true" />
                  <span>SCHEDULE A CALL</span>
                  <MoveRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#18181B]/25 bg-[#D1FAE5] px-6 py-3.5 font-monoLabel text-[13px] font-bold uppercase tracking-wider text-[#18181B] shadow-xs transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#18181B] hover:bg-[#F5C531] sm:w-auto"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>DO ENQUIRY</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
