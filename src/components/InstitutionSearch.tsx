'use client';
import React, { useState, useEffect, useRef } from 'react';
import { Search, Building2 } from 'lucide-react';

interface Institution {
  id: number;
  institution_name: string;
}

interface InstitutionSearchProps {
  value: string;
  onSelect: (institution: Institution) => void;
  onQueryChange?: (value: string) => void;
  error?: string;
}

export default function InstitutionSearch({ value, onSelect, onQueryChange, error }: InstitutionSearchProps) {
  const [query, setQuery] = useState(value);
  const [results, setResults] = useState<Institution[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setQuery(value);
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchInstitutions = async (searchQuery: string) => {
    if (searchQuery.length < 2) {
      setResults([]);
      setIsOpen(false);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`/api/institutions/search?q=${encodeURIComponent(searchQuery)}`);
      const data = await res.json();
      setResults(data.institutions || []);
      setIsOpen(true);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    onQueryChange?.(val);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => searchInstitutions(val), 300);
  };

  const handleSelect = (institution: Institution) => {
    setQuery(institution.institution_name);
    setIsOpen(false);
    onSelect(institution);
  };

  return (
    <div ref={wrapperRef} className="relative w-full">
      <label className="block text-[13px] font-medium text-[var(--text-secondary)] mb-1.5">
        Institution Name
      </label>
      <div className="relative">
        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none">
          <Building2 size={17} />
        </div>
        <input
          type="text"
          value={query}
          onChange={handleChange}
          onFocus={() => query.length >= 2 && setIsOpen(true)}
          placeholder="Start typing your institution name..."
          className={`
            w-full min-h-[44px] pl-10 pr-10 py-2.5 rounded-lg border text-sm
            bg-[var(--bg-surface)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]
            border-[var(--border-default)] hover:border-[var(--border-strong)]
            focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)] focus:ring-offset-2 focus:ring-offset-[var(--bg-surface)]
            transition-colors duration-150 ease-out
            ${error ? 'border-[var(--status-danger)]' : ''}
          `}
        />
        <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none">
          {loading ? (
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          ) : (
            <Search size={16} />
          )}
        </div>
      </div>
      {error && <p className="mt-1.5 text-xs font-medium text-[var(--status-danger)]">{error}</p>}

      {/* Dropdown */}
      {isOpen && results.length > 0 && (
        <div className="absolute z-50 w-full mt-1.5 bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl shadow-[var(--shadow-floating)] max-h-52 overflow-y-auto animate-fade-in divide-y divide-[var(--border-default)]">
          {results.map((inst) => (
            <button
              key={inst.id}
              type="button"
              onClick={() => handleSelect(inst)}
              className="w-full px-3.5 py-2.5 text-left hover:bg-[var(--bg-hover)] active:bg-[var(--accent-soft)]
                flex items-center gap-3 transition-colors duration-150 min-h-[44px] cursor-pointer"
            >
              <Building2 size={16} className="text-[var(--accent-primary)] shrink-0" />
              <span className="text-sm font-medium text-[var(--text-primary)] truncate">
                {inst.institution_name}
              </span>
            </button>
          ))}
        </div>
      )}

      {isOpen && query.length >= 2 && results.length === 0 && !loading && (
        <div className="absolute z-50 w-full mt-1.5 bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl shadow-[var(--shadow-floating)] p-4 animate-fade-in">
          <p className="text-xs text-[var(--text-secondary)] text-center">
            No institutions found. Please check the name or register your institution first.
          </p>
        </div>
      )}
    </div>
  );
}
