import React from 'react';

interface GraphicProps {
  className?: string;
  size?: number;
}

/**
 * Flood Preparedness Graphic
 */
export function FloodIllustration({ className = '', size = 80 }: GraphicProps) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-xl bg-sky-50 dark:bg-sky-950/35 border border-sky-200 dark:border-sky-800/40 shrink-0 ${className}`}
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
            <stop offset="0%" stopColor="#A8A29E" />
            <stop offset="100%" stopColor="#78716C" />
          </linearGradient>
          <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0369A1" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#075985" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="roofGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#57534E" />
            <stop offset="100%" stopColor="#292524" />
          </linearGradient>
          <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FAF9F6" />
            <stop offset="100%" stopColor="#E7E5E4" />
          </linearGradient>
        </defs>

        <path
          d="M25 24c0-4.4 3.6-8 8-8 1.2 0 2.3.3 3.3.8C38.2 13.5 42 11 46.5 11c6 0 11 4.7 11.4 10.6 1.4-.4 2.7-.6 4.1-.6 5 0 9 4 9 9 0 4.4-3.2 8-7.4 8.8H29c-5 0-9-4-9-9 0-2.4 1-4.6 2.6-6.2.9-.9 2-1.5 3.4-1.6z"
          fill="url(#cloudGrad)"
          opacity="0.9"
        />

        <line x1="28" y1="36" x2="25" y2="44" stroke="#0369A1" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 3" opacity="0.75" />
        <line x1="42" y1="34" x2="39" y2="42" stroke="#0369A1" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 3" opacity="0.75" />
        <line x1="58" y1="34" x2="55" y2="42" stroke="#0369A1" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 3" opacity="0.75" />
        <line x1="72" y1="36" x2="69" y2="44" stroke="#0369A1" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 3" opacity="0.75" />

        <polygon points="50,38 28,54 72,54" fill="url(#roofGrad)" stroke="#1C1917" strokeWidth="1.5" strokeLinejoin="round" />
        <rect x="58" y="40" width="6" height="8" fill="#57534E" stroke="#1C1917" strokeWidth="1" />
        <rect x="34" y="54" width="32" height="24" fill="url(#wallGrad)" stroke="#44403C" strokeWidth="1.5" />
        <circle cx="50" cy="47" r="3" fill="#38BDF8" />
        <rect x="38" y="58" width="6" height="7" rx="1" fill="#38BDF8" stroke="#44403C" strokeWidth="1" />
        <rect x="56" y="58" width="6" height="7" rx="1" fill="#38BDF8" stroke="#44403C" strokeWidth="1" />
        <rect x="47" y="62" width="6" height="12" rx="1" fill="#57534E" stroke="#1C1917" strokeWidth="1" />

        <path
          d="M10 68 Q 25 64 40 68 T 70 68 T 100 68 L 100 100 L 0 100 L 0 68 Z"
          fill="url(#waterGrad)"
          opacity="0.9"
        />
        <path
          d="M0 74 Q 25 70 50 74 T 100 74 L 100 100 L 0 100 Z"
          fill="#075985"
          opacity="0.92"
        />
        <path d="M15 72 Q 25 69 35 72" stroke="#BAE6FD" strokeWidth="1.5" strokeLinecap="round" opacity="0.85" />
        <path d="M55 76 Q 65 73 75 76" stroke="#BAE6FD" strokeWidth="1.5" strokeLinecap="round" opacity="0.85" />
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
      className={`relative flex items-center justify-center overflow-hidden rounded-xl bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800/40 shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 100 100" fill="none" className="w-full h-full p-1.5">
        <circle cx="50" cy="50" r="38" stroke="#B45309" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.35" />
        <circle cx="50" cy="50" r="28" stroke="#B45309" strokeWidth="1.2" strokeDasharray="2 3" opacity="0.55" />
        <rect x="36" y="26" width="28" height="48" rx="2" fill="#44403C" stroke="#B45309" strokeWidth="1.5" />
        <rect x="40" y="32" width="6" height="5" rx="1" fill="#FDE68A" />
        <rect x="52" y="32" width="6" height="5" rx="1" fill="#FDE68A" />
        <rect x="40" y="42" width="6" height="5" rx="1" fill="#FDE68A" />
        <rect x="52" y="42" width="6" height="5" rx="1" fill="#FDE68A" />
        <rect x="40" y="52" width="6" height="5" rx="1" fill="#FDE68A" />
        <rect x="52" y="52" width="6" height="5" rx="1" fill="#FDE68A" />
        <path d="M10 76 L38 76 L44 82 L52 74 L62 80 L90 76" stroke="#B45309" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M44 82 L42 94" stroke="#B45309" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M52 74 L56 90" stroke="#B45309" strokeWidth="1.5" strokeLinecap="round" />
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
      className={`relative flex items-center justify-center overflow-hidden rounded-xl bg-orange-50 dark:bg-orange-950/35 border border-orange-200 dark:border-orange-800/40 shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 100 100" fill="none" className="w-full h-full p-1.5">
        <defs>
          <linearGradient id="fireOuter" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#B91C1C" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
          <linearGradient id="fireInner" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#EA580C" />
            <stop offset="100%" stopColor="#FEF08A" />
          </linearGradient>
        </defs>
        <path
          d="M50 16 C55 28 66 35 66 50 C66 65 57 76 48 76 C37 76 30 67 30 54 C30 40 40 30 46 22 C48 20 49 17 50 16 Z"
          fill="url(#fireOuter)"
        />
        <path
          d="M58 38 C63 45 68 53 66 62 C64 54 61 48 58 38 Z"
          fill="#C2410C"
        />
        <path
          d="M50 40 C53 48 58 52 58 60 C58 68 53 72 49 72 C43 72 40 66 40 58 C40 50 46 44 50 40 Z"
          fill="url(#fireInner)"
        />
        <circle cx="42" cy="18" r="1.5" fill="#B45309" opacity="0.8" />
        <circle cx="56" cy="14" r="1.2" fill="#B45309" opacity="0.8" />
        <circle cx="64" cy="24" r="1.5" fill="#C2410C" opacity="0.7" />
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
      className={`relative flex items-center justify-center overflow-hidden rounded-xl bg-teal-50 dark:bg-teal-950/35 border border-teal-200 dark:border-teal-800/40 shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 100 100" fill="none" className="w-full h-full p-1.5">
        <path
          d="M50 20 C68 20 80 34 80 50 C80 66 66 80 50 80 C36 80 22 68 22 52 C22 38 34 28 48 28 C60 28 68 38 68 48 C68 58 58 66 48 66 C40 66 34 60 34 52 C34 46 40 40 46 40 C52 40 56 44 56 48 C56 52 52 54 48 54"
          stroke="#0F766E"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <circle cx="50" cy="50" r="3.5" fill="#C2410C" />
      </svg>
    </div>
  );
}
