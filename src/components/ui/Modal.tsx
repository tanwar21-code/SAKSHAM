'use client';
import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  size?: 'md' | 'lg' | 'xl';
  children: React.ReactNode;
}

const sizeClasses = {
  md: 'sm:max-w-lg',
  lg: 'sm:max-w-xl',
  xl: 'sm:max-w-2xl',
};

export default function Modal({
  isOpen,
  onClose,
  title,
  description,
  size = 'lg',
  children,
}: ModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
    >
      {/* Warm Stone Backdrop */}
      <div
        className="fixed inset-0 bg-stone-950/45 backdrop-blur-[2px] animate-fade-in"
        onClick={onClose}
      />

      {/* Content */}
      <div
        className={`relative w-full ${sizeClasses[size]} bg-[var(--bg-surface)] border-t sm:border border-[var(--border-default)] bottom-sheet sm:rounded-2xl p-5 sm:p-6 animate-slide-up max-h-[88vh] overflow-y-auto text-[var(--text-primary)] shadow-[var(--shadow-floating)]`}
      >
        {/* Mobile grab handle */}
        <div className="flex justify-center mb-3 sm:hidden">
          <div className="w-10 h-1 rounded-full bg-[var(--border-strong)]" />
        </div>

        {/* Header */}
        {title && (
          <div className="flex items-start justify-between gap-4 mb-5 pb-4 border-b border-[var(--border-default)]">
            <div>
              <h2 className="text-lg font-semibold text-[var(--text-primary)] tracking-tight">
                {title}
              </h2>
              {description && (
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">{description}</p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="p-2 -mr-1.5 -mt-1 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors duration-150 min-h-[40px] min-w-[40px] flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
            >
              <X size={18} />
            </button>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}
