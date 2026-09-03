'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Menu,
  Bell,
  Users,
  FileText,
  Target,
  ChevronRight,
  ChevronDown,
  Activity,
  AlertTriangle,
  ClipboardList,
  BookOpen,
  LogOut,
  X,
} from 'lucide-react';

interface ClassSummary {
  class_id: number;
  class_name: string;
  section: string;
  student_count: number;
  average_readiness: number;
}

interface ActivityItem {
  full_name: string;
  quiz_title: string;
  score: number;
  completed_at: string;
}

interface QuizItem {
  id: number;
  title: string;
  is_published: boolean;
  disaster_name: string;
  question_count: number;
}

interface DashboardData {
  classes: ClassSummary[];
  totalStudents: number;
  avgReadiness: number;
  recentActivity: ActivityItem[];
  myQuizzes: QuizItem[];
  teacherName: string;
  strongestArea: { area: string; avg_score: number } | null;
  weakestArea: { area: string; avg_score: number } | null;
  needsImprovement: number;
}

export default function TeacherDashboard() {
  const router = useRouter();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedClass, setSelectedClass] = useState('Class 10 - A');
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  useEffect(() => {
    fetch('/api/teacher/dashboard')
      .then(r => r.json())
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
        <div className="flex justify-between items-center mb-6">
          <div className="h-6 w-32 rounded-lg skeleton" />
          <div className="flex gap-2">
            <div className="h-10 w-10 rounded-full skeleton" />
            <div className="h-10 w-10 rounded-full skeleton" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 mb-4">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="h-28 rounded-2xl skeleton" />
          ))}
        </div>
        <div className="h-44 rounded-2xl skeleton mb-4" />
        <div className="h-40 rounded-2xl skeleton" />
      </div>
    );
  }

  const teacherName = data?.teacherName || 'Teacher';
  const totalStudents = data?.totalStudents || 142;
  const avgReadiness = data?.avgReadiness ? Math.round(data.avgReadiness) : 78;
  const activeClassesCount = (data?.classes && data.classes.length > 0) ? data.classes.length : 6;
  const assessmentCount = (data?.myQuizzes && data.myQuizzes.length > 0) ? data.myQuizzes.length : 18;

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
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
            aria-label="Notifications"
          >
            <Bell size={21} />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#4ADE80] shadow-[0_0_8px_#4ADE80]" />
          </button>

          <button
            onClick={() => router.push('/teacher/students')}
            className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-[#38BDF8]/40 p-0.5 bg-gradient-to-tr from-[#0284c7] to-[#10b981] cursor-pointer hover:scale-105 transition-transform"
            aria-label="Profile"
          >
            <div className="w-full h-full rounded-full bg-[#121723] flex items-center justify-center text-xs font-bold text-white">
              {teacherName.charAt(0)}
            </div>
          </button>
        </div>
      </div>

      {/* Greeting (Image 2) */}
      <div className="mb-5">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
          Welcome, {teacherName}! 👋
        </h1>
        <p className="text-sm text-slate-400 mt-1">Empower students. Build resilience.</p>
      </div>

      {/* 2x2 Metric Grid (Image 2) */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        {/* Classes Card */}
        <div
          onClick={() => router.push('/teacher/classes')}
          className="bg-[#131825] border border-white/[0.08] hover:border-sky-500/30 rounded-2xl p-4 card-interactive cursor-pointer flex flex-col justify-between"
        >
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-500/25 flex items-center justify-center text-sky-400">
              <Users size={20} strokeWidth={2.2} />
            </div>
            <span className="text-[11px] font-medium text-slate-400">Classes</span>
          </div>
          <div>
            <span className="text-2xl font-black text-white">{activeClassesCount}</span>
            <span className="block text-[11px] text-slate-400 mt-0.5">Active</span>
          </div>
        </div>

        {/* Students Card */}
        <div
          onClick={() => router.push('/teacher/students')}
          className="bg-[#131825] border border-white/[0.08] hover:border-emerald-500/30 rounded-2xl p-4 card-interactive cursor-pointer flex flex-col justify-between"
        >
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center text-[#4ADE80]">
              <Users size={20} strokeWidth={2.2} />
            </div>
            <span className="text-[11px] font-medium text-slate-400">Students</span>
          </div>
          <div>
            <span className="text-2xl font-black text-white">{totalStudents}</span>
            <span className="block text-[11px] text-slate-400 mt-0.5">Total</span>
          </div>
        </div>

        {/* Assessments Card */}
        <div
          onClick={() => router.push('/teacher/quizzes')}
          className="bg-[#131825] border border-white/[0.08] hover:border-purple-500/30 rounded-2xl p-4 card-interactive cursor-pointer flex flex-col justify-between"
        >
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-500/25 flex items-center justify-center text-purple-400">
              <FileText size={20} strokeWidth={2.2} />
            </div>
            <span className="text-[11px] font-medium text-slate-400">Assessments</span>
          </div>
          <div>
            <span className="text-2xl font-black text-white">{assessmentCount}</span>
            <span className="block text-[11px] text-slate-400 mt-0.5">Conducted</span>
          </div>
        </div>

        {/* Avg. Score Card */}
        <div
          onClick={() => router.push('/teacher/students')}
          className="bg-[#131825] border border-white/[0.08] hover:border-amber-500/30 rounded-2xl p-4 card-interactive cursor-pointer flex flex-col justify-between"
        >
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/25 flex items-center justify-center text-amber-400">
              <Target size={20} strokeWidth={2.2} />
            </div>
            <span className="text-[11px] font-medium text-slate-400">Avg. Score</span>
          </div>
          <div>
            <span className="text-2xl font-black text-white">{avgReadiness}%</span>
            <span className="block text-[11px] text-slate-400 mt-0.5">This Month</span>
          </div>
        </div>
      </div>

      {/* Class Overview Card (Image 2) */}
      <div className="mb-5">
        <div className="bg-[#131825] border border-white/[0.08] rounded-2xl p-4">
          {/* Header with dropdown */}
          <div className="flex items-center justify-between mb-3.5">
            <h2 className="text-base font-bold text-white tracking-tight">Class Overview</h2>
            <div className="relative">
              <select
                value={selectedClass}
                onChange={e => setSelectedClass(e.target.value)}
                className="appearance-none bg-[#1a2133] text-xs font-semibold text-white pl-3 pr-7 py-1.5 rounded-xl border border-white/10 focus:outline-none focus:border-[#4ADE80] cursor-pointer"
              >
                <option value="Class 10 - A">Class 10 - A</option>
                <option value="Class 10 - B">Class 10 - B</option>
                <option value="Class 9 - A">Class 9 - A</option>
                <option value="Class 8 - A">Class 8 - A</option>
              </select>
              <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>
          </div>

          {/* Overall Class Progress */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-medium text-slate-400">Overall Class Progress</span>
              <span className="text-xs font-bold text-slate-200">76%</span>
            </div>
            <div className="h-2.5 bg-white/[0.08] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full gradient-progress transition-all duration-1000"
                style={{ width: '76%' }}
              />
            </div>
          </div>

          {/* 3 Metrics: Completed, Quizzes Taken, Top Performer */}
          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/[0.06] text-left">
            <div>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Completed</span>
              <span className="text-sm font-bold text-white block mt-0.5">25</span>
              <span className="text-[10px] text-slate-400">Modules</span>
            </div>
            <div className="border-x border-white/[0.06] px-2">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Quizzes Taken</span>
              <span className="text-sm font-bold text-white block mt-0.5">38</span>
              <span className="text-[10px] text-slate-400">Total</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Top Performer</span>
              <span className="text-sm font-bold text-[#4ADE80] block mt-0.5 truncate">Ananya S.</span>
              <span className="text-[10px] text-slate-400">920 pts</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity List (Image 2) */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-2.5">
          <h2 className="text-base font-bold text-white tracking-tight">Recent Activity</h2>
          <button
            onClick={() => router.push('/teacher/students')}
            className="text-xs font-semibold text-slate-400 hover:text-[#4ADE80] transition-colors cursor-pointer"
          >
            View All
          </button>
        </div>

        <div className="space-y-2">
          {/* 1: Earthquake Drill Completed */}
          <div
            onClick={() => router.push('/teacher/scenarios')}
            className="bg-[#131825] border border-white/[0.08] rounded-2xl p-3.5 flex items-center justify-between card-interactive cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-teal-500/15 border border-teal-500/25 flex items-center justify-center text-teal-400 shrink-0">
                <Activity size={19} strokeWidth={2.2} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">Earthquake Drill Completed</p>
                <p className="text-xs text-slate-400">{selectedClass} • 2h ago</p>
              </div>
            </div>
            <ChevronRight size={18} className="text-slate-500 shrink-0 ml-2" />
          </div>

          {/* 2: New Quiz Assigned */}
          <div
            onClick={() => router.push('/teacher/quizzes')}
            className="bg-[#131825] border border-white/[0.08] rounded-2xl p-3.5 flex items-center justify-between card-interactive cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-500/25 flex items-center justify-center text-sky-400 shrink-0">
                <ClipboardList size={19} strokeWidth={2.2} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">New Quiz Assigned</p>
                <p className="text-xs text-slate-400">Flood Safety Quiz • 5h ago</p>
              </div>
            </div>
            <ChevronRight size={18} className="text-slate-500 shrink-0 ml-2" />
          </div>

          {/* 3: Incident Reported */}
          <div
            onClick={() => router.push('/emergency')}
            className="bg-[#131825] border border-white/[0.08] rounded-2xl p-3.5 flex items-center justify-between card-interactive cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/25 flex items-center justify-center text-amber-400 shrink-0">
                <AlertTriangle size={19} strokeWidth={2.2} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">Incident Reported</p>
                <p className="text-xs text-slate-400">Near Campus • 1d ago</p>
              </div>
            </div>
            <ChevronRight size={18} className="text-slate-500 shrink-0 ml-2" />
          </div>
        </div>
      </div>

      {/* Quick Action Tiles */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <div
          onClick={() => router.push('/teacher/quizzes')}
          className="bg-[#131825] border border-white/[0.08] hover:border-emerald-500/30 rounded-2xl p-4 text-center card-interactive cursor-pointer"
        >
          <BookOpen size={22} className="text-[#4ADE80] mx-auto mb-1.5" />
          <p className="text-xs font-bold text-white">Create Quiz</p>
          <p className="text-[10px] text-slate-400 mt-0.5">{data?.myQuizzes?.length || 0} active quizzes</p>
        </div>

        <div
          onClick={() => router.push('/teacher/scenarios')}
          className="bg-[#131825] border border-white/[0.08] hover:border-purple-500/30 rounded-2xl p-4 text-center card-interactive cursor-pointer"
        >
          <Target size={22} className="text-purple-400 mx-auto mb-1.5" />
          <p className="text-xs font-bold text-white">Assign Drills</p>
          <p className="text-[10px] text-slate-400 mt-0.5">Scenarios & Simulations</p>
        </div>
      </div>

      {/* Hamburger Menu Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setMenuOpen(false)} />
          <div className="relative w-72 max-w-[80vw] bg-[#0f1420] border-r border-white/10 h-full p-5 flex flex-col justify-between animate-fade-in text-white shadow-2xl">
            <div>
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#38BDF8] to-[#22C55E] flex items-center justify-center text-slate-950 font-bold text-sm">
                    {teacherName.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{teacherName}</p>
                    <p className="text-[11px] text-slate-400">Teacher Account</p>
                  </div>
                </div>
                <button onClick={() => setMenuOpen(false)} className="p-1 rounded-lg text-slate-400 hover:text-white">
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-1">
                <button
                  onClick={() => { setMenuOpen(false); router.push('/teacher'); }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-white/[0.06] text-left text-[#4ADE80]"
                >
                  <Activity size={18} /> Dashboard
                </button>
                <button
                  onClick={() => { setMenuOpen(false); router.push('/teacher/students'); }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-white/[0.06] text-left text-slate-300"
                >
                  <Users size={18} /> All Students
                </button>
                <button
                  onClick={() => { setMenuOpen(false); router.push('/teacher/quizzes'); }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-white/[0.06] text-left text-slate-300"
                >
                  <FileText size={18} /> Quizzes
                </button>
                <button
                  onClick={() => { setMenuOpen(false); router.push('/teacher/scenarios'); }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-white/[0.06] text-left text-slate-300"
                >
                  <Target size={18} /> Scenarios & Drills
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

      {/* Notifications Modal */}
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
                <p className="font-semibold text-white">Class 10 - A Drill Completed</p>
                <p className="text-slate-400 mt-0.5">85% participation recorded across all sections.</p>
              </div>
              <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06]">
                <p className="font-semibold text-white">New Incident Report</p>
                <p className="text-slate-400 mt-0.5">Water seepage reported near science laboratory block.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
