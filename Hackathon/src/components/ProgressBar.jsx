import { motion } from 'framer-motion';

export default function ProgressBar({ value = 0, label, tone = 'brand' }) {
  const barClass =
    tone === 'emerald'
      ? 'bg-gradient-to-r from-emerald-500 to-teal-400'
      : tone === 'rose'
        ? 'bg-gradient-to-r from-rose-500 to-pink-400'
        : tone === 'amber'
          ? 'bg-gradient-to-r from-amber-500 to-orange-400'
          : 'bg-gradient-to-r from-violet-500 via-indigo-500 to-sky-400';

  const safeValue = Math.min(100, Math.max(0, value));

  return (
    <div className="space-y-2">
      {(label || label === '') && (
        <div className="flex items-center justify-between text-xs sm:text-sm">
          <span className="font-medium text-slate-200">{label}</span>
          <span className="font-semibold text-indigo-200 tabular-nums">
            {Math.round(value)}%
          </span>
        </div>
      )}
      <div className="h-2 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className={`h-full rounded-full ${barClass}`}
          initial={{ width: 0 }}
          animate={{ width: `${safeValue}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
