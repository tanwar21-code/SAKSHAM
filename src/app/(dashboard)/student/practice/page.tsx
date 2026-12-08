'use client';
import React, { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, Trophy, Target, ChevronRight, Siren, FileText } from 'lucide-react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';

interface Quiz {
  id: number;
  title: string;
  description: string;
  passing_score: number;
  disaster_name: string;
  icon: string;
  question_count: number;
  attempts: number;
  best_score: number | null;
}

interface Scenario {
  id: number;
  title: string;
  description: string;
  difficulty: string;
  disaster_name: string;
  icon: string;
  step_count: number;
  attempts: number;
  best_score: number | null;
}

interface Drill {
  id: number;
  title: string;
  instructions: string;
  scheduled_at: string;
  disaster_name: string;
  icon: string;
  class_name: string;
  section: string;
  participated: boolean;
}

function PracticeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialTab = (searchParams.get('tab') || 'quiz') as 'quiz' | 'scenario' | 'drill';
  const [tab, setTab] = useState<'quiz' | 'scenario' | 'drill'>(initialTab);
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [drills, setDrills] = useState<Drill[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    Promise.all([
      fetch('/api/student/quizzes').then((r) => r.json()),
      fetch('/api/student/scenarios').then((r) => r.json()),
      fetch('/api/student/drills').then((r) => r.json()),
    ])
      .then(([qData, sData, dData]) => {
        setQuizzes(qData.quizzes || []);
        setScenarios(sData.scenarios || []);
        setDrills(dData.drills || []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const joinDrill = async (id: number) => {
    await fetch(`/api/student/drills/${id}/participate`, { method: 'POST' });
    load();
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-10 w-60 rounded-lg skeleton" />
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-36 rounded-xl skeleton" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.push('/student')}
            className="p-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] min-h-[40px] min-w-[40px] flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Back to dashboard"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="heading-1 text-2xl sm:text-3xl">Practice &amp; Drills</h1>
            <p className="text-sm text-[var(--text-secondary)] mt-0.5">
              Test your readiness in quizzes, scenarios, and scheduled drills
            </p>
          </div>
        </div>

        {/* Segmented Filter Tabs */}
        <div className="flex bg-[var(--bg-subtle)] border border-[var(--border-default)] rounded-lg p-1 gap-1 sm:w-auto w-full">
          {(
            [
              { id: 'quiz' as const, label: 'Quizzes', icon: <Trophy size={14} /> },
              { id: 'scenario' as const, label: 'Scenarios', icon: <Target size={14} /> },
              { id: 'drill' as const, label: 'Drills', icon: <Siren size={14} /> },
            ]
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2 rounded-md text-xs font-semibold transition-colors min-h-[36px] cursor-pointer ${
                tab === t.id
                  ? 'bg-[var(--accent-primary)] text-white'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Quizzes */}
      {tab === 'quiz' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
          {quizzes.map((q) => (
            <Card key={q.id} onClick={() => router.push(`/student/quiz/${q.id}`)} interactive>
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-default)] flex items-center justify-center text-[var(--accent-primary)] shrink-0">
                  {q.icon ? <span className="text-lg">{q.icon}</span> : <FileText size={18} strokeWidth={1.75} />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-[var(--text-primary)] truncate">
                      {q.title}
                    </p>
                    <ChevronRight size={16} className="text-[var(--text-muted)] shrink-0 mt-0.5" />
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                    {q.disaster_name} ·{' '}
                    <span className="font-mono tabular-nums">{q.question_count}</span> questions
                  </p>
                  <div className="flex flex-wrap items-center gap-2 mt-3">
                    {q.best_score !== null && (
                      <Badge variant={q.best_score >= q.passing_score ? 'success' : 'warning'}>
                        Best: <span className="font-mono tabular-nums">{q.best_score}%</span>
                      </Badge>
                    )}
                    {q.attempts > 0 && (
                      <Badge variant="neutral">
                        <span className="font-mono tabular-nums">{q.attempts}</span> attempt
                        {q.attempts > 1 ? 's' : ''}
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
          {quizzes.length === 0 && (
            <div className="md:col-span-2 xl:col-span-3 text-center py-12 bg-[var(--bg-surface)] rounded-xl border border-[var(--border-default)] p-8">
              <FileText size={32} strokeWidth={1.6} className="mx-auto text-[var(--text-muted)] mb-2.5" />
              <p className="text-sm text-[var(--text-secondary)]">No quizzes available yet.</p>
            </div>
          )}
        </div>
      )}

      {/* Scenarios */}
      {tab === 'scenario' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
          {scenarios.map((s) => (
            <Card key={s.id} onClick={() => router.push(`/student/scenario/${s.id}`)} interactive>
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-default)] flex items-center justify-center text-[var(--accent-secondary)] shrink-0">
                  {s.icon ? <span className="text-lg">{s.icon}</span> : <Target size={18} strokeWidth={1.75} />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-[var(--text-primary)] truncate">
                      {s.title}
                    </p>
                    <ChevronRight size={16} className="text-[var(--text-muted)] shrink-0 mt-0.5" />
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                    {s.disaster_name} ·{' '}
                    <span className="font-mono tabular-nums">{s.step_count}</span> decisions
                  </p>
                  <div className="flex flex-wrap items-center gap-2 mt-3">
                    <Badge
                      variant={
                        s.difficulty === 'beginner'
                          ? 'success'
                          : s.difficulty === 'intermediate'
                            ? 'warning'
                            : 'danger'
                      }
                    >
                      {s.difficulty}
                    </Badge>
                    {s.best_score !== null && (
                      <Badge variant={s.best_score >= 70 ? 'success' : 'warning'}>
                        Best: <span className="font-mono tabular-nums">{s.best_score}%</span>
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
          {scenarios.length === 0 && (
            <div className="md:col-span-2 xl:col-span-3 text-center py-12 bg-[var(--bg-surface)] rounded-xl border border-[var(--border-default)] p-8">
              <Target size={32} strokeWidth={1.6} className="mx-auto text-[var(--text-muted)] mb-2.5" />
              <p className="text-sm text-[var(--text-secondary)]">No scenarios available yet.</p>
            </div>
          )}
        </div>
      )}

      {/* Drills */}
      {tab === 'drill' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
          {drills.map((d) => (
            <Card key={d.id} className="flex flex-col justify-between h-full">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-default)] flex items-center justify-center text-[var(--status-warning)] shrink-0">
                  {d.icon ? <span className="text-lg">{d.icon}</span> : <Siren size={18} strokeWidth={1.75} />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[var(--text-primary)]">{d.title}</p>
                  <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                    {d.disaster_name} · {d.class_name}-{d.section}
                  </p>
                  {d.instructions && (
                    <p className="text-xs text-[var(--text-secondary)] mt-2.5 bg-[var(--bg-subtle)] border border-[var(--border-default)] p-2.5 rounded-lg leading-relaxed">
                      {d.instructions}
                    </p>
                  )}
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-[var(--border-default)] flex justify-end">
                {d.participated ? (
                  <Badge variant="success">Participated</Badge>
                ) : (
                  <Button size="sm" onClick={() => joinDrill(d.id)}>
                    Mark participation
                  </Button>
                )}
              </div>
            </Card>
          ))}
          {drills.length === 0 && (
            <div className="md:col-span-2 xl:col-span-3 text-center py-12 bg-[var(--bg-surface)] rounded-xl border border-[var(--border-default)] p-8">
              <Siren size={32} strokeWidth={1.6} className="mx-auto text-[var(--text-muted)] mb-2.5" />
              <p className="text-sm text-[var(--text-secondary)]">
                No class drills assigned yet.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function PracticePage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-4">
          <div className="h-10 w-60 skeleton rounded-lg" />
          <div className="h-32 skeleton rounded-xl" />
        </div>
      }
    >
      <PracticeContent />
    </Suspense>
  );
}
