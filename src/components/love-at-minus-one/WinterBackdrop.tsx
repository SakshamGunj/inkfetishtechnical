'use client';

import React from 'react';

interface SnowflakeSpec {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  drift: string;
  opacity: number;
  isCrystal: boolean;
}

interface StarSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: string;
  delay: string;
}

// Deterministic particle arrays prevent SSR/client hydration mismatches.
const SNOWFLAKES: SnowflakeSpec[] = Array.from({ length: 18 }, (_, idx) => {
  const seed = (idx * 41 + 17) % 100;
  const driftDirection = idx % 2 === 0 ? 1 : -1;
  return {
    id: idx,
    left: `${((idx * 5.41 + seed * 0.17) % 96 + 2).toFixed(2)}%`,
    size: 6 + (idx % 4) * 2, // 6px to 12px
    duration: `${(16 + (idx % 6) * 2.2).toFixed(1)}s`, // 16s to 27s
    delay: `-${((idx * 1.9) % 18).toFixed(1)}s`,
    drift: `${driftDirection * (12 + (idx % 5) * 5)}px`,
    opacity: Number((0.14 + (idx % 5) * 0.06).toFixed(2)), // 0.14 to 0.38
    isCrystal: idx % 4 === 0,
  };
});

const STARS: StarSpec[] = Array.from({ length: 14 }, (_, idx) => ({
  id: idx,
  left: `${((idx * 7.23 + 4) % 94 + 3).toFixed(2)}%`,
  top: `${((idx * 5.37 + 5) % 52 + 3).toFixed(2)}%`,
  size: 1.5 + (idx % 2) * 1,
  duration: `${(5.2 + (idx % 4) * 0.9).toFixed(1)}s`,
  delay: `${((idx * 0.6) % 4).toFixed(1)}s`,
}));

interface WinterBackdropProps {
  variant?: 'standard' | 'premium';
  snowPaused?: boolean;
}

export function WinterBackdrop({ variant = 'standard', snowPaused = false }: WinterBackdropProps) {
  return (
    <div
      className={`fixed inset-0 z-0 overflow-hidden pointer-events-none select-none ${
        snowPaused ? 'lamo-snow-paused' : ''
      }`}
      aria-hidden="true"
      style={{
        background:
          'radial-gradient(ellipse at 50% -10%, #630A13 0%, #2D0308 52%, #110103 100%)',
      }}
    >
      {/* Soft ambient aura */}
      <div
        className={`absolute -top-36 left-1/2 -translate-x-1/2 w-[80vw] max-w-[820px] h-[360px] rounded-full blur-[130px] ${
          variant === 'premium' ? 'bg-[#F5C97B]/12' : 'bg-[#FDE6C4]/7'
        }`}
      />
      <div className="absolute bottom-0 right-0 w-[55vw] max-w-[480px] h-[260px] rounded-full blur-[130px] bg-[#7A101A]/18" />

      {/* Subtle starlight points */}
      {STARS.map((star) => (
        <span
          key={star.id}
          className="lamo-star rounded-full bg-[#FDE6C4]"
          style={
            {
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              boxShadow: '0 0 6px rgba(253, 230, 196, 0.45)',
              '--star-duration': star.duration,
              '--star-delay': star.delay,
            } as React.CSSProperties
          }
        />
      ))}

      {/* Gentle falling snow motes */}
      {SNOWFLAKES.map((flake) => (
        <span
          key={flake.id}
          className="lamo-flake text-[#FFF9F2]"
          style={
            {
              left: flake.left,
              fontSize: `${flake.size}px`,
              '--flake-duration': flake.duration,
              '--flake-delay': flake.delay,
              '--flake-drift': flake.drift,
              '--flake-opacity': flake.opacity,
            } as React.CSSProperties
          }
        >
          {flake.isCrystal ? '❄' : '•'}
        </span>
      ))}

      {/* Subtle winter horizon silhouette */}
      <svg
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 right-0 w-full h-28 sm:h-36 opacity-45"
      >
        <defs>
          <linearGradient id="lamoSnowRidgeBack" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7A222C" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#1B0205" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="lamoSnowRidgeFront" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FDE6C4" stopOpacity="0.1" />
            <stop offset="55%" stopColor="#350308" stopOpacity="0.68" />
            <stop offset="100%" stopColor="#110103" stopOpacity="0.96" />
          </linearGradient>
        </defs>
        <path
          d="M0,180 L150,118 L290,162 L460,104 L650,168 L840,108 L1030,160 L1220,98 L1440,152 L1440,240 L0,240 Z"
          fill="url(#lamoSnowRidgeBack)"
        />
        <path
          d="M0,196 Q240,160 490,188 T990,180 T1440,192 L1440,240 L0,240 Z"
          fill="url(#lamoSnowRidgeFront)"
        />
        <g fill="#160103" opacity="0.72">
          <polygon points="85,176 68,220 102,220" />
          <polygon points="118,166 96,222 140,222" />
          <polygon points="154,184 138,226 170,226" />
          <polygon points="1260,170 1236,224 1284,224" />
          <polygon points="1302,158 1274,224 1330,224" />
          <polygon points="1348,178 1326,226 1370,226" />
        </g>
      </svg>
    </div>
  );
}
