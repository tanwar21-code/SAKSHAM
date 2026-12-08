'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Bell,
  BookOpen,
  Target,
  Megaphone,
  AlertTriangle,
  ChevronRight,
  ArrowRight,
  Flame,
  X,
} from 'lucide-react';
import CircularProgress from '@/components/ui/CircularProgress';
import Card from '@/components/ui/Card';
import { FloodIllustration, EarthquakeIllustration, FireIllustration } from '@/components/graphics/DisasterGraphics';
import { DefenderBadge, SharpshooterBadge, ChampionBadge, FlameBadge } from '@/components/graphics/BadgeShields';

interface DashboardData {
  summary: {
    full_name: string;
    readiness_score: number;
    knowledge_score: number;
    scenario_score: number;
    quiz_score: number;
    drill_score: number;
    readiness_level: string;
    total_modules: number;
    completed_modules: number;
    quizzes_completed: number;
    scenarios_completed: number;
  };
  recentModules: Array<{
    id: number;
    title: string;
    disaster_name: string;
    icon: string;
    progress_percentage: number | null;
    completed: boolean;
  }>;
  weakAreas: Array<{ area: string; avg_score: number }>;
  quizCount: number;
  drillCount: number;
  scenarioCount: number;
}

export default function StudentDashboard() {
  const router = useRouter();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [notifOpen, setNotifOpen] = useState(false);

  useEffect(() => {
    fetch('/api/student/dashboard')
      .then((res) => res.json())
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div className="space-y-2">
            <div className="h-8 w-52 rounded-lg skeleton" />
            <div className="h-4 w-72 rounded-lg skeleton" />
          </div>
          <div className="flex gap-2">
            <div className="h-10 w-10 rounded-lg skeleton" />
            <div className="h-10 w-10 rounded-full skeleton" />
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-6">
            <div className="h-44 rounded-xl skeleton" />
            <div className="h-36 rounded-xl skeleton" />
          </div>
          <div className="lg:col-span-4 space-y-6">
            <div className="h-44 rounded-xl skeleton" />
            <div className="h-36 rounded-xl skeleton" />
          </div>
        </div>
      </div>
    );
  }

  const s = data?.summary;
  const studentName = s?.full_name || 'Ananya';
  const readiness = s?.readiness_score ? Math.round(s.readiness_score) : 72;
  const completedModules = s?.completed_modules || 8;
  const quizzesAttempted = data?.quizCount && data.quizCount > 0 ? data.quizCount : 12;
  const pointsEarned = completedModules * 100 + quizzesAttempted * 15;

  const activeModule = data?.recentModules?.[0] || {
    id: 1,
    title: 'Flood Preparedness',
    disaster_name: 'Flood',
    progress_percentage: 60,
  };

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Page Header */}
      <div className="flex items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="heading-1">Hi, {studentName}</h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-1">
            Let&apos;s build a safer tomorrow, today.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative p-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center cursor-pointer"
            aria-label="Notifications"
          >
            <Bell size={18} />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[var(--accent-primary)]" />
          </button>

          <button
            type="button"
            onClick={() => router.push('/student/profile')}
            className="w-10 h-10 rounded-full border border-[var(--border-default)] bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center text-sm font-bold cursor-pointer hover:border-[var(--accent-primary)] transition-colors"
            aria-label="Profile"
          >
            {studentName.charAt(0)}
          </button>
        </div>
      </div>

      {/* Main 12-Column Responsive Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Primary Column (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Your Progress Hero Card */}
          <section className="readiness-hero-card rounded-xl p-5 lg:p-6">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-[var(--border-default)]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Your Progress
                </p>
                <h2 className="heading-3 mt-0.5">Readiness Overview</h2>
              </div>
              <button
                type="button"
                onClick={() => router.push('/student/profile')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-primary)] hover:text-[var(--accent-primary-hover)] transition-colors cursor-pointer"
              >
                <span>View Details</span>
                <ArrowRight size={14} />
              </button>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="shrink-0">
                <CircularProgress value={readiness} size={104} strokeWidth={8} showDetails={false} />
              </div>

              <div className="w-full flex-1 grid grid-cols-3 gap-3 sm:gap-4">
                <div className="rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-default)] p-3 sm:p-4 text-center">
                  <span className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-[var(--text-primary)] block">
                    {completedModules}
                  </span>
                  <span className="text-xs text-[var(--text-secondary)] mt-1 block">
                    Modules Done
                  </span>
                </div>
                <div className="rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-default)] p-3 sm:p-4 text-center">
                  <span className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-[var(--text-primary)] block">
                    {quizzesAttempted}
                  </span>
                  <span className="text-xs text-[var(--text-secondary)] mt-1 block">
                    Quizzes Taken
                  </span>
                </div>
                <div className="rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-default)] p-3 sm:p-4 text-center">
                  <span className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-[var(--accent-primary)] block">
                    {pointsEarned}
                  </span>
                  <span className="text-xs text-[var(--text-secondary)] mt-1 block">
                    Points Earned
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Continue Learning */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="heading-3">Continue Learning</h2>
              <button
                type="button"
                onClick={() => router.push('/student/learn')}
                className="text-xs font-semibold text-[var(--accent-primary)] hover:text-[var(--accent-primary-hover)] transition-colors cursor-pointer"
              >
                All Modules
              </button>
            </div>

            <Card
              onClick={() => router.push(`/student/learn/${activeModule.id}`)}
              interactive
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
              <div className="shrink-0">
                {activeModule.disaster_name.toLowerCase().includes('earthquake') ? (
                  <EarthquakeIllustration size={76} />
                ) : activeModule.disaster_name.toLowerCase().includes('fire') ? (
                  <FireIllustration size={76} />
                ) : (
                  <FloodIllustration size={76} />
                )}
              </div>

              <div className="flex-1 min-w-0 w-full">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <h3 className="text-base font-semibold text-[var(--text-primary)] truncate">
                    {activeModule.title}
                  </h3>
                  <span className="text-xs font-mono tabular-nums font-semibold text-[var(--text-secondary)] shrink-0">
                    {activeModule.progress_percentage || 60}%
                  </span>
                </div>
                <p className="text-xs text-[var(--text-secondary)] mb-3">
                  Module {activeModule.id} of {s?.total_modules || 8} · {activeModule.disaster_name}
                </p>

                <div className="flex items-center gap-4">
                  <div className="flex-1 h-2 bg-[var(--bg-subtle)] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full brand-progress transition-all duration-500"
                      style={{ width: `${activeModule.progress_percentage || 60}%` }}
                    />
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[var(--accent-primary)] text-white text-xs font-semibold shrink-0">
                    <span>Continue</span>
                    <ArrowRight size={13} />
                  </span>
                </div>
              </div>
            </Card>
          </section>

          {/* Areas to Improve */}
          {data && data.weakAreas && data.weakAreas.length > 0 && (
            <Card>
              <h3 className="heading-3 mb-3 flex items-center gap-2">
                <Flame size={17} className="text-[var(--status-warning)]" />
                Recommended Practice
              </h3>
              <div className="space-y-2.5">
                {data.weakAreas.map((area, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 bg-[var(--bg-subtle)] border border-[var(--border-default)] rounded-lg px-3.5 py-2.5"
                  >
                    <AlertTriangle size={15} className="text-[var(--status-warning)] shrink-0" />
                    <span className="text-sm text-[var(--text-primary)] flex-1">{area.area}</span>
                    <span className="text-xs font-mono tabular-nums font-semibold text-[var(--status-warning)]">
                      {Math.round(area.avg_score)}%
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>

        {/* Secondary Column (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Quick Actions */}
          <section>
            <h2 className="heading-3 mb-3">Quick Actions</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => router.push('/student/practice?tab=quiz')}
                className="flex flex-col items-start justify-between p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-default)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]/50 transition-colors cursor-pointer min-h-[96px] text-left"
              >
                <div className="w-9 h-9 rounded-lg bg-[var(--status-info-soft)] text-[var(--status-info)] flex items-center justify-center mb-2">
                  <BookOpen size={18} />
                </div>
                <span className="text-xs font-semibold text-[var(--text-primary)]">Take Quiz</span>
              </button>

              <button
                type="button"
                onClick={() => router.push('/student/practice?tab=scenario')}
                className="flex flex-col items-start justify-between p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-default)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]/50 transition-colors cursor-pointer min-h-[96px] text-left"
              >
                <div className="w-9 h-9 rounded-lg bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center mb-2">
                  <Target size={18} />
                </div>
                <span className="text-xs font-semibold text-[var(--text-primary)]">Practice Drill</span>
              </button>

              <button
                type="button"
                onClick={() => router.push('/emergency')}
                className="flex flex-col items-start justify-between p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-default)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]/50 transition-colors cursor-pointer min-h-[96px] text-left"
              >
                <div className="w-9 h-9 rounded-lg bg-[var(--status-warning-soft)] text-[var(--status-warning)] flex items-center justify-center mb-2">
                  <Megaphone size={18} />
                </div>
                <span className="text-xs font-semibold text-[var(--text-primary)]">Report Incident</span>
              </button>

              <button
                type="button"
                onClick={() => router.push('/emergency')}
                className="flex flex-col items-start justify-between p-4 rounded-xl bg-[var(--status-danger-soft)] border border-[var(--status-danger-border)] hover:opacity-90 transition-opacity cursor-pointer min-h-[96px] text-left"
              >
                <div className="w-9 h-9 rounded-lg bg-[var(--status-danger)] text-white flex items-center justify-center mb-2">
                  <AlertTriangle size={18} />
                </div>
                <span className="text-xs font-semibold text-[var(--status-danger)]">Emergency</span>
              </button>
            </div>
          </section>

          {/* Recent Badges */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="heading-3">Recent Badges</h2>
              <button
                type="button"
                onClick={() => router.push('/student/profile')}
                className="text-xs font-semibold text-[var(--accent-primary)] hover:text-[var(--accent-primary-hover)] flex items-center gap-0.5 transition-colors cursor-pointer"
              >
                <span>View All</span>
                <ChevronRight size={14} />
              </button>
            </div>

            <div className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl p-4 lg:p-5 grid grid-cols-4 lg:grid-cols-2 gap-3 place-items-center">
              <div className="flex flex-col items-center text-center" title="Disaster Defender Badge">
                <DefenderBadge size={44} />
                <span className="text-xs font-medium text-[var(--text-secondary)] mt-1.5">Defender</span>
              </div>
              <div className="flex flex-col items-center text-center" title="Sharpshooter Badge">
                <SharpshooterBadge size={44} />
                <span className="text-xs font-medium text-[var(--text-secondary)] mt-1.5">Target</span>
              </div>
              <div className="flex flex-col items-center text-center" title="Champion Star Badge">
                <ChampionBadge size={44} />
                <span className="text-xs font-medium text-[var(--text-secondary)] mt-1.5">Champion</span>
              </div>
              <div className="flex flex-col items-center text-center" title="Streak Master Badge">
                <FlameBadge size={44} />
                <span className="text-xs font-medium text-[var(--text-secondary)] mt-1.5">Streak</span>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Notifications Modal */}
      {notifOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-stone-950/45 backdrop-blur-[2px]"
            onClick={() => setNotifOpen(false)}
          />
          <div className="relative w-full max-w-sm bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-2xl p-5 shadow-[var(--shadow-floating)] animate-fade-in">
            <div className="flex items-center justify-between mb-3 pb-3 border-b border-[var(--border-default)]">
              <h3 className="text-sm font-semibold flex items-center gap-2 text-[var(--text-primary)]">
                <Bell size={16} className="text-[var(--accent-primary)]" />
                Notifications
              </h3>
              <button
                type="button"
                onClick={() => setNotifOpen(false)}
                className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] cursor-pointer"
                aria-label="Close notifications"
              >
                <X size={16} />
              </button>
            </div>
            <div className="space-y-2.5 text-xs">
              <div className="p-3 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-default)]">
                <p className="font-semibold text-[var(--text-primary)]">Upcoming Earthquake Drill</p>
                <p className="text-[var(--text-secondary)] mt-0.5">
                  School-wide practice scheduled for Friday 10:00 AM.
                </p>
              </div>
              <div className="p-3 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-default)]">
                <p className="font-semibold text-[var(--text-primary)]">
                  Flood Preparedness Module Active
                </p>
                <p className="text-[var(--text-secondary)] mt-0.5">
                  You are 60% through your module. Complete it to earn points!
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
