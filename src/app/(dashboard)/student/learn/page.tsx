'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Clock, ChevronRight, BookOpen } from 'lucide-react';
import Card from '@/components/ui/Card';
import ProgressBar from '@/components/ui/ProgressBar';
import { FloodIllustration, EarthquakeIllustration, FireIllustration, CycloneIllustration } from '@/components/graphics/DisasterGraphics';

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
      .then(res => res.json())
      .then(data => setModules(data.modules || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  // Group by disaster
  const grouped = modules.reduce<Record<string, { icon: string; modules: Module[] }>>((acc, mod) => {
    if (!acc[mod.disaster_name]) acc[mod.disaster_name] = { icon: mod.icon, modules: [] };
    acc[mod.disaster_name].modules.push(mod);
    return acc;
  }, {});

  const renderDisasterGraphic = (name: string) => {
    const lower = name.toLowerCase();
    if (lower.includes('flood')) return <FloodIllustration size={48} />;
    if (lower.includes('earthquake')) return <EarthquakeIllustration size={48} />;
    if (lower.includes('fire')) return <FireIllustration size={48} />;
    return <CycloneIllustration size={48} />;
  };

  if (loading) {
    return (
      <div className="max-w-lg mx-auto px-4 pt-6 pb-nav">
        {[1, 2, 3].map(i => <div key={i} className="h-32 rounded-2xl skeleton mb-3" />)}
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 pt-4 pb-nav">
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => router.push('/student')}
          className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.08] min-h-[44px] min-w-[44px] flex items-center justify-center transition-colors cursor-pointer"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">Learning Modules</h1>
          <p className="text-xs text-slate-400">Master life-saving skills step-by-step</p>
        </div>
      </div>

      {Object.entries(grouped).map(([disasterName, { icon, modules: mods }]) => (
        <div key={disasterName} className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl">{icon}</span>
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">{disasterName}</h2>
          </div>
          <div className="space-y-2.5 stagger-children">
            {mods.map(mod => (
              <Card key={mod.id} onClick={() => router.push(`/student/learn/${mod.id}`)} interactive>
                <div className="flex items-start gap-3.5">
                  <div className="shrink-0 mt-0.5">
                    {renderDisasterGraphic(disasterName)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-white mb-0.5 truncate">{mod.title}</p>
                    <p className="text-xs text-slate-400 line-clamp-2 mb-2 leading-relaxed">{mod.description}</p>
                    <div className="flex items-center gap-2.5">
                      <span className="text-[10px] text-slate-400 flex items-center gap-1">
                        <Clock size={11} /> {mod.estimated_minutes} min
                      </span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                        mod.difficulty === 'beginner' ? 'bg-emerald-500/15 text-[#4ADE80] border border-emerald-500/30' :
                        mod.difficulty === 'intermediate' ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30' :
                        'bg-rose-500/15 text-rose-300 border border-rose-500/30'
                      }`}>
                        {mod.difficulty}
                      </span>
                    </div>
                    <div className="mt-2.5">
                      <ProgressBar value={mod.progress_percentage || 0} size="sm" showLabel />
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-slate-500 mt-1 shrink-0" />
                </div>
              </Card>
            ))}
          </div>
        </div>
      ))}

      {modules.length === 0 && (
        <div className="text-center py-12 bg-[#121723] rounded-2xl border border-white/[0.08] p-8">
          <BookOpen className="mx-auto text-slate-500 mb-3" size={36} />
          <p className="text-sm font-medium text-slate-300">No learning modules available yet.</p>
          <p className="text-xs text-slate-500 mt-1">Check back soon for updated coursework.</p>
        </div>
      )}
    </div>
  );
}
