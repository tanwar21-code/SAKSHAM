import React from 'react';

interface ProgressBarProps {
  value: number; // 0-100
  size?: 'sm' | 'md' | 'lg';
  color?: 'primary' | 'success' | 'warning' | 'danger' | 'gradient';
  showLabel?: boolean;
  className?: string;
}

const colors = {
  primary: 'bg-[#22C55E]',
  success: 'bg-[#22C55E]',
  warning: 'bg-[#F59E0B]',
  danger: 'bg-[#EF4444]',
  gradient: 'bg-gradient-to-r from-[#22C55E] to-[#38BDF8]',
};

const heights = {
  sm: 'h-1.5',
  md: 'h-2.5',
  lg: 'h-3.5',
};

function getAutoColor(value: number): 'primary' | 'success' | 'warning' | 'danger' | 'gradient' {
  if (value >= 70) return 'gradient';
  if (value >= 50) return 'primary';
  if (value >= 30) return 'warning';
  return 'danger';
}

export default function ProgressBar({
  value,
  size = 'md',
  color,
  showLabel = false,
  className = '',
}: ProgressBarProps) {
  const clampedValue = Math.min(100, Math.max(0, value));
  const resolvedColor = color || getAutoColor(clampedValue);

  return (
    <div className={`w-full ${className}`}>
      {showLabel && (
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs font-medium text-slate-400">Progress</span>
          <span className="text-xs font-bold text-white">{Math.round(clampedValue)}%</span>
        </div>
      )}
      <div className={`w-full bg-white/[0.08] rounded-full overflow-hidden ${heights[size]}`}>
        <div
          className={`${heights[size]} ${colors[resolvedColor]} rounded-full transition-all duration-1000 ease-out`}
          style={{ width: `${clampedValue}%` }}
        />
      </div>
    </div>
  );
}
