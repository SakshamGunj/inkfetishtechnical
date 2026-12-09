import type { Metadata } from 'next';
import './landing.css';
import { LoveAtMinusOneLanding } from '@/components/love-at-minus-one/LoveAtMinusOneLanding';

const PAGE_TITLE = 'Love at -1°C — A National Winter Anthology 2027 | Inkfetish Publications';
const PAGE_DESCRIPTION =
  'If You Wrote Words About Heartbreak — become a published co-author in Love at -1°C by Inkfetish. Official ISBN, personal author website, Amazon & Flipkart distribution, and doorstep keepsake box.';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.inkfetish.in'),
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: 'https://www.inkfetish.in/love-at-minus-one',
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: 'https://www.inkfetish.in/love-at-minus-one',
    siteName: 'Inkfetish Publications',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    creator: '@inkfetish',
  },
};

export default function LoveAtMinusOnePage() {
  return <LoveAtMinusOneLanding />;
}
