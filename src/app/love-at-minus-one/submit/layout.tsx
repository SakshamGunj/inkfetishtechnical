import type { Metadata } from 'next';
import './love-at-minus-one.css';

const PREVIEW_IMAGE = 'https://www.inkfetish.in/images/love-at-minus-one-2027-preview.jpg';
const DEFAULT_TITLE = 'Love at Minus One — Winter Anthology 2027 | Official Submission Portal';
const DEFAULT_DESCRIPTION =
  'Submit your poetry or short story to Love at Minus One — Winter Anthology 2027 by Inkfetish. Choose Standard or Premium Co-Author submission.';

export const metadata: Metadata = {
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  alternates: {
    canonical: 'https://www.inkfetish.in/love-at-minus-one/submit',
  },
  openGraph: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: 'https://www.inkfetish.in/love-at-minus-one/submit',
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
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [PREVIEW_IMAGE],
    creator: '@inkfetish',
  },
};

export default function LoveAtMinusOneSubmitLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
