'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Feather,
  Crown,
  Copy,
  Check,
  ArrowRight,
  Pause,
  Play,
  CheckCircle2,
} from 'lucide-react';
import { WinterBackdrop } from './WinterBackdrop';

interface HubPackageCard {
  id: 'standard' | 'premium';
  title: string;
  badge: string;
  subtitle: string;
  href: string;
  isPremium: boolean;
}

const HUB_PACKAGES: HubPackageCard[] = [
  {
    id: 'standard',
    title: 'Standard Package',
    badge: 'Standard Edition',
    subtitle: 'Dedicated manuscript submission portal for Standard co-authors.',
    href: '/love-at-minus-one/submit/standard',
    isPremium: false,
  },
  {
    id: 'premium',
    title: 'Premium Package',
    badge: '✦ Premium Edition',
    subtitle: 'Dedicated manuscript submission portal for Premium co-authors.',
    href: '/love-at-minus-one/submit/premium',
    isPremium: true,
  },
];

export function PortalHubClient() {
  const [snowPaused, setSnowPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [copiedId, setCopiedId] = useState<'standard' | 'premium' | null>(null);
  const [submittedPackages, setSubmittedPackages] = useState<Record<'standard' | 'premium', boolean>>({
    standard: false,
    premium: false,
  });
  const [liveMsg, setLiveMsg] = useState('');

  useEffect(() => {
    setPrefersReducedMotion(
      typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );

    try {
      const hasStd = Boolean(window.localStorage.getItem('lamo_2027_submission_standard'));
      const hasPrm = Boolean(window.localStorage.getItem('lamo_2027_submission_premium'));
      setSubmittedPackages({ standard: hasStd, premium: hasPrm });
    } catch {
      // Ignore storage read failures cleanly.
    }
  }, []);

  const handleCopyLink = async (pkg: HubPackageCard) => {
    try {
      const fullUrl = `${window.location.origin}${pkg.href}`;
      await navigator.clipboard.writeText(fullUrl);
      setCopiedId(pkg.id);
      setLiveMsg(`Copied ${pkg.title} submission link to clipboard.`);
      window.setTimeout(() => setCopiedId(null), 2400);
    } catch {
      setLiveMsg(`Unable to copy link automatically. Use ${pkg.href}.`);
    }
  };

  return (
    <div className="relative min-h-screen text-[#FFF9F2] selection:bg-[#FDE6C4] selection:text-[#2B0307]">
      <WinterBackdrop variant="premium" snowPaused={snowPaused} />

      <div role="status" aria-live="polite" className="lamo-visually-hidden">
        {liveMsg}
      </div>

      {/* Minimal Top Navigation */}
      <header className="relative z-10 w-full max-w-4xl mx-auto px-5 sm:px-6 pt-6 flex items-center justify-between gap-4">
        <div className="inline-flex items-center gap-2 text-[#FFF9F2]/90">
          <Feather className="w-3.5 h-3.5 text-[#FDE6C4]/85" aria-hidden="true" />
          <span className="lamo-cinzel text-xs font-semibold tracking-[0.24em] uppercase">
            Inkfetish
          </span>
        </div>

        <button
          type="button"
          onClick={() => setSnowPaused((prev) => !prev)}
          className="lamo-focus-ring inline-flex items-center gap-1.5 text-[11px] text-[#FDE6C4]/65 hover:text-[#FFF9F2] transition-colors lamo-playfair py-1"
        >
          {snowPaused ? (
            <>
              <Play className="w-3 h-3" aria-hidden="true" />
              Resume Snow
            </>
          ) : (
            <>
              <Pause className="w-3 h-3" aria-hidden="true" />
              Pause Snow
            </>
          )}
        </button>
      </header>

      <main className="relative z-10 w-full max-w-4xl mx-auto px-5 sm:px-6 pt-10 pb-24">
        {/* Clean Editorial Hero */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="text-center mb-11"
        >
          <svg
            viewBox="0 0 240 48"
            className="w-36 h-8 mx-auto text-[#FDE6C4]/85 mb-2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M10 34 C60 34, 90 34, 110 26 C103 13, 115 4, 120 15 C125 4, 137 13, 130 26 C150 34, 180 34, 230 34" />
          </svg>

          <h1 className="lamo-cinzel text-3xl sm:text-5xl font-semibold tracking-[0.14em] text-[#FFF9F2] leading-tight">
            LOVE AT MINUS ONE
          </h1>

          <div className="mt-3 flex items-center justify-center gap-3">
            <span className="h-px w-10 sm:w-14 bg-[#FDE6C4]/35" aria-hidden="true" />
            <span className="lamo-playfair italic text-sm sm:text-base text-[#FDE6C4]/90">
              Winter Anthology 2027
            </span>
            <span className="h-px w-10 sm:w-14 bg-[#FDE6C4]/35" aria-hidden="true" />
          </div>

          <p className="mt-3 text-sm text-[#FDE6C4]/70 lamo-playfair max-w-lg mx-auto">
            Choose a package submission portal below or copy either link directly.
          </p>
        </motion.div>

        {/* Two Restrained Luxury Package Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {HUB_PACKAGES.map((pkg) => {
            const alreadySubmitted = submittedPackages[pkg.id];
            return (
              <section
                key={pkg.id}
                aria-labelledby={`pkg-${pkg.id}-title`}
                className={`relative overflow-hidden rounded-[28px] bg-[#1B0306]/78 backdrop-blur-2xl p-7 sm:p-8 flex flex-col justify-between border ${
                  pkg.isPremium
                    ? 'border-[#F5C97B]/32 shadow-[0_30px_90px_rgba(245,201,123,0.12)]'
                    : 'border-[#FDE6C4]/16 shadow-[0_30px_90px_rgba(0,0,0,0.65)]'
                }`}
              >
                {pkg.isPremium && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#F5C97B]/70 to-transparent"
                  />
                )}

                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 lamo-cinzel text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] border-b pb-0.5 ${
                        pkg.isPremium
                          ? 'text-[#F5C97B] border-[#F5C97B]/35'
                          : 'text-[#FDE6C4]/85 border-[#FDE6C4]/25'
                      }`}
                    >
                      {pkg.isPremium && <Crown className="w-3 h-3" aria-hidden="true" />}
                      {pkg.badge}
                    </span>

                    {alreadySubmitted && (
                      <span className="inline-flex items-center gap-1 text-xs text-emerald-200/90 lamo-playfair">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Submitted
                      </span>
                    )}
                  </div>

                  <div>
                    <h2
                      id={`pkg-${pkg.id}-title`}
                      className="lamo-cinzel text-2xl font-semibold text-[#FFF9F2] tracking-wide"
                    >
                      {pkg.title}
                    </h2>
                    <p className="lamo-playfair text-sm text-[#FDE6C4]/70 mt-2 leading-relaxed">
                      {pkg.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-[#FDE6C4]/12 space-y-3">
                  <div className="rounded-xl bg-[#120103]/70 border border-[#FDE6C4]/15 px-3.5 py-2.5 font-mono text-xs text-[#FDE6C4]/80 truncate">
                    {pkg.href}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <Link
                      href={pkg.href}
                      className={`lamo-btn lamo-focus-ring flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 lamo-cinzel text-xs font-bold uppercase tracking-[0.16em] transition-all ${
                        pkg.isPremium
                          ? 'bg-gradient-to-r from-[#F5C97B] to-[#FDE6C4] text-[#2B0307] hover:brightness-105'
                          : 'bg-[#FDE6C4] text-[#2B0307] hover:bg-[#FFF9F2]'
                      }`}
                    >
                      {alreadySubmitted ? 'View Entry' : 'Open Portal'}
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleCopyLink(pkg)}
                      className="lamo-btn lamo-focus-ring min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl border border-[#FDE6C4]/22 bg-[#120103]/60 px-4 py-3 lamo-cinzel text-xs font-semibold uppercase tracking-[0.14em] text-[#FDE6C4]/90 hover:border-[#FDE6C4]/45 transition-colors"
                    >
                      {copiedId === pkg.id ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          Copy Link
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </main>
    </div>
  );
}
