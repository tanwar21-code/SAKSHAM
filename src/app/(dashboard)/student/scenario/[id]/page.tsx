'use client';
import React, { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, Clock, CheckCircle2, XCircle, RotateCcw, Target } from 'lucide-react';
import Button from '@/components/ui/Button';
import CircularProgress from '@/components/ui/CircularProgress';

interface ScenarioInfo {
  id: number;
  title: string;
  description: string;
  disaster_name: string;
  icon: string;
}
interface Step {
  id: number;
  scenario_id: number;
  step_number: number;
  situation_text: string;
}
interface Option {
  id: number;
  option_text: string;
  display_order: number;
}
interface FinalResult {
  score: number;
  decisions_made: number;
  correct_decisions: number;
  total_steps: number;
  time_taken_seconds: number;
}

type Phase = 'intro' | 'playing' | 'feedback' | 'result';

export default function ScenarioPage() {
  const router = useRouter();
  const params = useParams();
  const scenarioId = params.id as string;

  const [phase, setPhase] = useState<Phase>('intro');
  const [scenario, setScenario] = useState<ScenarioInfo | null>(null);
  const [attemptId, setAttemptId] = useState<number>(0);
  const [currentStep, setCurrentStep] = useState<Step | null>(null);
  const [options, setOptions] = useState<Option[]>([]);
  const [totalSteps, setTotalSteps] = useState(0);
  const [stepNumber, setStepNumber] = useState(1);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [feedback, setFeedback] = useState('');
  const [isBestChoice, setIsBestChoice] = useState(false);
  const [finalResult, setFinalResult] = useState<FinalResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [decisionStart, setDecisionStart] = useState(Date.now());

  const startScenario = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/student/scenarios/${scenarioId}/start`, { method: 'POST' });
      const data = await res.json();
      setScenario(data.scenario);
      setAttemptId(data.attemptId);
      setCurrentStep(data.currentStep);
      setOptions(data.options);
      setTotalSteps(data.totalSteps);
      setStepNumber(1);
      setPhase('playing');
      setDecisionStart(Date.now());
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const makeDecision = async (optionId: number) => {
    setSelectedOption(optionId);
    setLoading(true);
    const decisionTime = Math.round((Date.now() - decisionStart) / 1000);

    try {
      const res = await fetch(`/api/student/scenarios/${scenarioId}/decide`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          attempt_id: attemptId,
          step_id: currentStep?.id,
          selected_option_id: optionId,
          decision_time_seconds: decisionTime,
        }),
      });
      const data = await res.json();
      setFeedback(data.feedback);
      setIsBestChoice(data.isBestChoice);

      if (data.isLastStep) {
        setFinalResult(data.finalResult);
        setPhase('feedback');
        setTimeout(() => setPhase('result'), 2800);
      } else {
        setPhase('feedback');
        setTimeout(() => {
          setCurrentStep(data.nextStep);
          setOptions(data.nextOptions);
          setStepNumber((prev) => prev + 1);
          setSelectedOption(null);
          setPhase('playing');
          setDecisionStart(Date.now());
        }, 3000);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  // Intro screen
  if (phase === 'intro') {
    return (
      <div className="min-h-screen scenario-bg flex flex-col">
        <div className="max-w-2xl mx-auto w-full px-4 sm:px-6 py-8 flex-1 flex flex-col">
          <button
            type="button"
            onClick={() => router.push('/student/practice?tab=scenario')}
            className="p-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] self-start min-h-[40px] min-w-[40px] flex items-center justify-center mb-8 cursor-pointer"
            aria-label="Back to scenarios"
          >
            <ArrowLeft size={18} />
          </button>
          <div className="flex-1 flex flex-col items-center justify-center text-center">
            <div className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl p-8 sm:p-10 max-w-lg w-full">
              <div className="w-14 h-14 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center mx-auto mb-4">
                <Target size={28} strokeWidth={1.75} />
              </div>
              <h1 className="heading-2 mb-2">Scenario Simulator</h1>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6 max-w-[48ch] mx-auto">
                You&apos;ll be placed in a realistic disaster situation. Make decisions step by step to test your preparedness.
              </p>
              <Button onClick={startScenario} loading={loading} size="lg" fullWidth>
                <Target size={18} /> Start Scenario
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Playing / Feedback
  if (phase === 'playing' || phase === 'feedback') {
    return (
      <div className="min-h-screen scenario-bg flex flex-col">
        <div className="max-w-3xl mx-auto w-full px-4 sm:px-6 py-8 flex-1 flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5 text-[var(--text-primary)]">
              <span className="text-xl">{scenario?.icon}</span>
              <span className="text-sm font-semibold">{scenario?.disaster_name}</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-default)] text-xs font-mono tabular-nums text-[var(--text-secondary)]">
              <Clock size={12} /> Step {stepNumber}/{totalSteps}
            </div>
          </div>

          {/* Progress */}
          <div className="h-2 bg-[var(--bg-subtle)] rounded-full mb-8 overflow-hidden">
            <div
              className="h-full bg-[var(--accent-primary)] rounded-full transition-all duration-500"
              style={{ width: `${(stepNumber / totalSteps) * 100}%` }}
            />
          </div>

          {/* Situation Card */}
          <div className="flex-1 animate-fade-in" key={currentStep?.id}>
            <div className="bg-[var(--bg-surface)] rounded-xl p-5 sm:p-6 lg:p-8 mb-6 border border-[var(--border-default)]">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-[var(--status-danger)]" />
                <span className="text-xs font-semibold text-[var(--status-danger)] uppercase tracking-wider">
                  {scenario?.disaster_name} — Active Situation
                </span>
              </div>
              <p className="text-[var(--text-primary)] text-base sm:text-lg leading-relaxed max-w-[68ch]">
                {currentStep?.situation_text}
              </p>
            </div>

            {/* Feedback Banner */}
            {phase === 'feedback' && (
              <div
                className={`rounded-xl p-4 sm:p-5 mb-4 animate-fade-in flex items-start gap-3 border ${
                  isBestChoice
                    ? 'bg-[var(--status-success-soft)] border-[var(--status-success-border)]'
                    : 'bg-[var(--status-warning-soft)] border-[var(--status-warning-border)]'
                }`}
              >
                {isBestChoice ? (
                  <CheckCircle2 size={20} className="text-[var(--status-success)] shrink-0 mt-0.5" />
                ) : (
                  <XCircle size={20} className="text-[var(--status-warning)] shrink-0 mt-0.5" />
                )}
                <div>
                  <p
                    className={`text-sm font-semibold mb-1 ${
                      isBestChoice ? 'text-[var(--status-success)]' : 'text-[var(--status-warning)]'
                    }`}
                  >
                    {isBestChoice ? 'Great decision!' : 'Could be better'}
                  </p>
                  <p className="text-sm text-[var(--text-primary)] leading-relaxed">{feedback}</p>
                </div>
              </div>
            )}

            {/* Decision Options */}
            {phase === 'playing' && (
              <div className="space-y-2.5">
                <p className="text-xs text-[var(--text-secondary)] font-semibold uppercase tracking-wider mb-2">
                  What do you do?
                </p>
                {options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => !loading && makeDecision(opt.id)}
                    disabled={loading}
                    className={`w-full text-left px-4 py-3.5 rounded-lg border-2 text-sm font-medium transition-colors duration-150 min-h-[48px] cursor-pointer ${
                      selectedOption === opt.id
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                        : 'border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]/50'
                    } disabled:opacity-50`}
                  >
                    {opt.option_text}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Result screen
  if (phase === 'result' && finalResult) {
    return (
      <div className="min-h-screen scenario-bg flex flex-col justify-center">
        <div className="max-w-lg mx-auto w-full px-4 sm:px-6 py-10">
          <div className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl p-6 sm:p-8 text-center animate-fade-in">
            <CircularProgress value={finalResult.score} size={156} label="Scenario Score" />

            <div className="grid grid-cols-2 gap-3 mt-6">
              <div className="bg-[var(--bg-subtle)] rounded-lg p-3.5 text-center border border-[var(--border-default)]">
                <p className="text-lg font-bold font-mono tabular-nums text-[var(--text-primary)]">
                  {finalResult.correct_decisions}/{finalResult.total_steps}
                </p>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">Decision Accuracy</p>
              </div>
              <div className="bg-[var(--bg-subtle)] rounded-lg p-3.5 text-center border border-[var(--border-default)]">
                <p className="text-lg font-bold font-mono tabular-nums text-[var(--text-primary)]">
                  {finalResult.time_taken_seconds}s
                </p>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">Total Time</p>
              </div>
            </div>

            <div
              className={`mt-4 rounded-lg p-3 text-sm font-semibold border ${
                finalResult.score >= 80
                  ? 'bg-[var(--status-success-soft)] border-[var(--status-success-border)] text-[var(--status-success)]'
                  : finalResult.score >= 60
                    ? 'bg-[var(--status-warning-soft)] border-[var(--status-warning-border)] text-[var(--status-warning)]'
                    : 'bg-[var(--status-danger-soft)] border-[var(--status-danger-border)] text-[var(--status-danger)]'
              }`}
            >
              {finalResult.score >= 80
                ? 'Excellent preparedness!'
                : finalResult.score >= 60
                  ? 'Good effort, keep practicing!'
                  : 'More practice needed. Review the learning modules.'}
            </div>

            <div className="flex flex-col gap-2.5 mt-6">
              <Button
                onClick={() => {
                  setPhase('intro');
                  setFinalResult(null);
                }}
                fullWidth
              >
                <RotateCcw size={16} /> Try Again
              </Button>
              <Button
                variant="outline"
                onClick={() => router.push('/student/practice?tab=scenario')}
                fullWidth
              >
                Back to Scenarios
              </Button>
              <Button variant="ghost" onClick={() => router.push('/student')} fullWidth>
                Dashboard
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
