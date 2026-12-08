import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  interactive?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const paddings = {
  none: '',
  sm: 'p-4',
  md: 'p-5 lg:p-6',
  lg: 'p-6 lg:p-8',
};

export default function Card({
  children,
  className = '',
  onClick,
  interactive = false,
  padding = 'md',
}: CardProps) {
  const Component = onClick ? 'button' : 'div';
  const isClickable = interactive || Boolean(onClick);

  return (
    <Component
      type={onClick ? 'button' : undefined}
      className={`
        relative rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-primary)] text-left w-full
        ${paddings[padding]}
        ${
          isClickable
            ? 'card-interactive cursor-pointer hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)]'
            : ''
        }
        ${className}
      `}
      onClick={onClick}
    >
      {children}
    </Component>
  );
}
