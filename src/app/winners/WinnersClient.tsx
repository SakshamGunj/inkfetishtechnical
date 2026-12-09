'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { WashiSticker } from '@/components/home/NotebookPrimitives';
import {
  Trophy,
  Search,
  Star,
  Award,
  MoveRight,
  Info,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ListFilter,
} from 'lucide-react';

interface WinnerEntry {
  rank: string;
  medal?: 'gold' | 'silver' | 'bronze';
  name: string;
  work?: string;
  tag?: string;
  score?: string;
  note?: string;
}

interface WinnerCategory {
  title: string;
  meta?: string;
  entries: WinnerEntry[];
}

interface WinnerEdition {
  id: string;
  num: string;
  shortLabel: string;
  title: string;
  year: string;
  countLabel: string;
  badge: string;
  summary: string;
  categories?: WinnerCategory[];
  entries?: WinnerEntry[];
}

const WINNER_EDITIONS: WinnerEdition[] = [
  {
    id: 'sep-2026',
    num: '01',
    shortLabel: 'Sep Competition 2026',
    title: 'September Writing Competition 2026',
    year: '2026',
    countLabel: '9 Winners · 3 Categories',
    badge: 'POETRY · FICTION · NOVELLA & ESSAY',
    summary:
      '“Where every word finds its wings.” Official jury-selected winners across three literary categories.',
    categories: [
      {
        title: 'Category One — Poetry',
        meta: '167 entries · 148 judged',
        entries: [
          {
            rank: '1st',
            medal: 'gold',
            name: 'Jahnavi Muralidhar',
            work: '“Dionysus” & “The Gifted Kid Burnout”',
            tag: 'First Place · Poetry',
            note: 'A fiercely individual voice — defiant, vulnerable and strikingly consistent across every poem she submitted.',
          },
          {
            rank: '2nd',
            medal: 'silver',
            name: 'Sugitha',
            work: '“The Day I Lost You”',
            tag: 'Second Place · Poetry',
            note: 'Grief rendered in plain, unadorned language. The quiet, specific details land harder than any ornament could.',
          },
          {
            rank: '3rd',
            medal: 'bronze',
            name: 'Nitin Kumar Sain',
            work: '“Thehra Hua Vakya” (Hindi)',
            tag: 'Third Place · Poetry',
            note: 'Remarkable economy: a handful of precise lines carry the full weight of a relationship slowly falling silent.',
          },
        ],
      },
      {
        title: 'Category Two — Short Story & Micro Fiction',
        meta: '45 entries · 37 Short Story & 8 Micro Fiction',
        entries: [
          {
            rank: '1st',
            medal: 'gold',
            name: 'Zainab Saba',
            work: '“Without a Shared Language”',
            tag: 'First Place · Short Story',
            note: 'A vivid village world, warm humour and an ending that earns every ounce of its emotion.',
          },
          {
            rank: '2nd',
            medal: 'silver',
            name: 'Surabhi Rani',
            work: '“Jo Dikhai Nahin Diya” (Hindi)',
            tag: 'Second Place · Short Story',
            note: 'A pointed portrait of class and conscience, told with real empathy for the people who go unseen.',
          },
          {
            rank: '3rd',
            medal: 'bronze',
            name: 'Vasu Gangapalli',
            work: '“Death Comes!”',
            tag: 'Third Place · Micro Fiction',
            note: 'A sly, perfectly timed twist delivered with admirable economy — the finest of the micro fiction entries.',
          },
        ],
      },
      {
        title: 'Category Three — Novella & Essay',
        meta: '17 entries · 6 Novella & 11 Essay',
        entries: [
          {
            rank: '1st',
            medal: 'gold',
            name: 'Divya Iyer',
            work: '“Letting Them Fly Alone” & “Ganpati Bappa Morya”',
            tag: 'First Place · Essay',
            note: 'Wit, warmth and sharp observation — essays with a voice that is unmistakably, confidently her own.',
          },
          {
            rank: '2nd',
            medal: 'silver',
            name: 'Zainab Saba',
            work: '“Unspoiled”',
            tag: 'Second Place · Novella',
            note: 'A humane, observant story about privilege and the ordinary world that lies just beyond it.',
          },
          {
            rank: '3rd',
            medal: 'bronze',
            name: 'Piya Poppy Rathbone',
            work: '“The Garden Beyond the Winter”',
            tag: 'Third Place · Novella',
            note: 'Elegant, witty Gothic romance with assured prose and a beautiful sense of atmosphere.',
          },
        ],
      },
    ],
  },
  {
    id: 'peoples-choice-2026',
    num: '02',
    shortLabel: "People's Choice 2026",
    title: "People's Choice Award 2026",
    year: '2026',
    countLabel: 'Top 20 Winners',
    badge: 'OFFICIAL PUBLIC VERDICT · TOP 20',
    summary:
      'Chosen directly by readers and public voting across India — open to up to 2 Lakh readers who crowned the Top 20 Winners.',
    entries: [
      {
        rank: '1',
        medal: 'gold',
        name: 'MR. VIJAY TARACHAND CHAUDHARI (अवि)',
        work: '“व्हायचंच झालं तर काय व्हावं?”',
        tag: 'Poetry / Verse · Champion',
      },
      {
        rank: '2',
        medal: 'silver',
        name: 'Saniya S',
        work: '“The Ocean Within Me”',
        tag: 'Story / Prose',
      },
      {
        rank: '3',
        medal: 'bronze',
        name: 'Sadiqua Jabeen',
        work: '“Another Earth”',
        tag: 'Poetry / Verse',
      },
      {
        rank: '4',
        name: 'Mukundananda Nayak',
        work: '“Ek shayar ki Maut”',
        tag: 'Poetry / Verse',
      },
      {
        rank: '5',
        name: 'RAM BERI',
        work: '“PULI MEKA VETA”',
        tag: 'Story / Prose',
      },
      {
        rank: '6',
        name: 'Anoop Shanker Madan',
        work: '“Kaliyuga 12 book series connecting ancient wisdom with modern living”',
        tag: 'Story / Prose',
      },
      {
        rank: '7',
        name: 'Manu Vaish',
        work: '“क्षणभंगुर जीवन”',
        tag: 'Poetry / Verse',
      },
      {
        rank: '8',
        name: 'Pooja Shukla',
        work: '“तू ख़ुद ही ख़ुद का साथी है! !”',
        tag: 'Poetry / Verse',
      },
      {
        rank: '9',
        name: 'Harsh Sule',
        work: '“bazar-e-ishque”',
        tag: 'Poetry / Verse',
      },
      {
        rank: '10',
        name: 'Divya Iyer',
        work: '“Papa Never Said I Love You”',
        tag: 'Story / Prose',
      },
      {
        rank: '11',
        name: 'Adarsh',
        work: '“The Untold Story”',
        tag: 'Story / Prose',
      },
      {
        rank: '12',
        name: 'Sakshi Rajan Tevar',
        work: "“The Accused wasn't Me (A survivor's Story)”",
        tag: 'Poetry / Verse',
      },
      {
        rank: '13',
        name: 'Ekta Nandi',
        work: '“स्त्री: ख़ुद से ख़ुद तक का सफ़र”',
        tag: 'Poetry / Verse',
      },
      {
        rank: '14',
        name: 'Neha Mahendra Jain',
        work: '“नियति”',
        tag: 'Poetry / Verse',
      },
      {
        rank: '15',
        name: 'Arsh Ansari',
        work: '“Maa Calling”',
        tag: 'Story / Prose',
      },
      {
        rank: '16',
        name: 'Rinu Maria Jose',
        work: '“The Curse of Knowing Love”',
        tag: 'Poetry / Verse',
      },
      {
        rank: '17',
        name: 'Suranjan Jana',
        work: '“For This Awesome Potter”',
        tag: 'Poetry / Verse',
      },
      {
        rank: '18',
        name: 'Sumaiyal. B',
        work: '“The Borrowed Face”',
        tag: 'Story / Prose',
      },
      {
        rank: '19',
        name: 'Swarnadeep Mandal',
        work: '“The Maybe”',
        tag: 'Poetry / Verse',
      },
      {
        rank: '20',
        name: 'Sayyed Riyaz',
        work: '“Harif-e-Yaar”',
        tag: 'Poetry / Verse',
      },
    ],
  },
  {
    id: 'shakespeare-s2',
    num: '03',
    shortLabel: 'Shakespeare Award S2',
    title: 'Shakespeare Poetry Award — Season 2',
    year: '2026',
    countLabel: 'Top 3 & Top 10 Finalists',
    badge: 'TOP 3 WINNERS & TOP 10 FINALISTS',
    summary:
      'Top 3 Winners crowned alongside our Top 10 Finalists from Season 2 of the flagship Shakespeare Poetry Award.',
    entries: [
      {
        rank: '1st',
        medal: 'gold',
        name: 'Sana Shabbir',
        work: '“A Definition That Bleeds”',
        tag: '1st Place Winner',
      },
      {
        rank: '2nd',
        medal: 'silver',
        name: 'Anjum Fakirmahmad Shaikh',
        work: '“अधूरा सफ़र”',
        tag: '2nd Place Winner',
      },
      {
        rank: '3rd',
        medal: 'bronze',
        name: 'Archit Shankar',
        work: '“The Arrival Gate”',
        tag: '3rd Place Winner',
      },
      {
        rank: '4th',
        name: 'Devdeep Bhattacharya',
        work: '“কলাকার”',
        tag: 'Top 10 Finalist',
      },
      {
        rank: '5th',
        name: 'Shivam Kumar',
        work: '“Sonnet of the Unreachable Beloved”',
        tag: 'Top 10 Finalist',
      },
      {
        rank: '6th',
        name: 'Vashvi Upendra Singh',
        work: '“I Carry the Ghost”',
        tag: 'Top 10 Finalist',
      },
      {
        rank: '7th',
        name: 'Sumita Purkayasth',
        work: '“If Shakespeare Logged Into My Notebook”',
        tag: 'Top 10 Finalist',
      },
      {
        rank: '8th',
        name: 'Sarah Wassim',
        work: '“Museum of Almosts”',
        tag: 'Top 10 Finalist',
      },
      {
        rank: '9th',
        name: 'Hensi Chelani',
        work: '“When the Sky Remembered My Name”',
        tag: 'Top 10 Finalist',
      },
      {
        rank: '10th',
        name: 'Priyanshi Sharma',
        work: '“The Grammar of Holding”',
        tag: 'Top 10 Finalist',
      },
    ],
  },
  {
    id: 'shakespeare-s1',
    num: '04',
    shortLabel: 'Shakespeare Award S1',
    title: 'Shakespeare Poetry Award — Season 1',
    year: '2025',
    countLabel: 'Top 10 Winners',
    badge: 'TOP 10 WINNERS · UNRANKED BY JUDGES',
    summary:
      'Inaugural Season 1 Top 10 Winners selected directly by our literary judging panel.',
    entries: [
      { rank: '01', name: 'Sovira Lal', work: '“Like Icarus in Love”' },
      {
        rank: '02',
        name: 'Daniya Khan',
        work: '“How Her Gardens Will Look Like”',
      },
      { rank: '03', name: 'Anshul Tiwari', work: '“The Final Handshake”' },
      {
        rank: '04',
        name: 'Sharmila Maitra',
        work: '“Much More Than a Monster”',
      },
      {
        rank: '05',
        name: 'Swara Moharkar & Bhavjot Singh',
        work: '“Naseeb” / “Souls in Tempestate”',
      },
      { rank: '06', name: 'Hashmeet Singh', work: '“Decay in Appetizer”' },
      {
        rank: '07',
        name: 'Pulluri Amrutha Varshini',
        work: '“The Girl I Never Got To Read”',
      },
      {
        rank: '08',
        name: 'Dr. Ujjawala Kaha',
        work: '“When Nothing Speaks”',
      },
      { rank: '09', name: 'Tejas', work: '“Mohabbat”' },
      { rank: '10', name: 'Sauravi Tiwatone', work: '“Two Months”' },
    ],
  },
  {
    id: 'poetry-fest-s2',
    num: '05',
    shortLabel: 'Poetry Festival S2',
    title: 'Poetry Festival — Season 2',
    year: '2026',
    countLabel: '20 Honoured Winners',
    badge: '20 HONOURED WINNERS',
    summary:
      'Standout voices honoured in Poetry Festival Season 2 — built for poets whose words truly hit.',
    entries: [
      { rank: '01', name: 'Gayathri Nair C', tag: 'Winner' },
      { rank: '02', name: 'Monalisa Biswal', tag: 'Winner' },
      { rank: '03', name: 'Mamnoon', tag: 'Winner' },
      { rank: '04', name: 'Salman Tamimi', tag: 'Winner' },
      { rank: '05', name: 'Karthik Sadagopal', tag: 'Winner' },
      { rank: '06', name: 'Swarup Ghosh', tag: 'Winner' },
      { rank: '07', name: 'Shubham Pandey Radhey', tag: 'Winner' },
      { rank: '08', name: 'Ramanpreet', tag: 'Winner' },
      { rank: '09', name: 'Sheetal Sanghvi', tag: 'Winner' },
      { rank: '10', name: 'Anjana Ragunath', tag: 'Winner' },
      { rank: '11', name: 'Udit Pratap Singh', tag: 'Winner' },
      { rank: '12', name: 'Ninja Menon', tag: 'Winner' },
      { rank: '13', name: 'Prachala Anupmeya', tag: 'Winner' },
      { rank: '14', name: 'Bhargavi Sonowal Kouli', tag: 'Winner' },
      { rank: '15', name: 'Ankita Kakati', tag: 'Winner' },
      { rank: '16', name: 'Narahari Rao Bapuram', tag: 'Winner' },
      { rank: '17', name: 'Dr. Tushar Amankar', tag: 'Winner' },
      { rank: '18', name: 'Sauravi Tiwatne', tag: 'Winner' },
      { rank: '19', name: 'Harshdeep Singh', tag: 'Winner' },
      { rank: '20', name: 'Vanya Singh', tag: 'Winner' },
    ],
  },
  {
    id: 'bharat-writes',
    num: '06',
    shortLabel: 'Bharat Writes',
    title: 'Bharat Writes — National Independence Poetry Contest',
    year: '2025',
    countLabel: 'Top 10 Laureates',
    badge: 'TOP 10 LAUREATES · PANEL SCORED',
    summary:
      'All scores were curated independently by our editorial panel based on rhythm, relevance, originality, and thematic depth.',
    entries: [
      {
        rank: '1',
        medal: 'gold',
        name: 'Sarah Wassim',
        work: '“The Twelfth Strike”',
        score: '92 / 100',
      },
      {
        rank: '2',
        medal: 'silver',
        name: 'Hensi Chelani',
        work: '“The Country That Still Breathes”',
        score: '87 / 100',
      },
      {
        rank: '3',
        medal: 'bronze',
        name: 'Dr. Tushar Mankar',
        work: '“Bharat Abhi Baaki Hai”',
        score: '85 / 100',
      },
      {
        rank: '4',
        name: 'Gurvir Singh',
        work: '“The Severed Tracks”',
        score: '84 / 100',
      },
      {
        rank: '5',
        name: 'Gayathri Nair C',
        work: '“Before the Flag, There Were Rivers”',
        score: '83 / 100',
      },
      {
        rank: '6',
        name: 'Ms. Kritika Nangia',
        work: '“The Freedom We Still Have to Earn”',
        score: '82 / 100',
      },
      {
        rank: '7',
        name: 'Akanksha Pandey',
        work: '“कब तक लाल रहेगा यह आँगन?”',
        score: '81 / 100',
      },
      {
        rank: '8',
        name: 'S Tanuja Sri Sasi Kumar',
        work: '“Dear Bharat, Am I Free?”',
        score: '80 / 100',
      },
      {
        rank: '9',
        name: 'Hardik Jain',
        work: '“सराब-ए-आज़ादी: असल आज़ादी के मायने”',
        score: '79 / 100',
      },
      {
        rank: '10',
        name: 'Prashna Narayana Rai',
        work: "“'ಇವಳಿಗ್ಯಾರು ಪರ್ಯಾಯ?' (Who Is Her Equal?)”",
        tag: 'Top 10 Laureate',
      },
    ],
  },
  {
    id: 'sep-2025',
    num: '07',
    shortLabel: 'Sep Contest 2025',
    title: 'September Writing Contest 2025',
    year: '2025',
    countLabel: 'Top 3 Winners',
    badge: 'TOP 3 WINNERS',
    summary:
      'Top 3 ranked winners honoured from the September Writing Contest 2025.',
    entries: [
      {
        rank: '1st',
        medal: 'gold',
        name: 'Harish Bhatt',
        work: '“A Child of Stone”',
      },
      {
        rank: '2nd',
        medal: 'silver',
        name: 'Akshit Banerjee',
        work: '“ज़ख्म बचपन के”',
      },
      {
        rank: '3rd',
        medal: 'bronze',
        name: 'Zeba Fatima',
        work: '“What Is Between Was and Will Be”',
      },
    ],
  },
  {
    id: 'authorverse',
    num: '08',
    shortLabel: 'AuthorVerse Summit',
    title: 'AuthorVerse Summit',
    year: '2025',
    countLabel: 'Top 3 Winners',
    badge: 'TOP 3 WINNERS',
    summary:
      'Top 3 national winners recognised at the Inkfetish AuthorVerse Summit.',
    entries: [
      { rank: '1st', medal: 'gold', name: 'Ayaan', tag: '1st Place' },
      {
        rank: '2nd',
        medal: 'silver',
        name: 'Aprajita Rahotre',
        tag: '2nd Place',
      },
      { rank: '3rd', medal: 'bronze', name: 'Saoudd Shah', tag: '3rd Place' },
    ],
  },
];

function RankBadge({
  rank,
  medal,
}: {
  rank: string;
  medal?: 'gold' | 'silver' | 'bronze';
}) {
  if (medal === 'gold') {
    return (
      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#18181B]/20 bg-[#F5C531] font-monoLabel text-xs font-bold text-[#18181B]">
        🥇
      </span>
    );
  }
  if (medal === 'silver') {
    return (
      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#18181B]/15 bg-[#E4E4E7] font-monoLabel text-xs font-bold text-[#18181B]">
        🥈
      </span>
    );
  }
  if (medal === 'bronze') {
    return (
      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#18181B]/15 bg-[#FDE68A] font-monoLabel text-xs font-bold text-[#18181B]">
        🥉
      </span>
    );
  }
  return (
    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#18181B]/12 bg-[#FAF8F3] font-monoLabel text-xs font-bold text-[#52525B]">
      {rank}
    </span>
  );
}

export default function WinnersClient() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [mobilePickerOpen, setMobilePickerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const activeEdition = WINNER_EDITIONS[activeIndex] ?? WINNER_EDITIONS[0];

  const handleSelectEdition = (idx: number) => {
    setActiveIndex(idx);
    setMobilePickerOpen(false);
    setSearchQuery('');
  };

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? WINNER_EDITIONS.length - 1 : prev - 1
    );
    setMobilePickerOpen(false);
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === WINNER_EDITIONS.length - 1 ? 0 : prev + 1
    );
    setMobilePickerOpen(false);
  };

  const searchResults = useMemo(() => {
    if (!trimmedQuery) return [];
    const matches: Array<{
      editionTitle: string;
      editionIndex: number;
      categoryTitle?: string;
      entry: WinnerEntry;
    }> = [];

    WINNER_EDITIONS.forEach((edition, editionIndex) => {
      if (edition.categories) {
        for (const cat of edition.categories) {
          for (const entry of cat.entries) {
            const hay =
              `${entry.name} ${entry.work ?? ''} ${edition.title} ${cat.title}`.toLowerCase();
            if (hay.includes(trimmedQuery)) {
              matches.push({
                editionTitle: edition.title,
                editionIndex,
                categoryTitle: cat.title,
                entry,
              });
            }
          }
        }
      }
      if (edition.entries) {
        for (const entry of edition.entries) {
          const hay =
            `${entry.name} ${entry.work ?? ''} ${edition.title}`.toLowerCase();
          if (hay.includes(trimmedQuery)) {
            matches.push({ editionTitle: edition.title, editionIndex, entry });
          }
        }
      }
    });
    return matches;
  }, [trimmedQuery]);

  // Extract Top 3 Podium for flat ranked editions (e.g., People's Choice, Shakespeare S2, Bharat Writes, Sep 2025, AuthorVerse)
  const podiumEntries = useMemo(() => {
    if (!activeEdition.entries) return [];
    const medals = activeEdition.entries.filter((e) => e.medal);
    return medals.length === 3 ? medals : [];
  }, [activeEdition]);

  const remainingEntries = useMemo(() => {
    if (!activeEdition.entries) return [];
    if (podiumEntries.length === 3) {
      return activeEdition.entries.slice(3);
    }
    return activeEdition.entries;
  }, [activeEdition, podiumEntries]);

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

        {/* 2. EDITORIAL PLAQUE ARCHIVE HEADER (Distinct Visual Design) */}
        <section className="border-b border-[#18181B]/12 bg-[#FAF8F3]/95 py-7 md:py-11">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
              {/* Left Masthead — Editorial Plaque Style (No SelectionBox) */}
              <div className="lg:col-span-7">
                <div className="border-l-4 border-[#18181B] pl-4 sm:pl-5">
                  <span className="mb-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#18181B]/15 bg-[#D1FAE5] px-3 py-1 font-monoLabel text-[10px] font-bold uppercase tracking-[0.14em] text-[#18181B]">
                    <Trophy className="h-3 w-3" aria-hidden="true" />
                    <span>
                      official archive · celebrating the voices of tomorrow
                    </span>
                  </span>

                  <h1 className="font-pixel text-4xl font-normal uppercase leading-[0.92] tracking-[0.04em] text-[#18181B] sm:text-6xl">
                    HALL OF WINNERS
                  </h1>

                  <div className="mt-2 h-1.5 w-24 rounded-full bg-[#F5C531]" />

                  <p className="mt-2.5 font-jakarta text-base font-extrabold tracking-tight text-[#18181B]/85 sm:text-xl">
                    Official Winners &amp; Literary Laureates
                  </p>
                </div>

                {/* Professional Curated-Archive Note */}
                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#18181B]/12 bg-white px-4 py-3 shadow-xs">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]"
                    aria-hidden="true"
                  />
                  <p className="font-jakarta text-xs leading-relaxed text-[#52525B]">
                    <strong className="font-bold text-[#18181B]">
                      Curated Archive:
                    </strong>{' '}
                    Because Inkfetish Publications has hosted 15+ national
                    contests and awards, listing every winner on one page would
                    create clutter. Here is a curated showcase from our
                    signature editions.
                  </p>
                </div>
              </div>

              {/* Right Quick-Search & Clean 3-Stat Strip */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-[#18181B]/15 bg-[#F7E8B5]/70 p-4 shadow-xs sm:p-5">
                  <div className="mb-3 grid grid-cols-3 gap-2">
                    {[
                      { stat: '4,500+', label: 'Writers' },
                      { stat: '₹5.25L+', label: 'Prizes Paid' },
                      { stat: '98%+', label: 'Delivered' },
                    ].map((item) => (
                      <div
                        key={item.stat}
                        className="rounded-xl border border-[#18181B]/12 bg-white px-2.5 py-2.5 text-center"
                      >
                        <p className="font-jakarta text-base font-extrabold leading-none text-[#18181B] sm:text-lg">
                          {item.stat}
                        </p>
                        <p className="mt-1 font-monoLabel text-[9px] font-bold uppercase tracking-wider text-[#52525B]">
                          {item.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="relative">
                    <Search
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#52525B]"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Find a winner name or poem title..."
                      aria-label="Search winners by name or title"
                      className="w-full rounded-xl border border-[#18181B]/20 bg-white py-2.5 pr-9 pl-10 font-jakarta text-sm font-medium text-[#18181B] shadow-xs placeholder:text-[#52525B]/65 focus:border-[#18181B] focus:outline-none focus:ring-2 focus:ring-[#F5C531]"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear search"
                        className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-[#52525B] hover:bg-[#FAF8F3] hover:text-[#18181B]"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. STICKY MOBILE EVENT SWITCHER (Fast 1-Tap Dropdown + Prev/Next Arrows) */}
        {!trimmedQuery && (
          <div className="sticky top-14 z-30 border-b border-[#18181B]/15 bg-[#FAF8F3]/95 backdrop-blur-md lg:hidden">
            <div className="mx-auto max-w-6xl px-4 py-2.5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous edition"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#18181B]/20 bg-white text-[#18181B] active:bg-[#F5C531]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => setMobilePickerOpen((o) => !o)}
                  aria-expanded={mobilePickerOpen}
                  className="flex min-w-0 flex-1 items-center justify-between gap-2 rounded-xl border border-[#18181B] bg-[#18181B] px-3.5 py-2.5 text-left text-white shadow-xs"
                >
                  <div className="min-w-0">
                    <p className="font-monoLabel text-[9px] font-bold uppercase tracking-wider text-[#F5C531]">
                      EDITION {activeEdition.num} OF 0{WINNER_EDITIONS.length} ·
                      TAP TO SWITCH
                    </p>
                    <p className="truncate font-jakarta text-xs font-extrabold">
                      {activeEdition.shortLabel}
                    </p>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#F5C531] transition-transform ${
                      mobilePickerOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next edition"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#18181B]/20 bg-white text-[#18181B] active:bg-[#F5C531]"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Expandable 2-Column All-Events Picker Drawer */}
              {mobilePickerOpen && (
                <div className="mt-2.5 grid grid-cols-2 gap-2 rounded-2xl border border-[#18181B]/15 bg-white p-2.5 shadow-lg">
                  {WINNER_EDITIONS.map((ed, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={ed.id}
                        type="button"
                        onClick={() => handleSelectEdition(idx)}
                        className={`rounded-xl border px-3 py-2.5 text-left transition-all ${
                          isActive
                            ? 'border-[#18181B] bg-[#F5C531] text-[#18181B]'
                            : 'border-[#18181B]/12 bg-[#FAF8F3] text-[#18181B] hover:border-[#18181B]/40'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-monoLabel text-[9px] font-bold uppercase text-[#52525B]">
                            {ed.num} · {ed.year}
                          </span>
                        </div>
                        <p className="mt-0.5 line-clamp-1 font-jakarta text-xs font-extrabold">
                          {ed.shortLabel}
                        </p>
                        <p className="font-jakarta text-[10px] text-[#52525B]">
                          {ed.countLabel}
                        </p>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* 4. MAIN 2-COLUMN HONOURS ARCHIVE WORKSPACE */}
        <section className="py-8 md:py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            {trimmedQuery ? (
              /* INSTANT CROSS-EDITION SEARCH RESULTS */
              <div className="mx-auto max-w-4xl">
                <div className="mb-5 flex items-center justify-between gap-3">
                  <p className="font-monoLabel text-xs font-bold uppercase tracking-wider text-[#52525B]">
                    {searchResults.length} MATCH
                    {searchResults.length === 1 ? '' : 'ES'} FOR &ldquo;
                    {searchQuery.trim()}&rdquo;
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="rounded-lg border border-[#18181B]/20 bg-white px-3 py-1.5 font-monoLabel text-[11px] font-bold uppercase tracking-wider text-[#18181B] hover:bg-[#F5C531]"
                  >
                    Clear Search
                  </button>
                </div>

                {searchResults.length === 0 ? (
                  <div className="rounded-2xl border border-[#18181B]/12 bg-white p-8 text-center">
                    <p className="font-jakarta text-sm font-bold text-[#18181B]">
                      No winners found matching &ldquo;{searchQuery.trim()}
                      &rdquo;.
                    </p>
                    <p className="mt-1 font-jakarta text-xs text-[#52525B]">
                      Try searching by first name, or clear search to browse
                      editions.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {searchResults.map((item, idx) => (
                      <div
                        key={`${item.editionTitle}-${item.entry.name}-${idx}`}
                        className="flex items-start gap-3.5 rounded-2xl border border-[#18181B]/12 bg-white p-4 shadow-xs"
                      >
                        <RankBadge
                          rank={item.entry.rank}
                          medal={item.entry.medal}
                        />
                        <div className="min-w-0 flex-1">
                          <button
                            type="button"
                            onClick={() =>
                              handleSelectEdition(item.editionIndex)
                            }
                            className="font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#059669] hover:underline"
                          >
                            {item.editionTitle}
                            {item.categoryTitle
                              ? ` · ${item.categoryTitle}`
                              : ''}
                          </button>
                          <h3 className="mt-0.5 font-jakarta text-base font-extrabold text-[#18181B]">
                            {item.entry.name}
                          </h3>
                          {item.entry.work && (
                            <p className="mt-0.5 font-jakarta text-xs font-semibold text-[#18181B]/80 sm:text-sm">
                              {item.entry.work}
                            </p>
                          )}
                          {item.entry.note && (
                            <p className="mt-1 font-jakarta text-xs leading-relaxed text-[#52525B]">
                              {item.entry.note}
                            </p>
                          )}
                        </div>
                        {item.entry.score && (
                          <span className="shrink-0 rounded-lg bg-[#D1FAE5] px-2.5 py-1 font-monoLabel text-[11px] font-bold text-[#18181B]">
                            {item.entry.score}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              /* DESKTOP LEFT STICKY EDITION INDEX + RIGHT HONOURS LEDGER */
              <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
                {/* LEFT 4 COLS: STICKY DESKTOP EDITIONS NAVIGATOR */}
                <aside className="hidden lg:sticky lg:top-24 lg:col-span-4 lg:block">
                  <div className="overflow-hidden rounded-2xl border border-[#18181B]/15 bg-white shadow-sm">
                    <div className="flex items-center justify-between border-b border-[#18181B]/12 bg-[#FAF8F3] px-4 py-3.5">
                      <span className="flex items-center gap-2 font-monoLabel text-[11px] font-bold uppercase tracking-wider text-[#18181B]">
                        <ListFilter className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>SELECT EDITION</span>
                      </span>
                      <span className="font-monoLabel text-[10px] font-bold text-[#52525B]">
                        {activeEdition.num} / 0{WINNER_EDITIONS.length}
                      </span>
                    </div>

                    <div
                      role="tablist"
                      aria-label="Contest and Award Editions"
                      className="divide-y divide-[#18181B]/10"
                    >
                      {WINNER_EDITIONS.map((ed, idx) => {
                        const isActive = idx === activeIndex;
                        return (
                          <button
                            key={ed.id}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => handleSelectEdition(idx)}
                            className={`flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-all ${
                              isActive
                                ? 'bg-[#18181B] text-white'
                                : 'bg-white text-[#18181B] hover:bg-[#FAF8F3]'
                            }`}
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <span
                                className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-monoLabel text-[11px] font-bold ${
                                  isActive
                                    ? 'bg-[#F5C531] text-[#18181B]'
                                    : 'bg-[#FAF8F3] text-[#52525B]'
                                }`}
                              >
                                {ed.num}
                              </span>
                              <div className="min-w-0">
                                <p className="truncate font-jakarta text-sm font-extrabold">
                                  {ed.shortLabel}
                                </p>
                                <p
                                  className={`font-jakarta text-[11px] ${
                                    isActive
                                      ? 'text-white/75'
                                      : 'text-[#52525B]'
                                  }`}
                                >
                                  {ed.countLabel} · {ed.year}
                                </p>
                              </div>
                            </div>
                            <ChevronRight
                              className={`h-4 w-4 shrink-0 ${
                                isActive
                                  ? 'text-[#F5C531]'
                                  : 'text-[#52525B]/50'
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </aside>

                {/* RIGHT 8 COLS: ACTIVE EDITION HONOURS LEDGER */}
                <div className="lg:col-span-8">
                  <div className="overflow-hidden rounded-2xl border border-[#18181B]/15 bg-white shadow-sm">
                    {/* Edition Header Banner */}
                    <div className="border-b border-[#18181B]/12 bg-[#18181B] px-5 py-5 text-white sm:px-7 sm:py-6">
                      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center rounded-full bg-[#F5C531] px-3 py-0.5 font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#18181B]">
                          {activeEdition.badge}
                        </span>
                        <span className="font-monoLabel text-[11px] font-bold uppercase tracking-wider text-white/65">
                          EDITION {activeEdition.num} · {activeEdition.year}
                        </span>
                      </div>
                      <h2 className="font-jakarta text-xl font-extrabold tracking-tight text-white sm:text-2xl md:text-3xl">
                        {activeEdition.title}
                      </h2>
                      <p className="mt-1.5 max-w-2xl font-jakarta text-xs leading-relaxed text-white/80 sm:text-sm">
                        {activeEdition.summary}
                      </p>
                    </div>

                    {/* Top 3 Podium Spotlight (Shown automatically for ranked editions) */}
                    {podiumEntries.length === 3 && (
                      <div className="border-b border-[#18181B]/12 bg-[#FAF8F3] p-4 sm:p-6">
                        <p className="mb-3 font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#52525B]">
                          TOP 3 PODIUM HONOUREES
                        </p>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                          {podiumEntries.map((winner) => (
                            <div
                              key={`${activeEdition.id}-podium-${winner.name}`}
                              className={`flex flex-col justify-between rounded-xl border p-4 shadow-xs ${
                                winner.medal === 'gold'
                                  ? 'border-[#18181B]/25 bg-[#F7E8B5]/65'
                                  : 'border-[#18181B]/12 bg-white'
                              }`}
                            >
                              <div>
                                <div className="mb-2 flex items-center justify-between gap-2">
                                  <RankBadge
                                    rank={winner.rank}
                                    medal={winner.medal}
                                  />
                                  {winner.score && (
                                    <span className="rounded-md bg-[#D1FAE5] px-2 py-0.5 font-monoLabel text-[10px] font-bold text-[#18181B]">
                                      {winner.score}
                                    </span>
                                  )}
                                </div>
                                <h3 className="font-jakarta text-sm font-extrabold leading-snug text-[#18181B]">
                                  {winner.name}
                                </h3>
                                {winner.work && (
                                  <p className="mt-1 font-jakarta text-xs leading-snug text-[#52525B]">
                                    {winner.work}
                                  </p>
                                )}
                              </div>
                              {winner.tag && (
                                <span className="mt-3 inline-block self-start rounded-md border border-[#18181B]/12 bg-white/90 px-2 py-0.5 font-monoLabel text-[9px] font-bold uppercase tracking-wider text-[#52525B]">
                                  {winner.tag}
                                </span>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Categorized Edition (e.g. September 2026) */}
                    {activeEdition.categories && (
                      <div className="divide-y divide-[#18181B]/12">
                        {activeEdition.categories.map((category) => (
                          <div key={category.title} className="p-5 sm:p-7">
                            <div className="mb-4 flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                              <h3 className="font-jakarta text-base font-extrabold text-[#18181B] sm:text-lg">
                                {category.title}
                              </h3>
                              {category.meta && (
                                <span className="font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#52525B]">
                                  {category.meta}
                                </span>
                              )}
                            </div>

                            <div className="space-y-3">
                              {category.entries.map((entry) => (
                                <div
                                  key={`${category.title}-${entry.name}-${entry.rank}`}
                                  className="flex items-start gap-3.5 rounded-xl border border-[#18181B]/10 bg-[#FAF8F3]/75 p-4"
                                >
                                  <RankBadge
                                    rank={entry.rank}
                                    medal={entry.medal}
                                  />
                                  <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                      <h4 className="font-jakarta text-sm font-extrabold text-[#18181B] sm:text-base">
                                        {entry.name}
                                      </h4>
                                      {entry.tag && (
                                        <span className="rounded-md bg-[#D1FAE5] px-2 py-0.5 font-monoLabel text-[9px] font-bold uppercase tracking-wider text-[#18181B]">
                                          {entry.tag}
                                        </span>
                                      )}
                                    </div>
                                    {entry.work && (
                                      <p className="mt-0.5 font-jakarta text-xs font-bold text-[#18181B]/85 sm:text-sm">
                                        {entry.work}
                                      </p>
                                    )}
                                    {entry.note && (
                                      <p className="mt-1.5 font-jakarta text-xs leading-relaxed text-[#52525B]">
                                        {entry.note}
                                      </p>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Remaining / Full Winner Rows */}
                    {remainingEntries.length > 0 && (
                      <div className="divide-y divide-[#18181B]/10">
                        {podiumEntries.length === 3 && (
                          <div className="bg-white px-5 py-3 sm:px-7">
                            <p className="font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#52525B]">
                              MORE HONOURED WINNERS &amp; FINALISTS
                            </p>
                          </div>
                        )}
                        {remainingEntries.map((entry, idx) => (
                          <div
                            key={`${activeEdition.id}-${entry.name}-${idx}`}
                            className="flex items-start justify-between gap-3 px-4 py-3.5 sm:items-center sm:px-7 sm:py-4"
                          >
                            <div className="flex min-w-0 items-start gap-3 sm:items-center">
                              <RankBadge
                                rank={entry.rank}
                                medal={entry.medal}
                              />
                              <div className="min-w-0">
                                <p className="font-jakarta text-sm font-extrabold text-[#18181B] sm:text-base">
                                  {entry.name}
                                </p>
                                {entry.work && (
                                  <p className="mt-0.5 font-jakarta text-xs font-medium text-[#52525B] sm:text-sm">
                                    {entry.work}
                                  </p>
                                )}
                              </div>
                            </div>

                            <div className="flex shrink-0 items-center gap-2">
                              {entry.tag && (
                                <span className="hidden rounded-lg border border-[#18181B]/12 bg-[#FAF8F3] px-2.5 py-1 font-monoLabel text-[10px] font-bold uppercase tracking-wider text-[#52525B] sm:inline-block">
                                  {entry.tag}
                                </span>
                              )}
                              {entry.score && (
                                <span className="rounded-lg bg-[#D1FAE5] px-2.5 py-1 font-monoLabel text-[11px] font-bold text-[#18181B]">
                                  {entry.score}
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Bottom Prev / Next Edition Book-Flip Navigation Bar */}
                    <div className="flex items-center justify-between gap-3 border-t border-[#18181B]/12 bg-[#FAF8F3] px-4 py-4 sm:px-7">
                      <button
                        type="button"
                        onClick={handlePrev}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#18181B]/20 bg-white px-3.5 py-2.5 font-monoLabel text-[11px] font-bold uppercase tracking-wider text-[#18181B] transition-all hover:border-[#18181B] hover:bg-[#F5C531]"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>PREV EVENT</span>
                      </button>

                      <span className="font-monoLabel text-[11px] font-bold uppercase tracking-wider text-[#52525B]">
                        {activeEdition.num} / 0{WINNER_EDITIONS.length}
                      </span>

                      <button
                        type="button"
                        onClick={handleNext}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#18181B] bg-[#18181B] px-3.5 py-2.5 font-monoLabel text-[11px] font-bold uppercase tracking-wider text-white transition-all hover:border-[#3B82F6] hover:bg-[#3B82F6]"
                      >
                        <span>NEXT EVENT</span>
                        <ChevronRight
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 5. SIMPLE CLOSING CTA */}
        <section className="border-t border-[#18181B] bg-[#18181B] py-12">
          <div className="mx-auto max-w-xl px-4 sm:px-6">
            <div className="rounded-2xl border border-[#18181B] bg-[#FAF8F3] p-6 text-center shadow-[0_18px_40px_rgba(0,0,0,0.3)] sm:p-8">
              <div className="mb-2 flex justify-center">
                <WashiSticker tone="yellow">
                  YOUR NAME COULD BE NEXT
                </WashiSticker>
              </div>
              <h2 className="mt-1 font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl">
                Ready to Share Your Words?
              </h2>
              <p className="mx-auto mt-2 mb-6 max-w-md font-jakarta text-xs leading-relaxed text-[#52525B] sm:text-sm">
                Enter our ongoing free poetry challenge or explore our flagship
                literary awards.
              </p>
              <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href="/contests"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#18181B] bg-[#18181B] px-6 py-3.5 font-monoLabel text-xs font-bold uppercase tracking-wider text-white transition-all hover:border-[#3B82F6] hover:bg-[#3B82F6] sm:w-auto"
                >
                  <Trophy
                    className="h-4 w-4 text-[#F5C531]"
                    aria-hidden="true"
                  />
                  <span>EXPLORE CONTESTS</span>
                  <MoveRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/awards"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#18181B]/25 bg-[#D1FAE5] px-6 py-3.5 font-monoLabel text-xs font-bold uppercase tracking-wider text-[#18181B] transition-all hover:border-[#18181B] hover:bg-[#F5C531] sm:w-auto"
                >
                  <Award className="h-4 w-4" aria-hidden="true" />
                  <span>VIEW AWARDS</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
