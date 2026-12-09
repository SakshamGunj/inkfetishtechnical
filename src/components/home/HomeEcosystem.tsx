'use client';

import React from 'react';
import Link from 'next/link';
import { MoveRight } from 'lucide-react';

const ECOSYSTEM_FOLDERS = [
  {
    pathTag: 'PATH #01 · BOOK PUBLISHING',
    tabClass: 'bg-[#3B82F6] text-white',
    bodyClass: 'bg-[#161618] text-white border border-[#18181B]',
    metaClass: 'text-[#93C5FD]',
    descClass: 'text-white/75',
    linkClass: 'text-[#F5C531] hover:text-white',
    meta: 'ISBN · CUSTOM COVER · EDITING · AUTHOR SITE',
    title: 'Publish Your Book',
    desc: 'For the writer with a finished draft and a serious dream. Custom cover design, official ISBN registration, line editing, global distribution, and 70%–100% royalties.',
    cta: 'SEE PUBLISHING PACKAGES',
    href: '/services',
    image: '/margins-mockup.png',
    imageAlt: 'Custom published book mockup by Inkfetish',
    imageWrapClass: 'bg-[#FAF8F3]',
    tapeClass: 'bg-[#93C5FD]/85',
  },
  {
    pathTag: 'PATH #02 · INDIAN WRITERS LEAGUE',
    tabClass: 'bg-[#F5C531] text-[#18181B]',
    bodyClass: 'bg-[#F5C531] text-[#18181B] border border-[#18181B]/25',
    metaClass: 'text-[#18181B]/75',
    descClass: 'text-[#18181B]/85',
    linkClass: 'text-[#18181B] underline decoration-2 underline-offset-4',
    meta: (
      <>
        <span className="font-jakarta font-bold">₹</span>5,75,000+ PAID · 1,155+
        WRITERS · MEDALS &amp; KITS
      </>
    ),
    title: 'National Writing Contests',
    desc: 'From 120 writers in our debut season to 550+ competitors in IWL Season 1 with ₹1,50,000 in prizes, physical medals, winner kits, and letters of honour.',
    cta: 'JOIN LIVE CONTEST',
    href: '/contests',
    image: '/images/iwl_kit.png',
    imageAlt: 'Indian Writers League golden trophy, medal, and certificate kit',
    imageWrapClass: 'bg-white',
    tapeClass: 'bg-white/80',
  },
  {
    pathTag: 'PATH #03 · CELEBRATED ANTHOLOGIES',
    tabClass: 'bg-[#FF5C8A] text-white',
    bodyClass: 'bg-white text-[#18181B] border-2 border-[#18181B]',
    metaClass: 'text-[#FF5C8A]',
    descClass: 'text-[#52525B]',
    linkClass: 'text-[#18181B] hover:text-[#3B82F6]',
    meta: '165+ WRITERS IN PRINT · NATIONWIDE SHIPPING',
    title: 'Co-Author In Print',
    desc: 'For the writer ready to hold a physical paperback with their name printed inside — not just a forgotten PDF. Submit your piece and join our next print collection.',
    cta: 'EXPLORE ANTHOLOGIES',
    href: '/anthologies',
    image: '/images/hearts-under-construction-cover.jpg',
    imageAlt: 'Hearts Under Construction poetry anthology cover',
    imageWrapClass: 'bg-[#18181B]',
    tapeClass: 'bg-[#FCE7F3]/90',
  },
];

export function HomeEcosystem() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center md:text-left">
          <p className="mb-2 font-script text-2xl text-[#52525B]">
            three paths. one house.
          </p>
          <h2 className="font-pixel text-5xl font-normal uppercase leading-none tracking-[0.02em] text-[#18181B] sm:text-6xl md:text-7xl">
            HOW WE GROW YOUR CRAFT
          </h2>
        </div>

        <div className="space-y-10">
          {ECOSYSTEM_FOLDERS.map((folder, index) => (
            <div key={folder.pathTag} className="scroll-reveal">
              {/* Angled Folder Tab */}
              <div
                className={`folder-tab-clip inline-block px-5 py-2 pr-9 font-monoLabel text-[11px] font-bold uppercase tracking-wider ${folder.tabClass}`}
              >
                {folder.pathTag}
              </div>

              {/* Manila Folder Body */}
              <div
                className={`grid grid-cols-1 items-center gap-8 p-6 shadow-[6px_6px_0_0_rgba(24,24,27,0.1)] sm:p-10 lg:grid-cols-12 ${folder.bodyClass}`}
              >
                <div className="lg:col-span-7">
                  <p
                    className={`mb-3 font-monoLabel text-[10px] font-bold uppercase tracking-[0.18em] ${folder.metaClass}`}
                  >
                    {folder.meta}
                  </p>
                  <h3 className="mb-4 font-jakarta text-3xl font-extrabold tracking-tight sm:text-4xl">
                    {folder.title}
                  </h3>
                  <p
                    className={`mb-7 max-w-xl font-jakarta text-sm leading-relaxed sm:text-base ${folder.descClass}`}
                  >
                    {folder.desc}
                  </p>
                  <Link
                    href={folder.href}
                    className={`inline-flex items-center gap-2 font-monoLabel text-xs font-bold uppercase tracking-wider transition-colors ${folder.linkClass}`}
                  >
                    <span>{folder.cta}</span>
                    <MoveRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                {/* Right Taped Visual */}
                <div className="lg:col-span-5">
                  <div
                    className={`relative mx-auto max-w-sm border border-[#18181B]/15 p-2.5 shadow-lg ${
                      index % 2 === 0 ? 'rotate-1' : '-rotate-1'
                    } ${folder.imageWrapClass}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute -top-2.5 left-6 h-4 w-14 -rotate-3 border border-[#18181B]/10 ${folder.tapeClass}`}
                    />
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute -top-2.5 right-6 h-4 w-14 rotate-3 border border-[#18181B]/10 ${folder.tapeClass}`}
                    />
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={folder.image}
                        alt={folder.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
