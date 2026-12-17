"use client";

import { usePathname } from 'next/navigation';
import Footer from './Footer';
import PeopleChoiceFooter from './PeopleChoiceFooter';

export function ConditionalFooter() {
  const pathname = usePathname() || '';
  
  if (pathname.startsWith('/people-choice-award')) {
    return <PeopleChoiceFooter />;
  }

  // Hide the global footer on focused anthology funnel pages and poetry festival subpages
  if (
    pathname.startsWith('/anthology/syaahi') || 
    pathname.startsWith('/anthology/suno-bharat') ||
    pathname.startsWith('/anthology/honey-and-hurt') ||
    pathname.startsWith('/anthology/the-margins') ||
    pathname.startsWith('/love-at-minus-one') ||
    pathname.startsWith('/poetryfestival/s2') ||
    pathname.startsWith('/open-mic') ||
    pathname.startsWith('/shakespeare-award-v2') ||
    pathname.startsWith('/bharat-writes') ||
    pathname.startsWith('/daniya-khan') ||
    pathname.startsWith('/indian-writers-league-season-2') ||
    pathname.startsWith('/indianwritersleague/certificates') ||
    pathname.startsWith('/indian-writers-league/certificates') ||
    pathname.startsWith('/september-writing-contest') ||
    pathname.startsWith('/september-contest') ||
    pathname.startsWith('/november-writing-contest') ||
    pathname.startsWith('/indian-writers-championship') ||
    pathname.startsWith('/autumn-poetry-hunt') ||
    pathname.startsWith('/great-indian-poetry-challenge') ||
    pathname.startsWith('/free-poetry-challenge') ||
    pathname.startsWith('/global-literature-summit') ||
    pathname.startsWith('/the-human-archive') ||
    pathname.startsWith('/anthology/the-human-archive')
  ) {
    return null;
  }
  
  return <Footer />;
}
