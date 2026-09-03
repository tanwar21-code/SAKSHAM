'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Award, BookOpen, Target, Trophy, LogOut, ShieldCheck } from 'lucide-react';
import Card from '@/components/ui/Card';
import CircularProgress from '@/components/ui/CircularProgress';
import Button from '@/components/ui/Button';
import { DefenderBadge, SharpshooterBadge, ChampionBadge, FlameBadge } from '@/components/graphics/BadgeShields';

interface Profile {
  full_name: string; email: string; roll_number: string;
  institution_name: string; class_name: string;
}
interface Readiness {
  knowledge_score: number; scenario_score: number;
  quiz_score: number; drill_score: number;
  overall_score: number; readiness_level: string;
}

export default function StudentProfile() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [readiness, setReadiness] = useState<Readiness | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('/api/student/profile').then(r => r.json()),
      fetch('/api/student/readiness').then(r => r.json()),
    ]).then(([p, r]) => {
      setProfile(p.profile); setReadiness(r.readiness);
    }).finally(() => setLoading(false));
  }, []);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/'); router.refresh();
  };

  if (loading) {
    return (
      <div className="max-w-lg mx-auto px-4 pt-6 pb-nav">
        <div className="h-64 skeleton rounded-3xl" />
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 pt-4 pb-nav stagger-children">
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => router.push('/student')}
          className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.08] min-h-[44px] min-w-[44px] flex items-center justify-center transition-colors cursor-pointer"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">My Profile & Badges</h1>
          <p className="text-xs text-slate-400">Manage your credentials and earned trophies</p>
        </div>
      </div>

      {/* Avatar Header */}
      <div className="text-center mb-5">
        <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#22C55E] to-[#38BDF8] p-0.5 mx-auto mb-3 shadow-[0_0_20px_rgba(74,222,128,0.3)]">
          <div className="w-full h-full rounded-full bg-[#121723] flex items-center justify-center text-white text-2xl font-black">
            {profile?.full_name ? profile.full_name.charAt(0) : 'A'}
          </div>
        </div>
        <h2 className="text-lg font-bold text-white tracking-tight">{profile?.full_name || 'Ananya Sharma'}</h2>
        <p className="text-xs text-slate-400">{profile?.email || 'student@school.edu.in'}</p>
      </div>

      {/* Badges Showcase (Image 1 Badges) */}
      <div className="mb-5">
        <div className="bg-[#121723] border border-white/[0.08] rounded-2xl p-4">
          <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
            <ShieldCheck size={17} className="text-[#4ADE80]" /> Earned Badges
          </h3>
          <div className="grid grid-cols-4 gap-2 text-center">
            <div className="flex flex-col items-center">
              <DefenderBadge size={44} />
              <span className="text-[10px] font-bold text-slate-300 mt-1">Defender</span>
              <span className="text-[9px] text-[#4ADE80]">Unlocked</span>
            </div>
            <div className="flex flex-col items-center">
              <SharpshooterBadge size={44} />
              <span className="text-[10px] font-bold text-slate-300 mt-1">Target</span>
              <span className="text-[9px] text-amber-400">Unlocked</span>
            </div>
            <div className="flex flex-col items-center">
              <ChampionBadge size={44} />
              <span className="text-[10px] font-bold text-slate-300 mt-1">Champion</span>
              <span className="text-[9px] text-[#4ADE80]">Unlocked</span>
            </div>
            <div className="flex flex-col items-center">
              <FlameBadge size={44} />
              <span className="text-[10px] font-bold text-slate-300 mt-1">Streak</span>
              <span className="text-[9px] text-rose-400">5-Day</span>
            </div>
          </div>
        </div>
      </div>

      {/* Info Card */}
      <Card className="mb-5">
        <div className="space-y-2.5 text-xs">
          <div className="flex justify-between py-1 border-b border-white/[0.06]">
            <span className="text-slate-400">Roll Number</span>
            <span className="font-semibold text-white">{profile?.roll_number || '10A-24'}</span>
          </div>
          <div className="flex justify-between py-1 border-b border-white/[0.06]">
            <span className="text-slate-400">Institution</span>
            <span className="font-semibold text-white">{profile?.institution_name || 'St. Jude International School'}</span>
          </div>
          <div className="flex justify-between py-1">
            <span className="text-slate-400">Class & Section</span>
            <span className="font-semibold text-white">{profile?.class_name || 'Class 10 - A'}</span>
          </div>
        </div>
      </Card>

      {/* Readiness Breakdown */}
      {readiness && (
        <Card className="mb-5">
          <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
            <Award size={16} className="text-[#4ADE80]" /> SAKSHAM Readiness Score
          </h3>
          <div className="py-2">
            <CircularProgress value={readiness.overall_score || 72} size={110} />
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {[
              { label: 'Knowledge', score: readiness.knowledge_score || 75, icon: BookOpen, color: '#38BDF8' },
              { label: 'Scenarios', score: readiness.scenario_score || 68, icon: Target, color: '#A855F7' },
              { label: 'Quizzes', score: readiness.quiz_score || 82, icon: Trophy, color: '#F59E0B' },
              { label: 'Drills', score: readiness.drill_score || 70, icon: Award, color: '#22C55E' },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-2.5 bg-[#161d2d] border border-white/[0.06] rounded-xl px-3 py-2.5">
                <item.icon size={16} style={{ color: item.color }} />
                <div className="flex-1">
                  <p className="text-[10px] text-slate-400">{item.label}</p>
                  <p className="text-sm font-black" style={{ color: item.color }}>{item.score}%</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      <Button onClick={handleLogout} variant="danger" fullWidth className="!bg-rose-500/20 !border !border-rose-500/40 !text-rose-400 hover:!bg-rose-500/30">
        <LogOut size={16} /> Sign Out
      </Button>
    </div>
  );
}
