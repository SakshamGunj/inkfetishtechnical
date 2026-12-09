'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import PreviousWritersGallery from '@/components/home/PreviousWritersGallery';
import {
  ChevronDown,
  ArrowLeft,
  ArrowRight,
  MoveRight,
  CheckCircle2,
  Instagram,
  Sparkles,
  MessageCircle,
  Mail,
  LifeBuoy,
  Star,
  Trophy,
  Award,
  BookOpen,
  Pause,
  Play,
  Users,
  PackageCheck,
  ShieldCheck,
} from 'lucide-react';
import { SelectionBox, WashiSticker } from './NotebookPrimitives';

const TRUST_WRITER_AVATARS = [
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775926450/WhatsApp_Image_2026-04-11_at_7.20.21_PM_1_-compressed_hgkckw.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775926445/WhatsApp_Image_2026-04-11_at_7.20.21_PM-compressed_fxtkcv.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897600/WhatsApp_Image_2026-04-09_at_2.59.25_PM-compressed_in2led.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897599/WhatsApp_Image_2026-04-09_at_2.53.04_PM-compressed_wsnhmu.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897599/WhatsApp_Image_2026-04-07_at_8.39.44_PM-compressed_ztxsge.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897598/WhatsApp_Image_2026-04-07_at_8.39.44_PM_2_-compressed_hfr0wv.webp',
];

const OUR_SERVICES = [
  {
    num: '01',
    icon: Trophy,
    iconBg: 'bg-[#D1FAE5]',
    image: '/images/great-indian-poetry-challenge.jpg',
    imageAlt: 'Inkfetish National Writing Contests',
    title: 'Writing Contests',
    desc: 'Free poetry challenges and national leagues with blind judging, verified certificates, and ₹5,75,000+ honoured in prizes.',
    cta: 'Explore Contests',
    href: '/contests',
  },
  {
    num: '02',
    icon: Award,
    iconBg: 'bg-[#FEF08A]',
    image: '/images/iwl_kit.png',
    imageAlt: 'Golden Quill trophy, medal, and certificate kit',
    title: 'Awards & Literary Shows',
    desc: 'Shakespeare Poetry Award, People’s Choice honours, live summits, and sculpted Golden Quill kits shipped nationwide.',
    cta: 'Explore Awards',
    href: '/awards',
  },
  {
    num: '03',
    icon: BookOpen,
    iconBg: 'bg-[#DBEAFE]',
    image: '/margins-mockup.png',
    imageAlt: 'Inkfetish ISBN printed anthology book',
    title: 'Book & Anthology Publishing',
    desc: 'Solo book launches, co-author ISBN anthologies, and magazines — with editing, custom covers, and 100% author copyright.',
    cta: 'Start Publishing',
    href: '/services',
  },
];

const SHOWCASE_BOOKS = [
  {
    title: 'The Margins — Season 2',
    tag: 'POETRY ANTHOLOGY',
    image: '/margins-mockup.png',
    href: '/anthology/the-margins',
  },
  {
    title: 'Shakespeare & What Remained',
    tag: 'AWARD EDITION',
    image: '/images/shakespeare_front_cover_with_bg.jpg',
    href: '/shakespeare-award-v2',
  },
  {
    title: 'Petals & Scars',
    tag: 'DEBUT COLLECTIVE',
    image: '/images/petals_scars_1.jpg',
    href: '/anthologies',
  },
  {
    title: 'Love at Minus One',
    tag: 'ROMANCE BESTSELLER',
    image: '/images/love-at-minus-one-cover.jpg',
    href: '/store',
  },
  {
    title: 'Golden Quill Honour Kit',
    tag: 'WRITER AWARDS',
    image: '/images/iwl_kit.png',
    href: '/awards',
  },
  {
    title: 'Bharat Pride Honours',
    tag: 'VERIFIED MEDALS',
    image: '/images/bharat-pride-mockup.jpg',
    href: '/contests',
  },
];

const PROCESS_STEPS = [
  {
    step: 'Step 1',
    title: 'Submit',
    position: 'top' as const,
    desc: 'Share your manuscript, poetry collection, or contest entry. Every piece is read carefully by our New Delhi editorial desk.',
  },
  {
    step: 'Step 2',
    title: 'Editorial',
    position: 'bottom' as const,
    desc: 'We polish structure, pacing, and formatting together so your voice stays unmistakably yours — never generic or rushed.',
  },
  {
    step: 'Step 3',
    title: 'Design & ISBN',
    position: 'top' as const,
    desc: 'Bespoke cover art, clean interior typesetting, and official ISBN registration crafted for both physical shelves and digital readers.',
  },
  {
    step: 'Step 4',
    title: 'Launch & Honours',
    position: 'bottom' as const,
    desc: 'Your book ships nationwide across Amazon, Flipkart & Inkfetish Store — complete with author kits, certificates, and transparent royalties.',
  },
];

const ACCORDION_ITEMS = [
  {
    num: '01',
    title: 'Writing Contests & Literary Awards',
    summary:
      'Transparent national competitions, free poetry challenges, and prestigious honours — with ₹5,75,000+ honoured in cash prizes, sculpted Golden Quill trophies, collector medals, and verifiable Certificates of Honour.',
    cta: 'VIEW LIVE CONTESTS',
    href: '/contests',
  },
  {
    num: '02',
    title: 'Solo Book Publishing & Book Launches',
    summary:
      'End-to-end publishing and book launches for poetry collections, novels, and non-fiction — including editing, custom cover design, ISBN registration, Amazon & Flipkart distribution, and 100% author copyright.',
    cta: 'EXPLORE PUBLISHING',
    href: '/services',
  },
  {
    num: '03',
    title: 'Co-Author Anthology Collections',
    summary:
      'Step into print alongside fellow writers in curated, ISBN-registered co-author paperback collectives like The Margins, Petals & Scars, and Hearts Under Construction.',
    cta: 'BROWSE ANTHOLOGIES',
    href: '/anthologies',
  },
  {
    num: '04',
    title: 'Literary Magazines & Editorial Spotlights',
    summary:
      'Curated magazine editions, featured poet interviews, and editorial showcases built to put emerging and seasoned voices in front of passionate readers worldwide.',
    cta: 'EXPLORE CATALOG',
    href: '/catalog',
  },
  {
    num: '05',
    title: 'Writer Growth, Author Kits & Mass Reach',
    summary:
      'Physical keepsake boxes, ribboned medals, wax-sealed letters, launch assets, and community spotlights across our 2 Lakh+ reader network — everything that helps writers grow and reach the masses.',
    cta: 'SEE WRITER AWARDS',
    href: '/awards',
  },
];

const TESTIMONIAL_PAGES = [
  [
    {
      quote:
        '“Inkfetish completely understood the emotion behind my poems. Holding my first printed book with my name on the spine felt surreal — the cover and paper quality exceeded every expectation.”',
      author: 'Ananya Sharma',
      role: 'Co-Author, Petals & Scars',
    },
    {
      quote:
        '“From submission to receiving my Golden Quill medal and certificate at home, everything was transparent and on schedule. Easily the most genuine literary platform for Indian writers.”',
      author: 'Rohan Verma',
      role: 'Finalist, Indian Writers League S1',
    },
    {
      quote:
        '“Their editorial feedback made such a difference. They helped refine my manuscript without stripping away my voice, and the launch support brought readers I never thought I’d reach.”',
      author: 'Meera Nair',
      role: 'Published Poet, Shakespeare Award',
    },
  ],
  [
    {
      quote:
        '“Seeing 48 copies of our anthology sell within 32 hours showed me how deeply Inkfetish cares about actual readership — not just printing books and forgetting them.”',
      author: 'Kabir Deshmukh',
      role: 'Featured Writer, The Margins',
    },
    {
      quote:
        '“As a first-time author I was nervous about publishing. The team answered every question on WhatsApp within hours and delivered a cover I’m genuinely proud to display.”',
      author: 'Priya Menon',
      role: 'Solo Author, Inkfetish Publication',
    },
    {
      quote:
        '“Real prizes, real physical honours, and a warm community of writers cheering each other on. Winning People’s Choice gave me the confidence to finish my debut novel.”',
      author: 'Aditya Kulkarni',
      role: 'Honouree, People’s Choice Award',
    },
  ],
];

const GALLERY_ROW_1 = [
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897600/WhatsApp_Image_2026-04-09_at_2.59.25_PM-compressed_in2led.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074779/kjz1kupw8bcguf8zyljh_fsybmu.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897599/WhatsApp_Image_2026-04-09_at_2.53.04_PM-compressed_wsnhmu.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897599/WhatsApp_Image_2026-04-07_at_8.39.44_PM-compressed_ztxsge.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074778/rgvixl7qa3sbhsnwoey2_yf60xj.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897598/WhatsApp_Image_2026-04-07_at_8.39.44_PM_2_-compressed_hfr0wv.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897598/WhatsApp_Image_2026-04-07_at_8.39.44_PM_1_-compressed_gjnlck.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074776/fsuoadfm7ilholq1wnfi_yzexyh.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897597/WhatsApp_Image_2026-04-04_at_12.20.06_PM_1_-compressed_lrqjv2.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897597/WhatsApp_Image_2026-04-03_at_10.52.05_AM_2_-compressed_m2qlui.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074756/cfp0qmflwa2tyyohgn7k_qexays.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897597/WhatsApp_Image_2026-04-03_at_10.52.05_AM_1_-compressed_uphqxg.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897596/WhatsApp_Image_2026-04-03_at_10.52.04_AM_1_-compressed_pp9tww.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074754/c0w9hczpz3lvilypim0k_xozmwm.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897596/WhatsApp_Image_2026-04-02_at_5.42.20_PM-compressed_sq3utn.webp',
];

const GALLERY_ROW_2 = [
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1776100331/WhatsApp_Image_2026-04-13_at_9.06.50_PM-compressed_f54p62.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074780/ypbbmtdcnvxzvcwzpnyu_wcbo2r.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1776100331/WhatsApp_Image_2026-04-13_at_9.06.50_PM_1_-compressed_bla9w8.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1776100331/WhatsApp_Image_2026-04-13_at_9.06.49_PM-compressed_krdg8g.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074778/wpbjmzc94im3gzne0mqg_rni5yw.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1776100330/WhatsApp_Image_2026-04-13_at_9.06.49_PM_1_-compressed_ylopb7.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1776100330/WhatsApp_Image_2026-04-13_at_9.06.50_PM_2_-compressed_nrkzf4.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074776/h5tem2olvtadqsg879rn_abrooc.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1776100330/WhatsApp_Image_2026-04-13_at_8.12.24_PM-compressed_skr10b.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775926450/WhatsApp_Image_2026-04-11_at_7.20.21_PM_1_-compressed_hgkckw.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074762/cwphxbiwsmqxqw0c2ych_j9sxef.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775926445/WhatsApp_Image_2026-04-11_at_7.20.21_PM-compressed_fxtkcv.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897595/WhatsApp_Image_2026-04-02_at_5.17.33_PM_3_-compressed_kosajj.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074758/dpqv5jptmtgzffmlcdxm_qjnlz2.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897594/WhatsApp_Image_2026-04-02_at_5.17.33_PM_2_-compressed_sz4wld.webp',
];

const HOME_FAQS = [
  {
    num: '01',
    title: 'How do I publish my solo book with Inkfetish?',
    body: 'Visit our Publishing Services page to pick a package or share your manuscript outline. Our New Delhi editorial team handles editing, bespoke cover art, interior layout, ISBN registration, and Amazon & Flipkart distribution while you keep 100% copyright.',
  },
  {
    num: '02',
    title: 'Are Inkfetish writing contests open to first-time writers?',
    body: 'Yes! Both debut poets and seasoned writers compete on an equal, blind-reviewed footing. You can start right away with The Great Indian Free Poetry Challenge (100% free entry).',
  },
  {
    num: '03',
    title: 'Do I receive real physical trophies, medals, and printed books?',
    body: 'Yes — all printed ISBN anthologies, solo books, sculpted Golden Quill trophies, ribboned medals, and Certificates of Honour are packed carefully and shipped across India with tracking.',
  },
  {
    num: '04',
    title: 'Do authors retain copyright over their submitted work?',
    body: '100%. You always keep ownership of your writing. For anthologies, Inkfetish only holds non-exclusive permission to publish your piece inside that specific edition.',
  },
  {
    num: '05',
    title: 'How fast does the Writer Support Desk respond?',
    body: 'Our support desk responds within 2–4 business hours (Mon–Sat, 10 AM – 7 PM IST) on WhatsApp (+91 92166 81908) and via email at help@inkfetish.in.',
  },
];

const SOCIAL_PHOTOS = [
  {
    src: 'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897600/WhatsApp_Image_2026-04-09_at_2.59.25_PM-compressed_in2led.webp',
    alt: 'Printed Inkfetish anthology edition delivered to co-author',
  },
  {
    src: 'https://res.cloudinary.com/dde8ekuuu/image/upload/v1776100331/WhatsApp_Image_2026-04-13_at_9.06.50_PM_1_-compressed_bla9w8.webp',
    alt: 'Inkfetish contest winner holding trophy and certificate',
  },
  {
    src: 'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897599/WhatsApp_Image_2026-04-09_at_2.53.04_PM-compressed_wsnhmu.webp',
    alt: 'Co-author unboxing printed paperback book',
  },
  {
    src: 'https://res.cloudinary.com/dde8ekuuu/image/upload/v1776100330/WhatsApp_Image_2026-04-13_at_9.06.49_PM_1_-compressed_ylopb7.webp',
    alt: 'Verified Certificate of Honour delivered nationwide',
  },
  {
    src: 'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897597/WhatsApp_Image_2026-04-04_at_12.20.06_PM_1_-compressed_lrqjv2.webp',
    alt: 'Inkfetish author keepsake kit and printed volume',
  },
];

const MOSAIC_COVERS = [
  '/margins-mockup.png',
  '/images/shakespeare_front_cover_with_bg.jpg',
  '/images/love-at-minus-one-cover.jpg',
  '/images/petals_scars_1.jpg',
  '/images/iwl_kit.png',
  '/images/bharat-pride-mockup.jpg',
];

export function HomeCherryEditorial() {
  const [openAccordion, setOpenAccordion] = useState<string | null>('01');
  const [openFaq, setOpenFaq] = useState<string | null>('01');
  const [testimonialPage, setTestimonialPage] = useState(0);
  const [galleryPaused, setGalleryPaused] = useState(false);
  const [subName, setSubName] = useState('');
  const [subEmail, setSubEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subEmail.trim()) return;
    setSubscribed(true);
    setSubName('');
    setSubEmail('');
  };

  const activeQuotes = TESTIMONIAL_PAGES[testimonialPage];

  return (
    <>
      {/* 1. TOP RATING RIBBON BELOW NAVBAR */}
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
            <strong className="font-extrabold">4.8/5</strong> Star Rating Across
            Google &amp; All Social Media
          </span>
        </div>
      </div>

      {/* 2. EDITORIAL 2-COLUMN HERO (Mobile: Image Directly Below Brand Box; Desktop: 2-Column) */}
      <section className="py-7 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-y-4 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-0">
            {/* Top-Left Block: Eyebrow + INKFETISH PUBLICATIONS */}
            <div className="text-center lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:self-end lg:text-left">
              <p className="mb-1.5 font-script text-xl text-[#52525B] sm:mb-2 sm:text-3xl">
                where indian writers become authors
              </p>

              <div className="flex justify-center lg:mb-5 lg:justify-start">
                <SelectionBox className="bg-[#FAF8F3]/85">
                  <span className="block px-3 py-1 font-pixel text-2xl font-normal uppercase leading-none tracking-[0.04em] text-[#18181B] sm:px-3.5 sm:text-4xl">
                    INKFETISH PUBLICATIONS
                  </span>
                </SelectionBox>
              </div>
            </div>

            {/* Hero Artwork (Mobile: Directly Below INKFETISH PUBLICATIONS; Desktop: Right Column) */}
            <div className="lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:self-center">
              <div className="mx-auto w-full max-w-[230px] sm:max-w-md lg:max-w-none">
                <img
                  src="https://res.cloudinary.com/dde8ekuuu/image/upload/v1796069966/Focused_Writer_at_a_Desk_1_tt5fmf.png"
                  alt="Focused writer at a desk crafting stories with Inkfetish Publications"
                  fetchPriority="high"
                  className="mx-auto block h-auto w-full object-contain"
                />
              </div>
            </div>

            {/* Bottom-Left Block: Headline, Pitch, CTAs & Stickers */}
            <div className="text-center lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:self-start lg:text-left">
              <h1 className="mb-3.5 font-jakarta text-[1.6rem] font-extrabold leading-[1.22] tracking-tight text-[#18181B] sm:mb-5 sm:text-4xl md:text-[2.65rem]">
                Books, contests &amp; anthologies that get Indian writers{' '}
                <span className="inline-block bg-[#F5C531] px-2 py-0.5 leading-[1.15] text-[#18181B]">
                  published &amp; celebrated.
                </span>
              </h1>

              <p className="mx-auto mb-4 max-w-lg font-jakarta text-[13px] leading-relaxed text-[#52525B] sm:mb-5 sm:text-base lg:mx-0">
                From ISBN print books and curated poetry collectives to national
                writing contests with real medals and cash awards — built for
                writers ready to be read.
              </p>

              {/* Trusted by 3,900+ Writers Avatar Strip */}
              <div className="mx-auto mb-5 inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-2xl border border-[#18181B]/12 bg-white/90 px-3.5 py-2 shadow-xs sm:mb-7 sm:px-4 sm:py-2.5 lg:mx-0 lg:justify-start">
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
                <Link
                  href="/services"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#18181B] bg-[#18181B] px-6 py-3.5 font-monoLabel text-[13px] font-bold uppercase tracking-wider text-white shadow-[0_6px_18px_rgba(24,24,27,0.18)] transition-all motion-safe:hover:-translate-y-0.5 hover:bg-[#3B82F6] hover:border-[#3B82F6] sm:w-auto"
                >
                  <span>PUBLISH YOUR BOOK</span>
                  <MoveRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contests"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#18181B]/25 bg-[#D1FAE5] px-6 py-3.5 font-monoLabel text-[13px] font-bold uppercase tracking-wider text-[#18181B] shadow-[0_4px_14px_rgba(24,24,27,0.08)] transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#18181B] hover:bg-[#F5C531] sm:w-auto"
                >
                  <span>EXPLORE CONTESTS</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2B. OFFICIAL MSME / UDYAM & GST REGISTRATION STRIP */}
      <section
        aria-label="Official MSME and GST Registration"
        className="border-t border-[#18181B]/10 bg-[#F7E8B5]/65 py-5"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-[#18181B]/12 bg-white px-5 py-4 shadow-xs sm:flex-row sm:items-center">
            <div className="flex items-start gap-3 sm:items-center">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#18181B]/12 bg-[#D1FAE5] text-[#18181B]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <p className="font-jakarta text-xs font-semibold leading-relaxed text-[#18181B] sm:text-sm">
                We are also officially registered under{' '}
                <strong className="font-extrabold">MSME / Udyam</strong> and{' '}
                <strong className="font-extrabold">GST</strong>, ensuring
                greater accountability and transparency.
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span className="rounded-lg border border-[#18181B]/15 bg-[#FAF8F3] px-2.5 py-1 font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#18181B]">
                MSME · UDYAM
              </span>
              <span className="rounded-lg border border-[#18181B]/15 bg-[#FAF8F3] px-2.5 py-1 font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#18181B]">
                GST REGISTERED
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT INKFETISH (Directly Below Hero) */}
      <section
        id="about-inkfetish"
        className="scroll-mt-20 border-t border-[#18181B]/12 py-10 md:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-12">
            {/* Left Brand Artwork */}
            <div className="lg:col-span-6">
              <figure className="relative mx-auto max-w-[260px] border-2 border-[#18181B]/20 bg-white p-2.5 shadow-[6px_6px_0_0_rgba(24,24,27,0.1)] sm:max-w-lg sm:p-4">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2.5 left-8 h-5 w-16 -rotate-3 border border-[#18181B]/12 bg-[#FEF08A]/90"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2.5 right-8 h-5 w-16 rotate-3 border border-[#18181B]/12 bg-[#D1FAE5]/90"
                />
                <img
                  src="https://res.cloudinary.com/dde8ekuuu/image/upload/v1796069634/inkfetish_text_logo_branding_1_1_1_fenzs4.png"
                  alt="Inkfetish Publications official brand artwork"
                  loading="lazy"
                  className="block h-auto w-full object-contain"
                />
              </figure>
            </div>

            {/* Right About Copy */}
            <div className="lg:col-span-6">
              <p className="mb-1 font-script text-2xl text-[#52525B]">
                about inkfetish · estd 2019 · new delhi
              </p>
              <h2 className="mb-4 font-jakarta text-3xl font-extrabold tracking-tight text-[#18181B] sm:text-4xl">
                The story behind Inkfetish
              </h2>
              <p className="mb-4 font-jakarta text-sm leading-relaxed text-[#52525B] sm:text-base">
                Inkfetish Publications began with a simple belief: talented
                Indian poets and storytellers shouldn&apos;t have to wait on
                closed-door gatekeepers to hold their work in print or be
                honoured for their craft.
              </p>
              <p className="mb-6 font-jakarta text-sm leading-relaxed text-[#52525B] sm:text-base">
                Today, over <strong>1,155+ writers</strong> have competed across
                our national seasons, <strong>840+ co-authors</strong> have seen
                their names inside ISBN-registered print books, and every single
                rupee of our <strong>₹5,75,000+ prize pool</strong> has been
                honoured on time.
              </p>

              <Link
                href="/about-us"
                className="inline-flex items-center gap-2 rounded-xl border border-[#18181B] bg-[#18181B] px-6 py-3.5 font-monoLabel text-[13px] font-bold uppercase tracking-wider text-white shadow-[0_6px_18px_rgba(24,24,27,0.16)] transition-all motion-safe:hover:-translate-y-0.5 hover:bg-[#3B82F6] hover:border-[#3B82F6]"
              >
                <span>ABOUT INKFETISH</span>
                <MoveRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3B. OUR MOTTO SECTION */}
      <section
        id="our-motto"
        className="scroll-mt-20 border-y border-[#18181B]/15 bg-[#F7E8B5]/80 py-10 md:py-18"
      >
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mb-3 flex justify-center sm:mb-4">
            <WashiSticker tone="mint">OUR MOTTO</WashiSticker>
          </div>

          <p className="mb-1.5 font-script text-xl text-[#18181B]/75 sm:mb-2 sm:text-3xl">
            what we stand for every single day
          </p>

          <blockquote className="mx-auto mb-5 max-w-3xl font-jakarta text-xl font-extrabold leading-snug tracking-tight text-[#18181B] sm:mb-6 sm:text-3xl md:text-4xl">
            &ldquo;We do everything that helps writers in this world grow,
            showcase their craft, and reach the masses — until the end of
            time.&rdquo;
          </blockquote>

          <p className="mx-auto hidden max-w-2xl font-jakarta text-sm leading-relaxed text-[#18181B]/80 sm:mb-8 sm:block sm:text-base">
            From writing contests, literary awards, and book launches to
            co-author anthology collections and magazines — we don&apos;t judge
            writers by follower counts or industry gatekeepers. Our promise is
            to champion every honest voice and put your words into real hands.
          </p>

          <div className="hidden grid-cols-1 gap-3 sm:grid sm:grid-cols-3">
            {[
              {
                label: '01 · MERIT FIRST',
                desc: 'Blind, transparent judging on every contest and award.',
              },
              {
                label: '02 · YOUR COPYRIGHT',
                desc: 'Authors always retain 100% ownership of their writing.',
              },
              {
                label: '03 · REAL PRINT & HONOURS',
                desc: 'Tangible ISBN books, sculpted medals, and verified certificates.',
              },
            ].map((pillar) => (
              <div
                key={pillar.label}
                className="border border-[#18181B]/20 bg-[#FAF8F3] px-4 py-4 text-left shadow-[3px_3px_0_0_rgba(24,24,27,0.08)]"
              >
                <p className="font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#18181B]">
                  {pillar.label}
                </p>
                <p className="mt-1 font-jakarta text-xs leading-relaxed text-[#52525B]">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHAT WE DO (Interactive Numbered Accordion Directly Below Motto) */}
      <section
        id="what-we-do"
        className="scroll-mt-20 border-t border-[#18181B]/12 py-14 md:py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="mb-1 font-script text-2xl text-[#52525B]">
                what we do at inkfetish
              </p>
              <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl md:text-4xl">
                It&apos;s <span className="text-[#FF5C8A]">More</span> Than Just
                a Book
              </h2>
              <p className="mt-3 max-w-2xl font-jakarta text-sm leading-relaxed text-[#52525B] sm:text-base">
                We run writing contests and awards, publish solo books and book
                launches, curate co-author anthology collections and magazines —
                we do everything that helps writers in this world grow, showcase
                their craft, and reach the masses until the end of time.
              </p>
            </div>
            <span
              aria-hidden="true"
              className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#18181B] bg-[#FF5C8A] text-white shadow-[3px_3px_0_0_rgba(24,24,27,0.16)] sm:flex"
            >
              <Sparkles className="h-4 w-4" />
            </span>
          </div>

          <div className="divide-y divide-[#18181B] border-y border-[#18181B] bg-[#FAF8F3]/85">
            {ACCORDION_ITEMS.map((item) => {
              const isOpen = openAccordion === item.num;
              return (
                <div key={item.num}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenAccordion(isOpen ? null : item.num)
                    }
                    className="flex w-full items-center justify-between gap-4 px-3 py-5 text-left transition-colors hover:bg-white/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] sm:px-5"
                  >
                    <div className="flex items-start gap-4 sm:gap-6">
                      <span className="font-monoLabel text-xs font-bold text-[#52525B]">
                        {item.num}
                      </span>
                      <span className="font-jakarta text-lg font-extrabold tracking-tight text-[#18181B] sm:text-xl">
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
                      <p className="mb-4 max-w-2xl font-jakarta text-sm leading-relaxed text-[#52525B]">
                        {item.summary}
                      </p>
                      <Link
                        href={item.href}
                        className="inline-flex items-center gap-2 rounded-xl border border-[#18181B]/25 bg-[#F5C531] px-5 py-2.5 font-monoLabel text-xs font-bold uppercase tracking-wider text-[#18181B] shadow-xs transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#18181B] hover:bg-[#18181B] hover:text-white"
                      >
                        <span>{item.cta}</span>
                        <MoveRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. OUR SERVICES (Clean, Calm 3-Pillar Cards) */}
      <section
        id="our-services"
        className="scroll-mt-20 border-t border-[#18181B]/10 py-14 md:py-18"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <p className="mb-1 font-script text-2xl text-[#52525B]">
              our core pillars
            </p>
            <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl md:text-4xl">
              Our Services
            </h2>
            <p className="mx-auto mt-2 max-w-lg font-jakarta text-sm text-[#52525B]">
              Three focused ways we help writers compete, get honoured, and see
              their work in print.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {OUR_SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <Link
                  key={service.title}
                  href={service.href}
                  className="group flex flex-col rounded-2xl border border-[#18181B]/12 bg-white p-4 shadow-xs transition-all motion-safe:hover:-translate-y-1 hover:border-[#18181B]/35 hover:shadow-[0_12px_28px_rgba(24,24,27,0.08)] sm:p-5"
                >
                  <div className="mb-4 aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#18181B]/10 bg-[#F3ECE0]">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
                    />
                  </div>

                  <div className="mb-3 flex items-center justify-between px-1">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl border border-[#18181B]/12 text-[#18181B] ${service.iconBg}`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-monoLabel text-xs font-bold text-[#52525B]/60">
                      {service.num}
                    </span>
                  </div>

                  <h3 className="mb-1.5 px-1 font-jakarta text-xl font-extrabold tracking-tight text-[#18181B]">
                    {service.title}
                  </h3>
                  <p className="mb-5 flex-grow px-1 font-jakarta text-sm leading-relaxed text-[#52525B]">
                    {service.desc}
                  </p>

                  <span className="inline-flex items-center gap-2 px-1 pb-1 font-monoLabel text-xs font-bold uppercase tracking-wider text-[#18181B] transition-colors group-hover:text-[#3B82F6]">
                    <span>{service.cta}</span>
                    <MoveRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5B. ULTRA-SIMPLE 3-ROW QUICK DESK (Unique Horizontal Action Rows) */}
      <section
        id="quick-start"
        className="scroll-mt-20 border-t border-[#18181B]/10 bg-[#FAF8F3]/80 py-12 md:py-16"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <p className="mb-1 font-script text-2xl text-[#52525B]">
              straight to what you need
            </p>
            <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl">
              Quick Desk
            </h2>
          </div>

          <div className="space-y-3">
            {[
              {
                num: '01',
                accent: 'bg-[#DBEAFE]',
                question: 'Publish your own solo book?',
                pageLabel: 'Publishing',
                pageHref: '/services',
                contactHref:
                  'https://wa.me/919216681908?text=Hi%20Inkfetish%2C%20I%20want%20to%20contact%20you%20regarding%20publishing%20my%20own%20solo%20book.',
              },
              {
                num: '02',
                accent: 'bg-[#D1FAE5]',
                question: 'Join a writing contest?',
                pageLabel: 'Contests',
                pageHref: '/contests',
                contactHref:
                  'https://wa.me/919216681908?text=Hi%20Inkfetish%2C%20I%20want%20to%20contact%20you%20regarding%20writing%20contests.',
              },
              {
                num: '03',
                accent: 'bg-[#FEF08A]',
                question: 'Explore our literary awards?',
                pageLabel: 'Awards',
                pageHref: '/awards',
                contactHref:
                  'https://wa.me/919216681908?text=Hi%20Inkfetish%2C%20I%20want%20to%20contact%20you%20regarding%20Inkfetish%20awards%20and%20shows.',
              },
            ].map((item) => (
              <div
                key={item.num}
                className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#18181B]/12 bg-white px-5 py-4 shadow-xs transition-colors hover:border-[#18181B]/30 sm:flex-row sm:items-center sm:px-6"
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#18181B]/15 font-monoLabel text-xs font-bold text-[#18181B] ${item.accent}`}
                  >
                    {item.num}
                  </span>
                  <h3 className="font-jakarta text-base font-extrabold tracking-tight text-[#18181B] sm:text-lg">
                    {item.question}
                  </h3>
                </div>

                <div className="flex w-full shrink-0 items-center gap-2.5 sm:w-auto">
                  <Link
                    href={item.pageHref}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#18181B] bg-[#18181B] px-4 py-2.5 font-monoLabel text-xs font-bold uppercase tracking-wider text-white transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#3B82F6] hover:bg-[#3B82F6] sm:flex-initial"
                  >
                    <span>{item.pageLabel}</span>
                    <MoveRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <a
                    href={item.contactHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#18181B]/20 bg-[#FAF8F3] px-4 py-2.5 font-monoLabel text-xs font-bold uppercase tracking-wider text-[#18181B] transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#18181B] hover:bg-[#D1FAE5] sm:flex-initial"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Contact</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FULL-WIDTH SHOWCASE STRIP ("Take a Peek at What We've Published") */}
      <section className="border-y border-[#18181B] bg-[#18181B] py-12 text-white md:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <p className="mb-1 font-script text-2xl text-[#F5C531]">
              from poetry collectives to national honours
            </p>
            <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Take a Peek at What We&apos;ve Published
            </h2>
            <p className="mx-auto mt-2 max-w-xl font-jakarta text-xs text-white/70 sm:text-sm">
              ISBN print anthologies, award-winning verse, and collector honour
              kits shipped to writers across India.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {SHOWCASE_BOOKS.map((book) => (
              <Link
                key={book.title}
                href={book.href}
                className="group flex flex-col border border-white/15 bg-white/5 p-2 transition-all motion-safe:hover:-translate-y-1 hover:border-[#F5C531]"
              >
                <div className="aspect-[2/3] w-full overflow-hidden bg-[#27272A]">
                  <img
                    src={book.image}
                    alt={book.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
                  />
                </div>
                <span className="mt-2.5 block font-monoLabel text-[9px] font-bold uppercase tracking-wider text-[#F5C531]">
                  {book.tag}
                </span>
                <span className="mt-0.5 line-clamp-1 font-jakarta text-xs font-bold text-white">
                  {book.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 4-STEP ALTERNATING TIMELINE BAND (Signature Sage-Mint Band) */}
      <section className="border-b border-[#18181B]/15 bg-[#D1FAE5] py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <p className="mb-1 font-script text-2xl text-[#18181B]/75">
              simple, transparent &amp; author-first
            </p>
            <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl md:text-4xl">
              The Process Just Got Interesting
            </h2>
          </div>

          {/* Desktop Alternating Horizontal Timeline */}
          <div className="hidden lg:block">
            {/* Top Row: Steps 1 & 3 */}
            <div className="grid grid-cols-4 gap-6 pb-4">
              {PROCESS_STEPS.map((item) => (
                <div key={item.step} className="flex flex-col justify-end">
                  {item.position === 'top' ? (
                    <div className="pr-2">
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
                  ) : null}
                </div>
              ))}
            </div>

            {/* Horizontal Timeline Axis with Milestone Dots */}
            <div className="relative my-2 grid h-12 grid-cols-4 items-center gap-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-[#18181B]/45"
              />
              {PROCESS_STEPS.map((item) => (
                <div key={item.step} className="relative flex h-full items-center pl-2">
                  <span
                    aria-hidden="true"
                    className={`absolute left-[14px] w-[2px] bg-[#18181B]/45 ${
                      item.position === 'top' ? 'top-0 h-1/2' : 'bottom-0 h-1/2'
                    }`}
                  />
                  <span className="relative z-10 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#18181B] bg-[#F5C531]" />
                </div>
              ))}
            </div>

            {/* Bottom Row: Steps 2 & 4 */}
            <div className="grid grid-cols-4 gap-6 pt-4">
              {PROCESS_STEPS.map((item) => (
                <div key={item.step}>
                  {item.position === 'bottom' ? (
                    <div className="pr-2">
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
                  ) : null}
                </div>
              ))}
            </div>
          </div>

          {/* Mobile / Tablet Vertical Timeline */}
          <ol className="space-y-6 border-l-2 border-[#18181B]/35 pl-6 lg:hidden">
            {PROCESS_STEPS.map((item) => (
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

      {/* 7. TESTIMONIALS CAROUSEL BAND ("Don't Just Take Our Word For It") */}
      <section className="border-y border-[#18181B] bg-[#18181B] py-14 text-white md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <p className="mb-1 font-script text-2xl text-[#F5C531]">
              real voices from our author family
            </p>
            <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Don&apos;t Just Take Our Word For It
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {activeQuotes.map((t) => (
              <figure
                key={t.author}
                className="flex flex-col border border-[#18181B] bg-[#FAF8F3] text-[#18181B] shadow-[5px_5px_0_0_rgba(245,197,49,0.25)]"
              >
                <blockquote className="flex-1 p-5 font-jakarta text-sm leading-relaxed text-[#18181B]/85 sm:p-6">
                  {t.quote}
                </blockquote>
                <figcaption className="border-t border-[#18181B]/15 bg-[#D1FAE5] px-5 py-3">
                  <p className="font-jakarta text-xs font-extrabold text-[#18181B]">
                    {t.author}
                  </p>
                  <p className="font-monoLabel text-[10px] uppercase tracking-wider text-[#18181B]/75">
                    {t.role}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Prev / Next Arrows */}
          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() =>
                setTestimonialPage(
                  (p) =>
                    (p - 1 + TESTIMONIAL_PAGES.length) %
                    TESTIMONIAL_PAGES.length
                )
              }
              aria-label="Previous testimonials"
              className="flex h-9 w-9 items-center justify-center border border-white/30 bg-white/10 text-white transition-colors hover:bg-[#F5C531] hover:text-[#18181B]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="font-monoLabel text-[10px] font-bold uppercase tracking-widest text-white/70">
              {testimonialPage + 1} / {TESTIMONIAL_PAGES.length}
            </span>
            <button
              type="button"
              onClick={() =>
                setTestimonialPage((p) => (p + 1) % TESTIMONIAL_PAGES.length)
              }
              aria-label="Next testimonials"
              className="flex h-9 w-9 items-center justify-center border border-white/30 bg-white/10 text-white transition-colors hover:bg-[#F5C531] hover:text-[#18181B]"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 8. COMMUNITY & WINNER GALLERY (2-Row Continuous Sliding Writer Reel) */}
      <section
        id="gallery"
        className="scroll-mt-20 overflow-hidden border-b border-[#18181B]/12 py-14 md:py-20"
      >
        <div className="mx-auto mb-8 max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <div>
              <p className="mb-1 font-script text-2xl text-[#52525B]">
                real authors, real books &amp; real honours
              </p>
              <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl md:text-4xl">
                Community &amp; Winner Gallery
              </h2>
              <p className="mt-1.5 max-w-xl font-jakarta text-sm text-[#52525B]">
                Moments captured across India as Inkfetish writers unbox their
                printed books, trophies, medals, and certificates.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setGalleryPaused((p) => !p)}
              aria-label={galleryPaused ? 'Play gallery reel' : 'Pause gallery reel'}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#18181B]/20 bg-white px-4 py-2.5 font-monoLabel text-xs font-bold uppercase tracking-wider text-[#18181B] shadow-xs transition-colors hover:border-[#18181B] hover:bg-[#F5C531]"
            >
              {galleryPaused ? (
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

        {/* Full-Width Sliding Proof Reel (1 sleek row on mobile, 2 rows on tablet/desktop) */}
        <div className="space-y-3">
          {/* Row 1: Right-to-Left */}
          <div className="w-full overflow-hidden">
            <div
              className="flex w-max gap-2.5 animate-scroll-left motion-reduce:[animation-play-state:paused] sm:gap-3"
              style={{
                animationPlayState: galleryPaused ? 'paused' : 'running',
              }}
            >
              {[...GALLERY_ROW_1, ...GALLERY_ROW_1].map((url, idx) => (
                <div
                  key={`r1-${idx}`}
                  className="h-36 shrink-0 overflow-hidden rounded-xl border border-[#18181B]/15 bg-white p-1 shadow-xs sm:h-60 md:h-72"
                >
                  <img
                    src={url}
                    alt="Inkfetish published author with printed book"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-auto rounded-lg object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Row 2: Left-to-Right (Hidden on small mobile to prevent visual clutter) */}
          <div className="hidden w-full overflow-hidden sm:block">
            <div
              className="flex w-max gap-3 animate-scroll-right motion-reduce:[animation-play-state:paused]"
              style={{
                animationPlayState: galleryPaused ? 'paused' : 'running',
              }}
            >
              {[...GALLERY_ROW_2, ...GALLERY_ROW_2].map((url, idx) => (
                <div
                  key={`r2-${idx}`}
                  className="h-56 shrink-0 overflow-hidden rounded-xl border border-[#18181B]/15 bg-white p-1 shadow-xs sm:h-60 md:h-72"
                >
                  <img
                    src={url}
                    alt="Inkfetish contest winner with certificate and medal"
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

      {/* 8B. OUR PREVIOUS WRITERS & WINNERS (3-IMAGE ONE-BY-ONE GALLERY) */}
      <PreviousWritersGallery bandClassName="border-b border-[#18181B]/12 bg-[#FAF8F3]/90 py-10 md:py-16" />

      {/* 9. WRITER SUPPORT SECTION */}
      <section
        id="support"
        className="scroll-mt-20 border-b border-[#18181B]/15 bg-[#D1FAE5] py-14 md:py-18"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <p className="mb-1 font-script text-2xl text-[#18181B]/75">
              friendly human help · mon–sat · 10 am – 7 pm ist
            </p>
            <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl md:text-4xl">
              Need Help? Writer Support Desk
            </h2>
            <p className="mx-auto mt-2 max-w-xl font-jakarta text-sm text-[#18181B]/80">
              Questions about contest entries, book shipping, certificates, or
              solo publishing? Reach our New Delhi support desk directly.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <a
              href="https://wa.me/919216681908?text=Hi%20Inkfetish%20Support%2C%20I%20need%20help%20regarding..."
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between border-2 border-[#18181B] bg-[#FAF8F3] p-6 shadow-[5px_5px_0_0_rgba(24,24,27,0.14)] transition-transform motion-safe:hover:-translate-y-1"
            >
              <div>
                <span className="mb-4 inline-flex h-10 w-10 items-center justify-center border border-[#18181B] bg-[#D1FAE5] text-[#18181B]">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#52525B]">
                  WHATSAPP DESK · FASTEST
                </p>
                <h3 className="mt-1 font-jakarta text-xl font-extrabold text-[#18181B]">
                  +91 92166 81908
                </h3>
                <p className="mt-2 font-jakarta text-xs leading-relaxed text-[#52525B]">
                  Message us directly for quick order status, submission help,
                  or publishing queries.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 font-monoLabel text-[11px] font-bold uppercase tracking-wider text-[#18181B] group-hover:text-[#3B82F6]">
                <span>CHAT ON WHATSAPP</span>
                <MoveRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>

            <a
              href="mailto:help@inkfetish.in"
              className="group flex flex-col justify-between border-2 border-[#18181B] bg-[#FAF8F3] p-6 shadow-[5px_5px_0_0_rgba(24,24,27,0.14)] transition-transform motion-safe:hover:-translate-y-1"
            >
              <div>
                <span className="mb-4 inline-flex h-10 w-10 items-center justify-center border border-[#18181B] bg-[#DBEAFE] text-[#18181B]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#52525B]">
                  OFFICIAL SUPPORT EMAIL
                </p>
                <h3 className="mt-1 font-jakarta text-xl font-extrabold text-[#18181B]">
                  help@inkfetish.in
                </h3>
                <p className="mt-2 font-jakarta text-xs leading-relaxed text-[#52525B]">
                  Send manuscripts, refund/order receipts, or detailed editorial
                  enquiries — replies in 2–4 hrs.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 font-monoLabel text-[11px] font-bold uppercase tracking-wider text-[#18181B] group-hover:text-[#3B82F6]">
                <span>EMAIL SUPPORT</span>
                <MoveRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>

            <Link
              href="/support"
              className="group flex flex-col justify-between border-2 border-[#18181B] bg-[#FAF8F3] p-6 shadow-[5px_5px_0_0_rgba(24,24,27,0.14)] transition-transform motion-safe:hover:-translate-y-1"
            >
              <div>
                <span className="mb-4 inline-flex h-10 w-10 items-center justify-center border border-[#18181B] bg-[#F5C531] text-[#18181B]">
                  <LifeBuoy className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#52525B]">
                  SELF-SERVICE HELP HUB
                </p>
                <h3 className="mt-1 font-jakarta text-xl font-extrabold text-[#18181B]">
                  Full Support Center
                </h3>
                <p className="mt-2 font-jakarta text-xs leading-relaxed text-[#52525B]">
                  Browse topic guides, shipping timelines, certificate lookup,
                  and grievance escalation.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 font-monoLabel text-[11px] font-bold uppercase tracking-wider text-[#18181B] group-hover:text-[#3B82F6]">
                <span>OPEN SUPPORT PAGE</span>
                <MoveRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 10. FREQUENTLY ASKED QUESTIONS (FAQ) SECTION */}
      <section
        id="faq"
        className="scroll-mt-20 border-b border-[#18181B]/12 py-14 md:py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="mb-1 font-script text-2xl text-[#52525B]">
                quick answers before you begin
              </p>
              <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl md:text-4xl">
                Frequently Asked{' '}
                <span className="text-[#FF5C8A]">Questions</span>
              </h2>
            </div>
            <Link
              href="/support"
              className="hidden rounded-xl border border-[#18181B]/25 bg-white px-4 py-2.5 font-monoLabel text-[11px] font-bold uppercase tracking-wider text-[#18181B] shadow-xs transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#18181B] hover:bg-[#F5C531] sm:inline-block"
            >
              MORE HELP →
            </Link>
          </div>

          <div className="divide-y divide-[#18181B] border-y border-[#18181B] bg-[#FAF8F3]/85">
            {HOME_FAQS.map((item) => {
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

      {/* 11. SAGE TICKER RIBBON */}
      <div className="border-y border-[#18181B]/15 bg-[#D1FAE5] py-2.5 text-center">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-1 px-4 font-monoLabel text-[10px] font-bold uppercase tracking-[0.2em] text-[#18181B]">
          <span>WRITERS DESERVE PRINT</span>
          <span aria-hidden="true" className="text-[#FF5C8A]">✦</span>
          <span>EVERY VOICE DESERVES A SPINE</span>
          <span aria-hidden="true" className="text-[#FF5C8A]">✦</span>
          <span>100% AUTHOR COPYRIGHT</span>
        </div>
      </div>

      {/* 9. SPLIT PITCH + CLEAN COVER MOSAIC (Zero Overlap) */}
      <section className="border-b border-[#18181B]/15 bg-[#FAF8F3]">
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12">
          {/* Left Pitch Column */}
          <div className="flex flex-col justify-center px-6 py-12 sm:px-10 lg:col-span-6 lg:py-16 lg:pr-14 xl:pr-20">
            <p className="mb-1 font-script text-2xl text-[#52525B]">
              ready when your manuscript is
            </p>
            <h2 className="mb-4 font-jakarta text-2xl font-extrabold leading-tight tracking-tight text-[#18181B] sm:text-3xl">
              If you have a manuscript waiting in drafts, it&apos;s time for a
              real print debut.
            </h2>
            <p className="mb-7 max-w-md font-jakarta text-sm leading-relaxed text-[#52525B]">
              Whether you want to publish a solo poetry book, join an upcoming
              ISBN anthology, or step onto our national contest stage — our
              editorial desk is ready to guide every step.
            </p>
            <div className="flex flex-col gap-3.5 sm:flex-row">
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#18181B] bg-[#18181B] px-6 py-3.5 font-monoLabel text-[13px] font-bold uppercase tracking-wider text-white shadow-[0_6px_18px_rgba(24,24,27,0.16)] transition-all motion-safe:hover:-translate-y-0.5 hover:bg-[#3B82F6] hover:border-[#3B82F6]"
              >
                <span>START PUBLISHING</span>
                <MoveRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/anthologies"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#18181B]/25 bg-[#F5C531] px-6 py-3.5 font-monoLabel text-[13px] font-bold uppercase tracking-wider text-[#18181B] shadow-xs transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#18181B] hover:bg-[#18181B] hover:text-white"
              >
                <span>EXPLORE ANTHOLOGIES</span>
              </Link>
            </div>
          </div>

          {/* Center Seal (Only on xl+ with generous clearance on both sides) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 z-20 hidden h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#18181B] bg-[#FF5C8A] text-center font-monoLabel text-[8px] font-bold uppercase leading-tight tracking-wider text-white shadow-[4px_4px_0_0_rgba(24,24,27,0.2)] xl:flex"
          >
            ESTD
            <br />
            2019
          </div>

          {/* Right Cover Mosaic (Balanced 2x3 Grid, Zero Clipping) */}
          <div className="border-t border-[#18181B]/15 bg-[#D1FAE5] px-6 py-10 sm:px-10 lg:col-span-6 lg:border-t-0 lg:border-l xl:pl-16">
            <div className="mx-auto grid max-w-md grid-cols-3 gap-3 sm:gap-4 lg:max-w-none">
              {MOSAIC_COVERS.map((src, idx) => (
                <div
                  key={`${src}-${idx}`}
                  className="overflow-hidden border border-[#18181B]/20 bg-white p-1 shadow-[3px_3px_0_0_rgba(24,24,27,0.12)]"
                >
                  <img
                    src={src}
                    alt="Inkfetish published edition"
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. CENTERED NEWSLETTER BOX ON PATTERNED BAND ("Join The Inklist") */}
      <section className="border-b border-[#18181B] bg-[#18181B] py-14 md:py-20">
        <div className="mx-auto max-w-xl px-4 sm:px-6">
          <div className="border-2 border-[#18181B] bg-[#FAF8F3] p-6 text-center shadow-[8px_8px_0_0_rgba(245,197,49,0.55)] sm:p-9">
            <p className="mb-1 font-script text-2xl text-[#52525B]">
              stay in the literary loop
            </p>
            <h2 className="mb-2 font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl">
              Want early access to contests &amp; anthologies?
            </h2>
            <p className="mx-auto mb-6 max-w-md font-jakarta text-xs leading-relaxed text-[#52525B] sm:text-sm">
              Join The Inklist for open anthology calls, contest launch dates,
              and publishing tips — straight to your inbox, zero spam.
            </p>

            {subscribed ? (
              <div className="inline-flex items-center gap-2 border border-[#18181B]/20 bg-[#D1FAE5] px-4 py-3 font-jakarta text-sm font-bold text-[#18181B]">
                <CheckCircle2 className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                <span>You&apos;re on The Inklist! Welcome aboard.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col gap-2.5 sm:flex-row"
              >
                <label htmlFor="home-inklist-name" className="sr-only">
                  Your name
                </label>
                <input
                  id="home-inklist-name"
                  type="text"
                  value={subName}
                  onChange={(e) => setSubName(e.target.value)}
                  placeholder="Name"
                  className="w-full border border-[#18181B]/30 bg-white px-3.5 py-2.5 font-jakarta text-xs text-[#18181B] placeholder:text-[#52525B]/60 focus:border-[#18181B] focus:outline-none sm:w-36"
                />
                <label htmlFor="home-inklist-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="home-inklist-email"
                  type="email"
                  required
                  value={subEmail}
                  onChange={(e) => setSubEmail(e.target.value)}
                  placeholder="Email address"
                  className="w-full flex-1 border border-[#18181B]/30 bg-white px-3.5 py-2.5 font-jakarta text-xs text-[#18181B] placeholder:text-[#52525B]/60 focus:border-[#18181B] focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-xl border border-[#18181B]/25 bg-[#D1FAE5] px-5 py-3 font-monoLabel text-xs font-bold uppercase tracking-wider text-[#18181B] shadow-xs transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#18181B] hover:bg-[#F5C531]"
                >
                  SIGN ME UP
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 11. FOLLOW US ON INSTAGRAM (2 Clean Cards: @ink.fetish & @inkfetishpublications) */}
      <section className="bg-[#D1FAE5]/70 py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <p className="mb-1 font-script text-2xl text-[#18181B]/75">
              stay connected with our community
            </p>
            <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl">
              Follow Us on Instagram
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              {
                handle: '@ink.fetish',
                name: 'Inkfetish Community',
                badge: 'WRITERS & POETRY · 2L+ COMMUNITY',
                desc: 'Daily poetry, quotes, community spotlights, and featured lines from writers across India.',
                href: 'https://www.instagram.com/ink.fetish/',
                accent: 'bg-[#FCE7F3]',
              },
              {
                handle: '@inkfetishpublications',
                name: 'Inkfetish Publications',
                badge: 'OFFICIAL PUBLISHING & CONTESTS',
                desc: 'Book launches, anthology announcements, contest winners, and official publishing updates.',
                href: 'https://www.instagram.com/inkfetishpublications/',
                accent: 'bg-[#FEF08A]',
              },
            ].map((ig) => (
              <a
                key={ig.handle}
                href={ig.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-[#18181B]/15 bg-white p-6 shadow-xs transition-all motion-safe:hover:-translate-y-1 hover:border-[#18181B]/40 hover:shadow-[0_12px_28px_rgba(24,24,27,0.1)]"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border border-[#18181B]/12 text-[#18181B] ${ig.accent}`}
                    >
                      <Instagram className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-lg bg-[#FAF8F3] px-2.5 py-1 font-monoLabel text-[9px] font-bold uppercase tracking-wider text-[#52525B]">
                      {ig.badge}
                    </span>
                  </div>

                  <h3 className="font-jakarta text-xl font-extrabold tracking-tight text-[#18181B]">
                    {ig.handle}
                  </h3>
                  <p className="mt-0.5 font-jakarta text-xs font-bold text-[#52525B]">
                    {ig.name}
                  </p>
                  <p className="mt-2.5 font-jakarta text-sm leading-relaxed text-[#52525B]">
                    {ig.desc}
                  </p>
                </div>

                <span className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#18181B] bg-[#18181B] px-5 py-2.5 self-start font-monoLabel text-xs font-bold uppercase tracking-wider text-white transition-colors group-hover:border-[#FF5C8A] group-hover:bg-[#FF5C8A]">
                  <span>FOLLOW {ig.handle}</span>
                  <MoveRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
