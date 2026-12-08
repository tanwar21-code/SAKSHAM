'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Clock, ChevronRight, BookOpen } from 'lucide-react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import ProgressBar from '@/components/ui/ProgressBar';
import {
  FloodIllustration,
  EarthquakeIllustration,
  FireIllustration,
  CycloneIllustration,
} from '@/components/graphics/DisasterGraphics';

interface Module {
  id: number;
  title: string;
  description: string;
  difficulty: string;
  estimated_minutes: number;
  disaster_name: string;
  icon: string;
  progress_percentage: number | null;
  completed: boolean;
}

export default function LearnPage() {
  const router = useRouter();
  const [modules, setModules] = useState<Module[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/student/modules')
      .then((res) => res.json())
      .then((data) => setModules(data.modules || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const grouped = modules.reduce<Record<string, { icon: string; modules: Module[] }>>((acc, mod) => {
    if (!acc[mod.disaster_name]) acc[mod.disaster_name] = { icon: mod.icon, modules: [] };
    acc[mod.disaster_name].modules.push(mod);
    return acc;
  }, {});

  const renderDisasterGraphic = (name: string) => {
    const lower = name.toLowerCase();
    if (lower.includes('flood')) return <FloodIllustration size={52} />;
    if (lower.includes('earthquake')) return <EarthquakeIllustration size={52} />;
    if (lower.includes('fire')) return <FireIllustration size={52} />;
    return <CycloneIllustration size={52} />;
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-10 w-64 rounded-lg skeleton" />
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-44 rounded-xl skeleton" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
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
          <h1 className="heading-1 text-2xl sm:text-3xl">Learning Modules</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-0.5">
            Master life-saving disaster preparedness skills step-by-step
          </p>
        </div>
      </div>

      {/* Grouped Module Grids */}
      {Object.entries(grouped).map(([disasterName, { icon, modules: mods }]) => (
        <section key={disasterName} className="space-y-4">
          <div className="flex items-center justify-between border-b border-[var(--border-default)] pb-2.5">
            <div className="flex items-center gap-2.5">
              <span className="text-xl">{icon}</span>
              <h2 className="heading-3">{disasterName}</h2>
            </div>
            <Badge variant="neutral">
              <span className="font-mono tabular-nums">{mods.length}</span> module{mods.length !== 1 ? 's' : ''}
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
            {mods.map((mod) => (
              <Card
                key={mod.id}
                onClick={() => router.push(`/student/learn/${mod.id}`)}
                interactive
                className="flex flex-col justify-between h-full"
              >
                <div>
                  <div className="flex items-start gap-3.5 mb-3">
                    {renderDisasterGraphic(disasterName)}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-[var(--text-primary)] line-clamp-2">
                          {mod.title}
                        </p>
                        <ChevronRight size={16} className="text-[var(--text-muted)] shrink-0 mt-0.5" />
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-xs font-mono tabular-nums text-[var(--text-secondary)] flex items-center gap-1">
                          <Clock size={12} /> {mod.estimated_minutes} min
                        </span>
                        <Badge
                          variant={
                            mod.difficulty === 'beginner'
                              ? 'success'
                              : mod.difficulty === 'intermediate'
                                ? 'warning'
                                : 'danger'
                          }
                        >
                          {mod.difficulty}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] line-clamp-2 leading-relaxed mb-4">
                    {mod.description}
                  </p>
                </div>

                <ProgressBar value={mod.progress_percentage || 0} size="sm" showLabel />
              </Card>
            ))}
          </div>
        </section>
      ))}

      {modules.length === 0 && (
        <div className="text-center py-14 bg-[var(--bg-surface)] rounded-xl border border-[var(--border-default)] p-8 max-w-xl mx-auto">
          <BookOpen className="mx-auto text-[var(--text-muted)] mb-3" size={36} />
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            No learning modules available yet.
          </p>
          <p className="text-xs text-[var(--text-secondary)] mt-1">
            Check back soon for updated coursework.
          </p>
        </div>
      )}
    </div>
  );
}
