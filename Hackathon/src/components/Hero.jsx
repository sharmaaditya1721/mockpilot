import { motion } from 'framer-motion';
import {
  ArrowRight,
  AudioLines,
  CheckCircle2,
  History,
  Mic,
  Sparkles,
  Target,
} from 'lucide-react';

export default function Hero({ onExploreRoles, onOpenHistory }) {
  const stats = [
    { value: '15+', label: 'Career Roles' },
    { value: 'Voice + Text', label: 'Flexible Modes' },
    { value: '6 Metrics', label: 'Instant AI Rubric' },
  ];

  const sampleBars = [
    { label: 'Technical Accuracy', score: 92, width: '92%' },
    { label: 'Communication', score: 88, width: '88%' },
    { label: 'Problem Solving', score: 85, width: '85%' },
  ];

  return (
    <section className="relative overflow-hidden rounded-[2.25rem] border border-white/15 px-6 py-10 shadow-[0_32px_90px_-16px_rgba(2,6,23,0.75)] md:px-10 md:py-14 lg:px-14 lg:py-16 glass-card">
      {/* Atmospheric gradient orbs */}
      <div className="pointer-events-none absolute -left-24 -top-28 h-[420px] w-[420px] rounded-full bg-violet-600/30 blur-[110px]" />
      <div className="pointer-events-none absolute -right-28 top-10 h-[380px] w-[380px] rounded-full bg-sky-500/20 blur-[110px]" />
      <div className="pointer-events-none absolute bottom-[-160px] left-[38%] h-[340px] w-[340px] rounded-full bg-indigo-500/25 blur-[100px]" />

      {/* Inner glass highlight edge */}
      <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />

      <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        {/* Left column — Value proposition */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full border border-violet-300/25 bg-violet-500/15 px-4 py-1.5 text-xs font-semibold text-violet-100 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-sky-300" />
            AI-Powered Interview Simulator
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="mt-6 text-4xl font-extrabold leading-[1.06] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl"
          >
            Walk into every interview{' '}
            <span className="gradient-text">already prepared</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mt-5 max-w-xl text-base leading-7 text-slate-300 md:text-lg"
          >
            MockPilot pairs you with a voice-enabled AI interviewer tailored to
            your role and level — then scores every answer with actionable,
            recruiter-grade feedback.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={onExploreRoles}
              className="group primary-button px-7 py-3.5 text-sm"
            >
              Start Mock Interview
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            {onOpenHistory && (
              <button
                type="button"
                onClick={onOpenHistory}
                className="secondary-button px-6 py-3.5 text-sm"
              >
                <History className="h-4 w-4 text-violet-300" />
                View My History
              </button>
            )}
          </motion.div>

          {/* Compact stats bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.35 }}
            className="mt-10 grid max-w-lg grid-cols-3 gap-3 border-t border-white/10 pt-6"
          >
            {stats.map((item) => (
              <div key={item.label}>
                <div className="font-display text-lg font-bold text-white sm:text-xl">
                  {item.value}
                </div>
                <div className="mt-0.5 text-xs text-slate-400">
                  {item.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right column — Floating Glass AI Studio Preview */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative"
        >
          <div className="animate-float-slow rounded-[2rem] border border-white/15 bg-gradient-to-br from-white/[0.09] to-white/[0.02] p-5 shadow-[0_28px_70px_rgba(2,6,23,0.65)] backdrop-blur-2xl sm:p-6">
            {/* Preview top bar */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </span>
                <span className="text-xs font-semibold text-white">
                  Live AI Session Preview
                </span>
              </div>
              <span className="rounded-full border border-sky-400/25 bg-sky-500/15 px-2.5 py-1 text-[11px] font-medium text-sky-200">
                Intermediate
              </span>
            </div>

            {/* Simulated voice orb panel */}
            <div className="mt-5 flex items-center gap-4 rounded-2xl border border-white/10 bg-[#080c1f]/60 p-4">
              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 via-indigo-500 to-sky-500 shadow-[0_0_28px_rgba(124,58,237,0.55)]">
                <AudioLines className="h-6 w-6 text-white" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-violet-300">
                  AI Interviewer
                </div>
                <p className="mt-1 text-xs leading-5 text-slate-300">
                  &ldquo;Walk me through how you would design a scalable API
                  with rate limiting and caching.&rdquo;
                </p>
              </div>
            </div>

            {/* Simulated scorecard */}
            <div className="mt-4 rounded-2xl border border-white/10 bg-[#080c1f]/55 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                  <Target className="h-4 w-4 text-sky-400" />
                  Instant Feedback Rubric
                </div>
                <span className="font-display text-lg font-bold text-emerald-300">
                  89/100
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {sampleBars.map((bar) => (
                  <div key={bar.label}>
                    <div className="flex justify-between text-[11px] text-slate-400">
                      <span>{bar.label}</span>
                      <span className="font-semibold text-slate-200">
                        {bar.score}%
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-violet-500 via-indigo-400 to-sky-400"
                        style={{ width: bar.width }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom feature badges */}
            <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] font-medium text-indigo-200">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1">
                <Mic className="h-3 w-3 text-violet-300" />
                Voice Answers
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1">
                <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                Ideal Answer Tips
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
