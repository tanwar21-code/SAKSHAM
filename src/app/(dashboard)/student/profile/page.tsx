'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Award, BookOpen, Target, Trophy, LogOut, ShieldCheck } from 'lucide-react';
import Card from '@/components/ui/Card';
import CircularProgress from '@/components/ui/CircularProgress';
import Button from '@/components/ui/Button';
import { DefenderBadge, SharpshooterBadge, ChampionBadge, FlameBadge } from '@/components/graphics/BadgeShields';

interface Profile {
  full_name: string;
  email: string;
  roll_number: string;
  institution_name: string;
  class_name: string;
}
interface Readiness {
  knowledge_score: number;
  scenario_score: number;
  quiz_score: number;
  drill_score: number;
  overall_score: number;
  readiness_level: string;
}

export default function StudentProfile() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [readiness, setReadiness] = useState<Readiness | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('/api/student/profile').then((r) => r.json()),
      fetch('/api/student/readiness').then((r) => r.json()),
    ])
      .then(([p, r]) => {
        setProfile(p.profile);
        setReadiness(r.readiness);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
    router.refresh();
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 h-72 skeleton rounded-xl" />
        <div className="lg:col-span-7 h-72 skeleton rounded-xl" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => router.push('/student')}
          className="p-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] min-h-[40px] min-w-[40px] flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Back to dashboard"
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <h1 className="heading-1 text-2xl sm:text-3xl">Profile &amp; Readiness</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-0.5">
            Manage your credentials and review earned readiness milestones
          </p>
        </div>
      </div>

      {/* 12-Col Desktop Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Identity & Details */}
        <div className="lg:col-span-5 space-y-6">
          <Card>
            <div className="flex items-center gap-4 pb-5 mb-5 border-b border-[var(--border-default)]">
              <div className="w-16 h-16 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-primary)]/25 flex items-center justify-center text-[var(--accent-primary)] text-2xl font-bold shrink-0">
                {profile?.full_name ? profile.full_name.charAt(0) : 'A'}
              </div>
              <div className="min-w-0">
                <h2 className="heading-3 truncate">{profile?.full_name || 'Ananya Sharma'}</h2>
                <p className="text-sm text-[var(--text-secondary)] truncate">
                  {profile?.email || 'student@school.edu.in'}
                </p>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between gap-4 py-1.5 border-b border-[var(--border-default)]">
                <span className="text-[var(--text-secondary)]">Roll Number</span>
                <span className="font-mono tabular-nums font-semibold text-[var(--text-primary)]">
                  {profile?.roll_number || '10A-24'}
                </span>
              </div>
              <div className="flex justify-between gap-4 py-1.5 border-b border-[var(--border-default)]">
                <span className="text-[var(--text-secondary)]">Institution</span>
                <span className="font-semibold text-[var(--text-primary)] text-right">
                  {profile?.institution_name || 'St. Jude International School'}
                </span>
              </div>
              <div className="flex justify-between gap-4 py-1.5">
                <span className="text-[var(--text-secondary)]">Class &amp; Section</span>
                <span className="font-semibold text-[var(--text-primary)]">
                  {profile?.class_name || 'Class 10 - A'}
                </span>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[var(--border-default)]">
              <Button
                onClick={handleLogout}
                variant="outline"
                fullWidth
                className="!text-[var(--status-danger)] hover:!bg-[var(--status-danger-soft)] hover:!border-[var(--status-danger-border)]"
              >
                <LogOut size={16} /> Sign Out
              </Button>
            </div>
          </Card>
        </div>

        {/* Right Column: Readiness Breakdown & Earned Badges */}
        <div className="lg:col-span-7 space-y-6">
          {readiness && (
            <Card>
              <h3 className="heading-3 mb-4 flex items-center gap-2">
                <Award size={18} className="text-[var(--accent-primary)]" />
                SAKSHAM Readiness Score
              </h3>
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <div className="shrink-0">
                  <CircularProgress value={readiness.overall_score || 72} size={124} />
                </div>
                <div className="w-full flex-1 grid grid-cols-2 gap-3">
                  {[
                    {
                      label: 'Knowledge',
                      score: readiness.knowledge_score || 75,
                      icon: BookOpen,
                      tone: 'text-[var(--status-info)] bg-[var(--status-info-soft)]',
                    },
                    {
                      label: 'Scenarios',
                      score: readiness.scenario_score || 68,
                      icon: Target,
                      tone: 'text-[var(--accent-primary)] bg-[var(--accent-soft)]',
                    },
                    {
                      label: 'Quizzes',
                      score: readiness.quiz_score || 82,
                      icon: Trophy,
                      tone: 'text-[var(--status-warning)] bg-[var(--status-warning-soft)]',
                    },
                    {
                      label: 'Drills',
                      score: readiness.drill_score || 70,
                      icon: Award,
                      tone: 'text-[var(--status-success)] bg-[var(--status-success-soft)]',
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 bg-[var(--bg-subtle)] border border-[var(--border-default)] rounded-lg px-3.5 py-3"
                    >
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${item.tone}`}>
                        <item.icon size={16} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-[var(--text-secondary)]">{item.label}</p>
                        <p className="text-base font-bold font-mono tabular-nums text-[var(--text-primary)]">
                          {item.score}%
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          )}

          <Card>
            <h3 className="heading-3 mb-4 flex items-center gap-2">
              <ShieldCheck size={18} className="text-[var(--accent-secondary)]" />
              Earned Badges
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              <div className="flex flex-col items-center p-3 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-default)]">
                <DefenderBadge size={44} />
                <span className="text-xs font-semibold text-[var(--text-primary)] mt-2">Defender</span>
                <span className="text-[11px] font-medium text-[var(--accent-primary)] mt-0.5">Unlocked</span>
              </div>
              <div className="flex flex-col items-center p-3 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-default)]">
                <SharpshooterBadge size={44} />
                <span className="text-xs font-semibold text-[var(--text-primary)] mt-2">Target</span>
                <span className="text-[11px] font-medium text-[var(--status-warning)] mt-0.5">Unlocked</span>
              </div>
              <div className="flex flex-col items-center p-3 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-default)]">
                <ChampionBadge size={44} />
                <span className="text-xs font-semibold text-[var(--text-primary)] mt-2">Champion</span>
                <span className="text-[11px] font-medium text-[var(--accent-secondary)] mt-0.5">Unlocked</span>
              </div>
              <div className="flex flex-col items-center p-3 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-default)]">
                <FlameBadge size={44} />
                <span className="text-xs font-semibold text-[var(--text-primary)] mt-2">Streak</span>
                <span className="text-[11px] font-medium text-[var(--status-danger)] mt-0.5">5-Day</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
