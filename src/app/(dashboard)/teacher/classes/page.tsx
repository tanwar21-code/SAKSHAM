'use client';
import React, { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, Users, Plus, ChevronRight } from 'lucide-react';
import Card from '@/components/ui/Card';
import ProgressBar from '@/components/ui/ProgressBar';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Input, { Select, Textarea } from '@/components/ui/Input';
import Modal from '@/components/ui/Modal';

interface Student {
  student_id: number;
  full_name: string;
  roll_number: string;
  readiness_score: number;
  readiness_level: string;
}
interface ClassItem {
  id: number;
  class_name: string;
  section: string;
  student_count: number;
  average_readiness: number;
}
interface Disaster {
  id: number;
  name: string;
}

function ClassesContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const classId = searchParams.get('id');
  const [students, setStudents] = useState<Student[]>([]);
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [disasters, setDisasters] = useState<Disaster[]>([]);
  const [loading, setLoading] = useState(true);
  const [showDrill, setShowDrill] = useState(false);
  const [saving, setSaving] = useState(false);
  const [drill, setDrill] = useState({ title: '', disaster_id: '', instructions: '' });

  useEffect(() => {
    if (!classId) {
      fetch('/api/teacher/classes')
        .then((r) => r.json())
        .then((d) => setClasses(d.classes || []))
        .finally(() => setLoading(false));
      return;
    }
    Promise.all([
      fetch(`/api/teacher/classes/${classId}/students`).then((r) => r.json()),
      fetch('/api/teacher/quizzes').then((r) => r.json()),
    ])
      .then(([s, q]) => {
        setStudents(s.students || []);
        setDisasters(q.disasters || []);
      })
      .finally(() => setLoading(false));
  }, [classId]);

  const createDrill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!classId) return;
    setSaving(true);
    await fetch('/api/teacher/drills', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        class_id: Number(classId),
        disaster_id: Number(drill.disaster_id),
        title: drill.title,
        instructions: drill.instructions,
      }),
    });
    setSaving(false);
    setShowDrill(false);
    setDrill({ title: '', disaster_id: '', instructions: '' });
  };

  if (!classId) {
    return (
      <div className="space-y-6">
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
            <h1 className="heading-1 text-2xl sm:text-3xl">Your Classes</h1>
            <p className="text-sm text-[var(--text-secondary)] mt-0.5">
              Select a class to view student readiness and assign drills
            </p>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-28 skeleton rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {classes.map((c) => (
              <Card key={c.id} interactive onClick={() => router.push(`/teacher/classes?id=${c.id}`)}>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-base font-semibold text-[var(--text-primary)]">
                      {c.class_name} - {c.section}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                      <span className="font-mono tabular-nums">{c.student_count}</span> students
                    </p>
                  </div>
                  <ChevronRight size={16} className="text-[var(--text-muted)]" />
                </div>
                <ProgressBar
                  value={Math.round(c.average_readiness || 0)}
                  size="sm"
                  showLabel
                  label="Average Readiness"
                />
              </Card>
            ))}
            {classes.length === 0 && (
              <div className="sm:col-span-2 lg:col-span-3 text-center py-12 bg-[var(--bg-surface)] rounded-xl border border-[var(--border-default)]">
                <p className="text-sm text-[var(--text-secondary)]">No classes assigned yet.</p>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.push('/teacher/classes')}
            className="p-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] min-h-[40px] min-w-[40px] flex items-center justify-center cursor-pointer"
            aria-label="Back to classes"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="heading-1 text-2xl sm:text-3xl flex items-center gap-2">
              <Users size={22} className="text-[var(--accent-primary)]" />
              Class Students
            </h1>
          </div>
        </div>
        <Button onClick={() => setShowDrill(true)} size="md">
          <Plus size={16} />
          <span className="hidden sm:inline">Assign Drill</span>
        </Button>
      </div>

      {loading ? (
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 skeleton rounded-xl" />
          ))}
        </div>
      ) : students.length === 0 ? (
        <div className="text-center py-12 bg-[var(--bg-surface)] rounded-xl border border-[var(--border-default)]">
          <p className="text-sm text-[var(--text-secondary)]">No students found in this class.</p>
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)]">
            <table className="w-full text-left border-collapse">
              <thead className="sticky top-0 bg-[var(--bg-subtle)] border-b border-[var(--border-default)]">
                <tr>
                  <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    Student
                  </th>
                  <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    Roll Number
                  </th>
                  <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] text-right">
                    Readiness
                  </th>
                  <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] text-right">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-default)]">
                {students.map((s) => (
                  <tr key={s.student_id} className="hover:bg-[var(--bg-subtle)]/50 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-[var(--accent-soft)] flex items-center justify-center text-xs font-bold text-[var(--accent-primary)]">
                          {s.full_name.charAt(0)}
                        </div>
                        <span className="text-sm font-semibold text-[var(--text-primary)]">
                          {s.full_name}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-sm font-mono tabular-nums text-[var(--text-secondary)]">
                      {s.roll_number}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-3">
                        <ProgressBar value={s.readiness_score || 0} size="sm" className="w-24" />
                        <span className="text-sm font-mono tabular-nums font-semibold text-[var(--text-primary)] w-10 text-right">
                          {s.readiness_score || 0}%
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <Badge
                        variant={
                          s.readiness_level === 'Prepared'
                            ? 'success'
                            : s.readiness_level === 'Improving'
                              ? 'warning'
                              : 'danger'
                        }
                      >
                        {s.readiness_level || 'N/A'}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile List */}
          <div className="md:hidden space-y-2.5">
            {students.map((s) => (
              <Card key={s.student_id} padding="sm">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[var(--accent-soft)] flex items-center justify-center text-xs font-bold text-[var(--accent-primary)] shrink-0">
                    {s.full_name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[var(--text-primary)] truncate">
                      {s.full_name}
                    </p>
                    <p className="text-xs font-mono tabular-nums text-[var(--text-secondary)]">
                      Roll: {s.roll_number}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="text-right">
                      <p className="text-xs font-mono tabular-nums font-bold text-[var(--text-primary)]">
                        {s.readiness_score || 0}%
                      </p>
                      <ProgressBar value={s.readiness_score || 0} size="sm" className="w-14" />
                    </div>
                    <Badge
                      variant={
                        s.readiness_level === 'Prepared'
                          ? 'success'
                          : s.readiness_level === 'Improving'
                            ? 'warning'
                            : 'danger'
                      }
                    >
                      {s.readiness_level || 'N/A'}
                    </Badge>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </>
      )}

      <Modal isOpen={showDrill} onClose={() => setShowDrill(false)} title="Assign Drill">
        <form onSubmit={createDrill} className="space-y-4">
          <Input
            label="Title *"
            required
            value={drill.title}
            onChange={(e) => setDrill({ ...drill, title: e.target.value })}
            placeholder="Earthquake classroom drill"
          />
          <Select
            label="Disaster Type *"
            required
            value={drill.disaster_id}
            onChange={(e) => setDrill({ ...drill, disaster_id: e.target.value })}
          >
            <option value="">Select disaster</option>
            {disasters.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </Select>
          <Textarea
            label="Instructions"
            rows={3}
            value={drill.instructions}
            onChange={(e) => setDrill({ ...drill, instructions: e.target.value })}
          />
          <Button type="submit" fullWidth loading={saving}>
            Create Drill
          </Button>
        </form>
      </Modal>
    </div>
  );
}

export default function ClassesPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-4">
          <div className="h-10 w-52 skeleton rounded-lg" />
          <div className="h-24 skeleton rounded-xl" />
        </div>
      }
    >
      <ClassesContent />
    </Suspense>
  );
}
