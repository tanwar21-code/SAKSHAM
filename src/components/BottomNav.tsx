'use client';
import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Home, BookOpen, Activity, AlertTriangle, User, Users, ClipboardList, ShieldAlert, Building2 } from 'lucide-react';

export interface NavItem {
  label: string;
  icon: React.ReactNode;
  href: string;
  isDanger?: boolean;
}

export type UserRole = 'student' | 'teacher' | 'admin';

export const studentNav: NavItem[] = [
  { label: 'Home', icon: <Home size={19} strokeWidth={2} />, href: '/student' },
  { label: 'Learn', icon: <BookOpen size={19} strokeWidth={2} />, href: '/student/learn' },
  { label: 'Practice', icon: <Activity size={19} strokeWidth={2} />, href: '/student/practice' },
  { label: 'Resources', icon: <AlertTriangle size={19} strokeWidth={2} />, href: '/student/resources' },
  { label: 'Profile', icon: <User size={19} strokeWidth={2} />, href: '/student/profile' },
];

export const teacherNav: NavItem[] = [
  { label: 'Dashboard', icon: <Home size={19} strokeWidth={2} />, href: '/teacher' },
  { label: 'Classes', icon: <Building2 size={19} strokeWidth={2} />, href: '/teacher/classes' },
  { label: 'Students', icon: <Users size={19} strokeWidth={2} />, href: '/teacher/students' },
  { label: 'Quizzes', icon: <ClipboardList size={19} strokeWidth={2} />, href: '/teacher/quizzes' },
  { label: 'Scenarios', icon: <Activity size={19} strokeWidth={2} />, href: '/teacher/scenarios' },
];

export const adminNav: NavItem[] = [
  { label: 'Overview', icon: <Home size={19} strokeWidth={2} />, href: '/admin' },
  { label: 'Resources', icon: <BookOpen size={19} strokeWidth={2} />, href: '/admin/resources' },
  { label: 'Safety Plan', icon: <Activity size={19} strokeWidth={2} />, href: '/admin/safety-plan' },
  { label: 'Emergency', icon: <ShieldAlert size={19} strokeWidth={2} />, href: '/emergency', isDanger: true },
];

const navMap: Record<UserRole, NavItem[]> = {
  student: studentNav,
  teacher: teacherNav,
  admin: adminNav,
};

export default function BottomNav({ role }: { role: UserRole }) {
  const pathname = usePathname();
  const router = useRouter();
  const items = navMap[role];
  const hideNav = pathname.startsWith('/student/quiz/') || pathname.startsWith('/student/scenario/');
  if (hideNav) return null;

  return (
    <nav
      aria-label="Mobile navigation"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 surface-dock"
    >
      <div className="flex items-center justify-around h-16 max-w-xl mx-auto px-2">
        {items.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== `/${role}` && item.href !== '/emergency' && pathname.startsWith(item.href));

          return (
            <button
              key={item.href}
              type="button"
              onClick={() => router.push(item.href)}
              className={`
                relative flex flex-col items-center justify-center gap-1
                flex-1 max-w-[84px] h-12 rounded-lg transition-colors duration-150 ease-out
                touch-manipulation cursor-pointer
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]
                ${
                  isActive
                    ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold'
                    : item.isDanger
                      ? 'text-[var(--status-danger)] hover:bg-[var(--status-danger-soft)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
                }
              `}
            >
              {item.icon}
              <span className="text-[11px] leading-none tracking-tight">{item.label}</span>
            </button>
          );
        })}
      </div>
      <div className="h-[env(safe-area-inset-bottom)]" />
    </nav>
  );
}
