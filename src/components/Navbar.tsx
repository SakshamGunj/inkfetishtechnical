'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Feather,
  BookOpen,
  Layers,
  Trophy,
  Award,
  Medal,
  ChevronDown,
  Instagram,
  ShoppingBag,
  LogIn,
  Mail,
  Menu,
  X,
  Users,
  MessageSquare,
} from 'lucide-react';

const PRIMARY_LINKS = [
  { name: 'HOME', path: '/', icon: Home },
  { name: 'PUBLISH', path: '/services', icon: BookOpen },
  { name: 'CONTESTS', path: '/contests', icon: Trophy },
  { name: 'AWARDS', path: '/awards', icon: Award },
  { name: 'WINNERS', path: '/winners', icon: Medal },
];

const MOBILE_APP_LINKS = [
  { name: 'CONTESTS', path: '/contests', icon: Trophy },
  { name: 'PUBLISHING', path: '/services', icon: BookOpen },
  { name: 'AWARDS', path: '/awards', icon: Award },
];

const MORE_LINKS = [
  { name: 'About Us', path: '/about-us', icon: Feather },
  { name: 'Anthologies', path: '/anthologies', icon: Layers },
  { name: 'Support Center', path: '/support', icon: Mail },
  { name: 'Author Login', path: '/login', icon: LogIn },
];

const Navbar = () => {
  const pathname = usePathname() || '/';
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHeaderHidden, setIsHeaderHidden] = useState(false);

  const moreContainerRef = useRef<HTMLDivElement>(null);
  const moreButtonRef = useRef<HTMLButtonElement>(null);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;
    const onScroll = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 12);

      if (currentY <= 72) {
        setIsHeaderHidden(false);
        lastScrollYRef.current = currentY;
        return;
      }

      const delta = currentY - lastScrollYRef.current;
      if (delta > 8 && currentY > 80) {
        setIsHeaderHidden(true);
        lastScrollYRef.current = currentY;
      } else if (delta < -6) {
        setIsHeaderHidden(false);
        lastScrollYRef.current = currentY;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus and reveal navbar on navigation change
  useEffect(() => {
    setIsMoreOpen(false);
    setIsMobileMenuOpen(false);
    setIsHeaderHidden(false);
  }, [pathname]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  // Close dropdown and mobile menu on Escape or outside click
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isMoreOpen) {
          setIsMoreOpen(false);
          moreButtonRef.current?.focus();
        }
        if (isMobileMenuOpen) {
          setIsMobileMenuOpen(false);
        }
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        isMoreOpen &&
        moreContainerRef.current &&
        !moreContainerRef.current.contains(e.target as Node)
      ) {
        setIsMoreOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMoreOpen, isMobileMenuOpen]);

  const isPathActive = (path: string) =>
    path === '/' ? pathname === '/' : pathname === path || pathname.startsWith(`${path}/`);

  const isMoreActive = MORE_LINKS.some((link) => isPathActive(link.path));

  const hideHeader = isHeaderHidden && !isMoreOpen && !isMobileMenuOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-14 md:h-16 border-b border-[#18181B]/12 bg-[#FAF8F3]/95 backdrop-blur-md motion-safe:transition-[transform,box-shadow] motion-safe:duration-300 ease-out ${
          hideHeader ? '-translate-y-full' : 'translate-y-0'
        } ${
          isScrolled && !hideHeader
            ? 'shadow-[0_4px_20px_rgba(24,24,27,0.06)]'
            : ''
        }`}
      >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Primary Navigation Landmark */}
        <nav
          aria-label="Primary"
          className="flex min-w-0 items-center gap-2 lg:gap-4"
        >
          {/* Iconic Inkfetish Brand Lockup */}
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2.5 pr-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
            aria-label="Inkfetish Home"
          >
            <span className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-[#18181B]/15 bg-white shadow-xs sm:h-9 sm:w-9">
              <img
                src="/images/inkfetish_logo.png"
                alt="Inkfetish Publication"
                className="h-[85%] w-[85%] object-contain"
              />
            </span>
            <span className="flex items-baseline gap-1">
              <span className="font-pixel text-[26px] font-normal uppercase leading-none tracking-[0.04em] text-[#18181B] transition-colors group-hover:text-[#3B82F6] sm:text-[30px]">
                INKFETISH
              </span>
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-[#FF5C8A] sm:h-2 sm:w-2"
              />
            </span>
          </Link>

          {/* Modern Desktop Pill Navigation Rail (Home · Publish · Contests · Awards) */}
          <ul className="hidden items-center gap-1 rounded-2xl border border-[#18181B]/10 bg-white/80 p-1 shadow-xs lg:flex">
            {PRIMARY_LINKS.map((item) => {
              const Icon = item.icon;
              const active = isPathActive(item.path);
              return (
                <li key={item.path} className="shrink-0">
                  <Link
                    href={item.path}
                    aria-current={active ? 'page' : undefined}
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-1.5 font-jakarta text-xs font-bold tracking-tight transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] ${
                      active
                        ? 'bg-[#18181B] text-white shadow-xs'
                        : 'text-[#52525B] hover:bg-[#FAF8F3] hover:text-[#18181B]'
                    }`}
                  >
                    <Icon
                      className={`h-3.5 w-3.5 shrink-0 ${
                        active ? 'text-[#F5C531]' : 'text-[#18181B]/65'
                      }`}
                      aria-hidden="true"
                    />
                    <span>
                      {item.name.charAt(0) + item.name.slice(1).toLowerCase()}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Utility Cluster: 3 Signature Colored Dots + Contact + Mobile Trigger */}
        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden items-center gap-1.5 sm:flex">
            <a
              href="https://instagram.com/ink.fetish"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Inkfetish on Instagram"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#18181B]/20 bg-[#FF5C8A] text-[#18181B] motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
            >
              <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <Link
              href="/bookstore"
              aria-label="Inkfetish Bookstore"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#18181B]/20 bg-[#F5C531] text-[#18181B] motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
            >
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/login"
              aria-label="Author Login"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#18181B]/20 bg-[#4ADE80] text-[#18181B] motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
            >
              <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <Link
            href="/contact"
            aria-current={isPathActive('/contact') ? 'page' : undefined}
            className={`hidden items-center gap-1.5 whitespace-nowrap rounded-xl border px-4 py-2 font-monoLabel text-xs font-bold uppercase tracking-wider shadow-xs transition-all motion-safe:hover:-translate-y-0.5 sm:inline-flex focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] ${
              isPathActive('/contact')
                ? 'border-[#18181B] bg-[#F5C531] text-[#18181B]'
                : 'border-[#18181B]/25 bg-white text-[#18181B] hover:border-[#18181B] hover:bg-[#18181B] hover:text-white'
            }`}
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>CONTACT</span>
          </Link>

          <button
            type="button"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#18181B]/20 bg-white text-[#18181B] shadow-xs transition-colors hover:border-[#18181B] lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
          >
            {isMobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
      </header>

      {/* Modern Mobile Navigation Drawer */}
      <div
        id="mobile-nav-menu"
        hidden={!isMobileMenuOpen}
        className="notebook-paper fixed inset-x-0 top-14 bottom-0 z-40 overflow-y-auto border-t border-[#18181B]/12 px-4 py-6 pb-10 md:top-16 lg:hidden"
      >
        <div className="mx-auto max-w-lg space-y-6">
          {/* Primary Navigation */}
          <div>
            <p className="mb-2.5 px-1 font-monoLabel text-[10px] font-bold uppercase tracking-[0.18em] text-[#52525B]">
              Navigate Inkfetish
            </p>
            <ul className="space-y-2">
              {PRIMARY_LINKS.map((item) => {
                const Icon = item.icon;
                const active = isPathActive(item.path);
                return (
                  <li key={item.path}>
                    <Link
                      href={item.path}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`flex min-h-[52px] items-center justify-between rounded-xl border px-4 py-3 font-jakarta text-sm font-bold transition-all ${
                        active
                          ? 'border-[#18181B] bg-[#18181B] text-white shadow-sm'
                          : 'border-[#18181B]/12 bg-white text-[#18181B] hover:border-[#18181B]/30'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                            active
                              ? 'bg-[#F5C531] text-[#18181B]'
                              : 'bg-[#FAF8F3] text-[#18181B]/80'
                          }`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span>
                          {item.name.charAt(0) + item.name.slice(1).toLowerCase()}
                        </span>
                      </span>
                      {active && (
                        <span className="rounded-full bg-[#F5C531]/20 px-2.5 py-0.5 font-monoLabel text-[9px] font-bold uppercase tracking-wider text-[#F5C531]">
                          Active
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Explore More (Clean 6-Item 2-Column Grid) */}
          <div>
            <p className="mb-2.5 px-1 font-monoLabel text-[10px] font-bold uppercase tracking-[0.18em] text-[#52525B]">
              Explore More
            </p>
            <ul className="grid grid-cols-2 gap-2.5">
              {MORE_LINKS.map((sub) => {
                const SubIcon = sub.icon;
                const active = isPathActive(sub.path);
                return (
                  <li key={sub.path}>
                    <Link
                      href={sub.path}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`flex min-h-[48px] items-center gap-2.5 rounded-xl border px-3.5 py-2.5 font-jakarta text-xs font-bold transition-all ${
                        active
                          ? 'border-[#18181B] bg-[#F5C531] text-[#18181B] shadow-xs'
                          : 'border-[#18181B]/12 bg-white text-[#18181B]/90 hover:border-[#18181B]/30'
                      }`}
                    >
                      <SubIcon
                        className={`h-4 w-4 shrink-0 ${
                          active ? 'text-[#18181B]' : 'text-[#52525B]'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="truncate">{sub.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3 border-t border-[#18181B]/12 pt-5">
            <Link
              href="/services"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl border border-[#18181B] bg-[#18181B] px-6 py-3.5 font-monoLabel text-[13px] font-bold uppercase tracking-wider text-white shadow-[0_6px_18px_rgba(24,24,27,0.16)] transition-all hover:bg-[#3B82F6]"
            >
              PUBLISH YOUR BOOK
            </Link>
            <Link
              href="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl border border-[#18181B]/20 bg-[#D1FAE5] px-6 py-3.5 font-monoLabel text-[13px] font-bold uppercase tracking-wider text-[#18181B] transition-all hover:border-[#18181B] hover:bg-[#F5C531]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              CONTACT EDITORIAL DESK
            </Link>
          </div>
        </div>
      </div>

      {/* Modern Floating Mobile App-Style Bottom Dock */}
      {!isMobileMenuOpen && (
        <nav
          aria-label="Mobile quick navigation"
          className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-md rounded-2xl border border-[#18181B]/15 bg-[#FAF8F3]/95 p-1.5 shadow-[0_12px_32px_rgba(24,24,27,0.14)] backdrop-blur-xl lg:hidden"
        >
          <ul className="grid grid-cols-3 gap-1.5">
            {MOBILE_APP_LINKS.map((item) => {
              const Icon = item.icon;
              const active = isPathActive(item.path);
              return (
                <li key={item.path}>
                  <Link
                    href={item.path}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-[50px] flex-col items-center justify-center gap-1 rounded-xl px-2 py-1.5 font-jakarta text-[11px] font-bold tracking-tight transition-all focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#3B82F6] ${
                      active
                        ? 'bg-[#18181B] text-white shadow-sm'
                        : 'text-[#52525B] hover:bg-[#18181B]/5 hover:text-[#18181B]'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        active ? 'text-[#F5C531]' : 'text-[#18181B]/75'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="leading-none">
                      {item.name.charAt(0) + item.name.slice(1).toLowerCase()}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </>
  );
};

export default Navbar;
