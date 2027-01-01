import { AnimatePresence, motion } from 'framer-motion';
import { LoaderCircle, Send } from 'lucide-react';

export default function SubmitAnswerConfirmModal({
  open,
  loading,
  onCancel,
  onConfirm,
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
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="glass-card relative w-full max-w-lg overflow-hidden p-6 md:p-8"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-indigo-500/25 blur-3xl" />

            <div className="relative">
              <div className="section-label">Confirmation required</div>
              <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-white">
                Submit your answer?
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                Once submitted, your response will be scored by MockPilot AI and
                cannot be edited.
              </p>
              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={onCancel}
                  className="secondary-button px-5 py-2.5"
                  disabled={loading}
                >
                  Keep Editing
                </button>
                <button
                  type="button"
                  onClick={onConfirm}
                  disabled={loading}
                  className="primary-button px-6 py-2.5"
                >
                  {loading ? (
                    <>
                      <LoaderCircle className="h-4 w-4 animate-spin" />
                      Evaluating...
                    </>
                  ) : (
                    <>
                      Submit Answer
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
