'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Building2, Users, Shield, Phone, LogOut, ChevronRight } from 'lucide-react';
import Card from '@/components/ui/Card';

interface Institution {
  id: number; institution_name: string; institution_email: string;
  head_name: string; primary_contact: string; expected_student_count: number;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [institution, setInstitution] = useState<Institution | null>(null);
  const [studentCount, setStudentCount] = useState(0);
  const [teacherCount, setTeacherCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/institution')
      .then(r => r.json())
      .then(d => {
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
      <div className="max-w-lg mx-auto px-4 pt-6 pb-nav">
        {[1, 2, 3].map(i => <div key={i} className="h-24 skeleton rounded-2xl mb-3" />)}
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 pt-4 pb-nav stagger-children">
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-xs text-slate-400 font-medium">Admin Dashboard</p>
          <h1 className="text-xl font-bold text-white tracking-tight">{institution?.institution_name || 'Institution'}</h1>
        </div>
        <button
          onClick={handleLogout}
          className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.08] min-h-[44px] min-w-[44px] flex items-center justify-center transition-colors cursor-pointer"
          title="Sign Out"
        >
          <LogOut size={20} />
        </button>
      </div>

      {/* Institution Info */}
      <Card className="mb-5">
        <div className="flex items-center gap-2.5 mb-3.5 pb-2.5 border-b border-white/[0.06]">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center text-[#4ADE80]">
            <Building2 size={18} />
          </div>
          <h2 className="text-sm font-bold text-white">Institution Profile</h2>
        </div>
        <div className="space-y-2 text-xs">
          <div className="flex justify-between py-1 border-b border-white/[0.04]">
            <span className="text-slate-400">Email</span>
            <span className="font-medium text-white">{institution?.institution_email}</span>
          </div>
          <div className="flex justify-between py-1 border-b border-white/[0.04]">
            <span className="text-slate-400">Head</span>
            <span className="font-medium text-white">{institution?.head_name}</span>
          </div>
          <div className="flex justify-between py-1 border-b border-white/[0.04]">
            <span className="text-slate-400">Contact</span>
            <span className="font-medium text-white">{institution?.primary_contact}</span>
          </div>
          <div className="flex justify-between py-1 border-b border-white/[0.04]">
            <span className="text-slate-400">Expected students</span>
            <span className="font-medium text-white">{institution?.expected_student_count}</span>
          </div>
          <div className="flex justify-between py-1 border-b border-white/[0.04]">
            <span className="text-slate-400">Registered students</span>
            <span className="font-bold text-[#4ADE80]">{studentCount}</span>
          </div>
          <div className="flex justify-between py-1">
            <span className="text-slate-400">Registered teachers</span>
            <span className="font-bold text-sky-400">{teacherCount}</span>
          </div>
        </div>
      </Card>

      {/* Quick Actions */}
      <div className="space-y-2.5">
        <Card onClick={() => router.push('/admin/resources')} interactive>
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-rose-500/15 border border-rose-500/25 flex items-center justify-center text-rose-400 shrink-0">
              <Phone size={19} strokeWidth={2.2} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-white">Emergency Resources</p>
              <p className="text-xs text-slate-400">Manage contacts, local services & helplines</p>
            </div>
            <ChevronRight size={16} className="text-slate-500 shrink-0" />
          </div>
        </Card>

        <Card onClick={() => router.push('/admin/safety-plan')} interactive>
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center text-[#4ADE80] shrink-0">
              <Shield size={19} strokeWidth={2.2} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-white">Safety & Evacuation Plan</p>
              <p className="text-xs text-slate-400">Set up evacuation routes & assembly zones</p>
            </div>
            <ChevronRight size={16} className="text-slate-500 shrink-0" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-500/25 flex items-center justify-center text-sky-400 shrink-0">
              <Users size={19} strokeWidth={2.2} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-white">Campus Overview</p>
              <p className="text-xs text-slate-400">{teacherCount} teachers · {studentCount} students enrolled</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
