'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  readGlobalSummitDraftReg,
  readGlobalSummitSubmission,
  readRememberedGlobalSummitOrderIds,
  saveGlobalSummitDraftReg,
  verifyGlobalSummitPaymentStatus,
} from '@/lib/globalSummitVerifyClient';

/* ──────────────────────────────────────────────────────────────────────────
   Data — Global Literature Summit Awards 2026
   ────────────────────────────────────────────────────────────────────────── */

const PAST_WRITER_IMAGES = [
  'https://res.cloudinary.com/dde8ekuuu/image/upload/f_auto,q_auto:eco,w_360,c_limit/v1796074779/kjz1kupw8bcguf8zyljh_fsybmu.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/f_auto,q_auto:eco,w_360,c_limit/v1796074776/h5tem2olvtadqsg879rn_abrooc.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/f_auto,q_auto:eco,w_360,c_limit/v1796074756/cfp0qmflwa2tyyohgn7k_qexays.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/f_auto,q_auto:eco,w_360,c_limit/v1775897713/WhatsApp_Image_2026-04-01_at_1.54.07_PM_1_-compressed_slt2mj.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/f_auto,q_auto:eco,w_360,c_limit/v1775897715/WhatsApp_Image_2026-04-01_at_1.54.07_PM_3_-compressed_moo9ra.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/f_auto,q_auto:eco,w_360,c_limit/v1775897712/WhatsApp_Image_2026-04-01_at_1.54.06_PM_2_-compressed_l5bsna.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/f_auto,q_auto:eco,w_360,c_limit/v1775897599/WhatsApp_Image_2026-04-09_at_2.53.04_PM-compressed_wsnhmu.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/f_auto,q_auto:eco,w_360,c_limit/v1775897597/WhatsApp_Image_2026-04-04_at_12.20.06_PM_1_-compressed_lrqjv2.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/f_auto,q_auto:eco,w_360,c_limit/v1775897600/WhatsApp_Image_2026-04-09_at_2.59.25_PM-compressed_in2led.webp',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/f_auto,q_auto:eco,w_360,c_limit/v1796074776/fsuoadfm7ilholq1wnfi_yzexyh.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/f_auto,q_auto:eco,w_360,c_limit/v1796074762/cwphxbiwsmqxqw0c2ych_j9sxef.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/f_auto,q_auto:eco,w_360,c_limit/v1797514296/unzrovqnxgh0s9s3magw_f2jam5.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/f_auto,q_auto:eco,w_360,c_limit/v1797514296/hg7lihvshudp8ra7duph_hrlebt.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/f_auto,q_auto:eco,w_360,c_limit/v1797514295/fjqppl3stqdvd1w3fbir_akra9j.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/f_auto,q_auto:eco,w_360,c_limit/v1797514295/javhfdflhpv1rhuwjcjm_wxkjv9.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/f_auto,q_auto:eco,w_360,c_limit/v1797514294/iswa7zikud3f2tbnupf8_bwipa1.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/f_auto,q_auto:eco,w_360,c_limit/v1797514294/uaci8uxup8eoiol56waw_qb9fl9.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/f_auto,q_auto:eco,w_360,c_limit/v1797514301/zajjnqv7xje0xc2fqzhr_ktnavx.jpg',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/f_auto,q_auto:eco,w_360,c_limit/v1797514296/wvvujv6emugmyjrulnfe_aydtcs.jpg',
];

const PAST_GALLERY_COLLAGES = [
  'https://res.cloudinary.com/dde8ekuuu/image/upload/f_auto,q_auto,w_1200/v1793560521/Screenshot_2026-11-02_at_12.41.34_AM_a2hm5g.png',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/f_auto,q_auto,w_1200/v1793560519/Screenshot_2026-11-02_at_12.37.24_AM_y0u0av.png',
  'https://res.cloudinary.com/dde8ekuuu/image/upload/f_auto,q_auto,w_1200/v1793560517/Screenshot_2026-11-02_at_12.41.23_AM_g8yees.png',
];

interface CrestPillar {
  id: string;
  labelTop: string;
  labelBottom: string;
  inverted?: boolean;
  image: string;
  imageAlt: string;
  subtitle: string;
  summary: string;
  highlight: string;
}

const CREST_PILLARS: CrestPillar[] = [
  {
    id: 'poetry-quotes',
    labelTop: 'poetry, quotes',
    labelBottom: '& shayari',
    inverted: false,
    image: '/images/gls/art-laureate.webp',
    imageAlt: 'Classical vaulted library gallery in warm sepia light',
    subtitle: 'Category I · Poetry, Quotes & Shayari',
    summary:
      'Honouring lyrical verse, free verse, sonnets, ghazals, heartfelt shayari, and resonant literary quotes that distill human emotion into unforgettable lines.',
    highlight: 'Up to 3 poems, shayari or 5 quotes · Global Anthology & Laureate Statuette',
  },
  {
    id: 'short-story-micro-letters',
    labelTop: 'short story',
    labelBottom: 'micro fiction & letters',
    inverted: true,
    image: '/images/gls/art-muse.webp',
    imageAlt: 'Classical Renaissance oil portrait of a literary muse',
    subtitle: 'Category II · Short Story, Micro Fiction & Letters',
    summary:
      'For intimate epistolary letters, razor-sharp micro fiction, and evocative short stories that build entire worlds within a handful of pages.',
    highlight: 'Micro Fiction · Epistolary Letters · Short Stories (up to 3,500 words)',
  },
  {
    id: 'novels-manuscripts',
    labelTop: 'novels &',
    labelBottom: 'novellas',
    inverted: false,
    image: '/images/gls/art-symposium.webp',
    imageAlt: 'Classical literary symposium of scholars in a sunlit courtyard',
    subtitle: 'Category III · Novels & Long-Form Manuscripts',
    summary:
      'Celebrating published books, novellas, and complete or excerpted novel manuscripts that showcase commanding storytelling, architecture, and voice.',
    highlight: 'Published Books & Manuscripts · Solo Feature & Press Dossier',
  },
];

interface AwardCategory {
  roman: string;
  title: string;
  subtitle: string;
  description: string;
  wordLimit: string;
}

const AWARD_CATEGORIES: AwardCategory[] = [
  {
    roman: 'I',
    title: 'Sovereign Voice in Poetry',
    subtitle: 'Lyric · Narrative · Free Verse',
    description:
      'For poems that carry cadence, emotional architecture, and enduring imagery — whether classic sonnet or contemporary verse.',
    wordLimit: 'Up to 3 poems (max 120 lines total)',
  },
  {
    roman: 'II',
    title: 'Masterwork in Short Fiction',
    subtitle: 'Literary · Speculative · Flash',
    description:
      'For stories that build entire worlds in a handful of pages, anchored by unforgettable voice and quiet human truth.',
    wordLimit: '800 – 3,500 words',
  },
  {
    roman: 'III',
    title: 'Literary Essay & Criticism',
    subtitle: 'Memoir · Cultural · Philosophical',
    description:
      'For luminous non-fiction, personal essays, and critical prose that illuminate art, memory, and the modern condition.',
    wordLimit: '1,000 – 3,000 words',
  },
  {
    roman: 'IV',
    title: 'Emerging Global Debut',
    subtitle: 'Unpublished & First-Book Voices',
    description:
      'Reserved exclusively for writers stepping onto the international stage for the first time with unmistakable promise.',
    wordLimit: 'Poetry or Prose · Up to 2,000 words',
  },
  {
    roman: 'V',
    title: 'Verse in World Translation',
    subtitle: 'Cross-Border & Regional Tongues',
    description:
      'Celebrating literary bridges — original works in regional or world languages presented alongside faithful English translation.',
    wordLimit: 'Original + English translation',
  },
  {
    roman: 'VI',
    title: 'People’s Salon Choice',
    subtitle: 'Reader-Crowned Distinction',
    description:
      'Selected from the official Summit Shortlist by our global readership of over 200,000 literary patrons and subscribers.',
    wordLimit: 'Automatic eligibility for shortlisted works',
  },
];

interface AgeGroup {
  roman: string;
  range: string;
  title: string;
  salon: string;
  description: string;
}

const AGE_GROUPS: AgeGroup[] = [
  {
    roman: 'I',
    range: '15 – 35 Years',
    title: 'Gen-Z Age Group',
    salon: '15 – 35 Years',
    description:
      'For young poets, students, and Gen-Z storytellers bringing bold contemporary cadence, raw emotion, and fresh literary imagination to the page.',
  },
  {
    roman: 'II',
    range: '35 – 75 Years',
    title: 'Senior Age Group',
    salon: '35 – 75 Years',
    description:
      'For seasoned writers, working authors, and lifelong pens crafting layered narratives, lived wisdom, classical depth, and enduring literary legacy.',
  },
];

interface SummitBenefit {
  numeral: string;
  side: 'left' | 'right';
  badge: string;
  title: string;
  subtitle: string;
  detail: string;
  highlightText: string;
}

const SUMMIT_BENEFITS: SummitBenefit[] = [
  {
    numeral: '01',
    side: 'left',
    badge: '₹20,000 Each',
    title: '₹2,00,000 Cash Prize',
    subtitle: 'Direct Digital Transfer',
    detail: 'Credited directly to the digital accounts of all Top 10 winners.',
    highlightText: 'Top 10 Winners · Direct Payout',
  },
  {
    numeral: '02',
    side: 'left',
    badge: 'Free Courier',
    title: 'Grand Memento, Trophy & Medal',
    subtitle: 'Physical Sculpted Honours',
    detail: 'Delivered right to your doorstep by courier — absolutely free.',
    highlightText: 'Zero Shipping Cost',
  },
  {
    numeral: '03',
    side: 'left',
    badge: 'Hall of Fame',
    title: 'Global Literary Title 2026',
    subtitle: 'Media & Print Recognition',
    detail:
      'Official title & permanent Hall of Fame recognition featured in leading newspapers, magazines, and books.',
    highlightText: 'Newspapers · Magazines · Books',
  },
  {
    numeral: '04',
    side: 'right',
    badge: 'Free Delivery',
    title: 'Framed Hall of Fame Certificate',
    subtitle: 'Official Signed Keepsake',
    detail: 'Elegantly framed certificate delivered straight to your doorstep — absolutely free.',
    highlightText: 'Doorstep Delivery Included',
  },
  {
    numeral: '05',
    side: 'right',
    badge: 'Live Online',
    title: 'Exclusive Digital Podcast',
    subtitle: 'Zoom & Google Meet',
    detail:
      'A special spotlight podcast featuring the Top 10 winners, hosted live online via Zoom or Google Meet.',
    highlightText: 'Top 10 Winners Feature',
  },
];

interface ProcessStep {
  act: string;
  roman: string;
  title: string;
  tag: string;
  highlight: string;
  icon: 'pass' | 'clock' | 'bell' | 'gala' | 'dispatch';
  detail: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    act: '01',
    roman: '01',
    title: 'Register & Pay ₹599',
    tag: '2 Entries Included',
    highlight: '₹599',
    icon: 'pass',
    detail: 'Pick your category & age group — submission form opens instantly.',
  },
  {
    act: '02',
    roman: '02',
    title: 'Submit Within 10 Days',
    tag: '10-Day Window',
    highlight: '10 Days',
    icon: 'clock',
    detail: 'Send both entries comfortably within 10 days of registering.',
  },
  {
    act: '03',
    roman: '03',
    title: 'Daily Summit Updates',
    tag: 'WhatsApp & Email',
    highlight: 'Daily',
    icon: 'bell',
    detail: 'Get submission confirmation and daily updates while we review.',
  },
  {
    act: '04',
    roman: '04',
    title: 'Live Award Ceremony & Results',
    tag: 'Zoom & Google Meet',
    highlight: '15 Jan',
    icon: 'gala',
    detail: 'Results, Top 10 Winners & Exclusive Podcast hosted live online.',
  },
  {
    act: '05',
    roman: '05',
    title: 'Prize & Reward Distribution',
    tag: 'Cash & Free Courier',
    highlight: '20 Jan',
    icon: 'dispatch',
    detail: '₹20,000 digital payouts & free doorstep courier of all honours.',
  },
];

const SUMMIT_TIMELINE = [
  {
    month: 'OPEN NOW',
    day: 'LIVE',
    unit: '₹599 · 2 Entries',
    title: 'Registration Open',
    note: 'Register in 30s — submission form opens instantly after payment.',
  },
  {
    month: 'DEADLINE',
    day: '10',
    unit: 'DAYS WINDOW',
    title: 'Submission Deadline',
    note: 'Submit your 2 entries comfortably within 10 days of registering.',
  },
  {
    month: 'JANUARY',
    day: '15',
    unit: 'LIVE CEREMONY',
    title: 'Results & Award Ceremony',
    note: 'Official results & Top 10 Winners announced live on Zoom & Google Meet.',
  },
  {
    month: 'JANUARY',
    day: '20',
    unit: 'DISPATCH BEGINS',
    title: 'Prize Distribution',
    note: '₹20,000 cash payouts & free doorstep courier of trophies & certificates.',
  },
];

/* ──────────────────────────────────────────────────────────────────────────
   Responsive Ornate Octagonal Filigree Medallion (Crimson & Brushed Gold)
   ────────────────────────────────────────────────────────────────────────── */

function OrnateMedallion({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  return (
    <div className="relative flex items-center justify-center select-none w-[86px] h-[86px] sm:w-[112px] sm:h-[112px] lg:w-[126px] lg:h-[126px]">
      {/* Ornate outer baroque lace / octagonal SVG frame */}
      <svg
        viewBox="0 0 140 140"
        className="absolute inset-0 w-full h-full pointer-events-none drop-shadow-[0_6px_14px_rgba(0,0,0,0.65)]"
        aria-hidden="true"
      >
        <path
          d="M70 4 L82 14 L98 10 L104 26 L120 28 L120 44 L134 54 L126 70 L134 86 L120 96 L120 112 L104 114 L98 130 L82 126 L70 136 L58 126 L42 130 L36 114 L20 112 L20 96 L6 86 L14 70 L6 54 L20 44 L20 28 L36 26 L42 10 L58 14 Z"
          fill="#3E060C"
          stroke="#DFB56A"
          strokeWidth="1.4"
        />
        <polygon
          points="70,13 108,29 127,70 108,111 70,127 32,111 13,70 32,29"
          fill="none"
          stroke="#F4DCA4"
          strokeWidth="1.2"
          strokeDasharray="2 2"
        />
        {[
          [70, 9],
          [113, 27],
          [131, 70],
          [113, 113],
          [70, 131],
          [27, 113],
          [9, 70],
          [27, 27],
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="2.2" fill="#F4DCA4" />
        ))}
      </svg>

      {/* Clipped octagonal classical oil painting */}
      <div
        className="relative overflow-hidden border border-[#E8C47A]/80 bg-[#1B0508] w-[72%] h-[72%]"
        style={{
          clipPath:
            'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)',
        }}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover contrast-[1.06] saturate-[0.95] transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            boxShadow: 'inset 0 0 16px rgba(18, 3, 5, 0.55)',
          }}
        />
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Main Component
   ────────────────────────────────────────────────────────────────────────── */

export default function GlobalLiteratureSummitClient() {
  const router = useRouter();
  const winnersSectionRef = useRef<HTMLDivElement | null>(null);
  const [showMobileBar, setShowMobileBar] = useState(false);
  const [journeyState, setJourneyState] = useState<'NEW' | 'PAID' | 'SUBMITTED'>('NEW');
  const [activePillar, setActivePillar] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>(
    AWARD_CATEGORIES[0].title
  );
  const [selectedAgeGroup, setSelectedAgeGroup] = useState<string>(
    `${AGE_GROUPS[0].title} (${AGE_GROUPS[0].range})`
  );

  // Sync user's Summit journey state (NEW -> PAID -> SUBMITTED) from localStorage + background backend verification
  useEffect(() => {
    const syncJourneyState = async () => {
      const existingSubmission = readGlobalSummitSubmission();
      if (existingSubmission && existingSubmission.registrationId) {
        setJourneyState('SUBMITTED');
        return;
      }

      const draft = readGlobalSummitDraftReg();
      const orderIds = readRememberedGlobalSummitOrderIds();

      if (draft?.paymentStatus === 'PAID' && draft.paidOrderId) {
        setJourneyState('PAID');
      }

      if (orderIds.length > 0 || draft?.docId || draft?.registrationId) {
        const verified = await verifyGlobalSummitPaymentStatus({
          orderId: orderIds[0],
          orderIds,
          docId: draft?.docId,
          registrationId: draft?.registrationId,
          email: draft?.email,
          phone: draft?.phone,
        });

        if (verified.status === 'ALREADY_SUBMITTED') {
          setJourneyState('SUBMITTED');
        } else if (verified.paid) {
          setJourneyState('PAID');
          if (draft) {
            saveGlobalSummitDraftReg({
              ...draft,
              paymentStatus: 'PAID',
              paidOrderId: verified.orderId || draft.paidOrderId,
            });
          }
        } else if (draft?.paymentStatus === 'PAID' && verified.status && verified.status !== 'ERROR') {
          setJourneyState('NEW');
          saveGlobalSummitDraftReg({ ...draft, paymentStatus: 'PENDING' });
        }
      }
    };

    syncJourneyState();

    const handleReturn = () => {
      if (document.visibilityState === 'visible') {
        syncJourneyState();
      }
    };
    window.addEventListener('focus', handleReturn);
    document.addEventListener('visibilitychange', handleReturn);
    return () => {
      window.removeEventListener('focus', handleReturn);
      document.removeEventListener('visibilitychange', handleReturn);
    };
  }, []);

  const ctaHref =
    journeyState === 'SUBMITTED'
      ? '/global-literature-summit/thank-you'
      : '/global-literature-summit/register';

  useEffect(() => {
    const updateVisibility = () => {
      const el = winnersSectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      setShowMobileBar(rect.top <= window.innerHeight * 0.85);
    };
    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
    };
  }, []);

  const scrollToNomination = (categoryTitle?: string, ageLabel?: string) => {
    if (journeyState === 'SUBMITTED') {
      router.push('/global-literature-summit/thank-you');
      return;
    }
    if (journeyState === 'PAID') {
      router.push('/global-literature-summit/register');
      return;
    }
    const params = new URLSearchParams();
    if (categoryTitle) {
      setSelectedCategory(categoryTitle);
      params.set('category', categoryTitle);
    }
    if (ageLabel) {
      setSelectedAgeGroup(ageLabel);
      params.set('age', ageLabel);
    }
    const query = params.toString();
    router.push(
      query
        ? `/global-literature-summit/register?${query}`
        : '/global-literature-summit/register'
    );
  };

  const activePillarData = CREST_PILLARS.find((p) => p.id === activePillar);

  return (
    <div
      className="min-h-screen w-full relative overflow-x-clip md:py-6 lg:py-8 selection:bg-[#7E0C16] selection:text-[#F8E7BF]"
      style={{
        fontFamily: 'var(--font-eb-garamond), Georgia, serif',
        backgroundColor: '#070203',
        backgroundImage:
          'radial-gradient(ellipse at 82% 18%, rgba(142, 12, 24, 0.48) 0%, rgba(58, 5, 11, 0.35) 38%, rgba(7, 2, 3, 0.98) 76%), radial-gradient(ellipse at 12% 72%, rgba(112, 9, 19, 0.34) 0%, transparent 55%)',
      }}
    >
      <style jsx global>{`
        @keyframes gls-writer-marquee-rtl {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .gls-animate-marquee-rtl {
          display: flex;
          width: max-content;
          animation: gls-writer-marquee-rtl 48s linear infinite;
          will-change: transform;
        }
        @media (hover: hover) {
          .gls-animate-marquee-rtl:hover {
            animation-play-state: paused;
          }
        }
        @keyframes gls-cta-shimmer {
          0% {
            transform: translateX(-140%) skewX(-22deg);
          }
          55%, 100% {
            transform: translateX(260%) skewX(-22deg);
          }
        }
        .gls-cta-shine {
          animation: gls-cta-shimmer 2.6s ease-in-out infinite;
          will-change: transform;
        }
      `}</style>

      {/* Subtle crimson sunburst radial rays on outer desktop margins */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-[0.18] hidden md:block"
        style={{
          backgroundImage:
            'repeating-conic-gradient(from 0deg at 88% 22%, rgba(180, 18, 32, 0.28) 0deg 2deg, transparent 2deg 7deg)',
        }}
      />

      {/* ═══════════════════════════════════════════════════════════════════
          CENTERED OBSIDIAN-CRIMSON & BRUSHED GOLD FOLIO SHEET
          ═══════════════════════════════════════════════════════════════════ */}
      <main
        className="relative mx-auto w-full max-w-[780px] lg:max-w-[880px] xl:max-w-[920px] min-h-screen md:min-h-0 text-[#EFE0BE] shadow-[0_0_100px_rgba(0,0,0,0.9)] md:border border-[#C89B54]/30"
        style={{
          backgroundColor: '#110507',
        }}
      >
        {/* Subtle fine archival velvet grain overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-screen"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          }}
        />

        {/* ─────────────────────────────────────────────────────────────────
            SECTION 1: TOP CLASSICAL OIL PAINTING HERO + #110507 LOGO STAGE
            ───────────────────────────────────────────────────────────────── */}
        <header className="relative bg-[#110507]">
          {/* Classical Salon Oil Painting — uses CSS alpha mask-image so the bottom melts with ZERO seam into pure #000000 black */}
          <div className="relative w-full h-[290px] sm:h-[390px] md:h-[440px] lg:h-[480px] overflow-hidden">
            <div
              className="absolute inset-0"
              style={{
                maskImage:
                  'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 46%, rgba(0,0,0,0.68) 68%, rgba(0,0,0,0.22) 86%, rgba(0,0,0,0) 100%)',
                WebkitMaskImage:
                  'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 46%, rgba(0,0,0,0.68) 68%, rgba(0,0,0,0.22) 86%, rgba(0,0,0,0) 100%)',
              }}
            >
              <img
                src="/images/gls/hero-salon.webp"
                alt="Classical literary salon of poets and scholars gathered by candlelight"
                fetchPriority="high"
                className="w-full h-full object-cover object-center brightness-[0.78] contrast-[1.08] saturate-[0.9]"
              />
              {/* Warm crimson-noir atmospheric glaze */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-tr from-[#2A0408]/45 via-transparent to-[#540710]/30 pointer-events-none"
              />
            </div>

            {/* Top dark atmospheric vignette */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-32 pointer-events-none"
              style={{
                background:
                  'linear-gradient(to bottom, rgba(7, 2, 3, 0.88) 0%, rgba(7, 2, 3, 0.45) 55%, transparent 100%)',
              }}
            />

            {/* Top Center Sleek Unboxed Initiative Strip (matches the compact hairline trust strip below) */}
            <div className="absolute top-2.5 sm:top-3.5 inset-x-0 z-20 flex justify-center px-3">
              <div
                className="inline-flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-3.5 gap-y-1 border-b border-[#C89B54]/30 pb-2 px-3 sm:px-5 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]"
                style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
              >
                <div className="flex items-center gap-2">
                  <img
                    src="/images/inkfetish_logo.webp"
                    alt="Inkfetish Official Logo"
                    className="w-5 h-5 sm:w-7 sm:h-7 rounded-full object-cover ring-1 ring-[#E8C47A]/80 shrink-0"
                  />
                  <span className="text-[11.5px] sm:text-[12px] font-semibold tracking-[0.04em] text-[#FFF2CE]">
                    An Initiative by <span className="lowercase text-[#F5D690]">ink.fetish</span>
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className="h-3.5 sm:h-4 w-[1px] bg-[#C89B54]/45 shrink-0"
                />
                <span className="text-[11px] sm:text-[11px] font-medium text-[#E5BC6E]">
                  MSME &amp; GST Registered Company
                </span>
              </div>
            </div>
          </div>

          {/* ───────────────────────────────────────────────────────────────
              GRAND GALA TITLE LOCKUP (Pure #000000 black behind logo, fading seamlessly via alpha into Categories)
              ─────────────────────────────────────────────────────────────── */}
          <div className="relative z-10 -mt-16 sm:-mt-20 px-4 sm:px-10 lg:px-14 pb-12 sm:pb-16 text-center">
            {/* Subtle warm gold aura behind the logo on pure black */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 w-[82%] h-[190px] rounded-full opacity-25 blur-3xl"
              style={{
                background:
                  'radial-gradient(ellipse, rgba(212, 160, 72, 0.35) 0%, rgba(130, 14, 26, 0.25) 55%, transparent 78%)',
              }}
            />

            <div className="relative z-10 max-w-[760px] mx-auto flex flex-col items-center">
              <h1 className="sr-only">
                The Annual Global Literature Summit 2026 — The Grand Year-End
                Celebration of Literature
              </h1>

              {/* Official Transparent Brushed-Gold Global Literature Summit 2026 Logo */}
              <div className="w-full max-w-[420px] sm:max-w-[620px] lg:max-w-[700px]">
                <img
                  src="/images/gls/summit-logo-2026.webp"
                  alt="The Annual Global Literature Summit 2026 — The Grand Year-End Celebration of Literature"
                  fetchPriority="high"
                  className="w-full h-auto select-none drop-shadow-[0_12px_32px_rgba(0,0,0,0.8)]"
                />
              </div>

              {/* Compact Unboxed Archival Trust Ribbon (Sleek horizontal strip — zero bulky frames) */}
              <div
                className="mt-5 sm:mt-6 inline-flex flex-wrap items-center justify-center gap-x-5 sm:gap-x-7 gap-y-3 border-y border-[#C89B54]/25 py-3 px-4 sm:px-6"
                style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
              >
                {/* Item 1: Connected circular author avatars + Trusted by 4,500+ Writers */}
                <div className="flex items-center gap-2.5 text-left">
                  <div className="flex items-center -space-x-2 shrink-0">
                    <img
                      src="/images/gls/avatar-anwesha.webp"
                      alt="ink.fetish author"
                      decoding="async"
                      className="w-6 h-6 rounded-full object-cover ring-1 ring-[#E8C47A]/80"
                    />
                    <img
                      src="/images/gls/avatar-neil.webp"
                      alt="ink.fetish author"
                      decoding="async"
                      className="w-6 h-6 rounded-full object-cover ring-1 ring-[#E8C47A]/80"
                    />
                    <img
                      src="/images/gls/avatar-sharmila.webp"
                      alt="ink.fetish author"
                      decoding="async"
                      className="w-6 h-6 rounded-full object-cover ring-1 ring-[#E8C47A]/80"
                    />
                  </div>
                  <div className="leading-snug">
                    <p className="text-[13px] sm:text-[12.5px] font-semibold text-[#FFF6DF]">
                      Trusted by 4,500+ Writers
                    </p>
                    <p className="text-[12px] sm:text-[11.5px] text-[#EFE0C2]">
                      around 20+ states
                    </p>
                  </div>
                </div>

                {/* Delicate vertical gold hairline divider */}
                <span
                  aria-hidden="true"
                  className="hidden sm:block h-7 w-[1px] bg-[#C89B54]/35"
                />

                {/* Item 2: Online Mode */}
                <div className="flex items-center gap-2 text-left">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E8C47A] opacity-60" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F0CE87]" />
                  </span>
                  <div className="leading-snug">
                    <p className="text-[13px] sm:text-[12.5px] font-semibold text-[#FFF6DF]">
                      Online Mode
                    </p>
                    <p className="text-[12px] sm:text-[11.5px] text-[#EFE0C2]">
                      participate from anywhere
                    </p>
                  </div>
                </div>
              </div>

              {/* Unboxed Joining Fee & 2-Entry Line (matching the sleek archival hairline style above) */}
              <Link
                href={ctaHref}
                className="group mt-3 sm:mt-3.5 inline-flex items-center justify-center gap-2.5 sm:gap-3 border-b border-[#C89B54]/25 pb-3 px-4 sm:px-6 transition-opacity hover:opacity-95"
                style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
              >
                <span
                  className="inline-flex items-center justify-center px-2 py-0.5 rounded-full bg-[#6E0B15]/85 border border-[#E8C47A]/65 text-[12.5px] sm:text-[12px] font-bold text-[#FFE8A8] shrink-0"
                  style={{ fontFamily: 'var(--font-cinzel), serif' }}
                >
                  ₹599
                </span>
                <div className="text-left leading-snug">
                  <p className="text-[13px] sm:text-[13px] font-semibold text-[#FFF6DF]">
                    ₹599 Joining Fee · Submit 2 Entries
                  </p>
                  <p className="text-[12px] sm:text-[11.5px] text-[#EFE0C2]">
                    2 write-ups in your selected category
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="text-[#E8C47A] text-[13px] transition-transform group-hover:translate-x-0.5 shrink-0"
                >
                  →
                </span>
              </Link>

              {/* Primary Hero CTA Button (Sleek, Single-Line, Compact) */}
              <div className="mt-4 sm:mt-5 flex justify-center">
                <Link
                  href={ctaHref}
                  className="relative overflow-hidden inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-2.5 min-h-[40px] sm:min-h-[42px] rounded-[4px] bg-gradient-to-r from-[#BC8839] via-[#F2CE7C] to-[#C08C3C] text-[#140406] font-bold text-[12.5px] sm:text-[12px] uppercase tracking-[0.16em] whitespace-nowrap shadow-[0_6px_22px_rgba(242,206,124,0.3)] hover:brightness-105 active:scale-[0.98] transition-all"
                  style={{ fontFamily: 'var(--font-cinzel), serif' }}
                >
                  <span
                    aria-hidden="true"
                    className="gls-cta-shine pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/65 to-transparent"
                  />
                  <span className="relative z-10">
                    {journeyState === 'SUBMITTED'
                      ? 'View Your Submission'
                      : journeyState === 'PAID'
                      ? 'Submit Your Writing'
                      : 'Register for Summit'}
                  </span>
                  <span aria-hidden="true" className="relative z-10">→</span>
                </Link>
              </div>
            </div>
          </div>
        </header>

        {/* ─────────────────────────────────────────────────────────────────
            SECTION 1B: CONTINUOUS SLIDING WRITER PROOF REEL
            ───────────────────────────────────────────────────────────────── */}
        <section
          aria-label="Past ink.fetish Writers & Winners"
          className="relative bg-[#110507] pt-3 sm:pt-4 pb-5 sm:pb-7 overflow-hidden"
        >
          <p
            className="text-center text-[11px] sm:text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#E8C47A]/85 px-4 mb-3"
            style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
          >
            ✦ Glimpses of 4,500+ Certified Writers &amp; Winners Across India ✦
          </p>

          <div className="relative w-full overflow-hidden py-1">
            {/* Soft obsidian left/right fade edges */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-16 z-10 bg-gradient-to-r from-[#110507] to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-16 z-10 bg-gradient-to-l from-[#110507] to-transparent"
            />

            <div className="gls-animate-marquee-rtl">
              {[...PAST_WRITER_IMAGES, ...PAST_WRITER_IMAGES].map((url, idx) => (
                <div
                  key={`${url}-${idx}`}
                  className="w-32 h-44 sm:w-40 sm:h-52 mr-2 rounded-[3px] overflow-hidden border border-[#E8C47A]/35 bg-[#1B0509] shrink-0 shadow-[0_6px_18px_rgba(0,0,0,0.5)]"
                >
                  <img
                    src={url}
                    alt="ink.fetish certified writer and winner"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────────────
            SECTION 2: THREE ALTERNATING HANGING CREST MEDALLIONS
            (Exact Up / Down / Up cadence — scaled cleanly for 360px–1920px)
            ───────────────────────────────────────────────────────────────── */}
        <section
          id="honours"
          aria-labelledby="crest-pillars-heading"
          className="relative bg-[#110507] px-3 sm:px-10 lg:px-14 pt-6 sm:pt-9 lg:pt-10 pb-9 sm:pb-12"
        >
          <div className="mb-7 sm:mb-9 text-center px-2">
            <p className="text-[12px] sm:text-[11px] uppercase tracking-[0.24em] text-[#DFAF5E]">
              ✦ Open Submissions · 2026 ✦
            </p>
            <h2
              id="crest-pillars-heading"
              className="mt-1.5 text-[20px] sm:text-[26px] lg:text-[30px] leading-[1.3] py-0.5 px-1 bg-gradient-to-b from-[#FCE9B8] via-[#E1B666] to-[#B07E35] bg-clip-text text-transparent tracking-[0.04em] font-normal"
              style={{ fontFamily: 'var(--font-cinzel), serif' }}
            >
              Categories You Can Join &amp; Present Your Work
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-7 lg:gap-9 max-w-[660px] mx-auto items-center">
            {CREST_PILLARS.map((pillar) => {
              const isSelected = activePillar === pillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() =>
                    setActivePillar(isSelected ? null : pillar.id)
                  }
                  aria-expanded={isSelected}
                  className="group relative flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E3B96A] rounded-sm transition-transform duration-300 hover:-translate-y-1 cursor-pointer"
                >
                  {pillar.inverted ? (
                    /* CENTER CARD: Medallion on TOP, Velvet Crimson Plaque on BOTTOM */
                    <div className="relative flex flex-col items-center">
                      <div className="relative z-20 -mb-6 sm:-mb-9 lg:-mb-10">
                        <OrnateMedallion
                          src={pillar.image}
                          alt={pillar.imageAlt}
                        />
                      </div>
                      <div
                        className={`relative z-10 w-full max-w-[104px] sm:max-w-[144px] lg:max-w-[162px] pt-8 sm:pt-12 lg:pt-14 pb-3.5 sm:pb-5 px-1.5 sm:px-2.5 text-center border transition-all duration-300 ${
                          isSelected
                            ? 'bg-[#7A0B16] border-[#F0CE87] shadow-[0_12px_28px_rgba(122,11,22,0.55)]'
                            : 'bg-[#540810] border-[#C89B54]/70 shadow-[0_8px_22px_rgba(0,0,0,0.55)]'
                        }`}
                      >
                        <div
                          aria-hidden="true"
                          className="absolute inset-[3px] sm:inset-[4px] border border-[#F1D596]/40 pointer-events-none"
                        />
                        <span className="block text-[9.5px] sm:text-[9px] text-[#E8C47A] mb-0.5">
                          ♡
                        </span>
                        <span
                          className="block text-[13px] sm:text-[14px] lg:text-[15px] leading-[1.24] font-medium text-[#FFF6DF] tracking-[0.02em]"
                          style={{ fontFamily: 'var(--font-cormorant), serif' }}
                        >
                          {pillar.labelTop}
                          <br />
                          <em className="italic font-normal text-[#ECC67A] pr-0.5">
                            {pillar.labelBottom}
                          </em>
                        </span>
                        <span className="block text-[9.5px] sm:text-[9px] text-[#E8C47A] mt-0.5">
                          ♡
                        </span>
                      </div>
                    </div>
                  ) : (
                    /* LEFT & RIGHT CARDS: Velvet Crimson Plaque on TOP, Medallion on BOTTOM */
                    <div className="relative flex flex-col items-center">
                      <div
                        className={`relative z-10 w-full max-w-[104px] sm:max-w-[144px] lg:max-w-[162px] pt-3.5 sm:pt-5 pb-8 sm:pb-12 lg:pb-14 px-1.5 sm:px-2.5 text-center border transition-all duration-300 ${
                          isSelected
                            ? 'bg-[#7A0B16] border-[#F0CE87] shadow-[0_12px_28px_rgba(122,11,22,0.55)]'
                            : 'bg-[#540810] border-[#C89B54]/70 shadow-[0_8px_22px_rgba(0,0,0,0.55)]'
                        }`}
                      >
                        <div
                          aria-hidden="true"
                          className="absolute inset-[3px] sm:inset-[4px] border border-[#F1D596]/40 pointer-events-none"
                        />
                        <span className="block text-[9.5px] sm:text-[9px] text-[#E8C47A] mb-0.5">
                          ♡
                        </span>
                        <span
                          className="block text-[13px] sm:text-[14px] lg:text-[15px] leading-[1.24] font-medium text-[#FFF6DF] tracking-[0.02em]"
                          style={{ fontFamily: 'var(--font-cormorant), serif' }}
                        >
                          {pillar.labelTop}
                          <br />
                          <em className="italic font-normal text-[#ECC67A] pr-0.5">
                            {pillar.labelBottom}
                          </em>
                        </span>
                        <span className="block text-[9.5px] sm:text-[9px] text-[#E8C47A] mt-0.5">
                          ♡
                        </span>
                      </div>
                      <div className="relative z-20 -mt-6 sm:-mt-9 lg:-mt-10">
                        <OrnateMedallion
                          src={pillar.image}
                          alt={pillar.imageAlt}
                        />
                      </div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Subtle prompt or expanded Archival Citation Drawer */}
          <div className="mt-6 text-center px-1">
            {activePillarData ? (
              <div className="mx-auto max-w-[580px] border border-[#C89B54]/50 bg-[#1B070A]/90 p-4 sm:p-5 text-left relative shadow-[0_10px_28px_rgba(0,0,0,0.5)]">
                <div
                  aria-hidden="true"
                  className="absolute inset-[3px] border border-[#C89B54]/20 pointer-events-none"
                />
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p
                      className="text-[12.5px] uppercase tracking-[0.18em] text-[#E3B96A]"
                      style={{ fontFamily: 'var(--font-cinzel), serif' }}
                    >
                      {activePillarData.subtitle}
                    </p>
                    <p className="mt-1.5 text-[14.5px] sm:text-[15px] leading-[1.55] text-[#EFE0BE]">
                      {activePillarData.summary}
                    </p>
                    <p className="mt-2.5 text-[12px] sm:text-[12.5px] italic text-[#E3B96A] tracking-[0.04em]">
                      ✦ {activePillarData.highlight}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        scrollToNomination(
                          activePillarData.id === 'poetry-quotes'
                            ? 'Poetry, Quotes & Shayari'
                            : activePillarData.id === 'short-story-micro-letters'
                            ? 'Short Story, Micro Fiction & Letters'
                            : 'Novels & Novellas'
                        )
                      }
                      className="mt-3.5 inline-flex items-center gap-1.5 px-4 py-1.5 bg-gradient-to-r from-[#B98537] via-[#E5BE70] to-[#BD893A] text-[#140406] font-semibold text-[12px] uppercase tracking-[0.16em] border border-[#FFF2CE]/55 hover:brightness-110 transition-all cursor-pointer"
                      style={{ fontFamily: 'var(--font-cinzel), serif' }}
                    >
                      <span>Register in this Category</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActivePillar(null)}
                    className="text-xs uppercase tracking-[0.14em] text-[#C89B54] hover:text-[#FCE9B8] p-2 -mr-1 -mt-1 min-w-[36px] min-h-[36px] flex items-center justify-center"
                    aria-label="Close pillar detail"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-[13px] sm:text-[12px] italic text-[#C5A570]/85 tracking-[0.05em]">
                select a category crest above to inspect submission details
              </p>
            )}
          </div>
        </section>

        {/* Dashed Divider */}
        <div className="px-4 sm:px-8">
          <hr className="border-0 border-t border-dashed border-[#C89B54]/45" />
        </div>

        {/* Clean Section Heading: Winners & Rewards */}
        <div
          id="winners-rewards"
          ref={winnersSectionRef}
          className="pt-8 sm:pt-11 pb-1 px-4 text-center"
        >
          <p className="text-[12px] sm:text-[11px] uppercase tracking-[0.24em] text-[#DFAF5E]">
            ✦ 2026 Honours ✦
          </p>
          <h2
            className="mt-1.5 text-[24px] sm:text-[34px] lg:text-[38px] leading-[1.25] py-0.5 bg-gradient-to-b from-[#FCE9B8] via-[#E1B666] to-[#B07E35] bg-clip-text text-transparent font-normal"
            style={{ fontFamily: 'var(--font-cinzel), serif' }}
          >
            Winners &amp; Rewards
          </h2>
        </div>

        {/* ── BAROQUE SCALLOPED CARTOUCHE + CROSSED DIAGONAL GOLD RIBBONS ── */}
        <div className="relative overflow-x-clip py-6 sm:py-10 px-4 sm:px-10">
          <div className="relative mx-auto max-w-[440px] sm:max-w-[500px]">
            {/* Scalloped-Arch Baroque Velvet Crimson Cartouche with Brushed Gold Rim */}
            <div className="relative py-10 sm:py-12 px-6 sm:px-10 text-center">
              {/* Custom SVG Baroque Scalloped-Arch Frame */}
              <svg
                viewBox="0 0 400 460"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none drop-shadow-[0_18px_40px_rgba(0,0,0,0.75)]"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="cartoucheRim" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFF2C6" />
                    <stop offset="45%" stopColor="#DFB464" />
                    <stop offset="75%" stopColor="#9B6A22" />
                    <stop offset="100%" stopColor="#F5DBA0" />
                  </linearGradient>
                  <radialGradient id="cartoucheVelvet" cx="50%" cy="40%" r="70%">
                    <stop offset="0%" stopColor="#5C0A15" />
                    <stop offset="65%" stopColor="#35060C" />
                    <stop offset="100%" stopColor="#1E0408" />
                  </radialGradient>
                </defs>
                <path
                  d="M 105 46 C 145 4, 255 4, 295 46 L 330 46 C 345 46, 355 58, 355 74 L 376 92 L 376 368 L 355 386 C 355 402, 345 414, 330 414 L 295 414 C 255 456, 145 456, 105 414 L 70 414 C 55 414, 45 402, 45 386 L 24 368 L 24 92 L 45 74 C 45 58, 55 46, 70 46 Z"
                  fill="url(#cartoucheVelvet)"
                  stroke="url(#cartoucheRim)"
                  strokeWidth="5.5"
                />
                <path
                  d="M 110 56 C 148 18, 252 18, 290 56 L 323 56 C 335 56, 344 66, 344 79 L 364 96 L 364 364 L 344 381 C 344 394, 335 404, 323 404 L 290 404 C 252 442, 148 442, 110 404 L 77 404 C 65 404, 56 394, 56 381 L 36 364 L 36 96 L 56 79 C 56 66, 65 56, 77 56 Z"
                  fill="none"
                  stroke="#F0CE87"
                  strokeOpacity="0.28"
                  strokeWidth="1.2"
                />
              </svg>

              {/* TOP CONTENT INSIDE BAROQUE CARTOUCHE — GRAND ₹2,00,000 CASH POOL */}
              <div className="relative z-10 px-3 sm:px-6 pt-3">
                <p
                  className="text-[14px] sm:text-[17px] italic text-[#F0CE87] tracking-[0.04em]"
                  style={{ fontFamily: 'var(--font-cormorant), serif' }}
                >
                  ✦ Grand Cash Prize Pool ✦
                </p>

                <div className="relative mt-1 sm:mt-1.5 inline-flex items-baseline justify-center drop-shadow-[0_6px_26px_rgba(240,206,135,0.4)]">
                  <span
                    className="text-[28px] sm:text-[38px] font-normal leading-none mr-1 bg-gradient-to-b from-[#FFF7D6] via-[#E8BE6E] to-[#B07A28] bg-clip-text text-transparent"
                    style={{ fontFamily: 'var(--font-cormorant), serif' }}
                  >
                    ₹
                  </span>
                  <span
                    className="inline-block text-[44px] sm:text-[62px] lg:text-[68px] font-semibold leading-[1.08] py-1 pr-1 tracking-[-0.01em] bg-gradient-to-b from-[#FFFDF0] via-[#F2CA78] to-[#A66E1E] bg-clip-text text-transparent"
                    style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
                  >
                    2,00,000
                  </span>
                </div>

                <div className="mt-1 flex items-center justify-center gap-2 sm:gap-2.5 max-w-[290px] sm:max-w-[360px] mx-auto">
                  <span aria-hidden="true" className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#DFB56A]/65" />
                  <p
                    className="text-[10px] sm:text-[11.5px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.22em] text-[#FCE9B8] whitespace-nowrap"
                    style={{ fontFamily: 'var(--font-cinzel), serif' }}
                  >
                    In Total Digital Cash Rewards
                  </p>
                  <span aria-hidden="true" className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#DFB56A]/65" />
                </div>
              </div>

              {/* CROSSED HORIZONTAL & DIAGONAL BRUSHED-GOLD RIBBONS SLICING ACROSS THE CARTOUCHE */}
              <div className="relative my-7 sm:my-9 -mx-10 sm:-mx-20 select-none">
                <div
                  aria-hidden="true"
                  className="w-full py-1.5 bg-[#5E3E14]/55 border-y border-[#E3B96A]/35 overflow-hidden"
                >
                  <div
                    className="flex w-max animate-scroll-right whitespace-nowrap text-[11px] sm:text-[11px] tracking-[0.22em] uppercase text-[#E3B96A]/50"
                    style={{ fontFamily: 'var(--font-cinzel), serif' }}
                  >
                    <span className="pr-8">✦ ₹2,00,000 DIGITAL CASH REWARDS ↘ 10 WINNERS • ₹20,000 EACH ↘ GLOBAL LITERATURE SUMMIT 2026 ✦</span>
                    <span className="pr-8">✦ ₹2,00,000 DIGITAL CASH REWARDS ↘ 10 WINNERS • ₹20,000 EACH ↘ GLOBAL LITERATURE SUMMIT 2026 ✦</span>
                  </div>
                </div>

                <div className="relative -mt-6 sm:-mt-7 py-1.5 sm:py-2 bg-gradient-to-r from-[#A57229] via-[#F2D38D] to-[#B57F30] text-[#1C0508] font-semibold shadow-[0_8px_22px_rgba(0,0,0,0.65)] -rotate-[4deg] overflow-hidden border-y border-[#FFF3CC]/60">
                  <div
                    className="flex w-max animate-scroll-left whitespace-nowrap text-[11px] sm:text-[11px] tracking-[0.18em] uppercase"
                    style={{ fontFamily: 'var(--font-cinzel), serif' }}
                  >
                    <span className="pr-8">↘ 10 WINNERS • ₹20,000 EACH ↘ ₹2,00,000 IN TOTAL DIGITAL CASH REWARDS ↘</span>
                    <span className="pr-8">↘ 10 WINNERS • ₹20,000 EACH ↘ ₹2,00,000 IN TOTAL DIGITAL CASH REWARDS ↘</span>
                  </div>
                </div>
              </div>

              {/* BOTTOM CONTENT INSIDE BAROQUE CARTOUCHE — UNBOXED EDITORIAL PAIRING: 10 WINNERS | ₹20,000 EACH */}
              <div className="relative z-10 px-4 sm:px-6 pt-1 pb-5 sm:pb-6 flex flex-col items-center">
                <div className="flex items-center justify-center gap-3.5 sm:gap-5">
                  <div className="text-right leading-tight">
                    <span
                      className="block text-[26px] sm:text-[34px] leading-none font-semibold bg-gradient-to-b from-[#FFF6D6] via-[#E8BE6E] to-[#B8802E] bg-clip-text text-transparent"
                      style={{ fontFamily: 'var(--font-cormorant), serif' }}
                    >
                      10
                    </span>
                    <span
                      className="block text-[11.5px] sm:text-[11.5px] uppercase tracking-[0.2em] text-[#F0CE87] mt-0.5"
                      style={{ fontFamily: 'var(--font-cinzel), serif' }}
                    >
                      Winners
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className="h-9 sm:h-11 w-[1px] bg-gradient-to-b from-transparent via-[#E8C47A]/80 to-transparent"
                  />

                  <div className="text-left leading-tight">
                    <div className="inline-flex items-baseline">
                      <span
                        className="text-[16px] sm:text-[20px] text-[#E8BE6E] mr-0.5"
                        style={{ fontFamily: 'var(--font-cormorant), serif' }}
                      >
                        ₹
                      </span>
                      <span
                        className="inline-block text-[28px] sm:text-[38px] leading-[1.05] py-0.5 pr-1 font-semibold bg-gradient-to-b from-[#FFFDF0] via-[#F2CA78] to-[#B07A28] bg-clip-text text-transparent"
                        style={{ fontFamily: 'var(--font-cormorant), serif' }}
                      >
                        20,000
                      </span>
                    </div>
                    <span
                      className="block text-[11px] sm:text-[11px] uppercase tracking-[0.26em] text-[#FCE9B8] -mt-0.5"
                      style={{ fontFamily: 'var(--font-cinzel), serif' }}
                    >
                      Each · Digital Cash
                    </span>
                  </div>
                </div>

                <p className="mt-3 text-[13px] sm:text-[13px] italic text-[#DFC89F]">
                  Direct digital transfer to all 10 Grand Winners of 2026.
                </p>

                <button
                  type="button"
                  onClick={() => scrollToNomination()}
                  className="mt-3.5 inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2 min-h-[38px] sm:min-h-[40px] rounded-[3px] bg-gradient-to-r from-[#B98537] via-[#E8C272] to-[#BD893A] text-[#140406] font-bold text-[11.5px] sm:text-[11px] tracking-[0.13em] sm:tracking-[0.16em] uppercase whitespace-nowrap border border-[#FFF2CE]/60 shadow-[0_6px_18px_rgba(0,0,0,0.45)] hover:brightness-110 transition-all cursor-pointer"
                  style={{ fontFamily: 'var(--font-cinzel), serif' }}
                >
                  <span>Register for Summit</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Dashed Divider */}
        <div className="px-4 sm:px-8">
          <hr className="border-0 border-t border-dashed border-[#C89B54]/45" />
        </div>

        {/* ─────────────────────────────────────────────────────────────────
            SECTION 6: BENEFITS — THE LAUREATE TREASURY
            (Fuses Ref 2's Vertical Velvet Stripe + Baroque Oval Cameo + Editorial Column
             with Ref 1's Baroque Scalloped Cartouche + Crossed Diagonal Gold Ribbons)
            ───────────────────────────────────────────────────────────────── */}
        <section
          id="benefits"
          aria-labelledby="benefits-heading"
          className="relative overflow-x-clip py-10 sm:py-14"
        >
          {/* ── PART A: ASYMMETRIC VERTICAL STRIPE + STICKY CENTERED BAROQUE OVAL CAMEO + SCROLLING BENEFITS ── */}
          <div className="relative">
            {/* SLIM VERTICAL VELVET CRIMSON RIBBON (even slimmer on mobile so right rewards get 75% width) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 left-[7%] sm:left-[12%] w-[10%] sm:w-[13%] border-x border-[#C89B54]/25 overflow-hidden flex items-center justify-center"
              style={{
                background:
                  'linear-gradient(180deg, rgba(84, 10, 20, 0.72) 0%, rgba(110, 14, 26, 0.85) 45%, rgba(64, 7, 15, 0.78) 100%)',
              }}
            >
              <div
                className="select-none whitespace-nowrap text-[11px] sm:text-[15px] lg:text-[17px] font-semibold tracking-[0.34em] uppercase text-[#F0CE87]/[0.24] rotate-180 py-6"
                style={{
                  fontFamily: 'var(--font-cinzel), serif',
                  writingMode: 'vertical-rl',
                }}
              >
                REWARDS FOR WINNERS &nbsp;✦&nbsp; REWARDS FOR WINNERS &nbsp;✦&nbsp; REWARDS FOR WINNERS &nbsp;✦&nbsp; REWARDS FOR WINNERS
              </div>
            </div>

            <div className="relative z-10 px-2.5 sm:px-10 lg:px-14">
            <div className="grid grid-cols-12 gap-2.5 sm:gap-7 lg:gap-10 items-stretch">
              {/* LEFT COLUMN (Slim col-span-3 on mobile, col-span-4 on desktop) */}
              <div className="col-span-3 sm:col-span-4 relative flex flex-col items-center">
                {/* Sticky Circular Cameo pinned vertically in the middle while benefits scroll */}
                <div className="sticky top-[34vh] sm:top-[28vh] py-4 flex flex-col items-center w-full">
                  <div className="relative w-[84px] h-[84px] min-[390px]:w-[96px] min-[390px]:h-[96px] sm:w-[215px] sm:h-[215px] lg:w-[255px] lg:h-[255px] aspect-square flex items-center justify-center">
                  {/* Ornate Baroque Circular Gold Filigree SVG Frame */}
                  <svg
                    viewBox="0 0 240 240"
                    className="absolute inset-0 w-full h-full pointer-events-none z-20 drop-shadow-[0_10px_28px_rgba(0,0,0,0.85)]"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="baroqueGold" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FFF3C8" />
                        <stop offset="35%" stopColor="#E4B866" />
                        <stop offset="70%" stopColor="#9E6C24" />
                        <stop offset="100%" stopColor="#F4D794" />
                      </linearGradient>
                    </defs>
                    {/* Outer circular brushed-gold rim */}
                    <circle
                      cx="120"
                      cy="120"
                      r="104"
                      fill="none"
                      stroke="url(#baroqueGold)"
                      strokeWidth="7"
                    />
                    <circle
                      cx="120"
                      cy="120"
                      r="95"
                      fill="none"
                      stroke="#5A3910"
                      strokeWidth="2.5"
                    />
                    <circle
                      cx="120"
                      cy="120"
                      r="91"
                      fill="none"
                      stroke="url(#baroqueGold)"
                      strokeWidth="1.5"
                      strokeDasharray="3 3"
                    />
                    {/* Top Baroque Crest Flourish */}
                    <path
                      d="M120 4 C130 13, 142 12, 148 21 C136 22, 128 26, 120 19 C112 26, 104 22, 92 21 C98 12, 110 13, 120 4 Z"
                      fill="url(#baroqueGold)"
                    />
                    {/* Bottom Baroque Crest Flourish */}
                    <path
                      d="M120 236 C130 227, 142 228, 148 219 C136 218, 128 214, 120 221 C112 214, 104 218, 92 219 C98 228, 110 227, 120 236 Z"
                      fill="url(#baroqueGold)"
                    />
                    {/* Left & Right Baroque Scroll Flourishes */}
                    <path
                      d="M4 120 C13 110, 16 102, 21 110 C15 115, 15 125, 21 130 C16 138, 13 130, 4 120 Z"
                      fill="url(#baroqueGold)"
                    />
                    <path
                      d="M236 120 C227 110, 224 102, 219 110 C225 115, 225 125, 219 130 C224 138, 227 130, 236 120 Z"
                      fill="url(#baroqueGold)"
                    />
                  </svg>

                  {/* Perfect Circle Masked Golden Statuette & Illuminated Book */}
                  <div
                    className="relative z-10 w-[81%] h-[81%] rounded-full overflow-hidden bg-[#0A0203] shadow-[inset_0_0_24px_rgba(0,0,0,0.8)]"
                  >
                    <img
                      src="/images/gls/artifact-laurel-trophy.webp"
                      alt="Sculpted burnished-gold literary award statuette and laurel wreath atop an open illuminated book"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover scale-[1.08]"
                    />
                  </div>
                </div>
                </div>
              </div>

              {/* RIGHT EDITORIAL COLUMN (Wider col-span-9 on mobile, col-span-8 on desktop) */}
              <div className="col-span-9 sm:col-span-8 pt-1 pr-0.5 sm:pr-0">
                {/* Editorial Script/Italic Header + Tiny Crimson Pill */}
                <p className="text-[11px] sm:text-[11px] uppercase tracking-[0.22em] text-[#DFAF5E]">
                  Exhibit II · Top 10 Winners&rsquo; Rewards
                </p>
                <h2
                  id="benefits-heading"
                  className="mt-1 text-[24px] sm:text-[38px] lg:text-[44px] leading-[1.12] italic font-normal bg-gradient-to-r from-[#FFF3CC] via-[#E5BC6E] to-[#B88335] bg-clip-text text-transparent pr-2"
                  style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
                >
                  Top 10 Winners&rsquo; Rewards &amp; Prizes
                </h2>
                <div className="mt-1.5 flex items-center gap-2">
                  <span className="inline-block px-2.5 py-[2px] rounded-full bg-[#6E0B15] border border-[#DFB56A]/50 text-[10.5px] sm:text-[9.5px] tracking-[0.2em] uppercase text-[#FCE9B8]">
                    Grand Literature Summit 2026
                  </span>
                </div>

                {/* FIRST 3 REWARDS (01 – 03): High-Contrast Eye-Catching Gold-Accented Plaques */}
                <div className="mt-5 sm:mt-6 space-y-3 sm:space-y-3.5">
                  {SUMMIT_BENEFITS.slice(0, 3).map((benefit) => (
                    <article
                      key={benefit.numeral}
                      className="group relative bg-gradient-to-r from-[#24070C]/95 via-[#1A0509]/85 to-[#130407]/60 border-l-2 border-[#E8C47A] border-y border-r border-y-[#C89B54]/20 border-r-[#C89B54]/20 px-3 sm:px-4.5 py-3 sm:py-3.5 shadow-[0_6px_18px_rgba(0,0,0,0.45)] transition-all hover:border-l-[#FFF3CC] hover:from-[#2F080F]"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="inline-flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#6E0B15] border border-[#F0CE87]/70 text-[11px] sm:text-[10px] font-bold text-[#FFF4CE] shrink-0"
                          style={{ fontFamily: 'var(--font-cinzel), serif' }}
                        >
                          {benefit.numeral}
                        </span>
                        <span
                          className="text-[11px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E3B96A]"
                          style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
                        >
                          {benefit.subtitle}
                        </span>
                      </div>

                      <h3
                        className="mt-1.5 text-[19.5px] sm:text-[23px] leading-[1.18] font-bold text-[#FFF8E4]"
                        style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
                      >
                        {benefit.title}
                      </h3>

                      <p
                        className="mt-1.5 text-[13.5px] sm:text-[13.5px] leading-[1.58] text-[#F4E6CA]"
                        style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
                      >
                        {benefit.detail}
                      </p>
                    </article>
                  ))}
                </div>

                {/* SIGNATURE REF 2 ORNAMENTAL EDITORIAL BREAK (╱ • • • + Gold Bar & Dashed Rule) */}
                <div className="my-5 sm:my-7">
                  <div className="flex items-center gap-2.5">
                    <span aria-hidden="true" className="text-[#C89B54] text-[14px]">╱</span>
                    <span aria-hidden="true" className="w-[5px] h-[5px] rounded-full bg-[#E3B96A]" />
                    <span aria-hidden="true" className="w-[4px] h-[4px] rounded-full border border-[#E3B96A]" />
                    <span aria-hidden="true" className="w-[5px] h-[5px] rounded-full bg-[#E3B96A]" />
                    <span className="px-2.5 py-[2px] bg-[#6E0B15] border border-[#DFB56A]/45 text-[10.5px] sm:text-[9.5px] uppercase tracking-[0.18em] text-[#FCE9B8]">
                      Plus Exclusive Honours
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-center gap-2">
                    <span aria-hidden="true" className="w-7 sm:w-10 h-[3px] bg-[#E3B96A]" />
                    <span aria-hidden="true" className="flex-1 border-t border-dashed border-[#C89B54]/60" />
                  </div>
                </div>

                {/* NEXT 2 REWARDS (04 – 05): High-Contrast Eye-Catching Gold-Accented Plaques */}
                <div className="space-y-3 sm:space-y-3.5">
                  {SUMMIT_BENEFITS.slice(3, 5).map((benefit) => (
                    <article
                      key={benefit.numeral}
                      className="group relative bg-gradient-to-r from-[#24070C]/95 via-[#1A0509]/85 to-[#130407]/60 border-l-2 border-[#E8C47A] border-y border-r border-y-[#C89B54]/20 border-r-[#C89B54]/20 px-3 sm:px-4.5 py-3 sm:py-3.5 shadow-[0_6px_18px_rgba(0,0,0,0.45)] transition-all hover:border-l-[#FFF3CC] hover:from-[#2F080F]"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="inline-flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#6E0B15] border border-[#F0CE87]/70 text-[11px] sm:text-[10px] font-bold text-[#FFF4CE] shrink-0"
                          style={{ fontFamily: 'var(--font-cinzel), serif' }}
                        >
                          {benefit.numeral}
                        </span>
                        <span
                          className="text-[11px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E3B96A]"
                          style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
                        >
                          {benefit.subtitle}
                        </span>
                      </div>

                      <h3
                        className="mt-1.5 text-[19.5px] sm:text-[23px] leading-[1.18] font-bold text-[#FFF8E4]"
                        style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
                      >
                        {benefit.title}
                      </h3>

                      <p
                        className="mt-1.5 text-[13.5px] sm:text-[13.5px] leading-[1.58] text-[#F4E6CA]"
                        style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
                      >
                        {benefit.detail}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
            </div>
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────────────
            SIGNATURE DASHED GOLD DIVIDER (Transition into Velvet Crimson Wing)
            ───────────────────────────────────────────────────────────────── */}
        <div className="bg-[#26070D]">
          <div className="px-4 sm:px-8">
            <hr className="border-0 border-t border-dashed border-[#C89B54]/50" />
          </div>
        </div>

        {/* ═════════════════════════════════════════════════════════════════
            GALLERY WING II (VELVET CRIMSON): Editorial Spread + Portico
            ═════════════════════════════════════════════════════════════════ */}
        <div
          style={{
            backgroundColor: '#26070D',
            backgroundImage:
              'radial-gradient(ellipse at 50% 18%, rgba(128, 14, 28, 0.44) 0%, rgba(38, 7, 13, 0.96) 72%)',
          }}
        >
        {/* ─────────────────────────────────────────────────────────────────
            SECTION 3: BENEFITS & REWARDS FOR EVERY PARTICIPANT
            (Four-Quadrant Cross-Hairline Royal Decree with Central Crimson-Gold Wax Seal)
            ───────────────────────────────────────────────────────────────── */}
        <section
          aria-labelledby="editorial-manifesto-heading"
          className="relative px-4 sm:px-10 lg:px-14 pt-10 sm:pt-14 pb-6"
        >
          {/* Centered Monumental Header */}
          <div className="text-center max-w-[540px] mx-auto">
            <p
              className="text-[11.5px] sm:text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E8C47A]"
              style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
            >
              ✦ Guaranteed For Every Participant ✦
            </p>
            <h2
              id="editorial-manifesto-heading"
              className="mt-2 text-[28px] sm:text-[42px] lg:text-[48px] leading-[1.12] text-[#FFF4DC] font-normal"
              style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
            >
              Benefits &amp; Rewards for{' '}
              <span className="inline-block italic pr-1.5 bg-gradient-to-r from-[#FFF3CC] via-[#E8BE6E] to-[#B88335] bg-clip-text text-transparent">
                Every Writer
              </span>
            </h2>
            <p
              className="mt-2 text-[13px] sm:text-[14.5px] leading-[1.55] text-[#EAD8B6]"
              style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
            >
              Every registered participant receives all four official 2026
              Summit credentials — guaranteed.
            </p>
          </div>

          {/* ── FOUR-QUADRANT CROSS-HAIRLINE ROYAL DECREE (2×2 on BOTH Mobile & Desktop) ── */}
          <div className="relative mt-8 sm:mt-10 max-w-[680px] mx-auto border-y border-[#C89B54]/40">
            {/* Intersecting Center Vertical & Horizontal Gold Hairlines (┼) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-[1px] bg-gradient-to-b from-transparent via-[#E3B96A]/60 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 -translate-y-1/2 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-[#E3B96A]/60 to-transparent"
            />

            {/* Central Crimson-Gold Wax Seal with Sculpted Fountain Pen Nib Emblem at Crosshair Intersection */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-b from-[#7E0C16] to-[#4A060C] border-2 border-[#F0CE87]/90 shadow-[0_0_26px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,244,210,0.3)] ring-4 ring-[#26070D] flex items-center justify-center"
            >
              <div className="w-[82%] h-[82%] rounded-full border border-[#F5D996]/35 flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-5 h-5 sm:w-6 sm:h-6 text-[#FFE6A6] drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]"
                  aria-hidden="true"
                >
                  {/* Sculpted Writer's Fountain Pen Nib */}
                  <path
                    d="M12 2.5 L17.5 11.5 L15 18.5 H9 L6.5 11.5 L12 2.5 Z"
                    fill="currentColor"
                    fillOpacity="0.95"
                  />
                  <line x1="12" y1="3.5" x2="12" y2="11.5" stroke="#4A060C" strokeWidth="1.2" />
                  <circle cx="12" cy="12" r="1.4" fill="#4A060C" />
                  <rect x="8.5" y="19.5" width="7" height="2" rx="0.6" fill="currentColor" />
                </svg>
              </div>
            </div>

            <div className="grid grid-cols-2">
              {/* QUADRANT 01: Certificate of Merit */}
              <article className="relative z-10 px-3 sm:px-8 pt-6 sm:pt-8 pb-9 sm:pb-10 flex flex-col items-center text-center">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-[#E8C47A]/60 bg-[#3B0710]/90 flex items-center justify-center text-[#FFE5A0] shadow-[0_4px_16px_rgba(0,0,0,0.45)]">
                  {/* Laurel Ribbon Seal SVG */}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true">
                    <circle cx="12" cy="9" r="5" />
                    <path d="M9 13.5 L7.5 21 L12 18.5 L16.5 21 L15 13.5" />
                    <path d="M12 6.5 L12.7 8.2 L14.5 8.4 L13.1 9.6 L13.5 11.4 L12 10.4 L10.5 11.4 L10.9 9.6 L9.5 8.4 L11.3 8.2 Z" fill="currentColor" stroke="none" />
                  </svg>
                </div>
                <span
                  className="mt-3 text-[10.5px] sm:text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E8C47A]"
                  style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
                >
                  01 · Guaranteed
                </span>
                <h3
                  className="mt-1 text-[18.5px] sm:text-[23px] leading-[1.16] font-bold text-[#FFF8E4]"
                  style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
                >
                  Certificate of Merit
                </h3>
                <p
                  className="mt-1.5 text-[12.5px] sm:text-[13.5px] leading-[1.5] text-[#F4E6CA] max-w-[210px]"
                  style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
                >
                  For every participant.
                </p>
              </article>

              {/* QUADRANT 02: Certificate of Excellence */}
              <article className="relative z-10 px-3 sm:px-8 pt-6 sm:pt-8 pb-9 sm:pb-10 flex flex-col items-center text-center">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-[#E8C47A]/60 bg-[#3B0710]/90 flex items-center justify-center text-[#FFE5A0] shadow-[0_4px_16px_rgba(0,0,0,0.45)]">
                  {/* Framed Certificate SVG */}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true">
                    <rect x="3" y="4" width="18" height="14" rx="1.5" />
                    <path d="M7 9h10M7 12.5h6" />
                    <circle cx="16.5" cy="14" r="2.2" fill="currentColor" fillOpacity="0.25" />
                  </svg>
                </div>
                <span
                  className="mt-3 text-[10.5px] sm:text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E8C47A]"
                  style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
                >
                  02 · Guaranteed
                </span>
                <h3
                  className="mt-1 text-[18.5px] sm:text-[23px] leading-[1.16] font-bold text-[#FFF8E4]"
                  style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
                >
                  Certificate of Excellence
                </h3>
                <p
                  className="mt-1.5 text-[12.5px] sm:text-[13.5px] leading-[1.5] text-[#F4E6CA] max-w-[210px]"
                  style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
                >
                  For all participants.
                </p>
              </article>

              {/* QUADRANT 03: Global Anthology Publication */}
              <article className="relative z-10 px-3 sm:px-8 pt-9 sm:pt-10 pb-6 sm:pb-8 flex flex-col items-center text-center">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-[#E8C47A]/60 bg-[#3B0710]/90 flex items-center justify-center text-[#FFE5A0] shadow-[0_4px_16px_rgba(0,0,0,0.45)]">
                  {/* Open Anthology Book SVG */}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true">
                    <path d="M12 6.5 C9.5 4.8, 6 4.5, 3 5.5 V18.5 C6 17.5, 9.5 17.8, 12 19.5 C14.5 17.8, 18 17.5, 21 18.5 V5.5 C18 4.5, 14.5 4.8, 12 6.5 Z" />
                    <path d="M12 6.5 V19.5" />
                  </svg>
                </div>
                <span
                  className="mt-3 text-[10.5px] sm:text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E8C47A]"
                  style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
                >
                  03 · Published
                </span>
                <h3
                  className="mt-1 text-[18.5px] sm:text-[23px] leading-[1.16] font-bold text-[#FFF8E4]"
                  style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
                >
                  Global Anthology Publication
                </h3>
                <p
                  className="mt-1.5 text-[12.5px] sm:text-[13.5px] leading-[1.5] text-[#F4E6CA] max-w-[230px]"
                  style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
                >
                  Every submitted entry will be published in our Global Anthology Book.
                </p>
              </article>

              {/* QUADRANT 04: Exclusive Writer ID Card */}
              <article className="relative z-10 px-3 sm:px-8 pt-9 sm:pt-10 pb-6 sm:pb-8 flex flex-col items-center text-center">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-[#E8C47A]/60 bg-[#3B0710]/90 flex items-center justify-center text-[#FFE5A0] shadow-[0_4px_16px_rgba(0,0,0,0.45)]">
                  {/* Official Writer ID Card SVG */}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true">
                    <rect x="2.5" y="5" width="19" height="14" rx="2" />
                    <circle cx="8.5" cy="11" r="2.2" />
                    <path d="M5.5 16 C6.3 14.3, 10.7 14.3, 11.5 16" />
                    <path d="M14 10h5M14 13.5h3.5" />
                  </svg>
                </div>
                <span
                  className="mt-3 text-[10.5px] sm:text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E8C47A]"
                  style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
                >
                  04 · Global Recognition
                </span>
                <h3
                  className="mt-1 text-[18.5px] sm:text-[23px] leading-[1.16] font-bold text-[#FFF8E4]"
                  style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
                >
                  Exclusive Writer ID Card
                </h3>
                <p
                  className="mt-1.5 text-[12.5px] sm:text-[13.5px] leading-[1.5] text-[#F4E6CA] max-w-[230px]"
                  style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
                >
                  Get your own writer ID card for global recognition.
                </p>
              </article>
            </div>
          </div>

          {/* Centered Registration CTA */}
          <div className="mt-7 sm:mt-8 text-center">
            <button
              type="button"
              onClick={() => scrollToNomination()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3 min-h-[46px] bg-gradient-to-r from-[#B98537] via-[#E8C272] to-[#BD893A] text-[#140406] font-semibold text-[13px] sm:text-[12.5px] tracking-[0.18em] uppercase border border-[#FFF2CE]/60 shadow-[0_8px_24px_rgba(0,0,0,0.45)] hover:brightness-110 transition-all cursor-pointer"
              style={{ fontFamily: 'var(--font-cinzel), serif' }}
            >
              <span>Register &amp; Claim All 4 Benefits</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────────────
            SECTION 4: CLASSICAL NEOCLASSICAL TEMPLE PORTICO ANCHOR
            ───────────────────────────────────────────────────────────────── */}
        <section aria-label="Neoclassical Summit Portico" className="relative pt-2 pb-4 px-2 sm:px-8 lg:px-10">
          <div className="relative mx-auto max-w-[600px] lg:max-w-[660px]">
            <img
              src="/images/gls/temple-portico-dark.webp"
              alt="Neoclassical carved temple portico with Corinthian columns and three arches"
              loading="lazy"
              decoding="async"
              className="w-full h-auto mix-blend-lighten select-none"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-14 sm:h-16"
              style={{
                background:
                  'linear-gradient(to bottom, transparent, #26070D)',
              }}
            />
          </div>
        </section>
        </div>

        {/* Dashed Divider (Transition back into Obsidian Noir Wing III) */}
        <div className="bg-[#110507]">
          <div className="px-4 sm:px-8">
            <hr className="border-0 border-t border-dashed border-[#C89B54]/50" />
          </div>
        </div>

        {/* ═════════════════════════════════════════════════════════════════
            GALLERY WING III (OBSIDIAN NOIR): Age Groups + Benefits
            ═════════════════════════════════════════════════════════════════ */}
        <div
          style={{
            backgroundColor: '#110507',
          }}
        >
        {/* ─────────────────────────────────────────────────────────────────
            SECTION 5: AGE GROUPS — HOURGLASS BALANCE & DIAMOND DIPTYCH
            (Unboxed monumental typography + rotated crimson-gold diamond crests flanking the Hourglass & Quill)
            ───────────────────────────────────────────────────────────────── */}
        <section
          id="age-groups"
          aria-labelledby="age-groups-heading"
          className="relative px-4 sm:px-10 lg:px-14 py-10 sm:py-14"
        >
          {/* Centered Museum Header */}
          <div className="text-center max-w-[520px] mx-auto">
            <p className="text-[12px] sm:text-[11px] uppercase tracking-[0.24em] text-[#DFAF5E]">
              ✦ Exhibit I · Generations of Ink ✦
            </p>
            <h2
              id="age-groups-heading"
              className="mt-2 text-[26px] sm:text-[36px] lg:text-[42px] leading-[1.2] py-0.5 bg-gradient-to-b from-[#FCE9B8] via-[#E1B666] to-[#B07E35] bg-clip-text text-transparent font-normal"
              style={{ fontFamily: 'var(--font-cinzel), serif' }}
            >
              Two Literary Age Divisions
            </h2>
            <p className="mt-2.5 text-[13.5px] sm:text-[15.5px] italic leading-[1.55] text-[#D7C29E] max-w-[430px] mx-auto">
              Two generations. One timeless stage. Every entry is evaluated
              strictly within its own peer salon.
            </p>
          </div>

          {/* ── HOURGLASS BALANCE TABLEAU ──
              Desktop: [Gen-Z Diamond Wing] ── [Floating Hourglass & Quill] ── [Senior Diamond Wing]
              Mobile:  [Floating Hourglass & Quill] on top, branching into [Gen-Z Wing | Senior Wing] side-by-side */}
          <div className="mt-7 sm:mt-10 grid grid-cols-2 sm:grid-cols-12 gap-y-6 sm:gap-y-0 items-center max-w-[760px] mx-auto relative">
            {/* CENTER ARTIFACT: Floating Antique Quill, Books & Hourglass (top-center on mobile, middle on desktop) */}
            <div className="col-span-2 sm:col-span-4 sm:order-2 flex flex-col items-center justify-center relative">
              <div className="relative w-[190px] sm:w-full max-w-[240px]">
                <img
                  src="/images/gls/artifact-age-scale.webp"
                  alt="Ornate antique burnished-gold brass balance scale holding a golden quill and scroll on one pan and a leather-bound hardcover book on the other"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto mix-blend-lighten select-none"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-10"
                  style={{
                    background:
                      'linear-gradient(to bottom, transparent, #110507)',
                  }}
                />
              </div>

              {/* Mobile balance beam connector underneath hourglass */}
              <div
                aria-hidden="true"
                className="sm:hidden flex items-center justify-center w-[72%] mt-1"
              >
                <span className="w-[5px] h-[5px] rounded-full bg-[#E3B96A]" />
                <span className="h-[1px] bg-gradient-to-r from-[#C89B54]/70 via-[#E3B96A] to-[#C89B54]/70 flex-1" />
                <span className="px-2 text-[11.5px] text-[#E3B96A]">✦</span>
                <span className="h-[1px] bg-gradient-to-r from-[#C89B54]/70 via-[#E3B96A] to-[#C89B54]/70 flex-1" />
                <span className="w-[5px] h-[5px] rounded-full bg-[#E3B96A]" />
              </div>
            </div>

            {/* LEFT WING: DIVISION I — GEN-Z AGE GROUP */}
            {(() => {
              const group = AGE_GROUPS[0];
              const label = `${group.title} (${group.range})`;
              const isSelected = selectedAgeGroup === label;
              return (
                <button
                  type="button"
                  onClick={() => scrollToNomination(undefined, label)}
                  className="col-span-1 sm:col-span-4 sm:order-1 group relative flex flex-col items-center text-center px-2 sm:px-3 py-2 cursor-pointer focus:outline-none border-r border-[#C89B54]/25 sm:border-r-0"
                >
                  {/* Desktop horizontal gold balance arm linking to center hourglass */}
                  <div
                    aria-hidden="true"
                    className="hidden sm:flex items-center absolute top-[26px] -right-3 w-10"
                  >
                    <span className="h-[1px] bg-gradient-to-r from-[#C89B54]/70 to-[#E3B96A] flex-1" />
                    <span className="w-[5px] h-[5px] rounded-full bg-[#E3B96A] shadow-[0_0_8px_rgba(227,185,106,0.8)]" />
                  </div>

                  {/* Rotated Double-Bordered Crimson-Gold Diamond Crest */}
                  <div
                    className={`relative w-11 h-11 sm:w-12 sm:h-12 rotate-45 flex items-center justify-center border transition-all duration-300 ${
                      isSelected
                        ? 'bg-[#7A0B16] border-[#FFF2CE] shadow-[0_0_22px_rgba(227,185,106,0.4)] scale-105'
                        : 'bg-[#520810] border-[#E3B96A]/80 group-hover:bg-[#6E0B15] group-hover:scale-105'
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-[3px] border border-[#F4DCA4]/45 pointer-events-none"
                    />
                    <span
                      className="-rotate-45 text-[13px] sm:text-[14px] font-semibold text-[#FFF2CE]"
                      style={{ fontFamily: 'var(--font-cinzel), serif' }}
                    >
                      {group.roman}
                    </span>
                  </div>

                  {/* Monumental Unboxed Editorial Typography */}
                  <p className="mt-4 text-[11px] sm:text-[10px] uppercase tracking-[0.22em] text-[#DFAF5E]">
                    Division I
                  </p>
                  <h3
                    className="mt-1 text-[26px] sm:text-[34px] lg:text-[38px] leading-[1.05] italic font-normal bg-gradient-to-b from-[#FFF3CC] via-[#E5BC6E] to-[#B07E35] bg-clip-text text-transparent pr-1.5"
                    style={{ fontFamily: 'var(--font-cormorant), serif' }}
                  >
                    Gen-Z
                  </h3>
                  <p
                    className="text-[13px] sm:text-[14.5px] uppercase tracking-[0.18em] text-[#F8EBCD] mt-0.5"
                    style={{ fontFamily: 'var(--font-cinzel), serif' }}
                  >
                    Age Group
                  </p>
                  <span
                    className="mt-2.5 inline-flex items-center px-3 sm:px-3.5 py-1 rounded-full bg-[#6E0B15]/85 border border-[#F0CE87]/70 text-[13px] sm:text-[13.5px] font-bold tracking-[0.06em] text-[#FFF4CE] shadow-[0_4px_14px_rgba(0,0,0,0.45)]"
                    style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
                  >
                    {group.salon}
                  </span>
                </button>
              );
            })()}

            {/* RIGHT WING: DIVISION II — SENIOR AGE GROUP */}
            {(() => {
              const group = AGE_GROUPS[1];
              const label = `${group.title} (${group.range})`;
              const isSelected = selectedAgeGroup === label;
              return (
                <button
                  type="button"
                  onClick={() => scrollToNomination(undefined, label)}
                  className="col-span-1 sm:col-span-4 sm:order-3 group relative flex flex-col items-center text-center px-2 sm:px-3 py-2 cursor-pointer focus:outline-none"
                >
                  {/* Desktop horizontal gold balance arm linking to center hourglass */}
                  <div
                    aria-hidden="true"
                    className="hidden sm:flex items-center absolute top-[26px] -left-3 w-10"
                  >
                    <span className="w-[5px] h-[5px] rounded-full bg-[#E3B96A] shadow-[0_0_8px_rgba(227,185,106,0.8)]" />
                    <span className="h-[1px] bg-gradient-to-l from-[#C89B54]/70 to-[#E3B96A] flex-1" />
                  </div>

                  {/* Rotated Double-Bordered Crimson-Gold Diamond Crest */}
                  <div
                    className={`relative w-11 h-11 sm:w-12 sm:h-12 rotate-45 flex items-center justify-center border transition-all duration-300 ${
                      isSelected
                        ? 'bg-[#7A0B16] border-[#FFF2CE] shadow-[0_0_22px_rgba(227,185,106,0.4)] scale-105'
                        : 'bg-[#520810] border-[#E3B96A]/80 group-hover:bg-[#6E0B15] group-hover:scale-105'
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-[3px] border border-[#F4DCA4]/45 pointer-events-none"
                    />
                    <span
                      className="-rotate-45 text-[13px] sm:text-[14px] font-semibold text-[#FFF2CE]"
                      style={{ fontFamily: 'var(--font-cinzel), serif' }}
                    >
                      {group.roman}
                    </span>
                  </div>

                  {/* Monumental Unboxed Editorial Typography */}
                  <p className="mt-4 text-[11px] sm:text-[10px] uppercase tracking-[0.22em] text-[#DFAF5E]">
                    Division II
                  </p>
                  <h3
                    className="mt-1 text-[26px] sm:text-[34px] lg:text-[38px] leading-[1.05] italic font-normal bg-gradient-to-b from-[#FFF3CC] via-[#E5BC6E] to-[#B07E35] bg-clip-text text-transparent pr-1.5"
                    style={{ fontFamily: 'var(--font-cormorant), serif' }}
                  >
                    Senior
                  </h3>
                  <p
                    className="text-[13px] sm:text-[14.5px] uppercase tracking-[0.18em] text-[#F8EBCD] mt-0.5"
                    style={{ fontFamily: 'var(--font-cinzel), serif' }}
                  >
                    Age Group
                  </p>
                  <span
                    className="mt-2.5 inline-flex items-center px-3 sm:px-3.5 py-1 rounded-full bg-[#6E0B15]/85 border border-[#F0CE87]/70 text-[13px] sm:text-[13.5px] font-bold tracking-[0.06em] text-[#FFF4CE] shadow-[0_4px_14px_rgba(0,0,0,0.45)]"
                    style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
                  >
                    {group.salon}
                  </span>
                </button>
              );
            })()}
          </div>

          {/* Museum Archival Footnote Ribbon */}
          <div className="mt-8 max-w-[600px] mx-auto border-y border-[#C89B54]/25 bg-[#180609]/65 py-3 px-4 text-center">
            <p className="text-[13px] sm:text-[13.5px] italic text-[#DFC89F]">
              ✦ Peer-Tier Guarantee: Gen-Z voices and Senior authors are
              evaluated independently — each age division crowns its own
              Laureates. ✦
            </p>
          </div>
        </section>

        </div>

        {/* Dashed Divider (Transition into Velvet Crimson Wing IV) */}
        <div className="bg-[#26070D]">
          <div className="px-4 sm:px-8">
            <hr className="border-0 border-t border-dashed border-[#C89B54]/50" />
          </div>
        </div>

        {/* ═════════════════════════════════════════════════════════════════
            GALLERY WING IV (VELVET CRIMSON): Process + Laureate Categories
            ═════════════════════════════════════════════════════════════════ */}
        <div
          style={{
            backgroundColor: '#26070D',
            backgroundImage:
              'radial-gradient(ellipse at 25% 20%, rgba(128, 14, 28, 0.42) 0%, rgba(38, 7, 13, 0.96) 72%)',
          }}
        >
        {/* ─────────────────────────────────────────────────────────────────
            SECTION 7: PROCESS — GRAND CONCLAVE PLAYBILL (Sweeping Roman-Numeral Chapters)
            ───────────────────────────────────────────────────────────────── */}
        <section
          id="process"
          aria-labelledby="process-heading"
          className="relative px-4 sm:px-10 lg:px-14 py-10 sm:py-14"
        >
          {/* Centered Header + Floating Crimson Wax-Sealed Scroll & Gold Nib */}
          <div className="text-center max-w-[540px] mx-auto">
            <p
              className="text-[11.5px] sm:text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E8C47A]"
              style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
            >
              ✦ How It Works · Step-by-Step ✦
            </p>
            <h2
              id="process-heading"
              className="mt-2 text-[28px] sm:text-[38px] lg:text-[44px] leading-[1.16] py-0.5 bg-gradient-to-b from-[#FFF4CE] via-[#E8BE6E] to-[#B07E35] bg-clip-text text-transparent font-normal"
              style={{ fontFamily: 'var(--font-cinzel), serif' }}
            >
              What Happens After You Join
            </h2>
            <p
              className="mt-2 text-[13px] sm:text-[14.5px] leading-[1.55] text-[#EAD8B6]"
              style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
            >
              From ₹599 registration (2 entries) to daily updates, the 15th
              January live ceremony, and prize dispatch from 20th January.
            </p>
          </div>

          {/* Floating Crimson Wax-Sealed Scroll & Gold Nib Centerpiece */}
          <div className="mt-5 sm:mt-6 flex justify-center">
            <div className="relative w-[200px] sm:w-[250px] lg:w-[280px]">
              <img
                src="/images/gls/artifact-wax-scroll.webp"
                alt="Unfurled antique parchment scroll sealed with a crimson laurel wax seal beside a golden fountain nib"
                loading="lazy"
                decoding="async"
                className="w-full h-auto mix-blend-lighten select-none"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-10"
                style={{
                  background:
                    'linear-gradient(to bottom, transparent, #26070D)',
                }}
              />
            </div>
          </div>

          {/* ── VERTICAL GOLD TIMELINE (Crisp & Scannable on Both Mobile & Desktop) ── */}
          <div className="mt-7 sm:mt-9 max-w-[620px] mx-auto">
            <ol className="relative space-y-3.5 sm:space-y-4">
              {/* Continuous Vertical Brushed-Gold Timeline Spine */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[18px] sm:left-[22px] -translate-x-1/2 top-5 bottom-5 w-[1.5px] bg-gradient-to-b from-[#E8C47A]/80 via-[#C89B54]/60 to-[#E8C47A]/80"
              />

              {PROCESS_STEPS.map((step, idx) => {
                const isCeremony = step.icon === 'gala';
                return (
                  <li
                    key={step.act}
                    className="relative flex items-center gap-3 sm:gap-4"
                  >
                    {/* Left Timeline Node (Circular Crimson-Gold Medallion) */}
                    <span
                      className={`relative z-10 shrink-0 w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center ring-4 ring-[#26070D] shadow-[0_4px_14px_rgba(0,0,0,0.65)] ${
                        isCeremony
                          ? 'bg-gradient-to-b from-[#92101D] to-[#5B0811] border-2 border-[#FFF2CE] text-[#FFF4CE]'
                          : 'bg-[#540810] border border-[#E8C47A]/75 text-[#FFE5A0]'
                      }`}
                    >
                      {step.icon === 'pass' && (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-4 h-4 sm:w-4.5 sm:h-4.5" aria-hidden="true">
                          <rect x="3" y="6" width="18" height="12" rx="2" />
                          <path d="M3 10h18M8 14h4" />
                        </svg>
                      )}
                      {step.icon === 'clock' && (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-4 h-4 sm:w-4.5 sm:h-4.5" aria-hidden="true">
                          <circle cx="12" cy="12" r="9" />
                          <path d="M12 7v5l3 2" />
                        </svg>
                      )}
                      {step.icon === 'bell' && (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-4 h-4 sm:w-4.5 sm:h-4.5" aria-hidden="true">
                          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                          <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
                        </svg>
                      )}
                      {step.icon === 'gala' && (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-4 h-4 sm:w-4.5 sm:h-4.5" aria-hidden="true">
                          <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z" />
                          <path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3" />
                        </svg>
                      )}
                      {step.icon === 'dispatch' && (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-4 h-4 sm:w-4.5 sm:h-4.5" aria-hidden="true">
                          <path d="M21 8l-9-5-9 5v8l9 5 9-5V8Z" />
                          <path d="M3.3 7.2L12 12l8.7-4.8M12 22V12" />
                        </svg>
                      )}
                    </span>

                    {/* Right Timeline Card */}
                    <div
                      className={`min-w-0 flex-1 rounded-[4px] border px-3.5 sm:px-5 py-3 sm:py-3.5 shadow-[0_6px_20px_rgba(0,0,0,0.45)] transition-colors ${
                        isCeremony
                          ? 'border-[#F0CE87]/65 bg-gradient-to-r from-[#4E0710]/90 via-[#2E060C]/90 to-[#1B0509]/85'
                          : 'border-[#E8C47A]/24 bg-[#190509]/78 hover:border-[#E8C47A]/45'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="text-[11px] sm:text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#E8C47A]"
                          style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
                        >
                          Step 0{idx + 1}
                        </span>
                        <span
                          className={`shrink-0 px-2.5 py-[2px] rounded-[3px] text-[11px] sm:text-[10.5px] font-bold uppercase tracking-[0.08em] whitespace-nowrap ${
                            isCeremony
                              ? 'bg-gradient-to-r from-[#C6903E] via-[#F0CA78] to-[#C6903E] text-[#140406]'
                              : 'bg-[#E8C47A]/14 border border-[#F0CE87]/45 text-[#FFE8A8]'
                          }`}
                          style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
                        >
                          {step.highlight}
                        </span>
                      </div>

                      <h3
                        className="mt-1 text-[19px] sm:text-[21px] leading-[1.2] font-bold text-[#FFF8E4]"
                        style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
                      >
                        {step.title}
                      </h3>
                      <p
                        className="mt-1 text-[13.5px] sm:text-[13.5px] leading-[1.55] text-[#F4E6CA]"
                        style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
                      >
                        {step.detail}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>

            {/* Direct Action Button */}
            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => scrollToNomination()}
                className="w-full sm:w-auto rounded-[4px] inline-flex items-center justify-center gap-2.5 px-8 py-3 min-h-[46px] bg-gradient-to-r from-[#B88334] via-[#F2CE7C] to-[#BC8738] text-[#140406] font-bold text-[13px] sm:text-[12.5px] uppercase tracking-[0.18em] shadow-[inset_0_1px_0_rgba(255,252,240,0.65),0_10px_28px_rgba(212,162,76,0.3)] hover:brightness-105 transition-all cursor-pointer"
                style={{ fontFamily: 'var(--font-cinzel), serif' }}
              >
                <span>Pay ₹599 &amp; Join Summit (2 Entries)</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </section>
        </div>

        {/* Dashed Divider (Transition into Final Obsidian Noir Wing V) */}
        <div className="bg-[#110507]">
          <div className="px-4 sm:px-8">
            <hr className="border-0 border-t border-dashed border-[#C89B54]/50" />
          </div>
        </div>

        {/* ═════════════════════════════════════════════════════════════════
            GALLERY WING V (OBSIDIAN NOIR): Past Winners Gallery + Summit Calendar + Nomination Folio
            ═════════════════════════════════════════════════════════════════ */}
        <div
          style={{
            backgroundColor: '#110507',
          }}
        >
        {/* ─────────────────────────────────────────────────────────────────
            SECTION 8: OUR PREVIOUS WRITERS & WINNERS (3-ROW LARGE GALLERY)
            ───────────────────────────────────────────────────────────────── */}
        <section
          aria-labelledby="past-winners-gallery-heading"
          className="relative px-4 sm:px-10 lg:px-14 py-10 sm:py-14"
        >
          <div className="text-center max-w-[540px] mx-auto mb-7 sm:mb-9">
            <p
              className="text-[11.5px] sm:text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E8C47A]"
              style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
            >
              ✦ Glimpses From Past Editions ✦
            </p>
            <h2
              id="past-winners-gallery-heading"
              className="mt-2 text-[26px] sm:text-[36px] lg:text-[42px] leading-[1.18] py-0.5 bg-gradient-to-b from-[#FFF4CE] via-[#E8BE6E] to-[#B07E35] bg-clip-text text-transparent font-normal"
              style={{ fontFamily: 'var(--font-cinzel), serif' }}
            >
              Our Previous Writers &amp; Winners
            </h2>
            <p
              className="mt-2 text-[13px] sm:text-[14px] leading-[1.55] text-[#DFC89F]"
              style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
            >
              Celebrating poets, storytellers, and certified authors from our
              previous national writing editions across India.
            </p>
          </div>

          <div className="space-y-3.5 sm:space-y-4">
            {PAST_GALLERY_COLLAGES.map((imgUrl, idx) => (
              <div
                key={imgUrl}
                className="w-full rounded-[4px] overflow-hidden border border-[#E8C47A]/35 bg-[#190509] shadow-[0_14px_34px_rgba(0,0,0,0.65)]"
              >
                <img
                  src={imgUrl}
                  alt={`ink.fetish Previous Writers & Winners Gallery ${idx + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto block object-cover"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Dashed Divider */}
        <div className="px-4 sm:px-8">
          <hr className="border-0 border-t border-dashed border-[#C89B54]/45" />
        </div>

        {/* ─────────────────────────────────────────────────────────────────
            SECTION 9: SUMMIT CONCLAVE CALENDAR (Antique Tear-Off Calendar Leaves)
            ───────────────────────────────────────────────────────────────── */}
        <section className="relative px-4 sm:px-10 lg:px-14 py-10 sm:py-13">
          <div className="text-center max-w-[480px] mx-auto mb-8 sm:mb-9">
            <p
              className="text-[11.5px] sm:text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E8C47A]"
              style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
            >
              ✦ Key Dates &amp; Deadlines ✦
            </p>
            <h2
              className="mt-1.5 text-[26px] sm:text-[34px] leading-[1.24] py-0.5 bg-gradient-to-b from-[#FFF4CE] via-[#E8BE6E] to-[#B07E35] bg-clip-text text-transparent font-normal"
              style={{ fontFamily: 'var(--font-cinzel), serif' }}
            >
              Summit Calendar
            </h2>
            <p
              className="mt-1.5 text-[13px] sm:text-[14px] text-[#D7C29E]"
              style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
            >
              Mark the 10-day submission deadline, 15th January live results, and
              20th January prize dispatch.
            </p>
          </div>

          {/* 4 Antique Gold-Ringed Desk Calendar Leaves */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-2">
            {SUMMIT_TIMELINE.map((leaf, idx) => {
              const isHighlight = idx === 2; // 15th Jan Results & Ceremony
              return (
                <article
                  key={leaf.title}
                  className={`relative rounded-[4px] border overflow-visible flex flex-col text-center shadow-[0_12px_28px_rgba(0,0,0,0.55)] transition-transform duration-300 hover:-translate-y-1 ${
                    isHighlight
                      ? 'border-[#F0CE87]/75 bg-gradient-to-b from-[#2A070E] to-[#140407]'
                      : 'border-[#C89B54]/40 bg-gradient-to-b from-[#1C060A] to-[#110306]'
                  }`}
                >
                  {/* Twin Metallic Gold Calendar Binding Rings at Top */}
                  <span
                    aria-hidden="true"
                    className="absolute -top-2 left-[26%] w-2.5 h-4 rounded-full border-2 border-[#F0CE87] bg-[#110507] shadow-sm"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -top-2 right-[26%] w-2.5 h-4 rounded-full border-2 border-[#F0CE87] bg-[#110507] shadow-sm"
                  />

                  {/* Top Royal Crimson Month / Stage Header Band */}
                  <div
                    className={`pt-3.5 pb-2 px-2 border-b ${
                      isHighlight
                        ? 'bg-[#7A0B16] border-[#F0CE87]/60'
                        : 'bg-[#540810] border-[#C89B54]/35'
                    }`}
                  >
                    <p
                      className="text-[11px] sm:text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#FFF2CE]"
                      style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
                    >
                      {leaf.month}
                    </p>
                  </div>

                  {/* Calendar Page Body: Giant Sculptural Date Numeral + Tear-Off Rule + Details */}
                  <div className="px-3 sm:px-4 pt-3.5 pb-4 flex-1 flex flex-col items-center justify-between">
                    <div>
                      <p
                        className="text-[32px] sm:text-[40px] leading-none font-bold bg-gradient-to-b from-[#FFF8DC] via-[#F0CA76] to-[#B07A28] bg-clip-text text-transparent"
                        style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
                      >
                        {leaf.day}
                      </p>
                      <p
                        className="mt-1 text-[10.5px] sm:text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#E8C47A]"
                        style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
                      >
                        {leaf.unit}
                      </p>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-dashed border-[#C89B54]/35 w-full">
                      <h3
                        className="text-[16.5px] sm:text-[18px] leading-[1.22] font-bold text-[#FFF8E4]"
                        style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
                      >
                        {leaf.title}
                      </h3>
                      <p
                        className="mt-1 text-[12.5px] sm:text-[12.5px] leading-[1.5] text-[#F2E2C2]"
                        style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
                      >
                        {leaf.note}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Dashed Divider */}
        <div className="px-4 sm:px-8">
          <hr className="border-0 border-t border-dashed border-[#C89B54]/45" />
        </div>

        {/* ─────────────────────────────────────────────────────────────────
            SECTION 10: FINAL REGISTRATION INVITATION PLAQUE
            ───────────────────────────────────────────────────────────────── */}
        <section
          id="nominate"
          aria-labelledby="nomination-heading"
          className="relative px-4 sm:px-10 lg:px-14 py-10 sm:py-14"
        >
          <div className="relative border border-[#C89B54]/50 bg-[#190609]/90 p-7 sm:p-10 lg:p-12 shadow-[0_16px_42px_rgba(0,0,0,0.65)] text-center">
            <div
              aria-hidden="true"
              className="absolute inset-[5px] border border-[#C89B54]/20 pointer-events-none"
            />

            <div className="relative z-10 max-w-[500px] mx-auto">
              <span className="inline-block px-3.5 py-0.5 rounded-full bg-[#7A0B16] border border-[#E3B96A]/45 text-[#F8E7BF] text-[11.5px] tracking-[0.2em] uppercase">
                Official Entry Folio · 2026
              </span>
              <h2
                id="nomination-heading"
                className="mt-3 text-[26px] sm:text-[34px] lg:text-[38px] leading-[1.25] py-1 px-1 bg-gradient-to-b from-[#FCE9B8] via-[#E1B666] to-[#B07E35] bg-clip-text text-transparent font-normal"
                style={{ fontFamily: 'var(--font-cinzel), serif' }}
              >
                Ready to Seal Your Entry?
              </h2>
              <p className="mt-2 text-[14.5px] sm:text-[16px] italic text-[#D4BE9A] leading-[1.58]">
                Open to Gen-Z and Senior voices worldwide across Poetry, Quotes
                &amp; Shayari, Short Story / Micro Fiction &amp; Letters, and
                Novels &amp; Novellas.
              </p>

              <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  href={ctaHref}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-9 py-3.5 min-h-[48px] bg-gradient-to-r from-[#B98537] via-[#E5BE70] to-[#BD893A] text-[#140406] font-semibold text-[12.5px] uppercase tracking-[0.2em] border border-[#F5DDA4]/60 shadow-[0_8px_26px_rgba(200,150,70,0.28)] hover:brightness-110 transition-all"
                  style={{ fontFamily: 'var(--font-cinzel), serif' }}
                >
                  <span>✦</span>
                  <span>
                    {journeyState === 'SUBMITTED'
                      ? 'View Submission Receipt'
                      : journeyState === 'PAID'
                      ? 'Open Submission Portal'
                      : 'Proceed to Registration'}
                  </span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
        </div>

        {/* ─────────────────────────────────────────────────────────────────
            ROYAL SUMMIT FOOTER & WRITER SUPPORT DESK
            ───────────────────────────────────────────────────────────────── */}
        <footer
          className="relative border-t border-[#C89B54]/35 px-5 sm:px-10 lg:px-14 pt-10 pb-[calc(5.5rem+env(safe-area-inset-bottom))] sm:pb-[max(2.5rem,env(safe-area-inset-bottom))]"
          style={{
            backgroundColor: '#0A0204',
            backgroundImage:
              'radial-gradient(ellipse at 50% 0%, rgba(102, 10, 22, 0.32) 0%, rgba(10, 2, 4, 0.98) 70%)',
          }}
        >
          <div className="max-w-[660px] mx-auto flex flex-col items-center text-center">
            {/* Miniature Official Transparent Logo */}
            <div className="w-full max-w-[200px] sm:max-w-[240px]">
              <img
                src="/images/gls/summit-logo-2026.png"
                alt="The Annual Global Literature Summit 2026"
                loading="lazy"
                className="w-full h-auto select-none opacity-95"
              />
            </div>

            {/* Brand & MSME/GST Line */}
            <div
              className="mt-4 inline-flex flex-wrap items-center justify-center gap-2 text-[12.5px] sm:text-[12px] text-[#DFC89F]"
              style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
            >
              <img
                src="/images/inkfetish_logo.webp"
                alt="ink.fetish logo"
                className="w-5 h-5 rounded-full object-cover ring-1 ring-[#E8C47A]/75"
              />
              <span>
                Curated by <strong className="text-[#FFF2CE] font-semibold">ink.fetish</strong> Publication
              </span>
              <span aria-hidden="true" className="text-[#C89B54]">·</span>
              <span className="text-[#E8C47A]">MSME &amp; GST Registered Company</span>
            </div>

            {/* ── WRITER SUPPORT DESK ── */}
            <div
              className="mt-7 w-full rounded-[4px] border border-[#E8C47A]/22 bg-white/[0.035] backdrop-blur-md p-4 sm:p-5"
              style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
            >
              <p
                className="text-[11px] sm:text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[#E8C47A]"
                style={{ fontFamily: 'var(--font-cinzel), serif' }}
              >
                ✦ Writer Support Desk ✦
              </p>
              <p className="mt-1 text-[13px] sm:text-[12.5px] text-[#D7C29E]">
                Need help with registration, submissions, or awards? Reach our team directly:
              </p>

              <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                {/* WhatsApp Support */}
                <a
                  href="https://wa.me/919216681908?text=Hi%20ink.fetish%20Support%2C%20I%20have%20a%20question%20about%20Global%20Literature%20Summit%202026"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-[4px] border border-[#E8C47A]/25 bg-black/35 hover:bg-[#5E0912]/50 hover:border-[#F0CE87]/65 px-4 py-2.5 flex items-center justify-center sm:justify-start gap-3 transition-all"
                >
                  <span className="w-8 h-8 rounded-full bg-[#6E0B15]/80 border border-[#E8C47A]/50 flex items-center justify-center text-[#FFE5A0] shrink-0">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-4 h-4" aria-hidden="true">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                    </svg>
                  </span>
                  <div className="text-left leading-tight">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E8C47A]">
                      WhatsApp · Fastest
                    </span>
                    <span className="block text-[13px] font-semibold text-[#FFF4DC] group-hover:text-white">
                      +91 92166 81908
                    </span>
                  </div>
                </a>

                {/* Email Support */}
                <a
                  href="mailto:help@inkfetish.in"
                  className="group rounded-[4px] border border-[#E8C47A]/25 bg-black/35 hover:bg-[#5E0912]/50 hover:border-[#F0CE87]/65 px-4 py-2.5 flex items-center justify-center sm:justify-start gap-3 transition-all"
                >
                  <span className="w-8 h-8 rounded-full bg-[#6E0B15]/80 border border-[#E8C47A]/50 flex items-center justify-center text-[#FFE5A0] shrink-0">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-4 h-4" aria-hidden="true">
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="M4 7l8 6 8-6" />
                    </svg>
                  </span>
                  <div className="text-left leading-tight">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E8C47A]">
                      Support Email
                    </span>
                    <span className="block text-[13px] font-semibold text-[#FFF4DC] group-hover:text-white">
                      help@inkfetish.in
                    </span>
                  </div>
                </a>
              </div>

              <p className="mt-3 text-[12px] text-[#C5A570]">
                Mon – Sat · 10:00 AM – 7:00 PM IST · Typical reply within 2–4 hours
              </p>
            </div>

            {/* Bottom Legal & Navigation Links */}
            <div
              className="mt-7 pt-5 border-t border-[#C89B54]/20 w-full flex flex-col sm:flex-row items-center justify-between gap-3 text-[12.5px] text-[#CBB592]"
              style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
            >
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5">
                <Link href="/" className="hover:text-[#FFF2CE] transition-colors">
                  ink.fetish Home
                </Link>
                <span aria-hidden="true" className="text-[#C89B54]/60">·</span>
                <Link href={ctaHref} className="hover:text-[#FFF2CE] transition-colors">
                  {journeyState === 'SUBMITTED'
                    ? 'My Submission'
                    : journeyState === 'PAID'
                    ? 'Submit Entry'
                    : 'Register'}
                </Link>
                <span aria-hidden="true" className="text-[#C89B54]/60">·</span>
                <Link href="/terms-and-conditions" className="hover:text-[#FFF2CE] transition-colors">
                  Terms
                </Link>
                <span aria-hidden="true" className="text-[#C89B54]/60">·</span>
                <Link href="/privacy-policy" className="hover:text-[#FFF2CE] transition-colors">
                  Privacy
                </Link>
                <span aria-hidden="true" className="text-[#C89B54]/60">·</span>
                <Link href="/refund-policy" className="hover:text-[#FFF2CE] transition-colors">
                  Refunds
                </Link>
              </div>
              <p className="text-[12px] text-[#9E8562]">
                © 2026 ink.fetish Publication
              </p>
            </div>
          </div>
        </footer>
      </main>

      {/* ─────────────────────────────────────────────────────────────────
          MOBILE PERSISTENT BOTTOM REGISTRATION BAR (sm:hidden)
          ───────────────────────────────────────────────────────────────── */}
      <aside
        aria-label="Quick registration bar"
        aria-hidden={!showMobileBar}
        className={`sm:hidden fixed inset-x-3 bottom-[max(0.55rem,env(safe-area-inset-bottom))] z-50 transition-all duration-300 ease-out ${
          showMobileBar
            ? 'translate-y-0 opacity-100'
            : 'translate-y-[120%] opacity-0 pointer-events-none'
        }`}
      >
        <div className="relative rounded-[6px] border border-[#E8C47A]/50 bg-[#160408]/94 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.88),0_0_20px_rgba(122,11,22,0.38)] px-2.5 py-2 flex items-center justify-between gap-2">
          {/* Delicate brushed-gold top sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-5 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#FFF2CE]/80 to-transparent"
          />

          {/* Left: Compact Price & Single-Line Verified 2 Entries */}
          <div className="min-w-0 flex items-center gap-1.5">
            <span
              className="inline-block text-[18px] font-bold leading-[1.35] py-0.5 px-0.5 bg-gradient-to-b from-[#FFF7DA] via-[#F0C872] to-[#C28D3E] bg-clip-text text-transparent shrink-0"
              style={{ fontFamily: 'var(--font-cinzel), serif' }}
            >
              ₹599
            </span>
            <span
              aria-hidden="true"
              className="h-4 w-[1px] bg-[#E8C47A]/35 shrink-0"
            />
            <div className="flex items-center gap-1 min-w-0">
              {/* Verified Checkmark Seal Icon */}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-3.5 h-3.5 shrink-0 text-[#F2CE7C]"
                aria-hidden="true"
              >
                <path
                  d="M12 2.5L14.4 4.2L17.3 4.2L18.2 7L20.6 8.7L19.7 11.5L20.6 14.3L18.2 16L17.3 18.8L14.4 18.8L12 20.5L9.6 18.8L6.7 18.8L5.8 16L3.4 14.3L4.3 11.5L3.4 8.7L5.8 7L6.7 4.2L9.6 4.2L12 2.5Z"
                  fill="currentColor"
                />
                <path
                  d="M8.8 11.6L10.9 13.7L15.4 9.2"
                  stroke="#160408"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span
                className="text-[11px] font-semibold text-[#FFF2CE]/95 leading-none whitespace-nowrap"
                style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
              >
                for 2 Entries / Submissions
              </span>
            </div>
          </div>

          {/* Right: Borderless Continuously Shimmering Brushed-Gold CTA */}
          <Link
            href={ctaHref}
            className="relative overflow-hidden shrink-0 inline-flex items-center justify-center gap-1 px-3 py-2 min-h-[36px] rounded-[4px] bg-gradient-to-r from-[#BC8839] via-[#F2CE7C] to-[#C08C3C] text-[#140406] font-bold text-[10px] uppercase tracking-[0.12em] border-0 shadow-[0_0_18px_rgba(242,206,124,0.42)] active:scale-[0.97] transition-transform whitespace-nowrap"
            style={{ fontFamily: 'var(--font-cinzel), serif' }}
          >
            {/* Continuous left-to-right glossy light sweep */}
            <span
              aria-hidden="true"
              className="gls-cta-shine pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/70 to-transparent"
            />
            <span className="relative z-10">
              {journeyState === 'SUBMITTED'
                ? 'View Receipt'
                : journeyState === 'PAID'
                ? 'Submit Now'
                : 'Join Summit'}
            </span>
            <span aria-hidden="true" className="relative z-10">→</span>
          </Link>
        </div>
      </aside>
    </div>
  );
}
