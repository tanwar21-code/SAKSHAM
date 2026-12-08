'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Plus, Send, ClipboardList } from 'lucide-react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Input, { Select, Textarea } from '@/components/ui/Input';
import Modal from '@/components/ui/Modal';

function AssignStudents({ quizId, onClose }: { quizId: number | null; onClose: () => void }) {
  interface Student {
    student_id: number;
    full_name: string;
    roll_number: string;
    readiness_score: number;
    readiness_level: string;
  }
  const [students, setStudents] = React.useState<Student[]>([]);
  const [loadingStudents, setLoadingStudents] = React.useState(false);
  const [selected, setSelected] = React.useState<number[]>([]);
  const [search, setSearch] = React.useState('');
  const [saving, setSaving] = React.useState(false);

  const load = async (q = '', readiness_lt?: number) => {
    setLoadingStudents(true);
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
      setLoadingStudents(false);
    }
  };

  React.useEffect(() => {
    load();
  }, []);

  const toggle = (id: number) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const assignSelected = async (assignAll = false, readiness_lt?: number) => {
    if (!quizId) return;
    setSaving(true);
    try {
      if (assignAll) {
        await fetch('/api/teacher/quizzes/assign', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ quiz_id: quizId, assign_to_all: true }),
        });
      } else if (readiness_lt) {
        await fetch('/api/teacher/quizzes/assign', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            quiz_id: quizId,
            assign_to_all: false,
            student_ids: students
              .filter((s) => Number(s.readiness_score) < readiness_lt)
              .map((s) => s.student_id),
          }),
        });
      } else {
        await fetch('/api/teacher/quizzes/assign', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ quiz_id: quizId, student_ids: selected }),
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
        <Button onClick={() => assignSelected(true)} loading={saving} size="sm">
          Assign All
        </Button>
        <Button onClick={() => assignSelected(false, 60)} loading={saving} variant="outline" size="sm">
          &lt;60% Prepared
        </Button>
        <Button onClick={() => assignSelected(false, 40)} loading={saving} variant="outline" size="sm">
          &lt;40% Prepared
        </Button>
      </div>

      <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
        {loadingStudents ? (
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

      <Button fullWidth loading={saving} onClick={() => assignSelected(false)}>
        Assign Selected
      </Button>
    </div>
  );
}

interface QuizItem {
  id: number;
  title: string;
  description: string;
  passing_score: number;
  is_published: boolean;
  disaster_name: string;
  question_count: number;
  assignment_count: number;
}
interface Disaster {
  id: number;
  name: string;
  icon: string;
}

interface DraftQuestion {
  question_text: string;
  explanation: string;
  options: { option_text: string; is_correct: boolean }[];
}

const emptyQuestion = (): DraftQuestion => ({
  question_text: '',
  explanation: '',
  options: [
    { option_text: '', is_correct: true },
    { option_text: '', is_correct: false },
    { option_text: '', is_correct: false },
    { option_text: '', is_correct: false },
  ],
});

export default function TeacherQuizzesPage() {
  const router = useRouter();
  const [quizzes, setQuizzes] = useState<QuizItem[]>([]);
  const [disasters, setDisasters] = useState<Disaster[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [assignQuizId, setAssignQuizId] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ disaster_id: '', title: '', description: '', passing_score: '70' });
  const [questions, setQuestions] = useState<DraftQuestion[]>([emptyQuestion()]);

  const load = () => {
    fetch('/api/teacher/quizzes')
      .then((r) => r.json())
      .then((q) => {
        setQuizzes(q.quizzes || []);
        setDisasters(q.disasters || []);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const createQuiz = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const res = await fetch('/api/teacher/quizzes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        disaster_id: Number(form.disaster_id),
        title: form.title,
        description: form.description,
        passing_score: Number(form.passing_score) || 70,
        is_published: true,
        questions,
      }),
    });
    setSaving(false);
    if (res.ok) {
      setShowCreate(false);
      setForm({ disaster_id: '', title: '', description: '', passing_score: '70' });
      setQuestions([emptyQuestion()]);
      load();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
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
            <h1 className="heading-1 text-2xl sm:text-3xl">Quizzes</h1>
            <p className="text-sm text-[var(--text-secondary)] mt-0.5">
              Author assessments and assign them to students
            </p>
          </div>
        </div>
        <Button onClick={() => setShowCreate(true)} size="md">
          <Plus size={16} />
          <span className="hidden sm:inline">Create Quiz</span>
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
          {quizzes.map((q) => (
            <Card key={q.id} className="flex flex-col justify-between h-full">
              <div>
                <p className="text-base font-semibold text-[var(--text-primary)]">{q.title}</p>
                <p className="text-xs text-[var(--text-secondary)] mt-1">
                  {q.disaster_name} ·{' '}
                  <span className="font-mono tabular-nums">{q.question_count}</span> questions
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  <Badge variant={q.is_published ? 'success' : 'neutral'}>
                    {q.is_published ? 'Published' : 'Draft'}
                  </Badge>
                  <Badge variant="info">
                    <span className="font-mono tabular-nums">{q.assignment_count}</span> assigned
                  </Badge>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-[var(--border-default)] flex justify-end">
                <Button size="sm" variant="outline" onClick={() => setAssignQuizId(q.id)}>
                  <Send size={14} /> Assign
                </Button>
              </div>
            </Card>
          ))}
          {quizzes.length === 0 && (
            <Card className="md:col-span-2 xl:col-span-3 text-center py-12">
              <ClipboardList size={32} strokeWidth={1.6} className="mx-auto text-[var(--text-muted)] mb-3" />
              <p className="text-sm text-[var(--text-secondary)]">
                No quizzes yet. Create one or run the seed script.
              </p>
            </Card>
          )}
        </div>
      )}

      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Create Quiz" size="xl">
        <form onSubmit={createQuiz} className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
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
            <Input
              label="Passing Score (%)"
              type="number"
              value={form.passing_score}
              onChange={(e) => setForm({ ...form, passing_score: e.target.value })}
            />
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

          {questions.map((q, qi) => (
            <div
              key={qi}
              className="border border-[var(--border-default)] bg-[var(--bg-subtle)]/40 rounded-xl p-4 space-y-3"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                Question {qi + 1}
              </p>
              <Textarea
                label="Question text"
                required
                rows={2}
                value={q.question_text}
                onChange={(e) => {
                  const next = [...questions];
                  next[qi].question_text = e.target.value;
                  setQuestions(next);
                }}
              />
              <div className="space-y-2">
                {q.options.map((opt, oi) => (
                  <div key={oi} className="flex items-center gap-2.5">
                    <input
                      type="radio"
                      name={`correct-${qi}`}
                      checked={opt.is_correct}
                      onChange={() => {
                        const next = [...questions];
                        next[qi].options = next[qi].options.map((o, i) => ({
                          ...o,
                          is_correct: i === oi,
                        }));
                        setQuestions(next);
                      }}
                      className="accent-[var(--accent-primary)] h-4 w-4 cursor-pointer"
                    />
                    <input
                      className="flex-1 min-h-[40px] px-3 py-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-sm focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)]/20"
                      placeholder={`Option ${oi + 1}`}
                      value={opt.option_text}
                      onChange={(e) => {
                        const next = [...questions];
                        next[qi].options[oi].option_text = e.target.value;
                        setQuestions(next);
                      }}
                      required
                    />
                  </div>
                ))}
              </div>
              <Input
                label="Explanation"
                value={q.explanation}
                onChange={(e) => {
                  const next = [...questions];
                  next[qi].explanation = e.target.value;
                  setQuestions(next);
                }}
              />
            </div>
          ))}
          <Button
            type="button"
            variant="outline"
            fullWidth
            onClick={() => setQuestions([...questions, emptyQuestion()])}
          >
            Add Question
          </Button>
          <Button type="submit" fullWidth loading={saving}>
            Create Quiz
          </Button>
        </form>
      </Modal>

      <Modal
        isOpen={assignQuizId !== null}
        onClose={() => setAssignQuizId(null)}
        title="Assign Quiz to Students"
      >
        <AssignStudents
          quizId={assignQuizId}
          onClose={() => {
            setAssignQuizId(null);
            load();
          }}
        />
      </Modal>
    </div>
  );
}
