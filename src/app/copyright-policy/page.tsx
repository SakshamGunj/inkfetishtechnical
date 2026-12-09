import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPageLayout, LegalSectionItem } from '@/components/legal/LegalPageLayout';

export const metadata: Metadata = {
  title: 'Copyright & Intellectual Property Policy | Inkfetish Publications',
  description:
    'Author copyright ownership, publication permissions, anti-plagiarism rules, and copyright complaint takedown procedures at Inkfetish Publications.',
};

const sections: LegalSectionItem[] = [
  {
    id: 'author-ownership',
    number: '01',
    title: 'Ownership of Submitted Writings',
    content: (
      <>
        <p>
          At Inkfetish Publications, <strong>writers retain 100% copyright ownership</strong> of
          their original poetry, short stories, essays, and manuscripts. Submitting an entry to
          a contest, anthology call, or editorial review never transfers ownership of your
          underlying literary work to Inkfetish unless explicitly agreed in a separate,
          mutually signed written contract.
        </p>
        <p>
          You remain free to publish, perform, or feature your individual work elsewhere unless
          a specific solo book contract or exclusive anthology clause states a defined limited
          exclusivity window.
        </p>
      </>
    ),
  },
  {
    id: 'publication-permissions',
    number: '02',
    title: 'Publication & Promotional Permissions',
    content: (
      <>
        <p>
          When you submit literary work for an Inkfetish anthology, national contest, or
          publishing project, you grant Inkfetish Publications a limited, non-exclusive,
          worldwide permission to:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Review, evaluate, copy-edit (for spelling/formatting consistency while preserving
            your creative voice), and typeset the work for print and digital editions.
          </li>
          <li>
            Publish, print, and distribute the accepted anthology or book across Amazon,
            Flipkart, Kindle, inkfetish.in, and partner bookshops with full author attribution.
          </li>
          <li>
            Display your credited name/pen name, author bio, and brief excerpts on inkfetish.in,
            Instagram (<code>@ink.fetish</code>), hall-of-fame pages, and promotional flyers to
            promote the book or contest.
          </li>
        </ul>
        <p>
          For full-length solo books, specific print rights, ISBN registration, and author
          royalty shares (70%–100%) are documented in your dedicated Author Publishing
          Agreement.
        </p>
      </>
    ),
  },
  {
    id: 'plagiarism-policy',
    number: '03',
    title: 'Originality, Plagiarism & AI-Generated Content Policy',
    content: (
      <>
        <p>
          Every submission must be the writer&apos;s own original creation and must not infringe
          upon the copyright, moral rights, or privacy of any third party.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Zero Tolerance for Plagiarism:</strong> Submissions copied in whole or
            substantial part from another author, book, blog, or social media post will be
            immediately disqualified without refund.
          </li>
          <li>
            <strong>Undisclosed AI-Generated Submissions:</strong> Purely AI-generated poems or
            stories presented as original human writing in writing competitions are strictly
            prohibited and subject to disqualification upon editorial review.
          </li>
          <li>
            <strong>Post-Publication Discovery:</strong> If plagiarism is verified after
            announcement or digital publication, Inkfetish reserves the right to revoke awards,
            remove the entry from digital listings/reprints, and hold the submitter solely
            liable for resulting claims.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'platform-ip',
    number: '04',
    title: 'Inkfetish Brand & Platform Intellectual Property',
    content: (
      <>
        <p>
          All website designs, editorial illustrations, custom cover artwork commissioned by
          Inkfetish, ISBN imprints, anthology titles (such as <em>Petals &amp; Scars</em>,{' '}
          <em>Shakespeare &amp; What Remained</em>, <em>Love at -1°C</em>, and{' '}
          <em>The Margins</em>), logos, certificates, and copy on <strong>inkfetish.in</strong>{' '}
          are protected under the Indian Copyright Act, 1957 and applicable trademark laws.
        </p>
        <p>
          You may not reproduce, resell, or redistribute our brand assets, certificates, or
          compiled anthology layouts without prior written consent.
        </p>
      </>
    ),
  },
  {
    id: 'copyright-complaints',
    number: '05',
    title: 'Copyright Infringement & Takedown Complaints',
    content: (
      <>
        <p>
          If you believe that any poem, story, artwork, or content published on{' '}
          <strong>inkfetish.in</strong> infringes your copyright, please submit a written notice
          to{' '}
          <a
            href="mailto:help@inkfetish.in"
            className="font-semibold text-[#18181B] underline decoration-[#F5C531] decoration-2"
          >
            help@inkfetish.in
          </a>{' '}
          with the subject line <code>Copyright Notice — [Work Title]</code> containing:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Your full name, contact email, and phone number.</li>
          <li>
            Identification of the original copyrighted work and proof of prior authorship or
            ownership (such as dated publication links, manuscript timestamps, or registration).
          </li>
          <li>The exact URL or anthology title where the allegedly infringing material appears.</li>
          <li>
            A good-faith statement confirming the use is unauthorized and that the information
            provided is accurate.
          </li>
        </ul>
        <p>
          We acknowledge copyright notices within <strong>24–48 hours</strong>, review them
          within <strong>72 hours</strong>, and promptly disable or remove verified infringing
          material in accordance with Indian law and our{' '}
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

export default function CopyrightPolicyPage() {
  return (
    <LegalPageLayout
      title="Copyright & IP Policy"
      eyebrow="legal & compliance · inkfetish.in"
      summary="Authors always keep copyright ownership of their original writings. Inkfetish receives only the publication permissions needed to print, distribute, and promote your work — and enforces strict anti-plagiarism and 72-hour takedown standards."
      accentTone="pink"
      sections={sections}
    />
  );
}
