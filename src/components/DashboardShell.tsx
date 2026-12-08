'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ShieldAlert,
  LogOut,
  Menu,
  X,
  AlertTriangle,
} from 'lucide-react';
import BottomNav, { UserRole, studentNav, teacherNav, adminNav, NavItem } from '@/components/BottomNav';
import { ThemeToggle } from '@/components/ThemeProvider';
import BrandLogo from '@/components/BrandLogo';

const roleLabels: Record<UserRole, string> = {
  student: 'Student Portal',
  teacher: 'Teacher Workspace',
  admin: 'Institution Admin',
};

const navByRole: Record<UserRole, NavItem[]> = {
  student: studentNav,
  teacher: teacherNav,
  admin: adminNav,
};

function getPageTitle(pathname: string, role: UserRole): string {
  if (pathname === `/${role}`) return 'Dashboard';
  if (pathname.startsWith('/student/learn/')) return 'Lesson Viewer';
  if (pathname.startsWith('/student/learn')) return 'Learning Modules';
  if (pathname.startsWith('/student/practice')) return 'Practice & Drills';
  if (pathname.startsWith('/student/resources')) return 'Emergency Resources';
  if (pathname.startsWith('/student/profile')) return 'Profile & Readiness';
  if (pathname.startsWith('/teacher/classes')) return 'Classes';
  if (pathname.startsWith('/teacher/students')) return 'Student Roster';
  if (pathname.startsWith('/teacher/quizzes')) return 'Quizzes';
  if (pathname.startsWith('/teacher/scenarios')) return 'Scenarios & Drills';
  if (pathname.startsWith('/admin/resources')) return 'Emergency Resources';
  if (pathname.startsWith('/admin/safety-plan')) return 'Safety & Evacuation Plan';
  return roleLabels[role];
}

export default function DashboardShell({
  role,
  children,
}: {
  role: UserRole;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const hideShell = pathname.startsWith('/student/quiz/') || pathname.startsWith('/student/scenario/');
  const items = navByRole[role];
  const pageTitle = getPageTitle(pathname, role);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
    router.refresh();
  };

  if (hideShell) {
    return (
      <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
        {children}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] flex">
      {/* Desktop Fixed Left Sidebar (256px) */}
      <aside className="hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 bg-[var(--bg-surface)] border-r border-[var(--border-default)] z-40">
        {/* Brand Header */}
        <div className="h-16 px-5 flex items-center justify-between border-b border-[var(--border-default)] shrink-0">
          <Link
            href={`/${role}`}
            className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] rounded-lg"
          >
            <BrandLogo size={32} />
            <div>
              <span className="font-semibold text-sm tracking-tight text-[var(--text-primary)] block leading-none">
                SAKSHAM
              </span>
              <span className="text-[11px] font-medium text-[var(--text-caption)] block mt-0.5">
                {roleLabels[role]}
              </span>
            </div>
          </Link>
        </div>

        {/* Navigation Links */}
        <nav aria-label="Primary sidebar navigation" className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          <p className="px-3 pb-1.5 text-[11px] font-medium uppercase tracking-wider text-[var(--text-caption)]">
            Navigation
          </p>
          {items.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== `/${role}` && item.href !== '/emergency' && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors duration-150 ease-out
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]
                  ${
                    isActive
                      ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold'
                      : item.isDanger
                        ? 'text-[var(--status-danger)] hover:bg-[var(--status-danger-soft)] font-medium'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] font-medium'
                  }
                `}
              >
                <span className="shrink-0">{item.icon}</span>
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}

          {role !== 'admin' && (
            <div className="pt-4 mt-4 border-t border-[var(--border-default)]">
              <p className="px-3 pb-1.5 text-[11px] font-medium uppercase tracking-wider text-[var(--text-caption)]">
                Quick Response
              </p>
              <Link
                href="/emergency"
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold text-[var(--status-danger)] bg-[var(--status-danger-soft)] hover:opacity-90 border border-[var(--status-danger-border)] transition-opacity duration-150 ease-out"
              >
                <ShieldAlert size={18} className="shrink-0" strokeWidth={1.75} />
                <span>Emergency Mode</span>
              </Link>
            </div>
          )}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-[var(--border-default)] space-y-2 shrink-0">
          <div className="flex items-center justify-between px-2 py-1">
            <span className="text-xs font-medium text-[var(--text-secondary)]">Appearance</span>
            <ThemeToggle className="!h-9 !w-9" />
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--status-danger)] hover:bg-[var(--status-danger-soft)] transition-colors duration-150 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
          >
            <LogOut size={18} strokeWidth={1.75} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col lg:pl-64">
        {/* Sticky Top Header (64px) */}
        <header className="sticky top-0 z-30 h-16 surface-header shrink-0">
          <div className="max-w-[1440px] mx-auto h-full px-4 sm:px-6 lg:px-8 xl:px-12 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              {/* Mobile Drawer Button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 -ml-2 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] min-h-[40px] min-w-[40px] flex items-center justify-center cursor-pointer transition-colors"
                aria-label="Open navigation menu"
              >
                <Menu size={20} strokeWidth={1.75} />
              </button>

              <Link href={`/${role}`} className="lg:hidden flex items-center gap-2 shrink-0">
                <BrandLogo size={28} />
                <span className="font-semibold text-sm tracking-tight text-[var(--text-primary)]">
                  SAKSHAM
                </span>
              </Link>

              <div className="hidden lg:flex items-center gap-2 min-w-0">
                <span className="text-xs font-medium text-[var(--text-caption)]">{roleLabels[role]}</span>
                <span className="text-xs text-[var(--border-strong)]">/</span>
                <span className="text-sm font-semibold text-[var(--text-primary)] truncate">
                  {pageTitle}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                href="/emergency"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--status-danger-soft)] text-[var(--status-danger)] border border-[var(--status-danger-border)] hover:opacity-90 transition-opacity min-h-[36px]"
              >
                <AlertTriangle size={14} strokeWidth={1.75} />
                <span className="hidden sm:inline">Emergency</span>
              </Link>
              <div className="lg:hidden">
                <ThemeToggle className="!h-9 !w-9" />
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable Content Canvas */}
        <main className="flex-1 min-w-0">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-6 lg:py-8 pb-nav">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-stone-950/45 backdrop-blur-[2px] animate-fade-in"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-72 max-w-[82vw] bg-[var(--bg-surface)] border-r border-[var(--border-default)] h-full p-5 flex flex-col justify-between shadow-[var(--shadow-floating)] animate-fade-in">
            <div>
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-[var(--border-default)]">
                <div className="flex items-center gap-2.5">
                  <BrandLogo size={32} />
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">SAKSHAM</p>
                    <p className="text-xs text-[var(--text-caption)]">{roleLabels[role]}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="p-2 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-1">
                {items.map((item) => {
                  const isActive =
                    pathname === item.href ||
                    (item.href !== `/${role}` && item.href !== '/emergency' && pathname.startsWith(item.href));

                  return (
                    <button
                      key={item.href}
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        router.push(item.href);
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold'
                          : item.isDanger
                            ? 'text-[var(--status-danger)] hover:bg-[var(--status-danger-soft)] font-medium'
                            : 'text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] font-medium'
                      }`}
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--status-danger)] hover:bg-[var(--status-danger-soft)] transition-colors w-full cursor-pointer"
            >
              <LogOut size={18} strokeWidth={1.75} />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation */}
      <BottomNav role={role} />
    </div>
  );
}
