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
  primary: 'bg-[#22C55E] text-slate-950 font-bold hover:bg-[#16A34A] active:bg-[#16A34A] shadow-[0_0_20px_rgba(34,197,94,0.25)]',
  'pill-green': 'bg-[#4ADE80] text-slate-950 font-bold hover:bg-[#22C55E] rounded-full shadow-[0_0_15px_rgba(74,222,128,0.3)]',
  secondary: 'bg-[#38BDF8] text-slate-950 font-bold hover:bg-[#0284C7] active:bg-[#0284C7] shadow-[0_0_20px_rgba(56,189,248,0.25)]',
  danger: 'bg-[#EF4444] text-white hover:bg-[#DC2626] active:bg-[#DC2626] shadow-[0_0_20px_rgba(239,68,68,0.3)]',
  ghost: 'bg-white/[0.04] text-slate-300 hover:bg-white/[0.08] hover:text-white border border-white/[0.08]',
  outline: 'bg-transparent border border-[#22C55E]/60 text-[#4ADE80] hover:bg-[#22C55E]/10 active:bg-[#22C55E]/20',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-xs rounded-xl',
  md: 'px-4 py-2.5 text-sm rounded-xl',
  lg: 'px-6 py-3.5 text-base rounded-2xl',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  children,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`
        inline-flex items-center justify-center gap-2
        transition-all duration-200 cursor-pointer
        min-h-[44px] touch-manipulation
        disabled:opacity-50 disabled:cursor-not-allowed
        active:scale-[0.98]
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      )}
      {children}
    </button>
  );
}
