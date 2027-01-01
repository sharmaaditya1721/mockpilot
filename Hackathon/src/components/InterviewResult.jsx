import {
  ArrowLeft,
  CheckCircle2,
  Clock4,
  History,
  Lightbulb,
  RefreshCcw,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import ProgressBar from './ProgressBar.jsx';

export default function InterviewResult({
  summary,
  onTryAgain,
  onBackToRoles,
  onViewHistory,
}) {
  const breakdownItems = [
    { label: 'Technical Knowledge', value: summary.breakdown.technicalKnowledge },
    { label: 'Communication', value: summary.breakdown.communication },
    { label: 'Problem Solving', value: summary.breakdown.problemSolving },
    { label: 'Answer Relevance', value: summary.breakdown.answerRelevance },
    { label: 'Completeness', value: summary.breakdown.completeness },
  ];

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-10 lg:px-6">
      <div className="glass-card relative overflow-hidden p-6 md:p-10">
        <div className="pointer-events-none absolute -left-28 -top-28 h-80 w-80 rounded-full bg-violet-600/25 blur-[110px]" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-sky-500/20 blur-[110px]" />

        <div className="relative grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
          {/* Left — Score spotlight */}
          <div>
            <div className="section-label">
              <Sparkles className="h-3.5 w-3.5" />
              Step 3 of 3
            </div>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white md:text-5xl">
              Interview <span className="gradient-text">Complete</span>
            </h1>
            <p className="mt-4 text-sm leading-7 text-slate-300 md:text-base">
              Performance summary for{' '}
              <span className="font-semibold text-white">{summary.role}</span>{' '}
              at{' '}
              <span className="font-semibold text-violet-200">
                {summary.difficulty}
              </span>{' '}
              difficulty.
            </p>

            {/* Glowing score card */}
            <div className="mt-6 rounded-[2rem] border border-white/15 bg-gradient-to-br from-violet-600/35 via-indigo-700/30 to-sky-600/25 p-7 shadow-[0_24px_60px_-12px_rgba(79,70,229,0.45)] backdrop-blur-xl">
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-200">
                Overall score
              </div>
              <div className="font-display mt-2 flex items-baseline gap-2">
                <span className="text-6xl font-extrabold tracking-tight text-white tabular-nums">
                  {summary.overallScore}
                </span>
                <span className="text-xl font-semibold text-indigo-200">
                  / 100
                </span>
              </div>
              <p className="mt-3 text-sm text-indigo-100/80">
                Aggregated across {summary.totalQuestions} interview{' '}
                {summary.totalQuestions === 1 ? 'question' : 'questions'}.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onTryAgain}
                className="primary-button px-6 py-3"
              >
                <RefreshCcw className="h-4 w-4" />
                Practice Again
              </button>
              <button
                type="button"
                onClick={onBackToRoles}
                className="secondary-button px-5 py-3"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Roles
              </button>
              <button
                type="button"
                onClick={onViewHistory}
                className="secondary-button px-5 py-3"
              >
                <History className="h-4 w-4" />
                View History
              </button>
            </div>
          </div>

          {/* Right — Breakdown & feedback */}
          <div className="space-y-5">
            <div className="grid gap-3.5 sm:grid-cols-2">
              {breakdownItems.map((item) => (
                <div key={item.label} className="glass-inset p-4">
                  <ProgressBar value={item.value} label={item.label} />
                </div>
              ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.08] p-5 backdrop-blur-md">
                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" />
                  Your Strengths
                </div>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-emerald-50/90">
                  {summary.strengths.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-amber-400/25 bg-amber-500/[0.08] p-5 backdrop-blur-md">
                <div className="flex items-center gap-2 text-sm font-semibold text-amber-300">
                  <TrendingUp className="h-4 w-4" />
                  Areas to Improve
                </div>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-amber-50/90">
                  {summary.areasToImprove.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="glass-inset p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-sky-300">
                <Lightbulb className="h-4 w-4" />
                AI Recommendation
              </div>
              <p className="mt-2.5 text-sm leading-7 text-slate-300">
                {summary.recommendation}
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
                <Clock4 className="h-3.5 w-3.5 text-indigo-300" />
                Saved locally in your browser so you can track progress over
                time.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
