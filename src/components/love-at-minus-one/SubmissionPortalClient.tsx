'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Feather,
  Crown,
  CheckCircle2,
  Copy,
  Check,
  Pause,
  Play,
  AlertCircle,
  Send,
  Lock,
} from 'lucide-react';
import { WinterBackdrop } from './WinterBackdrop';

export type PackageType = 'standard' | 'premium';

interface SavedSubmission {
  submissionId: string;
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

type FieldKey =
  | 'authorName'
  | 'contact'
  | 'entryType'
  | 'customEntryType'
  | 'theme'
  | 'customTheme'
  | 'entryTitle'
  | 'entryContent';

const PACKAGE_CONFIG = {
  standard: {
    type: 'standard' as const,
    label: 'Standard',
    editionLabel: 'Standard Edition',
    subtitleCaps: 'Standard Package Submission',
    badgeText: 'Standard Package',
    storageKey: 'lamo_2027_submission_standard',
    submitLabel: 'Submit Standard Entry',
    accentText: 'text-[#FDE6C4]',
    editionText: 'text-[#FDE6C4]/85 border-[#FDE6C4]/25',
    activeOptionClass: 'bg-[#FDE6C4] text-[#2B0307] border-[#FFF9F2] shadow-sm',
    buttonClass: 'bg-[#FDE6C4] text-[#2B0307] hover:bg-[#FFF9F2]',
    cardBorder: 'border-[#FDE6C4]/16',
    cardGlow: 'shadow-[0_30px_90px_rgba(0,0,0,0.65)]',
  },
  premium: {
    type: 'premium' as const,
    label: 'Premium',
    editionLabel: '✦ Premium Edition',
    subtitleCaps: '✦ Premium Package Submission',
    badgeText: '✦ Premium Package',
    storageKey: 'lamo_2027_submission_premium',
    submitLabel: 'Submit Premium Entry',
    accentText: 'text-[#F5C97B]',
    editionText: 'text-[#F5C97B] border-[#F5C97B]/35',
    activeOptionClass:
      'bg-gradient-to-r from-[#F5C97B] to-[#FDE6C4] text-[#2B0307] border-[#FFF9F2] shadow-sm',
    buttonClass:
      'bg-gradient-to-r from-[#F5C97B] to-[#FDE6C4] text-[#2B0307] hover:brightness-105',
    cardBorder: 'border-[#F5C97B]/32',
    cardGlow: 'shadow-[0_30px_90px_rgba(245,201,123,0.12)]',
  },
} as const;

const ENTRY_TYPES = ['Poetry', 'Short Story', 'Prose / Letter', 'Other'] as const;
const THEMES = ['Love', 'Heartbreak', 'Relationships', 'Winter Nostalgia', 'Other'] as const;

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}

function parseSavedSubmission(raw: string | null): SavedSubmission | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<SavedSubmission>;
    if (
      parsed &&
      typeof parsed.submissionId === 'string' &&
      typeof parsed.authorName === 'string' &&
      typeof parsed.entryTitle === 'string' &&
      typeof parsed.entryContent === 'string'
    ) {
      return {
        submissionId: parsed.submissionId,
        submittedAt: typeof parsed.submittedAt === 'string' ? parsed.submittedAt : '',
        submittedAtIst: typeof parsed.submittedAtIst === 'string' ? parsed.submittedAtIst : 'Verified',
        packageType: parsed.packageType === 'premium' ? 'premium' : 'standard',
        packageLabel: parsed.packageLabel === 'Premium' ? 'Premium' : 'Standard',
        authorName: parsed.authorName,
        contact: typeof parsed.contact === 'string' ? parsed.contact : '',
        entryType: typeof parsed.entryType === 'string' ? parsed.entryType : 'Poetry',
        theme: typeof parsed.theme === 'string' ? parsed.theme : 'Love',
        entryTitle: parsed.entryTitle,
        wordCount: typeof parsed.wordCount === 'number' ? parsed.wordCount : countWords(parsed.entryContent),
        entryContent: parsed.entryContent,
      };
    }
  } catch {
    return null;
  }
  return null;
}

export function SubmissionPortalClient({ packageType }: { packageType: PackageType }) {
  const config = PACKAGE_CONFIG[packageType];

  const [hydrated, setHydrated] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [snowPaused, setSnowPaused] = useState(false);

  const [showIntro, setShowIntro] = useState(false);
  const [introBeat, setIntroBeat] = useState<1 | 2>(1);

  const [existingSubmission, setExistingSubmission] = useState<SavedSubmission | null>(null);
  const [justSubmitted, setJustSubmitted] = useState(false);
  const [copiedId, setCopiedId] = useState(false);

  // Form values
  const [authorName, setAuthorName] = useState('');
  const [contact, setContact] = useState('');
  const [entryType, setEntryType] = useState('');
  const [customEntryType, setCustomEntryType] = useState('');
  const [theme, setTheme] = useState('');
  const [customTheme, setCustomTheme] = useState('');
  const [entryTitle, setEntryTitle] = useState('');
  const [entryContent, setEntryContent] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot

  // Post-interaction validation state
  const [interacted, setInteracted] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [blurred, setBlurred] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [hasSubmittedAttempt, setHasSubmittedAttempt] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [liveAnnouncement, setLiveAnnouncement] = useState('');

  // Field refs for moving focus to the first invalid field on failed submit
  const authorNameRef = useRef<HTMLInputElement>(null);
  const contactRef = useRef<HTMLInputElement>(null);
  const firstEntryTypeRef = useRef<HTMLInputElement>(null);
  const customEntryTypeRef = useRef<HTMLInputElement>(null);
  const firstThemeRef = useRef<HTMLInputElement>(null);
  const customThemeRef = useRef<HTMLInputElement>(null);
  const entryTitleRef = useRef<HTMLInputElement>(null);
  const entryContentRef = useRef<HTMLTextAreaElement>(null);
  const receiptHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setPrefersReducedMotion(reduced);

    let saved: SavedSubmission | null = null;
    try {
      saved = parseSavedSubmission(window.localStorage.getItem(config.storageKey));
    } catch {
      saved = null;
    }

    if (saved) {
      setExistingSubmission(saved);
      setShowIntro(false);
      setHydrated(true);
      return;
    }

    setHydrated(true);
    if (reduced) {
      setShowIntro(false);
      return;
    }

    setShowIntro(true);
    setIntroBeat(1);

    const beat2Timer = window.setTimeout(() => setIntroBeat(2), 1300);
    const closeTimer = window.setTimeout(() => setShowIntro(false), 3100);

    return () => {
      window.clearTimeout(beat2Timer);
      window.clearTimeout(closeTimer);
    };
  }, [config.storageKey]);

  const wordCount = countWords(entryContent);

  // Compute current validation messages
  const fieldErrors: Partial<Record<FieldKey, string>> = {};
  const trimmedName = authorName.trim();
  if (trimmedName.length < 2) {
    fieldErrors.authorName = 'Enter your author name (at least 2 characters).';
  } else if (trimmedName.length > 120) {
    fieldErrors.authorName = 'Author name must be 120 characters or fewer.';
  }

  if (contact.trim().length > 120) {
    fieldErrors.contact = 'Contact info must be 120 characters or fewer.';
  }

  if (!entryType) {
    fieldErrors.entryType = 'Select your type of entry.';
  } else if (entryType === 'Other') {
    const custom = customEntryType.trim();
    if (custom.length < 2 || custom.length > 80) {
      fieldErrors.customEntryType = 'Specify your entry type (2 to 80 characters).';
    }
  }

  if (!theme) {
    fieldErrors.theme = 'Select a theme for your piece.';
  } else if (theme === 'Other') {
    const custom = customTheme.trim();
    if (custom.length < 2 || custom.length > 120) {
      fieldErrors.customTheme = 'Specify your custom theme (2 to 120 characters).';
    }
  }

  const trimmedTitle = entryTitle.trim();
  if (trimmedTitle.length < 2) {
    fieldErrors.entryTitle = 'Enter a title for your piece (at least 2 characters).';
  } else if (trimmedTitle.length > 200) {
    fieldErrors.entryTitle = 'Title must be 200 characters or fewer.';
  }

  if (wordCount < 10) {
    fieldErrors.entryContent = `Write or paste your entry (minimum 10 words; currently ${wordCount}).`;
  } else if (entryContent.trim().length > 50000) {
    fieldErrors.entryContent = 'Entry must be 50,000 characters or fewer.';
  }

  const isFieldInvalid = (key: FieldKey): boolean => {
    const hasAttemptedField = Boolean(hasSubmittedAttempt || (interacted[key] && blurred[key]));
    return hasAttemptedField && Boolean(fieldErrors[key]);
  };

  const markInteracted = (key: FieldKey) => {
    setInteracted((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
  };

  const markBlurred = (key: FieldKey) => {
    setBlurred((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
  };

  const focusFirstInvalidField = () => {
    const order: Array<{ key: FieldKey; ref: React.RefObject<HTMLElement | null> }> = [
      { key: 'authorName', ref: authorNameRef },
      { key: 'contact', ref: contactRef },
      { key: 'entryType', ref: firstEntryTypeRef },
      { key: 'customEntryType', ref: customEntryTypeRef },
      { key: 'theme', ref: firstThemeRef },
      { key: 'customTheme', ref: customThemeRef },
      { key: 'entryTitle', ref: entryTitleRef },
      { key: 'entryContent', ref: entryContentRef },
    ];

    for (const item of order) {
      if (fieldErrors[item.key] && item.ref.current) {
        item.ref.current.focus();
        break;
      }
    }
  };

  const handleCopySubmissionId = async () => {
    if (!existingSubmission) return;
    try {
      await navigator.clipboard.writeText(existingSubmission.submissionId);
      setCopiedId(true);
      setLiveAnnouncement(`Copied submission ID ${existingSubmission.submissionId} to clipboard.`);
      window.setTimeout(() => setCopiedId(false), 2400);
    } catch {
      setLiveAnnouncement('Unable to copy automatically. Please select and copy the ID shown.');
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError('');
    setHasSubmittedAttempt(true);

    const errorMessages = Object.values(fieldErrors).filter(Boolean);
    if (errorMessages.length > 0) {
      setLiveAnnouncement(
        `Please fix ${errorMessages.length} ${
          errorMessages.length === 1 ? 'field' : 'fields'
        } before submitting. ${errorMessages[0]}`
      );
      focusFirstInvalidField();
      return;
    }

    const resolvedEntryType = entryType === 'Other' ? customEntryType.trim() : entryType;
    const resolvedTheme = theme === 'Other' ? customTheme.trim() : theme;

    setIsSubmitting(true);
    setLiveAnnouncement('Submitting your entry to Love at Minus One...');

    try {
      const response = await fetch('/api/love-at-minus-one/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          packageType: config.type,
          authorName: trimmedName,
          contact: contact.trim(),
          entryType: resolvedEntryType,
          theme: resolvedTheme,
          entryTitle: trimmedTitle,
          entryContent: entryContent.trim(),
          website,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data?.ok || !data?.submission) {
        const msg = data?.error || 'Could not save your submission. Please review and try again.';
        setServerError(msg);
        setLiveAnnouncement(`Submission failed: ${msg}`);
        setIsSubmitting(false);
        return;
      }

      const savedRecord: SavedSubmission = data.submission;
      try {
        window.localStorage.setItem(config.storageKey, JSON.stringify(savedRecord));
      } catch {
        // Ignore storage quota errors cleanly; state still updates to submitted receipt.
      }

      setExistingSubmission(savedRecord);
      setJustSubmitted(true);
      setLiveAnnouncement(
        `Manuscript submitted successfully! Your submission ID is ${savedRecord.submissionId}.`
      );

      if (!prefersReducedMotion) {
        confetti({
          particleCount: 90,
          spread: 70,
          origin: { y: 0.62 },
          colors: ['#FDE6C4', '#F5C97B', '#991B1B', '#FFF9F2'],
        });
      }

      window.setTimeout(() => {
        receiptHeadingRef.current?.focus();
      }, 60);
    } catch {
      const msg = 'Network error while saving your entry. Please check your connection and try again.';
      setServerError(msg);
      setLiveAnnouncement(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen text-[#FFF9F2] selection:bg-[#FDE6C4] selection:text-[#2B0307]">
      <WinterBackdrop variant={packageType} snowPaused={snowPaused} />

      {/* Single polite live region for screen-reader status & validation feedback */}
      <div role="status" aria-live="polite" className="lamo-visually-hidden">
        {liveAnnouncement}
      </div>

      {/* Cinematic Opening Animation (First Visit Only, Skippable) */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            key="lamo-intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.55, ease: 'easeInOut' } }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6 text-center"
            style={{
              background:
                'radial-gradient(ellipse at center, #5E0912 0%, #2B0307 58%, #100103 100%)',
            }}
          >
            <button
              type="button"
              onClick={() => setShowIntro(false)}
              className="lamo-focus-ring absolute top-6 right-6 px-3.5 py-1.5 rounded-full border border-[#FDE6C4]/25 bg-black/20 text-[11px] uppercase tracking-[0.22em] text-[#FDE6C4]/85 hover:bg-[#FDE6C4]/10 transition-colors lamo-cinzel"
            >
              Skip
            </button>

            <AnimatePresence mode="wait">
              {introBeat === 1 ? (
                <motion.div
                  key="intro-beat-1"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.55 }}
                  className="max-w-md space-y-5"
                >
                  <svg
                    viewBox="0 0 240 64"
                    className="w-40 h-10 mx-auto text-[#FDE6C4]/90"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  >
                    <motion.path
                      d="M12 42 C58 42, 88 42, 108 32 C100 18, 114 8, 120 20 C126 8, 140 18, 132 32 C152 42, 182 42, 228 42"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.0, ease: 'easeInOut' }}
                    />
                  </svg>
                  <p className="lamo-cinzel text-xs tracking-[0.3em] uppercase text-[#FDE6C4]/85">
                    Inkfetish Presents
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="intro-beat-2"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.03 }}
                  transition={{ duration: 0.6 }}
                  className="max-w-2xl space-y-4"
                >
                  <p
                    className={`lamo-cinzel text-[11px] uppercase tracking-[0.28em] ${config.accentText}`}
                  >
                    {config.editionLabel}
                  </p>

                  <h2 className="lamo-cinzel text-3xl sm:text-5xl font-semibold tracking-[0.14em] text-[#FFF9F2] leading-tight">
                    LOVE AT MINUS ONE
                  </h2>

                  <div className="flex items-center justify-center gap-3 pt-1">
                    <span className="h-px w-10 bg-[#FDE6C4]/35" aria-hidden="true" />
                    <span className="lamo-playfair italic text-base sm:text-lg text-[#FDE6C4]/90">
                      Winter Anthology 2027
                    </span>
                    <span className="h-px w-10 bg-[#FDE6C4]/35" aria-hidden="true" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Minimal Editorial Top Bar */}
      <header className="relative z-10 w-full max-w-2xl mx-auto px-5 sm:px-6 pt-6 flex items-center justify-between gap-4">
        <div className="inline-flex items-center gap-2 text-[#FFF9F2]/90">
          <Feather className="w-3.5 h-3.5 text-[#FDE6C4]/85" aria-hidden="true" />
          <span className="lamo-cinzel text-xs font-semibold tracking-[0.24em] uppercase">
            Inkfetish
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span
            className={`lamo-cinzel text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] border-b pb-0.5 ${config.editionText}`}
          >
            {config.editionLabel}
          </span>

          {/* Accessible Pause / Resume button for ambient snow & stars (no aria-pressed because label toggles) */}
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
        </div>
      </header>

      {/* Main Centered Book-Plate Container */}
      <main className="relative z-10 w-full max-w-2xl mx-auto px-5 sm:px-6 pt-8 pb-24">
        {/* Clean Editorial Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="text-center mb-9 sm:mb-10"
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

          <p
            className={`mt-2.5 lamo-cinzel text-[10px] sm:text-[11px] uppercase tracking-[0.24em] ${config.accentText}/85`}
          >
            {config.subtitleCaps}
          </p>
        </motion.div>

        {/* Hydration Gate */}
        {!hydrated ? (
          <div
            className={`rounded-[28px] bg-[#1B0306]/78 backdrop-blur-2xl border ${config.cardBorder} p-12 text-center space-y-3 ${config.cardGlow}`}
          >
            <Feather className="w-6 h-6 text-[#FDE6C4]/80 mx-auto animate-pulse" aria-hidden="true" />
            <p className="lamo-cinzel text-xs uppercase tracking-[0.24em] text-[#FDE6C4]/75">
              Opening Portal...
            </p>
          </div>
        ) : existingSubmission ? (
          /* ALREADY SUBMITTED / CONFIRMATION RECEIPT VIEW */
          <motion.section
            key="already-submitted"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            aria-labelledby="lamo-receipt-heading"
            className={`relative overflow-hidden rounded-[28px] bg-[#1B0306]/82 backdrop-blur-2xl border ${config.cardBorder} p-6 sm:p-11 space-y-8 ${config.cardGlow}`}
          >
            {packageType === 'premium' && (
              <div
                aria-hidden="true"
                className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#F5C97B]/70 to-transparent"
              />
            )}

            <div className="text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#FDE6C4]/10 border border-[#FDE6C4]/25 flex items-center justify-center mx-auto">
                {justSubmitted ? (
                  <CheckCircle2 className="w-6 h-6 text-[#FDE6C4]" aria-hidden="true" />
                ) : (
                  <Lock className="w-5 h-5 text-[#FDE6C4]" aria-hidden="true" />
                )}
              </div>

              <p className={`lamo-cinzel text-[11px] uppercase tracking-[0.24em] ${config.accentText}`}>
                {packageType === 'premium' && (
                  <Crown className="w-3.5 h-3.5 inline mr-1.5 -mt-0.5" aria-hidden="true" />
                )}
                {config.badgeText}
              </p>

              <h2
                id="lamo-receipt-heading"
                ref={receiptHeadingRef}
                tabIndex={-1}
                className="lamo-cinzel text-2xl sm:text-3xl font-semibold text-[#FFF9F2] tracking-wide focus:outline-none"
              >
                {justSubmitted ? 'Manuscript Submitted' : 'You Have Already Submitted'}
              </h2>

              <p className="lamo-playfair text-sm text-[#FDE6C4]/78 max-w-md mx-auto leading-relaxed">
                {justSubmitted
                  ? 'Your entry for Love at Minus One has been recorded and locked for this edition.'
                  : `An entry for the ${config.label} Package has already been submitted from this browser.`}
              </p>
            </div>

            {/* Minimal Reference ID Row */}
            <div className="rounded-2xl bg-[#120103]/70 border border-[#FDE6C4]/18 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="lamo-cinzel text-[10px] uppercase tracking-[0.22em] text-[#FDE6C4]/60">
                  Reference ID
                </p>
                <p className="font-mono text-base sm:text-lg font-semibold text-[#FFF9F2] mt-0.5 tracking-wider">
                  {existingSubmission.submissionId}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopySubmissionId}
                className={`lamo-btn lamo-focus-ring inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl font-semibold text-xs uppercase tracking-[0.16em] lamo-cinzel transition-all ${config.buttonClass}`}
              >
                {copiedId ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    Copy ID
                  </>
                )}
              </button>
            </div>

            {/* Airy Hairline Key-Value Summary */}
            <dl className="divide-y divide-[#FDE6C4]/12 border-y border-[#FDE6C4]/12 text-sm">
              <div className="py-3.5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <dt className="lamo-cinzel text-[10px] uppercase tracking-[0.2em] text-[#FDE6C4]/60">
                    Author Name
                  </dt>
                  <dd className="lamo-playfair text-base text-[#FFF9F2] mt-0.5">
                    {existingSubmission.authorName}
                  </dd>
                </div>
                <div>
                  <dt className="lamo-cinzel text-[10px] uppercase tracking-[0.2em] text-[#FDE6C4]/60">
                    Package
                  </dt>
                  <dd className={`lamo-playfair text-base mt-0.5 ${config.accentText}`}>
                    {existingSubmission.packageLabel} Package
                  </dd>
                </div>
              </div>

              <div className="py-3.5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <dt className="lamo-cinzel text-[10px] uppercase tracking-[0.2em] text-[#FDE6C4]/60">
                    Type of Entry
                  </dt>
                  <dd className="lamo-playfair text-base text-[#FFF9F2] mt-0.5">
                    {existingSubmission.entryType}
                  </dd>
                </div>
                <div>
                  <dt className="lamo-cinzel text-[10px] uppercase tracking-[0.2em] text-[#FDE6C4]/60">
                    Theme
                  </dt>
                  <dd className="lamo-playfair text-base text-[#FFF9F2] mt-0.5">
                    {existingSubmission.theme}
                  </dd>
                </div>
              </div>

              <div className="py-3.5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <dt className="lamo-cinzel text-[10px] uppercase tracking-[0.2em] text-[#FDE6C4]/60">
                    Entry Title
                  </dt>
                  <dd className="lamo-playfair text-base text-[#FFF9F2] mt-0.5">
                    {existingSubmission.entryTitle}
                  </dd>
                </div>
                <div>
                  <dt className="lamo-cinzel text-[10px] uppercase tracking-[0.2em] text-[#FDE6C4]/60">
                    Submitted
                  </dt>
                  <dd className="lamo-playfair text-sm text-[#FFF9F2]/90 mt-0.5">
                    {existingSubmission.submittedAtIst} · {existingSubmission.wordCount} words
                  </dd>
                </div>
              </div>

              {existingSubmission.contact && (
                <div className="py-3.5">
                  <dt className="lamo-cinzel text-[10px] uppercase tracking-[0.2em] text-[#FDE6C4]/60">
                    Contact
                  </dt>
                  <dd className="lamo-playfair text-base text-[#FFF9F2] mt-0.5">
                    {existingSubmission.contact}
                  </dd>
                </div>
              )}
            </dl>

            {/* Saved Manuscript Preview (non-clipped focus container) */}
            <div className="space-y-2.5">
              <p className="lamo-cinzel text-[10px] uppercase tracking-[0.2em] text-[#FDE6C4]/65">
                Your Submitted Entry
              </p>
              <div
                tabIndex={0}
                aria-label="Submitted manuscript preview"
                className="lamo-focus-ring rounded-2xl bg-[#120103]/75 border border-[#FDE6C4]/15 p-5 max-h-64 overflow-y-auto whitespace-pre-wrap lamo-playfair text-base leading-8 text-[#FFF9F2]/92"
              >
                {existingSubmission.entryContent}
              </div>
            </div>
          </motion.section>
        ) : (
          /* MONOLITHIC QUIET-LUXURY SUBMISSION FORM */
          <section
            aria-labelledby="lamo-form-heading"
            className={`relative overflow-hidden rounded-[28px] bg-[#1B0306]/78 backdrop-blur-2xl border ${config.cardBorder} p-6 sm:p-11 ${config.cardGlow}`}
          >
            {packageType === 'premium' && (
              <div
                aria-hidden="true"
                className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#F5C97B]/70 to-transparent"
              />
            )}

            <h2 id="lamo-form-heading" className="lamo-visually-hidden">
              {config.label} Package Manuscript Submission Form
            </h2>

            {serverError && (
              <div
                role="alert"
                className="mb-6 rounded-xl bg-red-950/65 border border-red-300/40 p-4 flex items-start gap-3 text-red-100 lamo-playfair text-sm"
              >
                <AlertCircle className="w-5 h-5 text-red-300 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{serverError}</span>
              </div>
            )}

            <form
              method="POST"
              action="/api/love-at-minus-one/submit"
              onSubmit={handleSubmit}
              noValidate
              aria-labelledby="lamo-form-heading"
              className="space-y-7"
            >
              {/* Hidden Honeypot against automated spam */}
              <div className="lamo-visually-hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              {/* 1. Author Name */}
              <div className="flex flex-col">
                <label
                  htmlFor="authorName"
                  className="lamo-cinzel text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FDE6C4]/85"
                >
                  Author Name <span aria-hidden="true" className={config.accentText}>*</span>
                </label>
                <span
                  id="authorName-hint"
                  className="lamo-playfair text-xs text-[#FDE6C4]/55 mt-1 mb-2"
                >
                  Printed name or pen name.
                </span>
                <input
                  ref={authorNameRef}
                  id="authorName"
                  name="authorName"
                  type="text"
                  required
                  minLength={2}
                  maxLength={120}
                  autoComplete="name"
                  enterKeyHint="next"
                  value={authorName}
                  onChange={(e) => {
                    markInteracted('authorName');
                    setAuthorName(e.target.value);
                  }}
                  onBlur={() => markBlurred('authorName')}
                  aria-invalid={isFieldInvalid('authorName') ? 'true' : 'false'}
                  aria-describedby={
                    isFieldInvalid('authorName')
                      ? 'authorName-hint authorName-error'
                      : 'authorName-hint'
                  }
                  data-error="authorName-error"
                  placeholder="Aarav Sharma"
                  className={`lamo-input w-full rounded-xl bg-[#120103]/70 border border-[#FDE6C4]/18 hover:border-[#FDE6C4]/35 px-4 py-3.5 text-[#FFF9F2] placeholder:text-[#FDE6C4]/30 transition-colors ${
                    isFieldInvalid('authorName') ? 'lamo-field-invalid' : ''
                  }`}
                />
                <div
                  id="authorName-error"
                  data-visible={isFieldInvalid('authorName') ? 'true' : 'false'}
                  className="lamo-error-msg lamo-playfair"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{fieldErrors.authorName}</span>
                </div>
              </div>

              {/* 2. Optional WhatsApp / Email */}
              <div className="flex flex-col">
                <label
                  htmlFor="contact"
                  className="lamo-cinzel text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FDE6C4]/85"
                >
                  WhatsApp or Email{' '}
                  <span className="text-[#FDE6C4]/45 font-normal">(Optional)</span>
                </label>
                <span
                  id="contact-hint"
                  className="lamo-playfair text-xs text-[#FDE6C4]/55 mt-1 mb-2"
                >
                  For editorial confirmation.
                </span>
                <input
                  ref={contactRef}
                  id="contact"
                  name="contact"
                  type="text"
                  maxLength={120}
                  autoComplete="email"
                  enterKeyHint="next"
                  value={contact}
                  onChange={(e) => {
                    markInteracted('contact');
                    setContact(e.target.value);
                  }}
                  onBlur={() => markBlurred('contact')}
                  aria-invalid={isFieldInvalid('contact') ? 'true' : 'false'}
                  aria-describedby={
                    isFieldInvalid('contact') ? 'contact-hint contact-error' : 'contact-hint'
                  }
                  data-error="contact-error"
                  placeholder="+91 98765 43210 or writer@example.com"
                  className={`lamo-input w-full rounded-xl bg-[#120103]/70 border border-[#FDE6C4]/18 hover:border-[#FDE6C4]/35 px-4 py-3.5 text-[#FFF9F2] placeholder:text-[#FDE6C4]/30 transition-colors ${
                    isFieldInvalid('contact') ? 'lamo-field-invalid' : ''
                  }`}
                />
                <div
                  id="contact-error"
                  data-visible={isFieldInvalid('contact') ? 'true' : 'false'}
                  className="lamo-error-msg lamo-playfair"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{fieldErrors.contact}</span>
                </div>
              </div>

              {/* 3. Type of Entry */}
              <fieldset
                className="space-y-2.5"
                aria-invalid={isFieldInvalid('entryType') ? 'true' : 'false'}
                aria-describedby={isFieldInvalid('entryType') ? 'entryType-error' : undefined}
              >
                <legend className="lamo-cinzel text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FDE6C4]/85">
                  Type of Entry <span aria-hidden="true" className={config.accentText}>*</span>
                </legend>

                <div
                  className={`grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1 ${
                    isFieldInvalid('entryType') ? 'lamo-field-invalid' : ''
                  }`}
                >
                  {ENTRY_TYPES.map((option, idx) => {
                    const id = `entryType-${option.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;
                    const checked = entryType === option;
                    return (
                      <div key={option} className="relative">
                        <input
                          ref={idx === 0 ? firstEntryTypeRef : undefined}
                          id={id}
                          type="radio"
                          name="entryType"
                          value={option}
                          required
                          checked={checked}
                          onChange={(e) => {
                            markInteracted('entryType');
                            markBlurred('entryType');
                            setEntryType(e.target.value);
                          }}
                          className="lamo-visually-hidden lamo-radio-input"
                        />
                        <label
                          htmlFor={id}
                          className={`lamo-radio-card min-h-[48px] flex items-center justify-center text-center rounded-xl border px-3 py-2.5 text-sm font-medium cursor-pointer transition-colors lamo-playfair ${
                            checked
                              ? config.activeOptionClass
                              : 'bg-[#120103]/60 text-[#FFF9F2]/90 border-[#FDE6C4]/18 hover:border-[#FDE6C4]/45'
                          }`}
                        >
                          {option}
                        </label>
                      </div>
                    );
                  })}
                </div>
                <div
                  id="entryType-error"
                  data-visible={isFieldInvalid('entryType') ? 'true' : 'false'}
                  className="lamo-error-msg lamo-playfair"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{fieldErrors.entryType}</span>
                </div>
              </fieldset>

              {/* Conditional Custom Entry Type */}
              {entryType === 'Other' && (
                <div className="flex flex-col">
                  <label
                    htmlFor="customEntryType"
                    className="lamo-cinzel text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FDE6C4]/85"
                  >
                    Specify Format <span aria-hidden="true" className={config.accentText}>*</span>
                  </label>
                  <input
                    ref={customEntryTypeRef}
                    id="customEntryType"
                    name="customEntryType"
                    type="text"
                    required
                    minLength={2}
                    maxLength={80}
                    value={customEntryType}
                    onChange={(e) => {
                      markInteracted('customEntryType');
                      setCustomEntryType(e.target.value);
                    }}
                    onBlur={() => markBlurred('customEntryType')}
                    aria-invalid={isFieldInvalid('customEntryType') ? 'true' : 'false'}
                    aria-describedby={
                      isFieldInvalid('customEntryType') ? 'customEntryType-error' : undefined
                    }
                    data-error="customEntryType-error"
                    placeholder="e.g. Micro-tale or Shayari"
                    className={`mt-2 lamo-input w-full rounded-xl bg-[#120103]/70 border border-[#FDE6C4]/18 hover:border-[#FDE6C4]/35 px-4 py-3.5 text-[#FFF9F2] placeholder:text-[#FDE6C4]/30 transition-colors ${
                      isFieldInvalid('customEntryType') ? 'lamo-field-invalid' : ''
                    }`}
                  />
                  <div
                    id="customEntryType-error"
                    data-visible={isFieldInvalid('customEntryType') ? 'true' : 'false'}
                    className="lamo-error-msg lamo-playfair"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{fieldErrors.customEntryType}</span>
                  </div>
                </div>
              )}

              {/* 4. Theme */}
              <fieldset
                className="space-y-2.5"
                aria-invalid={isFieldInvalid('theme') ? 'true' : 'false'}
                aria-describedby={isFieldInvalid('theme') ? 'theme-error' : undefined}
              >
                <legend className="lamo-cinzel text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FDE6C4]/85">
                  Theme <span aria-hidden="true" className={config.accentText}>*</span>
                </legend>

                <div
                  className={`flex flex-wrap gap-2.5 pt-1 ${
                    isFieldInvalid('theme') ? 'lamo-field-invalid' : ''
                  }`}
                >
                  {THEMES.map((option, idx) => {
                    const id = `theme-${option.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;
                    const checked = theme === option;
                    return (
                      <div key={option} className="relative">
                        <input
                          ref={idx === 0 ? firstThemeRef : undefined}
                          id={id}
                          type="radio"
                          name="theme"
                          value={option}
                          required
                          checked={checked}
                          onChange={(e) => {
                            markInteracted('theme');
                            markBlurred('theme');
                            setTheme(e.target.value);
                          }}
                          className="lamo-visually-hidden lamo-radio-input"
                        />
                        <label
                          htmlFor={id}
                          className={`lamo-radio-card min-h-[48px] inline-flex items-center justify-center rounded-full border px-4 py-2 text-sm font-medium cursor-pointer transition-colors lamo-playfair ${
                            checked
                              ? config.activeOptionClass
                              : 'bg-[#120103]/60 text-[#FFF9F2]/90 border-[#FDE6C4]/18 hover:border-[#FDE6C4]/45'
                          }`}
                        >
                          {option}
                        </label>
                      </div>
                    );
                  })}
                </div>
                <div
                  id="theme-error"
                  data-visible={isFieldInvalid('theme') ? 'true' : 'false'}
                  className="lamo-error-msg lamo-playfair"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{fieldErrors.theme}</span>
                </div>
              </fieldset>

              {/* Conditional Custom Theme */}
              {theme === 'Other' && (
                <div className="flex flex-col">
                  <label
                    htmlFor="customTheme"
                    className="lamo-cinzel text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FDE6C4]/85"
                  >
                    Custom Theme <span aria-hidden="true" className={config.accentText}>*</span>
                  </label>
                  <input
                    ref={customThemeRef}
                    id="customTheme"
                    name="customTheme"
                    type="text"
                    required
                    minLength={2}
                    maxLength={120}
                    value={customTheme}
                    onChange={(e) => {
                      markInteracted('customTheme');
                      setCustomTheme(e.target.value);
                    }}
                    onBlur={() => markBlurred('customTheme')}
                    aria-invalid={isFieldInvalid('customTheme') ? 'true' : 'false'}
                    aria-describedby={
                      isFieldInvalid('customTheme') ? 'customTheme-error' : undefined
                    }
                    data-error="customTheme-error"
                    placeholder="e.g. Unspoken Goodbye in December"
                    className={`mt-2 lamo-input w-full rounded-xl bg-[#120103]/70 border border-[#FDE6C4]/18 hover:border-[#FDE6C4]/35 px-4 py-3.5 text-[#FFF9F2] placeholder:text-[#FDE6C4]/30 transition-colors ${
                      isFieldInvalid('customTheme') ? 'lamo-field-invalid' : ''
                    }`}
                  />
                  <div
                    id="customTheme-error"
                    data-visible={isFieldInvalid('customTheme') ? 'true' : 'false'}
                    className="lamo-error-msg lamo-playfair"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{fieldErrors.customTheme}</span>
                  </div>
                </div>
              )}

              {/* 5. Entry Title */}
              <div className="flex flex-col">
                <label
                  htmlFor="entryTitle"
                  className="lamo-cinzel text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FDE6C4]/85"
                >
                  Title of Your Entry <span aria-hidden="true" className={config.accentText}>*</span>
                </label>
                <span
                  id="entryTitle-hint"
                  className="lamo-playfair text-xs text-[#FDE6C4]/55 mt-1 mb-2"
                >
                  Official printed title.
                </span>
                <input
                  ref={entryTitleRef}
                  id="entryTitle"
                  name="entryTitle"
                  type="text"
                  required
                  minLength={2}
                  maxLength={200}
                  enterKeyHint="next"
                  value={entryTitle}
                  onChange={(e) => {
                    markInteracted('entryTitle');
                    setEntryTitle(e.target.value);
                  }}
                  onBlur={() => markBlurred('entryTitle')}
                  aria-invalid={isFieldInvalid('entryTitle') ? 'true' : 'false'}
                  aria-describedby={
                    isFieldInvalid('entryTitle')
                      ? 'entryTitle-hint entryTitle-error'
                      : 'entryTitle-hint'
                  }
                  data-error="entryTitle-error"
                  placeholder="Letters Left in the Frost"
                  className={`lamo-input w-full rounded-xl bg-[#120103]/70 border border-[#FDE6C4]/18 hover:border-[#FDE6C4]/35 px-4 py-3.5 text-[#FFF9F2] placeholder:text-[#FDE6C4]/30 transition-colors ${
                    isFieldInvalid('entryTitle') ? 'lamo-field-invalid' : ''
                  }`}
                />
                <div
                  id="entryTitle-error"
                  data-visible={isFieldInvalid('entryTitle') ? 'true' : 'false'}
                  className="lamo-error-msg lamo-playfair"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{fieldErrors.entryTitle}</span>
                </div>
              </div>

              {/* 6. Actual Entry */}
              <div className="flex flex-col">
                <div className="flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="entryContent"
                    className="lamo-cinzel text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FDE6C4]/85"
                  >
                    Your Actual Entry <span aria-hidden="true" className={config.accentText}>*</span>
                  </label>
                  <span className="text-[11px] font-mono text-[#FDE6C4]/55">
                    {wordCount} {wordCount === 1 ? 'word' : 'words'} · min 10
                  </span>
                </div>
                <span
                  id="entryContent-hint"
                  className="lamo-playfair text-xs text-[#FDE6C4]/55 mt-1 mb-2"
                >
                  Line breaks are preserved as typed.
                </span>
                <textarea
                  ref={entryContentRef}
                  id="entryContent"
                  name="entryContent"
                  required
                  spellCheck={true}
                  value={entryContent}
                  onChange={(e) => {
                    markInteracted('entryContent');
                    setEntryContent(e.target.value);
                  }}
                  onBlur={() => markBlurred('entryContent')}
                  aria-invalid={isFieldInvalid('entryContent') ? 'true' : 'false'}
                  aria-describedby={
                    isFieldInvalid('entryContent')
                      ? 'entryContent-hint entryContent-error'
                      : 'entryContent-hint'
                  }
                  data-error="entryContent-error"
                  placeholder="Write or paste your poem or short story here..."
                  className={`lamo-textarea rounded-2xl bg-[#120103]/75 border border-[#FDE6C4]/18 hover:border-[#FDE6C4]/35 p-5 text-[#FFF9F2] leading-8 placeholder:text-[#FDE6C4]/30 transition-colors ${
                    isFieldInvalid('entryContent') ? 'lamo-field-invalid' : ''
                  }`}
                />
                <div
                  id="entryContent-error"
                  data-visible={isFieldInvalid('entryContent') ? 'true' : 'false'}
                  className="lamo-error-msg lamo-playfair"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{fieldErrors.entryContent}</span>
                </div>
              </div>

              {/* Submit Button (never disabled before click; disabled while submitting to prevent duplicate writes) */}
              <div className="pt-2 space-y-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`lamo-btn w-full min-h-[52px] rounded-xl px-6 py-4 lamo-cinzel font-bold text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-2.5 shadow-lg transition-all active:scale-[0.99] disabled:opacity-60 disabled:cursor-wait ${config.buttonClass}`}
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  {isSubmitting ? 'Saving Entry...' : config.submitLabel}
                </button>

                <p className="text-center lamo-playfair italic text-[11px] text-[#FDE6C4]/50">
                  You retain 100% copyright to your work.
                </p>
              </div>
            </form>
          </section>
        )}
      </main>
    </div>
  );
}
