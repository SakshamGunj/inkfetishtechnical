import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Cormorant_Garamond, EB_Garamond, Cinzel } from 'next/font/google';
import RegisterClient from './RegisterClient';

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
  title: 'Register | The Annual Global Literature Summit 2026',
  description:
    'Register for The Annual Global Literature Summit 2026 by ink.fetish — ₹599 Joining Fee (2 Entries). Open across Poetry, Quotes & Shayari, Short Story / Micro Fiction & Letters, and Novels & Novellas.',
  openGraph: {
    title: 'Register | The Annual Global Literature Summit 2026',
    description:
      'Join The Annual Global Literature Summit 2026 — ₹2,00,000 Digital Cash Rewards, Global Anthology Publication, Certificates & Writer ID Card. ₹599 Joining Fee (2 Entries).',
    url: 'https://www.inkfetish.in/global-literature-summit/register',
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
    title: 'Register | The Annual Global Literature Summit 2026',
    description:
      'Join The Annual Global Literature Summit 2026 — ₹2,00,000 Digital Cash Rewards & Global Anthology Publication. ₹599 Joining Fee (2 Entries).',
    images: ['https://www.inkfetish.in/images/gls/og-summit-2026.jpg'],
  },
};

export default function GlobalLiteratureSummitRegisterPage() {
  return (
    <div
      className={`${cormorant.variable} ${ebGaramond.variable} ${cinzel.variable}`}
    >
      <Suspense
        fallback={
          <div className="min-h-screen w-full bg-[#070203] flex items-center justify-center text-[#E3B96A] text-sm tracking-[0.2em] uppercase">
            Preparing Official Entry Folio...
          </div>
        }
      >
        <RegisterClient />
      </Suspense>
    </div>
  );
}
