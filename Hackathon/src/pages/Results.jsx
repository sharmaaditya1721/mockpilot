import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import InterviewResult from '../components/InterviewResult.jsx';

export default function ResultsPage({
  summary,
  onTryAgain,
  onBackToRoles,
  onViewHistory,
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
      <main className="flex-1">
        <InterviewResult
          summary={summary}
          onTryAgain={onTryAgain}
          onBackToRoles={onBackToRoles}
          onViewHistory={onViewHistory}
        />
      </main>
      <Footer
        onNavigate={onNavigate}
        onOpenHistory={onOpenHistory}
        onOpenProgress={onOpenProgress}
      />
    </div>
  );
}
