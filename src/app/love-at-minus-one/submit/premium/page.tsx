import type { Metadata } from 'next';
import { SubmissionPortalClient } from '@/components/love-at-minus-one/SubmissionPortalClient';

const PREVIEW_IMAGE = 'https://www.inkfetish.in/images/love-at-minus-one-2027-preview.jpg';
const TITLE = 'Love at Minus One — Premium Co-Author Submission | Inkfetish';
const DESCRIPTION =
  'Official Premium Package submission portal for Love at Minus One — Winter Anthology 2027 by Inkfetish. Submit your poetry or short story now.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: 'https://www.inkfetish.in/love-at-minus-one/submit/premium',
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://www.inkfetish.in/love-at-minus-one/submit/premium',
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

export default function LoveAtMinusOnePremiumSubmitPage() {
  return <SubmissionPortalClient packageType="premium" />;
}
