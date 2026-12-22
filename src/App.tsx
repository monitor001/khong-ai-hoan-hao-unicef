import { useEffect } from 'react';
import { Footer } from './components/layout/Footer';
import { MobileBottomNav } from './components/layout/MobileBottomNav';
import { Navbar } from './components/layout/Navbar';
import { useHashRoute } from './hooks/useHashRoute';
import { useParentProgress } from './hooks/useParentProgress';
import { AgeExplorerPage } from './pages/AgeExplorerPage';
import { BooksLibraryPage } from './pages/BooksLibraryPage';
import { CoLearningHomePage } from './pages/CoLearningHomePage';
import { CoLearningLessonPage } from './pages/CoLearningLessonPage';
import { LessonDetailPage } from './pages/LessonDetailPage';
import { ScenariosPage } from './pages/ScenariosPage';
import { ToolkitPage } from './pages/ToolkitPage';
import { TrackerPage } from './pages/TrackerPage';
import type { ToolkitTabId } from './types';

function resolveToolkitTab(param?: string): ToolkitTabId {
  if (param === 'safety' || param === 'calm' || param === 'health') {
    return param;
  }
  return 'health';
}

export default function App() {
  const { route, navigate } = useHashRoute();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route.raw]);
  const {
    state,
    toggleLessonComplete,
    earnLessonStars,
    recordScenarioResult,
    toggleSafetyCheck,
    resetSafetyChecks,
    toggleDailyHabit,
    addJournalEntry,
    deleteJournalEntry,
    resetAllProgress,
  } = useParentProgress();

  const renderPage = () => {
    switch (route.section) {
      case 'home':
        return <CoLearningHomePage progress={state} onNavigate={navigate} />;

      case 'lesson':
        return (
          <CoLearningLessonPage
            key={route.param1 ?? ''}
            lessonId={route.param1 ?? ''}
            earnedStars={state.earnedLessonStars[route.param1 ?? ''] ?? 0}
            savedQuizAnswers={state.quizAnswersByLesson?.[route.param1 ?? '']}
            isCompleted={state.completedLessonIds.includes(route.param1 ?? '')}
            onEarnStars={earnLessonStars}
            onToggleComplete={toggleLessonComplete}
            onNavigate={navigate}
          />
        );

      case 'books':
        if (route.param2) {
          return (
            <LessonDetailPage
              lessonId={route.param2}
              isCompleted={state.completedLessonIds.includes(route.param2)}
              onToggleComplete={toggleLessonComplete}
              onNavigate={navigate}
            />
          );
        }
        return (
          <BooksLibraryPage
            initialBookId={route.param1}
            completedLessonIds={state.completedLessonIds}
            onNavigate={navigate}
          />
        );

      case 'ages':
        return <AgeExplorerPage initialStageId={route.param1} onNavigate={navigate} />;

      case 'scenarios':
        return (
          <ScenariosPage
            results={state.scenarioResults}
            onRecordResult={recordScenarioResult}
            onNavigate={navigate}
          />
        );

      case 'toolkit':
        return (
          <ToolkitPage
            activeTab={resolveToolkitTab(route.param1)}
            checkedSafetyIds={state.checkedSafetyIds}
            onToggleSafety={toggleSafetyCheck}
            onResetSafety={resetSafetyChecks}
            onNavigate={navigate}
          />
        );

      case 'tracker':
        return (
          <TrackerPage
            progress={state}
            onToggleHabit={toggleDailyHabit}
            onAddJournal={addJournalEntry}
            onDeleteJournal={deleteJournalEntry}
            onResetAll={resetAllProgress}
          />
        );

      default:
        return <CoLearningHomePage progress={state} onNavigate={navigate} />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F4] text-slate-800">
      <Navbar activeSection={route.section} onNavigate={navigate} />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {renderPage()}
      </main>

      <Footer onNavigate={navigate} />
      <MobileBottomNav activeSection={route.section} onNavigate={navigate} />
    </div>
  );
}
