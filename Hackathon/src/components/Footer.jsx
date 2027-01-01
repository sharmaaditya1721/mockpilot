import { Send, ShieldCheck } from 'lucide-react';

export default function Footer({ onNavigate, onOpenHistory, onOpenProgress }) {
  return (
    <footer className="mt-auto border-t border-white/10 bg-[#050816]/60 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 md:flex-row md:items-center md:justify-between lg:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-indigo-600 to-sky-500 text-white shadow-lg shadow-violet-600/30 ring-1 ring-white/20">
            <Send className="h-4 w-4 -rotate-12" />
          </div>
          <div>
            <div className="font-display text-sm font-bold text-white">MockPilot</div>
            <div className="text-xs text-slate-400">
              Navigate every interview with confidence.
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-400">
          {onNavigate && (
            <button
              type="button"
              onClick={onNavigate}
              className="hover:text-white"
            >
              Home
            </button>
          )}
          {onOpenProgress && (
            <button
              type="button"
              onClick={onOpenProgress}
              className="hover:text-white"
            >
              Progress
            </button>
          )}
          {onOpenHistory && (
            <button
              type="button"
              onClick={onOpenHistory}
              className="hover:text-white"
            >
              My Interviews
            </button>
          )}
          <span className="inline-flex items-center gap-1.5 text-indigo-200/70">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
            Stored locally in your browser
          </span>
        </div>
      </div>
    </footer>
  );
}
