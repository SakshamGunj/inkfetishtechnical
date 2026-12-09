'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import {
  SelectionBox,
  WashiSticker,
} from '@/components/home/NotebookPrimitives';
import {
  Trophy,
  Award,
  BookOpen,
  CheckCircle2,
  MoveRight,
  MessageCircle,
  Mail,
  ShieldCheck,
  Clock,
  ChevronDown,
  Star,
  Ticket,
  RotateCcw,
  AlertCircle,
  Package,
  Sparkles,
} from 'lucide-react';

type DepartmentId = 'contests' | 'awards' | 'publishing';

interface DepartmentConfig {
  id: DepartmentId;
  label: string;
  shortDesc: string;
  icon: React.ComponentType<{ className?: string }>;
  badgeBg: string;
  events: string[];
  issues: string[];
}

const DEPARTMENTS: DepartmentConfig[] = [
  {
    id: 'contests',
    label: 'Contests',
    shortDesc: 'Certificates, prize money, delivery & contest entries',
    icon: Trophy,
    badgeBg: 'bg-[#F5C531]',
    events: [
      'The Great Indian Free Poetry Challenge',
      'Indian Writers League — Season 2',
      'Indian Writers League — Season 1',
      'Poetry Festival — Season 2',
      'Poetry Festival — Season 1',
      'Bharat Writes — National Independence Day Poetry Contest',
      'Other Contest',
    ],
    issues: [
      'Certificate Issue',
      'Prize Money Issue',
      'Delivery / Shipping Issue',
      'Name Spelling Correction',
      'Submission / Entry Query',
      'Result / Winner Query',
      'Other Issue',
    ],
  },
  {
    id: 'awards',
    label: 'Awards',
    shortDesc: 'Trophies, medals, award certificates & nominations',
    icon: Award,
    badgeBg: 'bg-[#FCE7F3]',
    events: [
      'Shakespeare Poetry Award — Volume 1',
      'Shakespeare Poetry Award — Volume 2',
      "People's Choice Award — Part 1",
      'Other Award',
    ],
    issues: [
      'Certificate Issue',
      'Trophy / Medal Delivery Issue',
      'Award Kit Tracking',
      'Name Spelling Correction',
      'Nomination / Selection Query',
      'Other Issue',
    ],
  },
  {
    id: 'publishing',
    label: 'Publishing',
    shortDesc: 'Manuscripts, book delivery, Launchpad & new enquiries',
    icon: BookOpen,
    badgeBg: 'bg-[#D1FAE5]',
    events: [
      'Author Launchpad Program',
      'Indian Author Movement',
      'Solo Book Publishing',
      'Co-Author Anthology',
      'General Publishing Enquiry',
    ],
    issues: [
      'Manuscript / Editing Issue',
      'Book Delivery / Author Copies',
      'Publishing Enquiry',
      'Schedule a Call / Quote',
      'Cover Design / Formatting Issue',
      'ISBN / Distribution / Royalty Query',
      'Other Issue',
    ],
  },
];

const SUPPORT_FAQS = [
  {
    num: '01',
    title: 'I have not received my trophy, medal, or printed book yet. What should I do?',
    body: 'Select your department (Contests, Awards, or Publishing), pick your exact event or program, choose "Delivery / Shipping Issue", and submit your details. Our dispatch desk will share live tracking or re-dispatch status within 24–48 working hours.',
  },
  {
    num: '02',
    title: 'My certificate has a spelling mistake or has not arrived.',
    body: 'Choose "Certificate Issue" or "Name Spelling Correction" above and mention the exact spelling you want in the optional note. Corrected digital certificates are usually re-issued within 24 hours.',
  },
  {
    num: '03',
    title: 'How can I enquire about Solo Book Publishing, Author Launchpad, or Indian Author Movement?',
    body: 'Pick "Publishing", select your preferred program, choose "Publishing Enquiry" or "Schedule a Call / Quote", and submit your contact details. You can also message our WhatsApp desk directly at +91 92166 81908.',
  },
  {
    num: '04',
    title: 'How long does prize money verification and payout take?',
    body: 'Once contest results are announced and winner UPI/bank details are verified, payouts are processed transparently on schedule. If you need a status update, select "Prize Money Issue" under Contests.',
  },
  {
    num: '05',
    title: 'What are the official Inkfetish Support Desk hours?',
    body: 'Our New Delhi editorial and support desk operates Monday to Saturday, 10:00 AM to 7:00 PM IST. You can submit a request here 24/7 and our team will respond promptly during desk hours.',
  },
];

interface SubmittedTicket {
  ticketId: string;
  departmentLabel: string;
  event: string;
  issue: string;
  name: string;
  phone: string;
  email: string;
  note: string;
  submittedAt: string;
}

export default function SupportClient() {
  const [departmentId, setDepartmentId] = useState<DepartmentId>('contests');
  const [selectedEvent, setSelectedEvent] = useState<string>(
    DEPARTMENTS[0].events[0]
  );
  const [selectedIssue, setSelectedIssue] = useState<string>(
    DEPARTMENTS[0].issues[0]
  );
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedTicket, setSubmittedTicket] =
    useState<SubmittedTicket | null>(null);
  const [openFaq, setOpenFaq] = useState<string | null>('01');

  const activeDepartment =
    DEPARTMENTS.find((d) => d.id === departmentId) ?? DEPARTMENTS[0];

  const handleSelectDepartment = (dept: DepartmentConfig) => {
    setDepartmentId(dept.id);
    setSelectedEvent(dept.events[0]);
    setSelectedIssue(dept.issues[0]);
    setErrorMsg(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedPhone || !trimmedEmail) {
      setErrorMsg(
        'Please enter your full name, phone/WhatsApp number, and email address to submit your request.'
      );
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const ticketId = `INK-SUP-${randomCode}`;
    const submittedAt = new Date().toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    setErrorMsg(null);
    setSubmittedTicket({
      ticketId,
      departmentLabel: activeDepartment.label,
      event: selectedEvent,
      issue: selectedIssue,
      name: trimmedName,
      phone: trimmedPhone,
      email: trimmedEmail,
      note: note.trim(),
      submittedAt,
    });
  };

  const handleReset = () => {
    setSubmittedTicket(null);
    setName('');
    setPhone('');
    setEmail('');
    setNote('');
    setErrorMsg(null);
  };

  const buildWhatsAppTicketUrl = (ticket: SubmittedTicket) => {
    const lines = [
      `Hi Inkfetish Support,`,
      `Ticket Ref: ${ticket.ticketId}`,
      `Category: ${ticket.departmentLabel}`,
      `Event / Program: ${ticket.event}`,
      `Issue / Enquiry: ${ticket.issue}`,
      `Name: ${ticket.name}`,
      `Phone: ${ticket.phone}`,
      `Email: ${ticket.email}`,
      ...(ticket.note ? [`Details: ${ticket.note}`] : []),
    ];
    return `https://wa.me/919216681908?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const buildEmailTicketUrl = (ticket: SubmittedTicket) => {
    const subject = `[${ticket.ticketId}] ${ticket.departmentLabel} — ${ticket.issue}`;
    const body = [
      `Hello Inkfetish Support Desk,`,
      ``,
      `Ticket Ref: ${ticket.ticketId}`,
      `Category: ${ticket.departmentLabel}`,
      `Event / Program: ${ticket.event}`,
      `Issue / Enquiry: ${ticket.issue}`,
      `Name: ${ticket.name}`,
      `Phone: ${ticket.phone}`,
      `Email: ${ticket.email}`,
      ...(ticket.note ? [`Details: ${ticket.note}`] : []),
    ].join('\n');
    return `mailto:help@inkfetish.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="notebook-paper min-h-screen overflow-x-clip font-jakarta text-[#18181B] selection:bg-[#F5C531] selection:text-[#18181B]">
      <Navbar />

      <main>
        {/* 1. TOP RATING RIBBON */}
        <div className="mt-14 border-b border-[#18181B]/12 bg-[#D1FAE5] py-2 md:mt-16">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-2 px-4 text-center">
            <span className="flex items-center gap-0.5" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-3 w-3 fill-[#F5C531] text-[#18181B]"
                />
              ))}
            </span>
            <span className="font-jakarta text-xs font-bold text-[#18181B] sm:text-[13px]">
              <strong className="font-extrabold">4.8/5</strong> Star Rating
              Across Google &amp; All Social Media
            </span>
          </div>
        </div>

        {/* 2. COMPACT HELPDESK MASTHEAD (Distinct Support Portal Header) */}
        <section className="border-b border-[#18181B]/12 bg-[#FAF8F3]/90 py-7 md:py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end">
              <div>
                <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-[#18181B]/15 bg-white px-3 py-1 shadow-xs sm:mb-3 sm:px-3.5 sm:py-1.5">
                  <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981] sm:h-2.5 sm:w-2.5" />
                  </span>
                  <span className="font-monoLabel text-[9px] font-bold uppercase tracking-wider text-[#18181B] sm:text-[10px]">
                    SUPPORT DESK ONLINE · AVG REPLY UNDER 2 HRS
                  </span>
                </div>

                <div className="mb-2.5 sm:mb-3">
                  <SelectionBox className="bg-white/90">
                    <span className="block px-3 py-1 font-pixel text-2xl font-normal uppercase leading-none tracking-[0.04em] text-[#18181B] sm:px-3.5 sm:text-5xl">
                      SUPPORT PORTAL
                    </span>
                  </SelectionBox>
                </div>

                <h1 className="max-w-2xl font-jakarta text-xl font-extrabold leading-tight tracking-tight text-[#18181B] sm:text-3xl md:text-4xl">
                  Report an issue or submit your enquiry —{' '}
                  <span className="inline-block bg-[#F5C531] px-2 py-0.5">
                    all in one place.
                  </span>
                </h1>
                <p className="mt-2 max-w-xl font-jakarta text-[13px] leading-relaxed text-[#52525B] sm:mt-2.5 sm:text-base">
                  Haven&apos;t received your delivery, need a certificate or
                  prize update, or want to make a publishing enquiry? Select
                  your event and issue below in under 60 seconds.
                </p>
              </div>

              {/* Quick Direct Buttons (Hidden on small mobile to reduce top clutter) */}
              <div className="hidden w-full flex-wrap items-center gap-2.5 sm:flex lg:w-auto lg:justify-end">
                <a
                  href="https://wa.me/919216681908?text=Hi%20Inkfetish%20Support%2C%20I%20need%20help%20with%20an%20issue."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#18181B] bg-[#18181B] px-5 py-3 font-monoLabel text-xs font-bold uppercase tracking-wider text-white transition-all hover:border-[#3B82F6] hover:bg-[#3B82F6] sm:flex-none"
                >
                  <MessageCircle
                    className="h-4 w-4 text-[#F5C531]"
                    aria-hidden="true"
                  />
                  <span>WHATSAPP DESK</span>
                </a>
                <a
                  href="mailto:help@inkfetish.in"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#18181B]/20 bg-white px-5 py-3 font-monoLabel text-xs font-bold uppercase tracking-wider text-[#18181B] transition-all hover:border-[#18181B] hover:bg-[#F5C531] sm:flex-none"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>EMAIL HELP</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 3. MAIN 2-COLUMN SUPPORT PORTAL WORKSPACE */}
        <section className="py-10 md:py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              {/* LEFT 8 COLS: INTERACTIVE TICKET BUILDER */}
              <div className="lg:col-span-8">
                <div className="overflow-hidden rounded-2xl border border-[#18181B]/18 bg-white shadow-sm">
                  {/* Dark Ticket Header Strip */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#18181B]/15 bg-[#18181B] px-5 py-4 text-white sm:px-7">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#F5C531] text-[#18181B]">
                        <Ticket className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-monoLabel text-xs font-bold uppercase tracking-wider text-[#F5C531]">
                          {submittedTicket
                            ? `TICKET LOGGED · ${submittedTicket.ticketId}`
                            : 'SUBMIT A SUPPORT REQUEST'}
                        </p>
                        <p className="font-jakarta text-xs text-white/75">
                          {submittedTicket
                            ? 'Your request summary is ready below'
                            : 'Choose department → event/program → pre-filled issue → your details'}
                        </p>
                      </div>
                    </div>
                    {!submittedTicket && (
                      <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-monoLabel text-[10px] font-bold uppercase tracking-wider text-white/85">
                        4 QUICK STEPS
                      </span>
                    )}
                  </div>

                  {submittedTicket ? (
                    /* CONFIRMATION RECEIPT VIEW */
                    <div className="p-6 sm:p-8">
                      <div className="mb-6 flex items-start gap-3.5 rounded-2xl border border-[#10B981]/35 bg-[#D1FAE5]/45 p-5">
                        <CheckCircle2
                          className="mt-0.5 h-6 w-6 shrink-0 text-[#059669]"
                          aria-hidden="true"
                        />
                        <div>
                          <h2 className="font-jakarta text-lg font-extrabold text-[#18181B] sm:text-xl">
                            Support Request Prepared!
                          </h2>
                          <p className="mt-1 font-jakarta text-sm text-[#18181B]/80">
                            Your reference ID is{' '}
                            <strong className="font-monoLabel font-bold">
                              {submittedTicket.ticketId}
                            </strong>
                            . For instant resolution, you can also tap below to
                            forward this pre-filled ticket directly to our
                            WhatsApp or Email desk.
                          </p>
                        </div>
                      </div>

                      {/* Ticket Summary Sheet */}
                      <div className="overflow-hidden rounded-xl border border-[#18181B]/12 bg-[#FAF8F3]">
                        <div className="divide-y divide-[#18181B]/10 px-5 py-1">
                          {[
                            { k: 'TICKET ID', v: submittedTicket.ticketId },
                            {
                              k: 'DEPARTMENT',
                              v: submittedTicket.departmentLabel,
                            },
                            { k: 'EVENT / PROGRAM', v: submittedTicket.event },
                            { k: 'ISSUE / ENQUIRY', v: submittedTicket.issue },
                            { k: 'FULL NAME', v: submittedTicket.name },
                            { k: 'PHONE / WHATSAPP', v: submittedTicket.phone },
                            { k: 'EMAIL', v: submittedTicket.email },
                            ...(submittedTicket.note
                              ? [{ k: 'NOTE', v: submittedTicket.note }]
                              : []),
                            { k: 'TIMESTAMP', v: submittedTicket.submittedAt },
                          ].map((row) => (
                            <div
                              key={row.k}
                              className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center sm:gap-4"
                            >
                              <span className="font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#52525B]">
                                {row.k}
                              </span>
                              <span className="font-jakarta text-sm font-bold text-[#18181B] sm:text-right">
                                {row.v}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Quick Action Buttons */}
                      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                        <a
                          href={buildWhatsAppTicketUrl(submittedTicket)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#18181B] bg-[#18181B] px-5 py-3.5 font-monoLabel text-xs font-bold uppercase tracking-wider text-white transition-all hover:border-[#3B82F6] hover:bg-[#3B82F6]"
                        >
                          <MessageCircle
                            className="h-4 w-4 text-[#F5C531]"
                            aria-hidden="true"
                          />
                          <span>SEND ON WHATSAPP</span>
                          <MoveRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                        <a
                          href={buildEmailTicketUrl(submittedTicket)}
                          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#18181B]/25 bg-[#D1FAE5] px-5 py-3.5 font-monoLabel text-xs font-bold uppercase tracking-wider text-[#18181B] transition-all hover:border-[#18181B] hover:bg-[#F5C531]"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          <span>SEND VIA EMAIL</span>
                        </a>
                      </div>

                      <div className="mt-4 text-center">
                        <button
                          type="button"
                          onClick={handleReset}
                          className="inline-flex items-center gap-1.5 font-monoLabel text-xs font-bold uppercase tracking-wider text-[#52525B] underline-offset-4 hover:text-[#18181B] hover:underline"
                        >
                          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>SUBMIT ANOTHER REQUEST</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* INTERACTIVE 4-STEP TICKET FORM */
                    <form onSubmit={handleSubmit} className="space-y-6 p-4 sm:space-y-8 sm:p-8">
                      {/* STEP 1: CHOOSE DEPARTMENT */}
                      <div>
                        <div className="mb-3 flex items-center gap-2.5">
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#F5C531] font-monoLabel text-[11px] font-bold text-[#18181B]">
                            01
                          </span>
                          <h2 className="font-jakarta text-base font-extrabold text-[#18181B] sm:text-lg">
                            What is your request about?
                          </h2>
                        </div>

                        <div className="grid grid-cols-3 gap-2 sm:gap-3">
                          {DEPARTMENTS.map((dept) => {
                            const Icon = dept.icon;
                            const isSelected = dept.id === departmentId;
                            return (
                              <button
                                key={dept.id}
                                type="button"
                                onClick={() => handleSelectDepartment(dept)}
                                aria-pressed={isSelected}
                                className={`flex flex-col items-center rounded-xl border p-3 text-center transition-all sm:items-start sm:p-4 sm:text-left ${
                                  isSelected
                                    ? 'border-[#18181B] bg-[#FAF8F3] shadow-[0_6px_16px_rgba(24,24,27,0.1)] ring-2 ring-[#F5C531]'
                                    : 'border-[#18181B]/15 bg-white hover:border-[#18181B]/40 hover:bg-[#FAF8F3]/60'
                                }`}
                              >
                                <div className="mb-1.5 flex w-full items-center justify-center sm:mb-2.5 sm:justify-between">
                                  <span
                                    className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#18181B]/15 text-[#18181B] sm:h-9 sm:w-9 ${dept.badgeBg}`}
                                  >
                                    <Icon className="h-4 w-4" aria-hidden="true" />
                                  </span>
                                  {isSelected && (
                                    <CheckCircle2
                                      className="hidden h-4 w-4 text-[#10B981] sm:block"
                                      aria-hidden="true"
                                    />
                                  )}
                                </div>
                                <span className="font-jakarta text-xs font-extrabold text-[#18181B] sm:text-sm">
                                  {dept.label}
                                </span>
                                <span className="mt-1 hidden font-jakarta text-xs leading-snug text-[#52525B] sm:block">
                                  {dept.shortDesc}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* STEP 2: SELECT SPECIFIC EVENT / PROGRAM */}
                      <div className="border-t border-[#18181B]/10 pt-6">
                        <div className="mb-3 flex items-center gap-2.5">
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#D1FAE5] font-monoLabel text-[11px] font-bold text-[#18181B]">
                            02
                          </span>
                          <h2 className="font-jakarta text-base font-extrabold text-[#18181B] sm:text-lg">
                            Select the{' '}
                            {departmentId === 'contests'
                              ? 'Contest'
                              : departmentId === 'awards'
                                ? 'Award'
                                : 'Publishing Program'}
                          </h2>
                        </div>

                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          {activeDepartment.events.map((eventName) => {
                            const isSelected = selectedEvent === eventName;
                            return (
                              <button
                                key={eventName}
                                type="button"
                                onClick={() => setSelectedEvent(eventName)}
                                aria-pressed={isSelected}
                                className={`flex items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left font-jakarta text-xs font-bold transition-all sm:text-sm ${
                                  isSelected
                                    ? 'border-[#18181B] bg-[#18181B] text-white shadow-xs'
                                    : 'border-[#18181B]/15 bg-[#FAF8F3]/75 text-[#18181B] hover:border-[#18181B]/45 hover:bg-white'
                                }`}
                              >
                                <span className="leading-snug">{eventName}</span>
                                <span
                                  className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                                    isSelected
                                      ? 'bg-[#F5C531]'
                                      : 'border border-[#18181B]/25 bg-white'
                                  }`}
                                  aria-hidden="true"
                                />
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* STEP 3: PRE-FILLED ISSUE / ENQUIRY CHIPS */}
                      <div className="border-t border-[#18181B]/10 pt-6">
                        <div className="mb-3 flex items-center gap-2.5">
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#F7E8B5] font-monoLabel text-[11px] font-bold text-[#18181B]">
                            03
                          </span>
                          <h2 className="font-jakarta text-base font-extrabold text-[#18181B] sm:text-lg">
                            Select your issue or enquiry type
                          </h2>
                        </div>

                        <div className="flex flex-wrap gap-2.5">
                          {activeDepartment.issues.map((issueName) => {
                            const isSelected = selectedIssue === issueName;
                            return (
                              <button
                                key={issueName}
                                type="button"
                                onClick={() => setSelectedIssue(issueName)}
                                aria-pressed={isSelected}
                                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 font-jakarta text-xs font-bold transition-all sm:text-[13px] ${
                                  isSelected
                                    ? 'border-[#18181B] bg-[#F5C531] text-[#18181B] shadow-xs'
                                    : 'border-[#18181B]/15 bg-white text-[#18181B] hover:border-[#18181B]/45 hover:bg-[#FAF8F3]'
                                }`}
                              >
                                {isSelected && (
                                  <CheckCircle2
                                    className="h-3.5 w-3.5 text-[#18181B]"
                                    aria-hidden="true"
                                  />
                                )}
                                <span>{issueName}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* STEP 4: USER DETAILS */}
                      <div className="border-t border-[#18181B]/10 pt-6">
                        <div className="mb-4 flex items-center gap-2.5">
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#FCE7F3] font-monoLabel text-[11px] font-bold text-[#18181B]">
                            04
                          </span>
                          <h2 className="font-jakarta text-base font-extrabold text-[#18181B] sm:text-lg">
                            Enter your contact details
                          </h2>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div className="sm:col-span-2">
                            <label
                              htmlFor="support-name"
                              className="mb-1.5 block font-monoLabel text-[11px] font-bold uppercase tracking-wider text-[#18181B]"
                            >
                              Full Name <span className="text-[#FF5C8A]">*</span>
                            </label>
                            <input
                              id="support-name"
                              type="text"
                              required
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              placeholder="e.g. Aarav Sharma"
                              className="w-full rounded-xl border border-[#18181B]/20 bg-[#FAF8F3]/60 px-4 py-3 font-jakarta text-sm font-medium text-[#18181B] placeholder:text-[#52525B]/60 focus:border-[#18181B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F5C531]/70"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="support-phone"
                              className="mb-1.5 block font-monoLabel text-[11px] font-bold uppercase tracking-wider text-[#18181B]"
                            >
                              Phone / WhatsApp Number{' '}
                              <span className="text-[#FF5C8A]">*</span>
                            </label>
                            <input
                              id="support-phone"
                              type="tel"
                              required
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              placeholder="e.g. +91 98765 43210"
                              className="w-full rounded-xl border border-[#18181B]/20 bg-[#FAF8F3]/60 px-4 py-3 font-jakarta text-sm font-medium text-[#18181B] placeholder:text-[#52525B]/60 focus:border-[#18181B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F5C531]/70"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="support-email"
                              className="mb-1.5 block font-monoLabel text-[11px] font-bold uppercase tracking-wider text-[#18181B]"
                            >
                              Email Address{' '}
                              <span className="text-[#FF5C8A]">*</span>
                            </label>
                            <input
                              id="support-email"
                              type="email"
                              required
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="e.g. aarav@example.com"
                              className="w-full rounded-xl border border-[#18181B]/20 bg-[#FAF8F3]/60 px-4 py-3 font-jakarta text-sm font-medium text-[#18181B] placeholder:text-[#52525B]/60 focus:border-[#18181B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F5C531]/70"
                            />
                          </div>

                          <div className="sm:col-span-2">
                            <label
                              htmlFor="support-note"
                              className="mb-1.5 block font-monoLabel text-[11px] font-bold uppercase tracking-wider text-[#52525B]"
                            >
                              Brief Note / Order ID (Optional)
                            </label>
                            <textarea
                              id="support-note"
                              rows={3}
                              value={note}
                              onChange={(e) => setNote(e.target.value)}
                              placeholder="Add your city, order/registration ID, or a short message if helpful..."
                              className="w-full resize-none rounded-xl border border-[#18181B]/20 bg-[#FAF8F3]/60 px-4 py-3 font-jakarta text-sm font-medium text-[#18181B] placeholder:text-[#52525B]/60 focus:border-[#18181B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F5C531]/70"
                            />
                          </div>
                        </div>

                        {/* Live Selected Summary Pill */}
                        <div className="mt-5 rounded-xl border border-[#18181B]/12 bg-[#FAF8F3] px-4 py-3">
                          <p className="font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#52525B]">
                            YOUR SELECTED TICKET SUMMARY
                          </p>
                          <p className="mt-1 font-jakarta text-xs font-bold text-[#18181B] sm:text-sm">
                            {activeDepartment.label}{' '}
                            <span className="text-[#52525B]">→</span>{' '}
                            {selectedEvent}{' '}
                            <span className="text-[#52525B]">→</span>{' '}
                            <span className="rounded bg-[#F5C531]/70 px-1.5 py-0.5">
                              {selectedIssue}
                            </span>
                          </p>
                        </div>

                        {errorMsg && (
                          <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#EF4444]/30 bg-[#FEF2F2] px-4 py-3 text-xs font-semibold text-[#B91C1C]">
                            <AlertCircle
                              className="h-4 w-4 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{errorMsg}</span>
                          </div>
                        )}

                        <button
                          type="submit"
                          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#18181B] bg-[#18181B] px-6 py-4 font-monoLabel text-[13px] font-bold uppercase tracking-wider text-white shadow-[0_6px_18px_rgba(24,24,27,0.18)] transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#3B82F6] hover:bg-[#3B82F6]"
                        >
                          <span>SUBMIT SUPPORT REQUEST</span>
                          <MoveRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>

              {/* RIGHT 4 COLS: HELPDESK SIDEBAR */}
              <div className="space-y-5 lg:col-span-4">
                {/* Direct Channels Card */}
                <div className="rounded-2xl border border-[#18181B]/15 bg-white p-6 shadow-sm">
                  <div className="mb-4 flex items-center gap-2">
                    <Sparkles
                      className="h-4 w-4 text-[#FF5C8A]"
                      aria-hidden="true"
                    />
                    <h2 className="font-jakarta text-base font-extrabold text-[#18181B]">
                      Direct Support Channels
                    </h2>
                  </div>

                  <div className="space-y-3">
                    <a
                      href="https://wa.me/919216681908?text=Hi%20Inkfetish%20Support%2C%20I%20need%20help%20with%20an%20issue."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-xl border border-[#18181B]/12 bg-[#D1FAE5]/45 p-3.5 transition-all hover:border-[#18181B]/40 hover:bg-[#D1FAE5]"
                    >
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#18181B] text-[#F5C531]">
                        <MessageCircle className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#52525B]">
                          WHATSAPP DESK (FASTEST)
                        </p>
                        <p className="truncate font-jakarta text-sm font-extrabold text-[#18181B]">
                          +91 92166 81908
                        </p>
                      </div>
                    </a>

                    <a
                      href="mailto:help@inkfetish.in"
                      className="flex items-center gap-3 rounded-xl border border-[#18181B]/12 bg-[#FAF8F3] p-3.5 transition-all hover:border-[#18181B]/40 hover:bg-[#F7E8B5]/60"
                    >
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5C531] text-[#18181B]">
                        <Mail className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#52525B]">
                          OFFICIAL SUPPORT EMAIL
                        </p>
                        <p className="truncate font-jakarta text-sm font-extrabold text-[#18181B]">
                          help@inkfetish.in
                        </p>
                      </div>
                    </a>
                  </div>
                </div>

                {/* Typical Resolution Times (SLA) Card */}
                <div className="rounded-2xl border border-[#18181B]/15 bg-[#D1FAE5] p-6 shadow-xs">
                  <div className="mb-3 flex items-center gap-2">
                    <Clock className="h-4 w-4 text-[#18181B]" aria-hidden="true" />
                    <h3 className="font-jakarta text-base font-extrabold text-[#18181B]">
                      Typical Resolution Times
                    </h3>
                  </div>

                  <div className="divide-y divide-[#18181B]/12">
                    {[
                      { k: 'Publishing Enquiries', v: 'Same Day' },
                      { k: 'Certificates & Spelling', v: 'Within 24 hrs' },
                      { k: 'Delivery & Tracking', v: '24–48 hrs' },
                      { k: 'Prize Payout Queries', v: '48–72 hrs' },
                    ].map((row) => (
                      <div
                        key={row.k}
                        className="flex items-center justify-between py-2.5 text-xs"
                      >
                        <span className="font-jakarta font-semibold text-[#18181B]/85">
                          {row.k}
                        </span>
                        <span className="rounded-md bg-white/85 px-2 py-0.5 font-monoLabel text-[10px] font-bold uppercase text-[#18181B]">
                          {row.v}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Self-Service Links */}
                <div className="rounded-2xl border border-[#18181B]/15 bg-[#F7E8B5]/65 p-6 shadow-xs">
                  <div className="mb-3 flex items-center gap-2">
                    <Package
                      className="h-4 w-4 text-[#18181B]"
                      aria-hidden="true"
                    />
                    <h3 className="font-jakarta text-base font-extrabold text-[#18181B]">
                      Quick Links
                    </h3>
                  </div>
                  <div className="flex flex-col gap-2">
                    {[
                      { label: 'Explore Writing Contests', href: '/contests' },
                      { label: 'View Literary Awards', href: '/awards' },
                      {
                        label: 'Publishing & Launchpad Programs',
                        href: '/services',
                      },
                    ].map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="flex items-center justify-between rounded-xl border border-[#18181B]/12 bg-white px-4 py-2.5 font-jakarta text-xs font-bold text-[#18181B] transition-all hover:border-[#18181B] hover:bg-[#F5C531]"
                      >
                        <span>{link.label}</span>
                        <MoveRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>

                {/* MSME / Accountability Badge */}
                <div className="rounded-2xl border border-[#18181B] bg-[#18181B] p-5 text-white">
                  <div className="flex items-start gap-3">
                    <ShieldCheck
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#F5C531]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#D1FAE5]">
                        MSME · UDYAM &amp; GST REGISTERED
                      </p>
                      <p className="mt-1 font-jakarta text-xs leading-relaxed text-white/80">
                        Mon–Sat, 10:00 AM – 7:00 PM IST · New Delhi Editorial
                        &amp; Dispatch Desk. Every writer request is tracked
                        transparently.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. COMMON SUPPORT QUESTIONS ACCORDION */}
        <section className="border-t border-[#18181B]/12 bg-white/80 py-14 md:py-18">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 text-center">
              <div className="mb-3 flex justify-center">
                <WashiSticker tone="mint">QUICK ANSWERS</WashiSticker>
              </div>
              <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl">
                Common Support <span className="text-[#FF5C8A]">Questions</span>
              </h2>
            </div>

            <div className="divide-y divide-[#18181B] border-y border-[#18181B] bg-[#FAF8F3]/85">
              {SUPPORT_FAQS.map((item) => {
                const isOpen = openFaq === item.num;
                return (
                  <div key={item.num}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : item.num)}
                      className="flex w-full items-center justify-between gap-4 px-3 py-5 text-left transition-colors hover:bg-white/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] sm:px-5"
                    >
                      <div className="flex items-start gap-4 sm:gap-6">
                        <span className="font-monoLabel text-xs font-bold text-[#52525B]">
                          {item.num}
                        </span>
                        <span className="font-jakarta text-base font-extrabold tracking-tight text-[#18181B] sm:text-lg">
                          {item.title}
                        </span>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#18181B] motion-safe:transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#18181B]/12 bg-white px-4 py-5 sm:px-14">
                        <p className="max-w-2xl font-jakarta text-sm leading-relaxed text-[#52525B]">
                          {item.body}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
