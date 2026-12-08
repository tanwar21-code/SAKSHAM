'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Shield, User, BookOpen, Building2, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import InstitutionSearch from '@/components/InstitutionSearch';
import { ThemeToggle } from '@/components/ThemeProvider';

type LoginRole = 'student' | 'teacher' | 'admin';

const roleTabs: { role: LoginRole; label: string; icon: React.ReactNode }[] = [
  { role: 'student', label: 'Student', icon: <User size={15} /> },
  { role: 'teacher', label: 'Teacher', icon: <BookOpen size={15} /> },
  { role: 'admin', label: 'Admin', icon: <Building2 size={15} /> },
];

const placeholders: Record<LoginRole, string> = {
  student: 'Enter your Roll Number',
  teacher: 'Email or Mobile Number',
  admin: 'Institution Name, Email, or Contact',
};

const identifierLabels: Record<LoginRole, string> = {
  student: 'Roll Number',
  teacher: 'Email or Mobile Number',
  admin: 'Institution Identifier',
};

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<LoginRole>('student');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier, password, role }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Login failed');
        return;
      }

      router.push(data.redirect);
      router.refresh();
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] flex flex-col">
      {/* Top Bar */}
      <header className="h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between max-w-7xl w-full mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
        >
          <ArrowLeft size={16} />
          <span>Back to Home</span>
        </Link>
        <ThemeToggle className="!h-9 !w-9" />
      </header>

      <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 py-8">
        <div className="max-w-md mx-auto w-full">
          {/* Header */}
          <div className="text-center mb-6">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-3">
              <div className="w-9 h-9 rounded-lg bg-[var(--accent-primary)] text-white flex items-center justify-center">
                <Shield size={19} strokeWidth={2.2} />
              </div>
              <span className="text-lg font-bold tracking-tight text-[var(--text-primary)]">SAKSHAM</span>
            </Link>
            <h1 className="heading-2 text-2xl font-bold text-[var(--text-primary)]">Welcome back</h1>
            <p className="text-sm text-[var(--text-secondary)] mt-1">
              Sign in to continue your disaster readiness journey
            </p>
          </div>

          <div className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl p-5 sm:p-6">
            {/* Role Tabs */}
            <div className="flex bg-[var(--bg-subtle)] border border-[var(--border-default)] rounded-lg p-1 mb-6 gap-1">
              {roleTabs.map((tab) => (
                <button
                  key={tab.role}
                  type="button"
                  onClick={() => {
                    setRole(tab.role);
                    setError('');
                    setIdentifier('');
                  }}
                  className={`
                    flex-1 flex items-center justify-center gap-1.5 py-2 rounded-md
                    text-xs font-semibold transition-colors duration-150 min-h-[38px] cursor-pointer
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]
                    ${
                      role === tab.role
                        ? 'bg-[var(--accent-primary)] text-white'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }
                  `}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {role === 'admin' ? (
                <InstitutionSearch
                  value={identifier}
                  onSelect={(inst) => setIdentifier(inst.institution_name)}
                  onQueryChange={setIdentifier}
                />
              ) : (
                <Input
                  label={identifierLabels[role]}
                  placeholder={placeholders[role]}
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  required
                  autoComplete={role === 'student' ? 'username' : 'email'}
                />
              )}

              <div className="relative">
                <Input
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  className="pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-1.5 bottom-[3px] text-[var(--text-muted)] hover:text-[var(--text-primary)] p-2 min-h-[36px] min-w-[36px] flex items-center justify-center cursor-pointer rounded-md"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>

              {error && (
                <div className="bg-[var(--status-danger-soft)] text-[var(--status-danger)] text-xs font-medium p-3 rounded-lg border border-[var(--status-danger-border)] animate-shake">
                  {error}
                </div>
              )}

              <Button type="submit" fullWidth loading={loading} size="lg" className="mt-2">
                Sign In
              </Button>
            </form>

            <div className="mt-6 text-center pt-4 border-t border-[var(--border-default)]">
              <p className="text-xs text-[var(--text-secondary)]">
                Don&apos;t have an account?{' '}
                <Link href="/register" className="text-[var(--accent-primary)] font-semibold hover:underline">
                  Register here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
