import {
  ArrowLeft,
  ArrowRight,
  LoaderCircle,
  Square,
  TimerReset,
  Volume2,
} from 'lucide-react';
import ProgressBar from './ProgressBar.jsx';

export default function InterviewQuestion({
  role,
  difficulty,
  currentIndex,
  totalQuestions,
  timerLabel,
  progressValue,
  onPrevious,
  onNext,
  canGoNext,
  canGoPrevious,
  onListenQuestion,
  onStopQuestion,
  isQuestionSpeaking,
  isVoiceSupported,
}) {
  return (
    <section className="glass-card relative overflow-hidden p-5 md:p-7">
      <div className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-violet-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-56 w-56 rounded-full bg-sky-500/15 blur-3xl" />

      {/* Header */}
      <div className="relative flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="font-display text-lg font-bold text-white">
            Question {currentIndex + 1} of {totalQuestions}
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="chip">{role}</span>
            <span className="chip border-violet-400/30 bg-violet-500/15 text-violet-200">
              {difficulty}
            </span>
          </div>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-sm font-semibold text-emerald-200 tabular-nums backdrop-blur-md">
          <TimerReset className="h-4 w-4 text-emerald-400" />
          {timerLabel}
        </div>
      </div>

      {/* AI Interviewer Studio Orb */}
      <div className="glass-inset relative mt-7 flex min-h-[260px] flex-col items-center justify-center overflow-hidden px-6 py-9">
        <div className="relative flex h-36 w-36 items-center justify-center">
          {isQuestionSpeaking && (
            <>
              <div className="absolute h-36 w-36 animate-ping rounded-full border border-violet-400/40" />
              <div className="absolute h-28 w-28 animate-pulse rounded-full border border-sky-400/50 bg-violet-500/10" />
            </>
          )}

          <div
            className={`relative flex h-24 w-24 items-center justify-center rounded-full border transition-all duration-300 ${
              isQuestionSpeaking
                ? 'scale-110 border-sky-300/60 bg-gradient-to-br from-violet-600 via-indigo-600 to-sky-500 shadow-[0_0_50px_rgba(124,58,237,0.65)]'
                : 'border-white/20 bg-gradient-to-br from-violet-600/35 to-indigo-700/35 shadow-[0_0_30px_rgba(79,70,229,0.25)]'
            }`}
          >
            {isQuestionSpeaking ? (
              <div className="flex items-center gap-1.5">
                <span className="h-4 w-1.5 animate-pulse rounded-full bg-white" />
                <span
                  className="h-7 w-1.5 animate-pulse rounded-full bg-sky-200"
                  style={{ animationDelay: '120ms' }}
                />
                <span
                  className="h-5 w-1.5 animate-pulse rounded-full bg-white"
                  style={{ animationDelay: '240ms' }}
                />
                <span
                  className="h-8 w-1.5 animate-pulse rounded-full bg-violet-200"
                  style={{ animationDelay: '360ms' }}
                />
              </div>
            ) : (
              <Volume2 className="h-8 w-8 text-indigo-100" />
            )}
          </div>
        </div>

        <div className="mt-5 text-center">
          <div className="font-display text-lg font-bold text-white">
            AI Interviewer
          </div>
          <p className="mt-1 text-sm text-slate-300">
            {isQuestionSpeaking
              ? 'Speaking your question aloud — listen closely...'
              : 'Listen carefully, then type or speak your answer when ready.'}
          </p>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <button
            type="button"
            onClick={isQuestionSpeaking ? onStopQuestion : onListenQuestion}
            disabled={!isVoiceSupported}
            aria-label={
              isQuestionSpeaking
                ? 'Stop interviewer'
                : 'Replay interview question'
            }
            className={
              isQuestionSpeaking
                ? 'primary-button px-5 py-2.5 text-sm'
                : 'secondary-button px-5 py-2.5 text-sm'
            }
          >
            {isQuestionSpeaking ? (
              <Square className="h-3.5 w-3.5 fill-current" />
            ) : (
              <Volume2 className="h-4 w-4 text-sky-300" />
            )}
            {isQuestionSpeaking ? 'Stop Audio' : 'Replay Question'}
          </button>

          {isQuestionSpeaking && (
            <LoaderCircle className="h-5 w-5 animate-spin text-sky-300" />
          )}

          {!isVoiceSupported && (
            <span className="text-xs text-amber-300">
              Speech synthesis unavailable in this browser
            </span>
          )}
        </div>
      </div>

      {/* Progress */}
      <div className="relative mt-6">
        <ProgressBar value={progressValue} label="Interview progress" />
      </div>

      {/* Question navigation */}
      <div className="relative mt-6 flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm">
        <button
          type="button"
          onClick={onPrevious}
          disabled={!canGoPrevious}
          className="inline-flex items-center gap-2 font-medium text-slate-200 transition hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
        >
          <ArrowLeft className="h-4 w-4" />
          Previous
        </button>

        <span className="text-xs font-medium text-slate-400 tabular-nums">
          {currentIndex + 1} / {totalQuestions}
        </span>

        <button
          type="button"
          onClick={onNext}
          disabled={!canGoNext}
          className="inline-flex items-center gap-2 font-medium text-slate-200 transition hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
        >
          Next
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
