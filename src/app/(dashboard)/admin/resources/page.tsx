'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Plus, Phone, Link as LinkIcon, FileText } from 'lucide-react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Input, { Select } from '@/components/ui/Input';
import Modal from '@/components/ui/Modal';

interface Resource {
  id: number;
  resource_type: string;
  title: string;
  content: string;
  phone_number: string;
  url: string;
  display_order: number;
  institution_id: number | null;
}

export default function AdminResourcesPage() {
  const router = useRouter();
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    resource_type: 'phone',
    title: '',
    content: '',
    phone_number: '',
    url: '',
    display_order: '0',
  });
  const [saving, setSaving] = useState(false);

  const loadResources = () => {
    fetch('/api/admin/emergency-resources')
      .then((r) => r.json())
      .then((d) => setResources(d.resources || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadResources();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await fetch('/api/admin/emergency-resources', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, display_order: parseInt(form.display_order) || 0 }),
    });
    setSaving(false);
    setShowAdd(false);
    setForm({
      resource_type: 'phone',
      title: '',
      content: '',
      phone_number: '',
      url: '',
      display_order: '0',
    });
    loadResources();
  };

  const getIcon = (type: string) => {
    if (type === 'phone') {
      return (
        <div className="w-9 h-9 rounded-lg bg-[var(--status-danger-soft)] text-[var(--status-danger)] flex items-center justify-center shrink-0">
          <Phone size={16} />
        </div>
      );
    }
    if (type === 'link') {
      return (
        <div className="w-9 h-9 rounded-lg bg-[var(--status-info-soft)] text-[var(--status-info)] flex items-center justify-center shrink-0">
          <LinkIcon size={16} />
        </div>
      );
    }
    return (
      <div className="w-9 h-9 rounded-lg bg-[var(--bg-subtle)] text-[var(--text-secondary)] flex items-center justify-center shrink-0">
        <FileText size={16} />
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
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
            <h1 className="heading-1 text-2xl sm:text-3xl">Emergency Resources</h1>
            <p className="text-sm text-[var(--text-secondary)] mt-0.5">
              Configure helplines, external links, and custom emergency guides
            </p>
          </div>
        </div>
        <Button onClick={() => setShowAdd(true)} size="md">
          <Plus size={16} />
          <span className="hidden sm:inline">Add Resource</span>
        </Button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-24 skeleton rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
          {resources.map((r) => (
            <Card key={r.id}>
              <div className="flex items-start gap-3">
                {getIcon(r.resource_type)}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-[var(--text-primary)] truncate">
                      {r.title}
                    </p>
                    <Badge variant={r.institution_id ? 'info' : 'neutral'}>
                      {r.institution_id ? 'Custom' : 'Global'}
                    </Badge>
                  </div>
                  {r.phone_number && (
                    <p className="text-xs font-mono tabular-nums text-[var(--text-secondary)] mt-1">
                      {r.phone_number}
                    </p>
                  )}
                  {r.content && (
                    <p className="text-xs text-[var(--text-secondary)] line-clamp-2 mt-1 leading-relaxed">
                      {r.content}
                    </p>
                  )}
                </div>
              </div>
            </Card>
          ))}
          {resources.length === 0 && (
            <Card className="md:col-span-2 xl:col-span-3 text-center py-12">
              <p className="text-sm text-[var(--text-secondary)]">
                No resources yet. Add your first one!
              </p>
            </Card>
          )}
        </div>
      )}

      <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Add Emergency Resource">
        <form onSubmit={handleAdd} className="space-y-4">
          <Select
            label="Resource Type"
            value={form.resource_type}
            onChange={(e) => setForm({ ...form, resource_type: e.target.value })}
          >
            <option value="phone">Phone Number</option>
            <option value="link">Web Link</option>
            <option value="text">Text Information</option>
            <option value="guide">Disaster Guide</option>
          </Select>
          <Input
            label="Title *"
            placeholder="e.g. Police Emergency"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
          {form.resource_type === 'phone' && (
            <Input
              label="Phone Number"
              type="tel"
              placeholder="e.g. 100"
              value={form.phone_number}
              onChange={(e) => setForm({ ...form, phone_number: e.target.value })}
            />
          )}
          {form.resource_type === 'link' && (
            <Input
              label="URL"
              type="url"
              placeholder="https://..."
              value={form.url}
              onChange={(e) => setForm({ ...form, url: e.target.value })}
            />
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Description"
              placeholder="Additional details"
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
            />
            <Input
              label="Display Order"
              type="number"
              value={form.display_order}
              onChange={(e) => setForm({ ...form, display_order: e.target.value })}
            />
          </div>
          <Button type="submit" fullWidth loading={saving}>
            Add Resource
          </Button>
        </form>
      </Modal>
    </div>
  );
}
