import { useMemo, useState } from 'react';
import { GrammarStudio, GrammarSubMode } from './components/GrammarStudio';
import { OfflineIndicator } from './components/OfflineIndicator';
import { OverviewDashboard } from './components/OverviewDashboard';
import { ProgressAnalytics } from './components/ProgressAnalytics';
import { ScriptStudio } from './components/ScriptStudio';
import { SyncDrawer } from './components/SyncDrawer';
import { AppSection, TopNav } from './components/TopNav';
import { TryoutJft2 } from './components/TryoutJft2';
import { VocabSubMode, VocabularyStudio } from './components/VocabularyStudio';
import { WorkspaceBar } from './components/WorkspaceBar';
import { GRAMMAR_DATA } from './data/grammarData';
import { KANJI_250_DATA } from './data/scriptData';
import { VOCAB_DATA } from './data/vocabData';
import { useStudyStore } from './hooks/useStudyStore';
import { isDue } from './lib/srs';

export default function App() {
  const {
    isLoaded,
    isOnline,
    isSyncing,
    snapshot,
    srsMap,
    syncQueue,
    lastSyncedAt,
    storageBytes,
    todayStats,
    updatePreferences,
    toggleTheme,
    recordSRSReview,
    saveSession,
    toggleBookmark,
    syncNow,
    importAndMergeSnapshot,
    resetAllProgress,
  } = useStudyStore();

  const [activeSection, setActiveSection] = useState<AppSection>('overview');
  const [vocabMode, setVocabMode] = useState<VocabSubMode>('srs');
  const [grammarMode, setGrammarMode] = useState<GrammarSubMode>('reference');
  const [focusMode, setFocusMode] = useState(false);
  const [syncDrawerOpen, setSyncDrawerOpen] = useState(false);

  const dueCount = useMemo(() => {
    const now = Date.now();
    const dueVocab = VOCAB_DATA.filter((v) => isDue(srsMap[v.id], now)).length;
    const dueGrammar = GRAMMAR_DATA.filter((g) => isDue(srsMap[g.id], now)).length;
    const dueKanji = KANJI_250_DATA.filter((k) => isDue(srsMap[k.id], now)).length;
    return dueVocab + dueGrammar + dueKanji;
  }, [srsMap]);

  const handleNavigate = (section: AppSection) => {
    setFocusMode(false);
    setActiveSection(section);
  };

  const handleStartDailyReview = () => {
    setVocabMode('srs');
    setActiveSection('vocabulary');
  };

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF9F6] text-sm text-stone-600 dark:bg-[#0C0E12] dark:text-zinc-400">
        Loading your local study workspace...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-stone-900 dark:bg-[#0C0E12] dark:text-zinc-100">
      <TopNav
        activeSection={activeSection}
        onNavigate={handleNavigate}
        dueCount={dueCount}
        onStartDailyReview={handleStartDailyReview}
        focusMode={focusMode}
      />

      <WorkspaceBar
        theme={snapshot.preferences.theme}
        onToggleTheme={toggleTheme}
        showFurigana={snapshot.preferences.showFurigana}
        onToggleFurigana={() =>
          updatePreferences({ showFurigana: !snapshot.preferences.showFurigana })
        }
        showRomaji={snapshot.preferences.showRomaji}
        onToggleRomaji={() =>
          updatePreferences({ showRomaji: !snapshot.preferences.showRomaji })
        }
        isOnline={isOnline}
        isSyncing={isSyncing}
        pendingCount={syncQueue.length}
        lastSyncedAt={lastSyncedAt}
        onOpenSyncDrawer={() => setSyncDrawerOpen(true)}
        activeSection={activeSection}
        onOpenProgress={() => handleNavigate('progress')}
        focusMode={focusMode}
      />

      <main className="flex-1">
        {activeSection === 'overview' && (
          <OverviewDashboard
            srsMap={srsMap}
            sessions={snapshot.sessions}
            dailyGoal={snapshot.preferences.dailyGoal}
            reviewedToday={todayStats.reviewedToday}
            streak={todayStats.streak}
            onNavigate={handleNavigate}
            onStartDailyReview={handleStartDailyReview}
            onStartVocabQuiz={() => {
              setVocabMode('quiz');
              setActiveSection('vocabulary');
            }}
            onStartGrammarDrill={() => {
              setGrammarMode('drill');
              setActiveSection('grammar');
            }}
            onStartTryout={() => setActiveSection('tryout')}
          />
        )}

        {activeSection === 'scripts' && (
          <ScriptStudio
            srsMap={srsMap}
            bookmarks={snapshot.bookmarks}
            showRomaji={snapshot.preferences.showRomaji}
            onRecordSRS={recordSRSReview}
            onSaveSession={saveSession}
            onToggleBookmark={toggleBookmark}
            onFocusModeChange={setFocusMode}
            onBackToOverview={() => handleNavigate('overview')}
          />
        )}

        {activeSection === 'vocabulary' && (
          <VocabularyStudio
            initialMode={vocabMode}
            srsMap={srsMap}
            bookmarks={snapshot.bookmarks}
            showFurigana={snapshot.preferences.showFurigana}
            showRomaji={snapshot.preferences.showRomaji}
            onRecordSRS={recordSRSReview}
            onSaveSession={saveSession}
            onToggleBookmark={toggleBookmark}
            onFocusModeChange={setFocusMode}
            onBackToOverview={() => handleNavigate('overview')}
          />
        )}

        {activeSection === 'grammar' && (
          <GrammarStudio
            initialMode={grammarMode}
            srsMap={srsMap}
            bookmarks={snapshot.bookmarks}
            showFurigana={snapshot.preferences.showFurigana}
            onRecordSRS={recordSRSReview}
            onSaveSession={saveSession}
            onToggleBookmark={toggleBookmark}
            onFocusModeChange={setFocusMode}
            onBackToOverview={() => handleNavigate('overview')}
          />
        )}

        {activeSection === 'tryout' && (
          <TryoutJft2
            showFurigana={snapshot.preferences.showFurigana}
            sessions={snapshot.sessions}
            onSaveSession={saveSession}
            onFocusModeChange={setFocusMode}
            onBackToOverview={() => handleNavigate('overview')}
          />
        )}

        {activeSection === 'progress' && (
          <ProgressAnalytics
            srsMap={srsMap}
            sessions={snapshot.sessions}
            bookmarks={snapshot.bookmarks}
            dailyGoal={snapshot.preferences.dailyGoal}
            onUpdateDailyGoal={(dailyGoal) => updatePreferences({ dailyGoal })}
            onToggleBookmark={toggleBookmark}
          />
        )}
      </main>

      {!focusMode && (
        <footer className="border-t border-stone-200/80 py-5 text-center text-xs text-stone-500 dark:border-zinc-800/80 dark:text-zinc-500">
          Kotonoha JFT A2 · Spaced-repetition & JFT-Basic A2 practice workspace
        </footer>
      )}

      <SyncDrawer
        isOpen={syncDrawerOpen}
        onClose={() => setSyncDrawerOpen(false)}
        isOnline={isOnline}
        isSyncing={isSyncing}
        snapshot={snapshot}
        syncQueue={syncQueue}
        lastSyncedAt={lastSyncedAt}
        storageBytes={storageBytes}
        onSyncNow={syncNow}
        onImportSnapshot={importAndMergeSnapshot}
        onResetAll={resetAllProgress}
      />

      <OfflineIndicator />
    </div>
  );
}
