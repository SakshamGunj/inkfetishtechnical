import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPageLayout, LegalSectionItem } from '@/components/legal/LegalPageLayout';

export const metadata: Metadata = {
  title: 'Terms & Conditions | Inkfetish Publications',
  description:
    'General website usage, eligibility, payments, user obligations, intellectual property rights, and limitation of liability for Inkfetish Publications.',
};

const sections: LegalSectionItem[] = [
  {
    id: 'acceptance',
    number: '01',
    title: 'Acceptance & General Website Usage',
    content: (
      <>
        <p>
          Welcome to <strong>inkfetish.in</strong>, owned and operated by{' '}
          <strong>Inkfetish Publications</strong> (&ldquo;Inkfetish&rdquo;, &ldquo;we&rdquo;,
          &ldquo;us&rdquo;, or &ldquo;our&rdquo;). By accessing, browsing, registering on, or
          purchasing any product or service through this website, you agree to be legally bound
          by these Terms &amp; Conditions alongside our Privacy Policy, Refund &amp;
          Cancellation Policy, Copyright Policy, Cookie Policy, and Disclaimer.
        </p>
        <p>
          If you do not agree with any part of these Terms, please discontinue use of the
          website and its services immediately.
        </p>
      </>
    ),
  },
  {
    id: 'eligibility',
    number: '02',
    title: 'Eligibility & Account Responsibility',
    content: (
      <>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            You must be at least <strong>18 years of age</strong> to enter into a binding
            publishing contract or complete independent online payments on inkfetish.in.
          </li>
          <li>
            Writers under 18 may participate in writing contests, anthologies, or workshops only
            under the supervision and consent of a parent or legal guardian, who accepts
            responsibility for these Terms and any associated payments.
          </li>
          <li>
            You agree to provide accurate, current, and complete contact, pen-name, and shipping
            details. Inkfetish is not responsible for failed certificate deliveries, missed
            announcements, or returned parcels caused by incorrect email addresses, phone
            numbers, or postal addresses entered by the user.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'payments',
    number: '03',
    title: 'Payments, Pricing & Order Confirmation',
    content: (
      <>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            All prices for contest registrations, anthology co-author slots, solo publishing
            packages, and bookstore orders are displayed in Indian Rupees (INR) unless
            explicitly stated otherwise.
          </li>
          <li>
            Payments are processed securely through authorized third-party payment gateways
            (including Cashfree Payments and Razorpay). A registration or order is confirmed
            only upon successful payment verification and issuance of an Order/Payment ID.
          </li>
          <li>
            We reserve the right to revise pricing, promotional bundles, or contest entry slabs
            for future orders at any time without affecting already-confirmed purchases.
          </li>
          <li>
            All cancellations and refund requests are governed strictly by our{' '}
            <Link
              href="/refund-policy"
              className="font-semibold text-[#18181B] underline decoration-[#F5C531] decoration-2 underline-offset-2"
            >
              Refund &amp; Cancellation Policy
            </Link>
            .
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'user-obligations',
    number: '04',
    title: 'User Obligations & Acceptable Conduct',
    content: (
      <>
        <p>When using inkfetish.in or participating in our community, you agree NOT to:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Submit plagiarized, stolen, defamatory, obscene, hate-speech, or unlawful material,
            or misrepresent another author&apos;s work as your own.
          </li>
          <li>
            Manipulate public voting, create fake/bot accounts, or attempt to game contest
            leaderboards or promotional offers.
          </li>
          <li>
            Scrape, reverse-engineer, overload, or disrupt the website, payment APIs, or
            certificate verification infrastructure.
          </li>
          <li>
            Harass, threaten, or abuse Inkfetish staff, jury members, or fellow writers.
          </li>
        </ul>
        <p>
          Violation of these obligations may result in immediate disqualification without
          refund, removal of offending content, and permanent suspension of platform access.
        </p>
      </>
    ),
  },
  {
    id: 'intellectual-property',
    number: '05',
    title: 'Intellectual Property Rights',
    content: (
      <>
        <p>
          <strong>Author Works:</strong> Writers retain ownership of their original literary
          submissions. By submitting to a contest or anthology, you grant Inkfetish a limited
          license to review, edit for print layout, publish in the designated edition, and
          showcase short promotional excerpts with full author credit. Solo publishing rights
          and royalty splits (70%–100%) are governed by your individual signed Author Agreement.
        </p>
        <p>
          <strong>Inkfetish Platform IP:</strong> All Inkfetish trademarks, logos, website code,
          custom editorial graphics, book interior templates, and marketing materials remain the
          exclusive intellectual property of Inkfetish Publications. See our full{' '}
          <Link
            href="/copyright-policy"
            className="font-semibold text-[#18181B] underline decoration-[#F5C531] decoration-2 underline-offset-2"
          >
            Copyright &amp; Intellectual Property Policy
          </Link>
          .
        </p>
      </>
    ),
  },
  {
    id: 'liability',
    number: '06',
    title: 'Limitation of Liability & Indemnification',
    content: (
      <>
        <p>
          To the fullest extent permitted by applicable law, Inkfetish Publications shall not be
          liable for any indirect, incidental, consequential, or punitive damages — including
          loss of expected book sales, lost profits, or third-party courier delays — arising
          from your use of the website or services.
        </p>
        <p>
          In any verified dispute regarding a paid order or service, Inkfetish&apos;s maximum
          aggregate liability shall not exceed the actual amount paid by you for that specific
          transaction. You agree to indemnify Inkfetish against third-party claims arising from
          any copyright infringement, plagiarism, or unlawful content contained in work you
          submit.
        </p>
      </>
    ),
  },
  {
    id: 'governing-law',
    number: '07',
    title: 'Modifications & Governing Law',
    content: (
      <>
        <p>
          We may update these Terms &amp; Conditions from time to time; the latest revision date
          is always displayed at the top of this page. Continued use of the website after
          changes constitutes acceptance of the revised Terms.
        </p>
        <p>
          These Terms &amp; Conditions are governed by and construed in accordance with the{' '}
          <strong>laws of India</strong>, and any disputes shall be subject to the exclusive
          jurisdiction of the competent courts in <strong>New Delhi, India</strong>.
        </p>
      </>
    ),
  },
];

export default function TermsOfServicePage() {
  return (
    <LegalPageLayout
      title="Terms & Conditions"
      eyebrow="legal & compliance · inkfetish.in"
      summary="Clear rules for using inkfetish.in, entering national writing contests, publishing books or anthologies, completing payments, respecting intellectual property, and resolving disputes under Indian law."
      accentTone="yellow"
      sections={sections}
    />
  );
}
