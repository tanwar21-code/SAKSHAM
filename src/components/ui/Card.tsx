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
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-5',
};

export default function Card({
  children,
  className = '',
  onClick,
  interactive = false,
  padding = 'md',
}: CardProps) {
  const Component = onClick ? 'button' : 'div';
  return (
    <Component
      className={`
        relative rounded-2xl border border-white/[0.08] bg-[#121723] text-slate-100 text-left
        transition-all duration-200
        ${paddings[padding]}
        ${interactive || onClick ? 'card-interactive cursor-pointer active:scale-[0.98] hover:border-white/20 hover:bg-[#151c2b]' : ''}
        ${className}
      `}
      onClick={onClick}
    >
      {children}
    </Component>
  );
}
