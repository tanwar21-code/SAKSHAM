import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  icon?: React.ReactNode;
}

export default function Input({
  label,
  error,
  hint,
  icon,
  className = '',
  id,
  ...props
}: InputProps) {
  const inputId = id || label?.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-[13px] font-medium tracking-[0.01em] text-[var(--text-secondary)] mb-1.5"
        >
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none">
            {icon}
          </div>
        )}
        <input
          id={inputId}
          className={`
            w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border text-sm
            bg-[var(--bg-surface)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]
            border-[var(--border-default)] hover:border-[var(--border-strong)]
            focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)] focus:ring-offset-2 focus:ring-offset-[var(--bg-surface)]
            disabled:opacity-60 disabled:bg-[var(--bg-subtle)] disabled:cursor-not-allowed
            transition-colors duration-150 ease-out
            ${icon ? 'pl-10' : ''}
            ${error ? 'border-[var(--status-danger)] focus:border-[var(--status-danger)] focus:ring-[var(--status-danger)]' : ''}
            ${className}
          `}
          {...props}
        />
      </div>
      {hint && !error && (
        <p className="mt-1.5 text-xs text-[var(--text-caption)]">{hint}</p>
      )}
      {error && (
        <p className="mt-1.5 text-xs font-medium text-[var(--status-danger)]">{error}</p>
      )}
    </div>
  );
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export function Textarea({
  label,
  error,
  hint,
  className = '',
  id,
  ...props
}: TextareaProps) {
  const inputId = id || label?.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-[13px] font-medium tracking-[0.01em] text-[var(--text-secondary)] mb-1.5"
        >
          {label}
        </label>
      )}
      <textarea
        id={inputId}
        className={`
          w-full px-3.5 py-2.5 rounded-lg border text-sm
          bg-[var(--bg-surface)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]
          border-[var(--border-default)] hover:border-[var(--border-strong)]
          focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)] focus:ring-offset-2 focus:ring-offset-[var(--bg-surface)]
          disabled:opacity-60 disabled:bg-[var(--bg-subtle)] disabled:cursor-not-allowed
          transition-colors duration-150 ease-out resize-y min-h-[88px]
          ${error ? 'border-[var(--status-danger)] focus:border-[var(--status-danger)] focus:ring-[var(--status-danger)]' : ''}
          ${className}
        `}
        {...props}
      />
      {hint && !error && (
        <p className="mt-1.5 text-xs text-[var(--text-caption)]">{hint}</p>
      )}
      {error && (
        <p className="mt-1.5 text-xs font-medium text-[var(--status-danger)]">{error}</p>
      )}
    </div>
  );
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  children: React.ReactNode;
}

export function Select({
  label,
  error,
  className = '',
  id,
  children,
  ...props
}: SelectProps) {
  const selectId = id || label?.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={selectId}
          className="block text-[13px] font-medium tracking-[0.01em] text-[var(--text-secondary)] mb-1.5"
        >
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={`
          w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border text-sm
          bg-[var(--bg-surface)] text-[var(--text-primary)]
          border-[var(--border-default)] hover:border-[var(--border-strong)]
          focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)] focus:ring-offset-2 focus:ring-offset-[var(--bg-surface)]
          disabled:opacity-60 disabled:bg-[var(--bg-subtle)] disabled:cursor-not-allowed
          transition-colors duration-150 ease-out cursor-pointer
          ${error ? 'border-[var(--status-danger)]' : ''}
          ${className}
        `}
        {...props}
      >
        {children}
      </select>
      {error && (
        <p className="mt-1.5 text-xs font-medium text-[var(--status-danger)]">{error}</p>
      )}
    </div>
  );
}
