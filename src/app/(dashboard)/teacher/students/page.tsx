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
    <div className="max-w-lg mx-auto px-4 pt-4 pb-nav">
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => router.push('/teacher')}
          className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.08] min-h-[44px] min-w-[44px] flex items-center justify-center transition-colors cursor-pointer"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">Class Students</h1>
          <p className="text-xs text-slate-400">Monitor readiness and progress</p>
        </div>
      </div>

      <div className="mb-5 space-y-3">
        <Input
          placeholder="Search by student name or roll number..."
          value={q}
          onChange={e => setQ(e.target.value)}
          icon={<Search size={18} />}
        />
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {[
            { id: 'readiness_desc', label: 'Top Prepared' },
            { id: 'readiness_asc', label: 'Least Prepared' },
            { id: 'name_asc', label: 'Name A-Z' },
            { id: 'name_desc', label: 'Name Z-A' },
          ].map(btn => (
            <button
              key={btn.id}
              onClick={() => setSort(btn.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                sort === btn.id
                  ? 'bg-[#22C55E] text-slate-950 shadow-[0_0_10px_rgba(34,197,94,0.3)]'
                  : 'bg-[#121723] text-slate-400 border border-white/[0.08] hover:text-white hover:border-white/20'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="space-y-2">{[1, 2, 3, 4].map(i => <div key={i} className="h-18 skeleton rounded-2xl" />)}</div>
      ) : (
        <div className="space-y-2 stagger-children">
          {students.map(s => (
            <Card key={s.student_id} onClick={() => router.push(`/teacher/students?highlight=${s.student_id}`)} interactive>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#38BDF8] to-[#22C55E] p-0.5 shrink-0">
                  <div className="w-full h-full rounded-[10px] bg-[#121723] flex items-center justify-center text-xs font-bold text-white">
                    {s.full_name?.charAt(0) || 'S'}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-white truncate">{s.full_name}</p>
                  <p className="text-xs text-slate-400">Roll: {s.roll_number}</p>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="text-right">
                    <p className="text-xs font-black text-white">{s.readiness_score || 0}%</p>
                    <ProgressBar value={s.readiness_score || 0} size="sm" className="w-14" />
                  </div>
                  <Badge variant={s.readiness_level === 'Prepared' ? 'success' : s.readiness_level === 'Improving' ? 'warning' : 'danger'}>
                    {s.readiness_level}
                  </Badge>
                </div>
              </div>
            </Card>
          ))}
          {students.length === 0 && (
            <div className="text-center py-12 bg-[#121723] rounded-2xl border border-white/[0.08] p-6">
              <p className="text-xs text-slate-400">No students found matching your search query.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
