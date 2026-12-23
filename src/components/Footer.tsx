'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Instagram,
  MoveRight,
  Feather,
  ShoppingBag,
  Mail,
  CheckCircle2,
} from 'lucide-react';

const Footer = () => {
  const pathname = usePathname();
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // Hide global footer on festival app pages (register, submit, read)
  // Keep it on landing page (/poetry-festival-s2)
  if (pathname?.startsWith('/poetry-festival-s2/') || pathname?.startsWith('/poetry-festival-s3/')) return null;

  const footerLinks = {
    platform: [
      { name: 'Home', path: '/' },
      { name: 'Publish Your Book', path: '/services' },
      { name: 'Anthology Hub', path: '/anthologies' },
      { name: 'Writing Contests', path: '/contests' },
      { name: 'Master Bookstore', path: '/bookstore' },
      { name: 'Poetry Festival S2', path: '/poetry-festival-s2' },
    ],
    legacy: [
      { name: 'About Us', path: '/about-us' },
      { name: 'Support Center', path: '/support' },
      { name: 'Author Directory', path: '/authors' },
      { name: 'Hall of Fame', path: '/awards' },
      { name: 'Testimonials', path: '/testimonials' },
      { name: 'Privacy Policy', path: '/privacy-policy' },
      { name: 'Terms & Conditions', path: '/terms-of-service' },
      { name: 'Refund & Cancellation', path: '/refund-policy' },
      { name: 'Copyright & IP Policy', path: '/copyright-policy' },
      { name: 'Cookie Policy', path: '/cookie-policy' },
      { name: 'Grievance & Complaint', path: '/grievance-policy' },
      { name: 'Disclaimer', path: '/disclaimer' },
    ],
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="notebook-paper border-t border-[#18181B]/15 pt-16 pb-10 text-[#18181B]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 pb-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Brand & Mission */}
          <div className="lg:col-span-5">
            <Link href="/" className="mb-6 inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-[#18181B]/20 bg-white shadow-xs">
                <img
                  src="/images/inkfetish_logo.png"
                  alt="Inkfetish Publication"
                  loading="lazy"
                  className="h-[85%] w-[85%] object-contain"
                />
              </div>
              <div>
                <span className="block font-pixel text-3xl leading-none tracking-wide text-[#18181B]">
                  INKFETISH
                </span>
                <span className="font-monoLabel text-[10px] font-bold uppercase tracking-[0.2em] text-[#52525B]">
                  PUBLICATIONS
                </span>
              </div>
            </Link>

            <h2 className="mb-4 font-jakarta text-2xl font-extrabold leading-tight tracking-tight text-[#18181B] sm:text-3xl">
              Publishing the legends of tomorrow,{' '}
              <span className="bg-[#F5C531] px-1.5 py-0.5">today.</span>
            </h2>
            <p className="mb-6 max-w-md font-jakarta text-sm leading-relaxed text-[#52525B]">
              Inkfetish Publications is an independent publishing house and a
              collective of 2 Lakh+ Indian writers — bridging digital drafts and
              tangible print craft.
            </p>

            <div className="flex items-center gap-2.5">
              <a
                href="https://instagram.com/ink.fetish"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Inkfetish on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#18181B]/20 bg-[#FF5C8A] text-[#18181B] motion-safe:transition-transform motion-safe:hover:-translate-y-0.5"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/bookstore"
                aria-label="Inkfetish Bookstore"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#18181B]/20 bg-[#F5C531] text-[#18181B] motion-safe:transition-transform motion-safe:hover:-translate-y-0.5"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                aria-label="Contact Inkfetish"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#18181B]/20 bg-[#4ADE80] text-[#18181B] motion-safe:transition-transform motion-safe:hover:-translate-y-0.5"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Column 2: Platform Links */}
          <div className="lg:col-span-2">
            <h3 className="mb-5 inline-block bg-[#DBEAFE] px-2 py-0.5 font-monoLabel text-[10px] font-bold uppercase tracking-[0.2em] text-[#18181B]">
              PLATFORM
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.platform.map((link) => (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    className="group inline-flex items-center font-jakarta text-sm font-semibold text-[#52525B] transition-colors hover:text-[#18181B]"
                  >
                    <span className="mr-0 h-0.5 w-0 bg-[#F5C531] transition-all duration-200 group-hover:mr-2 group-hover:w-3" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Community & Legal */}
          <div className="lg:col-span-2">
            <h3 className="mb-5 inline-block bg-[#FCE7F3] px-2 py-0.5 font-monoLabel text-[10px] font-bold uppercase tracking-[0.2em] text-[#18181B]">
              COMMUNITY &amp; LEGAL
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.legacy.map((link) => (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    className="group inline-flex items-center font-jakarta text-sm font-semibold text-[#52525B] transition-colors hover:text-[#18181B]"
                  >
                    <span className="mr-0 h-0.5 w-0 bg-[#3B82F6] transition-all duration-200 group-hover:mr-2 group-hover:w-3" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Manila Notepad Inklist Box */}
          <div className="lg:col-span-3">
            <div className="relative border border-[#18181B]/20 bg-[#F7E8B5] p-6 shadow-[4px_4px_0_0_rgba(24,24,27,0.12)]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 right-6 h-4 w-12 rotate-2 border border-[#18181B]/10 bg-[#DBEAFE]/90"
              />
              <h4 className="mb-2 font-script text-2xl font-bold text-[#18181B]">
                Join The Inklist
              </h4>
              <p className="mb-5 font-monoLabel text-[10px] font-bold uppercase leading-relaxed tracking-wider text-[#18181B]/80">
                Early anthology calls, national contest openings &amp; writer
                notes.
              </p>

              {subscribed ? (
                <div className="flex items-center gap-2 border border-[#18181B]/20 bg-white px-3.5 py-3 font-jakarta text-xs font-semibold text-[#18181B]">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#10B981]"
                    aria-hidden="true"
                  />
                  <span>You&apos;re on the Inklist!</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="relative flex">
                  <label htmlFor="footer-inklist-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-inklist-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ENTER EMAIL"
                    className="w-full border border-[#18181B]/30 bg-white px-3 py-3 pr-11 font-monoLabel text-[11px] uppercase tracking-wider text-[#18181B] placeholder:text-[#52525B]/60 focus:border-[#18181B] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to Inklist"
                    className="flex shrink-0 items-center justify-center border border-l-0 border-[#18181B]/30 bg-[#18181B] px-3.5 text-white transition-colors hover:bg-[#3B82F6]"
                  >
                    <MoveRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[#18181B]/15 pt-8 pb-20 sm:flex-row lg:pb-0">
          <div className="flex items-center gap-2.5 text-[#52525B]">
            <Feather className="h-4 w-4 text-[#18181B]" aria-hidden="true" />
            <span className="font-monoLabel text-[10px] font-bold uppercase tracking-[0.22em]">
              Inkfetish Publication · Estd 2019 · New Delhi, India
            </span>
          </div>
          <p className="font-monoLabel text-[10px] uppercase tracking-wider text-[#52525B]">
            © {currentYear} Inkfetish. Individual rights belong to respective
            authors.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
