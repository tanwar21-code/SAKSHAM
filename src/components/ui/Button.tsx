import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost' | 'outline' | 'pill-green';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  children: React.ReactNode;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--accent-primary)] text-[var(--text-on-accent)] font-semibold hover:bg-[var(--accent-primary-hover)] active:bg-[var(--accent-primary-active)] border border-transparent',
  'pill-green':
    'bg-[var(--accent-primary)] text-[var(--text-on-accent)] font-semibold hover:bg-[var(--accent-primary-hover)] active:bg-[var(--accent-primary-active)] border border-transparent rounded-full',
  secondary:
    'bg-[var(--accent-secondary)] text-[var(--text-on-accent)] font-semibold hover:bg-[var(--accent-secondary-hover)] active:opacity-90 border border-transparent',
  danger:
    'bg-[var(--status-danger)] text-[var(--text-on-accent)] font-semibold hover:opacity-90 active:opacity-85 border border-transparent',
  ghost:
    'bg-transparent text-[var(--text-secondary)] font-medium hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] active:bg-[var(--bg-subtle)] border border-transparent',
  outline:
    'bg-[var(--bg-surface)] border border-[var(--border-strong)] text-[var(--text-primary)] font-semibold hover:bg-[var(--bg-subtle)] active:bg-[var(--bg-hover)]',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-xs min-h-[38px] rounded-lg',
  md: 'px-4 py-2.5 text-sm min-h-[42px] rounded-lg',
  lg: 'px-5 py-3 text-sm sm:text-base min-h-[44px] rounded-lg',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  children,
  className = '',
  disabled,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`
        inline-flex items-center justify-center gap-2
        transition-colors duration-150 ease-out cursor-pointer
        touch-manipulation select-none
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-surface)]
        disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none
        ${sizes[size]}
        ${variants[variant]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg className="animate-spin h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {children}
    </button>
  );
}
