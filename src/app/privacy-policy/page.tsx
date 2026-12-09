import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPageLayout, LegalSectionItem } from '@/components/legal/LegalPageLayout';

export const metadata: Metadata = {
  title: 'Privacy Policy | Inkfetish Publications',
  description:
    'How Inkfetish Publications collects, uses, stores, and protects your personal information, contact details, submitted writings, and marketing preferences.',
};

const sections: LegalSectionItem[] = [
  {
    id: 'introduction',
    number: '01',
    title: 'Introduction & Scope',
    content: (
      <>
        <p>
          Inkfetish Publications (&ldquo;Inkfetish&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;,
          or &ldquo;our&rdquo;), operating via <strong>inkfetish.in</strong>, respects your
          privacy and is committed to protecting personal data in accordance with applicable
          Indian law, including the Information Technology Act, 2000, the IT (Reasonable
          Security Practices and Procedures and Sensitive Personal Data or Information) Rules,
          and the Digital Personal Data Protection Act, 2023 (DPDP Act).
        </p>
        <p>
          This Privacy Policy explains what information we collect when you browse our website,
          register for writing contests, submit poems or manuscripts for anthologies or solo
          publishing, purchase books, or subscribe to our communications — and how we safeguard
          that data.
        </p>
      </>
    ),
  },
  {
    id: 'personal-information',
    number: '02',
    title: 'Personal Information & Contact Details We Collect',
    content: (
      <>
        <p>
          Depending on how you interact with Inkfetish, we may collect the following categories
          of personal information:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Identity &amp; Contact Details:</strong> Full name, pen name, email address,
            phone / WhatsApp number, age or date of birth (for contest eligibility), and city or
            state.
          </li>
          <li>
            <strong>Shipping &amp; Delivery Details:</strong> Complete postal address, landmark,
            and PIN code required to ship physical books, anthology copies, winner kits, medals,
            and printed certificates.
          </li>
          <li>
            <strong>Author Profile Information:</strong> Short biography, author photograph, and
            social media handles (such as Instagram) that you voluntarily provide for book
            back-covers, author pages, or hall-of-fame features.
          </li>
          <li>
            <strong>Transaction &amp; Billing Records:</strong> Order IDs, payment status,
            timestamps, and invoice records processed through PCI-DSS compliant payment gateways
            (such as Cashfree Payments and Razorpay).{' '}
            <strong>
              We do not store your raw credit/debit card numbers, CVV, net-banking passwords, or
              UPI PINs on our servers.
            </strong>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'submitted-writings',
    number: '03',
    title: 'Submitted Writings & Literary Manuscripts',
    content: (
      <>
        <p>
          When you submit poetry, short stories, essays, or full-length manuscripts through our
          contest portals, anthology forms, or publishing desk:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Your unpublished drafts are treated as confidential editorial material and are
            accessed only by authorized Inkfetish editors, proofreaders, typesetters, and
            appointed contest jury members.
          </li>
          <li>
            We never sell, rent, or distribute unpublished manuscripts to third-party data
            brokers.
          </li>
          <li>
            If your piece is selected for an anthology, contest showcase, or solo book, your
            credited name/pen name, bio, and approved writing will appear in the published print
            and/or digital edition in accordance with our{' '}
            <Link
              href="/copyright-policy"
              className="font-semibold text-[#18181B] underline decoration-[#F5C531] decoration-2 underline-offset-2"
            >
              Copyright &amp; Intellectual Property Policy
            </Link>
            .
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'data-storage',
    number: '04',
    title: 'Data Storage, Security & Retention',
    content: (
      <>
        <p>
          We store operational, submission, and order records using reputable cloud
          infrastructure providers (including Supabase, Firebase, and encrypted media storage)
          protected by HTTPS/TLS encryption in transit, role-based access controls, and
          restricted administrative permissions.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Retention Period:</strong> We retain personal and transaction records only
            as long as necessary to fulfill your publishing, contest, shipping, warranty,
            accounting, and statutory legal obligations.
          </li>
          <li>
            <strong>Third-Party Fulfillment Partners:</strong> We share only the minimum data
            required (such as name, phone number, and shipping address) with trusted logistics
            and courier partners, print-on-demand partners, and payment processors strictly to
            deliver your orders.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'marketing-consent',
    number: '05',
    title: 'Marketing Consent & Communications',
    content: (
      <>
        <p>
          When you register for an event, purchase a book, or join &ldquo;The Inklist&rdquo;
          newsletter, you may receive:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Transactional Updates (Essential):</strong> Payment receipts, submission
            confirmations, judging result announcements, certificate links, and shipping
            tracking updates via email or WhatsApp.
          </li>
          <li>
            <strong>Promotional &amp; Editorial Updates (Opt-Out Anytime):</strong> Early
            anthology calls, upcoming national writing contests, new book launches, and writer
            resources.
          </li>
        </ul>
        <p>
          You may withdraw marketing consent at any time by clicking &ldquo;Unsubscribe&rdquo;
          in any promotional email, replying &ldquo;STOP&rdquo; on WhatsApp, or emailing{' '}
          <a
            href="mailto:help@inkfetish.in"
            className="font-semibold text-[#18181B] underline decoration-[#F5C531] decoration-2"
          >
            help@inkfetish.in
          </a>
          . Opting out of marketing will not affect essential order or contest delivery
          notifications.
        </p>
      </>
    ),
  },
  {
    id: 'data-protection-rights',
    number: '06',
    title: 'Your Data Protection Rights & Children’s Privacy',
    content: (
      <>
        <p>You have the right to request:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Access to a summary of the personal data we hold about you.</li>
          <li>Correction or updating of inaccurate contact or shipping information.</li>
          <li>
            Deletion of your account or personal data, subject to statutory financial
            record-keeping and published book attribution obligations.
          </li>
          <li>Withdrawal of previously granted marketing or cookie consent.</li>
        </ul>
        <p>
          <strong>Young Writers (Under 18):</strong> Writers under 18 years of age may
          participate in Inkfetish contests or anthologies only with the knowledge and verifiable
          consent of a parent or legal guardian. If you believe a minor submitted personal data
          without guardian consent, please contact us immediately for prompt removal.
        </p>
      </>
    ),
  },
  {
    id: 'cookies-and-contact',
    number: '07',
    title: 'Cookies, Updates & Privacy Contact',
    content: (
      <>
        <p>
          We use cookies, analytics, and advertising pixels (including Meta Pixel) to keep the
          website functioning smoothly and measure campaign performance. For full details, see
          our{' '}
          <Link
            href="/cookie-policy"
            className="font-semibold text-[#18181B] underline decoration-[#F5C531] decoration-2 underline-offset-2"
          >
            Cookie Policy
          </Link>
          .
        </p>
        <p>
          We may update this Privacy Policy periodically to reflect legal or operational
          changes. For any privacy request or data protection inquiry, write to{' '}
          <a
            href="mailto:help@inkfetish.in"
            className="font-semibold text-[#18181B] underline decoration-[#F5C531] decoration-2"
          >
            help@inkfetish.in
          </a>{' '}
          or view our{' '}
          <Link
            href="/grievance-policy"
            className="font-semibold text-[#18181B] underline decoration-[#F5C531] decoration-2 underline-offset-2"
          >
            Grievance &amp; Complaint Policy
          </Link>
          .
        </p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      eyebrow="legal & compliance · inkfetish.in"
      summary="We collect only what is needed to publish your writing, run fair contests, and ship physical books safely. We never sell your manuscripts or personal details, and you can opt out of marketing or request data deletion anytime."
      accentTone="blue"
      sections={sections}
    />
  );
}
