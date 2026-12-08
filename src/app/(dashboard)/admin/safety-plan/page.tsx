'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Shield, Save, CheckCircle2 } from 'lucide-react';
import Input, { Textarea } from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

interface SafetyPlan {
  evacuation_instructions: string;
  assembly_point: string;
  emergency_exit_information: string;
  first_aid_location: string;
  additional_information: string;
}

export default function SafetyPlanPage() {
  const router = useRouter();
  const [plan, setPlan] = useState<SafetyPlan>({
    evacuation_instructions: '',
    assembly_point: '',
    emergency_exit_information: '',
    first_aid_location: '',
    additional_information: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch('/api/admin/safety-plan')
      .then((r) => r.json())
      .then((d) => {
        if (d.plan) setPlan(d.plan);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await fetch('/api/admin/safety-plan', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(plan),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  if (loading) {
    return (
      <div className="max-w-3xl space-y-4">
        <div className="h-10 w-52 skeleton rounded-lg" />
        <div className="h-80 skeleton rounded-xl" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => router.push('/admin')}
          className="p-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] min-h-[40px] min-w-[40px] flex items-center justify-center cursor-pointer"
          aria-label="Back to admin dashboard"
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <h1 className="heading-1 text-2xl sm:text-3xl flex items-center gap-2.5">
            <Shield size={22} className="text-[var(--status-success)]" />
            Safety &amp; Evacuation Plan
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-0.5">
            Keep campus assembly zones, exits, and first-aid instructions up to date
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-4">
        <Card className="space-y-5">
          <Textarea
            label="Evacuation Instructions"
            placeholder="Step-by-step evacuation procedure..."
            value={plan.evacuation_instructions || ''}
            onChange={(e) => setPlan({ ...plan, evacuation_instructions: e.target.value })}
            rows={4}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Assembly Point"
              placeholder="e.g. Main ground, Gate No. 2"
              value={plan.assembly_point || ''}
              onChange={(e) => setPlan({ ...plan, assembly_point: e.target.value })}
            />
            <Input
              label="First Aid Location"
              placeholder="e.g. Room 105, Ground Floor"
              value={plan.first_aid_location || ''}
              onChange={(e) => setPlan({ ...plan, first_aid_location: e.target.value })}
            />
          </div>

          <Textarea
            label="Emergency Exit Information"
            placeholder="List of emergency exits..."
            value={plan.emergency_exit_information || ''}
            onChange={(e) => setPlan({ ...plan, emergency_exit_information: e.target.value })}
            rows={3}
          />

          <Textarea
            label="Additional Information"
            placeholder="Any other safety information..."
            value={plan.additional_information || ''}
            onChange={(e) => setPlan({ ...plan, additional_information: e.target.value })}
            rows={3}
          />

          <div className="pt-2 flex items-center justify-end gap-3">
            {saved && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--status-success)]">
                <CheckCircle2 size={15} />
                Saved successfully
              </span>
            )}
            <Button type="submit" loading={saving} size="lg" className="w-full sm:w-auto">
              <Save size={16} /> Save Safety Plan
            </Button>
          </div>
        </Card>
      </form>
    </div>
  );
}
