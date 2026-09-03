'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Shield, User, BookOpen, Building2, Eye, EyeOff } from 'lucide-react';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import InstitutionSearch from '@/components/InstitutionSearch';

type LoginRole = 'student' | 'teacher' | 'admin';

const roleTabs: { role: LoginRole; label: string; icon: React.ReactNode }[] = [
  { role: 'student', label: 'Student', icon: <User size={16} /> },
  { role: 'teacher', label: 'Teacher', icon: <BookOpen size={16} /> },
  { role: 'admin', label: 'Admin', icon: <Building2 size={16} /> },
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
    <div className="min-h-screen bg-[#080C14] text-slate-100 flex flex-col justify-center px-4 py-8">
      {/* Header */}
      <div className="pb-6 text-center">
        <Link href="/" className="inline-flex items-center gap-2 mb-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-[#4ADE80] shadow-[0_0_12px_rgba(74,222,128,0.3)]">
            <Shield size={20} strokeWidth={2.5} />
          </div>
          <span className="text-xl font-extrabold tracking-wider gradient-text">SAKSHAM</span>
        </Link>
        <h1 className="text-2xl font-black text-white tracking-tight">Welcome back</h1>
        <p className="text-xs text-slate-400 mt-1">Sign in to continue your disaster readiness journey</p>
      </div>

      <div className="max-w-md mx-auto w-full bg-[#121723] border border-white/10 rounded-3xl p-6 shadow-2xl">
        {/* Role Tabs */}
        <div className="flex bg-[#0d121c] border border-white/[0.08] rounded-2xl p-1 mb-6">
          {roleTabs.map((tab) => (
            <button
              key={tab.role}
              onClick={() => { setRole(tab.role); setError(''); setIdentifier(''); }}
              className={`
                flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl
                text-xs font-bold transition-all duration-200 min-h-[42px] cursor-pointer
                ${role === tab.role
                  ? 'bg-[#22C55E] text-slate-950 shadow-[0_0_12px_rgba(34,197,94,0.3)]'
                  : 'text-slate-400 hover:text-white'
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
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-[34px] text-slate-400 hover:text-white p-1 min-h-[40px] min-w-[40px] flex items-center justify-center cursor-pointer"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {error && (
            <div className="bg-rose-500/15 text-rose-300 text-xs p-3 rounded-xl border border-rose-500/30 animate-shake">
              {error}
            </div>
          )}

          <Button type="submit" fullWidth loading={loading} size="lg" className="mt-2">
            Sign In
          </Button>
        </form>

        <div className="mt-6 text-center pt-4 border-t border-white/[0.08]">
          <p className="text-xs text-slate-400">
            Don&apos;t have an account?{' '}
            <Link href="/register" className="text-[#4ADE80] font-bold hover:underline">
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
