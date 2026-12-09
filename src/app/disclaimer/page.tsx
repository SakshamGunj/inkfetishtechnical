import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPageLayout, LegalSectionItem } from '@/components/legal/LegalPageLayout';

export const metadata: Metadata = {
  title: 'Disclaimer | Inkfetish Publications',
  description:
    'Limitations of website information, promotional claims, contest judging expectations, and publishing outcomes for Inkfetish Publications.',
};

const sections: LegalSectionItem[] = [
  {
    id: 'website-information',
    number: '01',
    title: 'Limitations of Website Information',
    content: (
      <>
        <p>
          All content, editorial guides, package descriptions, event schedules, and writer
          resources published on <strong>inkfetish.in</strong> are provided in good faith on an
          &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis for general informational
          purposes.
        </p>
        <p>
          While we work diligently to keep dates, prize details, ISBN timelines, and package
          inclusions accurate and up to date, Inkfetish Publications makes no warranty that the
          website will be uninterrupted, error-free, or free from typographical updates. Final
          deliverables for any paid publishing project are always governed by the specific
          order confirmation or signed Author Agreement.
        </p>
      </>
    ),
  },
  {
    id: 'promotional-claims',
    number: '02',
    title: 'Promotional Claims, Testimonials & Historical Results',
    content: (
      <>
        <p>
          Historical milestones shared across inkfetish.in — such as past anthology launch
          velocity (for example, 48 copies of <em>Petals &amp; Scars</em> sold within 32 hours),
          cumulative prize pools distributed across prior seasons (₹5,75,000+), past participant
          counts (1,155+ writers), and individual author testimonials — reflect real documented
          outcomes from past Inkfetish projects.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>No Guaranteed Sales or Income:</strong> Book sales, reader reception,
            bestseller rankings, and royalty earnings depend on manuscript quality, genre
            demand, author promotion, and market factors outside any publisher&apos;s control.
            Past results do not guarantee identical sales or revenue for future books.
          </li>
          <li>
            <strong>Distribution Availability:</strong> Listing a book on Amazon, Flipkart,
            Kindle, or global partner networks ensures commercial availability for readers to
            purchase; it does not guarantee featured storefront placement or automatic sales
            volume.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'contest-expectations',
    number: '03',
    title: 'Contest, Judging & Award Expectations',
    content: (
      <>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Merit-Based Selection:</strong> Registering for or submitting to an
            Inkfetish writing contest, poetry festival, or anthology call does not guarantee
            selection as a winner, cash prize recipient, or featured finalist unless explicitly
            included as a guaranteed participant benefit (such as a participation certificate).
          </li>
          <li>
            <strong>Jury Discretion:</strong> Literary judging involves editorial and artistic
            assessment by our appointed jury. All announced judging decisions are final and
            binding in accordance with the specific event&apos;s published rules.
          </li>
          <li>
            <strong>Schedule Adjustments:</strong> In rare cases of force majeure, postal
            disruptions, or unusually high submission volume, Inkfetish may reasonably adjust
            submission deadlines, result announcement dates, or shipping windows with advance
            notice to participants.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'author-views-and-links',
    number: '04',
    title: 'Author Opinions & External Third-Party Links',
    content: (
      <>
        <p>
          Poems, stories, essays, and opinions expressed by individual authors in Inkfetish
          anthologies, contest showcases, or author profiles belong solely to the respective
          authors and do not necessarily reflect the official views of Inkfetish Publications.
        </p>
        <p>
          Our website may contain links to third-party platforms (such as Amazon, Flipkart,
          Instagram, WhatsApp, Cashfree, or Razorpay). Inkfetish does not control and is not
          responsible for the availability, policies, or practices of external websites.
        </p>
      </>
    ),
  },
  {
    id: 'contact',
    number: '05',
    title: 'Questions & Clarifications',
    content: (
      <>
        <p>
          Before registering for an event or booking a publishing package, if you need
          clarification on any claim, inclusion, or contest rule, reach out to{' '}
          <a
            href="mailto:help@inkfetish.in"
            className="font-semibold text-[#18181B] underline decoration-[#F5C531] decoration-2"
          >
            help@inkfetish.in
          </a>{' '}
          or review our{' '}
          <Link
            href="/terms-of-service"
            className="font-semibold text-[#18181B] underline decoration-[#F5C531] decoration-2 underline-offset-2"
          >
            Terms &amp; Conditions
          </Link>
          .
        </p>
      </>
    ),
  },
];

export default function DisclaimerPage() {
  return (
    <LegalPageLayout
      title="Disclaimer"
      eyebrow="legal & compliance · inkfetish.in"
      summary="Past milestones and testimonials reflect real Inkfetish history, not guaranteed sales or contest wins for every author. Contest winners are selected on literary merit, and individual author views belong to their respective writers."
      accentTone="yellow"
      sections={sections}
    />
  );
}
