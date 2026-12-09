'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { SelectionBox, WashiSticker } from '@/components/home/NotebookPrimitives';
import {
  Shield,
  FileText,
  RotateCcw,
  Copyright,
  Cookie,
  MessageSquareWarning,
  AlertCircle,
  Mail,
  Phone,
  MapPin,
  MoveRight,
} from 'lucide-react';

export const LEGAL_PAGES = [
  {
    title: 'Privacy Policy',
    shortTitle: 'Privacy Policy',
    href: '/privacy-policy',
    icon: Shield,
  },
  {
    title: 'Terms & Conditions',
    shortTitle: 'Terms & Conditions',
    href: '/terms-of-service',
    icon: FileText,
  },
  {
    title: 'Refund & Cancellation Policy',
    shortTitle: 'Refund & Cancellation',
    href: '/refund-policy',
    icon: RotateCcw,
  },
  {
    title: 'Copyright & IP Policy',
    shortTitle: 'Copyright & IP',
    href: '/copyright-policy',
    icon: Copyright,
  },
  {
    title: 'Cookie Policy',
    shortTitle: 'Cookie Policy',
    href: '/cookie-policy',
    icon: Cookie,
  },
  {
    title: 'Grievance & Complaint Policy',
    shortTitle: 'Grievance & Complaint',
    href: '/grievance-policy',
    icon: MessageSquareWarning,
  },
  {
    title: 'Disclaimer',
    shortTitle: 'Disclaimer',
    href: '/disclaimer',
    icon: AlertCircle,
  },
];

export interface LegalSectionItem {
  id: string;
  number: string;
  title: string;
  content: React.ReactNode;
}

interface LegalPageLayoutProps {
  title: string;
  eyebrow: string;
  summary: string;
  lastUpdated?: string;
  accentTone?: 'yellow' | 'blue' | 'mint' | 'pink' | 'cream';
  sections: LegalSectionItem[];
}

const SUMMARY_TONE_CLASSES: Record<
  NonNullable<LegalPageLayoutProps['accentTone']>,
  string
> = {
  yellow: 'bg-[#F7E8B5]',
  blue: 'bg-[#DBEAFE]',
  mint: 'bg-[#D1FAE5]',
  pink: 'bg-[#FCE7F3]',
  cream: 'bg-[#F3ECE0]',
};

export function LegalPageLayout({
  title,
  eyebrow,
  summary,
  lastUpdated = 'November 30, 2026',
  accentTone = 'yellow',
  sections,
}: LegalPageLayoutProps) {
  const pathname = usePathname() || '';

  const isRouteActive = (href: string) => {
    if (href === '/terms-of-service' && pathname === '/terms-and-conditions') {
      return true;
    }
    return pathname === href;
  };

  return (
    <div className="notebook-paper min-h-screen overflow-x-clip font-jakarta text-[#18181B] selection:bg-[#F5C531] selection:text-[#18181B]">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 pt-24 pb-20 sm:px-6 md:pt-28 lg:px-8">
        {/* Page Header */}
        <div className="mb-12 flex flex-col items-start">
          <p className="mb-3 font-script text-2xl text-[#52525B] sm:text-3xl">
            {eyebrow}
          </p>

          <SelectionBox className="mb-5 bg-[#FAF8F3]/80">
            <h1 className="px-4 py-2 font-pixel text-4xl font-normal uppercase leading-[0.88] tracking-[0.02em] text-[#18181B] sm:px-6 sm:text-6xl md:text-7xl">
              {title}
            </h1>
          </SelectionBox>

          <div className="mb-6 flex flex-wrap items-center gap-2">
            <WashiSticker tone="gold">LAST UPDATED: {lastUpdated}</WashiSticker>
            <WashiSticker tone="cream">
              INKFETISH PUBLICATIONS · NEW DELHI, INDIA
            </WashiSticker>
          </div>

          {/* Executive Summary Sticky Note */}
          <div
            className={`relative w-full max-w-3xl border border-[#18181B]/20 p-5 shadow-[4px_4px_0_0_rgba(24,24,27,0.08)] sm:p-6 ${SUMMARY_TONE_CLASSES[accentTone]}`}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2.5 right-8 h-4 w-14 rotate-2 border border-[#18181B]/10 bg-white/80"
            />
            <p className="mb-1.5 font-monoLabel text-[10px] font-bold uppercase tracking-[0.18em] text-[#18181B]/75">
              AT A GLANCE
            </p>
            <p className="font-jakarta text-sm font-medium leading-relaxed text-[#18181B] sm:text-base">
              {summary}
            </p>
          </div>
        </div>

        {/* 2-Column Content + Sticky Legal Directory */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Sidebar: All 7 Policies + Jump Links + Contact */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-4 xl:col-span-3">
            {/* Legal Directory */}
            <nav
              aria-label="Legal policies"
              className="border border-[#18181B]/20 bg-white p-4 shadow-[4px_4px_0_0_rgba(24,24,27,0.07)]"
            >
              <p className="mb-3 border-b border-[#18181B]/10 pb-2 font-monoLabel text-[10px] font-bold uppercase tracking-[0.18em] text-[#52525B]">
                ALL LEGAL POLICIES (7)
              </p>
              <ul className="space-y-1.5">
                {LEGAL_PAGES.map((item) => {
                  const Icon = item.icon;
                  const active = isRouteActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? 'page' : undefined}
                        className={`flex items-center gap-2.5 border px-3 py-2 font-monoLabel text-[11px] font-bold uppercase tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] ${
                          active
                            ? 'border-[#18181B] bg-[#F5C531] text-[#18181B] shadow-[2px_2px_0_0_rgba(24,24,27,0.14)]'
                            : 'border-transparent text-[#52525B] hover:border-[#18181B]/15 hover:bg-[#FAF8F3] hover:text-[#18181B]'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{item.shortTitle}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* On This Page Jump Links */}
            <div className="hidden border border-[#18181B]/15 bg-[#FAF8F3] p-4 lg:block">
              <p className="mb-2.5 font-monoLabel text-[10px] font-bold uppercase tracking-[0.18em] text-[#52525B]">
                ON THIS PAGE
              </p>
              <ul className="space-y-1.5">
                {sections.map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="block font-jakarta text-xs font-semibold text-[#52525B] transition-colors hover:text-[#18181B] hover:underline"
                    >
                      <span className="mr-1.5 font-monoLabel text-[10px] text-[#18181B]/60">
                        {sec.number}
                      </span>
                      {sec.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Legal Contact Card */}
            <div className="border border-[#18181B]/20 bg-[#161618] p-5 text-white shadow-[4px_4px_0_0_#F5C531]">
              <p className="mb-2 font-monoLabel text-[10px] font-bold uppercase tracking-[0.18em] text-[#F5C531]">
                LEGAL &amp; GRIEVANCE DESK
              </p>
              <ul className="space-y-2 font-jakarta text-xs text-white/80">
                <li className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#F5C531]" aria-hidden="true" />
                  <a
                    href="mailto:help@inkfetish.in"
                    className="underline decoration-white/30 underline-offset-2 hover:text-white"
                  >
                    help@inkfetish.in
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#F5C531]" aria-hidden="true" />
                  <span>+91 92166 81908</span>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#F5C531]" aria-hidden="true" />
                  <span>New Delhi, India</span>
                </li>
              </ul>
            </div>
          </aside>

          {/* Right Column: Main Policy Document Sheet */}
          <article className="border border-[#18181B]/20 bg-white p-6 shadow-[6px_6px_0_0_rgba(24,24,27,0.08)] sm:p-10 lg:col-span-8 xl:col-span-9">
            <div className="divide-y divide-[#18181B]/10">
              {sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 py-7 first:pt-0 last:pb-0"
                >
                  <div className="mb-3.5 flex items-center gap-3">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-[#18181B]/20 bg-[#F5C531] font-monoLabel text-[11px] font-bold text-[#18181B]">
                      {section.number}
                    </span>
                    <h2 className="font-jakarta text-xl font-extrabold tracking-tight text-[#18181B] sm:text-2xl">
                      {section.title}
                    </h2>
                  </div>

                  <div className="space-y-3.5 font-jakarta text-sm leading-relaxed text-[#3F3F46] sm:text-[15px]">
                    {section.content}
                  </div>
                </section>
              ))}
            </div>

            {/* Bottom Help Strip */}
            <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t-2 border-[#18181B]/15 pt-6 sm:flex-row sm:items-center">
              <div>
                <p className="font-monoLabel text-[10px] font-bold uppercase tracking-[0.18em] text-[#52525B]">
                  QUESTIONS ABOUT THIS POLICY?
                </p>
                <p className="mt-1 font-jakarta text-sm font-semibold text-[#18181B]">
                  Write to our editorial &amp; compliance team anytime at{' '}
                  <a
                    href="mailto:help@inkfetish.in"
                    className="underline decoration-[#F5C531] decoration-2 underline-offset-2"
                  >
                    help@inkfetish.in
                  </a>
                  .
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center gap-2 border border-[#18181B] bg-[#18181B] px-4 py-2.5 font-monoLabel text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#3B82F6]"
              >
                <span>CONTACT US</span>
                <MoveRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </main>
    </div>
  );
}
