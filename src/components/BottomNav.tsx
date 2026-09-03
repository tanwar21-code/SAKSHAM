'use client';
import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Home, BookOpen, Activity, AlertTriangle, User, Users, ClipboardList, ShieldAlert } from 'lucide-react';

interface NavItem {
  label: string;
  icon: React.ReactNode;
  href: string;
}

interface BottomNavProps {
  role: 'student' | 'teacher' | 'admin';
}

const studentNav: NavItem[] = [
  { label: 'Home', icon: <Home size={20} strokeWidth={2.2} />, href: '/student' },
  { label: 'Learn', icon: <BookOpen size={20} strokeWidth={2.2} />, href: '/student/learn' },
  { label: 'Drills', icon: <Activity size={20} strokeWidth={2.2} />, href: '/student/practice' },
  { label: 'Resources', icon: <AlertTriangle size={20} strokeWidth={2.2} />, href: '/student/resources' },
  { label: 'Profile', icon: <User size={20} strokeWidth={2.2} />, href: '/student/profile' },
];

const teacherNav: NavItem[] = [
  { label: 'Dashboard', icon: <Home size={20} strokeWidth={2.2} />, href: '/teacher' },
  { label: 'Students', icon: <Users size={20} strokeWidth={2.2} />, href: '/teacher/students' },
  { label: 'Quizzes', icon: <ClipboardList size={20} strokeWidth={2.2} />, href: '/teacher/quizzes' },
  { label: 'Scenarios', icon: <Activity size={20} strokeWidth={2.2} />, href: '/teacher/scenarios' },
  { label: 'Emergency', icon: <ShieldAlert size={20} strokeWidth={2.2} />, href: '/emergency' },
];

const adminNav: NavItem[] = [
  { label: 'Home', icon: <Home size={20} strokeWidth={2.2} />, href: '/admin' },
  { label: 'Resources', icon: <BookOpen size={20} strokeWidth={2.2} />, href: '/admin/resources' },
  { label: 'Safety', icon: <Activity size={20} strokeWidth={2.2} />, href: '/admin/safety-plan' },
  { label: 'Emergency', icon: <ShieldAlert size={20} strokeWidth={2.2} />, href: '/emergency' },
];

const navMap = { student: studentNav, teacher: teacherNav, admin: adminNav };

export default function BottomNav({ role }: BottomNavProps) {
  const pathname = usePathname();
  const router = useRouter();
  const items = navMap[role];
  const hideNav = pathname.startsWith('/student/quiz/') || pathname.startsWith('/student/scenario/');
  if (hideNav) return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 glass-dock">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto px-2">
        {items.map((item) => {
          const isActive = pathname === item.href ||
            (item.href !== `/${role}` && pathname.startsWith(item.href));
          return (
            <button
              key={item.href}
              onClick={() => router.push(item.href)}
              className={`
                relative flex flex-col items-center justify-center gap-1
                w-16 h-full transition-all duration-200
                min-h-[48px] touch-manipulation cursor-pointer
                ${isActive
                  ? 'text-[#4ADE80] font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
                }
              `}
            >
              {/* Active subtle glowing indicator */}
              {isActive && (
                <span className="absolute top-1.5 w-7 h-1 rounded-full bg-[#4ADE80] shadow-[0_0_8px_rgba(74,222,128,0.8)]" />
              )}
              <div className={`transition-transform duration-200 ${isActive ? 'scale-110 drop-shadow-[0_0_6px_rgba(74,222,128,0.5)] mt-1' : ''}`}>
                {item.icon}
              </div>
              <span className="text-[10px] tracking-tight">{item.label}</span>
            </button>
          );
        })}
      </div>
      {/* Safe area spacer */}
      <div className="h-[env(safe-area-inset-bottom)]" />
    </nav>
  );
}
