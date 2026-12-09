import { Metadata } from 'next';
import GreatIndianPoetryKitClient from '@/components/contests/GreatIndianPoetryKitClient';

const PREVIEW_IMAGE =
  'https://res.cloudinary.com/dde8ekuuu/image/upload/f_jpg,q_auto:good,w_1200,h_630,c_pad,b_rgb:010B2E/v1796769432/ChatGPT_Image_Dec_9_2026_04_01_32_AM_1_kxaigu.png';

const PAGE_TITLE = 'The Great Indian Official Kit | Published in "The Poets of 21st Century" | ink.fetish';
const PAGE_DESCRIPTION =
  'Your poem is published for free in "The Poets of 21st Century"! Order your Official Poet Kit (Laminated Certificate, Premium Medal (Big Dial), Merit Appreciation Letter & optional Printed Book) at printing, packaging & team cost only — ₹0 profit.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: 'https://www.inkfetish.in/great-indian-poetry-challenge/kit',
  },
  openGraph: {
    title: 'The Great Indian Official Kit · Published in "The Poets of 21st Century"',
    description:
      'Laminated Certificate · Premium Medal (Big Dial) · Official Merit Appreciation Letter · Printed Book ("The Poets of 21st Century"). Offered at Cost Only (₹0 Profit) — ₹399 Without Book · ₹599 With Book.',
    url: 'https://www.inkfetish.in/great-indian-poetry-challenge/kit',
    siteName: 'Inkfetish Publication',
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: PREVIEW_IMAGE,
        width: 1200,
        height: 630,
        alt: 'The Great Indian Official Kit & The Poets of 21st Century Book — ink.fetish',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Great Indian Official Kit | "The Poets of 21st Century" | ink.fetish',
    description:
      'Your poem is published for free! Get your Laminated Certificate, Premium Medal (Big Dial), Merit Letter & optional Printed Book at cost only (₹0 profit).',
    images: [PREVIEW_IMAGE],
    creator: '@inkfetish',
  },
};

export default function GreatIndianPoetryChallengeKitPage() {
  return <GreatIndianPoetryKitClient />;
}
