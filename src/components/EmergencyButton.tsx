'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import { AlertTriangle } from 'lucide-react';

export default function EmergencyButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push('/emergency')}
      className="fixed bottom-20 right-4 z-30 w-13 h-13 rounded-full
        bg-gradient-to-br from-rose-500 to-red-600 text-white
        shadow-[0_0_20px_rgba(239,68,68,0.5)] border border-rose-400/40
        flex items-center justify-center
        animate-pulse-glow touch-manipulation cursor-pointer
        active:scale-95 transition-transform"
      aria-label="Emergency Mode"
      title="Emergency Mode"
    >
      <AlertTriangle size={22} className="drop-shadow-sm" />
    </button>
  );
}
