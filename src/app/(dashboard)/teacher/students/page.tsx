'use client';
import React, { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import Card from '@/components/ui/Card';
import ProgressBar from '@/components/ui/ProgressBar';
import Badge from '@/components/ui/Badge';
import Input from '@/components/ui/Input';

export default function StudentsPage() {
  const router = useRouter();
  interface Student { student_id: number; full_name: string; roll_number: string; readiness_score: number; readiness_level: string }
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
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  }, [q, sort]);

  useEffect(() => { load(); }, [load]);

  return (
    <div className="max-w-lg mx-auto px-4 pt-6 pb-8">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => router.push('/teacher')} className="p-2 rounded-xl hover:bg-gray-100 min-h-[44px] min-w-[44px] flex items-center justify-center">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-xl font-bold text-text">Students</h1>
      </div>

      <div className="mb-4">
        <Input label="Search" value={q} onChange={e => setQ(e.target.value)} />
        <div className="flex gap-2 mt-2">
          <button className="px-3 py-2 rounded-xl border border-border" onClick={() => setSort('readiness_desc')}>Top Prepared</button>
          <button className="px-3 py-2 rounded-xl border border-border" onClick={() => setSort('readiness_asc')}>Least Prepared</button>
          <button className="px-3 py-2 rounded-xl border border-border" onClick={() => setSort('name_asc')}>Name ↑</button>
          <button className="px-3 py-2 rounded-xl border border-border" onClick={() => setSort('name_desc')}>Name ↓</button>
        </div>
      </div>

      {loading ? (
        <div className="space-y-2">{[1,2,3].map(i => <div key={i} className="h-16 skeleton rounded-2xl" />)}</div>
      ) : (
        <div className="space-y-2">
          {students.map(s => (
            <Card key={s.student_id} onClick={() => router.push(`/teacher/students?highlight=${s.student_id}`)} interactive>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">{s.full_name?.charAt(0)}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-text truncate">{s.full_name}</p>
                  <p className="text-xs text-text-muted">Roll: {s.roll_number}</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-right">
                    <p className="text-sm font-bold text-text">{s.readiness_score || 0}%</p>
                    <ProgressBar value={s.readiness_score || 0} size="sm" className="w-14" />
                  </div>
                  <Badge variant={s.readiness_level === 'Prepared' ? 'success' : s.readiness_level === 'Improving' ? 'warning' : 'danger'}>{s.readiness_level}</Badge>
                </div>
              </div>
            </Card>
          ))}
          {students.length === 0 && <p className="text-center text-text-muted py-8">No students found.</p>}
        </div>
      )}
    </div>
  );
}
