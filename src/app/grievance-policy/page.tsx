import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPageLayout, LegalSectionItem } from '@/components/legal/LegalPageLayout';

export const metadata: Metadata = {
  title: 'Grievance & Complaint Policy | Inkfetish Publications',
  description:
    'Customer complaint filing, escalation procedures, guaranteed response timelines, and Grievance Officer contact details at Inkfetish Publications.',
};

const sections: LegalSectionItem[] = [
  {
    id: 'commitment',
    number: '01',
    title: 'Our Commitment to Fair Resolution',
    content: (
      <>
        <p>
          Inkfetish Publications is committed to transparent, respectful, and timely resolution
          of every customer, author, and participant concern. In alignment with the Consumer
          Protection (E-Commerce) Rules, 2020 and the Information Technology (Intermediary
          Guidelines and Digital Media Ethics Code) Rules, 2021, we maintain a dedicated
          Grievance Redressal mechanism for all users of <strong>inkfetish.in</strong>.
        </p>
      </>
    ),
  },
  {
    id: 'grievance-contact',
    number: '02',
    title: 'Grievance Officer & Contact Details',
    content: (
      <>
        <div className="border border-[#18181B]/20 bg-[#FAF8F3] p-5 shadow-[3px_3px_0_0_rgba(24,24,27,0.08)]">
          <p className="mb-2 font-monoLabel text-[10px] font-bold uppercase tracking-[0.18em] text-[#52525B]">
            DESIGNATED GRIEVANCE REDRESSAL DESK
          </p>
          <ul className="space-y-1.5 font-jakarta text-sm text-[#18181B]">
            <li>
              <strong>Designation:</strong> Grievance Officer — Inkfetish Publications
            </li>
            <li>
              <strong>Primary Support &amp; Grievance Email:</strong>{' '}
              <a
                href="mailto:help@inkfetish.in"
                className="font-bold underline decoration-[#F5C531] decoration-2"
              >
                help@inkfetish.in
              </a>
            </li>
            <li>
              <strong>Editorial Escalation Email:</strong>{' '}
              <a
                href="mailto:inkfetishh@gmail.com"
                className="font-bold underline decoration-[#F5C531] decoration-2"
              >
                inkfetishh@gmail.com
              </a>
            </li>
            <li>
              <strong>Phone / Direct Desk:</strong> +91 92166 81908 (Mon–Fri, 10:00 AM – 6:00 PM
              IST)
            </li>
            <li>
              <strong>Office Location:</strong> New Delhi, India
            </li>
          </ul>
        </div>
      </>
    ),
  },
  {
    id: 'response-timelines',
    number: '03',
    title: 'Response & Resolution Timelines',
    content: (
      <>
        <div className="overflow-x-auto border border-[#18181B]/15">
          <table className="w-full min-w-[500px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#18181B]/15 bg-[#FAF8F3] font-monoLabel text-[10px] uppercase tracking-wider text-[#18181B]">
                <th className="p-3">Stage / Issue Type</th>
                <th className="p-3">Target SLA</th>
                <th className="p-3">What Happens</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#18181B]/10">
              <tr>
                <td className="p-3 font-bold text-[#18181B]">Initial Acknowledgement</td>
                <td className="p-3">Within 24 – 48 hours</td>
                <td className="p-3">
                  Written confirmation with a tracking reference number via email.
                </td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-[#18181B]">
                  Order, Shipping &amp; Payment Queries
                </td>
                <td className="p-3">3 – 5 business days</td>
                <td className="p-3">
                  Verification with Cashfree/Razorpay or courier partner and actionable
                  resolution.
                </td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-[#18181B]">
                  Copyright, Plagiarism &amp; Takedowns
                </td>
                <td className="p-3">Within 72 hours</td>
                <td className="p-3">
                  Editorial verification and prompt removal/correction of infringing material.
                </td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-[#18181B]">
                  Complex / Formal Grievances
                </td>
                <td className="p-3">Within 15 business days (max 30 days)</td>
                <td className="p-3">
                  Senior Grievance Officer investigation and written final decision.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </>
    ),
  },
  {
    id: 'escalation-procedure',
    number: '04',
    title: '3-Step Escalation Procedure',
    content: (
      <>
        <ol className="list-decimal space-y-3 pl-5">
          <li>
            <strong>Level 1 — Support Desk:</strong> Email{' '}
            <a
              href="mailto:help@inkfetish.in"
              className="font-semibold text-[#18181B] underline decoration-[#F5C531] decoration-2"
            >
              help@inkfetish.in
            </a>{' '}
            with your full name, registered email/phone, Order or Registration ID, and a clear
            description (with screenshots/photos if applicable). Most issues are resolved at
            this level within 3–5 business days.
          </li>
          <li>
            <strong>Level 2 — Grievance Officer Escalation:</strong> If you do not receive a
            satisfactory response within 5 business days, reply or write directly to{' '}
            <a
              href="mailto:inkfetishh@gmail.com"
              className="font-semibold text-[#18181B] underline decoration-[#F5C531] decoration-2"
            >
              inkfetishh@gmail.com
            </a>{' '}
            with subject <code>ESCALATION — [Ticket / Order ID]</code>. Our Grievance Officer
            will independently review all records and issue a written resolution within 15
            business days.
          </li>
          <li>
            <strong>Level 3 — Statutory Remedy:</strong> Nothing in this policy restricts your
            right to pursue remedies available under applicable Indian consumer protection or
            data protection laws if a matter remains unresolved.
          </li>
        </ol>
      </>
    ),
  },
  {
    id: 'related-policies',
    number: '05',
    title: 'Related Policies',
    content: (
      <>
        <p>
          For payment cancellations or duplicate debits, please also review our{' '}
          <Link
            href="/refund-policy"
            className="font-semibold text-[#18181B] underline decoration-[#F5C531] decoration-2 underline-offset-2"
          >
            Refund &amp; Cancellation Policy
          </Link>
          . For authorship or takedown concerns, see our{' '}
          <Link
            href="/copyright-policy"
            className="font-semibold text-[#18181B] underline decoration-[#F5C531] decoration-2 underline-offset-2"
          >
            Copyright &amp; IP Policy
          </Link>
          .
        </p>
      </>
    ),
  },
];

export default function GrievancePolicyPage() {
  return (
    <LegalPageLayout
      title="Grievance & Complaint"
      eyebrow="legal & compliance · inkfetish.in"
      summary="Every complaint is acknowledged within 24–48 hours and tracked through a clear 3-step escalation path — from our editorial support desk up to our designated Grievance Officer in New Delhi."
      accentTone="blue"
      sections={sections}
    />
  );
}
