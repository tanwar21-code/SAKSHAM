'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Phone, MapPin, Cross, AlertTriangle, ExternalLink } from 'lucide-react';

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
interface Disaster {
  id: number;
  name: string;
  icon: string;
  description: string;
}
interface Guide {
  id: number;
  title: string;
  content: string;
  disaster_name: string;
  icon: string;
  disaster_id: number;
}

export default function EmergencyPage() {
  const router = useRouter();
  const [resources, setResources] = useState<Resource[]>([]);
  const [safetyPlan, setSafetyPlan] = useState<SafetyPlan | null>(null);
  const [disasters, setDisasters] = useState<Disaster[]>([]);
  const [guides, setGuides] = useState<Guide[]>([]);
  const [openGuide, setOpenGuide] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/emergency')
      .then((r) => r.json())
      .then((d) => {
        setResources(d.resources || []);
        setSafetyPlan(d.safetyPlan);
        setDisasters(d.disasters || []);
        setGuides(d.guides || []);
        if ('caches' in window) {
          caches.open('saksham-emergency').then((cache) => {
            cache.put('/api/emergency', new Response(JSON.stringify(d)));
          });
        }
      })
      .catch(async () => {
        if ('caches' in window) {
          const cache = await caches.open('saksham-emergency');
          const cached = await cache.match('/api/emergency');
          if (cached) {
            const d = await cached.json();
            setResources(d.resources || []);
            setSafetyPlan(d.safetyPlan);
            setDisasters(d.disasters || []);
            setGuides(d.guides || []);
          }
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const phoneResources = resources.filter((r) => r.resource_type === 'phone');
  const otherResources = resources.filter((r) => r.resource_type !== 'phone');

  if (loading) {
    return (
      <div className="min-h-screen emergency-bg flex items-center justify-center">
        <div className="text-white text-base font-medium">Loading Emergency Info...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen emergency-bg text-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors min-h-[42px] text-sm font-medium cursor-pointer"
          >
            <ArrowLeft size={18} />
            <span>Back</span>
          </button>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/25">
            <span className="w-2 h-2 rounded-full bg-white" />
            <span className="text-xs font-bold uppercase tracking-widest">Emergency Mode</span>
          </div>
          <div className="w-16 hidden sm:block" />
        </div>

        {/* Hero Banner */}
        <div className="bg-black/20 border border-white/20 rounded-xl p-6 mb-8 flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
          <div className="w-12 h-12 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
            <AlertTriangle size={26} />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Emergency Response Hub</h1>
            <p className="text-sm text-white/80 mt-1 max-w-[65ch]">
              Stay calm and follow institutional safety instructions. Tap any helpline below to initiate an immediate call.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Left Column: Emergency Call Helplines */}
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-white/75">
              Immediate Helplines
            </h2>
            <div className="grid grid-cols-1 gap-3">
              {phoneResources.length > 0 ? (
                phoneResources.map((r) => (
                  <a
                    key={r.id}
                    href={`tel:${r.phone_number}`}
                    className="flex items-center gap-3.5 bg-white/15 hover:bg-white/20 rounded-xl px-4 py-3.5 border border-white/25 transition-colors min-h-[60px]"
                  >
                    <div className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                      <Phone size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm truncate">{r.title}</p>
                      {r.phone_number && (
                        <p className="text-sm font-mono tabular-nums text-white/85">{r.phone_number}</p>
                      )}
                    </div>
                  </a>
                ))
              ) : (
                <>
                  <a
                    href="tel:112"
                    className="flex items-center gap-3.5 bg-white/15 hover:bg-white/20 rounded-xl px-4 py-3.5 border border-white/25 transition-colors min-h-[60px]"
                  >
                    <Phone size={20} />
                    <div>
                      <p className="font-semibold text-sm">Police / National Emergency</p>
                      <p className="text-sm font-mono tabular-nums text-white/85">112</p>
                    </div>
                  </a>
                  <a
                    href="tel:101"
                    className="flex items-center gap-3.5 bg-white/15 hover:bg-white/20 rounded-xl px-4 py-3.5 border border-white/25 transition-colors min-h-[60px]"
                  >
                    <Phone size={20} />
                    <div>
                      <p className="font-semibold text-sm">Fire Brigade</p>
                      <p className="text-sm font-mono tabular-nums text-white/85">101</p>
                    </div>
                  </a>
                  <a
                    href="tel:108"
                    className="flex items-center gap-3.5 bg-white/15 hover:bg-white/20 rounded-xl px-4 py-3.5 border border-white/25 transition-colors min-h-[60px]"
                  >
                    <Cross size={20} />
                    <div>
                      <p className="font-semibold text-sm">Ambulance</p>
                      <p className="text-sm font-mono tabular-nums text-white/85">108</p>
                    </div>
                  </a>
                </>
              )}
            </div>
          </div>

          {/* Right Column: Quick Guides, Safety Plan & Resources */}
          <div className="lg:col-span-7 space-y-6">
            {disasters.length > 0 && (
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-widest text-white/75 mb-3">
                  Quick Disaster Guides
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {disasters.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setOpenGuide(openGuide === d.id ? null : d.id)}
                      className={`rounded-xl p-3.5 text-center border transition-colors min-h-[84px] flex flex-col items-center justify-center cursor-pointer ${
                        openGuide === d.id
                          ? 'bg-white text-red-900 border-white font-semibold'
                          : 'bg-white/10 hover:bg-white/20 border-white/20 text-white'
                      }`}
                    >
                      <span className="text-2xl">{d.icon}</span>
                      <p className="text-xs font-semibold mt-1.5">{d.name}</p>
                    </button>
                  ))}
                </div>
                {openGuide !== null && (
                  <div className="mt-3 bg-black/25 rounded-xl p-4 border border-white/20">
                    {guides
                      .filter((g) => g.disaster_id === openGuide)
                      .map((g) => (
                        <div key={g.id} className="mb-3 last:mb-0">
                          <p className="text-sm font-semibold mb-1">{g.title}</p>
                          <p className="text-xs text-white/85 whitespace-pre-wrap leading-relaxed">
                            {g.content}
                          </p>
                        </div>
                      ))}
                    {guides.filter((g) => g.disaster_id === openGuide).length === 0 && (
                      <p className="text-xs text-white/85">
                        {disasters.find((d) => d.id === openGuide)?.description}
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}

            {safetyPlan && (
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-widest text-white/75 mb-3">
                  Institution Safety Plan
                </h2>
                <div className="space-y-3">
                  {safetyPlan.evacuation_instructions && (
                    <div className="bg-white/10 rounded-xl p-4 border border-white/20">
                      <p className="text-xs font-semibold uppercase text-white/70 mb-1">
                        Evacuation Route
                      </p>
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">
                        {safetyPlan.evacuation_instructions}
                      </p>
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {safetyPlan.assembly_point && (
                      <div className="bg-white/10 rounded-xl p-4 border border-white/20 flex items-start gap-3">
                        <MapPin size={18} className="shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-semibold uppercase text-white/70 mb-1">
                            Assembly Point
                          </p>
                          <p className="text-sm">{safetyPlan.assembly_point}</p>
                        </div>
                      </div>
                    )}
                    {safetyPlan.first_aid_location && (
                      <div className="bg-white/10 rounded-xl p-4 border border-white/20 flex items-start gap-3">
                        <Cross size={18} className="shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-semibold uppercase text-white/70 mb-1">
                            First Aid
                          </p>
                          <p className="text-sm">{safetyPlan.first_aid_location}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {otherResources.length > 0 && (
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-widest text-white/75 mb-3">
                  Additional Resources
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {otherResources.map((r) => (
                    <div key={r.id} className="bg-white/10 rounded-xl p-4 border border-white/20">
                      {r.url ? (
                        <a
                          href={r.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 hover:underline"
                        >
                          <ExternalLink size={15} className="shrink-0" />
                          <span className="text-sm font-medium">{r.title}</span>
                        </a>
                      ) : (
                        <div>
                          <p className="text-sm font-semibold">{r.title}</p>
                          {r.content && (
                            <p className="text-xs text-white/75 mt-1">{r.content}</p>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
