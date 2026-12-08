'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Building2, Users, Shield, Phone, LogOut, ChevronRight } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

interface Institution {
  id: number;
  institution_name: string;
  institution_email: string;
  head_name: string;
  primary_contact: string;
  expected_student_count: number;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [institution, setInstitution] = useState<Institution | null>(null);
  const [studentCount, setStudentCount] = useState(0);
  const [teacherCount, setTeacherCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/institution')
      .then((r) => r.json())
      .then((d) => {
        setInstitution(d.institution);
        setStudentCount(d.studentCount || 0);
        setTeacherCount(d.teacherCount || 0);
      })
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
      <div className="space-y-6">
        <div className="h-10 w-64 skeleton rounded-lg" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 h-72 skeleton rounded-xl" />
          <div className="lg:col-span-5 h-72 skeleton rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Header */}
      <div className="flex items-start sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)] mb-1">
            Admin Dashboard
          </p>
          <h1 className="heading-1 text-2xl sm:text-3xl">
            {institution?.institution_name || 'Institution'}
          </h1>
        </div>
        <Button variant="outline" size="sm" onClick={handleLogout}>
          <LogOut size={15} />
          <span className="hidden sm:inline">Sign Out</span>
        </Button>
      </div>

      {/* 12-Col Desktop Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Institution Profile Card (7 cols) */}
        <div className="lg:col-span-7">
          <Card>
            <div className="flex items-center gap-3 mb-5 pb-4 border-b border-[var(--border-default)]">
              <div className="w-10 h-10 rounded-lg bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center shrink-0">
                <Building2 size={19} />
              </div>
              <div>
                <h2 className="heading-3">Institution Profile</h2>
                <p className="text-xs text-[var(--text-secondary)]">
                  Verified institutional registration details
                </p>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between gap-4 py-2 border-b border-[var(--border-default)]">
                <span className="text-[var(--text-secondary)]">Email</span>
                <span className="font-medium text-[var(--text-primary)] text-right">
                  {institution?.institution_email}
                </span>
              </div>
              <div className="flex justify-between gap-4 py-2 border-b border-[var(--border-default)]">
                <span className="text-[var(--text-secondary)]">Head of Institution</span>
                <span className="font-medium text-[var(--text-primary)] text-right">
                  {institution?.head_name}
                </span>
              </div>
              <div className="flex justify-between gap-4 py-2 border-b border-[var(--border-default)]">
                <span className="text-[var(--text-secondary)]">Primary Contact</span>
                <span className="font-mono tabular-nums font-medium text-[var(--text-primary)]">
                  {institution?.primary_contact}
                </span>
              </div>
              <div className="flex justify-between gap-4 py-2 border-b border-[var(--border-default)]">
                <span className="text-[var(--text-secondary)]">Expected Students</span>
                <span className="font-mono tabular-nums font-medium text-[var(--text-primary)]">
                  {institution?.expected_student_count}
                </span>
              </div>
              <div className="flex justify-between gap-4 py-2 border-b border-[var(--border-default)]">
                <span className="text-[var(--text-secondary)]">Registered Students</span>
                <span className="font-mono tabular-nums font-bold text-[var(--status-success)]">
                  {studentCount}
                </span>
              </div>
              <div className="flex justify-between gap-4 py-2">
                <span className="text-[var(--text-secondary)]">Registered Teachers</span>
                <span className="font-mono tabular-nums font-bold text-[var(--accent-primary)]">
                  {teacherCount}
                </span>
              </div>
            </div>
          </Card>
        </div>

        {/* Quick Actions & Overview (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <Card onClick={() => router.push('/admin/resources')} interactive>
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[var(--status-danger-soft)] text-[var(--status-danger)] flex items-center justify-center shrink-0">
                <Phone size={19} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  Emergency Resources
                </p>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                  Manage contacts, local services &amp; helplines
                </p>
              </div>
              <ChevronRight size={16} className="text-[var(--text-muted)] shrink-0" />
            </div>
          </Card>

          <Card onClick={() => router.push('/admin/safety-plan')} interactive>
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[var(--status-success-soft)] text-[var(--status-success)] flex items-center justify-center shrink-0">
                <Shield size={19} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  Safety &amp; Evacuation Plan
                </p>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                  Set up evacuation routes &amp; assembly zones
                </p>
              </div>
              <ChevronRight size={16} className="text-[var(--text-muted)] shrink-0" />
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[var(--status-info-soft)] text-[var(--status-info)] flex items-center justify-center shrink-0">
                <Users size={19} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[var(--text-primary)]">Campus Overview</p>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5 font-mono tabular-nums">
                  {teacherCount} teachers · {studentCount} students enrolled
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
