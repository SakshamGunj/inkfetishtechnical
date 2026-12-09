'use client';

import React from 'react';
import Link from 'next/link';
import { MoveRight } from 'lucide-react';

const REASONS = [
  {
    num: '01',
    badgeClass: 'bg-[#F5C531] text-[#18181B]',
    title: 'We never cut corners on quality.',
    desc: 'Every cover, interior layout, and print run is inspected by hand. Your book will never look like it was generated in ten minutes.',
  },
  {
    num: '02',
    badgeClass: 'bg-[#3B82F6] text-white',
    title: 'Transparent about every detail.',
    desc: 'Pricing, judging rubrics, royalty splits, and timelines — clear upfront with zero hidden print fees.',
  },
  {
    num: '03',
    badgeClass: 'bg-[#10B981] text-white',
    title: 'We actually deliver.',
    desc: '98%+ documented fulfillment rate. Every prize paid. Every winner kit shipped. Every certificate sent.',
  },
  {
    num: '04',
    badgeClass: 'bg-[#FF5C8A] text-white',
    title: 'We treat writers like professionals.',
    desc: 'Not tickets in a queue. Writers with something real to say and the discipline to put it on the page.',
  },
  {
    num: '05',
    badgeClass: 'bg-[#FEF08A] text-[#18181B]',
    title: 'One complete writer ecosystem.',
    desc: 'Publish solo books, compete in national leagues, co-author print anthologies, and launch your author website in one place.',
  },
  {
    num: '06',
    badgeClass: 'bg-[#18181B] text-white',
    title: 'We grow with your catalog.',
    desc: 'Your first book won’t be your last. Your first contest entry won’t be your last — we build long-term author careers.',
  },
];

export function HomeWhyChoose() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="mb-2 font-script text-2xl text-[#52525B]">
            why serious writers choose us
          </p>
          <h2 className="font-pixel text-5xl font-normal uppercase leading-none tracking-[0.02em] text-[#18181B] sm:text-6xl md:text-7xl">
            A DIFFERENT STANDARD
          </h2>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left: Ruled Notebook Checklist */}
          <div className="border border-[#18181B]/15 bg-white shadow-[5px_5px_0_0_rgba(24,24,27,0.07)] lg:col-span-7">
            <ul className="divide-y divide-[#18181B]/10">
              {REASONS.map((reason) => (
                <li
                  key={reason.num}
                  className="scroll-reveal flex items-start gap-4 p-5 sm:gap-5 sm:p-6"
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#18181B]/20 font-monoLabel text-xs font-bold ${reason.badgeClass}`}
                  >
                    {reason.num}
                  </span>
                  <div>
                    <h3 className="font-jakarta text-base font-extrabold tracking-tight text-[#18181B] sm:text-lg">
                      {reason.title}
                    </h3>
                    <p className="mt-1 font-jakarta text-sm leading-relaxed text-[#52525B]">
                      {reason.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Taped Archival Ink-Black Manifesto Card */}
          <div className="scroll-reveal relative border border-[#18181B] bg-[#161618] p-8 text-white shadow-[8px_8px_0_0_#F5C531] sm:p-10 lg:col-span-5">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-3 left-1/2 h-5 w-20 -translate-x-1/2 -rotate-2 border border-white/20 bg-[#F5C531]"
            />

            <p className="mb-4 font-monoLabel text-[10px] font-bold uppercase tracking-[0.22em] text-[#F5C531]">
              AUTHOR MANIFESTO
            </p>

            <h3 className="mb-6 font-jakarta text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
              You know your writing is good enough.{' '}
              <span className="text-[#F5C531]">
                You just haven&apos;t proven it yet.
              </span>
            </h3>

            <div className="space-y-4 font-jakarta text-sm leading-relaxed text-white/80 sm:text-base">
              <p>
                There&apos;s a version of you who is already a published author —
                with a physical book on a shelf, a name on a cover, and a
                contest win in their bio.
              </p>
              <p>
                They didn&apos;t wait for permission. They didn&apos;t wait until
                their draft felt &ldquo;perfect.&rdquo;
              </p>
              <p className="font-script text-2xl text-[#F5C531]">
                They just decided — and found a house that took their words
                seriously.
              </p>
            </div>

            <div className="mt-8 border-t border-white/15 pt-6">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 bg-[#F5C531] px-5 py-3 font-monoLabel text-xs font-bold uppercase tracking-wider text-[#18181B] transition-colors hover:bg-white"
              >
                <span>START YOUR DECISION</span>
                <MoveRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
