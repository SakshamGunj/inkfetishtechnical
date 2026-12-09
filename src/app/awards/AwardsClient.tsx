'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { WashiSticker } from '@/components/home/NotebookPrimitives';
import PreviousWritersGallery from '@/components/home/PreviousWritersGallery';
import {
  Award,
  Trophy,
  ShieldCheck,
  MoveRight,
  ChevronDown,
  Star,
  CheckCircle2,
  Pause,
  Play,
  Sparkles,
  ExternalLink,
} from 'lucide-react';

const SIGNATURE_AWARDS = [
  {
    id: 'shakespeare-vol-1',
    num: '01',
    badge: 'FLAGSHIP POETRY · VOLUME 1',
    tone: 'yellow' as const,
    title: 'Shakespeare Poetry Award — Volume 1',
    quote:
      '“Our inaugural Shakespeare Poetry honour celebrating verse with timeless emotional resonance.”',
    desc: 'Volume 1 of our flagship poetry distinction — crowned alongside the celebrated print anthology Shakespeare & What Remained, with sculpted trophies, verifiable certificates, and permanent Hall of Fame recognition.',
    perks: [
      'Sculpted Shakespeare Award Trophy & Collector Medal',
      'Featured in Shakespeare & What Remained print anthology',
      'Official verifiable Certificate of Honour',
    ],
    image:
      'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796151791/Shakespeare_Poetry_Award_Emblem_2_igwttt.png',
    imageAlt: 'Shakespeare Poetry Award Volume 1 official banner',
    cta: 'EXPLORE SHAKESPEARE AWARD',
    href: '/shakespeare-award-v2',
  },
  {
    id: 'shakespeare-vol-2',
    num: '02',
    badge: 'FLAGSHIP POETRY · VOLUME 2',
    tone: 'gold' as const,
    title: 'Shakespeare Poetry Award — Volume 2',
    quote:
      '“Returning bigger and bolder to crown India’s finest lyrical poets.”',
    desc: 'Volume 2 expands our prestigious poetry distinction with refined jury curation, collector hardcover & paperback anthology features, physical honour kits, and nationwide recognition.',
    perks: [
      'Volume 2 Collector Trophy & Wax-Sealed Letter',
      'Curated ISBN Print Anthology Feature',
      'Lifetime Hall of Fame Badge & Digital Verification',
    ],
    image:
      'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796151789/Shakespeare_Poetry_Award_Emblem_1_1_mreqtm.png',
    imageAlt: 'Shakespeare Poetry Award Volume 2 official banner',
    cta: 'VIEW VOLUME 2 DETAILS',
    href: '/shakespeare-award-v2',
  },
  {
    id: 'peoples-choice-part-1',
    num: '03',
    badge: 'READER VOTED · PART 1',
    tone: 'pink' as const,
    title: "People's Choice Award — Part 1",
    quote:
      '“Not decided by a few judges — this time, the people decide.”',
    desc: 'For the first time, your writing goes straight to a massive audience of up to 2 Lakh readers who vote to choose their favourite writers. Based on public voting, the Top 20 Writers are crowned as People’s Choice Winners.',
    perks: [
      'Public voting open to up to 2 Lakh readers',
      'Top 20 Writers selected directly by the people',
      'Official winner medals, showcase & community spotlight',
    ],
    image:
      'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796151533/People_s_Choice_Writing_Poetry_Awards_1_oaahuh.png',
    imageAlt: "People's Choice Award Part 1 official banner",
    cta: "SEE PEOPLE'S CHOICE WINNERS",
    href: '/people-choice-award/winners',
  },
];

const UNBOXING_ITEMS = [
  {
    num: '01',
    title: 'Sculpted Golden Quill Trophy',
    desc: 'Weighted keepsake trophy crafted for champions and top category winners.',
  },
  {
    num: '02',
    title: 'Heavy Ribboned Collector Medal',
    desc: 'Custom-minted metallic Inkfetish honour medal with tricolour / classic ribbon.',
  },
  {
    num: '03',
    title: 'Wax-Sealed Letter of Appreciation',
    desc: 'Personalised editorial commendation signed by the Inkfetish Publications desk.',
  },
  {
    num: '04',
    title: 'Verifiable Certificate of Honour',
    desc: 'High-GSM print certificate paired with a permanent online verification record.',
  },
];

const HONOUREE_ROW_1 = [
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1776100331/WhatsApp_Image_2026-04-13_at_9.06.50_PM_1_-compressed_bla9w8.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074780/ypbbmtdcnvxzvcwzpnyu_wcbo2r.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1776100330/WhatsApp_Image_2026-04-13_at_9.06.49_PM_1_-compressed_ylopb7.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074778/wpbjmzc94im3gzne0mqg_rni5yw.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1776100330/WhatsApp_Image_2026-04-13_at_9.06.50_PM_2_-compressed_nrkzf4.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074776/h5tem2olvtadqsg879rn_abrooc.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1776100331/WhatsApp_Image_2026-04-13_at_9.06.50_PM-compressed_f54p62.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074762/cwphxbiwsmqxqw0c2ych_j9sxef.jpg',
];

const HONOUREE_ROW_2 = [
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897600/WhatsApp_Image_2026-04-09_at_2.59.25_PM-compressed_in2led.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074779/kjz1kupw8bcguf8zyljh_fsybmu.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897599/WhatsApp_Image_2026-04-09_at_2.53.04_PM-compressed_wsnhmu.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074778/rgvixl7qa3sbhsnwoey2_yf60xj.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1776100330/WhatsApp_Image_2026-04-13_at_8.12.24_PM-compressed_skr10b.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074756/cfp0qmflwa2tyyohgn7k_qexays.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775926450/WhatsApp_Image_2026-04-11_at_7.20.21_PM_1_-compressed_hgkckw.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074754/c0w9hczpz3lvilypim0k_xozmwm.jpg',
];

const AWARD_FAQS = [
  {
    num: '01',
    title: 'How do I qualify for an Inkfetish Literary Award?',
    body: 'Writers qualify by entering our official writing contests (including our free-entry poetry challenges), anthology competitions, or seasonal award nominations — all evaluated on blind literary merit or verified reader votes.',
  },
  {
    num: '02',
    title: 'How can someone verify my Certificate of Honour?',
    body: 'Every certificate includes a unique verifiable credential ID accessible through our online verification portals so universities, employers, and readers can confirm your award anytime.',
  },
  {
    num: '03',
    title: 'Do physical trophies and medals ship to every Indian city?',
    body: 'Yes! We maintain a 98%+ successful delivery rate across India via insured, tracked courier — and our support desk (+91 92166 81908) assists immediately if any parcel needs redelivery.',
  },
];

export default function AwardsClient() {
  const [selectedAwardId, setSelectedAwardId] = useState<string>(
    SIGNATURE_AWARDS[0].id
  );
  const [reelPaused, setReelPaused] = useState(false);
  const [openFaq, setOpenFaq] = useState<string | null>('01');

  const activeAward =
    SIGNATURE_AWARDS.find((a) => a.id === selectedAwardId) ||
    SIGNATURE_AWARDS[0];

  return (
    <div className="notebook-paper min-h-screen overflow-x-clip font-jakarta text-[#18181B] selection:bg-[#F5C531] selection:text-[#18181B]">
      <Navbar />

      <main>
        {/* 1. TOP RATING RIBBON (Site-Wide Unity) */}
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

        {/* 2. DARK INK PRESTIGE CEREMONY HERO CARD (Distinct From All Other Pages) */}
        <section className="py-5 md:py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-2xl border border-[#18181B] bg-[#18181B] p-5 text-white shadow-[0_20px_50px_rgba(24,24,27,0.2)] sm:rounded-3xl sm:p-10 md:p-12">
              <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
                {/* Left Ceremony Masthead */}
                <div className="text-center lg:col-span-7 lg:text-left">
                  <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#F5C531] px-3 py-1 font-monoLabel text-[9px] font-bold uppercase tracking-[0.14em] text-[#18181B] sm:mb-4 sm:text-[10px]">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    <span>HALL OF FAME · OFFICIAL HONOURS</span>
                  </span>

                  <p className="mb-1 font-script text-xl text-[#F5C531] sm:text-3xl">
                    celebrating india&apos;s finest voices
                  </p>

                  <h1 className="mb-3 font-pixel text-4xl font-normal uppercase leading-[0.88] tracking-[0.03em] text-white sm:mb-4 sm:text-6xl md:text-7xl">
                    WRITER AWARDS
                  </h1>

                  <p className="mx-auto mb-5 max-w-xl font-jakarta text-[13px] leading-relaxed text-white/80 sm:mb-7 sm:text-base lg:mx-0">
                    Trophies you hold and honours that stay for life. Explore
                    our flagship poetry awards, reader-voted distinctions,
                    physical keepsake boxes, and verified certificates.
                  </p>

                  <div className="flex flex-col items-center justify-center gap-3.5 sm:flex-row lg:justify-start">
                    <a
                      href="#award-stage"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F5C531] px-6 py-3.5 font-monoLabel text-[13px] font-bold uppercase tracking-wider text-[#18181B] shadow-sm transition-all motion-safe:hover:-translate-y-0.5 hover:bg-white sm:w-auto"
                    >
                      <Award className="h-4 w-4" aria-hidden="true" />
                      <span>EXPLORE DISTINCTIONS</span>
                      <MoveRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <Link
                      href="/bharat-writes/certificate"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 font-monoLabel text-[13px] font-bold uppercase tracking-wider text-white transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#D1FAE5] hover:bg-[#D1FAE5] hover:text-[#18181B] sm:w-auto"
                    >
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                      <span>VERIFY CERTIFICATE</span>
                    </Link>
                  </div>

                  {/* Compact Ceremony Credentials */}
                  <div className="mt-8 grid grid-cols-3 gap-3 border-t border-white/15 pt-6 text-left">
                    <div>
                      <p className="font-jakarta text-lg font-extrabold text-[#F5C531] sm:text-2xl">
                        220+
                      </p>
                      <p className="font-monoLabel text-[9px] uppercase tracking-wider text-white/65 sm:text-[10px]">
                        Writers Rewarded
                      </p>
                    </div>
                    <div>
                      <p className="font-jakarta text-lg font-extrabold text-[#D1FAE5] sm:text-2xl">
                        98%+
                      </p>
                      <p className="font-monoLabel text-[9px] uppercase tracking-wider text-white/65 sm:text-[10px]">
                        Physical Delivery
                      </p>
                    </div>
                    <div>
                      <p className="font-jakarta text-lg font-extrabold text-white sm:text-2xl">
                        MSME
                      </p>
                      <p className="font-monoLabel text-[9px] uppercase tracking-wider text-white/65 sm:text-[10px]">
                        &amp; GST Registered
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right: Framed Editorial Trophy Artwork */}
                <div className="lg:col-span-5">
                  <div className="mx-auto max-w-[260px] overflow-hidden rounded-2xl border border-white/15 bg-[#FAF8F3] p-3 shadow-lg sm:max-w-sm sm:p-4 lg:max-w-none">
                    <img
                      src="/images/awards-hero-graphic.webp"
                      alt="Editorial illustration of a golden literary trophy cup with books, medal, and framed certificate"
                      width={1200}
                      height={670}
                      fetchPriority="high"
                      className="block h-auto w-full rounded-xl object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. INTERACTIVE AWARD SPOTLIGHT STAGE (Left Selector + Right Rich Feature Card) */}
        <section
          id="award-stage"
          className="scroll-mt-20 border-t border-[#18181B]/10 py-14 md:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 text-center">
              <p className="mb-1 font-script text-2xl text-[#52525B]">
                select an honour to inspect
              </p>
              <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl md:text-4xl">
                Our 3 Signature Distinctions
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left Vertical Selector List */}
              <div
                role="tablist"
                aria-label="Signature literary awards"
                className="flex flex-col gap-2.5 lg:col-span-4"
              >
                {SIGNATURE_AWARDS.map((award) => {
                  const active = award.id === activeAward.id;
                  return (
                    <button
                      key={award.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedAwardId(award.id)}
                      className={`flex items-start gap-3.5 rounded-2xl border p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] ${
                        active
                          ? 'border-[#18181B] bg-[#18181B] text-white shadow-sm'
                          : 'border-[#18181B]/12 bg-white text-[#18181B] hover:border-[#18181B]/35 hover:bg-[#FAF8F3]'
                      }`}
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-monoLabel text-xs font-bold ${
                          active
                            ? 'bg-[#F5C531] text-[#18181B]'
                            : 'bg-[#FAF8F3] text-[#52525B]'
                        }`}
                      >
                        {award.num}
                      </span>
                      <div className="min-w-0">
                        <p
                          className={`font-monoLabel text-[9px] font-bold uppercase tracking-wider ${
                            active ? 'text-[#F5C531]' : 'text-[#52525B]'
                          }`}
                        >
                          {award.badge}
                        </p>
                        <p className="mt-0.5 font-jakarta text-sm font-extrabold leading-snug">
                          {award.title}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right Spotlight Stage Card (16:9 Zero-Cut Banner + Details) */}
              <div className="lg:col-span-8">
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#18181B]/15 bg-white shadow-sm">
                  <div className="border-b border-[#18181B]/10 bg-[#FAF8F3] p-3 sm:p-4">
                    <div className="aspect-video w-full overflow-hidden rounded-xl bg-[#18181B]">
                      <img
                        key={activeAward.image}
                        src={activeAward.image}
                        alt={activeAward.imageAlt}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                    <div>
                      <div className="mb-3">
                        <WashiSticker tone={activeAward.tone}>
                          {activeAward.badge}
                        </WashiSticker>
                      </div>
                      <h3 className="mb-2 font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B]">
                        {activeAward.title}
                      </h3>
                      <p className="mb-4 border-l-4 border-[#F5C531] pl-3 font-hand text-lg leading-snug text-[#18181B]/80">
                        {activeAward.quote}
                      </p>
                      <p className="mb-5 font-jakarta text-sm leading-relaxed text-[#52525B]">
                        {activeAward.desc}
                      </p>

                      <ul className="mb-6 space-y-2">
                        {activeAward.perks.map((perk) => (
                          <li
                            key={perk}
                            className="flex items-start gap-2 font-jakarta text-xs font-semibold text-[#18181B]"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]"
                              aria-hidden="true"
                            />
                            <span>{perk}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      href={activeAward.href}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#18181B] bg-[#18181B] px-6 py-3.5 font-monoLabel text-[13px] font-bold uppercase tracking-wider text-white shadow-sm transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#3B82F6] hover:bg-[#3B82F6] sm:w-auto sm:self-start"
                    >
                      <span>{activeAward.cta}</span>
                      <MoveRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* 4. WHAT ARRIVES IN YOUR HONOUR BOX (Warm Butter-Yellow Split Showcase) */}
        <section className="border-y border-[#18181B]/12 bg-[#F7E8B5]/70 py-14 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              {/* Left Dual Kit Photos */}
              <div className="grid grid-cols-2 gap-4 lg:col-span-6">
                <div className="overflow-hidden rounded-2xl border border-[#18181B]/15 bg-white p-2 shadow-xs">
                  <img
                    src="/images/iwl_kit.png"
                    alt="Sculpted Golden Quill trophy and ribboned medal"
                    loading="lazy"
                    className="aspect-[4/5] w-full rounded-xl object-cover"
                  />
                </div>
                <div className="mt-6 overflow-hidden rounded-2xl border border-[#18181B]/15 bg-white p-2 shadow-xs">
                  <img
                    src="/images/bharat-pride-mockup.jpg"
                    alt="Official Certificate of Honour and collector medal"
                    loading="lazy"
                    className="aspect-[4/5] w-full rounded-xl object-cover"
                  />
                </div>
              </div>

              {/* Right 4-Item Unboxing Checklist */}
              <div className="lg:col-span-6">
                <p className="mb-1 font-script text-2xl text-[#18181B]/75">
                  tangible recognition shipped nationwide
                </p>
                <h2 className="mb-6 font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl md:text-4xl">
                  What Arrives in Your Honour Box
                </h2>

                <div className="space-y-3">
                  {UNBOXING_ITEMS.map((item) => (
                    <div
                      key={item.num}
                      className="flex items-start gap-4 rounded-2xl border border-[#18181B]/12 bg-white px-5 py-4 shadow-xs"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#D1FAE5] font-monoLabel text-xs font-bold text-[#18181B]">
                        {item.num}
                      </span>
                      <div>
                        <h3 className="font-jakarta text-sm font-extrabold text-[#18181B] sm:text-base">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 font-jakarta text-xs leading-relaxed text-[#52525B]">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. QUICK VERIFICATION & HALL OF FAME PORTALS (Sage-Mint Strip) */}
        <section className="border-b border-[#18181B]/12 bg-[#D1FAE5] py-10 md:py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-5 text-center">
              <p className="font-monoLabel text-[10px] font-bold uppercase tracking-[0.18em] text-[#18181B]/75">
                OFFICIAL VERIFICATION &amp; WINNERS PORTALS
              </p>
            </div>
            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
              {[
                {
                  title: "People's Choice Winners",
                  sub: 'Official Top 20 Public Verdict',
                  href: '/people-choice-award/winners',
                },
                {
                  title: 'Certificate Verification',
                  sub: 'Bharat Writes & Merit Credentials',
                  href: '/bharat-writes/certificate',
                },
                {
                  title: 'IWL Hall of Fame',
                  sub: 'Indian Writers League Honourees',
                  href: '/iwl/halloffamecontent',
                },
              ].map((portal) => (
                <Link
                  key={portal.href}
                  href={portal.href}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-[#18181B]/15 bg-white px-5 py-4 shadow-xs transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#18181B]"
                >
                  <div>
                    <p className="font-jakarta text-sm font-extrabold text-[#18181B]">
                      {portal.title}
                    </p>
                    <p className="font-jakarta text-xs text-[#52525B]">
                      {portal.sub}
                    </p>
                  </div>
                  <ExternalLink
                    className="h-4 w-4 shrink-0 text-[#18181B]/60 transition-colors group-hover:text-[#3B82F6]"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 6. 2-ROW CONTINUOUS SLIDING HONOUREES REEL */}
        <section
          id="honouree-gallery"
          className="scroll-mt-20 overflow-hidden border-b border-[#18181B]/12 py-14 md:py-18"
        >
          <div className="mx-auto mb-8 max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
              <div>
                <p className="mb-1 font-script text-2xl text-[#52525B]">
                  honours in the wild
                </p>
                <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl">
                  Honouree Gallery
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setReelPaused((p) => !p)}
                aria-label={
                  reelPaused ? 'Play honouree gallery' : 'Pause honouree gallery'
                }
                className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#18181B]/20 bg-white px-4 py-2.5 font-monoLabel text-xs font-bold uppercase tracking-wider text-[#18181B] shadow-xs transition-colors hover:border-[#18181B] hover:bg-[#F5C531]"
              >
                {reelPaused ? (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Play</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="space-y-3">
            <div className="w-full overflow-hidden">
              <div
                className="flex w-max gap-2.5 animate-scroll-left motion-reduce:[animation-play-state:paused] sm:gap-3"
                style={{
                  animationPlayState: reelPaused ? 'paused' : 'running',
                }}
              >
                {[...HONOUREE_ROW_1, ...HONOUREE_ROW_1].map((url, idx) => (
                  <div
                    key={`ar1-${idx}`}
                    className="h-36 shrink-0 overflow-hidden rounded-xl border border-[#18181B]/15 bg-white p-1 shadow-xs sm:h-60 md:h-72"
                  >
                    <img
                      src={url}
                      alt="Inkfetish award honouree with trophy and certificate"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-auto rounded-lg object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="hidden w-full overflow-hidden sm:block">
              <div
                className="flex w-max gap-3 animate-scroll-right motion-reduce:[animation-play-state:paused]"
                style={{
                  animationPlayState: reelPaused ? 'paused' : 'running',
                }}
              >
                {[...HONOUREE_ROW_2, ...HONOUREE_ROW_2].map((url, idx) => (
                  <div
                    key={`ar2-${idx}`}
                    className="h-56 shrink-0 overflow-hidden rounded-xl border border-[#18181B]/15 bg-white p-1 shadow-xs sm:h-64 md:h-72"
                  >
                    <img
                      src={url}
                      alt="Inkfetish published honouree holding printed edition"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-auto rounded-lg object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6B. OUR PREVIOUS WRITERS & WINNERS (3-IMAGE ONE-BY-ONE GALLERY) */}
        <PreviousWritersGallery
          title="Our Past Awardees & Writers"
          subtitle="Celebrating poets, storytellers, and certified honourees from our previous national award & writing editions across India."
          bandClassName="border-b border-[#18181B]/12 bg-[#F7E8B5]/65 py-10 md:py-16"
        />

        {/* 7. AWARDS FAQ ACCORDION */}
        <section className="py-14 md:py-18">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <p className="mb-1 font-script text-2xl text-[#52525B]">
                everything about qualification &amp; delivery
              </p>
              <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl">
                Awards <span className="text-[#FF5C8A]">FAQs</span>
              </h2>
            </div>

            <div className="divide-y divide-[#18181B] border-y border-[#18181B] bg-[#FAF8F3]/85">
              {AWARD_FAQS.map((item) => {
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

        {/* 8. CLOSING CEREMONY CTA */}
        <section className="border-t border-[#18181B] bg-[#18181B] py-14">
          <div className="mx-auto max-w-xl px-4 sm:px-6">
            <div className="rounded-2xl border border-[#18181B] bg-[#FAF8F3] p-7 text-center shadow-[0_18px_40px_rgba(0,0,0,0.3)] sm:p-9">
              <p className="mb-1 font-script text-2xl text-[#52525B]">
                step onto the literary stage
              </p>
              <h2 className="mb-2 font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl">
                Ready for Our Next Honours Class?
              </h2>
              <p className="mx-auto mb-6 max-w-md font-jakarta text-sm text-[#52525B]">
                Enter our live free poetry challenge to qualify for recognition,
                or message our writer support desk anytime.
              </p>
              <div className="flex flex-col items-center justify-center gap-3.5 sm:flex-row">
                <Link
                  href="/contests"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#18181B] bg-[#18181B] px-6 py-3.5 font-monoLabel text-[13px] font-bold uppercase tracking-wider text-white shadow-[0_6px_18px_rgba(24,24,27,0.18)] transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#3B82F6] hover:bg-[#3B82F6] sm:w-auto"
                >
                  <Trophy className="h-4 w-4 text-[#F5C531]" aria-hidden="true" />
                  <span>ENTER LIVE CONTEST</span>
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
