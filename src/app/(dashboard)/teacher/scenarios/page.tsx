'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Plus, Send, Target } from 'lucide-react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Input, { Select, Textarea } from '@/components/ui/Input';
import Modal from '@/components/ui/Modal';

function AssignStudentsScenario({
  scenarioId,
  onClose,
}: {
  scenarioId: number | null;
  onClose: () => void;
}) {
  interface Student {
    student_id: number;
    full_name: string;
    roll_number: string;
    readiness_score: number;
    readiness_level: string;
  }
  const [students, setStudents] = React.useState<Student[]>([]);
  const [selected, setSelected] = React.useState<number[]>([]);
  const [search, setSearch] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [saving, setSaving] = React.useState(false);

  const load = React.useCallback(async (q = '', readiness_lt?: number) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (q) params.set('q', q);
      if (readiness_lt) params.set('readiness_lt', String(readiness_lt));
      const res = await fetch(`/api/teacher/students?${params.toString()}`);
      const d = await res.json();
      setStudents(d.students || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    load();
  }, [load]);

  const toggle = (id: number) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const assign = async (assignAll = false, readiness_lt?: number) => {
    if (!scenarioId) return;
    setSaving(true);
    try {
      if (assignAll) {
        await fetch('/api/teacher/scenarios/assign', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ scenario_id: scenarioId, assign_to_all: true }),
        });
      } else if (readiness_lt) {
        await fetch('/api/teacher/scenarios/assign', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            scenario_id: scenarioId,
            student_ids: students
              .filter((s) => Number(s.readiness_score) < readiness_lt)
              .map((s) => s.student_id),
          }),
        });
      } else {
        await fetch('/api/teacher/scenarios/assign', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ scenario_id: scenarioId, student_ids: selected }),
        });
      }
      onClose();
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2 items-end">
        <div className="flex-1">
          <Input label="Search students" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Button onClick={() => load(search)} variant="outline">
          Search
        </Button>
        <Button
          onClick={() => {
            setSearch('');
            load();
          }}
          variant="ghost"
        >
          Clear
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <Button onClick={() => assign(true)} size="sm">
          Assign All
        </Button>
        <Button onClick={() => assign(false, 60)} variant="outline" size="sm">
          &lt;60% Prepared
        </Button>
        <Button onClick={() => assign(false, 40)} variant="outline" size="sm">
          &lt;40% Prepared
        </Button>
      </div>

      <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
        {loading ? (
          <p className="text-xs text-[var(--text-secondary)] py-4 text-center">Loading...</p>
        ) : (
          students.map((s) => (
            <label
              key={s.student_id}
              className="flex items-center gap-3 p-2.5 rounded-lg border border-[var(--border-default)] hover:bg-[var(--bg-subtle)]/50 cursor-pointer transition-colors"
            >
              <input
                type="checkbox"
                checked={selected.includes(s.student_id)}
                onChange={() => toggle(s.student_id)}
                className="accent-[var(--accent-primary)] h-4 w-4 rounded"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[var(--text-primary)] truncate">
                  {s.full_name}
                </p>
                <p className="text-xs font-mono tabular-nums text-[var(--text-secondary)]">
                  Roll: {s.roll_number}
                </p>
              </div>
              <span className="text-xs font-mono tabular-nums font-bold text-[var(--text-primary)]">
                {s.readiness_score}%
              </span>
            </label>
          ))
        )}
      </div>

      <Button fullWidth loading={saving} onClick={() => assign(false)}>
        Assign Selected
      </Button>
    </div>
  );
}

interface ScenarioItem {
  id: number;
  title: string;
  description: string;
  difficulty: string;
  is_published: boolean;
  disaster_name: string;
  step_count: number;
}
interface Disaster {
  id: number;
  name: string;
  icon: string;
}
interface DraftStep {
  situation_text: string;
  options: { option_text: string; is_best_choice: boolean; feedback: string; score: number }[];
}

const emptyStep = (): DraftStep => ({
  situation_text: '',
  options: [
    { option_text: '', is_best_choice: true, feedback: 'Best choice.', score: 10 },
    { option_text: '', is_best_choice: false, feedback: 'Not the safest option.', score: 3 },
    { option_text: '', is_best_choice: false, feedback: 'Risky in this situation.', score: 2 },
  ],
});

export default function TeacherScenariosPage() {
  const router = useRouter();
  const [scenarios, setScenarios] = useState<ScenarioItem[]>([]);
  const [disasters, setDisasters] = useState<Disaster[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [assignId, setAssignId] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    disaster_id: '',
    title: '',
    description: '',
    difficulty: 'beginner',
  });
  const [steps, setSteps] = useState<DraftStep[]>([emptyStep()]);

  const load = () => {
    fetch('/api/teacher/scenarios')
      .then((r) => r.json())
      .then((s) => {
        setScenarios(s.scenarios || []);
        setDisasters(s.disasters || []);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const createScenario = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const res = await fetch('/api/teacher/scenarios', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        disaster_id: Number(form.disaster_id),
        is_published: true,
        steps,
      }),
    });
    setSaving(false);
    if (res.ok) {
      setShowCreate(false);
      setForm({ disaster_id: '', title: '', description: '', difficulty: 'beginner' });
      setSteps([emptyStep()]);
      load();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.push('/teacher')}
            className="p-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] min-h-[40px] min-w-[40px] flex items-center justify-center cursor-pointer"
            aria-label="Back to dashboard"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="heading-1 text-2xl sm:text-3xl">Scenarios &amp; Drills</h1>
            <p className="text-sm text-[var(--text-secondary)] mt-0.5">
              Build interactive branching simulations for students
            </p>
          </div>
        </div>
        <Button onClick={() => setShowCreate(true)} size="md">
          <Plus size={16} />
          <span className="hidden sm:inline">Create Scenario</span>
        </Button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 skeleton rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
          {scenarios.map((s) => (
            <Card key={s.id} className="flex flex-col justify-between h-full">
              <div>
                <p className="text-base font-semibold text-[var(--text-primary)]">{s.title}</p>
                <p className="text-xs text-[var(--text-secondary)] mt-1">
                  {s.disaster_name} ·{' '}
                  <span className="font-mono tabular-nums">{s.step_count}</span> steps
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  <Badge variant={s.difficulty === 'beginner' ? 'success' : 'warning'}>
                    {s.difficulty}
                  </Badge>
                  <Badge variant={s.is_published ? 'info' : 'neutral'}>
                    {s.is_published ? 'Published' : 'Draft'}
                  </Badge>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-[var(--border-default)] flex justify-end">
                <Button size="sm" variant="outline" onClick={() => setAssignId(s.id)}>
                  <Send size={14} /> Assign
                </Button>
              </div>
            </Card>
          ))}
          {scenarios.length === 0 && (
            <Card className="md:col-span-2 xl:col-span-3 text-center py-12">
              <Target size={32} strokeWidth={1.6} className="mx-auto text-[var(--text-muted)] mb-3" />
              <p className="text-sm text-[var(--text-secondary)]">No scenarios yet.</p>
            </Card>
          )}
        </div>
      )}

      <Modal
        isOpen={showCreate}
        onClose={() => setShowCreate(false)}
        title="Create Scenario"
        size="xl"
      >
        <form onSubmit={createScenario} className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="Disaster *"
              required
              value={form.disaster_id}
              onChange={(e) => setForm({ ...form, disaster_id: e.target.value })}
            >
              <option value="">Select disaster</option>
              {disasters.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.icon} {d.name}
                </option>
              ))}
            </Select>
            <Select
              label="Difficulty"
              value={form.difficulty}
              onChange={(e) => setForm({ ...form, difficulty: e.target.value })}
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </Select>
          </div>
          <Input
            label="Title *"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <Textarea
            label="Description"
            rows={2}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          {steps.map((step, si) => (
            <div
              key={si}
              className="border border-[var(--border-default)] bg-[var(--bg-subtle)]/40 rounded-xl p-4 space-y-3"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                Step {si + 1}
              </p>
              <Textarea
                label="Situation"
                required
                rows={3}
                value={step.situation_text}
                onChange={(e) => {
                  const next = [...steps];
                  next[si].situation_text = e.target.value;
                  setSteps(next);
                }}
              />
              <div className="space-y-2">
                {step.options.map((opt, oi) => (
                  <div key={oi} className="flex items-center gap-2.5">
                    <input
                      type="radio"
                      name={`best-${si}`}
                      checked={opt.is_best_choice}
                      onChange={() => {
                        const next = [...steps];
                        next[si].options = next[si].options.map((o, i) => ({
                          ...o,
                          is_best_choice: i === oi,
                          score: i === oi ? 10 : 3,
                        }));
                        setSteps(next);
                      }}
                      className="accent-[var(--accent-primary)] h-4 w-4 cursor-pointer"
                    />
                    <input
                      className="flex-1 min-h-[40px] px-3 py-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-sm focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)]/20"
                      placeholder={`Choice ${oi + 1}`}
                      required
                      value={opt.option_text}
                      onChange={(e) => {
                        const next = [...steps];
                        next[si].options[oi].option_text = e.target.value;
                        setSteps(next);
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
          <Button
            type="button"
            variant="outline"
            fullWidth
            onClick={() => setSteps([...steps, emptyStep()])}
          >
            Add Step
          </Button>
          <Button type="submit" fullWidth loading={saving}>
            Create Scenario
          </Button>
        </form>
      </Modal>

      <Modal
        isOpen={assignId !== null}
        onClose={() => setAssignId(null)}
        title="Assign Scenario"
      >
        <AssignStudentsScenario scenarioId={assignId} onClose={() => setAssignId(null)} />
      </Modal>
    </div>
  );
}
