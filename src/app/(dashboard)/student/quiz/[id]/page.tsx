'use client';
import React, { useEffect, useState, useRef } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, CheckCircle2, XCircle, Clock, RotateCcw } from 'lucide-react';
import Button from '@/components/ui/Button';
import CircularProgress from '@/components/ui/CircularProgress';

interface Option {
  id: number;
  question_id: number;
  option_text: string;
  display_order: number;
}
interface Question {
  id: number;
  question_text: string;
  explanation: string;
  display_order: number;
  points: number;
  options: Option[];
}
interface Quiz {
  id: number;
  title: string;
  description: string;
  passing_score: number;
  disaster_name: string;
  icon: string;
}
interface Result {
  question_id: number;
  selected_option_id: number;
  is_correct: boolean;
  correct_option_id: number;
}

export default function QuizPage() {
  const router = useRouter();
  const params = useParams();
  const quizId = params.id as string;
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [results, setResults] = useState<Result[] | null>(null);
  const [score, setScore] = useState(0);
  const [showReview, setShowReview] = useState(false);
  const startTime = useRef(Date.now());
  const [timer, setTimer] = useState(0);

  useEffect(() => {
    fetch(`/api/student/quizzes/${quizId}`)
      .then((r) => r.json())
      .then((d) => {
        setQuiz(d.quiz);
        setQuestions(d.questions || []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [quizId]);

  useEffect(() => {
    if (results) return;
    const interval = setInterval(
      () => setTimer(Math.floor((Date.now() - startTime.current) / 1000)),
      1000
    );
    return () => clearInterval(interval);
  }, [results]);

  const selectAnswer = (questionId: number, optionId: number) => {
    if (results) return;
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  };

  const submitQuiz = async () => {
    setSubmitting(true);
    const answers = Object.entries(selectedAnswers).map(([qId, oId]) => ({
      question_id: Number(qId),
      selected_option_id: oId,
    }));
    try {
      const res = await fetch(`/api/student/quizzes/${quizId}/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers, time_taken_seconds: timer }),
      });
      const data = await res.json();
      setResults(data.results);
      setScore(data.score);
      if (Array.isArray(data.questions)) {
        setQuestions((prev) =>
          prev.map((q) => {
            const explained = data.questions.find(
              (x: { id: number; explanation?: string }) => x.id === q.id
            );
            return { ...q, explanation: explained?.explanation || q.explanation };
          })
        );
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSubmitting(false);
    }
  };

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <div className="h-64 skeleton rounded-xl" />
      </div>
    );
  }

  if (!quiz || questions.length === 0) {
    return (
      <div className="max-w-lg mx-auto px-4 py-12 text-center">
        <div className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl p-6">
          <p className="text-sm text-[var(--text-secondary)]">Quiz not found.</p>
          <Button onClick={() => router.push('/student/practice')} className="mt-4">
            Back to Practice
          </Button>
        </div>
      </div>
    );
  }

  // Results screen
  if (results && !showReview) {
    return (
      <div className="max-w-lg mx-auto px-4 sm:px-6 py-10">
        <div className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl p-6 sm:p-8 text-center animate-fade-in">
          <CircularProgress value={score} size={156} label="Quiz Score" />
          <p className="mt-5 text-lg font-bold text-[var(--text-primary)]">
            {score >= (quiz.passing_score || 70) ? 'Great job!' : 'Keep practicing!'}
          </p>
          <p className="text-sm text-[var(--text-secondary)] mt-1 font-mono tabular-nums">
            {results.filter((r) => r.is_correct).length}/{questions.length} correct · {formatTime(timer)}
          </p>
          <div className="flex flex-col gap-2.5 mt-6">
            <Button onClick={() => setShowReview(true)} fullWidth>
              Review Answers
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setResults(null);
                setSelectedAnswers({});
                setCurrentQ(0);
                startTime.current = Date.now();
              }}
              fullWidth
            >
              <RotateCcw size={16} /> Try Again
            </Button>
            <Button variant="ghost" onClick={() => router.push('/student/practice')} fullWidth>
              Back to Practice
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Review screen
  if (results && showReview) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setShowReview(false)}
            className="p-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] min-h-[40px] min-w-[40px] flex items-center justify-center cursor-pointer"
            aria-label="Back to results"
          >
            <ArrowLeft size={18} />
          </button>
          <h1 className="heading-2">Review Answers</h1>
        </div>

        <div className="space-y-4">
          {questions.map((q, i) => {
            const result = results.find((r) => r.question_id === q.id);
            return (
              <div
                key={q.id}
                className="bg-[var(--bg-surface)] rounded-xl border border-[var(--border-default)] p-5"
              >
                <p className="text-sm sm:text-base font-semibold text-[var(--text-primary)] mb-3">
                  <span className="font-mono tabular-nums text-[var(--text-muted)] mr-1.5">Q{i + 1}.</span>
                  {q.question_text}
                </p>
                <div className="space-y-2 mb-3">
                  {q.options.map((o) => {
                    const isSelected = result?.selected_option_id === o.id;
                    const isCorrect = result?.correct_option_id === o.id;
                    return (
                      <div
                        key={o.id}
                        className={`px-3.5 py-2.5 rounded-lg text-sm flex items-center gap-2.5 border ${
                          isCorrect
                            ? 'bg-[var(--status-success-soft)] border-[var(--status-success-border)] text-[var(--status-success)] font-medium'
                            : isSelected && !result?.is_correct
                              ? 'bg-[var(--status-danger-soft)] border-[var(--status-danger-border)] text-[var(--status-danger)]'
                              : 'bg-[var(--bg-subtle)] border-transparent text-[var(--text-secondary)]'
                        }`}
                      >
                        {isCorrect && <CheckCircle2 size={16} className="shrink-0" />}
                        {isSelected && !isCorrect && <XCircle size={16} className="shrink-0" />}
                        <span>{o.option_text}</span>
                      </div>
                    );
                  })}
                </div>
                {q.explanation && (
                  <div className="bg-[var(--status-info-soft)] border border-[var(--status-info-border)] rounded-lg p-3 text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
                    <strong className="text-[var(--status-info)]">Explanation:</strong> {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <Button variant="outline" onClick={() => router.push('/student/practice')} fullWidth>
          Back to Practice
        </Button>
      </div>
    );
  }

  // Active Quiz screen
  const q = questions[currentQ];
  const allAnswered = questions.every((item) => selectedAnswers[item.id] !== undefined);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 lg:py-10 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => router.push('/student/practice')}
          className="p-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] min-h-[40px] min-w-[40px] flex items-center justify-center cursor-pointer"
          aria-label="Exit quiz"
        >
          <ArrowLeft size={18} />
        </button>
        <p className="text-sm sm:text-base font-semibold text-[var(--text-primary)] truncate">
          {quiz.icon} {quiz.title}
        </p>
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-default)] text-[var(--text-secondary)] text-xs font-mono tabular-nums shrink-0">
          <Clock size={13} /> {formatTime(timer)}
        </div>
      </div>

      {/* Progress */}
      <div className="flex items-center gap-3">
        <div className="flex-1 h-2 bg-[var(--bg-subtle)] rounded-full overflow-hidden">
          <div
            className="h-full bg-[var(--accent-primary)] rounded-full transition-all duration-300"
            style={{ width: `${((currentQ + 1) / questions.length) * 100}%` }}
          />
        </div>
        <span className="text-xs font-mono tabular-nums font-semibold text-[var(--text-secondary)]">
          {currentQ + 1}/{questions.length}
        </span>
      </div>

      {/* Question Card */}
      <div
        className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl p-5 sm:p-6 lg:p-8 animate-fade-in"
        key={q.id}
      >
        <p className="text-base sm:text-lg font-semibold text-[var(--text-primary)] mb-5 leading-relaxed max-w-[68ch]">
          {q.question_text}
        </p>
        <div className="space-y-2.5">
          {q.options.map((o) => {
            const isSelected = selectedAnswers[q.id] === o.id;
            return (
              <button
                key={o.id}
                type="button"
                onClick={() => selectAnswer(q.id, o.id)}
                className={`w-full text-left px-4 py-3.5 rounded-lg border-2 transition-colors duration-150 text-sm font-medium min-h-[48px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${
                  isSelected
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold'
                    : 'border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]/50'
                }`}
              >
                {o.option_text}
              </button>
            );
          })}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center gap-3">
        {currentQ > 0 && (
          <Button variant="outline" onClick={() => setCurrentQ(currentQ - 1)} className="flex-1 sm:flex-initial">
            Previous
          </Button>
        )}
        <div className="flex-1" />
        {currentQ < questions.length - 1 ? (
          <Button
            onClick={() => setCurrentQ(currentQ + 1)}
            disabled={selectedAnswers[q.id] === undefined}
            className="flex-1 sm:flex-initial"
          >
            Next Question
          </Button>
        ) : (
          <Button
            onClick={submitQuiz}
            disabled={!allAnswered}
            loading={submitting}
            className="flex-1 sm:flex-initial"
          >
            Submit Quiz
          </Button>
        )}
      </div>

      {/* Question Navigation Pills */}
      <div className="flex justify-center gap-2 flex-wrap pt-2">
        {questions.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setCurrentQ(i)}
            className={`w-8 h-8 rounded-full text-xs font-mono tabular-nums font-semibold flex items-center justify-center transition-colors cursor-pointer ${
              i === currentQ
                ? 'bg-[var(--accent-primary)] text-white'
                : selectedAnswers[item.id] !== undefined
                  ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)] border border-[var(--accent-primary)]/30'
                  : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] border border-[var(--border-default)]'
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
