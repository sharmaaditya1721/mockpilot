import { ArrowLeft, CalendarDays, Clock3, Eye, Star } from 'lucide-react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';

function formatDate(value) {
  if (!value) return 'Recently';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(value));
}

export default function HistoryPage({
  history,
  onViewResults,
  onBackToRoles,
  onNavigate,
  onOpenHistory,
  onOpenProgress,
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header
        mode="home"
        onNavigate={onNavigate}
        onOpenHistory={onOpenHistory}
        onOpenProgress={onOpenProgress}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 lg:px-6">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="section-label">My Interviews</div>
            <h1 className="section-heading mt-3 md:text-4xl">
              Interview history
            </h1>
            <p className="section-copy">
              Revisit completed sessions, compare scores, and review AI
              evaluations stored locally in your browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onBackToRoles}
            className="secondary-button w-fit px-4 py-2.5"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to roles
          </button>
        </div>

        {history.length === 0 ? (
          <div className="glass-card p-12 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-gradient-to-br from-violet-600/30 to-sky-500/20 text-sky-200">
              <Clock3 className="h-7 w-7" />
            </div>
            <h2 className="font-display mt-5 text-2xl font-bold tracking-tight text-white">
              No interviews completed yet
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-400">
              Finish your first mock interview session and your detailed score
              breakdown will appear here automatically.
            </p>
            <button
              type="button"
              onClick={onBackToRoles}
              className="primary-button mt-6 px-6 py-3"
            >
              Start Your First Session
            </button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {history.map((item) => (
              <article
                key={item.id}
                className="glass-card flex h-full flex-col p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-display text-lg font-bold text-white">
                      {item.role}
                    </h2>
                    <p className="mt-1 text-xs font-medium text-slate-400">
                      {item.difficulty} &bull;{' '}
                      {item.questionCount || item.questions} Questions
                    </p>
                  </div>
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-[11px] font-semibold text-emerald-200">
                    {item.status}
                  </span>
                </div>

                <div className="glass-inset mt-5 space-y-3.5 p-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="inline-flex items-center gap-2 text-slate-400">
                      <Star className="h-4 w-4 text-sky-400" />
                      Score
                    </span>
                    <span className="font-display text-2xl font-bold text-white tabular-nums">
                      {item.score}/100
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="inline-flex items-center gap-2 text-slate-400">
                      <CalendarDays className="h-4 w-4 text-violet-400" />
                      Date
                    </span>
                    <span className="font-medium text-slate-200">
                      {formatDate(item.date || item.completedAt)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onViewResults(item)}
                  className="primary-button mt-5 w-full py-2.5"
                >
                  <Eye className="h-4 w-4" />
                  View Results
                </button>
              </article>
            ))}
          </div>
        )}
      </main>

      <Footer
        onNavigate={onNavigate}
        onOpenHistory={onOpenHistory}
        onOpenProgress={onOpenProgress}
      />
    </div>
  );
}
