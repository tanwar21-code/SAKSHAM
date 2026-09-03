'use client';
import React, { useEffect, useState } from 'react';

interface CircularProgressProps {
  value: number; // 0-100
  size?: number;
  strokeWidth?: number;
  className?: string;
  label?: string;
  showDetails?: boolean;
  glow?: boolean;
}

function getColor(value: number): string {
  if (value >= 80) return '#4ADE80';
  if (value >= 60) return '#22C55E';
  if (value >= 40) return '#F59E0B';
  return '#EF4444';
}

function getLevel(value: number): string {
  if (value >= 80) return 'Prepared';
  if (value >= 60) return 'Improving';
  return 'Needs Practice';
}

export default function CircularProgress({
  value,
  size = 130,
  strokeWidth = 9,
  className = '',
  label = 'Readiness Score',
  showDetails = true,
  glow = true,
}: CircularProgressProps) {
  const [animatedValue, setAnimatedValue] = useState(0);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animatedValue / 100) * circumference;
  const color = getColor(value);
  const level = getLevel(value);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedValue(value), 100);
    return () => clearTimeout(timer);
  }, [value]);

  const filterId = `neonGlow-${size}-${Math.round(value)}`;

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <defs>
            <filter id={filterId} x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor={color} floodOpacity="0.75" />
            </filter>
            <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4ADE80" />
              <stop offset="100%" stopColor="#22C55E" />
            </linearGradient>
          </defs>

          {/* Dark Background Track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth={strokeWidth}
          />

          {/* Glowing Animated Progress Arc */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="url(#ringGrad)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            filter={glow ? `url(#${filterId})` : undefined}
            className="score-circle transition-all duration-1000 ease-out"
          />
        </svg>

        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {Math.round(animatedValue)}%
          </span>
        </div>
      </div>

      {showDetails && (
        <div className="text-center mt-2">
          {label && <p className="text-xs font-medium text-slate-400">{label}</p>}
          <p className="text-xs font-semibold mt-0.5" style={{ color }}>
            {level}
          </p>
        </div>
      )}
    </div>
  );
}
