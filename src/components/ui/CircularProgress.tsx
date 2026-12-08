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

function getStrokeToken(value: number): string {
  if (value >= 75) return 'var(--status-success)';
  if (value >= 50) return 'var(--accent-primary)';
  if (value >= 35) return 'var(--status-warning)';
  return 'var(--status-danger)';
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
}: CircularProgressProps) {
  const [animatedValue, setAnimatedValue] = useState(0);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.min(100, Math.max(0, animatedValue));
  const offset = circumference - (clamped / 100) * circumference;
  const color = getStrokeToken(value);
  const level = getLevel(value);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedValue(value), 80);
    return () => clearTimeout(timer);
  }, [value]);

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
          {/* Background Track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="var(--border-default)"
            strokeWidth={strokeWidth}
          />

          {/* Progress Arc */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="score-circle"
          />
        </svg>

        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span
            className="font-mono tabular-nums font-bold text-[var(--text-primary)] tracking-tight"
            style={{ fontSize: size >= 130 ? '1.75rem' : size >= 100 ? '1.375rem' : '1.125rem' }}
          >
            {Math.round(clamped)}%
          </span>
        </div>
      </div>

      {showDetails && (
        <div className="text-center mt-2.5">
          {label && <p className="text-xs font-medium text-[var(--text-secondary)]">{label}</p>}
          <p className="text-xs font-semibold mt-0.5" style={{ color }}>
            {level}
          </p>
        </div>
      )}
    </div>
  );
}
