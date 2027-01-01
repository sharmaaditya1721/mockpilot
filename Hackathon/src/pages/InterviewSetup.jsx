import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import InterviewSetupPanel from '../components/InterviewSetup.jsx';

export default function InterviewSetupPage({
  role,
  difficulty,
  config,
  onChangeConfig,
  onStartInterview,
  onBack,
  onNavigate,
  onOpenHistory,
  onOpenProgress,
  error,
  hasQuestions,
  isGenerating,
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
        <InterviewSetupPanel
          role={role}
          difficulty={difficulty}
          config={config}
          onChangeConfig={onChangeConfig}
          onStartInterview={onStartInterview}
          onBack={onBack}
          error={error}
          hasQuestions={hasQuestions}
          isGenerating={isGenerating}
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
