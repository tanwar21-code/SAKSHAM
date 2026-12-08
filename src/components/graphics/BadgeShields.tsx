import React from 'react';

interface BadgeProps {
  className?: string;
  size?: number;
}

/**
 * Defender Shield (Indigo)
 */
export function DefenderBadge({ className = '', size = 52 }: BadgeProps) {
  return (
    <div className={`relative flex items-center justify-center shrink-0 ${className}`} style={{ width: size, height: size * 1.15 }}>
      <svg viewBox="0 0 60 70" fill="none" className="w-full h-full">
        <defs>
          <linearGradient id="shieldBgIndigo" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#EEF2FF" />
            <stop offset="100%" stopColor="#E0E7FF" />
          </linearGradient>
          <linearGradient id="borderGradIndigo" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#4338CA" />
          </linearGradient>
        </defs>

        <path
          d="M30 4 L54 14 V34 C54 50 43 62 30 67 C17 62 6 50 6 34 V14 L30 4 Z"
          fill="url(#shieldBgIndigo)"
          stroke="url(#borderGradIndigo)"
          strokeWidth="2.5"
        />
        <path
          d="M30 9 L49 17 V34 C49 46 40 56 30 61 C20 56 11 46 11 34 V17 L30 9 Z"
          fill="none"
          stroke="#818CF8"
          strokeWidth="1"
          opacity="0.5"
        />
        <path
          d="M30 18 L40 24 V34 C40 42 35 48 30 51 C25 48 20 42 20 34 V24 L30 18 Z"
          fill="none"
          stroke="#4F46E5"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="30" cy="34" r="3.5" fill="#4F46E5" />
      </svg>
    </div>
  );
}

/**
 * Sharpshooter Bullseye Badge (Amber)
 */
export function SharpshooterBadge({ className = '', size = 52 }: BadgeProps) {
  return (
    <div className={`relative flex items-center justify-center shrink-0 ${className}`} style={{ width: size, height: size * 1.15 }}>
      <svg viewBox="0 0 60 70" fill="none" className="w-full h-full">
        <defs>
          <linearGradient id="shieldBgAmber" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FEF3C7" />
            <stop offset="100%" stopColor="#FDE68A" />
          </linearGradient>
          <linearGradient id="borderGradAmber" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>
        </defs>

        <path
          d="M30 4 L54 14 V34 C54 50 43 62 30 67 C17 62 6 50 6 34 V14 L30 4 Z"
          fill="url(#shieldBgAmber)"
          stroke="url(#borderGradAmber)"
          strokeWidth="2.5"
        />
        <circle cx="30" cy="35" r="14" stroke="#D97706" strokeWidth="1.8" />
        <circle cx="30" cy="35" r="8" stroke="#B45309" strokeWidth="1.8" />
        <circle cx="30" cy="35" r="3" fill="#B45309" />
        <line x1="30" y1="16" x2="30" y2="20" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
        <line x1="30" y1="50" x2="30" y2="54" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
        <line x1="11" y1="35" x2="15" y2="35" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
        <line x1="45" y1="35" x2="49" y2="35" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

/**
 * Champion Star Badge (Teal / Emerald)
 */
export function ChampionBadge({ className = '', size = 52 }: BadgeProps) {
  return (
    <div className={`relative flex items-center justify-center shrink-0 ${className}`} style={{ width: size, height: size * 1.15 }}>
      <svg viewBox="0 0 60 70" fill="none" className="w-full h-full">
        <defs>
          <linearGradient id="shieldBgTeal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#DCFCE7" />
            <stop offset="100%" stopColor="#CCFBF1" />
          </linearGradient>
          <linearGradient id="borderGradTeal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#14B8A6" />
            <stop offset="100%" stopColor="#0F766E" />
          </linearGradient>
        </defs>

        <path
          d="M30 4 L54 14 V34 C54 50 43 62 30 67 C17 62 6 50 6 34 V14 L30 4 Z"
          fill="url(#shieldBgTeal)"
          stroke="url(#borderGradTeal)"
          strokeWidth="2.5"
        />
        <polygon
          points="30,20 33.5,29 43,29.5 35.5,35.5 38.5,44.5 30,39 21.5,44.5 24.5,35.5 17,29.5 26.5,29"
          fill="#0D9488"
          stroke="#0F766E"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <circle cx="30" cy="33" r="2.2" fill="#FFFFFF" />
      </svg>
    </div>
  );
}

/**
 * Flame Streak Badge (Crimson)
 */
export function FlameBadge({ className = '', size = 52 }: BadgeProps) {
  return (
    <div className={`relative flex items-center justify-center shrink-0 ${className}`} style={{ width: size, height: size * 1.15 }}>
      <svg viewBox="0 0 60 70" fill="none" className="w-full h-full">
        <defs>
          <linearGradient id="shieldBgRose" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FEE2E2" />
            <stop offset="100%" stopColor="#FECACA" />
          </linearGradient>
          <linearGradient id="borderGradRose" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EF4444" />
            <stop offset="100%" stopColor="#B91C1C" />
          </linearGradient>
          <linearGradient id="flameGrad" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#DC2626" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
        </defs>

        <path
          d="M30 4 L54 14 V34 C54 50 43 62 30 67 C17 62 6 50 6 34 V14 L30 4 Z"
          fill="url(#shieldBgRose)"
          stroke="url(#borderGradRose)"
          strokeWidth="2.5"
        />
        <path
          d="M30 20 C34 27 42 32 42 41 C42 50 36 55 30 55 C23 55 18 49 18 41 C18 31 25 25 28 20 Z"
          fill="url(#flameGrad)"
        />
        <path
          d="M30 33 C32 37 36 39 36 44 C36 48 33 51 30 51 C27 51 24 48 24 44 C24 38 28 35 30 33 Z"
          fill="#FEF08A"
        />
      </svg>
    </div>
  );
}
