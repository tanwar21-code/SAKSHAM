import Link from 'next/link';
import { Shield, BookOpen, Target, AlertTriangle, ChevronRight, Users, Award, Sparkles, ArrowRight } from 'lucide-react';
import { FloodIllustration } from '@/components/graphics/DisasterGraphics';
import { DefenderBadge, SharpshooterBadge, ChampionBadge, FlameBadge } from '@/components/graphics/BadgeShields';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#080C14] text-slate-100 selection:bg-emerald-500/30 selection:text-emerald-300 relative overflow-x-hidden">
      {/* Ambient background glow orbs */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="fixed top-[400px] -right-32 w-[300px] h-[300px] bg-sky-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Header */}
      <header className="sticky top-0 z-40 glass border-b border-white/[0.08]">
        <div className="max-w-lg mx-auto px-4 h-15 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-[#4ADE80] shadow-[0_0_12px_rgba(74,222,128,0.3)]">
              <Shield size={18} strokeWidth={2.5} />
            </div>
            <span className="font-extrabold text-lg tracking-wider gradient-text">SAKSHAM</span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="px-3.5 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/[0.06] rounded-xl transition-colors min-h-[40px] flex items-center"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 text-xs font-bold text-slate-950 bg-[#4ADE80] hover:bg-[#22C55E] rounded-xl transition-all shadow-[0_0_15px_rgba(74,222,128,0.3)] min-h-[40px] flex items-center"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 pb-12">
        {/* Hero Section */}
        <section className="pt-8 pb-6 text-center stagger-children">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/15 border border-emerald-500/30 rounded-full text-xs font-semibold text-[#4ADE80] mb-4 shadow-[0_0_12px_rgba(74,222,128,0.2)]">
            <Sparkles size={13} />
            Creative Disaster Readiness Platform
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight mb-3">
            Be Prepared.<br />
            <span className="gradient-text">Stay Safe.</span><br />
            Save Lives.
          </h1>

          <p className="text-sm text-slate-400 leading-relaxed mb-6 max-w-sm mx-auto">
            SAKSHAM empowers students & schools with life-saving disaster preparedness knowledge
            through interactive simulation games, drills, and real-time guidance.
          </p>

          <div className="flex flex-col gap-3">
            <Link
              href="/register"
              className="w-full py-3.5 bg-[#22C55E] text-slate-950 font-extrabold rounded-2xl text-center hover:bg-[#16A34A] transition-all shadow-[0_0_20px_rgba(34,197,94,0.3)] min-h-[48px] flex items-center justify-center gap-2 text-sm cursor-pointer"
            >
              <span>Get Started Free</span>
              <ArrowRight size={16} strokeWidth={2.5} />
            </Link>
            <Link
              href="/emergency"
              className="w-full py-3.5 bg-[#EF4444] text-white font-bold rounded-2xl text-center hover:bg-[#DC2626] transition-all shadow-[0_0_20px_rgba(239,68,68,0.3)] min-h-[48px] flex items-center justify-center gap-2 text-sm cursor-pointer"
            >
              <AlertTriangle size={18} strokeWidth={2.2} />
              <span>Emergency Mode</span>
            </Link>
          </div>
        </section>

        {/* Live UI Mockup Preview Card (directly inspired by Image 1 & 2) */}
        <section className="py-4">
          <div className="bg-[#121723] border border-white/10 rounded-3xl p-4 shadow-2xl relative overflow-hidden">
            <div className="flex items-center justify-between mb-3 text-xs">
              <span className="text-slate-400 font-medium">Interactive Preview</span>
              <span className="inline-flex items-center gap-1 text-[#4ADE80] font-semibold bg-emerald-500/10 px-2 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] animate-pulse" /> Dark Edition
              </span>
            </div>

            {/* Mini Flooded Module Preview */}
            <div className="bg-[#161d2d] border border-white/[0.08] rounded-2xl p-3 flex items-center gap-3 mb-3">
              <FloodIllustration size={58} />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-white truncate">Flood Preparedness</p>
                <p className="text-[11px] text-slate-400 mb-1.5">Module 3 of 8</p>
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full rounded-full gradient-progress w-[60%]" />
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#4ADE80] text-slate-950 font-bold text-[10px]">
                60%
              </span>
            </div>

            {/* Mini Badges Preview */}
            <div className="flex items-center justify-around py-1 bg-[#10141f] rounded-xl border border-white/[0.05]">
              <DefenderBadge size={34} />
              <SharpshooterBadge size={34} />
              <ChampionBadge size={34} />
              <FlameBadge size={34} />
            </div>
          </div>
        </section>

        {/* What is SAKSHAM */}
        <section className="py-5">
          <h2 className="text-lg font-bold text-white mb-3 tracking-tight">What is SAKSHAM?</h2>
          <div className="bg-[#121723] rounded-2xl border border-white/[0.08] p-4">
            <p className="text-xs text-slate-300 leading-relaxed">
              SAKSHAM is a next-generation disaster readiness education platform designed for
              schools, teachers, and students. Learn how to prepare for earthquakes, floods, fires,
              and storms with realistic interactive scenarios, drills, and instant emergency protocols.
            </p>
          </div>
        </section>

        {/* Why it matters */}
        <section className="py-5">
          <h2 className="text-lg font-bold text-white mb-3 tracking-tight">Why It Matters</h2>
          <div className="space-y-2.5 stagger-children">
            {[
              { icon: '🌍', title: 'India faces 27+ types of disasters', desc: 'From earthquakes to flash floods, cyclones to industrial fires' },
              { icon: '📚', title: '85% students lack preparedness training', desc: 'Practical crisis response skills save lives in real situations' },
              { icon: '⏱️', title: 'First 72 hours are critical', desc: 'Knowing exactly what to do prevents panic and protects your community' },
            ].map((item, i) => (
              <div key={i} className="bg-[#121723] rounded-2xl border border-white/[0.08] p-3.5 flex items-start gap-3">
                <span className="text-2xl mt-0.5 shrink-0">{item.icon}</span>
                <div>
                  <h3 className="font-bold text-white text-xs">{item.title}</h3>
                  <p className="text-[11px] text-slate-400 mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="py-5">
          <h2 className="text-lg font-bold text-white mb-3 tracking-tight">How It Works</h2>
          <div className="space-y-3 stagger-children">
            {[
              { step: '01', icon: <BookOpen size={18} />, title: 'Learn Modules', desc: 'Interactive lessons and visual guides with realistic simulations', color: 'bg-sky-500/15 text-sky-400 border border-sky-500/30' },
              { step: '02', icon: <Target size={18} />, title: 'Practice Drills', desc: 'Hands-on decision games where every second counts', color: 'bg-purple-500/15 text-purple-400 border border-purple-500/30' },
              { step: '03', icon: <Award size={18} />, title: 'Track Readiness', desc: 'Measure your SAKSHAM Score, earn badges, and stay prepared', color: 'bg-emerald-500/15 text-[#4ADE80] border border-emerald-500/30' },
            ].map((item) => (
              <div key={item.step} className="bg-[#121723] rounded-2xl border border-white/[0.08] p-3.5 flex items-start gap-3.5">
                <div className={`w-9 h-9 rounded-xl ${item.color} flex items-center justify-center shrink-0`}>
                  {item.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span className="text-[10px] font-black text-slate-400">STEP {item.step}</span>
                  </div>
                  <h3 className="font-bold text-white text-xs">{item.title}</h3>
                  <p className="text-[11px] text-slate-400 mt-0.5">{item.desc}</p>
                </div>
                <ChevronRight size={15} className="text-slate-500 mt-2 shrink-0" />
              </div>
            ))}
          </div>
        </section>

        {/* Roles */}
        <section className="py-5">
          <h2 className="text-lg font-bold text-white mb-3 tracking-tight">For Everyone</h2>
          <div className="space-y-2.5 stagger-children">
            {[
              { icon: <Users size={18} />, role: 'Students', desc: 'Learn, practice, earn badges, and master survival skills', color: 'bg-emerald-500/15 text-[#4ADE80] border border-emerald-500/30' },
              { icon: <BookOpen size={18} />, role: 'Teachers', desc: 'Create quizzes, assign drills, monitor class progress and scores', color: 'bg-sky-500/15 text-sky-400 border border-sky-500/30' },
              { icon: <Shield size={18} />, role: 'Institutions', desc: 'Manage safety equipment, emergency plans, and compliance', color: 'bg-purple-500/15 text-purple-400 border border-purple-500/30' },
            ].map((item) => (
              <div key={item.role} className="bg-[#121723] rounded-2xl border border-white/[0.08] p-3.5 flex items-center gap-3">
                <div className={`w-9 h-9 rounded-xl ${item.color} flex items-center justify-center shrink-0`}>
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-bold text-white text-xs">{item.role}</h3>
                  <p className="text-[11px] text-slate-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="py-6 text-center">
          <div className="progress-card-forest rounded-3xl p-6 relative overflow-hidden">
            <h2 className="text-lg font-extrabold text-white mb-1.5">
              Ready to build a safer tomorrow?
            </h2>
            <p className="text-xs text-emerald-200/80 mb-4">
              Join SAKSHAM and equip yourself with life-saving disaster readiness skills.
            </p>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#4ADE80] text-slate-950 font-black rounded-xl hover:bg-[#22C55E] transition-all shadow-[0_0_20px_rgba(74,222,128,0.4)] min-h-[44px] text-xs"
            >
              <span>Start Learning Now</span>
              <ChevronRight size={15} strokeWidth={2.5} />
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-6 text-center border-t border-white/[0.08]">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Shield className="text-[#4ADE80]" size={18} />
            <span className="font-extrabold text-sm tracking-wider gradient-text">SAKSHAM</span>
          </div>
          <p className="text-[11px] text-slate-400">
            Disaster Readiness & Response Education System
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            © 2026 SAKSHAM. Built for a safer tomorrow.
          </p>
        </footer>
      </main>
    </div>
  );
}
