import type { Metadata } from 'next';
import { PortalHubClient } from '@/components/love-at-minus-one/PortalHubClient';

const PREVIEW_IMAGE = 'https://www.inkfetish.in/images/love-at-minus-one-2027-preview.jpg';
const TITLE = 'Love at Minus One — Winter Anthology 2027 | Official Submission Portal';
const DESCRIPTION =
  'Submit your poetry or short story to Love at Minus One — Winter Anthology 2027 by Inkfetish. Choose Standard or Premium Co-Author submission.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: 'https://www.inkfetish.in/love-at-minus-one/submit',
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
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
    title: TITLE,
    description: DESCRIPTION,
    images: [PREVIEW_IMAGE],
    creator: '@inkfetish',
  },
};

export default function LoveAtMinusOneSubmitHubPage() {
  return <PortalHubClient />;
}
