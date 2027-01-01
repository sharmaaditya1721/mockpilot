import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, LoaderCircle, RefreshCcw } from 'lucide-react';

export default function InterviewGenerationModal({
  open,
  loading,
  error,
  roleName,
  onRetry,
  onBack,
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040614]/75 px-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="glass-card relative w-full max-w-lg overflow-hidden p-7 md:p-9"
          >
            <div className="pointer-events-none absolute -top-20 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-violet-600/30 blur-3xl" />

            {loading ? (
              <div className="relative text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-gradient-to-br from-violet-600 via-indigo-600 to-sky-500 text-white shadow-[0_0_40px_rgba(124,58,237,0.5)]">
                  <LoaderCircle className="h-7 w-7 animate-spin" />
                </div>
                <h3 className="font-display mt-6 text-2xl font-bold tracking-tight text-white">
                  Preparing your interview...
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  Crafting tailored questions for{' '}
                  <span className="font-semibold text-violet-200">
                    {roleName}
                  </span>
                  .
                </p>
              </div>
            ) : (
              <div className="relative">
                <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-rose-300">
                  Generation failed
                </div>
                <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-white">
                  Couldn&apos;t generate your interview
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  {error || 'Unable to generate a new interview right now.'}
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={onBack}
                    className="secondary-button px-5 py-2.5"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={onRetry}
                    className="primary-button px-5 py-2.5"
                  >
                    <RefreshCcw className="h-4 w-4" />
                    Retry
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
