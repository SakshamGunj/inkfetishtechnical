'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  MessageCircle,
  Mail,
  X,
  MoveRight,
  LifeBuoy,
} from 'lucide-react';

const WHATSAPP_URL =
  'https://wa.me/919216681908?text=Hi%20Inkfetish%20Support%2C%20I%20need%20help%20regarding...';

export function FloatingContact() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close on outside click or Escape key
  useEffect(() => {
    if (!isOpen) return;

    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  // Close popup on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Hide on immersive submission/app routes
  if (pathname?.startsWith('/poetry-festival-s2/')) return null;
  if (pathname?.startsWith('/anthology/honey-and-hurt')) return null;
  if (pathname?.startsWith('/anthology/suno-bharat')) return null;
  if (pathname?.startsWith('/love-at-minus-one')) return null;
  if (pathname?.startsWith('/people-choice-award/certificate')) return null;
  if (pathname?.startsWith('/great-indian-poetry-challenge/kit')) return null;
  if (pathname?.startsWith('/global-literature-summit')) return null;
  if (pathname?.startsWith('/the-human-archive')) return null;
  if (pathname?.startsWith('/anthology/the-human-archive')) return null;

  return (
    <div
      ref={containerRef}
      className="fixed right-4 bottom-[86px] z-50 sm:right-5 lg:bottom-6 lg:right-6"
    >
      {/* Modern Theme-Matched Support Popover */}
      {isOpen && (
        <div
          id="floating-support-card"
          role="dialog"
          aria-label="Inkfetish Writer Support"
          className="absolute right-0 bottom-16 w-[310px] overflow-hidden rounded-2xl border border-[#18181B]/15 bg-[#FAF8F3]/98 shadow-[0_20px_50px_rgba(24,24,27,0.18)] backdrop-blur-xl sm:w-[330px]"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-3 border-b border-[#18181B]/10 bg-[#D1FAE5]/70 px-5 py-4">
            <div>
              <p className="inline-flex items-center gap-1.5 font-monoLabel text-[9px] font-bold uppercase tracking-[0.18em] text-[#18181B]/75">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#10B981]"
                />
                WRITER SUPPORT DESK
              </p>
              <h3 className="mt-0.5 font-jakarta text-xl font-extrabold tracking-tight text-[#18181B]">
                How can we help?
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close support menu"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#18181B]/15 bg-white text-[#18181B] transition-colors hover:bg-[#18181B] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#3B82F6]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Action Cards */}
          <div className="space-y-2.5 p-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-xl border border-[#18181B]/10 bg-white p-3 shadow-xs transition-all hover:border-[#18181B]/30 hover:bg-[#F0FDF4]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D1FAE5] text-[#18181B]">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-monoLabel text-[9px] font-bold uppercase tracking-wider text-[#52525B]">
                  WHATSAPP · FASTEST
                </span>
                <span className="block truncate font-jakarta text-sm font-extrabold text-[#18181B]">
                  +91 92166 81908
                </span>
              </span>
              <MoveRight
                className="h-4 w-4 shrink-0 text-[#18181B]/45 transition-transform group-hover:translate-x-0.5 group-hover:text-[#18181B]"
                aria-hidden="true"
              />
            </a>

            <a
              href="mailto:help@inkfetish.in"
              className="group flex items-center gap-3 rounded-xl border border-[#18181B]/10 bg-white p-3 shadow-xs transition-all hover:border-[#18181B]/30 hover:bg-[#EFF6FF]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DBEAFE] text-[#18181B]">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-monoLabel text-[9px] font-bold uppercase tracking-wider text-[#52525B]">
                  SUPPORT EMAIL
                </span>
                <span className="block truncate font-jakarta text-sm font-extrabold text-[#18181B]">
                  help@inkfetish.in
                </span>
              </span>
              <MoveRight
                className="h-4 w-4 shrink-0 text-[#18181B]/45 transition-transform group-hover:translate-x-0.5 group-hover:text-[#18181B]"
                aria-hidden="true"
              />
            </a>

            <Link
              href="/support"
              onClick={() => setIsOpen(false)}
              className="group flex items-center gap-3 rounded-xl border border-[#18181B]/10 bg-white p-3 shadow-xs transition-all hover:border-[#18181B]/30 hover:bg-[#FEFCE8]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5C531]/90 text-[#18181B]">
                <LifeBuoy className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-monoLabel text-[9px] font-bold uppercase tracking-wider text-[#52525B]">
                  FAQS &amp; HELP HUB
                </span>
                <span className="block truncate font-jakarta text-sm font-extrabold text-[#18181B]">
                  Open Support Center
                </span>
              </span>
              <MoveRight
                className="h-4 w-4 shrink-0 text-[#18181B]/45 transition-transform group-hover:translate-x-0.5 group-hover:text-[#18181B]"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Footer Note */}
          <div className="border-t border-[#18181B]/10 bg-white/70 px-4 py-2.5 text-center">
            <p className="font-monoLabel text-[9px] font-bold uppercase tracking-wider text-[#52525B]">
              Mon–Sat · 10 AM – 7 PM IST · Replies in 2–4 hrs
            </p>
          </div>
        </div>
      )}

      {/* Modern Floating Pill Support Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="floating-support-card"
        aria-label={isOpen ? 'Close support menu' : 'Open Inkfetish support'}
        className={`inline-flex h-12 items-center justify-center gap-2 rounded-full border pl-2 pr-4 font-jakarta text-xs font-bold tracking-tight shadow-[0_10px_28px_rgba(24,24,27,0.22)] transition-all motion-safe:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] ${
          isOpen
            ? 'border-[#18181B]/20 bg-white text-[#18181B]'
            : 'border-[#18181B]/20 bg-[#18181B] text-white hover:bg-[#27272A]'
        }`}
      >
        {isOpen ? (
          <>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF8F3] text-[#18181B]">
              <X className="h-4 w-4 shrink-0" aria-hidden="true" />
            </span>
            <span>Close</span>
          </>
        ) : (
          <>
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#F5C531] text-[#18181B]">
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span
                aria-hidden="true"
                className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#18181B] bg-[#10B981]"
              />
            </span>
            <span>Support</span>
          </>
        )}
      </button>
    </div>
  );
}
