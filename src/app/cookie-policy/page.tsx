import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPageLayout, LegalSectionItem } from '@/components/legal/LegalPageLayout';

export const metadata: Metadata = {
  title: 'Cookie Policy | Inkfetish Publications',
  description:
    'How Inkfetish Publications uses website cookies, Meta Pixel, analytics, payment session cookies, and advertising technologies on inkfetish.in.',
};

const sections: LegalSectionItem[] = [
  {
    id: 'what-are-cookies',
    number: '01',
    title: 'What Are Cookies & Tracking Technologies?',
    content: (
      <>
        <p>
          Cookies are small text files stored on your browser or device when you visit{' '}
          <strong>inkfetish.in</strong>. Alongside cookies, we may use related browser
          technologies such as local storage, session storage, and conversion pixels (including{' '}
          <strong>Meta Pixel</strong>) to keep the site reliable, remember your login or
          checkout progress, understand how readers explore our pages, and measure advertising
          effectiveness.
        </p>
      </>
    ),
  },
  {
    id: 'cookie-categories',
    number: '02',
    title: 'Types of Cookies We Use',
    content: (
      <>
        <div className="overflow-x-auto border border-[#18181B]/15">
          <table className="w-full min-w-[520px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#18181B]/15 bg-[#FAF8F3] font-monoLabel text-[10px] uppercase tracking-wider text-[#18181B]">
                <th className="p-3">Category</th>
                <th className="p-3">Purpose</th>
                <th className="p-3">Examples / Providers</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#18181B]/10">
              <tr>
                <td className="p-3 font-bold text-[#18181B]">Strictly Necessary</td>
                <td className="p-3">
                  Core navigation, author dashboard authentication, form submission integrity,
                  and secure checkout sessions.
                </td>
                <td className="p-3">Inkfetish session tokens, Supabase/Firebase Auth</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-[#18181B]">Payment &amp; Security</td>
                <td className="p-3">
                  Fraud prevention, order verification, and uninterrupted payment handoff
                  during checkout.
                </td>
                <td className="p-3">Cashfree Payments, Razorpay</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-[#18181B]">Analytics &amp; Performance</td>
                <td className="p-3">
                  Aggregated page views, scroll engagement, load speed diagnostics, and
                  understanding which contests or books visitors prefer.
                </td>
                <td className="p-3">Vercel Analytics, internal scroll analytics</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-[#18181B]">Marketing &amp; Advertising</td>
                <td className="p-3">
                  Measuring Instagram/Facebook ad conversions, retargeting interested writers,
                  and avoiding repetitive ads.
                </td>
                <td className="p-3">Meta Pixel (Facebook / Instagram Ads)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </>
    ),
  },
  {
    id: 'meta-pixel-advertising',
    number: '03',
    title: 'Meta Pixel, Analytics & Advertising Technologies',
    content: (
      <>
        <p>
          We use <strong>Meta Pixel</strong> and similar conversion tools on campaign and
          registration pages to understand when someone who saw an Inkfetish Instagram or
          Facebook post visits our website, registers for a writing contest, or purchases an
          anthology.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Meta may link these events with your Meta account in accordance with Meta&apos;s own
            Privacy Policy to show relevant literary contests, book launches, or writer events
            on Instagram and Facebook.
          </li>
          <li>
            We do <strong>not</strong> send your submitted poems, stories, or unpublished
            manuscripts to Meta or any advertising network.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'managing-cookies',
    number: '04',
    title: 'How to Manage or Disable Cookies',
    content: (
      <>
        <p>You stay in control of cookies and ad tracking at any time:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Browser Controls:</strong> You can block, clear, or restrict cookies in your
            browser settings (Chrome, Safari, Firefox, Edge). Please note that disabling
            strictly necessary cookies may prevent author logins, submission forms, or payment
            checkouts from working properly.
          </li>
          <li>
            <strong>Meta Ad Preferences:</strong> You can manage or opt out of personalized Meta
            advertising directly via your Facebook/Instagram <em>Accounts Center → Ad
            Preferences</em> settings.
          </li>
          <li>
            <strong>Mobile Device Settings:</strong> iOS and Android devices allow you to limit
            ad tracking or reset your advertising identifier in system privacy settings.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'updates-contact',
    number: '05',
    title: 'Updates & More Information',
    content: (
      <>
        <p>
          We may update this Cookie Policy whenever we add or remove analytics, payment, or
          advertising integrations. For broader details on how we safeguard personal data,
          please read our{' '}
          <Link
            href="/privacy-policy"
            className="font-semibold text-[#18181B] underline decoration-[#F5C531] decoration-2 underline-offset-2"
          >
            Privacy Policy
          </Link>{' '}
          or email{' '}
          <a
            href="mailto:help@inkfetish.in"
            className="font-semibold text-[#18181B] underline decoration-[#F5C531] decoration-2"
          >
            help@inkfetish.in
          </a>
          .
        </p>
      </>
    ),
  },
];

export default function CookiePolicyPage() {
  return (
    <LegalPageLayout
      title="Cookie Policy"
      eyebrow="legal & compliance · inkfetish.in"
      summary="We use essential cookies for logins and checkout, Vercel Analytics for performance, and Meta Pixel to measure Instagram/Facebook campaigns. Your manuscripts are never shared with ad networks, and you can manage cookies anytime."
      accentTone="cream"
      sections={sections}
    />
  );
}
