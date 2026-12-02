import { Metadata } from 'next';
import { Suspense } from 'react';
import PCACertificateClient from './PCACertificateClient';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.inkfetish.in'),
  title: "Congratulations! Official Merit Certificate — People's Choice Award 2026 | Inkfetish",
  description:
    "Your official People's Choice Award 2026 Merit Certificate by Inkfetish Publication is here! Search your name to instantly view and download your Certificate PDF.",
  keywords: [
    "People's Choice Award 2026",
    'Official Merit Certificate',
    'Inkfetish Publication Certificate',
    'Download Merit Certificate PDF',
  ],
  authors: [{ name: 'Inkfetish Publication' }],
  alternates: {
    canonical: 'https://www.inkfetish.in/people-choice-award/certificate',
  },
  openGraph: {
    title: "🏆 People's Choice Award 2026 — Official Merit Certificate",
    description:
      "Congratulations! Your official People's Choice Award 2026 Merit Certificate is here. Search your name to instantly view and download your PDF.",
    url: 'https://www.inkfetish.in/people-choice-award/certificate',
    siteName: 'Inkfetish Publication',
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: "🏆 People's Choice Award 2026 — Official Merit Certificate",
    description:
      "Congratulations! Your official People's Choice Award 2026 Merit Certificate is here. Search your name to avail and download your PDF.",
    creator: '@inkfetish',
  },
  icons: {
    icon: '/images/inkfetish_logo.webp',
    apple: '/images/inkfetish_logo.png',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PCACertificatePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#070605] flex items-center justify-center p-6">
          <div className="w-10 h-10 border-2 border-[#d4af37]/30 border-t-[#d4af37] rounded-full animate-spin" />
        </div>
      }
    >
      <PCACertificateClient />
    </Suspense>
  );
}
