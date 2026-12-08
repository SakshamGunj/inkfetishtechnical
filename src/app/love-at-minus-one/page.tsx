import type { Metadata } from 'next';
import './landing.css';
import { LoveAtMinusOneLanding } from '@/components/love-at-minus-one/LoveAtMinusOneLanding';

const PREVIEW_IMAGE = 'https://www.inkfetish.in/images/love-at-minus-one-2027-preview.jpg';
const PAGE_TITLE = 'Love at Minus One — Winter Anthology 2027 | Inkfetish Publications';
const PAGE_DESCRIPTION =
  'Become a published co-author in Love at Minus One — Winter Anthology 2027 by Inkfetish. Official ISBN, personal author website, Amazon & Flipkart distribution, launching January 2nd, 2027.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: 'https://www.inkfetish.in/love-at-minus-one',
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: 'https://www.inkfetish.in/love-at-minus-one',
    siteName: 'Inkfetish',
    images: [
      {
        url: PREVIEW_IMAGE,
        width: 1024,
        height: 576,
        alt: 'Love at Minus One — Winter Anthology 2027 by Inkfetish',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [PREVIEW_IMAGE],
    creator: '@inkfetish',
  },
};

export default function LoveAtMinusOnePage() {
  return <LoveAtMinusOneLanding />;
}
