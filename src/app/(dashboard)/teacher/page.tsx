'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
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
  X,
} from 'lucide-react';
import Card from '@/components/ui/Card';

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
  const [notifOpen, setNotifOpen] = useState(false);

  useEffect(() => {
    fetch('/api/teacher/dashboard')
      .then((r) => r.json())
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
            <div className="h-4 w-64 rounded-lg skeleton" />
          </div>
          <div className="h-10 w-20 rounded-lg skeleton" />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-28 rounded-xl skeleton" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 h-56 rounded-xl skeleton" />
          <div className="lg:col-span-5 h-56 rounded-xl skeleton" />
        </div>
      </div>
    );
  }

  const teacherName = data?.teacherName || 'Teacher';
  const totalStudents = data?.totalStudents || 142;
  const avgReadiness = data?.avgReadiness ? Math.round(data.avgReadiness) : 78;
  const activeClassesCount = data?.classes && data.classes.length > 0 ? data.classes.length : 6;
  const assessmentCount = data?.myQuizzes && data.myQuizzes.length > 0 ? data.myQuizzes.length : 18;

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Header */}
      <div className="flex items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="heading-1">Welcome, {teacherName}</h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-1">
            Empower students. Build institutional resilience.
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
            onClick={() => router.push('/teacher/students')}
            className="w-10 h-10 rounded-full border border-[var(--border-default)] bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center text-sm font-bold cursor-pointer hover:border-[var(--accent-primary)] transition-colors"
            aria-label="Students Roster"
          >
            {teacherName.charAt(0)}
          </button>
        </div>
      </div>

      {/* 4-Column Metric Grid on Desktop */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <Card onClick={() => router.push('/teacher/classes')} interactive>
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-lg bg-[var(--status-info-soft)] text-[var(--status-info)] flex items-center justify-center">
              <Users size={19} />
            </div>
            <span className="text-xs font-medium text-[var(--text-secondary)]">Classes</span>
          </div>
          <span className="text-2xl font-bold font-mono tabular-nums text-[var(--text-primary)] block">
            {activeClassesCount}
          </span>
          <span className="block text-xs text-[var(--text-muted)] mt-0.5">Active</span>
        </Card>

        <Card onClick={() => router.push('/teacher/students')} interactive>
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-lg bg-[var(--status-success-soft)] text-[var(--status-success)] flex items-center justify-center">
              <Users size={19} />
            </div>
            <span className="text-xs font-medium text-[var(--text-secondary)]">Students</span>
          </div>
          <span className="text-2xl font-bold font-mono tabular-nums text-[var(--text-primary)] block">
            {totalStudents}
          </span>
          <span className="block text-xs text-[var(--text-muted)] mt-0.5">Total Enrolled</span>
        </Card>

        <Card onClick={() => router.push('/teacher/quizzes')} interactive>
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-lg bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center">
              <FileText size={19} />
            </div>
            <span className="text-xs font-medium text-[var(--text-secondary)]">Assessments</span>
          </div>
          <span className="text-2xl font-bold font-mono tabular-nums text-[var(--text-primary)] block">
            {assessmentCount}
          </span>
          <span className="block text-xs text-[var(--text-muted)] mt-0.5">Conducted</span>
        </Card>

        <Card onClick={() => router.push('/teacher/students')} interactive>
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-lg bg-[var(--status-warning-soft)] text-[var(--status-warning)] flex items-center justify-center">
              <Target size={19} />
            </div>
            <span className="text-xs font-medium text-[var(--text-secondary)]">Avg. Score</span>
          </div>
          <span className="text-2xl font-bold font-mono tabular-nums text-[var(--text-primary)] block">
            {avgReadiness}%
          </span>
          <span className="block text-xs text-[var(--text-muted)] mt-0.5">This Month</span>
        </Card>
      </div>

      {/* 12-Col Desktop Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 7 Columns: Class Overview & Quick Actions */}
        <div className="lg:col-span-7 space-y-6">
          <Card>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <h2 className="heading-3">Class Overview</h2>
              <div className="relative">
                <select
                  value={selectedClass}
                  onChange={(e) => setSelectedClass(e.target.value)}
                  className="appearance-none bg-[var(--bg-subtle)] text-xs font-semibold text-[var(--text-primary)] pl-3.5 pr-8 py-2 rounded-lg border border-[var(--border-default)] hover:border-[var(--border-strong)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)]/20 cursor-pointer"
                >
                  <option value="Class 10 - A">Class 10 - A</option>
                  <option value="Class 10 - B">Class 10 - B</option>
                  <option value="Class 9 - A">Class 9 - A</option>
                  <option value="Class 8 - A">Class 8 - A</option>
                </select>
                <ChevronDown
                  size={14}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none"
                />
              </div>
            </div>

            <div className="mb-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-[var(--text-secondary)]">
                  Overall Class Progress
                </span>
                <span className="text-xs font-bold font-mono tabular-nums text-[var(--text-primary)]">
                  76%
                </span>
              </div>
              <div className="h-2.5 bg-[var(--bg-subtle)] rounded-full overflow-hidden">
                <div className="h-full rounded-full brand-progress w-[76%]" />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[var(--border-default)]">
              <div className="p-3 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-default)]">
                <span className="text-[11px] font-medium text-[var(--text-muted)] uppercase tracking-wider block">
                  Completed
                </span>
                <span className="text-lg font-bold font-mono tabular-nums text-[var(--text-primary)] block mt-0.5">
                  25
                </span>
                <span className="text-xs text-[var(--text-secondary)]">Modules</span>
              </div>
              <div className="p-3 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-default)]">
                <span className="text-[11px] font-medium text-[var(--text-muted)] uppercase tracking-wider block">
                  Quizzes Taken
                </span>
                <span className="text-lg font-bold font-mono tabular-nums text-[var(--text-primary)] block mt-0.5">
                  38
                </span>
                <span className="text-xs text-[var(--text-secondary)]">Total</span>
              </div>
              <div className="p-3 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-default)]">
                <span className="text-[11px] font-medium text-[var(--text-muted)] uppercase tracking-wider block">
                  Top Performer
                </span>
                <span className="text-sm font-bold text-[var(--accent-primary)] block mt-1 truncate">
                  Ananya S.
                </span>
                <span className="text-xs font-mono tabular-nums text-[var(--text-secondary)]">
                  920 pts
                </span>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card onClick={() => router.push('/teacher/quizzes')} interactive>
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center shrink-0">
                  <BookOpen size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[var(--text-primary)]">Create Quiz</p>
                  <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                    <span className="font-mono tabular-nums">{data?.myQuizzes?.length || 0}</span> active quizzes
                  </p>
                </div>
                <ChevronRight size={16} className="text-[var(--text-muted)] shrink-0" />
              </div>
            </Card>

            <Card onClick={() => router.push('/teacher/scenarios')} interactive>
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)] flex items-center justify-center shrink-0">
                  <Target size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[var(--text-primary)]">Assign Drills</p>
                  <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                    Scenarios &amp; Simulations
                  </p>
                </div>
                <ChevronRight size={16} className="text-[var(--text-muted)] shrink-0" />
              </div>
            </Card>
          </div>
        </div>

        {/* Right 5 Columns: Recent Activity */}
        <div className="lg:col-span-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="heading-3">Recent Activity</h2>
            <button
              type="button"
              onClick={() => router.push('/teacher/students')}
              className="text-xs font-semibold text-[var(--accent-primary)] hover:text-[var(--accent-primary-hover)] transition-colors cursor-pointer"
            >
              View All
            </button>
          </div>

          <div className="space-y-3">
            <Card onClick={() => router.push('/teacher/scenarios')} interactive padding="sm">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)] flex items-center justify-center shrink-0">
                    <Activity size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[var(--text-primary)] truncate">
                      Earthquake Drill Completed
                    </p>
                    <p className="text-xs text-[var(--text-secondary)]">{selectedClass} · 2h ago</p>
                  </div>
                </div>
                <ChevronRight size={16} className="text-[var(--text-muted)] shrink-0" />
              </div>
            </Card>

            <Card onClick={() => router.push('/teacher/quizzes')} interactive padding="sm">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[var(--status-info-soft)] text-[var(--status-info)] flex items-center justify-center shrink-0">
                    <ClipboardList size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[var(--text-primary)] truncate">
                      New Quiz Assigned
                    </p>
                    <p className="text-xs text-[var(--text-secondary)]">Flood Safety Quiz · 5h ago</p>
                  </div>
                </div>
                <ChevronRight size={16} className="text-[var(--text-muted)] shrink-0" />
              </div>
            </Card>

            <Card onClick={() => router.push('/emergency')} interactive padding="sm">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[var(--status-warning-soft)] text-[var(--status-warning)] flex items-center justify-center shrink-0">
                    <AlertTriangle size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[var(--text-primary)] truncate">
                      Incident Reported
                    </p>
                    <p className="text-xs text-[var(--text-secondary)]">Near Campus · 1d ago</p>
                  </div>
                </div>
                <ChevronRight size={16} className="text-[var(--text-muted)] shrink-0" />
              </div>
            </Card>
          </div>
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
                <p className="font-semibold text-[var(--text-primary)]">Class 10 - A Drill Completed</p>
                <p className="text-[var(--text-secondary)] mt-0.5">
                  85% participation recorded across all sections.
                </p>
              </div>
              <div className="p-3 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-default)]">
                <p className="font-semibold text-[var(--text-primary)]">New Incident Report</p>
                <p className="text-[var(--text-secondary)] mt-0.5">
                  Water seepage reported near science laboratory block.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
