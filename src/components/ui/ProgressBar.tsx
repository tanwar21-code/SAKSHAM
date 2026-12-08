import React from 'react';

interface ProgressBarProps {
  value: number; // 0-100
  size?: 'sm' | 'md' | 'lg';
  color?: 'primary' | 'success' | 'warning' | 'danger' | 'gradient';
  showLabel?: boolean;
  label?: string;
  className?: string;
}

const colors = {
  primary: 'bg-[var(--accent-primary)]',
  success: 'bg-[var(--status-success)]',
  warning: 'bg-[var(--status-warning)]',
  danger: 'bg-[var(--status-danger)]',
  gradient: 'bg-[var(--accent-primary)]',
};

const heights = {
  sm: 'h-1.5',
  md: 'h-2',
  lg: 'h-3',
};

function getAutoColor(value: number): 'primary' | 'success' | 'warning' | 'danger' {
  if (value >= 75) return 'success';
  if (value >= 50) return 'primary';
  if (value >= 30) return 'warning';
  return 'danger';
}

export default function ProgressBar({
  value,
  size = 'md',
  color,
  showLabel = false,
  label = 'Progress',
  className = '',
}: ProgressBarProps) {
  const clampedValue = Math.min(100, Math.max(0, value));
  const resolvedColor = color || getAutoColor(clampedValue);

  return (
    <div className={`w-full ${className}`}>
      {showLabel && (
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-xs font-medium text-[var(--text-secondary)]">{label}</span>
          <span className="text-xs font-semibold font-mono tabular-nums text-[var(--text-primary)]">
            {Math.round(clampedValue)}%
          </span>
        </div>
      )}
      <div className={`w-full bg-[var(--bg-subtle)] rounded-full overflow-hidden ${heights[size]}`}>
        <div
          className={`${heights[size]} ${colors[resolvedColor]} rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${clampedValue}%` }}
        />
      </div>
    </div>
  );
}
