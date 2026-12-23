'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  readGlobalSummitSubmission,
  type GlobalSummitSubmissionRecord,
} from '@/lib/globalSummitVerifyClient';

export default function ThankYouClient() {
  const [data, setData] = useState<GlobalSummitSubmissionRecord | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const saved = readGlobalSummitSubmission();
    if (saved) {
      setData(saved);
    }
  }, []);

  const handleCopyId = () => {
    if (!data?.registrationId) return;
    navigator.clipboard?.writeText(data.registrationId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const firstName = data?.fullName ? data.fullName.trim().split(/\s+/)[0] : '';

  return (
    <div
      className="min-h-screen w-full relative overflow-x-clip md:py-6 lg:py-8 selection:bg-[#7E0C16] selection:text-[#F8E7BF]"
      style={{
        fontFamily: '"Plus Jakarta Sans", Inter, sans-serif',
        backgroundColor: '#070203',
        backgroundImage:
          'radial-gradient(ellipse at 82% 16%, rgba(142, 12, 24, 0.48) 0%, rgba(58, 5, 11, 0.35) 38%, rgba(7, 2, 3, 0.98) 76%), radial-gradient(ellipse at 12% 76%, rgba(112, 9, 19, 0.34) 0%, transparent 55%)',
      }}
    >
      <main
        className="relative mx-auto w-full max-w-[680px] min-h-screen md:min-h-0 text-[#EFE0BE] shadow-[0_0_100px_rgba(0,0,0,0.92)] md:border border-[#C89B54]/30"
        style={{ backgroundColor: '#110507' }}
      >
        {/* Top Compact Header */}
        <header className="relative bg-[#110507] pt-5 pb-3 px-4 sm:px-8 text-center border-b border-[#E8C47A]/15">
          <div className="mx-auto w-full max-w-[190px] sm:max-w-[240px]">
            <img
              src="/images/gls/summit-logo-2026.webp"
              alt="The Annual Global Literature Summit 2026"
              className="w-full h-auto select-none drop-shadow-[0_8px_22px_rgba(0,0,0,0.8)]"
            />
          </div>
          <div className="mt-2 inline-flex items-center gap-2 text-[11px] text-[#DFC89F]">
            <img
              src="/images/inkfetish_logo.webp"
              alt="ink.fetish"
              className="w-4 h-4 rounded-full object-cover ring-1 ring-[#E8C47A]/75"
            />
            <span>
              An Initiative by <strong className="text-[#FFF4CE]">ink.fetish</strong> · MSME &amp; GST Registered
            </span>
          </div>
        </header>

        {/* Main Confirmation Body */}
        <section className="px-4 sm:px-8 py-6 sm:py-8 space-y-5">
          <div className="rounded-[6px] border border-[#E8C47A]/35 bg-[#180509]/92 p-5 sm:p-7 text-center shadow-[0_18px_50px_rgba(0,0,0,0.65)]">
            {/* Wax-Seal Checkmark Medallion */}
            <div className="mx-auto w-14 h-14 rounded-full bg-gradient-to-b from-[#8A0E1A] to-[#4F060E] border-2 border-[#F2CE7C] text-[#FFF6DF] flex items-center justify-center shadow-[0_0_26px_rgba(232,196,122,0.3)]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                className="w-7 h-7 text-[#FFE8A8]"
                aria-hidden="true"
              >
                <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

            <p
              className="mt-4 text-[11px] font-bold uppercase tracking-[0.22em] text-[#E8C47A]"
              style={{ fontFamily: 'var(--font-cinzel), serif' }}
            >
              ✦ Official Submission Confirmed ✦
            </p>
            <h1
              className="mt-1.5 text-[28px] sm:text-[36px] leading-[1.15] bg-gradient-to-b from-[#FFF8DC] via-[#F0CA78] to-[#B88334] bg-clip-text text-transparent font-semibold"
              style={{ fontFamily: 'var(--font-cinzel), serif' }}
            >
              Thank You{firstName ? `, ${firstName}` : ''}!
            </h1>
            <p className="mt-2 text-[13.5px] sm:text-[14.5px] leading-[1.6] text-[#F4E6CA] max-w-[460px] mx-auto">
              Your writing has been officially submitted for{' '}
              <strong className="text-[#FFF8E4]">
                The Annual Global Literature Summit 2026
              </strong>
              . Our editorial jury will evaluate your work strictly within your category and age division.
            </p>

            {/* Copyable Folio ID Pill */}
            {data?.registrationId && (
              <div className="mt-4 inline-flex items-center gap-2.5 rounded-[5px] border border-[#E8C47A]/45 bg-[#2A060C]/80 px-4 py-2">
                <div className="text-left">
                  <span className="block text-[9.5px] uppercase tracking-[0.16em] text-[#E8C47A] font-semibold">
                    Official Folio ID
                  </span>
                  <span
                    className="block text-[16px] sm:text-[18px] font-bold tracking-[0.06em] text-[#FFF8E4]"
                    style={{ fontFamily: 'var(--font-cinzel), serif' }}
                  >
                    {data.registrationId}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyId}
                  className="px-2.5 py-1 rounded-[4px] bg-[#E8C47A]/18 border border-[#E8C47A]/45 text-[11px] font-semibold text-[#FFE8A8] hover:bg-[#E8C47A]/30 transition-colors cursor-pointer"
                >
                  {copied ? 'Copied ✓' : 'Copy'}
                </button>
              </div>
            )}

            {/* Submission Receipt Details */}
            {data && (
              <div className="mt-5 rounded-[5px] border border-[#E8C47A]/22 bg-[#0E0305]/90 p-4 text-left space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[12.5px]">
                  <div>
                    <span className="block text-[10.5px] uppercase tracking-[0.12em] text-[#C8A874]">
                      Author Name
                    </span>
                    <span className="font-semibold text-[#FFF6DF]">{data.fullName}</span>
                  </div>
                  <div>
                    <span className="block text-[10.5px] uppercase tracking-[0.12em] text-[#C8A874]">
                      Category &amp; Division
                    </span>
                    <span className="font-semibold text-[#FFF6DF]">
                      {data.category}
                    </span>
                    {data.ageDivision && (
                      <span className="block text-[11.5px] text-[#E8C47A]">{data.ageDivision}</span>
                    )}
                  </div>
                </div>

                <div className="border-t border-[#E8C47A]/15 pt-3 space-y-2">
                  <div className="flex items-start justify-between gap-2 text-[12.5px]">
                    <div>
                      <span className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#E8C47A] block">
                        Entry 1 Submitted
                      </span>
                      <span className="font-semibold text-[#FFF8E4]">{data.entry1Title}</span>
                    </div>
                    <span className="shrink-0 text-[11px] text-[#C8A874]">
                      {data.entry1Language} · {data.entry1WordCount} words
                    </span>
                  </div>

                  {data.entry2Title && (
                    <div className="flex items-start justify-between gap-2 text-[12.5px] pt-2 border-t border-white/[0.06]">
                      <div>
                        <span className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#E8C47A] block">
                          Entry 2 Submitted
                        </span>
                        <span className="font-semibold text-[#FFF8E4]">{data.entry2Title}</span>
                      </div>
                      <span className="shrink-0 text-[11px] text-[#C8A874]">
                        {data.entry2Language} · {data.entry2WordCount} words
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* What Happens Next Timeline Strip */}
            <div className="mt-5 rounded-[5px] border border-[#E8C47A]/25 bg-[#26070D]/75 p-4 text-left space-y-2.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FFE8A8] text-center">
                ✦ What Happens Next ✦
              </p>
              <ul className="space-y-2 text-[12.5px] text-[#F4E6CA]">
                <li className="flex items-start gap-2">
                  <span className="text-[#F2CE7C] shrink-0">✦</span>
                  <span>
                    <strong className="text-[#FFF8E4]">Daily Summit Updates:</strong> Keep an eye on
                    your WhatsApp &amp; email for jury progress and anthology updates.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#F2CE7C] shrink-0">✦</span>
                  <span>
                    <strong className="text-[#FFF8E4]">15th January — Live Award Ceremony:</strong>{' '}
                    Results, Top 10 Winners crowning &amp; Exclusive Podcast live on Zoom &amp; Google Meet.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#F2CE7C] shrink-0">✦</span>
                  <span>
                    <strong className="text-[#FFF8E4]">From 20th January — Prize Dispatch:</strong>{' '}
                    ₹20,000 digital cash payouts + free doorstep courier of Trophies, Medals, Certificates &amp; Writer ID Cards.
                  </span>
                </li>
              </ul>
            </div>

            {/* Actions */}
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/global-literature-summit"
                className="w-full sm:w-auto rounded-[5px] inline-flex items-center justify-center gap-2 px-7 py-3 min-h-[46px] bg-gradient-to-r from-[#B88334] via-[#F2CE7C] to-[#BC8738] text-[#140406] font-extrabold text-[13px] tracking-[0.04em] shadow-[0_8px_24px_rgba(212,162,76,0.3)] hover:brightness-105 transition-all"
              >
                <span>Return to Summit Home</span>
                <span aria-hidden="true">→</span>
              </Link>
              <a
                href="https://wa.me/919216681908?text=Hi%20ink.fetish%20Support%2C%20I%20just%20submitted%20my%20entry%20for%20Global%20Literature%20Summit%202026"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto rounded-[5px] inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] border border-[#E8C47A]/35 bg-white/[0.04] text-[#FFE8A8] font-semibold text-[12.5px] hover:bg-[#5E0912]/60 transition-colors"
              >
                <span>WhatsApp Support</span>
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
