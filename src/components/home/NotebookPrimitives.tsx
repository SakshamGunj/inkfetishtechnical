import React from 'react';

interface SelectionBoxProps {
  children: React.ReactNode;
  className?: string;
  tag?: string;
}

export function SelectionBox({ children, className = '', tag }: SelectionBoxProps) {
  return (
    <div
      className={`relative inline-block border-[1.5px] border-[#3B82F6] ${className}`}
    >
      {/* Corner selection handles */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-1.5 -left-1.5 h-2.5 w-2.5 border-[1.5px] border-[#3B82F6] bg-white"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-1.5 -right-1.5 h-2.5 w-2.5 border-[1.5px] border-[#3B82F6] bg-white"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-2.5 w-2.5 border-[1.5px] border-[#3B82F6] bg-white"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-2.5 w-2.5 border-[1.5px] border-[#3B82F6] bg-white"
      />
      {tag && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-5 left-0 bg-[#3B82F6] px-1.5 py-0.5 font-monoLabel text-[9px] font-bold uppercase tracking-wider text-white"
        >
          {tag}
        </span>
      )}
      {children}
    </div>
  );
}

type WashiTone = 'mint' | 'yellow' | 'gold' | 'blue' | 'pink' | 'cream';

const WASHI_TONES: Record<WashiTone, string> = {
  mint: 'bg-[#B7F0CC] text-[#18181B]',
  yellow: 'bg-[#FEF08A] text-[#18181B]',
  gold: 'bg-[#F5C531] text-[#18181B]',
  blue: 'bg-[#DBEAFE] text-[#18181B]',
  pink: 'bg-[#FCE7F3] text-[#18181B]',
  cream: 'bg-[#F3ECE0] text-[#18181B]',
};

interface WashiStickerProps {
  children: React.ReactNode;
  tone?: WashiTone;
  className?: string;
}

export function WashiSticker({
  children,
  tone = 'mint',
  className = '',
}: WashiStickerProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 border border-[#18181B]/10 px-2.5 py-1 font-monoLabel text-[10px] font-bold uppercase tracking-wider shadow-[0_3px_10px_rgba(24,24,27,0.08)] ${WASHI_TONES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

type TapeTone = 'blue' | 'yellow' | 'mint' | 'pink' | 'neutral';

const TAPE_TONES: Record<TapeTone, string> = {
  blue: 'bg-[#DBEAFE]/90',
  yellow: 'bg-[#FEF08A]/90',
  mint: 'bg-[#D1FAE5]/90',
  pink: 'bg-[#FCE7F3]/90',
  neutral: 'bg-[#E7E5E4]/85',
};

interface TapedPolaroidProps {
  src: string;
  alt: string;
  caption?: string;
  tapeColor?: TapeTone;
  rotateClass?: string;
  aspectClass?: string;
  className?: string;
  priority?: boolean;
}

export function TapedPolaroid({
  src,
  alt,
  caption,
  tapeColor = 'blue',
  rotateClass = '',
  aspectClass = 'aspect-[4/3]',
  className = '',
  priority = false,
}: TapedPolaroidProps) {
  return (
    <figure
      className={`polaroid-frame relative p-2.5 pb-4 motion-safe:hover:rotate-0 motion-safe:hover:-translate-y-1 ${rotateClass} ${className}`}
    >
      {/* Diagonal translucent washi tape */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-2.5 left-1/2 z-10 h-5 w-16 -translate-x-1/2 -rotate-2 border border-[#18181B]/10 shadow-xs ${TAPE_TONES[tapeColor]}`}
      />
      <div className={`w-full overflow-hidden bg-[#F3ECE0] ${aspectClass}`}>
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover"
          {...(priority
            ? { fetchPriority: 'high' as const }
            : { loading: 'lazy' as const })}
        />
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-center font-script text-lg leading-tight text-[#52525B]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export function SmileySeal({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 88 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`h-16 w-16 sm:h-20 sm:w-20 motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:rotate-12 ${className}`}
    >
      <circle
        cx="44"
        cy="44"
        r="39"
        fill="#F5C531"
        stroke="#18181B"
        strokeWidth="2.5"
      />
      <path
        d="M23 23C27 17 34 14 41 14"
        stroke="#FEF08A"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <ellipse cx="32" cy="36" rx="3.2" ry="5.5" fill="#18181B" />
      <ellipse cx="56" cy="36" rx="3.2" ry="5.5" fill="#18181B" />
      <path
        d="M26 50C31 62 57 62 62 50"
        stroke="#18181B"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M23 48L28 51M65 48L60 51"
        stroke="#18181B"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
