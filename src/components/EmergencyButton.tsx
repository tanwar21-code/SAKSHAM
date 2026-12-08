'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import { AlertTriangle } from 'lucide-react';

export default function EmergencyButton() {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.push('/emergency')}
      className="fixed bottom-20 lg:bottom-6 right-4 lg:right-6 z-30 h-12 px-4 rounded-full
        bg-[var(--status-danger)] text-white font-semibold text-xs
        shadow-[var(--shadow-floating)] border border-white/15
        flex items-center gap-2
        hover:opacity-95 active:opacity-90
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--status-danger)] focus-visible:ring-offset-2
        touch-manipulation cursor-pointer transition-opacity duration-150"
      aria-label="Emergency Mode"
      title="Emergency Mode"
    >
      <AlertTriangle size={16} />
      <span className="hidden sm:inline">Emergency Mode</span>
    </button>
  );
}
