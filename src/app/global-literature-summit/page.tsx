import type { Metadata } from 'next';
import { Cormorant_Garamond, EB_Garamond, Cinzel } from 'next/font/google';
import GlobalLiteratureSummitClient from './GlobalLiteratureSummitClient';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const ebGaramond = EB_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-eb-garamond',
  display: 'swap',
});

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cinzel',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'The Annual Global Literature Summit 2026 | A Grand Year-End Celebration of Literature',
  description:
    'The Annual Global Literature Summit 2026 by ink.fetish — ₹2,00,000 Total Digital Cash Rewards (10 Winners · ₹20,000 Each), Global Anthology Publication, Trophies & Certificates. Open for Poetry, Quotes & Shayari, Short Stories & Novels.',
  openGraph: {
    title: 'The Annual Global Literature Summit 2026 | ink.fetish',
    description:
      'A Grand Year-End Celebration of Literature 2026 — ₹2,00,000 Digital Cash Rewards, Global Anthology Publication, Certificates & Exclusive Writer ID Card. Online Mode · ₹599 Joining Fee (2 Entries).',
    url: 'https://www.inkfetish.in/global-literature-summit',
    siteName: 'ink.fetish Publication',
    type: 'website',
    images: [
      {
        url: 'https://www.inkfetish.in/images/gls/og-summit-2026.jpg',
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'The Annual Global Literature Summit 2026 — The Grand Year-End Celebration of Literature',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Annual Global Literature Summit 2026 | ink.fetish',
    description:
      'A Grand Year-End Celebration of Literature 2026 — ₹2,00,000 Digital Cash Rewards, Global Anthology Publication & Official Certificates. Online Mode.',
    images: ['https://www.inkfetish.in/images/gls/og-summit-2026.jpg'],
  },
};

export default function GlobalLiteratureSummitPage() {
  return (
    <div
      className={`${cormorant.variable} ${ebGaramond.variable} ${cinzel.variable}`}
    >
      <GlobalLiteratureSummitClient />
    </div>
  );
}
