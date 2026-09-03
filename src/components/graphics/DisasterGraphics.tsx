import React from 'react';

interface GraphicProps {
  className?: string;
  size?: number;
}

/**
 * Flood Preparedness Graphic
 * Illustrated flooded house with water waves and rain clouds matching Image 1
 */
export function FloodIllustration({ className = '', size = 80 }: GraphicProps) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-[#1b253a] to-[#121c2d] border border-sky-500/20 shadow-inner ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full p-1.5"
      >
        <defs>
          <linearGradient id="cloudGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
          <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="roofGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#64748b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
          <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#cbd5e1" />
            <stop offset="100%" stopColor="#94a3b8" />
          </linearGradient>
        </defs>

        {/* Rain Clouds */}
        <path
          d="M25 24c0-4.4 3.6-8 8-8 1.2 0 2.3.3 3.3.8C38.2 13.5 42 11 46.5 11c6 0 11 4.7 11.4 10.6 1.4-.4 2.7-.6 4.1-.6 5 0 9 4 9 9 0 4.4-3.2 8-7.4 8.8H29c-5 0-9-4-9-9 0-2.4 1-4.6 2.6-6.2.9-.9 2-1.5 3.4-1.6z"
          fill="url(#cloudGrad)"
          opacity="0.85"
        />

        {/* Rain Streaks */}
        <line x1="28" y1="36" x2="25" y2="44" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 3" opacity="0.7" />
        <line x1="42" y1="34" x2="39" y2="42" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 3" opacity="0.7" />
        <line x1="58" y1="34" x2="55" y2="42" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 3" opacity="0.7" />
        <line x1="72" y1="36" x2="69" y2="44" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 3" opacity="0.7" />

        {/* House Roof */}
        <polygon points="50,38 28,54 72,54" fill="url(#roofGrad)" stroke="#1e293b" strokeWidth="1.5" strokeLinejoin="round" />
        {/* Chimney */}
        <rect x="58" y="40" width="6" height="8" fill="#475569" stroke="#1e293b" strokeWidth="1" />

        {/* House Walls */}
        <rect x="34" y="54" width="32" height="24" fill="url(#wallGrad)" stroke="#1e293b" strokeWidth="1.5" />

        {/* Attic Window */}
        <circle cx="50" cy="47" r="3" fill="#38bdf8" opacity="0.9" />

        {/* Windows */}
        <rect x="38" y="58" width="6" height="7" rx="1" fill="#38bdf8" opacity="0.8" stroke="#1e293b" strokeWidth="1" />
        <rect x="56" y="58" width="6" height="7" rx="1" fill="#38bdf8" opacity="0.8" stroke="#1e293b" strokeWidth="1" />
        {/* Door */}
        <rect x="47" y="62" width="6" height="12" rx="1" fill="#475569" stroke="#1e293b" strokeWidth="1" />

        {/* Water Surface Wave 1 */}
        <path
          d="M10 68 Q 25 64 40 68 T 70 68 T 100 68 L 100 100 L 0 100 L 0 68 Z"
          fill="url(#waterGrad)"
          opacity="0.85"
        />

        {/* Water Surface Wave 2 (Deep & Ripple) */}
        <path
          d="M0 74 Q 25 70 50 74 T 100 74 L 100 100 L 0 100 Z"
          fill="#0369a1"
          opacity="0.9"
        />

        {/* Wave highlights */}
        <path d="M15 72 Q 25 69 35 72" stroke="#bae6fd" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
        <path d="M55 76 Q 65 73 75 76" stroke="#bae6fd" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
        <path d="M28 84 Q 40 81 52 84" stroke="#7dd3fc" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
      </svg>
    </div>
  );
}

/**
 * Earthquake Preparedness Graphic
 */
export function EarthquakeIllustration({ className = '', size = 80 }: GraphicProps) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-[#2a2235] to-[#171322] border border-amber-500/20 shadow-inner ${className}`}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 100 100" fill="none" className="w-full h-full p-1.5">
        {/* Shockwave Rings */}
        <circle cx="50" cy="50" r="38" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />
        <circle cx="50" cy="50" r="28" stroke="#f59e0b" strokeWidth="1" strokeDasharray="2 3" opacity="0.5" />
        {/* Shaking Building */}
        <rect x="36" y="26" width="28" height="48" rx="2" fill="#334155" stroke="#f59e0b" strokeWidth="1.5" />
        {/* Windows */}
        <rect x="40" y="32" width="6" height="5" rx="1" fill="#fcd34d" opacity="0.7" />
        <rect x="52" y="32" width="6" height="5" rx="1" fill="#fcd34d" opacity="0.7" />
        <rect x="40" y="42" width="6" height="5" rx="1" fill="#fcd34d" opacity="0.7" />
        <rect x="52" y="42" width="6" height="5" rx="1" fill="#fcd34d" opacity="0.7" />
        <rect x="40" y="52" width="6" height="5" rx="1" fill="#fcd34d" opacity="0.7" />
        <rect x="52" y="52" width="6" height="5" rx="1" fill="#fcd34d" opacity="0.7" />
        {/* Ground Fault / Crack */}
        <path d="M10 76 L38 76 L44 82 L52 74 L62 80 L90 76" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M44 82 L42 94" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M52 74 L56 90" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}

/**
 * Fire Preparedness Graphic
 */
export function FireIllustration({ className = '', size = 80 }: GraphicProps) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-[#351a1a] to-[#1c0d0d] border border-red-500/20 shadow-inner ${className}`}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 100 100" fill="none" className="w-full h-full p-1.5">
        <defs>
          <linearGradient id="fireOuter" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
          <linearGradient id="fireInner" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>
        </defs>
        {/* Outer Flame */}
        <path
          d="M50 16 C55 28 66 35 66 50 C66 65 57 76 48 76 C37 76 30 67 30 54 C30 40 40 30 46 22 C48 20 49 17 50 16 Z"
          fill="url(#fireOuter)"
          filter="drop-shadow(0 0 6px rgba(239, 68, 68, 0.6))"
        />
        {/* Secondary Tendril */}
        <path
          d="M58 38 C63 45 68 53 66 62 C64 54 61 48 58 38 Z"
          fill="#f97316"
        />
        {/* Inner Flame Core */}
        <path
          d="M50 40 C53 48 58 52 58 60 C58 68 53 72 49 72 C43 72 40 66 40 58 C40 50 46 44 50 40 Z"
          fill="url(#fireInner)"
        />
        {/* Smoke Sparks */}
        <circle cx="42" cy="18" r="1.5" fill="#fcd34d" opacity="0.8" />
        <circle cx="56" cy="14" r="1.2" fill="#fcd34d" opacity="0.8" />
        <circle cx="64" cy="24" r="1.5" fill="#f97316" opacity="0.7" />
      </svg>
    </div>
  );
}

/**
 * Cyclone / Storm Graphic
 */
export function CycloneIllustration({ className = '', size = 80 }: GraphicProps) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-[#182938] to-[#0e1722] border border-cyan-500/20 shadow-inner ${className}`}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 100 100" fill="none" className="w-full h-full p-1.5">
        <path
          d="M50 20 C68 20 80 34 80 50 C80 66 66 80 50 80 C36 80 22 68 22 52 C22 38 34 28 48 28 C60 28 68 38 68 48 C68 58 58 66 48 66 C40 66 34 60 34 52 C34 46 40 40 46 40 C52 40 56 44 56 48 C56 52 52 54 48 54"
          stroke="#38bdf8"
          strokeWidth="3.5"
          strokeLinecap="round"
          filter="drop-shadow(0 0 6px rgba(56, 189, 248, 0.5))"
        />
        <circle cx="50" cy="50" r="3" fill="#ffffff" />
      </svg>
    </div>
  );
}
