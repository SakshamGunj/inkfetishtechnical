import { Metadata } from 'next';
import GreatIndianPoetryKitClient from '@/components/contests/GreatIndianPoetryKitClient';

const PREVIEW_IMAGE = 'https://www.inkfetish.in/images/great-indian-poetry-challenge.jpg';

export const metadata: Metadata = {
  title: 'Official Poet Kit | The Great Indian Free Poetry Challenge | ink.fetish',
  description:
    'Get your Official Great Indian Free Poetry Challenge Kit at printing, packaging & team labour cost only — zero profit taken. Available in two packages: With Book & Without Book.',
  openGraph: {
    title: 'Official Poet Kit (Cost-Only · ₹0 Profit) | The Great Indian Free Poetry Challenge',
    description:
      'Printing + Packaging + Team Labour Cost Only (₹0 Profit). Choose between Kit Without Book or Complete Anthology Kit With Book.',
    url: 'https://www.inkfetish.in/great-indian-poetry-challenge/kit',
    siteName: 'Inkfetish Publication',
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: PREVIEW_IMAGE,
        width: 1024,
        height: 1024,
        alt: 'The Great Indian Free Poetry Challenge Official Kit — ink.fetish',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Official Poet Kit | The Great Indian Free Poetry Challenge',
    description:
      'Offered strictly at Printing + Packaging + Team Labour Cost (₹0 Profit). Two packages: With Book & Without Book.',
    images: [PREVIEW_IMAGE],
  },
};

export default function GreatIndianPoetryChallengeKitPage() {
  return <GreatIndianPoetryKitClient />;
}
