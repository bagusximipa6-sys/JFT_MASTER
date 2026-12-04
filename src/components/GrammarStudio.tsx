import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Volume2,
  XCircle,
} from 'lucide-react';
import { GRAMMAR_DATA } from '../data/grammarData';
import { useJapaneseAudio } from '../hooks/useJapaneseAudio';
import { generateSessionRecord } from '../lib/feedbackEngine';
import {
  localizeGrammarCategory,
  localizeMasteryTier,
  UI_TEXT,
} from '../lib/i18n';
import { formatRelativeDue, getMasteryTier, isDue } from '../lib/srs';
import {
  AppLanguage,
  GrammarCategory,
  GrammarExercise,
  GrammarItem,
  SessionRecord,
  SRSQuality,
  SRSState,
} from '../types/study';
import { SessionFeedbackCard } from './SessionFeedbackCard';

export type GrammarSubMode = 'reference' | 'drill';

interface GrammarStudioProps {
  lang?: AppLanguage;
  initialMode?: GrammarSubMode;
  initialGrammarId?: string;
  focusGrammarIds?: string[];
  focusNonce?: number;
  srsMap: Record<string, SRSState>;
  bookmarks: string[];
  showFurigana: boolean;
  onRecordSRS: (itemId: string, itemType: 'vocab' | 'grammar', quality: SRSQuality) => void;
  onSaveSession: (session: SessionRecord) => void;
  onToggleBookmark: (itemId: string) => void;
  onFocusModeChange: (focus: boolean) => void;
  onBackToOverview: () => void;
  onStartPolaKalimatTest?: () => void;
}

const GRAMMAR_CATEGORIES: ('All' | GrammarCategory)[] = [
  'All',
  'Particles & Basics',
  'Permission & Rules',
  'Requests & Offers',
  'Reasons & Conditions',
  'Experience & Ability',
  'Time & Sequence',
  'Comparison & Nuance',
];

interface DrillItem {
  exercise: GrammarExercise;
  grammar: GrammarItem;
}

function buildGrammarDrill(
  srsMap: Record<string, SRSState>,
  filterGrammarIds?: string[]
): DrillItem[] {
  const pool: DrillItem[] = [];
  for (const g of GRAMMAR_DATA) {
    if (filterGrammarIds?.length && !filterGrammarIds.includes(g.id)) continue;
    for (const ex of g.exercises) {
      pool.push({ exercise: ex, grammar: g });
    }
  }

  // Prioritize due grammar patterns first, then shuffle lightly
  const sorted = [...pool].sort((a, b) => {
    const dueA = isDue(srsMap[a.grammar.id]) ? 0 : 1;
    const dueB = isDue(srsMap[b.grammar.id]) ? 0 : 1;
    if (dueA !== dueB) return dueA - dueB;
    return Math.random() - 0.5;
  });

  return sorted.slice(0, Math.min(10, sorted.length));
}

export const GrammarStudio: React.FC<GrammarStudioProps> = ({
  lang = 'id',
  initialMode = 'reference',
  initialGrammarId,
  focusGrammarIds,
  focusNonce = 0,
  srsMap,
  bookmarks,
  showFurigana,
  onRecordSRS,
  onSaveSession,
  onToggleBookmark,
  onFocusModeChange,
  onBackToOverview,
  onStartPolaKalimatTest,
}) => {
  const [mode, setMode] = useState<GrammarSubMode>(initialMode);
  const { speak } = useJapaneseAudio();
  const t = UI_TEXT[lang].grammar;

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  // ========== REFERENCE MODE STATE ==========
  const [catFilter, setCatFilter] = useState<'All' | GrammarCategory>('All');
  const [levelFilter, setLevelFilter] = useState<'All' | 'A1' | 'A2'>('All');
  const [selectedGrammarId, setSelectedGrammarId] = useState<string>(
    initialGrammarId ?? GRAMMAR_DATA[0].id
  );
  const [inlineCheckAnswer, setInlineCheckAnswer] = useState<Record<string, number>>({});

  useEffect(() => {
    if (focusNonce > 0) {
      setCatFilter('All');
      setLevelFilter('All');
      if (initialGrammarId) setSelectedGrammarId(initialGrammarId);
    }
  }, [focusNonce, initialGrammarId]);

  const filteredPatterns = useMemo(() => {
    return GRAMMAR_DATA.filter((g) => {
      if (levelFilter !== 'All' && (g.level ?? 'A2') !== levelFilter) return false;
      if (catFilter !== 'All' && g.category !== catFilter) return false;
      return true;
    });
  }, [catFilter, levelFilter]);

  const activeGrammar =
    GRAMMAR_DATA.find((g) => g.id === selectedGrammarId) ?? filteredPatterns[0] ?? GRAMMAR_DATA[0];

  // ========== DRILL MODE STATE ==========
  const [drillItems, setDrillItems] = useState<DrillItem[]>([]);
  const [drillIndex, setDrillIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [drillStartedAt, setDrillStartedAt] = useState<number>(Date.now());
  const [drillResults, setDrillResults] = useState<
    { itemId: string; category: string; isCorrect: boolean }[]
  >([]);
  const [completedSession, setCompletedSession] = useState<SessionRecord | null>(null);

  const startDrill = useCallback(
    (onlyGrammarIds?: string[]) => {
      setDrillItems(buildGrammarDrill(srsMap, onlyGrammarIds));
      setDrillIndex(0);
      setSelectedOption(null);
      setDrillStartedAt(Date.now());
      setDrillResults([]);
      setCompletedSession(null);
      onFocusModeChange(true);
    },
    [onFocusModeChange, srsMap]
  );

  useEffect(() => {
    if (focusNonce > 0 && initialMode === 'drill') {
      setMode('drill');
      startDrill(focusGrammarIds);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusNonce]);

  useEffect(() => {
    if (mode === 'drill' && drillItems.length === 0 && !completedSession) {
      startDrill(focusGrammarIds);
    }
    if (mode === 'reference') {
      onFocusModeChange(false);
    }
  }, [completedSession, drillItems.length, focusGrammarIds, mode, onFocusModeChange, startDrill]);

  const currentDrill = drillItems[drillIndex];

  const handleAnswerDrill = (idx: number) => {
    if (selectedOption !== null || !currentDrill) return;
    setSelectedOption(idx);
    const isCorrect = idx === currentDrill.exercise.correctIndex;
    onRecordSRS(currentDrill.grammar.id, 'grammar', isCorrect ? 3 : 1);
    setDrillResults((prev) => [
      ...prev,
      {
        itemId: currentDrill.grammar.id,
        category: currentDrill.grammar.category,
        isCorrect,
      },
    ]);
  };

  const handleNextDrill = () => {
    if (drillIndex + 1 >= drillItems.length) {
      const record = generateSessionRecord({
        mode: 'grammar-drill',
        title: t.sessionTitle,
        startedAt: drillStartedAt,
        completedAt: Date.now(),
        results: drillResults,
        lang,
      });
      onSaveSession(record);
      setCompletedSession(record);
      onFocusModeChange(false);
    } else {
      setDrillIndex((i) => i + 1);
      setSelectedOption(null);
    }
  };

  const switchMode = (next: GrammarSubMode) => {
    setMode(next);
    if (next === 'drill') startDrill();
    else onFocusModeChange(false);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
      {/* Header & Mode Switch */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-4 dark:border-zinc-800">
        <div>
          <h1 className="font-display text-2xl font-bold text-stone-900 dark:text-zinc-100">
            {t.title}
          </h1>
          <p className="mt-1 text-xs text-stone-500 dark:text-zinc-400">
            {t.subtitle(
              GRAMMAR_DATA.length,
              GRAMMAR_DATA.reduce((sum, g) => sum + g.exercises.length, 0)
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="tablist"
            aria-label={t.tabsAria}
            className="flex items-center gap-1 rounded-lg bg-stone-200/70 p-1 dark:bg-zinc-900"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'reference'}
              onClick={() => switchMode('reference')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                mode === 'reference'
                  ? 'bg-white text-stone-900 shadow-xs dark:bg-zinc-800 dark:text-white'
                  : 'text-stone-600 hover:text-stone-900 dark:text-zinc-400 dark:hover:text-zinc-200'
              }`}
            >
              {t.tabRef}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'drill'}
              onClick={() => switchMode('drill')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                mode === 'drill'
                  ? 'bg-white text-stone-900 shadow-xs dark:bg-zinc-800 dark:text-white'
                  : 'text-stone-600 hover:text-stone-900 dark:text-zinc-400 dark:hover:text-zinc-200'
              }`}
            >
              {t.tabDrill}
            </button>
          </div>

          {mode === 'reference' && onStartPolaKalimatTest && (
            <button
              type="button"
              onClick={onStartPolaKalimatTest}
              className="rounded-lg bg-indigo-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-800 transition-colors whitespace-nowrap shrink-0 dark:bg-indigo-600 dark:hover:bg-indigo-500"
            >
              {lang === 'id' ? 'Tes Pola Kalimat (50 Soal · 60 Menit)' : 'Pattern Test (50Q · 60m)'}
            </button>
          )}

          {mode === 'drill' && (
            <button
              type="button"
              onClick={() => switchMode('reference')}
              className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              {t.exitFocus}
            </button>
          )}
        </div>
      </div>

      {/* MODE 1: PATTERN REFERENCE */}
      {mode === 'reference' && (
        <div className="space-y-5">
          {/* Level & Category Filter */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-stone-200/60 p-1 dark:bg-zinc-900">
              {GRAMMAR_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCatFilter(cat)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    catFilter === cat
                      ? 'bg-white text-stone-900 shadow-xs dark:bg-zinc-800 dark:text-white'
                      : 'text-stone-600 hover:text-stone-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                  }`}
                >
                  {localizeGrammarCategory(cat, lang)}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 rounded-lg bg-stone-200/60 p-1 dark:bg-zinc-900">
              {(['All', 'A1', 'A2'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevelFilter(lvl)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                    levelFilter === lvl
                      ? 'bg-white text-stone-900 shadow-xs dark:bg-zinc-800 dark:text-white'
                      : 'text-stone-600 hover:text-stone-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                  }`}
                >
                  {lvl === 'All' ? t.allLevels : t.levelTag(lvl)}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 items-start">
            {/* Pattern Index */}
            <div className="lg:col-span-4 divide-y divide-stone-200 overflow-hidden rounded-xl border border-stone-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-[#14171E] max-h-[680px] overflow-y-auto">
              {filteredPatterns.map((g) => {
                const isSelected = activeGrammar.id === g.id;
                const tier = getMasteryTier(srsMap[g.id]);
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setSelectedGrammarId(g.id)}
                    className={`flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors ${
                      isSelected
                        ? 'bg-indigo-50/70 dark:bg-indigo-950/30'
                        : 'hover:bg-stone-50 dark:hover:bg-zinc-800/40'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="font-jp text-sm font-bold text-stone-900 dark:text-zinc-100">
                        {g.pattern}
                      </div>
                      <div className="truncate text-xs text-stone-600 dark:text-zinc-400">
                        {g.title}
                      </div>
                    </div>
                    <span className="font-mono-num shrink-0 text-[11px] text-stone-500 dark:text-zinc-400">
                      {g.level ?? 'A2'} · {localizeMasteryTier(tier, lang)}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Pattern Detail Lesson */}
            <div className="lg:col-span-8 space-y-6 rounded-xl border border-stone-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-[#14171E]">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-100 pb-5 dark:border-zinc-800">
                <div>
                  <p className="text-xs text-stone-500 dark:text-zinc-400">
                    {activeGrammar.level ?? 'A2'} · {localizeGrammarCategory(activeGrammar.category, lang)} ·{' '}
                    {localizeMasteryTier(getMasteryTier(srsMap[activeGrammar.id]), lang)} ·{' '}
                    {formatRelativeDue(srsMap[activeGrammar.id], Date.now(), lang)}
                  </p>
                  <h2 className="font-jp mt-1.5 text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white">
                    {activeGrammar.pattern}
                  </h2>
                  <p className="mt-1 text-base font-medium text-stone-700 dark:text-zinc-300">
                    {activeGrammar.title}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(activeGrammar.id)}
                    aria-pressed={bookmarks.includes(activeGrammar.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                      bookmarks.includes(activeGrammar.id)
                        ? 'border-amber-400 bg-amber-50 text-amber-800 dark:border-amber-600 dark:bg-amber-950/40 dark:text-amber-200'
                        : 'border-stone-200 text-stone-700 hover:bg-stone-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800'
                    }`}
                  >
                    <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                    {bookmarks.includes(activeGrammar.id) ? t.saved : t.save}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMode('drill');
                      startDrill([activeGrammar.id]);
                    }}
                    className="rounded-lg bg-indigo-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-800 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                  >
                    {t.drillPattern}
                  </button>
                </div>
              </div>

              {/* Formation & Explanation */}
              <div className="space-y-4">
                <div className="rounded-lg border border-stone-200 bg-[#FAF9F6] p-4 dark:border-zinc-800 dark:bg-[#10131A]">
                  <div className="text-xs font-medium text-stone-500 dark:text-zinc-400">
                    {t.formation}
                  </div>
                  <p className="font-jp mt-1 text-sm font-semibold text-stone-900 dark:text-zinc-100">
                    {activeGrammar.formation}
                  </p>
                </div>

                <div className="space-y-2 text-sm leading-relaxed text-stone-700 dark:text-zinc-300">
                  <p>{activeGrammar.explanation}</p>
                  <p className="text-stone-600 dark:text-zinc-400">
                    <span className="font-semibold text-stone-900 dark:text-zinc-100">
                      {t.realContext}
                    </span>{' '}
                    {activeGrammar.contextNote}
                  </p>
                </div>
              </div>

              {/* Real-world Examples */}
              <div className="space-y-3 border-t border-stone-100 pt-5 dark:border-zinc-800">
                <h3 className="text-sm font-semibold text-stone-900 dark:text-zinc-100">
                  {t.realExamples}
                </h3>
                <div className="space-y-3">
                  {activeGrammar.examples.map((ex, i) => (
                    <div
                      key={i}
                      className="rounded-lg border border-stone-200/80 bg-[#FAF9F6] p-4 dark:border-zinc-800 dark:bg-[#10131A]"
                    >
                      <div className="flex items-center justify-between text-xs text-stone-500 dark:text-zinc-400">
                        <span>{ex.scenario}</span>
                        <button
                          type="button"
                          onClick={() => speak(ex.jp, `g-ex-${activeGrammar.id}-${i}`)}
                          className="inline-flex items-center gap-1 font-medium text-indigo-700 hover:underline dark:text-indigo-400"
                        >
                          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                          {t.listen}
                        </button>
                      </div>
                      <p className="font-jp mt-2 text-base font-medium text-stone-900 dark:text-zinc-100">
                        {ex.jp}
                      </p>
                      {showFurigana && (
                        <p className="font-jp mt-0.5 text-xs text-stone-500 dark:text-zinc-400">
                          {ex.reading}
                        </p>
                      )}
                      <p className="mt-1.5 text-sm text-stone-700 dark:text-zinc-300">{ex.en}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Inline Practice Check */}
              {activeGrammar.exercises[0] && (
                <div className="space-y-3 border-t border-stone-100 pt-5 dark:border-zinc-800">
                  <h3 className="text-sm font-semibold text-stone-900 dark:text-zinc-100">
                    {t.quickCheck}
                  </h3>
                  {(() => {
                    const ex = activeGrammar.exercises[0];
                    const chosen = inlineCheckAnswer[ex.id];
                    const isAnswered = chosen !== undefined;
                    return (
                      <div className="rounded-lg border border-stone-200 p-4 dark:border-zinc-800">
                        <p className="font-jp text-sm font-medium text-stone-900 dark:text-zinc-100">
                          {ex.promptBefore}
                          <span className="mx-1 inline-block border-b-2 border-indigo-600 px-3 font-semibold text-indigo-700 dark:text-indigo-400">
                            {isAnswered ? ex.options[chosen] : '＿＿＿'}
                          </span>
                          {ex.promptAfter}
                        </p>
                        <p className="mt-1 text-xs text-stone-500 dark:text-zinc-400">
                          {ex.promptEn}
                        </p>
                        <div className="mt-3 grid gap-2 sm:grid-cols-2">
                          {ex.options.map((opt, idx) => {
                            const isCorrect = idx === ex.correctIndex;
                            let cls =
                              'border-stone-200 hover:bg-stone-50 text-stone-800 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800';
                            if (isAnswered) {
                              if (isCorrect) {
                                cls =
                                  'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-100';
                              } else if (chosen === idx) {
                                cls =
                                  'border-red-500 bg-red-50 text-red-900 dark:border-red-600 dark:bg-red-950/40 dark:text-red-100';
                              }
                            }
                            return (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => {
                                  setInlineCheckAnswer((p) => ({ ...p, [ex.id]: idx }));
                                  onRecordSRS(activeGrammar.id, 'grammar', isCorrect ? 3 : 1);
                                }}
                                className={`font-jp rounded-md border px-3 py-2 text-left text-xs font-medium transition-colors ${cls}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        {isAnswered && (
                          <p className="mt-3 text-xs leading-relaxed text-stone-600 dark:text-zinc-300">
                            {ex.explanation}
                          </p>
                        )}
                      </div>
                    );
                  })()}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: INTERACTIVE GRAMMAR PRACTICE DRILL */}
      {mode === 'drill' && (
        <>
          {completedSession ? (
            <SessionFeedbackCard
              session={completedSession}
              lang={lang}
              onRetry={() => startDrill()}
              onReviewMissed={() => startDrill(completedSession.missedItemIds)}
              onBackToOverview={() => {
                onFocusModeChange(false);
                onBackToOverview();
              }}
            />
          ) : currentDrill ? (
            <div className="mx-auto max-w-2xl space-y-5">
              <div className="flex items-center justify-between text-xs text-stone-500 dark:text-zinc-400">
                <span>
                  {t.questionLabel} <span className="font-mono-num font-semibold text-stone-800 dark:text-zinc-200">{drillIndex + 1}</span> {t.of}{' '}
                  <span className="font-mono-num">{drillItems.length}</span> · {localizeGrammarCategory(currentDrill.grammar.category, lang)}
                </span>
                <span className="font-mono-num">
                  {t.score}: {drillResults.filter((r) => r.isCorrect).length}/{drillResults.length}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-zinc-800">
                <div
                  className="h-full bg-indigo-700 transition-all dark:bg-indigo-500"
                  style={{ width: `${((drillIndex + 1) / drillItems.length) * 100}%` }}
                />
              </div>

              <div className="rounded-xl border border-stone-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-[#14171E]">
                <p className="text-xs font-medium text-stone-500 dark:text-zinc-400">
                  {t.chooseForm} {currentDrill.grammar.pattern}
                </p>

                <div className="my-6 space-y-2">
                  <p className="font-jp text-xl sm:text-2xl font-semibold leading-relaxed text-stone-900 dark:text-white">
                    {currentDrill.exercise.promptBefore}
                    <span className="mx-1.5 inline-block border-b-2 border-indigo-600 px-3 text-indigo-700 dark:text-indigo-400">
                      {selectedOption !== null
                        ? currentDrill.exercise.options[selectedOption]
                        : '（　　　）'}
                    </span>
                    {currentDrill.exercise.promptAfter}
                  </p>
                  {showFurigana && (
                    <p className="font-jp text-xs text-stone-500 dark:text-zinc-400">
                      {currentDrill.exercise.promptReading}
                    </p>
                  )}
                  <p className="text-sm text-stone-600 dark:text-zinc-300">
                    {currentDrill.exercise.promptEn}
                  </p>
                </div>

                <div className="space-y-2.5">
                  {currentDrill.exercise.options.map((opt, idx) => {
                    const isAnswered = selectedOption !== null;
                    const isCorrect = idx === currentDrill.exercise.correctIndex;
                    const isChosen = idx === selectedOption;

                    let style =
                      'border-stone-200 bg-white hover:bg-stone-50 text-stone-800 dark:border-zinc-800 dark:bg-[#10131A] dark:hover:bg-zinc-800/80 dark:text-zinc-200';
                    if (isAnswered) {
                      if (isCorrect) {
                        style =
                          'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-100';
                      } else if (isChosen) {
                        style =
                          'border-red-500 bg-red-50 text-red-950 dark:border-red-600 dark:bg-red-950/40 dark:text-red-100';
                      } else {
                        style = 'border-stone-200 opacity-50 dark:border-zinc-800';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => handleAnswerDrill(idx)}
                        className={`font-jp flex w-full items-center justify-between rounded-lg border px-4 py-3 text-left text-sm font-medium transition-colors ${style}`}
                      >
                        <span>{opt}</span>
                        {isAnswered && isCorrect && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                        )}
                        {isAnswered && isChosen && !isCorrect && (
                          <XCircle className="h-4 w-4 shrink-0 text-red-700 dark:text-red-400" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {selectedOption !== null && (
                  <div className="mt-6 space-y-4 border-t border-stone-200 pt-5 dark:border-zinc-800">
                    <div className="rounded-lg bg-[#FAF9F6] p-4 dark:bg-[#10131A]">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-stone-900 dark:text-zinc-100">
                          {t.contextualExp}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            speak(
                              `${currentDrill.exercise.promptBefore}${
                                currentDrill.exercise.options[currentDrill.exercise.correctIndex]
                              }${currentDrill.exercise.promptAfter}`,
                              `gd-${currentDrill.exercise.id}`
                            )
                          }
                          className="inline-flex items-center gap-1 text-xs font-medium text-indigo-700 hover:underline dark:text-indigo-400"
                        >
                          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                          {t.listenSentence}
                        </button>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-stone-700 dark:text-zinc-300">
                        {currentDrill.exercise.explanation}
                      </p>
                      <p className="mt-2 text-xs text-stone-500 dark:text-zinc-400">
                        {currentDrill.grammar.contextNote}
                      </p>
                    </div>
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={handleNextDrill}
                        className="rounded-lg bg-indigo-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                      >
                        {drillIndex + 1 >= drillItems.length
                          ? t.finishReport
                          : t.nextQuestion}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
};
