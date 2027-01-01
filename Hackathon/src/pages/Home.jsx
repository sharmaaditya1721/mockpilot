import {
  ArrowRight,
  Award,
  BarChart3,
  Clock3,
  Layers3,
  MessageSquareText,
  Mic,
  ShieldCheck,
  Target,
  TrendingUp,
} from 'lucide-react';

import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import Hero from '../components/Hero.jsx';
import RoleGrid from '../components/RoleGrid.jsx';
import DifficultySelector from '../components/DifficultySelector.jsx';

export default function Home({
  roles,
  searchTerm,
  activeFilter,
  onSearchChange,
  onFilterChange,
  onStartRole,
  onExploreRoles,
  onNavigate,
  onOpenHistory,
  onOpenProgress,
  difficultyModalOpen,
  selectedDifficulty,
  onSelectDifficulty,
  onContinueDifficulty,
  onCloseDifficulty,
  selectedRole,
  progressSummary,
  onClearSearch,
}) {
  const workflow = [
    {
      step: '01',
      title: 'Pick your role',
      copy: 'Choose from 15+ technical and non-technical career tracks.',
    },
    {
      step: '02',
      title: 'Set difficulty',
      copy: 'Tune questions from Beginner fundamentals to Advanced depth.',
    },
    {
      step: '03',
      title: 'Practice live',
      copy: 'Listen to the AI interviewer and answer via voice or text.',
    },
    {
      step: '04',
      title: 'Level up',
      copy: 'Review rubric scores, strengths, and ideal answer suggestions.',
    },
  ];

  const highlights = [
    {
      icon: Layers3,
      title: 'Role-specific questions',
      copy: 'Fresh, non-repeating prompts calibrated to your target job title and seniority level.',
      gradient: 'from-violet-600 to-indigo-600',
    },
    {
      icon: Mic,
      title: 'Natural voice experience',
      copy: 'Hands-free speaking with Web Speech synthesis and live voice-to-text answer capture.',
      gradient: 'from-indigo-600 to-sky-500',
    },
    {
      icon: ShieldCheck,
      title: 'Private local progress',
      copy: 'Every session summary is saved right in your browser with zero account friction.',
      gradient: 'from-fuchsia-600 to-violet-600',
    },
  ];

  const metricCards = [
    {
      label: 'Total interviews',
      value: progressSummary.totalInterviews,
      icon: BarChart3,
      accent: 'text-violet-300',
    },
    {
      label: 'Average score',
      value: `${progressSummary.averageScore}/100`,
      icon: TrendingUp,
      accent: 'text-sky-300',
    },
    {
      label: 'Best score',
      value: `${progressSummary.bestScore}/100`,
      icon: Award,
      accent: 'text-emerald-300',
    },
    {
      label: 'Top role',
      value: progressSummary.mostPracticedRole,
      icon: Target,
      accent: 'text-fuchsia-300',
      compact: true,
    },
    {
      label: 'Latest session',
      value: progressSummary.recentPerformance,
      icon: Clock3,
      accent: 'text-amber-300',
      compact: true,
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        mode="home"
        searchValue={searchTerm}
        onSearch={onSearchChange}
        onNavigate={onNavigate}
        onOpenHistory={onOpenHistory}
        onOpenProgress={onOpenProgress}
      />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-12 px-4 py-8 pb-16 lg:px-6">
        {/* Hero */}
        <Hero
          onExploreRoles={onExploreRoles}
          onOpenHistory={onOpenHistory}
        />

        {/* Progress Bento */}
        <section id="progress-section" className="scroll-mt-28 space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="section-label">
                <TrendingUp className="h-3.5 w-3.5" />
                Your Momentum
              </div>
              <h2 className="section-heading mt-3">
                Track every step forward
              </h2>
              <p className="section-copy">
                Automatically updated from every mock interview completed in
                your browser.
              </p>
            </div>

            {progressSummary.totalInterviews > 0 && (
              <button
                type="button"
                onClick={onOpenHistory}
                className="secondary-button px-4 py-2 text-xs"
              >
                Full history
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {progressSummary.totalInterviews === 0 ? (
            <div className="glass-card flex flex-col items-center justify-between gap-5 p-7 text-center sm:flex-row sm:text-left">
              <div className="flex flex-col items-center gap-4 sm:flex-row">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600/35 to-sky-500/25 text-sky-200 ring-1 ring-white/15">
                  <MessageSquareText className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-display text-lg font-bold text-white">
                    No sessions recorded yet
                  </div>
                  <p className="mt-1 text-sm text-slate-400">
                    Complete your first mock interview to unlock score trends,
                    personal bests, and role insights.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onExploreRoles}
                className="primary-button shrink-0 px-5 py-2.5 text-sm"
              >
                Pick a Role
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {metricCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div key={card.label} className="glass-card p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                        {card.label}
                      </span>
                      <Icon className={`h-4 w-4 shrink-0 ${card.accent}`} />
                    </div>
                    <div
                      className={`font-display mt-3 font-bold tracking-tight text-white ${
                        card.compact ? 'text-base leading-6' : 'text-3xl tabular-nums'
                      }`}
                    >
                      {card.value}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* How it works — 4-column horizontal glass strip */}
        <section className="space-y-5">
          <div>
            <div className="section-label">How it works</div>
            <h2 className="section-heading mt-3">
              From selection to confidence in four steps
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {workflow.map((item) => (
              <div
                key={item.step}
                className="glass-card group relative overflow-hidden p-5"
              >
                <div className="font-display text-xs font-bold tracking-[0.2em] text-violet-300">
                  STEP {item.step}
                </div>
                <h3 className="font-display mt-3 text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {item.copy}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Full-width Role Catalog */}
        <RoleGrid
          roles={roles}
          searchTerm={searchTerm}
          activeFilter={activeFilter}
          onSearchChange={onSearchChange}
          onFilterChange={onFilterChange}
          onStartRole={onStartRole}
          onClearSearch={onClearSearch}
        />

        {/* Feature Trio */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="section-label">Why MockPilot</div>
              <h2 className="section-heading mt-3">
                Built for focused, realistic prep
              </h2>
            </div>
            <button
              type="button"
              onClick={onExploreRoles}
              className="primary-button px-5 py-2.5 text-sm"
            >
              Start practicing
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="glass-card p-6">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${item.gradient} text-white shadow-lg ring-1 ring-white/20`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display mt-5 text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {item.copy}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <Footer
        onNavigate={onNavigate}
        onOpenHistory={onOpenHistory}
        onOpenProgress={onOpenProgress}
      />

      {/* Difficulty Selector Modal */}
      <DifficultySelector
        open={difficultyModalOpen}
        role={selectedRole}
        selectedDifficulty={selectedDifficulty}
        onSelectDifficulty={onSelectDifficulty}
        onContinue={onContinueDifficulty}
        onClose={onCloseDifficulty}
      />
    </div>
  );
}
