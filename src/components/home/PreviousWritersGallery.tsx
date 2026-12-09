import React from 'react';
import { WashiSticker } from '@/components/home/NotebookPrimitives';

const PREVIOUS_WRITERS_COLLAGES = [
  {
    url: 'https://res.cloudinary.com/dde8ekuuu/image/upload/f_auto,q_auto,w_1200/v1793560521/Screenshot_2026-11-02_at_12.41.34_AM_a2hm5g.png',
    alt: 'Inkfetish Previous Contest Writers & Winners Gallery 1',
  },
  {
    url: 'https://res.cloudinary.com/dde8ekuuu/image/upload/f_auto,q_auto,w_1200/v1793560519/Screenshot_2026-11-02_at_12.37.24_AM_y0u0av.png',
    alt: 'Inkfetish Previous Contest Writers & Winners Gallery 2',
  },
  {
    url: 'https://res.cloudinary.com/dde8ekuuu/image/upload/f_auto,q_auto,w_1200/v1793560517/Screenshot_2026-11-02_at_12.41.23_AM_g8yees.png',
    alt: 'Inkfetish Previous Contest Writers & Winners Gallery 3',
  },
];

interface PreviousWritersGalleryProps {
  eyebrow?: string;
  scriptLine?: string;
  title?: string;
  subtitle?: string;
  bandClassName?: string;
}

export default function PreviousWritersGallery({
  eyebrow = 'GLIMPSES FROM PAST EDITIONS',
  scriptLine = 'real faces from across india',
  title = 'Our Previous Writers & Winners',
  subtitle = 'Celebrating poets, storytellers, and certified authors from our previous national writing editions across India.',
  bandClassName = 'border-y border-[#18181B]/12 bg-[#FAF8F3]/90 py-10 md:py-16',
}: PreviousWritersGalleryProps) {
  return (
    <section
      aria-label={title}
      className={bandClassName}
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-7 text-center sm:mb-9">
          <div className="mb-2.5 flex justify-center">
            <WashiSticker tone="mint">{eyebrow}</WashiSticker>
          </div>
          <p className="mb-1 font-script text-xl text-[#52525B] sm:text-2xl">
            {scriptLine}
          </p>
          <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl md:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-2 max-w-xl font-jakarta text-xs leading-relaxed text-[#52525B] sm:text-sm">
            {subtitle}
          </p>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {PREVIOUS_WRITERS_COLLAGES.map((item) => (
            <div
              key={item.url}
              className="overflow-hidden rounded-2xl border border-[#18181B]/15 bg-white p-1.5 shadow-xs sm:p-2"
            >
              <img
                src={item.url}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full rounded-xl object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
