'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Menu,
  Bell,
  BookOpen,
  Target,
  Megaphone,
  AlertTriangle,
  ChevronRight,
  ArrowRight,
  LogOut,
  Flame,
  User,
  X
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
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  useEffect(() => {
    fetch('/api/student/dashboard')
      .then(res => res.json())
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
    router.refresh();
  };

  if (loading) {
    return (
      <div className="max-w-lg mx-auto px-4 pt-6 pb-nav">
        {/* Skeleton header */}
        <div className="flex justify-between items-center mb-6">
          <div className="h-6 w-32 rounded-lg skeleton" />
          <div className="flex gap-2">
            <div className="h-10 w-10 rounded-full skeleton" />
            <div className="h-10 w-10 rounded-full skeleton" />
          </div>
        </div>
        <div className="space-y-4">
          <div className="h-44 rounded-3xl skeleton" />
          <div className="h-32 rounded-2xl skeleton" />
          <div className="h-28 rounded-2xl skeleton" />
          <div className="h-36 rounded-2xl skeleton" />
        </div>
      </div>
    );
  }

  const s = data?.summary;
  const studentName = s?.full_name || 'Ananya';
  const readiness = s?.readiness_score ? Math.round(s.readiness_score) : 72;
  const completedModules = s?.completed_modules || 8;
  const quizzesAttempted = (data?.quizCount && data.quizCount > 0) ? data.quizCount : 12;
  const pointsEarned = completedModules * 100 + quizzesAttempted * 15;

  // Primary active module to continue
  const activeModule = data?.recentModules?.[0] || {
    id: 1,
    title: 'Flood Preparedness',
    disaster_name: 'Flood',
    progress_percentage: 60,
  };

  return (
    <div className="max-w-lg mx-auto px-4 pt-4 pb-nav stagger-children">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => setMenuOpen(true)}
          className="p-2 -ml-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
          aria-label="Open Menu"
        >
          <Menu size={24} />
        </button>

        <div className="flex items-center gap-3">
          {/* Notification Bell with Badge */}
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
            aria-label="Notifications"
          >
            <Bell size={21} />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#4ADE80] shadow-[0_0_8px_#4ADE80]" />
          </button>

          {/* User Profile Avatar */}
          <button
            onClick={() => router.push('/student/profile')}
            className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-[#4ADE80]/40 p-0.5 bg-gradient-to-tr from-[#16382b] to-[#2563eb] cursor-pointer hover:scale-105 transition-transform"
            aria-label="Profile"
          >
            <div className="w-full h-full rounded-full bg-[#121723] flex items-center justify-center text-xs font-bold text-white">
              {studentName.charAt(0)}
            </div>
          </button>
        </div>
      </div>

      {/* Greeting */}
      <div className="mb-5">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
          Hi, {studentName}! 👋
        </h1>
        <p className="text-sm text-slate-400 mt-1">Let&apos;s build a safer tomorrow, today.</p>
      </div>

      {/* Signature "Your Progress" Featured Card (Image 1 Forest Green Card) */}
      <div className="progress-card-forest rounded-3xl p-5 mb-5 relative overflow-hidden">
        {/* Subtle decorative glow orb */}
        <div className="absolute -top-12 -right-12 w-36 h-36 rounded-full bg-emerald-500/10 blur-2xl pointer-events-none" />

        <div className="flex items-center justify-between mb-2">
          <p className="text-xs font-semibold text-emerald-200/90 tracking-wide uppercase">Your Progress</p>
        </div>

        <div className="flex items-center gap-4">
          {/* Neon Circular Ring Gauge */}
          <div className="shrink-0">
            <CircularProgress
              value={readiness}
              size={88}
              strokeWidth={7}
              showDetails={false}
              glow={true}
            />
          </div>

          {/* 3 Metric Columns */}
          <div className="flex-1 grid grid-cols-3 gap-2 text-center">
            <div className="flex flex-col items-center">
              <span className="text-xl font-black text-white">{completedModules}</span>
              <span className="text-[10px] leading-tight text-emerald-200/70 mt-0.5">Modules Completed</span>
            </div>
            <div className="flex flex-col items-center border-x border-emerald-500/20 px-1">
              <span className="text-xl font-black text-white">{quizzesAttempted}</span>
              <span className="text-[10px] leading-tight text-emerald-200/70 mt-0.5">Quizzes Attempted</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-xl font-black text-white">{pointsEarned}</span>
              <span className="text-[10px] leading-tight text-emerald-200/70 mt-0.5">Points Earned</span>
            </div>
          </div>
        </div>

        {/* View Details Link */}
        <div className="flex justify-end mt-3 pt-2 border-t border-emerald-500/20">
          <button
            onClick={() => router.push('/student/profile')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-300 hover:text-white transition-colors cursor-pointer"
          >
            <span>View Details</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </div>

      {/* Continue Learning Section (Image 1 Continue Learning Card) */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-2.5">
          <h2 className="text-base font-bold text-white tracking-tight">Continue Learning</h2>
          <button
            onClick={() => router.push('/student/learn')}
            className="text-xs font-semibold text-slate-400 hover:text-[#4ADE80] transition-colors cursor-pointer"
          >
            All Modules
          </button>
        </div>

        <div
          onClick={() => router.push(`/student/learn/${activeModule.id}`)}
          className="bg-[#131825] border border-white/10 rounded-2xl p-3.5 card-interactive cursor-pointer flex items-center gap-3.5"
        >
          {/* Illustrated Thumbnail */}
          <div className="shrink-0">
            {activeModule.disaster_name.toLowerCase().includes('earthquake') ? (
              <EarthquakeIllustration size={76} />
            ) : activeModule.disaster_name.toLowerCase().includes('fire') ? (
              <FireIllustration size={76} />
            ) : (
              <FloodIllustration size={76} />
            )}
          </div>

          {/* Module Information & Progress */}
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-bold text-white truncate">{activeModule.title}</h3>
            <p className="text-xs text-slate-400 mb-2">Module {activeModule.id} of 8</p>

            {/* Gradient Progress Bar & Percentage */}
            <div className="flex items-center gap-2 mb-2.5">
              <div className="flex-1 h-2 bg-white/[0.08] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full gradient-progress transition-all duration-1000"
                  style={{ width: `${activeModule.progress_percentage || 60}%` }}
                />
              </div>
              <span className="text-xs font-bold text-slate-300">{activeModule.progress_percentage || 60}%</span>
            </div>

            {/* "Continue →" Pill Button */}
            <div className="flex justify-end">
              <span className="inline-flex items-center gap-1 px-3.5 py-1 rounded-full bg-[#4ADE80] text-slate-950 text-xs font-bold shadow-[0_0_12px_rgba(74,222,128,0.4)]">
                <span>Continue</span>
                <ArrowRight size={12} strokeWidth={2.5} />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions (4 Squircle Tiles Grid matching Image 1) */}
      <div className="mb-5">
        <h2 className="text-base font-bold text-white tracking-tight mb-2.5">Quick Actions</h2>
        <div className="grid grid-cols-4 gap-2.5">
          {/* 1: Take Quiz */}
          <button
            onClick={() => router.push('/student/practice?tab=quiz')}
            className="flex flex-col items-center justify-center p-3 rounded-2xl bg-[#131825] border border-white/[0.07] hover:border-sky-500/40 hover:bg-[#161d2d] transition-all cursor-pointer card-interactive min-h-[88px]"
          >
            <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-500/25 flex items-center justify-center text-sky-400 mb-1.5 shadow-[0_0_12px_rgba(56,189,248,0.2)]">
              <BookOpen size={19} strokeWidth={2.2} />
            </div>
            <span className="text-[11px] font-medium text-slate-300 text-center leading-tight">Take Quiz</span>
          </button>

          {/* 2: Practice Drill */}
          <button
            onClick={() => router.push('/student/practice?tab=scenario')}
            className="flex flex-col items-center justify-center p-3 rounded-2xl bg-[#131825] border border-white/[0.07] hover:border-purple-500/40 hover:bg-[#161d2d] transition-all cursor-pointer card-interactive min-h-[88px]"
          >
            <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-500/25 flex items-center justify-center text-purple-400 mb-1.5 shadow-[0_0_12px_rgba(168,85,247,0.2)]">
              <Target size={19} strokeWidth={2.2} />
            </div>
            <span className="text-[11px] font-medium text-slate-300 text-center leading-tight">Practice Drill</span>
          </button>

          {/* 3: Report Incident */}
          <button
            onClick={() => router.push('/emergency')}
            className="flex flex-col items-center justify-center p-3 rounded-2xl bg-[#131825] border border-white/[0.07] hover:border-amber-500/40 hover:bg-[#161d2d] transition-all cursor-pointer card-interactive min-h-[88px]"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/25 flex items-center justify-center text-amber-400 mb-1.5 shadow-[0_0_12px_rgba(245,158,11,0.2)]">
              <Megaphone size={19} strokeWidth={2.2} />
            </div>
            <span className="text-[11px] font-medium text-slate-300 text-center leading-tight">Report incident</span>
          </button>

          {/* 4: Emergency */}
          <button
            onClick={() => router.push('/emergency')}
            className="flex flex-col items-center justify-center p-3 rounded-2xl bg-[#1f1317] border border-rose-500/30 hover:border-rose-500/60 hover:bg-[#27151a] transition-all cursor-pointer card-interactive min-h-[88px]"
          >
            <div className="w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-500/35 flex items-center justify-center text-rose-400 mb-1.5 shadow-[0_0_14px_rgba(244,63,94,0.3)] animate-pulse">
              <AlertTriangle size={19} strokeWidth={2.2} />
            </div>
            <span className="text-[11px] font-semibold text-rose-300 text-center leading-tight">Emergency</span>
          </button>
        </div>
      </div>

      {/* Recent Badges Section (Image 1 Recent Badges) */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-2.5">
          <h2 className="text-base font-bold text-white tracking-tight">Recent Badges</h2>
          <button
            onClick={() => router.push('/student/profile')}
            className="text-xs font-semibold text-slate-400 hover:text-[#4ADE80] flex items-center gap-0.5 transition-colors cursor-pointer"
          >
            <span>View All</span>
            <ChevronRight size={14} />
          </button>
        </div>

        {/* Luminous Badge Shields Row */}
        <div className="bg-[#131825] border border-white/[0.08] rounded-2xl p-4 flex items-center justify-around gap-2">
          <div className="flex flex-col items-center cursor-pointer hover:scale-105 transition-transform" title="Disaster Defender Badge">
            <DefenderBadge size={46} />
            <span className="text-[10px] font-medium text-slate-400 mt-1.5">Defender</span>
          </div>
          <div className="flex flex-col items-center cursor-pointer hover:scale-105 transition-transform" title="Sharpshooter Badge">
            <SharpshooterBadge size={46} />
            <span className="text-[10px] font-medium text-slate-400 mt-1.5">Target</span>
          </div>
          <div className="flex flex-col items-center cursor-pointer hover:scale-105 transition-transform" title="Champion Star Badge">
            <ChampionBadge size={46} />
            <span className="text-[10px] font-medium text-slate-400 mt-1.5">Champion</span>
          </div>
          <div className="flex flex-col items-center cursor-pointer hover:scale-105 transition-transform" title="Streak Master Badge">
            <FlameBadge size={46} />
            <span className="text-[10px] font-medium text-slate-400 mt-1.5">Streak</span>
          </div>
        </div>
      </div>

      {/* Areas to Improve */}
      {data && data.weakAreas && data.weakAreas.length > 0 && (
        <Card className="mb-5">
          <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
            <Flame size={16} className="text-amber-400" />
            Recommended Practice
          </h3>
          <div className="space-y-2">
            {data.weakAreas.map((area, i) => (
              <div key={i} className="flex items-center gap-3 bg-[#181f30] border border-white/[0.06] rounded-xl px-3 py-2.5">
                <AlertTriangle size={15} className="text-amber-400 shrink-0" />
                <span className="text-xs text-slate-200 flex-1">{area.area}</span>
                <span className="text-xs font-bold text-amber-400">{Math.round(area.avg_score)}%</span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Hamburger Menu Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setMenuOpen(false)} />
          <div className="relative w-72 max-w-[80vw] bg-[#0f1420] border-r border-white/10 h-full p-5 flex flex-col justify-between animate-fade-in text-white shadow-2xl">
            <div>
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#22C55E] to-[#38BDF8] flex items-center justify-center text-slate-950 font-bold text-sm">
                    {studentName.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{studentName}</p>
                    <p className="text-[11px] text-slate-400">Student Account</p>
                  </div>
                </div>
                <button onClick={() => setMenuOpen(false)} className="p-1 rounded-lg text-slate-400 hover:text-white">
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-1">
                <button
                  onClick={() => { setMenuOpen(false); router.push('/student'); }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-white/[0.06] text-left text-[#4ADE80]"
                >
                  <BookOpen size={18} /> Dashboard
                </button>
                <button
                  onClick={() => { setMenuOpen(false); router.push('/student/learn'); }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-white/[0.06] text-left text-slate-300"
                >
                  <BookOpen size={18} /> Learning Modules
                </button>
                <button
                  onClick={() => { setMenuOpen(false); router.push('/student/practice'); }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-white/[0.06] text-left text-slate-300"
                >
                  <Target size={18} /> Drills & Practice
                </button>
                <button
                  onClick={() => { setMenuOpen(false); router.push('/student/profile'); }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-white/[0.06] text-left text-slate-300"
                >
                  <User size={18} /> My Profile & Badges
                </button>
                <button
                  onClick={() => { setMenuOpen(false); router.push('/emergency'); }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-rose-500/10 text-left text-rose-400"
                >
                  <AlertTriangle size={18} /> Emergency Mode
                </button>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors w-full cursor-pointer"
            >
              <LogOut size={18} /> Sign Out
            </button>
          </div>
        </div>
      )}

      {/* Notifications Drawer */}
      {notifOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setNotifOpen(false)} />
          <div className="relative w-full max-w-sm bg-[#111624] border border-white/10 rounded-2xl p-4 shadow-2xl text-white animate-fade-in-up">
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/10">
              <h3 className="text-sm font-bold flex items-center gap-2">
                <Bell size={16} className="text-[#4ADE80]" /> Notifications
              </h3>
              <button onClick={() => setNotifOpen(false)} className="text-slate-400 hover:text-white">
                <X size={18} />
              </button>
            </div>
            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06]">
                <p className="font-semibold text-white">Upcoming Earthquake Drill</p>
                <p className="text-slate-400 mt-0.5">School-wide practice scheduled for Friday 10:00 AM.</p>
              </div>
              <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06]">
                <p className="font-semibold text-white">Flood Preparedness Module Active</p>
                <p className="text-slate-400 mt-0.5">You are 60% through your module. Complete it to earn points!</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
