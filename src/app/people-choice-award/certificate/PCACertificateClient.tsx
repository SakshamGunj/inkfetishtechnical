'use client';

import React, { useState, useEffect, useMemo, useRef, useId } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  Search,
  Download,
  ExternalLink,
  CheckCircle2,
  X,
  FileText,
  Loader2,
  Copy,
  Check,
} from 'lucide-react';
import Link from 'next/link';
import {
  PCA_CERTIFICATES,
  PCACertificate,
  PCASearchHit,
  searchPCACertificates,
  highlightMatch,
} from '@/lib/pcaCertificateSearch';

export default function PCACertificateClient() {
  const searchParams = useSearchParams();
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedCert, setSelectedCert] = useState<PCACertificate | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Instant search on every keystroke (works from 1st letter / single word)
  const results: PCASearchHit[] = useMemo(() => {
    return searchPCACertificates(query, 10);
  }, [query]);

  // Check if the selected writer has multiple certificates in the CSV
  const siblingCerts = useMemo(() => {
    if (!selectedCert) return [];
    const target = selectedCert.name.trim().toLowerCase();
    return PCA_CERTIFICATES.filter((c) => c.name.trim().toLowerCase() === target);
  }, [selectedCert]);

  // Check if a name appears more than once in the CSV (to show Sr No clearly in dropdown)
  const duplicateNameSet = useMemo(() => {
    const counts = new Map<string, number>();
    for (const c of PCA_CERTIFICATES) {
      const k = c.name.trim().toLowerCase();
      counts.set(k, (counts.get(k) || 0) + 1);
    }
    const dups = new Set<string>();
    for (const [k, v] of counts.entries()) {
      if (v > 1) dups.add(k);
    }
    return dups;
  }, []);

  // Support direct link ?srNo=8 or ?name=Sakshi
  useEffect(() => {
    const srNoParam = searchParams.get('srNo') || searchParams.get('sno');
    const nameParam = searchParams.get('name');

    if (srNoParam) {
      const parsed = parseInt(srNoParam, 10);
      const found = PCA_CERTIFICATES.find((c) => c.srNo === parsed);
      if (found) {
        setSelectedCert(found);
        setQuery(found.name);
        return;
      }
    }

    if (nameParam) {
      const hits = searchPCACertificates(nameParam, 1);
      if (hits.length > 0) {
        setSelectedCert(hits[0]);
        setQuery(hits[0].name);
      }
    }
  }, [searchParams]);

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  // Reset highlighted dropdown option when query changes
  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleSelect = (cert: PCACertificate) => {
    setSelectedCert(cert);
    setQuery(cert.name);
    setIsOpen(false);
    setCopiedLink(false);
    inputRef.current?.blur();

    try {
      const nextUrl = `${window.location.pathname}?srNo=${cert.srNo}`;
      window.history.replaceState({ ...window.history.state, as: nextUrl, url: nextUrl }, '', nextUrl);
    } catch {
      // ignore history errors
    }
  };

  const handleClear = () => {
    setQuery('');
    setSelectedCert(null);
    setIsOpen(false);
    setCopiedLink(false);
    try {
      window.history.replaceState({}, '', window.location.pathname);
    } catch {
      // ignore
    }
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setIsOpen(true);
      setActiveIndex((prev) => Math.min(prev + 1, Math.max(results.length - 1, 0)));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (results[activeIndex]) {
        handleSelect(results[activeIndex]);
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  const getDownloadFilename = (cert: PCACertificate) => {
    const safeName =
      cert.name
        .replace(/[^a-zA-Z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '') || `Participant_${cert.srNo}`;
    return `Peoples_Choice_Award_2026_Certificate_${safeName}.pdf`;
  };

  const handleDownloadClick = () => {
    setIsDownloading(true);
    setTimeout(() => setIsDownloading(false), 1800);
  };

  const handleCopyPdfLink = async () => {
    if (!selectedCert) return;
    try {
      await navigator.clipboard.writeText(selectedCert.pdfUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  const hasTyped = query.trim().length > 0;
  const showDropdown = isOpen && hasTyped;

  return (
    <div className="min-h-screen bg-[#070605] text-[#ede8dd] font-sans selection:bg-[#d4af37] selection:text-black flex flex-col relative overflow-x-hidden">
      {/* Subtle gold ambient glow */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-[18%] left-1/2 -translate-x-1/2 w-[680px] h-[340px] bg-[radial-gradient(ellipse_at_top,#8a631c_0%,transparent_70%)] opacity-25 blur-3xl" />
      </div>

      {/* Minimal Top Navbar */}
      <nav className="sticky top-0 z-40 bg-[#070605]/90 backdrop-blur-md border-b border-[#261e12] py-3 px-4">
        <div className="max-w-3xl mx-auto flex items-center justify-center">
          <Link href="/people-choice-award" className="flex items-center gap-2.5">
            <img
              src="/images/inkfetish_logo.png"
              alt="Inkfetish Publication"
              className="w-7 h-7 rounded-full object-cover border border-[#c5a059]/40"
            />
            <div className="flex flex-col">
              <span className="font-serif text-sm font-semibold tracking-wide text-[#fbf7ee]">
                Inkfetish Publication
              </span>
              <span className="text-[10px] text-[#c5a059] tracking-wider uppercase font-medium">
                People&apos;s Choice Award 2026
              </span>
            </div>
          </Link>
        </div>
      </nav>

      {/* Main Centered Container */}
      <main className="relative z-10 flex-1 w-full max-w-xl mx-auto px-4 pt-12 sm:pt-16 pb-20">
        {/* Clean Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#140e07] border border-[#d4af37]/35 text-[#fcf6ba] text-[11px] font-serif font-semibold tracking-widest uppercase mb-4">
            <Award className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>People&apos;s Choice Award 2026 &middot; Official Merit Certificate</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#fbf5b7] via-[#d4af37] to-[#aa771c] leading-tight mb-2.5">
            Congratulations!
          </h1>

          <p className="text-base sm:text-lg font-serif text-[#f3e5ab] mb-2">
            Your People&apos;s Choice Award 2026 Official Merit Certificate is Here
          </p>

          <p className="text-xs sm:text-sm text-[#b9ae9c] max-w-md mx-auto leading-relaxed">
            Thank you for being a part of the People&apos;s Choice Award 2026 by Inkfetish Publication. Please search your name below to avail and download your official Merit Certificate.
          </p>
        </div>

        {/* Search Card */}
        <div className="rounded-2xl bg-[#100c07] border border-[#d4af37]/30 shadow-[0_12px_40px_rgba(0,0,0,0.6)] p-5 sm:p-7">
          <label
            htmlFor="pca-cert-search"
            className="block font-serif text-sm font-semibold text-[#f3e5ab] mb-2"
          >
            Search by Writer Name
          </label>

          <div ref={boxRef} className="relative">
            <Search className="w-4 h-4 text-[#c5a059]/70 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />

            <input
              id="pca-cert-search"
              ref={inputRef}
              type="text"
              role="combobox"
              aria-expanded={showDropdown}
              aria-controls={listId}
              aria-autocomplete="list"
              aria-activedescendant={
                showDropdown && results[activeIndex]
                  ? `${listId}-${results[activeIndex].srNo}`
                  : undefined
              }
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setIsOpen(true);
                if (selectedCert) setSelectedCert(null);
              }}
              onFocus={() => {
                if (query.trim()) setIsOpen(true);
              }}
              onKeyDown={handleKeyDown}
              placeholder="Type even one word of your name..."
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="search"
              style={{ fontSize: 16 }}
              className="w-full bg-[#090704] border border-[#3a2d1a] focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20 rounded-xl pl-11 pr-10 py-3.5 text-[#fbf7ee] placeholder:text-[#6f6556] outline-none transition-all"
            />

            {query && (
              <button
                type="button"
                onClick={handleClear}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#8e8270] hover:text-white hover:bg-white/5 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            {/* Instant Search Results Dropdown */}
            <AnimatePresence>
              {showDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 right-0 mt-2 z-30 rounded-xl bg-[#130e08] border border-[#d4af37]/35 shadow-2xl overflow-hidden"
                >
                  {results.length > 0 && (
                    <>
                      {results[0]?.isApprox && (
                        <div className="px-4 py-2 text-[11px] font-medium tracking-wide uppercase text-[#c5a059] bg-[#1a1309] border-b border-[#2a2012]">
                          Closest matches
                        </div>
                      )}
                      <ul
                        id={listId}
                        role="listbox"
                        className="max-h-72 overflow-y-auto divide-y divide-[#251c10]"
                      >
                        {results.map((hit, idx) => {
                          const isActive = idx === activeIndex;
                          const isDup = duplicateNameSet.has(hit.name.trim().toLowerCase());
                          const segments = highlightMatch(hit.name, query);

                          return (
                            <li
                              key={hit.srNo}
                              id={`${listId}-${hit.srNo}`}
                              role="option"
                              aria-selected={isActive}
                              onMouseEnter={() => setActiveIndex(idx)}
                              onMouseDown={(e) => {
                                e.preventDefault();
                                handleSelect(hit);
                              }}
                              className={`px-4 py-3 cursor-pointer flex items-center justify-between gap-3 transition-colors ${
                                isActive ? 'bg-[#23190c]' : 'hover:bg-[#1a1309]'
                              }`}
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <FileText className="w-4 h-4 text-[#d4af37] shrink-0" />
                                <span className="font-serif text-sm sm:text-base text-[#f5efe2] truncate">
                                  {segments.map((seg, i) =>
                                    seg.match ? (
                                      <mark
                                        key={i}
                                        className="bg-[#d4af37]/25 text-[#fcf6ba] font-semibold rounded px-0.5"
                                      >
                                        {seg.text}
                                      </mark>
                                    ) : (
                                      <React.Fragment key={i}>{seg.text}</React.Fragment>
                                    )
                                  )}
                                </span>
                              </div>

                              <span className="text-[11px] font-mono text-[#b8a37a] shrink-0 bg-[#1d150a] border border-[#d4af37]/20 px-2 py-0.5 rounded-full">
                                {isDup ? `Cert #${hit.srNo}` : `#${hit.srNo}`}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {!selectedCert && (
            <p className="mt-3 text-xs text-[#8c806e]">
              Tip: Just type any single word from your name (e.g. your first name) and tap your name from the list.
            </p>
          )}
        </div>

        {/* Selected Certificate Ready Card */}
        <AnimatePresence mode="wait">
          {selectedCert && (
            <motion.div
              key={selectedCert.srNo}
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="mt-6 rounded-2xl bg-gradient-to-b from-[#171109] via-[#110c06] to-[#0b0804] border border-[#d4af37]/50 shadow-[0_0_40px_rgba(212,175,55,0.16)] p-6 sm:p-7"
            >
              {/* Status Badge */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="inline-flex items-center gap-1.5 text-emerald-400 text-xs font-semibold tracking-wide">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Your certificate PDF is ready!</span>
                </div>
                <span className="text-[11px] font-mono text-[#c5a059] bg-[#1e1509] border border-[#d4af37]/25 px-2.5 py-0.5 rounded-full">
                  #{String(selectedCert.srNo).padStart(2, '0')}
                </span>
              </div>

              {/* Writer Name */}
              <div className="pb-5 mb-5 border-b border-[#d4af37]/20">
                <p className="text-[11px] uppercase tracking-widest text-[#9d907b] mb-1">
                  Awarded To
                </p>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white leading-snug break-words">
                  {selectedCert.name}
                </h2>
                <p className="text-xs text-[#c9b99c] mt-1.5">
                  People&apos;s Choice Award 2026 &middot; Inkfetish Publication
                </p>
              </div>

              {/* Multiple certificates switcher if this writer has 2 entries in CSV */}
              {siblingCerts.length > 1 && (
                <div className="mb-5 p-3 rounded-xl bg-[#181209] border border-[#d4af37]/25">
                  <p className="text-xs text-[#e5d2a7] mb-2">
                    You have {siblingCerts.length} certificates available under this name:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {siblingCerts.map((cert, index) => (
                      <button
                        key={cert.srNo}
                        type="button"
                        onClick={() => handleSelect(cert)}
                        className={`text-xs px-3 py-1 rounded-full font-medium transition-all ${
                          cert.srNo === selectedCert.srNo
                            ? 'bg-[#d4af37] text-black font-bold'
                            : 'bg-[#0e0a05] text-[#d9c8a5] border border-[#d4af37]/30 hover:border-[#d4af37]'
                        }`}
                      >
                        Certificate {index + 1} (#{cert.srNo})
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Clear Instructions */}
              <p className="text-xs sm:text-sm text-[#c7bca7] mb-4 leading-relaxed">
                Choose either option below to download your PDF directly or open it in a new tab:
              </p>

              {/* Two Real Working Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={`/api/people-choice/certificate/download?srNo=${selectedCert.srNo}`}
                  download={getDownloadFilename(selectedCert)}
                  onClick={handleDownloadClick}
                  className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#bf953f] via-[#fcf6ba] to-[#aa771c] text-black font-serif font-bold text-sm hover:brightness-110 active:scale-[0.98] transition-all shadow-[0_4px_20px_rgba(212,175,55,0.3)] flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isDownloading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Starting Download...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      <span>Download PDF</span>
                    </>
                  )}
                </a>

                <a
                  href={selectedCert.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 rounded-xl bg-[#1b140a] hover:bg-[#271d0e] border border-[#d4af37]/50 text-[#fcf6ba] font-serif font-semibold text-sm active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                  <ExternalLink className="w-4 h-4 text-[#d4af37]" />
                  <span>Open PDF Link</span>
                </a>
              </div>

              {/* Direct Link Copy Bar */}
              <div className="mt-4 pt-4 border-t border-[#d4af37]/15 flex items-center justify-between gap-2 text-xs text-[#9c8f7a]">
                <a
                  href={selectedCert.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="truncate hover:text-[#fcf6ba] underline underline-offset-2 transition-colors"
                >
                  {selectedCert.pdfUrl}
                </a>
                <button
                  type="button"
                  onClick={handleCopyPdfLink}
                  className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#191208] border border-[#d4af37]/25 text-[#e5c97b] hover:bg-[#241a0b] transition-colors cursor-pointer"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Clean Minimal Footer */}
      <footer className="relative z-10 border-t border-[#221a10] py-6 px-4 text-center">
        <p className="text-xs font-serif text-[#8c7f6b]">
          © 2026 Inkfetish Publication &middot; People&apos;s Choice Award
        </p>
      </footer>
    </div>
  );
}
