import type { Metadata } from 'next';
import { Cormorant_Garamond, EB_Garamond, Cinzel } from 'next/font/google';
import ThankYouClient from './ThankYouClient';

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
  title: 'Submission Confirmed | The Annual Global Literature Summit 2026',
  description:
    'Your entry for The Annual Global Literature Summit 2026 by ink.fetish has been officially submitted.',
  robots: { index: false, follow: false },
};

export default function GlobalLiteratureSummitThankYouPage() {
  return (
    <div
      className={`${cormorant.variable} ${ebGaramond.variable} ${cinzel.variable}`}
    >
      <ThankYouClient />
    </div>
  );
}
