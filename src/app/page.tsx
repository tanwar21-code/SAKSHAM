import Link from 'next/link';
import {
  Shield,
  BookOpen,
  Target,
  AlertTriangle,
  ChevronRight,
  Users,
  Award,
  ArrowRight,
  Clock,
  Globe,
  GraduationCap,
} from 'lucide-react';
import { FloodIllustration } from '@/components/graphics/DisasterGraphics';
import { DefenderBadge, SharpshooterBadge, ChampionBadge, FlameBadge } from '@/components/graphics/BadgeShields';
import { ThemeToggle } from '@/components/ThemeProvider';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] flex flex-col">
      {/* Sticky Top Header (64px) */}
      <header className="sticky top-0 z-40 h-16 surface-header">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] rounded-lg"
          >
            <div className="w-8 h-8 rounded-lg bg-[var(--accent-primary)] text-white flex items-center justify-center shrink-0">
              <Shield size={18} strokeWidth={2.2} />
            </div>
            <span className="font-bold text-base tracking-tight text-[var(--text-primary)]">
              SAKSHAM
            </span>
          </Link>

          <nav aria-label="Landing sections" className="hidden md:flex items-center gap-6 text-sm font-medium text-[var(--text-secondary)]">
            <a href="#why-it-matters" className="hover:text-[var(--text-primary)] transition-colors">
              Why It Matters
            </a>
            <a href="#how-it-works" className="hover:text-[var(--text-primary)] transition-colors">
              How It Works
            </a>
            <a href="#for-everyone" className="hover:text-[var(--text-primary)] transition-colors">
              Who It&apos;s For
            </a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle className="!h-9 !w-9" />
            <Link
              href="/login"
              className="px-3.5 py-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] rounded-lg transition-colors min-h-[40px] flex items-center"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 text-sm font-semibold text-white bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] active:bg-[var(--accent-primary-active)] rounded-lg transition-colors min-h-[40px] flex items-center"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-[var(--border-default)] bg-[var(--bg-surface)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Hero Copy */}
              <div className="lg:col-span-7 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--accent-soft)] border border-[var(--accent-primary)]/20 rounded-full text-xs font-semibold text-[var(--accent-primary)] mb-5">
                  <Shield size={13} />
                  Disaster Readiness &amp; Response Education
                </div>

                <h1 className="heading-1 text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] tracking-tight mb-4">
                  Be Prepared.{' '}
                  <span className="text-[var(--accent-primary)]">Stay Safe.</span>{' '}
                  Save Lives.
                </h1>

                <p className="text-base text-[var(--text-secondary)] leading-relaxed mb-8 max-w-[60ch] mx-auto lg:mx-0">
                  SAKSHAM empowers students, educators, and institutions with life-saving disaster
                  preparedness skills through structured learning modules, realistic decision
                  simulations, and instant emergency response protocols.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3">
                  <Link
                    href="/register"
                    className="px-6 py-3 bg-[var(--accent-primary)] text-white font-semibold rounded-lg hover:bg-[var(--accent-primary-hover)] active:bg-[var(--accent-primary-active)] transition-colors min-h-[44px] inline-flex items-center justify-center gap-2 text-sm"
                  >
                    <span>Get Started Free</span>
                    <ArrowRight size={16} />
                  </Link>
                  <Link
                    href="/emergency"
                    className="px-6 py-3 bg-[var(--status-danger-soft)] text-[var(--status-danger)] border border-[var(--status-danger-border)] font-semibold rounded-lg hover:opacity-90 transition-opacity min-h-[44px] inline-flex items-center justify-center gap-2 text-sm"
                  >
                    <AlertTriangle size={16} />
                    <span>Emergency Mode</span>
                  </Link>
                </div>
              </div>

              {/* Interactive Readiness Preview Panel */}
              <div className="lg:col-span-5">
                <div className="bg-[var(--bg-canvas)] border border-[var(--border-default)] rounded-xl p-5 lg:p-6">
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-[var(--border-default)]">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                      Readiness Preview
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-secondary)] bg-[var(--accent-secondary-soft)] px-2.5 py-0.5 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-secondary)]" />
                      Active Curriculum
                    </span>
                  </div>

                  {/* Module Progress Card */}
                  <div className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl p-4 flex items-center gap-4 mb-4">
                    <FloodIllustration size={60} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <p className="text-sm font-semibold text-[var(--text-primary)] truncate">
                          Flood Preparedness
                        </p>
                        <span className="text-xs font-mono tabular-nums font-semibold px-2 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                          60%
                        </span>
                      </div>
                      <p className="text-xs text-[var(--text-secondary)] mb-2">Module 3 of 8</p>
                      <div className="h-2 bg-[var(--bg-subtle)] rounded-full overflow-hidden">
                        <div className="h-full rounded-full bg-[var(--accent-primary)] w-[60%]" />
                      </div>
                    </div>
                  </div>

                  {/* Earned Badges Row */}
                  <div className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl p-3.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2.5">
                      Earned Milestones
                    </p>
                    <div className="grid grid-cols-4 gap-2 place-items-center">
                      <div className="flex flex-col items-center gap-1">
                        <DefenderBadge size={36} />
                        <span className="text-[11px] font-medium text-[var(--text-secondary)]">Defender</span>
                      </div>
                      <div className="flex flex-col items-center gap-1">
                        <SharpshooterBadge size={36} />
                        <span className="text-[11px] font-medium text-[var(--text-secondary)]">Target</span>
                      </div>
                      <div className="flex flex-col items-center gap-1">
                        <ChampionBadge size={36} />
                        <span className="text-[11px] font-medium text-[var(--text-secondary)]">Champion</span>
                      </div>
                      <div className="flex flex-col items-center gap-1">
                        <FlameBadge size={36} />
                        <span className="text-[11px] font-medium text-[var(--text-secondary)]">Streak</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What is SAKSHAM & Why It Matters */}
        <section id="why-it-matters" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="max-w-[68ch] mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)] mb-2">
              Why It Matters
            </p>
            <h2 className="heading-2 mb-3">Preparedness turns panic into calm action</h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              SAKSHAM is built for schools, teachers, and students to build practical crisis
              readiness across earthquakes, floods, fires, and severe storms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {[
              {
                icon: <Globe size={20} />,
                stat: '27+',
                title: 'Disaster Types Covered',
                desc: 'From earthquakes and flash floods to cyclones and campus fire emergencies.',
                tone: 'bg-[var(--status-info-soft)] text-[var(--status-info)] border-[var(--status-info-border)]',
              },
              {
                icon: <GraduationCap size={20} />,
                stat: '85%',
                title: 'Preparedness Gap',
                desc: 'Most students lack structured crisis-response training before an emergency strikes.',
                tone: 'bg-[var(--status-warning-soft)] text-[var(--status-warning)] border-[var(--status-warning-border)]',
              },
              {
                icon: <Clock size={20} />,
                stat: '72 hrs',
                title: 'Critical First Window',
                desc: 'Knowing exact evacuation steps and safety protocols protects your entire campus.',
                tone: 'bg-[var(--accent-soft)] text-[var(--accent-primary)] border-[var(--accent-primary)]/20',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl p-5 lg:p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-10 h-10 rounded-lg border flex items-center justify-center ${item.tone}`}>
                      {item.icon}
                    </div>
                    <span className="text-2xl font-bold font-mono tabular-nums text-[var(--text-primary)]">
                      {item.stat}
                    </span>
                  </div>
                  <h3 className="heading-3 mb-1.5">{item.title}</h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="border-y border-[var(--border-default)] bg-[var(--bg-surface)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <div className="max-w-[68ch] mb-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)] mb-2">
                How It Works
              </p>
              <h2 className="heading-2">Three steps to institutional readiness</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
              {[
                {
                  step: '01',
                  icon: <BookOpen size={20} />,
                  title: 'Learn Structured Modules',
                  desc: 'Work through visual, step-by-step guides tailored for each hazard type.',
                  tone: 'bg-[var(--status-info-soft)] text-[var(--status-info)] border-[var(--status-info-border)]',
                },
                {
                  step: '02',
                  icon: <Target size={20} />,
                  title: 'Practice Drills & Scenarios',
                  desc: 'Make real-time decisions in branching disaster simulations and timed quizzes.',
                  tone: 'bg-[var(--accent-soft)] text-[var(--accent-primary)] border-[var(--accent-primary)]/20',
                },
                {
                  step: '03',
                  icon: <Award size={20} />,
                  title: 'Track Readiness Scores',
                  desc: 'Measure individual and class readiness metrics, earn badges, and close weak areas.',
                  tone: 'bg-[var(--status-success-soft)] text-[var(--status-success)] border-[var(--status-success-border)]',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="bg-[var(--bg-canvas)] border border-[var(--border-default)] rounded-xl p-5 lg:p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-10 h-10 rounded-lg border flex items-center justify-center ${item.tone}`}>
                      {item.icon}
                    </div>
                    <span className="text-xs font-mono font-semibold text-[var(--text-muted)]">
                      STEP {item.step}
                    </span>
                  </div>
                  <h3 className="heading-3 mb-1.5">{item.title}</h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* For Everyone */}
        <section id="for-everyone" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="max-w-[68ch] mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)] mb-2">
              Role-Based Workspaces
            </p>
            <h2 className="heading-2">Built for every member of your institution</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {[
              {
                icon: <Users size={20} />,
                role: 'Students',
                desc: 'Complete interactive modules, participate in drills, earn shields, and access emergency guides.',
                tone: 'bg-[var(--accent-soft)] text-[var(--accent-primary)]',
              },
              {
                icon: <BookOpen size={20} />,
                role: 'Teachers',
                desc: 'Author quizzes and scenarios, assign targeted drills, and monitor class readiness in real time.',
                tone: 'bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]',
              },
              {
                icon: <Shield size={20} />,
                role: 'Institutions',
                desc: 'Maintain campus evacuation routes, assembly points, first-aid locations, and emergency contacts.',
                tone: 'bg-[var(--status-info-soft)] text-[var(--status-info)]',
              },
            ].map((item) => (
              <div
                key={item.role}
                className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl p-5 lg:p-6 flex items-start gap-4"
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${item.tone}`}>
                  {item.icon}
                </div>
                <div>
                  <h3 className="heading-3 mb-1">{item.role}</h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Banner */}
          <div className="mt-12 bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl p-6 sm:p-8 lg:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-[60ch]">
              <h2 className="heading-2 mb-1.5">Ready to build a safer campus?</h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)]">
                Register your institution, onboard teachers and students, and start tracking disaster readiness today.
              </p>
            </div>
            <Link
              href="/register"
              className="px-6 py-3 bg-[var(--accent-primary)] text-white font-semibold rounded-lg hover:bg-[var(--accent-primary-hover)] transition-colors min-h-[44px] inline-flex items-center gap-2 text-sm shrink-0"
            >
              <span>Start Learning Now</span>
              <ChevronRight size={16} />
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--border-default)] bg-[var(--bg-surface)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-secondary)]">
          <div className="flex items-center gap-2">
            <Shield className="text-[var(--accent-primary)]" size={16} />
            <span className="font-semibold text-[var(--text-primary)]">SAKSHAM</span>
            <span>· Disaster Readiness &amp; Response Education System</span>
          </div>
          <p className="text-[var(--text-muted)]">© 2026 SAKSHAM. Built for a safer tomorrow.</p>
        </div>
      </footer>
    </div>
  );
}
