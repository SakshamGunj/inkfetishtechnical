'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import confetti from 'canvas-confetti';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Feather,
  Loader2,
  Lock,
  Plus,
  Send,
  Sparkles,
} from 'lucide-react';

import { saveLamoPaidState } from '@/lib/loveAtMinusOneVerifyClient';

export type PackageType = 'standard' | 'premium';

const MAX_SUBMISSIONS = 2;
const CHECKOUT_STORAGE_KEY = 'lamo_2027_author_checkout';

interface SavedSubmission {
  submissionId: string;
  submissionNumber: 1 | 2;
  submittedAt: string;
  submittedAtIst: string;
  packageType: PackageType;
  packageLabel: string;
  authorName: string;
  contact: string;
  entryType: string;
  theme: string;
  entryTitle: string;
  wordCount: number;
  entryContent: string;
}

const OPTIONAL_THEMES = [
  'Love',
  'Heartbreak',
  'Distance',
  'Healing',
  'Winter Nostalgia',
] as const;

const ENTRY_TYPES = ['Poetry', 'Prose / Letter', 'Short Story'] as const;

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}

function readStoredSubmissions(storageKey: string): SavedSubmission[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter(
        (item) =>
          item &&
          typeof item.submissionId === 'string' &&
          typeof item.entryTitle === 'string'
      );
    }
    // Migrate legacy single-object format cleanly
    if (parsed && typeof parsed.submissionId === 'string') {
      return [{ ...parsed, submissionNumber: 1 }];
    }
  } catch {
    // ignore storage errors
  }
  return [];
}

export function SubmissionPortalClient({ packageType }: { packageType: PackageType }) {
  const isPremium = packageType === 'premium';
  const storageKey = `lamo_2027_submissions_${packageType}`;
  const legacyKey = `lamo_2027_submission_${packageType}`;

  const [hydrated, setHydrated] = useState(false);
  const [submissions, setSubmissions] = useState<SavedSubmission[]>([]);
  const [writingSecondEntry, setWritingSecondEntry] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [orderId, setOrderId] = useState('');
  const [autoFilledName, setAutoFilledName] = useState(false);

  // Writer form fields
  const [authorName, setAuthorName] = useState('');
  const [contact, setContact] = useState('');
  const [entryTitle, setEntryTitle] = useState('');
  const [entryContent, setEntryContent] = useState('');
  const [entryType, setEntryType] = useState<string>('Poetry');
  const [theme, setTheme] = useState<string>('');
  const [website, setWebsite] = useState(''); // Honeypot

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const formTopRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      // Load saved submissions (new array key + legacy single key)
      const list = readStoredSubmissions(storageKey);
      const legacy = list.length === 0 ? readStoredSubmissions(legacyKey) : [];
      const combined = (list.length > 0 ? list : legacy).slice(0, MAX_SUBMISSIONS);
      setSubmissions(combined);

      // Auto-populate Author Name & Contact from checkout modal
      const checkoutRaw = window.localStorage.getItem(CHECKOUT_STORAGE_KEY);
      if (checkoutRaw) {
        const parsed = JSON.parse(checkoutRaw) as {
          customerName?: string;
          customerPhone?: string;
          customerEmail?: string;
          orderId?: string;
        };
        if (parsed.customerName) {
          setAuthorName(parsed.customerName);
          setAutoFilledName(true);
        }
        const preferredContact = parsed.customerPhone || parsed.customerEmail || '';
        if (preferredContact) {
          setContact(preferredContact);
        }
        if (parsed.orderId) {
          setOrderId(parsed.orderId);
        }
      } else if (combined[0]) {
        setAuthorName(combined[0].authorName);
        setContact(combined[0].contact);
        setAutoFilledName(true);
      }

      // Silently verify Cashfree order if returned from 3DS redirect & persist paid state to localStorage
      const params = new URLSearchParams(window.location.search);
      const returnedOrderId = params.get('order_id');
      if (returnedOrderId) {
        setOrderId(returnedOrderId);
        void fetch('/api/love-at-minus-one/verify-order', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ order_id: returnedOrderId }),
        })
          .then((r) => r.json())
          .then((data) => {
            if (data?.order_status === 'PAID' || data?.status === 'PAID') {
              saveLamoPaidState({
                packageType: data.package_type === 'premium' ? 'premium' : packageType,
                orderId: returnedOrderId,
              });
            }
          })
          .catch(() => {});
      }
    } catch {
      // ignore hydration errors
    } finally {
      setHydrated(true);
    }
  }, [storageKey, legacyKey]);

  const wordCount = countWords(entryContent);
  const remainingSlots = Math.max(0, MAX_SUBMISSIONS - submissions.length);
  const showForm = submissions.length === 0 || (writingSecondEntry && remainingSlots > 0);
  const nextEntryNumber: 1 | 2 = submissions.length === 0 ? 1 : 2;

  const handleCopyId = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleStartSecondSubmission = () => {
    setEntryTitle('');
    setEntryContent('');
    setTheme('');
    setError('');
    setWritingSecondEntry(true);
    window.setTimeout(() => {
      formTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (submissions.length >= MAX_SUBMISSIONS) {
      setError('You have already used both of your submission slots.');
      return;
    }

    const cleanName = authorName.trim();
    const cleanTitle = entryTitle.trim();
    const cleanContent = entryContent.trim();

    if (cleanName.length < 2) {
      setError('Please enter your author name (at least 2 characters).');
      return;
    }
    if (cleanTitle.length < 2) {
      setError('Please enter the title of your piece.');
      return;
    }
    if (countWords(cleanContent) < 10) {
      setError('Your entry should be at least 10 words long.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/love-at-minus-one/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          packageType,
          authorName: cleanName,
          contact: contact.trim(),
          entryType,
          theme: theme.trim(),
          entryTitle: cleanTitle,
          entryContent: cleanContent,
          submissionNumber: nextEntryNumber,
          orderId,
          website,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data?.submission) {
        throw new Error(data?.error || 'Could not submit your entry. Please try again.');
      }

      const savedItem: SavedSubmission = {
        ...data.submission,
        submissionNumber: nextEntryNumber,
      };
      const updatedList = [...submissions, savedItem].slice(0, MAX_SUBMISSIONS);
      setSubmissions(updatedList);
      setWritingSecondEntry(false);
      setEntryTitle('');
      setEntryContent('');
      setTheme('');

      try {
        window.localStorage.setItem(storageKey, JSON.stringify(updatedList));
      } catch {
        // ignore storage errors
      }

      confetti({
        particleCount: 70,
        spread: 65,
        origin: { y: 0.65 },
        colors: ['#C41E2B', '#24527A', '#FAF7F2'],
      });
    } catch (err: any) {
      setError(err?.message || 'Unable to submit right now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!hydrated) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-[#C41E2B]" />
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-[#FAF7F2] text-[#181414] selection:bg-[#C41E2B]/15 selection:text-[#9E1520] pb-16"
      style={{ fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif" }}
    >
      {/* Clean Editorial Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#EAE2D9]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link
            href="/love-at-minus-one"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#5D5551] hover:text-[#181414] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Back to Love at Minus One</span>
            <span className="sm:hidden">Back</span>
          </Link>

          <div className="flex items-center gap-2">
            <Feather className="w-4 h-4 text-[#C41E2B]" aria-hidden="true" />
            <span
              className="text-sm sm:text-base font-semibold text-[#181414]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Writer Submission Portal
            </span>
          </div>

          <span
            className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${
              isPremium
                ? 'bg-[#FFF5F5] border-[#F2C2C7] text-[#C41E2B]'
                : 'bg-[#EEF5FC] border-[#CFE2F4] text-[#24527A]'
            }`}
          >
            {isPremium ? 'Premium Box' : 'Standard'}
          </span>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 space-y-6">
        {/* Top Welcome & 2-Slot Status Banner */}
        <section className="rounded-2xl bg-gradient-to-br from-[#EEF5FC] via-white to-[#FAF7F2] border border-[#CFE2F4] p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#24527A]">
              <Sparkles className="w-3.5 h-3.5 text-[#C41E2B]" />
              <span>Love at Minus One · Winter Anthology 2027</span>
            </div>

            {/* Max 2 Submissions Slot Counter */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#D8E7F5] text-xs font-semibold text-[#181414]">
              <span className="text-[#C41E2B]">{submissions.length} / {MAX_SUBMISSIONS}</span>
              <span className="text-[#5D5551] font-normal">Submissions Used</span>
            </div>
          </div>

          <div className="space-y-1.5">
            <h1
              className="text-2xl sm:text-4xl font-semibold text-[#181414] leading-tight"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              {autoFilledName && authorName
                ? `Welcome, ${authorName.split(' ')[0]} — submit your piece`
                : 'Submit your manuscript'}
            </h1>
            <p className="text-sm text-[#5D5551] leading-relaxed">
              You can submit <strong>1 piece</strong> right now and up to a <strong>maximum of 2 submissions</strong> in total. All languages are accepted.
            </p>
          </div>
        </section>

        {/* Submitted Entries Receipt List */}
        {submissions.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2
                className="text-xl font-semibold text-[#181414]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Your Submitted {submissions.length === 1 ? 'Entry' : 'Entries'} ({submissions.length}/{MAX_SUBMISSIONS})
              </h2>
              {remainingSlots > 0 && !writingSecondEntry && (
                <button
                  type="button"
                  onClick={handleStartSecondSubmission}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C41E2B] hover:bg-[#9E1520] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Submit 2nd Entry (Optional)</span>
                </button>
              )}
            </div>

            <div className="space-y-3">
              {submissions.map((sub, idx) => (
                <article
                  key={sub.submissionId}
                  className="rounded-2xl bg-white border border-[#E7DFD6] p-5 sm:p-6 space-y-3 shadow-xs"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#15803D] bg-[#DCFCE7] px-2.5 py-0.5 rounded-full">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Entry #{idx + 1} Submitted
                        </span>
                        <span className="text-xs text-[#6E6662]">{sub.wordCount} words</span>
                      </div>
                      <h3
                        className="text-xl font-semibold text-[#181414]"
                        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                      >
                        {sub.entryTitle}
                      </h3>
                      <p className="text-xs text-[#5D5551]">
                        By <strong className="text-[#181414]">{sub.authorName}</strong> · {sub.entryType}
                        {sub.theme ? ` · ${sub.theme}` : ''}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopyId(sub.submissionId)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#E7DFD6] text-xs font-mono text-[#181414] hover:border-[#C41E2B] transition-colors cursor-pointer"
                    >
                      {copiedId === sub.submissionId ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#15803D]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-[#5D5551]" />
                          <span>{sub.submissionId}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-sm text-[#463F3C] whitespace-pre-wrap line-clamp-4 border-t border-[#F0EAE2] pt-3 leading-relaxed">
                    {sub.entryContent}
                  </p>
                </article>
              ))}
            </div>

            {/* Prompt to add optional 2nd entry OR Max Reached banner */}
            {remainingSlots > 0 && !writingSecondEntry ? (
              <div className="rounded-2xl bg-[#EEF5FC] border border-[#CFE2F4] p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <p className="text-sm font-semibold text-[#181414]">
                    Want to submit one more piece? (1 slot remaining)
                  </p>
                  <p className="text-xs text-[#495B6B]">
                    You’re all set with 1 entry, or you can add a 2nd poem/prose piece right now (max 2).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleStartSecondSubmission}
                  className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#24527A] hover:bg-[#1B3E5C] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add 2nd Submission</span>
                </button>
              </div>
            ) : remainingSlots === 0 ? (
              <div className="rounded-2xl bg-[#1A0E10] text-white p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5C6AA]">
                    <Lock className="w-3.5 h-3.5" /> All 2 Submission Slots Completed
                  </div>
                  <p className="text-sm text-white/80">
                    Thank you! Both of your entries have been saved to our editorial desk for Love at Minus One — Winter Anthology 2027.
                  </p>
                </div>
                <Link
                  href="/love-at-minus-one"
                  className="shrink-0 px-5 py-2.5 rounded-full bg-white text-[#9E1520] text-xs font-semibold hover:bg-[#FAF7F2] transition-colors"
                >
                  Return to Anthology
                </Link>
              </div>
            ) : null}
          </section>
        )}

        {/* WRITER SUBMISSION FORM (Entry #1 or Optional Entry #2) */}
        {showForm && (
          <section
            ref={formTopRef}
            className="rounded-2xl bg-white border border-[#E7DFD6] p-5 sm:p-8 shadow-xs space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#EFE9E2]">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C41E2B]">
                  Entry {nextEntryNumber} of {MAX_SUBMISSIONS} {nextEntryNumber === 2 ? '· Optional Bonus Slot' : ''}
                </p>
                <h2
                  className="text-xl sm:text-2xl font-semibold text-[#181414] mt-0.5"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {nextEntryNumber === 1 ? 'Write or Paste Your Piece' : 'Submit Your 2nd Piece'}
                </h2>
              </div>
              {writingSecondEntry && (
                <button
                  type="button"
                  onClick={() => setWritingSecondEntry(false)}
                  className="text-xs font-medium text-[#5D5551] hover:text-[#181414] underline cursor-pointer"
                >
                  Cancel 2nd Entry
                </button>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Hidden Honeypot */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              {/* Author Name (Auto-populated from Checkout) & Contact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="sub-author-name"
                    className="block text-xs font-semibold text-[#3A3330] mb-1.5"
                  >
                    Author Name <span className="text-[#C41E2B]">*</span>
                    {autoFilledName && (
                      <span className="ml-2 text-[10px] font-medium text-[#24527A] bg-[#EEF5FC] px-2 py-0.5 rounded-full">
                        Auto-filled
                      </span>
                    )}
                  </label>
                  <input
                    id="sub-author-name"
                    type="text"
                    required
                    placeholder="Your pen name / full name"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-lg bg-white border border-[#D9D0C7] text-[#181414] placeholder:text-[#9C928C] text-base sm:text-sm focus:outline-none focus:border-[#C41E2B]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="sub-contact"
                    className="block text-xs font-semibold text-[#3A3330] mb-1.5"
                  >
                    WhatsApp or Email <span className="text-[#8E8580] font-normal">(for confirmation)</span>
                  </label>
                  <input
                    id="sub-contact"
                    type="text"
                    placeholder="10-digit WhatsApp or email"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-lg bg-white border border-[#D9D0C7] text-[#181414] placeholder:text-[#9C928C] text-base sm:text-sm focus:outline-none focus:border-[#C41E2B]"
                  />
                </div>
              </div>

              {/* Title of Entry */}
              <div>
                <label
                  htmlFor="sub-title"
                  className="block text-xs font-semibold text-[#3A3330] mb-1.5"
                >
                  Title of Your Piece <span className="text-[#C41E2B]">*</span>
                </label>
                <input
                  id="sub-title"
                  type="text"
                  required
                  placeholder="e.g. The Chair Across From Mine"
                  value={entryTitle}
                  onChange={(e) => setEntryTitle(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-lg bg-white border border-[#D9D0C7] text-[#181414] placeholder:text-[#9C928C] text-base sm:text-sm focus:outline-none focus:border-[#C41E2B]"
                />
              </div>

              {/* Entry Type (Quick Pills) */}
              <div>
                <span className="block text-xs font-semibold text-[#3A3330] mb-2">
                  Format
                </span>
                <div className="flex flex-wrap gap-2">
                  {ENTRY_TYPES.map((type) => {
                    const active = entryType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setEntryType(type)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#181414] border-[#181414] text-white'
                            : 'bg-white border-[#D9D0C7] text-[#5D5551] hover:border-[#181414]'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Actual Entry Text */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <label
                    htmlFor="sub-content"
                    className="block text-xs font-semibold text-[#3A3330]"
                  >
                    Your Entry Text <span className="text-[#C41E2B]">*</span>
                  </label>
                  <span className="text-[11px] font-mono text-[#6E6662]">
                    {wordCount} {wordCount === 1 ? 'word' : 'words'}
                  </span>
                </div>
                <textarea
                  id="sub-content"
                  rows={10}
                  required
                  placeholder="Write or paste your poem, letter, or prose here... (English, Hindi, Hinglish, or any language)"
                  value={entryContent}
                  onChange={(e) => setEntryContent(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl bg-[#FAF7F2] border border-[#D9D0C7] text-[#181414] placeholder:text-[#9C928C] text-base sm:text-sm leading-relaxed focus:outline-none focus:border-[#C41E2B] focus:bg-white transition-colors resize-y"
                />
              </div>

              {/* Optional Theme Selector */}
              <div>
                <label
                  htmlFor="sub-theme"
                  className="block text-xs font-semibold text-[#3A3330] mb-2"
                >
                  Theme <span className="text-[#8E8580] font-normal">(optional)</span>
                </label>
                <div className="flex flex-wrap gap-2 mb-2.5">
                  {OPTIONAL_THEMES.map((t) => {
                    const active = theme === t;
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTheme(active ? '' : t)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#EEF5FC] border-[#24527A] text-[#24527A] font-semibold'
                            : 'bg-white border-[#E7DFD6] text-[#5D5551] hover:border-[#24527A]'
                        }`}
                      >
                        {t}
                      </button>
                    );
                  })}
                </div>
                <input
                  id="sub-theme"
                  type="text"
                  placeholder="Or type your own theme (optional)"
                  value={theme}
                  onChange={(e) => setTheme(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E7DFD6] text-[#181414] placeholder:text-[#9C928C] text-base sm:text-sm focus:outline-none focus:border-[#24527A]"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 text-xs text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-xl px-4 py-3"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[50px] py-3.5 px-6 rounded-full bg-[#C41E2B] hover:bg-[#9E1520] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting Entry {nextEntryNumber}...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>
                        {nextEntryNumber === 1
                          ? 'Submit Entry #1'
                          : 'Submit Final Entry (#2 of 2)'}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </section>
        )}
      </main>
    </div>
  );
}
