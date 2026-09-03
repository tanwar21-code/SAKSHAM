import React from 'react';

interface BadgeProps {
  className?: string;
  size?: number;
}

/**
 * Defender Shield (Blue / Indigo glow)
 */
export function DefenderBadge({ className = '', size = 52 }: BadgeProps) {
  return (
    <div className={`relative flex items-center justify-center shrink-0 ${className}`} style={{ width: size, height: size * 1.15 }}>
      <svg viewBox="0 0 60 70" fill="none" className="w-full h-full drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]">
        <defs>
          <linearGradient id="shieldBgBlue" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id="borderGradBlue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
          <linearGradient id="goldRibbon" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
        </defs>

        {/* Shield Outer Border */}
        <path
          d="M30 4 L54 14 V34 C54 50 43 62 30 67 C17 62 6 50 6 34 V14 L30 4 Z"
          fill="url(#shieldBgBlue)"
          stroke="url(#borderGradBlue)"
          strokeWidth="2.5"
        />

        {/* Inner Shield Contour */}
        <path
          d="M30 9 L49 17 V34 C49 46 40 56 30 61 C20 56 11 46 11 34 V17 L30 9 Z"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="1"
          opacity="0.4"
        />

        {/* Center Emblem: Shield / Wing */}
        <path
          d="M30 18 L40 24 V34 C40 42 35 48 30 51 C25 48 20 42 20 34 V24 L30 18 Z"
          fill="none"
          stroke="url(#goldRibbon)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="30" cy="34" r="3.5" fill="#60a5fa" />
      </svg>
    </div>
  );
}

/**
 * Sharpshooter Bullseye Badge (Golden / Amber glow)
 */
export function SharpshooterBadge({ className = '', size = 52 }: BadgeProps) {
  return (
    <div className={`relative flex items-center justify-center shrink-0 ${className}`} style={{ width: size, height: size * 1.15 }}>
      <svg viewBox="0 0 60 70" fill="none" className="w-full h-full drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]">
        <defs>
          <linearGradient id="shieldBgGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#272118" />
            <stop offset="100%" stopColor="#120e09" />
          </linearGradient>
          <linearGradient id="borderGradGold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
        </defs>

        {/* Shield Outer Border */}
        <path
          d="M30 4 L54 14 V34 C54 50 43 62 30 67 C17 62 6 50 6 34 V14 L30 4 Z"
          fill="url(#shieldBgGold)"
          stroke="url(#borderGradGold)"
          strokeWidth="2.5"
        />

        {/* Bullseye Rings */}
        <circle cx="30" cy="35" r="14" stroke="#fbbf24" strokeWidth="1.8" opacity="0.9" />
        <circle cx="30" cy="35" r="8" stroke="#f59e0b" strokeWidth="1.8" opacity="0.8" />
        <circle cx="30" cy="35" r="3" fill="#fef08a" />
        {/* Crosshair accents */}
        <line x1="30" y1="16" x2="30" y2="20" stroke="#fde047" strokeWidth="2" strokeLinecap="round" />
        <line x1="30" y1="50" x2="30" y2="54" stroke="#fde047" strokeWidth="2" strokeLinecap="round" />
        <line x1="11" y1="35" x2="15" y2="35" stroke="#fde047" strokeWidth="2" strokeLinecap="round" />
        <line x1="45" y1="35" x2="49" y2="35" stroke="#fde047" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

/**
 * Champion Star Badge (Lime / Emerald glow)
 */
export function ChampionBadge({ className = '', size = 52 }: BadgeProps) {
  return (
    <div className={`relative flex items-center justify-center shrink-0 ${className}`} style={{ width: size, height: size * 1.15 }}>
      <svg viewBox="0 0 60 70" fill="none" className="w-full h-full drop-shadow-[0_0_8px_rgba(34,197,94,0.5)]">
        <defs>
          <linearGradient id="shieldBgGreen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#13271d" />
            <stop offset="100%" stopColor="#09150f" />
          </linearGradient>
          <linearGradient id="borderGradGreen" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#86efac" />
            <stop offset="100%" stopColor="#16a34a" />
          </linearGradient>
        </defs>

        {/* Shield Outer Border */}
        <path
          d="M30 4 L54 14 V34 C54 50 43 62 30 67 C17 62 6 50 6 34 V14 L30 4 Z"
          fill="url(#shieldBgGreen)"
          stroke="url(#borderGradGreen)"
          strokeWidth="2.5"
        />

        {/* Inner Star */}
        <polygon
          points="30,20 33.5,29 43,29.5 35.5,35.5 38.5,44.5 30,39 21.5,44.5 24.5,35.5 17,29.5 26.5,29"
          fill="#4ade80"
          stroke="#86efac"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="30" cy="33" r="2.5" fill="#ffffff" />
      </svg>
    </div>
  );
}

/**
 * Flame Streak Badge (Coral / Fiery Red glow)
 */
export function FlameBadge({ className = '', size = 52 }: BadgeProps) {
  return (
    <div className={`relative flex items-center justify-center shrink-0 ${className}`} style={{ width: size, height: size * 1.15 }}>
      <svg viewBox="0 0 60 70" fill="none" className="w-full h-full drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]">
        <defs>
          <linearGradient id="shieldBgFire" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2c1414" />
            <stop offset="100%" stopColor="#130909" />
          </linearGradient>
          <linearGradient id="borderGradFire" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fca5a5" />
            <stop offset="100%" stopColor="#dc2626" />
          </linearGradient>
          <linearGradient id="flameGrad" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        {/* Shield Outer Border */}
        <path
          d="M30 4 L54 14 V34 C54 50 43 62 30 67 C17 62 6 50 6 34 V14 L30 4 Z"
          fill="url(#shieldBgFire)"
          stroke="url(#borderGradFire)"
          strokeWidth="2.5"
        />

        {/* Inner Flame */}
        <path
          d="M30 20 C34 27 42 32 42 41 C42 50 36 55 30 55 C23 55 18 49 18 41 C18 31 25 25 28 20 Z"
          fill="url(#flameGrad)"
        />
        <path
          d="M30 33 C32 37 36 39 36 44 C36 48 33 51 30 51 C27 51 24 48 24 44 C24 38 28 35 30 33 Z"
          fill="#fef08a"
        />
      </svg>
    </div>
  );
}
