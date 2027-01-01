import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function RoleCard({ role, onStart }) {
  const Icon = role.icon;
  const isTechnical = role.category === 'technical';

  return (
    <motion.article
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className="glass-card group relative flex h-full flex-col overflow-hidden p-6"
    >
      {/* Top specular highlight */}
      <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Ambient hover glow */}
      <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-violet-600/0 blur-2xl transition-all duration-300 group-hover:bg-violet-500/20" />

      {/* Icon & track badge */}
      <div className="relative flex items-start justify-between gap-4">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-lg ring-1 ring-white/20 transition-all duration-300 ${
            isTechnical
              ? 'bg-gradient-to-br from-violet-600 via-indigo-600 to-sky-500 shadow-violet-600/30 group-hover:shadow-violet-500/50'
              : 'bg-gradient-to-br from-fuchsia-600 via-purple-600 to-indigo-500 shadow-fuchsia-600/30 group-hover:shadow-fuchsia-500/50'
          }`}
        >
          <Icon className="h-5 w-5" />
        </div>

        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
            isTechnical
              ? 'border-sky-400/25 bg-sky-500/10 text-sky-200'
              : 'border-fuchsia-400/25 bg-fuchsia-500/10 text-fuchsia-200'
          }`}
        >
          <Sparkles className="h-3 w-3" />
          {isTechnical ? 'Technical' : 'Non-Technical'}
        </span>
      </div>

      {/* Role details */}
      <div className="relative mt-5">
        <h3 className="font-display text-lg font-bold tracking-tight text-white">
          {role.title}
        </h3>
        <p className="mt-2 text-sm leading-6 text-slate-400">
          {role.description}
        </p>
      </div>

      {/* Skills */}
      <div className="relative mt-4 flex flex-wrap gap-1.5">
        {role.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-slate-300 transition-colors duration-200 group-hover:border-violet-400/25 group-hover:text-indigo-100"
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Action */}
      <div className="relative mt-6 flex flex-1 items-end">
        <button
          type="button"
          onClick={() => onStart(role)}
          className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:border-transparent hover:bg-gradient-to-r hover:from-violet-600 hover:via-indigo-600 hover:to-sky-500 hover:shadow-[0_12px_28px_-4px_rgba(124,58,237,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
        >
          Start Interview
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </div>
    </motion.article>
  );
}
