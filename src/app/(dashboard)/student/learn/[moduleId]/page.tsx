'use client';
import React, { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import Button from '@/components/ui/Button';
import ProgressBar from '@/components/ui/ProgressBar';

interface Lesson {
  id: number;
  title: string;
  lesson_type: string;
  content: string;
  display_order: number;
}

interface ModuleData {
  module: { id: number; title: string; disaster_name: string; icon: string };
  lessons: Lesson[];
  progress: { progress_percentage: number; completed: boolean };
  relatedQuiz: { id: number; title: string } | null;
}

export default function LessonViewer() {
  const router = useRouter();
  const params = useParams();
  const moduleId = params.moduleId as string;
  const [data, setData] = useState<ModuleData | null>(null);
  const [currentLesson, setCurrentLesson] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/student/modules/${moduleId}`)
      .then((res) => res.json())
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [moduleId]);

  const updateProgress = async (lessonIndex: number) => {
    if (!data) return;
    const total = data.lessons.length;
    const progressPct = Math.round(((lessonIndex + 1) / total) * 100);
    const completed = lessonIndex >= total - 1;

    await fetch(`/api/student/modules/${moduleId}/progress`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ progress_percentage: progressPct, completed }),
    });
  };

  const goToLesson = (index: number) => {
    setCurrentLesson(index);
    updateProgress(index);
    window.scrollTo(0, 0);
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto space-y-4">
        <div className="h-10 skeleton rounded-lg w-2/3" />
        <div className="h-72 skeleton rounded-xl" />
      </div>
    );
  }

  if (!data || !data.lessons.length) {
    return (
      <div className="max-w-lg mx-auto py-12 text-center bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl p-6">
        <p className="text-sm text-[var(--text-secondary)]">No lessons found for this module.</p>
        <Button onClick={() => router.push('/student/learn')} className="mt-4">
          Back to Modules
        </Button>
      </div>
    );
  }

  const lesson = data.lessons[currentLesson];
  const isLast = currentLesson === data.lessons.length - 1;
  const isFirst = currentLesson === 0;
  const progress = ((currentLesson + 1) / data.lessons.length) * 100;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => router.push('/student/learn')}
            className="p-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] min-h-[40px] min-w-[40px] flex items-center justify-center transition-colors cursor-pointer shrink-0"
            aria-label="Back to modules"
          >
            <ArrowLeft size={18} />
          </button>
          <div className="min-w-0">
            <p className="text-xs font-medium text-[var(--text-secondary)]">
              {data.module.icon} {data.module.disaster_name}
            </p>
            <h1 className="heading-2 truncate">{data.module.title}</h1>
          </div>
        </div>

        <span className="text-xs font-mono tabular-nums font-semibold px-3 py-1 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-default)] text-[var(--text-primary)] shrink-0">
          Lesson {currentLesson + 1} / {data.lessons.length}
        </span>
      </div>

      <ProgressBar value={progress} size="sm" />

      {/* Desktop 12-col Split: Outline + Reading Pane */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Lesson Outline Sidebar on Desktop */}
        <aside className="hidden lg:block lg:col-span-4 bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] px-2 mb-3">
            Module Outline
          </p>
          <div className="space-y-1">
            {data.lessons.map((item, idx) => {
              const active = idx === currentLesson;
              const visited = idx < currentLesson;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goToLesson(idx)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-left text-xs transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] font-medium'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full text-[11px] font-mono tabular-nums flex items-center justify-center shrink-0 ${
                      active
                        ? 'bg-[var(--accent-primary)] text-white'
                        : visited
                          ? 'bg-[var(--status-success-soft)] text-[var(--status-success)]'
                          : 'bg-[var(--bg-subtle)] text-[var(--text-muted)]'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <span className="truncate">{item.title}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Main Lesson Reading Pane */}
        <div className="lg:col-span-8 space-y-5">
          <article className="bg-[var(--bg-surface)] rounded-xl border border-[var(--border-default)] p-5 sm:p-6 lg:p-8 animate-fade-in">
            <h2 className="heading-2 mb-4 pb-3 border-b border-[var(--border-default)]">
              {lesson.title}
            </h2>
            <div
              className="max-w-[68ch] text-[var(--text-secondary)] leading-relaxed
                [&_h3]:text-[var(--text-primary)] [&_h3]:font-semibold [&_h3]:text-base [&_h3]:mt-5 [&_h3]:mb-2
                [&_h4]:text-[var(--text-primary)] [&_h4]:font-semibold [&_h4]:text-sm [&_h4]:mt-4 [&_h4]:mb-1.5
                [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_ul]:my-2
                [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-1.5 [&_ol]:my-2
                [&_li]:text-sm [&_li]:leading-relaxed
                [&_p]:text-sm sm:[&_p]:text-[15px] [&_p]:mb-3 [&_p]:leading-relaxed
                [&_strong]:text-[var(--text-primary)] [&_strong]:font-semibold
                [&_.do]:bg-[var(--status-success-soft)] [&_.do]:text-[var(--text-primary)] [&_.do]:border-l-4 [&_.do]:border-[var(--status-success)] [&_.do]:p-3.5 [&_.do]:rounded-r-lg [&_.do]:my-3
                [&_.dont]:bg-[var(--status-danger-soft)] [&_.dont]:text-[var(--text-primary)] [&_.dont]:border-l-4 [&_.dont]:border-[var(--status-danger)] [&_.dont]:p-3.5 [&_.dont]:rounded-r-lg [&_.dont]:my-3"
              dangerouslySetInnerHTML={{ __html: lesson.content }}
            />
          </article>

          {/* Navigation Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {!isFirst && (
              <Button variant="outline" onClick={() => goToLesson(currentLesson - 1)} className="sm:w-auto">
                <ArrowLeft size={16} />
                Previous Lesson
              </Button>
            )}
            <div className="flex-1" />
            {!isLast ? (
              <Button onClick={() => goToLesson(currentLesson + 1)} className="sm:w-auto">
                Next Lesson
                <ArrowRight size={16} />
              </Button>
            ) : (
              <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="inline-flex items-center gap-2 text-[var(--status-success)] text-sm font-semibold px-3 py-2 rounded-lg bg-[var(--status-success-soft)] border border-[var(--status-success-border)] justify-center">
                  <CheckCircle2 size={17} />
                  <span>Module Complete!</span>
                </div>
                {data.relatedQuiz && (
                  <Button onClick={() => router.push(`/student/quiz/${data.relatedQuiz!.id}`)}>
                    Take Quiz: {data.relatedQuiz.title}
                  </Button>
                )}
                <Button variant="outline" onClick={() => router.push('/student/learn')}>
                  Back to Modules
                </Button>
              </div>
            )}
          </div>

          {/* Mobile Lesson Stepper Dots */}
          <div className="flex lg:hidden justify-center gap-2 pt-2">
            {data.lessons.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goToLesson(i)}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  i === currentLesson
                    ? 'w-6 bg-[var(--accent-primary)]'
                    : i < currentLesson
                      ? 'w-2.5 bg-[var(--accent-primary)]/40'
                      : 'w-2.5 bg-[var(--border-strong)]'
                }`}
                aria-label={`Lesson ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
