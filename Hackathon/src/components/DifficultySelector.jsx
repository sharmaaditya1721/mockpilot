import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Brain, Flame, Sparkles, X } from 'lucide-react';

const levels = [
  {
    id: 'Beginner',
    title: 'FOUNDATIONS',
    description: 'Core concepts, definitions, and clear everyday examples.',
    icon: Brain,
    activeClasses:
      'border-emerald-400/60 bg-gradient-to-br from-emerald-500/20 to-teal-500/10 shadow-[0_16px_40px_-10px_rgba(16,185,129,0.35)]',
    idleClasses:
      'border-white/10 bg-white/[0.04] hover:border-emerald-400/35 hover:bg-emerald-500/[0.07]',
    iconClasses: 'from-emerald-500 to-teal-400',
    badgeText: 'text-emerald-300',
  },
  {
    id: 'Intermediate',
    title: 'APPLIED',
    description: 'Practical scenarios, tradeoffs, and real-world problem solving.',
    icon: Sparkles,
    activeClasses:
      'border-sky-400/60 bg-gradient-to-br from-sky-500/20 to-indigo-500/10 shadow-[0_16px_40px_-10px_rgba(56,189,248,0.35)]',
    idleClasses:
      'border-white/10 bg-white/[0.04] hover:border-sky-400/35 hover:bg-sky-500/[0.07]',
    iconClasses: 'from-sky-500 to-indigo-500',
    badgeText: 'text-sky-300',
  },
  {
    id: 'Advanced',
    title: 'SENIOR DEPTH',
    description: 'System architecture, scale, edge cases, and strategic judgment.',
    icon: Flame,
    activeClasses:
      'border-violet-400/70 bg-gradient-to-br from-violet-600/25 to-fuchsia-500/10 shadow-[0_16px_40px_-10px_rgba(124,58,237,0.45)]',
    idleClasses:
      'border-white/10 bg-white/[0.04] hover:border-violet-400/35 hover:bg-violet-500/[0.07]',
    iconClasses: 'from-violet-500 to-fuchsia-500',
    badgeText: 'text-violet-300',
  },
];

export default function DifficultySelector({
  open,
  role,
  selectedDifficulty,
  onSelectDifficulty,
  onContinue,
  onClose,
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040614]/70 px-4 py-6 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            onClick={(event) => event.stopPropagation()}
            className="glass-card relative w-full max-w-4xl overflow-hidden p-6 md:p-8"
          >
            <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-violet-600/25 blur-3xl" />

            <div className="relative flex items-start justify-between gap-4">
              <div>
                <div className="section-label">Step 1 of 3</div>
                <h3 className="section-heading mt-3">
                  Select difficulty level
                </h3>
                <p className="mt-2 text-sm text-slate-400">
                  Selected role:{' '}
                  <span className="font-semibold text-white">
                    {role?.title || role?.name}
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close difficulty selector"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-slate-300 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative mt-7 grid gap-4 md:grid-cols-3">
              {levels.map((level) => {
                const active = selectedDifficulty === level.id;
                const Icon = level.icon;
                return (
                  <button
                    key={level.id}
                    type="button"
                    onClick={() => onSelectDifficulty(level.id)}
                    className={`rounded-3xl border p-5 text-left backdrop-blur-xl transition-all duration-200 ${
                      active ? level.activeClasses : level.idleClasses
                    }`}
                  >
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${level.iconClasses} text-white shadow-lg ring-1 ring-white/20`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div
                      className={`mt-5 text-[11px] font-semibold tracking-[0.22em] ${level.badgeText}`}
                    >
                      {level.title}
                    </div>
                    <h4 className="font-display mt-1.5 text-xl font-bold text-white">
                      {level.id}
                    </h4>
                    <p className="mt-2 text-sm leading-6 text-slate-300/85">
                      {level.description}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="relative mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={onClose}
                className="secondary-button px-5 py-3"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={onContinue}
                disabled={!selectedDifficulty}
                className="primary-button px-7 py-3"
              >
                Continue to Setup
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
