import { useMemo, useState } from 'react';
import { GrammarStudio, GrammarSubMode } from './components/GrammarStudio';
import { HotelStudyStudio } from './components/HotelStudyStudio';
import { OfflineIndicator } from './components/OfflineIndicator';
import { OverviewDashboard } from './components/OverviewDashboard';
import { ProgressAnalytics } from './components/ProgressAnalytics';
import {
  DrillKind,
  KanaGroupFilter,
  ScriptStudio,
  ScriptSubMode,
} from './components/ScriptStudio';
import { StudySchedule } from './components/StudySchedule';
import { SyncDrawer } from './components/SyncDrawer';
import { AppSection, TopNav } from './components/TopNav';
import { TryoutJft2 } from './components/TryoutJft2';
import { VocabSubMode, VocabularyStudio } from './components/VocabularyStudio';
import { WorkspaceBar } from './components/WorkspaceBar';
import { GRAMMAR_DATA } from './data/grammarData';
import { KANJI_250_DATA } from './data/scriptData';
import { TryoutExamConfig } from './data/tryoutsIndex';
import { VOCAB_DATA } from './data/vocabData';
import { useStudyStore } from './hooks/useStudyStore';
import { UI_TEXT } from './lib/i18n';
import { isDue } from './lib/srs';
import { AppLanguage, ScheduleTrackId } from './types/study';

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
  const [vocabFocus, setVocabFocus] = useState<{
    ids?: string[];
    label?: string;
    nonce: number;
  }>({ nonce: 0 });

  const [scriptTarget, setScriptTarget] = useState<{
    mode: ScriptSubMode;
    kanaGroup?: KanaGroupFilter;
    drillKind?: DrillKind;
    kanjiIds?: string[];
    nonce: number;
  }>({ mode: 'hiragana', nonce: 0 });

  const [grammarMode, setGrammarMode] = useState<GrammarSubMode>('reference');
  const [grammarTarget, setGrammarTarget] = useState<{
    grammarId?: string;
    drillIds?: string[];
    nonce: number;
  }>({ nonce: 0 });

  const [tryoutTarget, setTryoutTarget] = useState<{
    examId?: TryoutExamConfig['id'];
    nonce: number;
  }>({ nonce: 0 });

  const [focusMode, setFocusMode] = useState(false);
  const [syncDrawerOpen, setSyncDrawerOpen] = useState(false);

  const lang: AppLanguage = snapshot.preferences.language ?? 'id';
  const t = UI_TEXT[lang];
  const scheduleTrack: ScheduleTrackId = snapshot.preferences.scheduleTrack ?? '20d';
  const completedScheduleDays = snapshot.preferences.completedScheduleDays ?? [];
  const completedHotelDays = snapshot.preferences.completedHotelDays ?? [];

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
    setVocabFocus({ ids: undefined, label: undefined, nonce: Date.now() });
    setVocabMode('srs');
    setActiveSection('vocabulary');
  };

  const handleToggleScheduleDay = (dayId: string) => {
    const exists = completedScheduleDays.includes(dayId);
    const next = exists
      ? completedScheduleDays.filter((id) => id !== dayId)
      : [...completedScheduleDays, dayId];
    updatePreferences({ completedScheduleDays: next });
  };

  const handleToggleHotelDay = (dayId: string) => {
    const exists = completedHotelDays.includes(dayId);
    const next = exists
      ? completedHotelDays.filter((id) => id !== dayId)
      : [...completedHotelDays, dayId];
    updatePreferences({ completedHotelDays: next });
  };

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF9F6] text-sm text-stone-600 dark:bg-[#0C0E12] dark:text-zinc-400">
        {t.loadingWorkspace}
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
        lang={lang}
      />

      <WorkspaceBar
        theme={snapshot.preferences.theme}
        onToggleTheme={toggleTheme}
        lang={lang}
        onChangeLanguage={(language) => updatePreferences({ language })}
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
        onOpenSchedule={() => handleNavigate('schedule')}
        onOpenProgress={() => handleNavigate('progress')}
        focusMode={focusMode}
      />

      <main className="flex-1">
        {activeSection === 'overview' && (
          <OverviewDashboard
            lang={lang}
            srsMap={srsMap}
            sessions={snapshot.sessions}
            dailyGoal={snapshot.preferences.dailyGoal}
            reviewedToday={todayStats.reviewedToday}
            streak={todayStats.streak}
            scheduleTrack={scheduleTrack}
            completedScheduleDays={completedScheduleDays}
            completedHotelDays={completedHotelDays}
            onNavigate={handleNavigate}
            onStartDailyReview={handleStartDailyReview}
            onStartVocabQuiz={() => {
              setVocabFocus({ ids: undefined, label: undefined, nonce: Date.now() });
              setVocabMode('quiz');
              setActiveSection('vocabulary');
            }}
            onStartGrammarDrill={() => {
              setGrammarMode('drill');
              setGrammarTarget({ grammarId: undefined, drillIds: undefined, nonce: Date.now() });
              setActiveSection('grammar');
            }}
            onStartTryout={() => setActiveSection('tryout')}
            onStartHotelTryout={() => {
              setTryoutTarget({ examId: 'tryout-hotel-fo', nonce: Date.now() });
              setActiveSection('tryout');
            }}
            onStartKanjiGame={() => {
              setScriptTarget({ mode: 'kanji-game', nonce: Date.now() });
              setActiveSection('scripts');
            }}
            onStartPolaKalimatTest={() => {
              setTryoutTarget({ examId: 'tryout-pola-kalimat-1', nonce: Date.now() });
              setActiveSection('tryout');
            }}
            onOpenScheduleTrack={(track) => {
              updatePreferences({ scheduleTrack: track });
              handleNavigate('schedule');
            }}
          />
        )}

        {activeSection === 'schedule' && (
          <StudySchedule
            lang={lang}
            activeTrack={scheduleTrack}
            completedDayIds={completedScheduleDays}
            srsMap={srsMap}
            sessions={snapshot.sessions}
            showFurigana={snapshot.preferences.showFurigana}
            showRomaji={snapshot.preferences.showRomaji}
            onChangeTrack={(track) => updatePreferences({ scheduleTrack: track })}
            onToggleDayComplete={handleToggleScheduleDay}
            onLaunchVocab={(mode, ids, label) => {
              setVocabMode(mode);
              setVocabFocus({ ids, label, nonce: Date.now() });
              setActiveSection('vocabulary');
            }}
            onLaunchScript={(opts) => {
              setScriptTarget({ ...opts, nonce: Date.now() });
              setActiveSection('scripts');
            }}
            onLaunchGrammar={(mode, grammarId, drillIds) => {
              setGrammarMode(mode);
              setGrammarTarget({ grammarId, drillIds, nonce: Date.now() });
              setActiveSection('grammar');
            }}
            onLaunchTryout={(examId) => {
              setTryoutTarget({ examId, nonce: Date.now() });
              setActiveSection('tryout');
            }}
          />
        )}

        {activeSection === 'scripts' && (
          <ScriptStudio
            lang={lang}
            initialMode={scriptTarget.mode}
            initialKanaGroup={scriptTarget.kanaGroup}
            initialDrillKind={scriptTarget.drillKind}
            focusKanjiIds={scriptTarget.kanjiIds}
            focusNonce={scriptTarget.nonce}
            srsMap={srsMap}
            bookmarks={snapshot.bookmarks}
            showRomaji={snapshot.preferences.showRomaji}
            battleProgress={snapshot.preferences.kanjiBattleProgress}
            onUpdateBattleProgress={(next) => updatePreferences({ kanjiBattleProgress: next })}
            onRecordSRS={recordSRSReview}
            onSaveSession={saveSession}
            onToggleBookmark={toggleBookmark}
            onFocusModeChange={setFocusMode}
            onBackToOverview={() => handleNavigate('overview')}
          />
        )}

        {activeSection === 'vocabulary' && (
          <VocabularyStudio
            lang={lang}
            initialMode={vocabMode}
            focusIds={vocabFocus.ids}
            focusLabel={vocabFocus.label}
            focusNonce={vocabFocus.nonce}
            onClearFocus={() =>
              setVocabFocus({ ids: undefined, label: undefined, nonce: Date.now() })
            }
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
            lang={lang}
            initialMode={grammarMode}
            initialGrammarId={grammarTarget.grammarId}
            focusGrammarIds={grammarTarget.drillIds}
            focusNonce={grammarTarget.nonce}
            srsMap={srsMap}
            bookmarks={snapshot.bookmarks}
            showFurigana={snapshot.preferences.showFurigana}
            onRecordSRS={recordSRSReview}
            onSaveSession={saveSession}
            onToggleBookmark={toggleBookmark}
            onFocusModeChange={setFocusMode}
            onBackToOverview={() => handleNavigate('overview')}
            onStartPolaKalimatTest={() => {
              setTryoutTarget({ examId: 'tryout-pola-kalimat-1', nonce: Date.now() });
              setActiveSection('tryout');
            }}
            onStartN3SkmTest={() => {
              setTryoutTarget({ examId: 'tryout-n3-skm-1', nonce: Date.now() });
              setActiveSection('tryout');
            }}
          />
        )}

        {activeSection === 'hotel' && (
          <div className="px-4 py-8 sm:px-6">
            <HotelStudyStudio
              completedDays={completedHotelDays}
              showFurigana={snapshot.preferences.showFurigana}
              sessions={snapshot.sessions}
              onToggleDayComplete={handleToggleHotelDay}
              onLaunchTryout={(examId) => {
                setTryoutTarget({ examId, nonce: Date.now() });
                setActiveSection('tryout');
              }}
            />
          </div>
        )}

        {activeSection === 'tryout' && (
          <TryoutJft2
            lang={lang}
            initialExamId={tryoutTarget.examId}
            focusNonce={tryoutTarget.nonce}
            showFurigana={snapshot.preferences.showFurigana}
            sessions={snapshot.sessions}
            onSaveSession={saveSession}
            onFocusModeChange={setFocusMode}
            onBackToOverview={() => handleNavigate('overview')}
          />
        )}

        {activeSection === 'progress' && (
          <ProgressAnalytics
            lang={lang}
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
          {t.footerTagline}
        </footer>
      )}

      <SyncDrawer
        lang={lang}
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

      <OfflineIndicator lang={lang} />
    </div>
  );
}
