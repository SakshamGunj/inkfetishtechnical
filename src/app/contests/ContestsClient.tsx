'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { useScrollTracking } from '@/lib/analytics/scroll-tracker';
import {
  SelectionBox,
  WashiSticker,
} from '@/components/home/NotebookPrimitives';
import PreviousWritersGallery from '@/components/home/PreviousWritersGallery';
import {
  Trophy,
  MoveRight,
  Award,
  Flame,
  Archive,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Pause,
  Play,
  Sparkles,
  Star,
  Users,
  PackageCheck,
  ShieldCheck,
} from 'lucide-react';

const TRUST_WRITER_AVATARS = [
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775926450/WhatsApp_Image_2026-04-11_at_7.20.21_PM_1_-compressed_hgkckw.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775926445/WhatsApp_Image_2026-04-11_at_7.20.21_PM-compressed_fxtkcv.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897600/WhatsApp_Image_2026-04-09_at_2.59.25_PM-compressed_in2led.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897599/WhatsApp_Image_2026-04-09_at_2.53.04_PM-compressed_wsnhmu.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897599/WhatsApp_Image_2026-04-07_at_8.39.44_PM-compressed_ztxsge.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897598/WhatsApp_Image_2026-04-07_at_8.39.44_PM_2_-compressed_hfr0wv.webp',
];

const BANNER_SLIDES = [
  {
    badge: 'BENCHMARK 01 · NATIONAL TRACK RECORD',
    stat: '15+',
    title: '15+ Successful Writing Events',
    sub: 'National leagues, poetry festivals, literary summits & seasonal challenges hosted across India',
    image:
      'https://res.cloudinary.com/dde8ekuuu/image/upload/v1788291912/ChatGPT_Image_Sep_2_2026_01_13_09_AM_1_vb4vp2.png',
    alt: 'Inkfetish 15+ successful writing events banner',
  },
  {
    badge: 'BENCHMARK 02 · WRITER COMMUNITY',
    stat: '4,500+',
    title: '4,500+ Writers in Our Community',
    sub: 'Poets, storytellers, and debut authors writing, competing, and growing together',
    image:
      'https://res.cloudinary.com/dde8ekuuu/image/upload/v1777555292/La_Polentina_-_Joey_Guidone_spmmpb.jpg',
    alt: 'Inkfetish 4,500+ writers community banner',
  },
  {
    badge: 'BENCHMARK 03 · 100% HONOURED PAYOUTS',
    stat: '₹5.25 Lakh+',
    title: '₹5.25 Lakh+ in Prize Money Distributed',
    sub: 'Transparent cash pools honoured on time — MSME / Udyam & GST registered',
    image:
      'https://res.cloudinary.com/dde8ekuuu/image/upload/v1793560519/Screenshot_2026-11-02_at_12.37.24_AM_y0u0av.png',
    alt: 'Inkfetish ₹5.25 lakh+ prize money distributed banner',
  },
  {
    badge: 'BENCHMARK 04 · HALL OF HONOUR',
    stat: '220+',
    title: '220+ Writers Recognised & Rewarded',
    sub: 'Trophies, collector medals, cash honours & anthology features earned on pure merit',
    image:
      'https://res.cloudinary.com/dde8ekuuu/image/upload/v1793560517/Screenshot_2026-11-02_at_12.41.23_AM_g8yees.png',
    alt: 'Inkfetish 220+ writers recognised and rewarded banner',
  },
  {
    badge: 'BENCHMARK 05 · VERIFIABLE CREDENTIALS',
    stat: 'CERTIFIED',
    title: 'Certificates for Participants & Winners',
    sub: 'Official print & digital Certificates of Honour with lifetime verification links',
    image:
      'https://res.cloudinary.com/dde8ekuuu/image/upload/v1790489719/WhatsApp_Image_2026-05-06_at_10.47.39_PM_mxpvml.jpg',
    alt: 'Inkfetish certificates for participants and winners banner',
  },
  {
    badge: 'BENCHMARK 06 · NATIONWIDE FULFILMENT',
    stat: '98%+',
    title: '98%+ Successful Delivery of Physical Awards & Prizes',
    sub: 'Tracked nationwide shipping of sculpted trophies, medals, certificates & printed books',
    image:
      'https://res.cloudinary.com/dde8ekuuu/image/upload/v1793560521/Screenshot_2026-11-02_at_12.41.34_AM_a2hm5g.png',
    alt: 'Inkfetish 98%+ successful delivery of physical awards banner',
  },
];

type FilterTab = 'ongoing' | 'past';

interface ContestItem {
  id: string;
  status: FilterTab;
  statusLabel: string;
  badgeTone: 'mint' | 'yellow' | 'cream';
  title: string;
  prize: string;
  desc: string;
  image: string;
  imageAlt: string;
  cta: string;
  href: string;
}

const CONTESTS: ContestItem[] = [
  {
    id: 'gipc',
    status: 'ongoing',
    statusLabel: 'LIVE NOW · FREE ENTRY',
    badgeTone: 'mint',
    title: 'The Great Indian Free Poetry Challenge',
    prize:
      '100% Free Entry · Trophy or Cash Prize for Top 10 · Appreciation Letter for All',
    desc: 'A completely free poetry competition to showcase your voice and connect with our growing literary community. Top 10 poets win a trophy or cash prize, and every participant receives an appreciation letter. No entry fee — just your passion for poetry.',
    image:
      'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796151372/The_Great_Indian_Free_Poetry_Challenge_3_1_pqgddj.png',
    imageAlt: 'The Great Indian Free Poetry Challenge official banner',
    cta: 'ENTER FREE CHALLENGE',
    href: '/great-indian-poetry-challenge',
  },
  {
    id: 'iwl-vol-2',
    status: 'past',
    statusLabel: '2026 · COMPLETED',
    badgeTone: 'cream',
    title: 'Indian Writers League — Volume 2',
    prize: 'National League · Trophies, Medals & Kits',
    desc: 'Bigger stakes, sharper writing. Our flagship 2-stage national league returned for Volume 2 with expanded prize pools, collector medals, and print anthology features for standout Indian voices.',
    image:
      'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796151368/WhatsApp_Image_2026-09-07_at_6.14.17_PM_1_j07mjr.jpg',
    imageAlt: 'Indian Writers League Season 2 official banner',
    cta: 'VIEW AWARDS',
    href: '/awards',
  },
  {
    id: 'iwl-vol-1',
    status: 'past',
    statusLabel: '2026 · COMPLETED',
    badgeTone: 'cream',
    title: 'Indian Writers League — Volume 1',
    prize: '550+ Writers · ₹1,50,000 Paid',
    desc: 'Where India’s writers stepped up to compete on pure craft. Over 550 poets and storytellers joined our debut league for Golden Quill medals, winner kits, and transparent nationwide payouts.',
    image:
      'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796151365/WhatsApp_Image_2026-12-02_at_12.13.32_AM_1_yakcrn.jpg',
    imageAlt: 'Indian Writers League Season 1 official banner',
    cta: 'VIEW AWARDS',
    href: '/awards',
  },
  {
    id: 'poetry-fest-s2',
    status: 'past',
    statusLabel: '2026 · COMPLETED',
    badgeTone: 'cream',
    title: 'Poetry Festival — Season 2',
    prize: 'Top 200 in The Margins · Cash Prizes',
    desc: 'Poetry Festival Season 2 isn’t for everyone — it’s only for writers whose words actually hit. Raw, honest Indian poetry rewarded with trophies, cash prizes, and print publication in The Margins.',
    image:
      'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796151374/WhatsApp_Image_2026-05-12_at_9.16.11_PM_1_ixnoji.jpg',
    imageAlt: 'Poetry Festival Season 2 official banner',
    cta: 'SEE ANTHOLOGIES',
    href: '/anthologies',
  },
  {
    id: 'poetry-fest-s1',
    status: 'past',
    statusLabel: '2024 · COMPLETED',
    badgeTone: 'cream',
    title: 'Poetry Festival — Season 1',
    prize: '120+ Writers · ₹50,000 Paid',
    desc: 'The season that started it all — built for poets who write something that stays. Blind-judged on pure craft with 100% honoured payouts, trophies, and on-time certificates.',
    image:
      'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796151363/Vibrant_Poetry_Festival_Celebration_1_opfyue.png',
    imageAlt: 'Poetry Festival Season 1 official banner',
    cta: 'VIEW AWARDS',
    href: '/awards',
  },
  {
    id: 'bharat-writes-indep',
    status: 'past',
    statusLabel: '2025 · COMPLETED',
    badgeTone: 'cream',
    title: 'Bharat Writes — National Independence Day Poetry Contest',
    prize: 'Independence Week Special · Certificates & Medals',
    desc: 'A nation isn’t built by bricks alone — it’s built by the stories people tell and the courage they write. Our Independence Week tribute invited writers across India to let their pen speak for our freedom, our soldiers, our villages, and the Bharat we dream of.',
    image:
      'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796151370/Bharat_Writes_Poetry_Contest_Logo_1_oohltu.png',
    imageAlt: 'Bharat Writes National Independence Day Poetry Contest official banner',
    cta: 'VIEW CERTIFICATES',
    href: '/bharat-writes/certificate',
  },
  {
    id: 'authorverse-summit',
    status: 'past',
    statusLabel: '2025 · COMPLETED',
    badgeTone: 'cream',
    title: 'AuthorVerse Summit',
    prize: 'National Writers Summit · Live Honours',
    desc: 'Interactive national literary summit bringing together poets, debut novelists, and editors for live showcases, feedback, and honours.',
    image: '/images/bharat-pride-mockup.jpg',
    imageAlt: 'AuthorVerse Summit Certificate of Honour',
    cta: 'VIEW AWARDS',
    href: '/awards',
  },
  {
    id: 'sept-writing-contest',
    status: 'past',
    statusLabel: '2025 · COMPLETED',
    badgeTone: 'cream',
    title: 'September Writing Contest',
    prize: '230 Writers · ₹75,000 Paid',
    desc: 'Fed directly into our beloved anthology Petals & Scars, which sold 48 printed copies within its first 32 hours.',
    image: '/images/petals_scars_1.jpg',
    imageAlt: 'Petals and Scars printed anthology',
    cta: 'SEE ANTHOLOGIES',
    href: '/anthologies',
  },
  {
    id: 'national-poetry-contest',
    status: 'past',
    statusLabel: '2025 · COMPLETED',
    badgeTone: 'cream',
    title: 'National Poetry Contest',
    prize: 'Verified Certificates · Merit Awards',
    desc: 'Open-theme national poetry competition celebrating English and Hindi verse from emerging voices across 22+ Indian states.',
    image: '/images/great-indian-poetry-challenge.jpg',
    imageAlt: 'National Poetry Contest artwork',
    cta: 'VIEW AWARDS',
    href: '/awards',
  },
  {
    id: 'autumn-writing-contest',
    status: 'past',
    statusLabel: '2025 · COMPLETED',
    badgeTone: 'cream',
    title: 'Autumn Writing Contest',
    prize: 'Seasonal Honours · Editorial Spotlight',
    desc: 'Curated autumn showcase for evocative poetry and short prose exploring nostalgia, change, and human connection.',
    image: '/images/petals_scars_rose_1.jpg',
    imageAlt: 'Autumn Writing Contest edition',
    cta: 'VIEW AWARDS',
    href: '/awards',
  },
  {
    id: 'short-story-contest',
    status: 'past',
    statusLabel: '2025 · COMPLETED',
    badgeTone: 'cream',
    title: 'Short Story Contest',
    prize: 'Fiction Merit Pool · Print Feature',
    desc: 'Dedicated narrative fiction competition spotlighting gripping twists, memorable characters, and sharp contemporary Indian storytelling.',
    image: '/images/love-at-minus-one-cover.jpg',
    imageAlt: 'Short Story Contest edition',
    cta: 'SEE ANTHOLOGIES',
    href: '/anthologies',
  },
  {
    id: 'nov-writing-retreat',
    status: 'past',
    statusLabel: '2025 · COMPLETED',
    badgeTone: 'cream',
    title: 'November Writing Retreat',
    prize: 'Guided Sprint · Certificates & Kits',
    desc: 'Month-long creative writing retreat combining daily prompts, peer workshops, editorial critiques, and year-end honours.',
    image: '/images/petals_scars_rose_2.jpg',
    imageAlt: 'November Writing Retreat showcase',
    cta: 'VIEW AWARDS',
    href: '/awards',
  },
  {
    id: 'author-voice-2025',
    status: 'past',
    statusLabel: '2025 · COMPLETED',
    badgeTone: 'cream',
    title: 'Author Voice Writing Competition',
    prize: '255 Writers · ₹1,00,000 Paid',
    desc: 'Structured 2-stage competition with qualification rounds, finals, and personalised jury reports for participating writers.',
    image: '/images/iwl_kit.png',
    imageAlt: 'Author Voice literary competition kit',
    cta: 'VIEW AWARDS',
    href: '/awards',
  },
  {
    id: 'monsoon-literary-challenge',
    status: 'past',
    statusLabel: '2024 · COMPLETED',
    badgeTone: 'cream',
    title: 'Monsoon Literary Challenge',
    prize: 'Bilingual Verse · Hall of Fame',
    desc: 'Rain-soaked seasonal challenge uniting shayari, nazms, and English free verse with verified digital and print honours.',
    image: '/images/petals_scars_ornament.jpg',
    imageAlt: 'Monsoon Literary Challenge edition',
    cta: 'VIEW AWARDS',
    href: '/awards',
  },
  {
    id: 'winter-verse-showcase',
    status: 'past',
    statusLabel: '2024 · COMPLETED',
    badgeTone: 'cream',
    title: 'Winter Verse & Prose Showcase',
    prize: 'Year-End Finale · Collector Certificates',
    desc: 'Closing showcase of the 2024 calendar honouring standout poets and storytellers with community spotlights and keepsakes.',
    image: '/images/bharat-pride-mockup.jpg',
    imageAlt: 'Winter Verse and Prose Showcase certificate',
    cta: 'VIEW AWARDS',
    href: '/awards',
  },
];

const CONTEST_STEPS = [
  {
    step: 'Step 1',
    title: 'Register & Submit',
    position: 'top' as const,
    desc: 'Pick an active season and submit your original poetry or prose online in under 3 minutes.',
  },
  {
    step: 'Step 2',
    title: 'Blind Jury Review',
    position: 'bottom' as const,
    desc: 'Every entry is scored on originality, emotional depth, and craft — never follower counts.',
  },
  {
    step: 'Step 3',
    title: 'Transparent Results',
    position: 'top' as const,
    desc: 'Published on schedule with verifiable certificates, finalist lists, and Hall of Fame spotlights.',
  },
  {
    step: 'Step 4',
    title: 'Prizes & Physical Kits',
    position: 'bottom' as const,
    desc: 'Cash prizes transferred directly and sculpted medals, trophies, and books shipped across India.',
  },
];

const CONTEST_FAQS = [
  {
    num: '01',
    title: 'Who is eligible & what languages are accepted?',
    body: 'Writers aged 14+ across India (and Indian diaspora worldwide) can enter. Most seasons accept English and Hindi original poetry and short prose — check each contest card for exact word limits.',
  },
  {
    num: '02',
    title: 'Do I retain copyright to my submitted piece?',
    body: 'Yes — 100%. You always keep full ownership of your writing. Winning entries selected for a print anthology only grant Inkfetish non-exclusive permission to feature your work in that edition.',
  },
  {
    num: '03',
    title: 'How are cash prizes, medals, and certificates delivered?',
    body: 'Digital Certificates of Honour are issued with permanent verification links immediately on result day. Cash prizes are settled via UPI/bank transfer, and physical trophy/medal kits ship nationwide via tracked courier.',
  },
];

const PAYOUT_LEDGER = [
  {
    season: '01',
    name: 'Inkfetish Debut Poetry Festival',
    year: '2024',
    writers: '120+',
    pool: '₹50,000',
    status: '100% PAID',
  },
  {
    season: '02',
    name: 'Author Voice Writing Competition',
    year: '2025',
    writers: '255',
    pool: '₹1,00,000',
    status: '100% PAID',
  },
  {
    season: '03',
    name: 'September Writing Competition',
    year: '2025',
    writers: '230',
    pool: '₹75,000',
    status: '100% PAID',
  },
  {
    season: '04',
    name: 'Indian Writers League — Season 1',
    year: '2026',
    writers: '550+',
    pool: '₹1,50,000',
    status: '100% PAID',
  },
];

const WINNERS_TICKER_ROWS = [
  [
    { name: 'Vijay Tarachand Chaudhari', tag: "People's Choice 🥇" },
    { name: 'Saniya S', tag: "People's Choice 🥈" },
    { name: 'Sadiqua Jabeen', tag: "People's Choice 🥉" },
    { name: 'Mukundananda Nayak', tag: "People's Choice" },
    { name: 'Ram Beri', tag: "People's Choice" },
    { name: 'Anoop Shanker Madan', tag: "People's Choice" },
    { name: 'Manu Vaish', tag: "People's Choice" },
    { name: 'Pooja Shukla', tag: "People's Choice" },
    { name: 'Harsh Sule', tag: "People's Choice" },
    { name: 'Divya Iyer', tag: "People's Choice" },
  ],
  [
    { name: 'Bineet Dwivedy', tag: 'Indian Writers League' },
    { name: 'Asher Graves', tag: 'Indian Writers League' },
    { name: 'Sarah Wassim', tag: 'Indian Writers League' },
    { name: 'Gajjela Subhash', tag: 'Indian Writers League' },
    { name: 'Aayushi Nigam', tag: 'Indian Writers League' },
    { name: 'Sarfaraj Ahmad', tag: 'Indian Writers League' },
    { name: 'Rishita Kaur', tag: 'Indian Writers League' },
    { name: 'Abha Nagesh', tag: 'Indian Writers League' },
    { name: 'Tahira Shaikh', tag: 'Indian Writers League' },
    { name: 'Radha', tag: 'Indian Writers League' },
  ],
  [
    { name: 'Gayathri Nair C', tag: 'Poetry Festival' },
    { name: 'Monalisa Biswal', tag: 'Poetry Festival' },
    { name: 'Swarup Ghosh', tag: 'Poetry Festival' },
    { name: 'Salman Tamimi', tag: 'Poetry Festival' },
    { name: 'Shubham Pandey Radhey', tag: 'Poetry Festival' },
    { name: 'Karthik Sadagopal', tag: 'Poetry Festival' },
    { name: 'Sheetal Sanghvi', tag: 'Poetry Festival' },
    { name: 'Anjana Ragunath', tag: 'Poetry Festival' },
    { name: 'Rittik Bora', tag: 'September Contest' },
    { name: 'Jahnavi Muralidhar', tag: 'September Contest' },
  ],
];

const WINNERS_BY_CONTEST = [
  {
    id: 'iwl',
    label: 'Indian Writers League',
    season: 'Volume 1 & Volume 2 Honourees',
    ctaLabel: 'VIEW IWL HALL OF FAME',
    ctaHref: '/iwl/halloffamecontent',
    winners: [
      { name: 'Bineet Dwivedy', badge: 'IWL Honouree' },
      { name: 'Asher Graves', badge: 'IWL Honouree' },
      { name: 'Sarah Wassim', badge: 'IWL Honouree' },
      { name: 'Gajjela Subhash Chandrashekhar', badge: 'IWL Honouree' },
      { name: 'Aayushi Nigam', badge: 'IWL Honouree' },
      { name: 'Sarfaraj Ahmad', badge: 'IWL Honouree' },
      { name: 'Rishita Kaur', badge: 'IWL Honouree' },
      { name: 'Abha Nagesh', badge: 'IWL Honouree' },
    ],
  },
  {
    id: 'poetry-fest',
    label: 'Poetry Festival',
    season: 'Season 1 & Season 2 Hall of Fame',
    ctaLabel: 'EXPLORE POETRY EDITIONS',
    ctaHref: '/anthologies',
    winners: [
      { name: 'Gayathri Nair C', badge: 'Hall of Fame' },
      { name: 'Monalisa Biswal', badge: 'Hall of Fame' },
      { name: 'Swarup Ghosh', badge: 'Hall of Fame' },
      { name: 'Salman Tamimi', badge: 'Hall of Fame' },
      { name: 'Shubham Pandey Radhey', badge: 'Hall of Fame' },
      { name: 'Karthik Sadagopal', badge: 'Hall of Fame' },
      { name: 'Sheetal Sanghvi', badge: 'Hall of Fame' },
      { name: 'Anjana Ragunath', badge: 'Hall of Fame' },
    ],
  },
  {
    id: 'september',
    label: 'September Contest',
    season: 'Petals & Scars Anthology Class',
    ctaLabel: 'SEE ANTHOLOGY & AWARDS',
    ctaHref: '/awards',
    winners: [
      { name: 'Rittik Bora', badge: 'Certified Winner' },
      { name: 'Jahnavi Muralidhar', badge: 'Certified Winner' },
      { name: 'Prachala Anupmeya', badge: 'Merit Honouree' },
      { name: 'Ramanpreet', badge: 'Merit Honouree' },
      { name: 'Udit Pratap Singh', badge: 'Merit Honouree' },
      { name: 'Bhargavi Sonowal Kouli', badge: 'Merit Honouree' },
    ],
  },
  {
    id: 'bharat-writes',
    label: 'Bharat Writes',
    season: 'National Independence Day Contest',
    ctaLabel: 'VIEW BHARAT WRITES CERTIFICATES',
    ctaHref: '/bharat-writes/certificate',
    winners: [
      { name: 'Anoop Shanker Madan', badge: 'Certified Honouree' },
      { name: 'Manu Vaish', badge: 'Certified Honouree' },
      { name: 'Tahira Shaikh', badge: 'Certified Honouree' },
      { name: 'Radha', badge: 'Certified Honouree' },
      { name: 'Divya Iyer', badge: 'Certified Honouree' },
      { name: 'Pooja Shukla', badge: 'Certified Honouree' },
    ],
  },
];

const GALLERY_ROW_1 = [
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1776100331/WhatsApp_Image_2026-04-13_at_9.06.50_PM-compressed_f54p62.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074780/ypbbmtdcnvxzvcwzpnyu_wcbo2r.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1776100331/WhatsApp_Image_2026-04-13_at_9.06.50_PM_1_-compressed_bla9w8.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1776100331/WhatsApp_Image_2026-04-13_at_9.06.49_PM-compressed_krdg8g.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074778/wpbjmzc94im3gzne0mqg_rni5yw.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1776100330/WhatsApp_Image_2026-04-13_at_9.06.49_PM_1_-compressed_ylopb7.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074776/h5tem2olvtadqsg879rn_abrooc.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1776100330/WhatsApp_Image_2026-04-13_at_9.06.50_PM_2_-compressed_nrkzf4.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1776100330/WhatsApp_Image_2026-04-13_at_8.12.24_PM-compressed_skr10b.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074762/cwphxbiwsmqxqw0c2ych_j9sxef.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775926450/WhatsApp_Image_2026-04-11_at_7.20.21_PM_1_-compressed_hgkckw.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074758/dpqv5jptmtgzffmlcdxm_qjnlz2.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775926445/WhatsApp_Image_2026-04-11_at_7.20.21_PM-compressed_fxtkcv.webp',
];

const GALLERY_ROW_2 = [
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897600/WhatsApp_Image_2026-04-09_at_2.59.25_PM-compressed_in2led.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897599/WhatsApp_Image_2026-04-09_at_2.53.04_PM-compressed_wsnhmu.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074779/kjz1kupw8bcguf8zyljh_fsybmu.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897599/WhatsApp_Image_2026-04-07_at_8.39.44_PM-compressed_ztxsge.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074778/rgvixl7qa3sbhsnwoey2_yf60xj.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897598/WhatsApp_Image_2026-04-07_at_8.39.44_PM_2_-compressed_hfr0wv.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897598/WhatsApp_Image_2026-04-07_at_8.39.44_PM_1_-compressed_gjnlck.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074776/fsuoadfm7ilholq1wnfi_yzexyh.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897597/WhatsApp_Image_2026-04-04_at_12.20.06_PM_1_-compressed_lrqjv2.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074756/cfp0qmflwa2tyyohgn7k_qexays.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897597/WhatsApp_Image_2026-04-03_at_10.52.05_AM_2_-compressed_m2qlui.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1796074754/c0w9hczpz3lvilypim0k_xozmwm.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/v1775897597/WhatsApp_Image_2026-04-03_at_10.52.05_AM_1_-compressed_uphqxg.webp',
];

export default function ContestsClient() {
  useScrollTracking('/contests');
  const [showPastSection, setShowPastSection] = useState(false);
  const [showAllPast, setShowAllPast] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [galleryPaused, setGalleryPaused] = useState(false);
  const [winnersPaused, setWinnersPaused] = useState(false);
  const [selectedWinnerContest, setSelectedWinnerContest] = useState<string>(
    WINNERS_BY_CONTEST[0].id
  );
  const [openFaq, setOpenFaq] = useState<string | null>('01');

  useEffect(() => {
    if (isPaused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % BANNER_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentSlide = BANNER_SLIDES[activeSlide];
  const ongoingContests = CONTESTS.filter((c) => c.status === 'ongoing');
  const pastContests = CONTESTS.filter((c) => c.status === 'past');
  const visiblePastContests = showAllPast
    ? pastContests
    : pastContests.slice(0, 6);
  const activeWinnerGroup =
    WINNERS_BY_CONTEST.find((g) => g.id === selectedWinnerContest) ||
    WINNERS_BY_CONTEST[0];

  return (
    <div className="notebook-paper min-h-screen overflow-x-clip font-jakarta text-[#18181B] selection:bg-[#F5C531] selection:text-[#18181B]">
      <Navbar />

      <main>
        {/* 1. TOP RATING RIBBON BELOW NAVBAR (Matches Home) */}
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

        {/* 2. COMPACT BANNER SLIDESHOW (NO CTA) + 2-COLUMN EDITORIAL HERO */}
        <section className="py-8 md:py-12">
          <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
            {/* Compact Wide Banner Slideshow */}
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label="Featured contests banner slideshow"
              className="relative h-[180px] overflow-hidden rounded-2xl border border-[#18181B]/15 bg-[#161618] text-white shadow-[0_12px_30px_rgba(24,24,27,0.12)] sm:h-[210px] md:h-[235px]"
            >
              <img
                key={currentSlide.image}
                src={currentSlide.image}
                alt={currentSlide.alt}
                fetchPriority="high"
                className="h-full w-full object-cover object-center opacity-40 transition-opacity duration-500"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/45" />

              <div className="absolute inset-0 flex flex-col justify-between p-4 sm:p-6 md:p-8">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block rounded-md bg-[#F5C531] px-2.5 py-0.5 font-monoLabel text-[9px] font-bold uppercase tracking-[0.16em] text-[#18181B] sm:text-[10px]">
                    {currentSlide.badge}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveSlide(
                          (prev) =>
                            (prev - 1 + BANNER_SLIDES.length) %
                            BANNER_SLIDES.length
                        )
                      }
                      aria-label="Previous slide"
                      className="flex h-7 w-7 items-center justify-center border border-white/25 bg-black/40 text-white backdrop-blur-xs transition-colors hover:bg-[#F5C531] hover:text-[#18181B]"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsPaused((p) => !p)}
                      aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
                      className="flex h-7 w-7 items-center justify-center border border-white/25 bg-black/40 text-white backdrop-blur-xs transition-colors hover:bg-[#F5C531] hover:text-[#18181B]"
                    >
                      {isPaused ? (
                        <Play className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <Pause className="h-3 w-3" aria-hidden="true" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveSlide((prev) => (prev + 1) % BANNER_SLIDES.length)
                      }
                      aria-label="Next slide"
                      className="flex h-7 w-7 items-center justify-center border border-white/25 bg-black/40 text-white backdrop-blur-xs transition-colors hover:bg-[#F5C531] hover:text-[#18181B]"
                    >
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="max-w-2xl pb-3 sm:pb-2">
                  <h2 className="font-jakarta text-lg font-extrabold leading-tight tracking-tight text-white sm:text-2xl md:text-3xl">
                    {currentSlide.title}
                  </h2>
                  <p className="mt-1 line-clamp-1 font-jakarta text-xs text-white/80 sm:text-sm">
                    {currentSlide.sub}
                  </p>
                </div>
              </div>

              <div className="absolute bottom-2.5 left-1/2 flex -translate-x-1/2 items-center gap-1.5">
                {BANNER_SLIDES.map((s, idx) => (
                  <button
                    key={s.title}
                    type="button"
                    aria-label={`Go to slide ${idx + 1}: ${s.title}`}
                    onClick={() => setActiveSlide(idx)}
                    className={`h-1.5 transition-all ${
                      idx === activeSlide
                        ? 'w-6 bg-[#F5C531]'
                        : 'w-2 bg-white/40 hover:bg-white/75'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* 2-Column Editorial Hero (Mobile: Trophy Image Below Brand Box; Desktop: 2-Column) */}
            <div className="grid grid-cols-1 gap-y-6 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-0">
              {/* Top-Left: Eyebrow + WRITING CONTESTS */}
              <div className="text-center lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:self-end lg:text-left">
                <p className="mb-2 font-script text-2xl text-[#52525B] sm:text-3xl">
                  where indian writers compete
                </p>

                <div className="flex justify-center lg:mb-5 lg:justify-start">
                  <SelectionBox className="bg-[#FAF8F3]/85">
                    <h1 className="px-3.5 py-1 font-pixel text-4xl font-normal uppercase leading-none tracking-[0.04em] text-[#18181B] sm:text-5xl">
                      WRITING CONTESTS
                    </h1>
                  </SelectionBox>
                </div>
              </div>

              {/* Hero Illustration (Mobile: Below WRITING CONTESTS; Desktop: Right Column) */}
              <div className="lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:self-center">
                <div className="mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none">
                  <img
                    src="https://res.cloudinary.com/dde8ekuuu/image/upload/v1796073455/Writing_Contest_Trophy_Illustration_1_rcinqy.png"
                    alt="Inkfetish Writing Contest trophy illustration"
                    className="mx-auto block h-auto w-full object-contain"
                  />
                </div>
              </div>

              {/* Bottom-Left: Pitch, Trusted Strip & Buttons */}
              <div className="text-center lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:self-start lg:text-left">
                <p className="mx-auto mb-5 max-w-lg font-jakarta text-sm leading-relaxed text-[#52525B] sm:text-base lg:mx-0">
                  Real cash prizes, physical medals, and blind merit judging —
                  all under one roof. Enter our live free poetry challenge or
                  inspect our verified past payouts below.
                </p>

                {/* Trusted by 3,900+ Writers Avatar Strip */}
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
                    href="#contest-arena"
                    onClick={() => setShowPastSection(false)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#18181B] bg-[#18181B] px-6 py-3.5 font-monoLabel text-[13px] font-bold uppercase tracking-wider text-white shadow-[0_6px_18px_rgba(24,24,27,0.18)] transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#3B82F6] hover:bg-[#3B82F6] sm:w-auto"
                  >
                    <Flame className="h-4 w-4 text-[#F5C531]" aria-hidden="true" />
                    <span>VIEW ONGOING</span>
                    <MoveRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#payout-ledger"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#18181B]/25 bg-[#D1FAE5] px-6 py-3.5 font-monoLabel text-[13px] font-bold uppercase tracking-wider text-[#18181B] shadow-[0_4px_14px_rgba(24,24,27,0.08)] transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#18181B] hover:bg-[#F5C531] sm:w-auto"
                  >
                    <Trophy className="h-4 w-4" aria-hidden="true" />
                    <span>PAYOUT LEDGER</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2B. VERIFIED BENCHMARK STRIP (Directly Below Hero) */}
        <section
          aria-label="Inkfetish Contest Benchmarks"
          className="border-t border-[#18181B]/10 bg-[#F7E8B5]/65 py-6 md:py-10"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-3 gap-2 sm:gap-4">
              {[
                {
                  icon: Users,
                  iconBg: 'bg-[#DBEAFE]',
                  stat: '4,500+',
                  label: 'Writers in our community',
                  mobileLabel: 'Writers',
                  sub: 'Poets & storytellers across India',
                },
                {
                  icon: Trophy,
                  iconBg: 'bg-[#FEF08A]',
                  stat: '₹5.25L+',
                  label: 'In prize money distributed',
                  mobileLabel: 'Prizes Paid',
                  sub: 'Honoured transparently on schedule',
                },
                {
                  icon: PackageCheck,
                  iconBg: 'bg-[#D1FAE5]',
                  stat: '98%+',
                  label: 'Successful delivery of physical awards & prizes',
                  mobileLabel: 'Delivered',
                  sub: 'Trophies, medals & kits shipped nationwide',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.stat}
                    className="flex flex-col items-center rounded-xl border border-[#18181B]/12 bg-white px-2.5 py-3 text-center shadow-xs sm:flex-row sm:items-start sm:gap-4 sm:rounded-2xl sm:px-5 sm:py-5 sm:text-left"
                  >
                    <span
                      className={`mb-1.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#18181B]/12 text-[#18181B] sm:mb-0 sm:h-11 sm:w-11 sm:rounded-xl ${item.iconBg}`}
                    >
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-jakarta text-lg font-extrabold leading-none tracking-tight text-[#18181B] sm:text-3xl">
                        {item.stat}
                      </p>
                      <p className="mt-1 font-jakarta text-[11px] font-bold leading-tight text-[#18181B] sm:hidden">
                        {item.mobileLabel}
                      </p>
                      <p className="mt-1.5 hidden font-jakarta text-xs font-bold leading-snug text-[#18181B] sm:block sm:text-sm">
                        {item.label}
                      </p>
                      <p className="mt-0.5 hidden font-jakarta text-[11px] text-[#52525B] sm:block">
                        {item.sub}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Official MSME / Udyam & GST Registration Trust Strip */}
            <div className="mt-4 flex flex-col items-start justify-between gap-3 rounded-2xl border border-[#18181B]/12 bg-white px-5 py-4 shadow-xs sm:flex-row sm:items-center">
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

        {/* 2C. 2-ROW SLIDING WRITER & WINNER PROOF REEL (Directly Below Benchmarks) */}
        <section
          aria-label="Writers and Winners Sliding Proof Reel"
          className="overflow-hidden border-t border-[#18181B]/10 bg-[#FAF8F3] py-10 md:py-12"
        >
          <div className="mx-auto mb-5 max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
              <div>
                <p className="font-script text-xl text-[#52525B]">
                  real winners · real medals · real books
                </p>
                <h2 className="font-jakarta text-xl font-extrabold tracking-tight text-[#18181B] sm:text-2xl">
                  Captured Across India
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setGalleryPaused((p) => !p)}
                aria-label={galleryPaused ? 'Play gallery reel' : 'Pause gallery reel'}
                className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#18181B]/20 bg-white px-4 py-2 font-monoLabel text-xs font-bold uppercase tracking-wider text-[#18181B] shadow-xs transition-colors hover:border-[#18181B] hover:bg-[#F5C531]"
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

          <div className="space-y-3">
            <div className="w-full overflow-hidden">
              <div
                className="flex w-max gap-2.5 animate-scroll-left motion-reduce:[animation-play-state:paused] sm:gap-3"
                style={{
                  animationPlayState: galleryPaused ? 'paused' : 'running',
                }}
              >
                {[...GALLERY_ROW_1, ...GALLERY_ROW_1].map((url, idx) => (
                  <div
                    key={`top-cr1-${idx}`}
                    className="h-36 shrink-0 overflow-hidden rounded-xl border border-[#18181B]/15 bg-white p-1 shadow-xs sm:h-60 md:h-72"
                  >
                    <img
                      src={url}
                      alt="Inkfetish contest winner with medal and certificate"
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
                  animationPlayState: galleryPaused ? 'paused' : 'running',
                }}
              >
                {[...GALLERY_ROW_2, ...GALLERY_ROW_2].map((url, idx) => (
                  <div
                    key={`top-cr2-${idx}`}
                    className="h-56 shrink-0 overflow-hidden rounded-xl border border-[#18181B]/15 bg-white p-1 shadow-xs sm:h-60 md:h-72"
                  >
                    <img
                      src={url}
                      alt="Inkfetish published writer holding printed edition"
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

        {/* 3. TABBED CONTEST DIRECTORY */}
        <section id="contest-arena" className="scroll-mt-20 border-t border-[#18181B]/12 py-12 md:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col items-start justify-between gap-5 border-b border-[#18181B]/12 pb-5 sm:flex-row sm:items-end">
              <div>
                <p className="mb-1 font-script text-2xl text-[#52525B]">
                  explore by season
                </p>
                <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl">
                  Contest Directory
                </h2>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href="#contest-arena"
                  onClick={() => setShowPastSection(false)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-5 py-3 font-monoLabel text-xs font-bold uppercase tracking-wider transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] ${
                    !showPastSection
                      ? 'border-[#18181B] bg-[#F5C531] text-[#18181B] shadow-sm'
                      : 'border-[#18181B]/20 bg-white text-[#52525B] hover:border-[#18181B] hover:text-[#18181B]'
                  }`}
                >
                  <Flame className="h-4 w-4" aria-hidden="true" />
                  <span>ONGOING CONTEST ({ongoingContests.length})</span>
                </a>

                <button
                  type="button"
                  aria-expanded={showPastSection}
                  aria-controls="past-contests-panel"
                  onClick={() => setShowPastSection((prev) => !prev)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-5 py-3 font-monoLabel text-xs font-bold uppercase tracking-wider transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] ${
                    showPastSection
                      ? 'border-[#18181B] bg-[#F5C531] text-[#18181B] shadow-sm'
                      : 'border-[#18181B]/20 bg-white text-[#52525B] hover:border-[#18181B] hover:text-[#18181B]'
                  }`}
                >
                  <Archive className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {showPastSection
                      ? `HIDE PAST CONTESTS (${pastContests.length})`
                      : `SHOW PAST CONTESTS (${pastContests.length})`}
                  </span>
                </button>
              </div>
            </div>

            {/* Ongoing Contest Spotlight (Always Visible — 16:9 YouTube Thumbnail Zero-Cut Frame) */}
            <div className="space-y-6">
              {ongoingContests.map((contest) => (
                <article
                  key={contest.id}
                  className="grid grid-cols-1 items-center overflow-hidden rounded-2xl border border-[#18181B]/12 bg-white shadow-sm lg:grid-cols-12"
                >
                  <div className="border-b border-[#18181B]/10 bg-[#FAF8F3] p-3 sm:p-4 lg:col-span-6 lg:border-r lg:border-b-0">
                    <div className="aspect-video w-full overflow-hidden rounded-xl bg-[#18181B]">
                      <img
                        src={contest.image}
                        alt={contest.imageAlt}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-6">
                    <div className="mb-3">
                      <WashiSticker tone={contest.badgeTone}>
                        {contest.statusLabel}
                      </WashiSticker>
                    </div>
                    <h3 className="mb-1.5 font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl">
                      {contest.title}
                    </h3>
                    <p className="mb-4 font-monoLabel text-[11px] font-bold uppercase tracking-wider text-[#3B82F6]">
                      {contest.prize}
                    </p>
                    <p className="mb-6 max-w-xl font-jakarta text-sm leading-relaxed text-[#52525B] sm:text-base">
                      {contest.desc}
                    </p>
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                      <Link
                        href={contest.href}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#18181B] bg-[#18181B] px-6 py-3.5 font-monoLabel text-[13px] font-bold uppercase tracking-wider text-white shadow-[0_6px_18px_rgba(24,24,27,0.18)] transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#3B82F6] hover:bg-[#3B82F6]"
                      >
                        <span>{contest.cta}</span>
                        <MoveRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Expandable Past Contests Tab Bar Directly Below Ongoing Contest */}
            <div className="mt-8">
              <button
                type="button"
                aria-expanded={showPastSection}
                aria-controls="past-contests-panel"
                onClick={() => setShowPastSection((prev) => !prev)}
                className={`flex w-full items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] sm:px-6 ${
                  showPastSection
                    ? 'border-[#18181B] bg-[#F5C531] text-[#18181B] shadow-sm'
                    : 'border-[#18181B]/15 bg-white text-[#18181B] shadow-xs hover:border-[#18181B]/35 hover:bg-[#D1FAE5]'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Archive className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    <span className="block font-jakarta text-base font-extrabold tracking-tight sm:text-lg">
                      {showPastSection
                        ? `Past Contests Archive (${pastContests.length})`
                        : `Show Past Contests (${pastContests.length})`}
                    </span>
                    <span className="block font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#18181B]/70">
                      Indian Writers League · Poetry Festival · Bharat Writes &amp; more
                    </span>
                  </span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-1.5 font-monoLabel text-[11px] font-bold uppercase tracking-wider">
                  <span className="hidden sm:inline">
                    {showPastSection ? 'HIDE' : 'EXPAND'}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 motion-safe:transition-transform ${
                      showPastSection ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </span>
              </button>

              {showPastSection && (
                <div id="past-contests-panel" className="mt-6">
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {visiblePastContests.map((contest) => (
                      <article
                        key={contest.id}
                        className="flex flex-col overflow-hidden rounded-2xl border border-[#18181B]/12 bg-white shadow-xs transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#18181B]/30 hover:shadow-sm"
                      >
                        <div className="aspect-video w-full overflow-hidden border-b border-[#18181B]/10 bg-[#18181B]">
                          <img
                            src={contest.image}
                            alt={contest.imageAlt}
                            loading="lazy"
                            className="h-full w-full object-contain"
                          />
                        </div>

                        <div className="flex flex-1 flex-col p-5 sm:p-6">
                          <div className="mb-3">
                            <WashiSticker tone={contest.badgeTone}>
                              {contest.statusLabel}
                            </WashiSticker>
                          </div>

                          <h3 className="mb-1 font-jakarta text-xl font-extrabold tracking-tight text-[#18181B]">
                            {contest.title}
                          </h3>
                          <p className="mb-3 font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#3B82F6]">
                            {contest.prize}
                          </p>
                          <p className="mb-6 flex-grow font-jakarta text-sm leading-relaxed text-[#52525B]">
                            {contest.desc}
                          </p>

                          <Link
                            href={contest.href}
                            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#18181B]/25 bg-[#FAF8F3] px-5 py-3 font-monoLabel text-xs font-bold uppercase tracking-wider text-[#18181B] shadow-xs transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#18181B] hover:bg-[#F5C531]"
                          >
                            <span>{contest.cta}</span>
                            <MoveRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </div>
                      </article>
                    ))}
                  </div>

                  {pastContests.length > 6 && (
                    <div className="mt-8 flex justify-center">
                      <button
                        type="button"
                        onClick={() => setShowAllPast((prev) => !prev)}
                        className="inline-flex items-center gap-2 rounded-xl border border-[#18181B]/25 bg-[#D1FAE5] px-6 py-3.5 font-monoLabel text-[13px] font-bold uppercase tracking-wider text-[#18181B] shadow-sm transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#18181B] hover:bg-[#F5C531]"
                      >
                        <span>
                          {showAllPast
                            ? 'SHOW FEWER PAST CONTESTS'
                            : `EXPAND ALL ${pastContests.length} PAST CONTESTS`}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 motion-safe:transition-transform ${
                            showAllPast ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 4. 4-STEP ALTERNATING SAGE TIMELINE (Matches Home) */}
        <section className="border-y border-[#18181B]/15 bg-[#D1FAE5] py-14 md:py-18">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 text-center">
              <p className="mb-1 font-script text-2xl text-[#18181B]/75">
                fair, merit-first &amp; transparent
              </p>
              <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl">
                How Our Contests Work
              </h2>
            </div>

            <div className="hidden lg:block">
              <div className="grid grid-cols-4 gap-6 pb-4">
                {CONTEST_STEPS.map((item) => (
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

              <div className="relative my-2 grid h-12 grid-cols-4 items-center gap-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-[#18181B]/45"
                />
                {CONTEST_STEPS.map((item) => (
                  <div key={item.step} className="relative flex h-full items-center pl-2">
                    <span
                      aria-hidden="true"
                      className={`absolute left-[14px] w-[2px] bg-[#18181B]/45 ${
                        item.position === 'top' ? 'top-0 h-1/2' : 'bottom-0 h-1/2'
                      }`}
                    />
                    <span className="relative z-10 flex h-3.5 w-3.5 rounded-full border-2 border-[#18181B] bg-[#F5C531]" />
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-4 gap-6 pt-4">
                {CONTEST_STEPS.map((item) => (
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

            <ol className="space-y-6 border-l-2 border-[#18181B]/35 pl-6 lg:hidden">
              {CONTEST_STEPS.map((item) => (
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

        {/* 5. DARK INK PAYOUT LEDGER BAND (Matches Home Contrast Rhythm) */}
        <section id="payout-ledger" className="scroll-mt-20 border-b border-[#18181B] bg-[#18181B] py-14 text-white md:py-18">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="mb-1 font-script text-2xl text-[#F5C531]">
                  transparent track record
                </p>
                <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  Public Payout Ledger
                </h2>
              </div>
              <Link
                href="/awards"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-2.5 font-monoLabel text-xs font-bold uppercase tracking-wider text-white transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#F5C531] hover:bg-[#F5C531] hover:text-[#18181B]"
              >
                <Award className="h-4 w-4" aria-hidden="true" />
                <span>VIEW WRITER AWARDS</span>
              </Link>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-[#18181B] bg-[#FAF8F3] text-[#18181B] shadow-[0_14px_34px_rgba(0,0,0,0.28)]">
              <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#18181B]/15 bg-white font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#52525B]">
                    <th className="p-3.5">#</th>
                    <th className="p-3.5">Competition</th>
                    <th className="p-3.5">Year</th>
                    <th className="p-3.5">Writers</th>
                    <th className="p-3.5">Prize Pool</th>
                    <th className="p-3.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#18181B]/10">
                  {PAYOUT_LEDGER.map((row) => (
                    <tr key={row.season} className="hover:bg-white/70">
                      <td className="p-3.5 font-monoLabel text-xs text-[#52525B]">
                        {row.season}
                      </td>
                      <td className="p-3.5 font-jakarta font-bold text-[#18181B]">
                        {row.name}
                      </td>
                      <td className="p-3.5 font-monoLabel text-xs text-[#52525B]">
                        {row.year}
                      </td>
                      <td className="p-3.5 font-jakarta font-semibold text-[#18181B]">
                        {row.writers}
                      </td>
                      <td className="p-3.5 font-jakarta font-extrabold text-[#18181B]">
                        {row.pool}
                      </td>
                      <td className="p-3.5">
                        <span className="inline-block bg-[#D1FAE5] px-2 py-0.5 font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#18181B]">
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t border-[#18181B]/20 bg-[#F5C531] font-jakarta font-extrabold text-[#18181B]">
                    <td className="p-3.5 font-monoLabel text-[10px] uppercase" colSpan={3}>
                      CUMULATIVE TOTAL (ALL SEASONS &amp; AWARDS)
                    </td>
                    <td className="p-3.5">1,155+</td>
                    <td className="p-3.5">₹5,75,000+</td>
                    <td className="p-3.5 font-monoLabel text-[10px] uppercase">
                      100% HONOURED
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </section>

        {/* 5B. OUR PAST WINNERS — 3-ROW SLIDING NAME TICKER + WINNERS BY CONTEST */}
        <section
          id="past-winners"
          className="scroll-mt-20 overflow-hidden border-b border-[#18181B]/12 bg-[#FAF8F3] py-14 md:py-18"
        >
          <div className="mx-auto mb-8 max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
              <div>
                <p className="mb-1 font-script text-2xl text-[#52525B]">
                  celebrating our verified champions
                </p>
                <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl">
                  Our Past Winners
                </h2>
                <p className="mt-1 max-w-xl font-jakarta text-sm text-[#52525B]">
                  Hundreds of poets and storytellers honoured across our
                  national seasons — browse the live name wall or filter winners
                  by contest below.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setWinnersPaused((p) => !p)}
                aria-label={
                  winnersPaused
                    ? 'Play winners ticker'
                    : 'Pause winners ticker'
                }
                className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#18181B]/20 bg-white px-4 py-2.5 font-monoLabel text-xs font-bold uppercase tracking-wider text-[#18181B] shadow-xs transition-colors hover:border-[#18181B] hover:bg-[#F5C531]"
              >
                {winnersPaused ? (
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

          {/* 3 Compact Sliding Winner Name Rows */}
          <div className="space-y-2.5">
            {WINNERS_TICKER_ROWS.map((row, rowIdx) => (
              <div key={rowIdx} className="w-full overflow-hidden">
                <div
                  className={`flex w-max gap-2.5 motion-reduce:[animation-play-state:paused] ${
                    rowIdx % 2 === 0
                      ? 'animate-scroll-left'
                      : 'animate-scroll-right'
                  }`}
                  style={{
                    animationPlayState: winnersPaused ? 'paused' : 'running',
                  }}
                >
                  {[...row, ...row].map((w, idx) => (
                    <span
                      key={`${rowIdx}-${w.name}-${idx}`}
                      className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#18181B]/12 bg-white px-4 py-2 shadow-xs"
                    >
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 rounded-full ${
                          rowIdx === 0
                            ? 'bg-[#F5C531]'
                            : rowIdx === 1
                            ? 'bg-[#10B981]'
                            : 'bg-[#FF5C8A]'
                        }`}
                      />
                      <span className="font-jakarta text-xs font-extrabold text-[#18181B]">
                        {w.name}
                      </span>
                      <span className="rounded-full bg-[#FAF8F3] px-2 py-0.5 font-monoLabel text-[9px] font-bold uppercase tracking-wider text-[#52525B]">
                        {w.tag}
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* See Winners by Contest — Filter Buttons + Roster Card */}
          <div className="mx-auto mt-10 max-w-6xl px-4 sm:px-6 lg:px-8">
            <p className="mb-3 text-center font-monoLabel text-[10px] font-bold uppercase tracking-[0.18em] text-[#52525B]">
              See Winners by Contest
            </p>
            <div
              role="tablist"
              aria-label="Filter winners by contest"
              className="mb-6 flex flex-wrap items-center justify-center gap-2"
            >
              {WINNERS_BY_CONTEST.map((group) => {
                const active = selectedWinnerContest === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedWinnerContest(group.id)}
                    className={`rounded-xl border px-4 py-2.5 font-jakarta text-xs font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] ${
                      active
                        ? 'border-[#18181B] bg-[#18181B] text-white shadow-sm'
                        : 'border-[#18181B]/15 bg-white text-[#18181B] hover:border-[#18181B] hover:bg-[#F5C531]'
                    }`}
                  >
                    {group.label}
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl border border-[#18181B]/12 bg-white p-5 shadow-xs sm:p-7">
              <div className="mb-5 flex flex-col items-start justify-between gap-3 border-b border-[#18181B]/10 pb-4 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-jakarta text-lg font-extrabold text-[#18181B] sm:text-xl">
                    {activeWinnerGroup.label}
                  </h3>
                  <p className="font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#52525B]">
                    {activeWinnerGroup.season}
                  </p>
                </div>
                <Link
                  href={activeWinnerGroup.ctaHref}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#18181B] bg-[#F5C531] px-4 py-2.5 font-monoLabel text-xs font-bold uppercase tracking-wider text-[#18181B] transition-all motion-safe:hover:-translate-y-0.5 hover:bg-[#18181B] hover:text-white"
                >
                  <span>{activeWinnerGroup.ctaLabel}</span>
                  <MoveRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                {activeWinnerGroup.winners.map((winner, i) => (
                  <div
                    key={`${activeWinnerGroup.id}-${winner.name}`}
                    className="flex items-center gap-3 rounded-xl border border-[#18181B]/10 bg-[#FAF8F3] px-3.5 py-3"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#D1FAE5] font-monoLabel text-[10px] font-bold text-[#18181B]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-jakarta text-xs font-extrabold text-[#18181B]">
                        {winner.name}
                      </p>
                      <p className="truncate font-monoLabel text-[9px] font-bold uppercase tracking-wider text-[#52525B]">
                        {winner.badge}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. NUMBERED ACCORDION (Matches Home) */}
        <section className="py-14 md:py-18">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <p className="mb-1 font-script text-2xl text-[#52525B]">
                  good to know before entering
                </p>
                <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl">
                  Contest <span className="text-[#FF5C8A]">Rules</span> &amp;
                  Clarity
                </h2>
              </div>
              <span
                aria-hidden="true"
                className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#18181B] bg-[#FF5C8A] text-white shadow-[3px_3px_0_0_rgba(24,24,27,0.16)] sm:flex"
              >
                <Sparkles className="h-4 w-4" />
              </span>
            </div>

            <div className="divide-y divide-[#18181B] border-y border-[#18181B] bg-[#FAF8F3]/85">
              {CONTEST_FAQS.map((item) => {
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

        {/* 7. PAST CONTEST GALLERY (2-Row Continuous Sliding Proof Reel — Matches Home) */}
        <section
          id="gallery"
          className="scroll-mt-20 overflow-hidden border-t border-[#18181B]/12 bg-[#D1FAE5]/60 py-14 md:py-18"
        >
          <div className="mx-auto mb-8 max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
              <div>
                <p className="mb-1 font-script text-2xl text-[#18181B]/75">
                  captured across india
                </p>
                <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl">
                  Past Contest Gallery
                </h2>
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

          <div className="space-y-3">
            <div className="w-full overflow-hidden">
              <div
                className="flex w-max gap-2.5 animate-scroll-left motion-reduce:[animation-play-state:paused] sm:gap-3"
                style={{
                  animationPlayState: galleryPaused ? 'paused' : 'running',
                }}
              >
                {[...GALLERY_ROW_1, ...GALLERY_ROW_1].map((url, idx) => (
                  <div
                    key={`cr1-${idx}`}
                    className="h-36 shrink-0 overflow-hidden rounded-xl border border-[#18181B]/15 bg-white p-1 shadow-xs sm:h-60 md:h-72"
                  >
                    <img
                      src={url}
                      alt="Inkfetish contest winner with medal and certificate"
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
                  animationPlayState: galleryPaused ? 'paused' : 'running',
                }}
              >
                {[...GALLERY_ROW_2, ...GALLERY_ROW_2].map((url, idx) => (
                  <div
                    key={`cr2-${idx}`}
                    className="h-56 shrink-0 overflow-hidden rounded-xl border border-[#18181B]/15 bg-white p-1 shadow-xs sm:h-64 md:h-72"
                  >
                    <img
                      src={url}
                      alt="Inkfetish published writer holding printed edition"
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

        {/* 7B. OUR PREVIOUS WRITERS & WINNERS (3-IMAGE ONE-BY-ONE GALLERY) */}
        <PreviousWritersGallery bandClassName="border-t border-[#18181B]/12 bg-[#FAF8F3]/90 py-10 md:py-16" />

        <section className="border-t border-[#18181B] bg-[#18181B] py-14">
          <div className="mx-auto max-w-xl px-4 sm:px-6">
            <div className="rounded-2xl border border-[#18181B] bg-[#FAF8F3] p-7 text-center shadow-[0_18px_40px_rgba(0,0,0,0.3)] sm:p-9">
              <p className="mb-1 font-script text-2xl text-[#52525B]">
                your words deserve the stage
              </p>
              <h2 className="mb-2 font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl">
                Ready to Enter This Season?
              </h2>
              <p className="mx-auto mb-6 max-w-md font-jakarta text-sm text-[#52525B]">
                Pick a live writing contest or reach our writer support desk if
                you have any questions before submitting.
              </p>
              <div className="flex flex-col items-center justify-center gap-3.5 sm:flex-row">
                <Link
                  href="/great-indian-poetry-challenge"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#18181B] bg-[#18181B] px-6 py-3.5 font-monoLabel text-[13px] font-bold uppercase tracking-wider text-white shadow-[0_6px_18px_rgba(24,24,27,0.18)] transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#3B82F6] hover:bg-[#3B82F6] sm:w-auto"
                >
                  <span>JOIN FREE POETRY CHALLENGE</span>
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
