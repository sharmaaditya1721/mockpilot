import {
  Clock3,
  History,
  LogOut,
  Search,
  Send,
  TrendingUp,
} from 'lucide-react';

function BrandMark() {
  return (
    <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 via-indigo-600 to-sky-500 text-white shadow-[0_8px_24px_rgba(124,58,237,0.45)] ring-1 ring-white/25">
      <Send className="h-[18px] w-[18px] -rotate-12" />
    </div>
  );
}

export default function Header({
  mode = 'home',
  searchValue = '',
  onSearch,
  onNavigate,
  onOpenHistory,
  onOpenProgress,
  role,
  difficulty,
  questionStatus,
  timerLabel,
}) {
  if (mode === 'interview') {
    return (
      <header className="sticky top-0 z-30 border-b border-white/10 glass-nav">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3.5 lg:flex-row lg:items-center lg:justify-between lg:px-6">
          <button
            type="button"
            onClick={onNavigate}
            className="flex items-center gap-3 text-left transition hover:opacity-90"
          >
            <BrandMark />
            <div>
              <div className="font-display text-base font-bold tracking-tight text-white">
                MockPilot
              </div>
              <div className="text-[11px] font-medium text-indigo-200/70">
                Live Interview Studio
              </div>
            </div>
          </button>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="chip">{role}</span>
            <span className="chip border-violet-400/30 bg-violet-500/15 text-violet-200">
              {difficulty}
            </span>
            <span className="chip border-sky-400/30 bg-sky-500/15 text-sky-200">
              {questionStatus}
            </span>
            <span className="chip border-emerald-400/30 bg-emerald-500/15 font-semibold text-emerald-200 tabular-nums">
              <Clock3 className="h-3.5 w-3.5" />
              {timerLabel}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {onOpenHistory && (
              <button
                type="button"
                className="secondary-button px-4 py-2 text-xs"
                onClick={onOpenHistory}
              >
                <History className="h-3.5 w-3.5" />
                History
              </button>
            )}
            <button
              type="button"
              className="secondary-button border-rose-400/25 px-4 py-2 text-xs text-rose-100 hover:border-rose-400/50 hover:bg-rose-500/15"
              onClick={onOpenProgress}
            >
              <LogOut className="h-3.5 w-3.5" />
              Exit
            </button>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-30 px-3 pt-3 sm:px-5 lg:px-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 rounded-2xl border border-white/10 px-4 py-3 glass-nav md:flex-row md:items-center md:justify-between md:rounded-full md:px-5">
        <button
          type="button"
          onClick={onNavigate}
          className="flex items-center gap-3 text-left transition hover:opacity-90"
        >
          <BrandMark />
          <div>
            <div className="font-display text-base font-bold tracking-tight text-white">
              MockPilot
            </div>
            <div className="text-[11px] font-medium text-indigo-200/70">
              AI Interview Copilot
            </div>
          </div>
        </button>

        {typeof onSearch === 'function' && (
          <div className="flex flex-1 items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 md:mx-6 md:max-w-md focus-within:border-violet-400/50 focus-within:bg-white/[0.08]">
            <Search className="h-4 w-4 shrink-0 text-indigo-300/70" />
            <input
              value={searchValue}
              onChange={(event) => onSearch(event.target.value)}
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-400"
              placeholder="Search roles, skills, or tracks..."
            />
          </div>
        )}

        <nav className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenHistory}
            className="secondary-button px-4 py-2 text-xs sm:text-sm"
          >
            <History className="h-3.5 w-3.5" />
            My Interviews
          </button>
          <button
            type="button"
            onClick={onOpenProgress}
            className="primary-button px-4 py-2 text-xs sm:text-sm"
          >
            <TrendingUp className="h-3.5 w-3.5" />
            Progress
          </button>
        </nav>
      </div>
    </header>
  );
}
