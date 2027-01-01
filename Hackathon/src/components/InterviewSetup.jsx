import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  Layers3,
  LoaderCircle,
  Settings2,
  Sparkles,
} from 'lucide-react';

const questionsOptions = [5, 10, 15];
const interviewTypes = ['Technical', 'Behavioral', 'Mixed'];
const durations = ['15 minutes', '30 minutes', '45 minutes'];

export default function InterviewSetup({
  role,
  difficulty,
  config,
  onChangeConfig,
  onStartInterview,
  onBack,
  error,
  hasQuestions,
  isGenerating,
}) {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-10 lg:px-6">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="section-label">Step 2 of 3</div>
          <h2 className="section-heading mt-3">Configure your interview</h2>
          <p className="section-copy">
            Customize question count, focus style, and session pacing before
            your AI interviewer begins.
          </p>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="secondary-button px-4 py-2.5"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to roles
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Configuration panel */}
        <div className="glass-card p-6 md:p-8">
          <div className="flex items-center gap-2.5 text-sm font-semibold text-indigo-200">
            <Settings2 className="h-4 w-4 text-sky-400" />
            Session parameters
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="glass-inset p-4">
              <div className="text-xs font-medium uppercase tracking-wider text-slate-400">
                Selected role
              </div>
              <div className="font-display mt-1.5 text-lg font-bold text-white">
                {role?.title || role?.name}
              </div>
            </div>
            <div className="glass-inset p-4">
              <div className="text-xs font-medium uppercase tracking-wider text-slate-400">
                Difficulty
              </div>
              <div className="font-display mt-1.5 text-lg font-bold text-violet-200">
                {difficulty}
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-7">
            <div>
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-200">
                <Layers3 className="h-4 w-4 text-violet-400" />
                Number of questions
              </div>
              <div className="grid grid-cols-3 gap-3">
                {questionsOptions.map((count) => {
                  const active = config.questionCount === count;
                  return (
                    <button
                      key={count}
                      type="button"
                      onClick={() => onChangeConfig({ questionCount: count })}
                      className={`rounded-2xl border px-4 py-3.5 text-sm font-semibold transition-all ${
                        active
                          ? 'border-violet-400/60 bg-gradient-to-br from-violet-600/35 to-indigo-600/25 text-white shadow-[0_8px_24px_rgba(124,58,237,0.3)]'
                          : 'border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:bg-white/[0.08] hover:text-white'
                      }`}
                    >
                      {count} questions
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-200">
                <CheckCircle2 className="h-4 w-4 text-sky-400" />
                Interview type
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {interviewTypes.map((type) => {
                  const active = config.interviewType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => onChangeConfig({ interviewType: type })}
                      className={`rounded-2xl border px-4 py-3.5 text-sm font-semibold transition-all ${
                        active
                          ? 'border-sky-400/60 bg-gradient-to-br from-sky-500/30 to-indigo-600/25 text-white shadow-[0_8px_24px_rgba(56,189,248,0.25)]'
                          : 'border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:bg-white/[0.08] hover:text-white'
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-200">
                <Clock3 className="h-4 w-4 text-emerald-400" />
                Duration
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {durations.map((duration) => {
                  const active = config.duration === duration;
                  return (
                    <button
                      key={duration}
                      type="button"
                      onClick={() => onChangeConfig({ duration })}
                      className={`rounded-2xl border px-4 py-3.5 text-sm font-semibold transition-all ${
                        active
                          ? 'border-emerald-400/50 bg-gradient-to-br from-emerald-500/25 to-teal-600/15 text-white shadow-[0_8px_24px_rgba(16,185,129,0.2)]'
                          : 'border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:bg-white/[0.08] hover:text-white'
                      }`}
                    >
                      {duration}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Summary card */}
        <aside className="glass-card relative flex flex-col overflow-hidden p-6 md:p-8">
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-violet-600/25 blur-3xl" />

          <div className="relative">
            <div className="section-label">
              <Sparkles className="h-3.5 w-3.5" />
              Ready for takeoff
            </div>
            <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-white">
              Session summary
            </h3>
            <p className="mt-2.5 text-sm leading-6 text-slate-400">
              Defaults are prefilled for a balanced mock session: 10 questions,
              mixed format, and a 30-minute timer.
            </p>

            <div className="glass-inset mt-6 space-y-3.5 p-5 text-sm">
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <span className="text-slate-400">Role</span>
                <span className="font-semibold text-white">
                  {role?.title || role?.name}
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <span className="text-slate-400">Difficulty</span>
                <span className="font-semibold text-violet-200">{difficulty}</span>
              </div>
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <span className="text-slate-400">Questions</span>
                <span className="font-semibold text-white">
                  {config.questionCount}
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <span className="text-slate-400">Format</span>
                <span className="font-semibold text-sky-200">
                  {config.interviewType}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Duration</span>
                <span className="font-semibold text-emerald-200">
                  {config.duration}
                </span>
              </div>
            </div>

            {error && (
              <p className="mt-5 rounded-2xl border border-rose-400/30 bg-rose-500/15 px-4 py-3 text-sm text-rose-200">
                {error}
              </p>
            )}
            {!hasQuestions && !error && (
              <p className="mt-5 rounded-2xl border border-amber-400/30 bg-amber-500/15 px-4 py-3 text-sm text-amber-200">
                No questions available for this role and difficulty.
              </p>
            )}

            <button
              type="button"
              onClick={onStartInterview}
              disabled={!hasQuestions || isGenerating}
              className="primary-button mt-6 w-full py-3.5 text-sm"
            >
              {isGenerating ? (
                <>
                  <LoaderCircle className="h-4 w-4 animate-spin" />
                  Preparing your interview...
                </>
              ) : (
                <>
                  Launch Interview
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}
