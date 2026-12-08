'use client';
import React, { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Search } from 'lucide-react';
import Card from '@/components/ui/Card';
import ProgressBar from '@/components/ui/ProgressBar';
import Badge from '@/components/ui/Badge';
import Input from '@/components/ui/Input';

export default function StudentsPage() {
  const router = useRouter();
  interface Student {
    student_id: number;
    full_name: string;
    roll_number: string;
    readiness_score: number;
    readiness_level: string;
  }
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');
  const [sort, setSort] = useState('readiness_desc');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (q) params.set('q', q);
      if (sort) params.set('sort', sort);
      const res = await fetch(`/api/teacher/students?${params.toString()}`);
      const d = await res.json();
      setStudents(d.students || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [q, sort]);

  useEffect(() => {
    load();
  }, [load]);

  const getBadgeVariant = (level: string) => {
    if (level === 'Prepared') return 'success';
    if (level === 'Improving') return 'warning';
    return 'danger';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => router.push('/teacher')}
          className="p-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] min-h-[40px] min-w-[40px] flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Back to dashboard"
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <h1 className="heading-1 text-2xl sm:text-3xl">Student Roster</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-0.5">
            Monitor readiness levels and individual progress across classes
          </p>
        </div>
      </div>

      {/* Filter & Sort Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="w-full md:max-w-sm">
          <Input
            placeholder="Search by student name or roll number..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            icon={<Search size={16} />}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 md:pb-0">
          {[
            { id: 'readiness_desc', label: 'Top Prepared' },
            { id: 'readiness_asc', label: 'Least Prepared' },
            { id: 'name_asc', label: 'Name A–Z' },
            { id: 'name_desc', label: 'Name Z–A' },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setSort(btn.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors min-h-[38px] cursor-pointer ${
                sort === btn.id
                  ? 'bg-[var(--accent-primary)] text-white'
                  : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-default)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-16 skeleton rounded-xl" />
          ))}
        </div>
      ) : students.length === 0 ? (
        <div className="text-center py-12 bg-[var(--bg-surface)] rounded-xl border border-[var(--border-default)] p-6">
          <p className="text-sm text-[var(--text-secondary)]">
            No students found matching your search query.
          </p>
        </div>
      ) : (
        <>
          {/* Desktop Responsive Data Table */}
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
                    Readiness Score
                  </th>
                  <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] text-right">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-default)]">
                {students.map((s) => (
                  <tr
                    key={s.student_id}
                    onClick={() => router.push(`/teacher/students?highlight=${s.student_id}`)}
                    className="hover:bg-[var(--bg-subtle)]/60 transition-colors cursor-pointer"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center text-xs font-bold shrink-0">
                          {s.full_name?.charAt(0) || 'S'}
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
                      <Badge variant={getBadgeVariant(s.readiness_level)}>
                        {s.readiness_level || 'N/A'}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card List */}
          <div className="md:hidden space-y-3">
            {students.map((s) => (
              <Card
                key={s.student_id}
                padding="sm"
                onClick={() => router.push(`/teacher/students?highlight=${s.student_id}`)}
                interactive
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center text-xs font-bold shrink-0">
                    {s.full_name?.charAt(0) || 'S'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[var(--text-primary)] truncate">
                      {s.full_name}
                    </p>
                    <p className="text-xs font-mono tabular-nums text-[var(--text-secondary)]">
                      Roll: {s.roll_number}
                    </p>
                  </div>
                  <div className="flex items-center gap-2.5 shrink-0">
                    <div className="text-right">
                      <p className="text-xs font-mono tabular-nums font-bold text-[var(--text-primary)]">
                        {s.readiness_score || 0}%
                      </p>
                      <ProgressBar value={s.readiness_score || 0} size="sm" className="w-14" />
                    </div>
                    <Badge variant={getBadgeVariant(s.readiness_level)}>
                      {s.readiness_level || 'N/A'}
                    </Badge>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
