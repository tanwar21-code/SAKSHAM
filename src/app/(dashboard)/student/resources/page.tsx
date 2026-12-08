'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Phone, MapPin, Cross, ExternalLink, AlertTriangle, ChevronRight } from 'lucide-react';
import Card from '@/components/ui/Card';

interface Resource {
  id: number;
  resource_type: string;
  title: string;
  content: string;
  phone_number: string;
  url: string;
}
interface SafetyPlan {
  evacuation_instructions: string;
  assembly_point: string;
  emergency_exit_information: string;
  first_aid_location: string;
}
interface Guide {
  id: number;
  title: string;
  content: string;
  disaster_name: string;
  icon: string;
}

function ResourceBlock({ r }: { r: Resource }) {
  if (r.resource_type === 'phone' && r.phone_number) {
    return (
      <a href={`tel:${r.phone_number}`} className="flex items-center gap-3.5 group">
        <div className="w-9 h-9 rounded-lg bg-[var(--status-danger-soft)] text-[var(--status-danger)] flex items-center justify-center shrink-0">
          <Phone size={17} />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
            {r.title}
          </p>
          <p className="text-xs font-mono tabular-nums text-[var(--text-secondary)]">{r.phone_number}</p>
        </div>
      </a>
    );
  }
  if (r.resource_type === 'link' && r.url) {
    return (
      <a href={r.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3.5 group">
        <div className="w-9 h-9 rounded-lg bg-[var(--status-info-soft)] text-[var(--status-info)] flex items-center justify-center shrink-0">
          <ExternalLink size={17} />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
            {r.title}
          </p>
          {r.content && <p className="text-xs text-[var(--text-secondary)]">{r.content}</p>}
        </div>
      </a>
    );
  }
  return (
    <div>
      <p className="text-sm font-semibold text-[var(--text-primary)]">{r.title}</p>
      {r.content && (
        <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1 whitespace-pre-wrap leading-relaxed">
          {r.content}
        </p>
      )}
    </div>
  );
}

export default function StudentResourcesPage() {
  const router = useRouter();
  const [resources, setResources] = useState<Resource[]>([]);
  const [safetyPlan, setSafetyPlan] = useState<SafetyPlan | null>(null);
  const [guides, setGuides] = useState<Guide[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/emergency')
      .then((r) => r.json())
      .then((d) => {
        setResources(d.resources || []);
        setSafetyPlan(d.safetyPlan);
        setGuides(d.guides || []);
      })
      .finally(() => setLoading(false));
  }, []);

  const phones = resources.filter((r) => r.resource_type === 'phone');
  const others = resources.filter((r) => r.resource_type !== 'phone' && r.resource_type !== 'guide');

  return (
    <div className="space-y-6">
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
          <h1 className="heading-1 text-2xl sm:text-3xl">Emergency Resources</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-0.5">
            Contacts, institutional safety plans, and rapid response guides
          </p>
        </div>
      </div>

      {/* Emergency Mode Banner */}
      <Card
        className="!bg-[var(--status-danger-soft)] !border-[var(--status-danger-border)]"
        interactive
        onClick={() => router.push('/emergency')}
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-[var(--status-danger)] text-white flex items-center justify-center shrink-0">
              <AlertTriangle size={20} />
            </div>
            <div>
              <p className="text-sm font-semibold text-[var(--status-danger)]">Open Emergency Mode</p>
              <p className="text-xs text-[var(--text-secondary)]">
                One-tap emergency calls and offline-cached institution safety info
              </p>
            </div>
          </div>
          <ChevronRight size={18} className="text-[var(--status-danger)] shrink-0" />
        </div>
      </Card>

      {loading ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-20 skeleton rounded-xl" />
            ))}
          </div>
          <div className="lg:col-span-7 space-y-3">
            {[1, 2].map((i) => (
              <div key={i} className="h-32 skeleton rounded-xl" />
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Contacts & Other Links */}
          <div className="lg:col-span-5 space-y-6">
            <section className="space-y-3">
              <h2 className="heading-3">Emergency Contacts</h2>
              <div className="space-y-2.5">
                {phones.map((r) => (
                  <Card key={r.id} padding="sm">
                    <ResourceBlock r={r} />
                  </Card>
                ))}
                {phones.length === 0 && (
                  <Card padding="sm">
                    <p className="text-xs text-[var(--text-secondary)]">
                      No custom emergency contacts configured.
                    </p>
                  </Card>
                )}
              </div>
            </section>

            {others.length > 0 && (
              <section className="space-y-3">
                <h2 className="heading-3">Additional Resources</h2>
                <div className="space-y-2.5">
                  {others.map((r) => (
                    <Card key={r.id} padding="sm">
                      <ResourceBlock r={r} />
                    </Card>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right Column: Safety Plan & Disaster Guides */}
          <div className="lg:col-span-7 space-y-6">
            {safetyPlan && (
              <section className="space-y-3">
                <h2 className="heading-3">Institution Safety Plan</h2>
                <div className="space-y-3">
                  {safetyPlan.evacuation_instructions && (
                    <Card>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                        Evacuation Route
                      </p>
                      <p className="text-sm text-[var(--text-primary)] whitespace-pre-wrap leading-relaxed max-w-[68ch]">
                        {safetyPlan.evacuation_instructions}
                      </p>
                    </Card>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {safetyPlan.assembly_point && (
                      <Card>
                        <div className="flex items-start gap-2.5">
                          <MapPin size={17} className="text-[var(--accent-primary)] mt-0.5 shrink-0" />
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                              Assembly Point
                            </p>
                            <p className="text-sm text-[var(--text-primary)]">{safetyPlan.assembly_point}</p>
                          </div>
                        </div>
                      </Card>
                    )}
                    {safetyPlan.first_aid_location && (
                      <Card>
                        <div className="flex items-start gap-2.5">
                          <Cross size={17} className="text-[var(--status-success)] mt-0.5 shrink-0" />
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                              First Aid
                            </p>
                            <p className="text-sm text-[var(--text-primary)]">{safetyPlan.first_aid_location}</p>
                          </div>
                        </div>
                      </Card>
                    )}
                  </div>
                  {safetyPlan.emergency_exit_information && (
                    <Card>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                        Emergency Exits
                      </p>
                      <p className="text-sm text-[var(--text-primary)] whitespace-pre-wrap leading-relaxed max-w-[68ch]">
                        {safetyPlan.emergency_exit_information}
                      </p>
                    </Card>
                  )}
                </div>
              </section>
            )}

            {guides.length > 0 && (
              <section className="space-y-3">
                <h2 className="heading-3">Disaster Guides</h2>
                <div className="space-y-3">
                  {guides.map((g) => (
                    <Card key={g.id}>
                      <p className="text-sm font-semibold text-[var(--text-primary)]">
                        {g.icon} {g.title}
                      </p>
                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] whitespace-pre-wrap mt-1.5 leading-relaxed max-w-[68ch]">
                        {g.content}
                      </p>
                    </Card>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
