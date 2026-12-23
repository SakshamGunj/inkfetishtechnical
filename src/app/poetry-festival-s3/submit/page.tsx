import type { Metadata } from 'next';
import PoetrySubmissionClient from './SubmissionClient';

export const metadata: Metadata = {
  title: 'Submit Your Poetry — Poetry Festival Season 3 | Inkfetish',
  description:
    'Submit your poetry for Poetry Festival Season 3 by Inkfetish Publication. Enter India\'s premier poetry festival and get published in the official anthology.',
  openGraph: {
    title: 'Poetry Festival — Season 3 | Submit Your Poetry | Inkfetish',
    description:
      'Submit your poetry for Poetry Festival Season 3 by Inkfetish Publication. Enter India\'s premier poetry festival and get published in the official anthology.',
    url: 'https://www.inkfetish.in/poetry-festival-s3/submit',
    siteName: 'Inkfetish',
    images: [
      {
        url: 'https://res.cloudinary.com/dde8ekuuu/image/upload/v1798039485/Poetry_Festival_Season_3_Submissions_Open_1_efpdi4.png',
        width: 1200,
        height: 630,
        alt: 'Poetry Festival Season 3 — Inkfetish Publication',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Poetry Festival — Season 3 | Submit Your Poetry | Inkfetish',
    description:
      'Submit your poetry for Poetry Festival Season 3 by Inkfetish Publication. Enter India\'s premier poetry festival and get published in the official anthology.',
    images: ['https://res.cloudinary.com/dde8ekuuu/image/upload/v1798039485/Poetry_Festival_Season_3_Submissions_Open_1_efpdi4.png'],
    creator: '@inkfetish',
  },
};

export default function PoetrySubmissionPage() {
  return <PoetrySubmissionClient />;
}
