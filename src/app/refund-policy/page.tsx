import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPageLayout, LegalSectionItem } from '@/components/legal/LegalPageLayout';

export const metadata: Metadata = {
  title: 'Refund & Cancellation Policy | Inkfetish Publications',
  description:
    'Transparent refund and cancellation rules for Inkfetish contest registrations, book purchases, solo publishing packages, and duplicate payments.',
};

const sections: LegalSectionItem[] = [
  {
    id: 'overview-matrix',
    number: '01',
    title: 'Refund Eligibility Summary',
    content: (
      <>
        <p>
          We keep our refund and cancellation rules transparent upfront before you spend a single
          rupee. Here is how each product category is handled:
        </p>
        <div className="overflow-x-auto border border-[#18181B]/15">
          <table className="w-full min-w-[520px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#18181B]/15 bg-[#FAF8F3] font-monoLabel text-[10px] uppercase tracking-wider text-[#18181B]">
                <th className="p-3">Category</th>
                <th className="p-3">Cancellation Window</th>
                <th className="p-3">Refund / Replacement Policy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#18181B]/10">
              <tr>
                <td className="p-3 font-bold text-[#18181B]">Duplicate / Failed Payments</td>
                <td className="p-3">Anytime (Report within 7 days)</td>
                <td className="p-3">100% refund to original payment source</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-[#18181B]">Contest &amp; Anthology Fees</td>
                <td className="p-3">Non-cancellable once confirmed</td>
                <td className="p-3">Non-refundable (100% refund if cancelled by Inkfetish)</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-[#18181B]">Physical Book Purchases</td>
                <td className="p-3">Within 24 hrs (before dispatch)</td>
                <td className="p-3">Free replacement or refund if damaged/misprinted</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-[#18181B]">Solo Publishing Packages</td>
                <td className="p-3">Before production milestone begins</td>
                <td className="p-3">Pro-rated per signed Author Agreement</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-[#18181B]">Digital PDFs &amp; E-Books</td>
                <td className="p-3">Non-cancellable after delivery</td>
                <td className="p-3">Non-refundable once download/access is granted</td>
              </tr>
            </tbody>
          </table>
        </div>
      </>
    ),
  },
  {
    id: 'registration-fees',
    number: '02',
    title: 'Contest, Festival & Anthology Registration Fees',
    content: (
      <>
        <p>
          Registration fees for national writing contests (including the Indian Writers League,
          Poetry Festival, and seasonal challenges) and anthology co-author slots cover jury
          evaluation, editorial curation, administrative allocation, and prize-pool commitments.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Registration fees are <strong>non-refundable</strong> once payment is successfully
            confirmed, including in cases of non-submission before the deadline, change of mind,
            or disqualification due to plagiarism or rule violations.
          </li>
          <li>
            If Inkfetish Publications cancels an announced contest or anthology edition entirely
            prior to execution, all registered participants will receive a{' '}
            <strong>100% refund</strong> or an optional credit transfer to an upcoming edition.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'book-purchases',
    number: '03',
    title: 'Physical Book Purchases & Shipping Cancellations',
    content: (
      <>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Cancellation Before Dispatch:</strong> Orders for physical books or printed
            anthologies may be cancelled within <strong>24 hours of purchase</strong> provided
            the parcel has not yet been printed or handed over to our courier partner.
          </li>
          <li>
            <strong>Damaged, Misprinted, or Wrong Item:</strong> If you receive a physically
            damaged copy, severe printing defect, or incorrect title, notify us within{' '}
            <strong>7 days of delivery</strong> at{' '}
            <a
              href="mailto:help@inkfetish.in"
              className="font-semibold text-[#18181B] underline decoration-[#F5C531] decoration-2"
            >
              help@inkfetish.in
            </a>{' '}
            with your Order ID and clear photographs/unboxing video. We will ship a free
            replacement or issue a full refund if stock is unavailable.
          </li>
          <li>
            <strong>Incorrect Address / Failed Delivery:</strong> Parcels returned to origin
            (RTO) due to an incorrect address or repeated non-availability at the buyer&apos;s
            end may incur re-shipping charges.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'publishing-packages',
    number: '04',
    title: 'Solo Book Publishing Packages & Consultations',
    content: (
      <>
        <p>
          For custom solo book publishing projects, cancellation and refund eligibility depend
          on the production stage at the time of written cancellation:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Before Work Starts:</strong> If cancelled within 48 hours of booking and
            before editorial review, cover design, or ISBN filing begins, a refund may be issued
            after deducting payment gateway and administrative fees.
          </li>
          <li>
            <strong>After Production Starts:</strong> Once editing, interior formatting, bespoke
            cover design, or ISBN registration has commenced, charges corresponding to completed
            milestones are non-refundable, as specified in your individual Publishing Agreement.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'duplicate-payments',
    number: '05',
    title: 'Duplicate Payments & Technical Debit Errors',
    content: (
      <>
        <p>
          If your bank account, UPI, or card was debited twice for the same registration or
          order, or debited for a failed checkout that did not generate an order confirmation:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Most failed gateway debits are automatically reversed by your bank or payment
            provider within 3–5 working days.
          </li>
          <li>
            For verified duplicate payments captured by our gateway (Cashfree / Razorpay), we
            initiate a <strong>100% refund of the duplicate amount</strong> immediately upon
            verification.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'refund-process',
    number: '06',
    title: 'How to Request an Eligible Refund & Timelines',
    content: (
      <>
        <p>
          To submit a refund or replacement request, email{' '}
          <a
            href="mailto:help@inkfetish.in"
            className="font-semibold text-[#18181B] underline decoration-[#F5C531] decoration-2"
          >
            help@inkfetish.in
          </a>{' '}
          with the subject line <code>Refund Request — [Order ID]</code> and include your
          registered name, phone/email, Payment/Transaction ID, and reason (plus photos for
          damaged deliveries).
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Review &amp; Approval:</strong> Within <strong>2 business days</strong>.
          </li>
          <li>
            <strong>Credit to Source Account:</strong> Approved refunds are processed back to
            the original payment method (UPI, card, or bank account) within{' '}
            <strong>5–7 business days</strong>, subject to standard bank settlement cycles.
          </li>
        </ul>
        <p>
          If you have an unresolved payment dispute, you may escalate directly via our{' '}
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

export default function RefundPolicyPage() {
  return (
    <LegalPageLayout
      title="Refund & Cancellation"
      eyebrow="legal & compliance · inkfetish.in"
      summary="Duplicate payments are refunded 100%, damaged books are replaced or refunded within 7 days of delivery, and approved refunds credit back to your original payment method in 5–7 business days."
      accentTone="mint"
      sections={sections}
    />
  );
}
