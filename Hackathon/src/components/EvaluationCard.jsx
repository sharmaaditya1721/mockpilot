import { motion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronRight,
  Lightbulb,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import ProgressBar from './ProgressBar.jsx';

const metrics = [
  { key: 'technicalAccuracy', label: 'Technical accuracy' },
  { key: 'relevance', label: 'Relevance' },
  { key: 'clarity', label: 'Clarity' },
  { key: 'depth', label: 'Depth' },
  { key: 'communication', label: 'Communication' },
  { key: 'completeness', label: 'Completeness' },
];

export default function EvaluationCard({
  evaluation,
  onContinue,
  finalQuestion,
}) {
  const strengths = Array.isArray(evaluation.strengths)
    ? evaluation.strengths
    : [];
  const improvements = Array.isArray(evaluation.improvements)
    ? evaluation.improvements
    : [];
  const recommendation =
    evaluation.suggestion ||
    evaluation.recommendation ||
    evaluation.feedback ||
    'Focus on more specific examples and tighter answer structure.';
  const idealAnswer = evaluation.idealAnswer || '';
  const overall = Math.round(evaluation.score ?? evaluation.overall ?? 0);

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className="glass-card relative overflow-hidden p-6 md:p-8"
    >
      <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-emerald-500/15 blur-3xl" />

      <div className="relative flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-violet-200">
            <Sparkles className="h-3.5 w-3.5 text-sky-300" />
            AI Evaluation
          </div>
          <h3 className="font-display mt-4 text-2xl font-bold tracking-tight text-white">
            Answer breakdown
          </h3>
          <p className="mt-1.5 text-sm text-slate-400">
            Detailed rubric feedback scored by the MockPilot AI evaluator.
          </p>
        </div>

        <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/20 bg-gradient-to-br from-violet-600/40 via-indigo-600/30 to-sky-500/30 shadow-[0_0_32px_rgba(124,58,237,0.4)]">
          <span className="font-display text-2xl font-extrabold text-white tabular-nums">
            {overall}
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-indigo-200">
            / 100
          </span>
        </div>
      </div>

      {/* Metrics grid */}
      <div className="relative mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {metrics.map((metric) => (
          <div key={metric.key} className="glass-inset p-4">
            <ProgressBar
              value={Number(evaluation[metric.key]) || 0}
              label={metric.label}
            />
          </div>
        ))}
      </div>

      {/* Strengths & Improvements */}
      <div className="relative mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.08] p-5 backdrop-blur-md">
          <div className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
            <CheckCircle2 className="h-4 w-4" />
            Strengths
          </div>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-emerald-50/90">
            {strengths.length > 0 ? (
              strengths.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  <span>{item}</span>
                </li>
              ))
            ) : (
              <li className="text-slate-400">No strengths recorded.</li>
            )}
          </ul>
        </div>

        <div className="rounded-2xl border border-amber-400/25 bg-amber-500/[0.08] p-5 backdrop-blur-md">
          <div className="flex items-center gap-2 text-sm font-semibold text-amber-300">
            <TrendingUp className="h-4 w-4" />
            Areas to improve
          </div>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-amber-50/90">
            {improvements.length > 0 ? (
              improvements.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                  <span>{item}</span>
                </li>
              ))
            ) : (
              <li className="text-slate-400">No improvement notes returned.</li>
            )}
          </ul>
        </div>
      </div>

      {/* Coaching tip & Ideal answer */}
      <div className="glass-inset relative mt-4 space-y-4 p-5">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-sky-300">
            <Lightbulb className="h-4 w-4" />
            Personalized suggestion
          </div>
          <p className="mt-2 text-sm leading-7 text-slate-300">
            {recommendation}
          </p>
        </div>

        {idealAnswer && (
          <div className="border-t border-white/10 pt-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-violet-300">
              Example strong answer
            </div>
            <p className="mt-2 text-sm leading-7 text-slate-300">
              {idealAnswer}
            </p>
          </div>
        )}
      </div>

      <div className="relative mt-6 flex justify-end">
        <button
          type="button"
          onClick={onContinue}
          className="primary-button px-7 py-3"
        >
          {finalQuestion ? 'View Final Results' : 'Next Question'}
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </motion.section>
  );
}
