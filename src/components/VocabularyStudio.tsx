import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  Search,
  Volume2,
  XCircle,
} from 'lucide-react';
import { VOCAB_DATA } from '../data/vocabData';
import { useJapaneseAudio } from '../hooks/useJapaneseAudio';
import { generateSessionRecord } from '../lib/feedbackEngine';
import {
  localizeMasteryTier,
  localizePos,
  localizeVocabCategory,
  UI_TEXT,
} from '../lib/i18n';
import {
  formatRelativeDue,
  getMasteryTier,
  isDue,
  previewIntervalLabel,
} from '../lib/srs';
import {
  AppLanguage,
  SessionRecord,
  SRSQuality,
  SRSState,
  VocabCategory,
  VocabItem,
} from '../types/study';
import { SessionFeedbackCard } from './SessionFeedbackCard';

export type VocabSubMode = 'srs' | 'quiz' | 'browse';

interface VocabularyStudioProps {
  lang?: AppLanguage;
  initialMode?: VocabSubMode;
  focusIds?: string[];
  focusLabel?: string;
  focusNonce?: number;
  onClearFocus?: () => void;
  srsMap: Record<string, SRSState>;
  bookmarks: string[];
  showFurigana: boolean;
  showRomaji: boolean;
  onRecordSRS: (itemId: string, itemType: 'vocab' | 'grammar' | 'kanji', quality: SRSQuality) => void;
  onSaveSession: (session: SessionRecord) => void;
  onToggleBookmark: (itemId: string) => void;
  onFocusModeChange: (focus: boolean) => void;
  onBackToOverview: () => void;
}

interface QuizQuestion {
  vocab: VocabItem;
  options: string[];
  correctIndex: number;
}

const CATEGORIES: ('All' | VocabCategory)[] = [
  'All',
  'Time & Numbers',
  'Daily Verbs & Adjectives',
  'Workplace',
  'Daily Life',
  'Shopping & Dining',
  'Health & Safety',
  'Transit & Procedures',
];

function buildVocabQuiz(
  srsMap: Record<string, SRSState>,
  filterIds?: string[],
  category: 'All' | VocabCategory = 'All'
): QuizQuestion[] {
  const pool = filterIds?.length
    ? VOCAB_DATA.filter((v) => filterIds.includes(v.id))
    : category !== 'All'
      ? VOCAB_DATA.filter((v) => v.category === category)
      : [...VOCAB_DATA];

  // Prioritize due or lower-repetition items first
  const sorted = [...pool].sort((a, b) => {
    const sa = srsMap[a.id];
    const sb = srsMap[b.id];
    const dueA = isDue(sa) ? 0 : 1;
    const dueB = isDue(sb) ? 0 : 1;
    if (dueA !== dueB) return dueA - dueB;
    return (sa?.repetitions ?? 0) - (sb?.repetitions ?? 0);
  });

  const selected = sorted.slice(0, Math.min(10, sorted.length));
  return selected.map((vocab) => {
    const distractors = VOCAB_DATA.filter((v) => v.id !== vocab.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map((v) => v.meaning);
    const options = [vocab.meaning, ...distractors].sort(() => Math.random() - 0.5);
    return {
      vocab,
      options,
      correctIndex: options.indexOf(vocab.meaning),
    };
  });
}

export const VocabularyStudio: React.FC<VocabularyStudioProps> = ({
  lang = 'id',
  initialMode = 'srs',
  focusIds,
  focusLabel,
  focusNonce = 0,
  onClearFocus,
  srsMap,
  bookmarks,
  showFurigana,
  showRomaji,
  onRecordSRS,
  onSaveSession,
  onToggleBookmark,
  onFocusModeChange,
  onBackToOverview,
}) => {
  const [mode, setMode] = useState<VocabSubMode>(initialMode);
  const { speak, activeKey } = useJapaneseAudio();
  const t = UI_TEXT[lang].vocab;

  // Sync mode when parent triggers Quick Launch
  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  // ========== SRS FLASHCARD STATE ==========
  const [srsQueue, setSrsQueue] = useState<VocabItem[]>([]);
  const [srsIndex, setSrsIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [srsStartedAt, setSrsStartedAt] = useState<number>(Date.now());
  const [srsResults, setSrsResults] = useState<
    { itemId: string; category: string; isCorrect: boolean }[]
  >([]);
  const [srsCompletedSession, setSrsCompletedSession] = useState<SessionRecord | null>(null);

  const startSrsDeck = useCallback(
    (onlyIds?: string[]) => {
      const now = Date.now();
      const targetIds = onlyIds?.length ? onlyIds : focusIds?.length ? focusIds : undefined;
      let candidates = targetIds?.length
        ? VOCAB_DATA.filter((v) => targetIds.includes(v.id))
        : VOCAB_DATA.filter((v) => isDue(srsMap[v.id], now));

      if (candidates.length === 0) {
        candidates = [...VOCAB_DATA].slice(0, 15);
      } else if (!targetIds?.length) {
        candidates = candidates.slice(0, 15);
      }
      setSrsQueue(candidates);
      setSrsIndex(0);
      setRevealed(false);
      setSrsStartedAt(Date.now());
      setSrsResults([]);
      setSrsCompletedSession(null);
      onFocusModeChange(true);
    },
    [focusIds, onFocusModeChange, srsMap]
  );

  useEffect(() => {
    if (mode === 'srs' && srsQueue.length === 0 && !srsCompletedSession) {
      startSrsDeck();
    }
    if (mode !== 'srs' && mode !== 'quiz') {
      onFocusModeChange(false);
    }
  }, [mode, onFocusModeChange, srsCompletedSession, srsQueue.length, startSrsDeck]);

  const currentCard = srsQueue[srsIndex];

  const handleGradeCard = useCallback(
    (quality: SRSQuality) => {
      if (!currentCard) return;
      onRecordSRS(currentCard.id, 'vocab', quality);
      const nextResults = [
        ...srsResults,
        {
          itemId: currentCard.id,
          category: currentCard.category,
          isCorrect: quality >= 3,
        },
      ];
      setSrsResults(nextResults);

      if (srsIndex + 1 >= srsQueue.length) {
        const record = generateSessionRecord({
          mode: 'vocab-srs',
          title: t.srsSessionTitle,
          startedAt: srsStartedAt,
          completedAt: Date.now(),
          results: nextResults,
          lang,
        });
        onSaveSession(record);
        setSrsCompletedSession(record);
        onFocusModeChange(false);
      } else {
        setSrsIndex((i) => i + 1);
        setRevealed(false);
      }
    },
    [
      currentCard,
      lang,
      onFocusModeChange,
      onRecordSRS,
      onSaveSession,
      srsIndex,
      srsQueue.length,
      srsResults,
      srsStartedAt,
      t.srsSessionTitle,
    ]
  );

  // Keyboard shortcuts for distraction-free SRS flow
  useEffect(() => {
    if (mode !== 'srs' || srsCompletedSession || !currentCard) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setRevealed((r) => !r);
      } else if (revealed && ['1', '2', '3', '4'].includes(e.key)) {
        e.preventDefault();
        handleGradeCard(Number(e.key) as SRSQuality);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentCard, handleGradeCard, mode, revealed, srsCompletedSession]);

  // ========== CONTEXTUAL QUIZ STATE ==========
  const [quizCategory, setQuizCategory] = useState<'All' | VocabCategory>('All');
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizSelectedOption, setQuizSelectedOption] = useState<number | null>(null);
  const [quizStartedAt, setQuizStartedAt] = useState<number>(Date.now());
  const [quizResults, setQuizResults] = useState<
    { itemId: string; category: string; isCorrect: boolean }[]
  >([]);
  const [quizCompletedSession, setQuizCompletedSession] = useState<SessionRecord | null>(null);

  const startQuiz = useCallback(
    (onlyIds?: string[], cat: 'All' | VocabCategory = quizCategory) => {
      const targetIds = onlyIds?.length ? onlyIds : focusIds?.length ? focusIds : undefined;
      setQuizQuestions(buildVocabQuiz(srsMap, targetIds, cat));
      setQuizIndex(0);
      setQuizSelectedOption(null);
      setQuizStartedAt(Date.now());
      setQuizResults([]);
      setQuizCompletedSession(null);
      onFocusModeChange(true);
    },
    [focusIds, onFocusModeChange, quizCategory, srsMap]
  );

  useEffect(() => {
    if (focusNonce > 0) {
      setMode(initialMode);
      if (initialMode === 'srs') startSrsDeck(focusIds);
      else if (initialMode === 'quiz') startQuiz(focusIds);
      else onFocusModeChange(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusNonce]);

  useEffect(() => {
    if (mode === 'quiz' && quizQuestions.length === 0 && !quizCompletedSession) {
      startQuiz();
    }
  }, [mode, quizCompletedSession, quizQuestions.length, startQuiz]);

  const currentQuiz = quizQuestions[quizIndex];

  const handleSelectQuizOption = (idx: number) => {
    if (quizSelectedOption !== null || !currentQuiz) return;
    setQuizSelectedOption(idx);
    const isCorrect = idx === currentQuiz.correctIndex;
    onRecordSRS(currentQuiz.vocab.id, 'vocab', isCorrect ? 3 : 1);
    setQuizResults((prev) => [
      ...prev,
      {
        itemId: currentQuiz.vocab.id,
        category: currentQuiz.vocab.category,
        isCorrect,
      },
    ]);
  };

  const handleNextQuiz = () => {
    if (quizIndex + 1 >= quizQuestions.length) {
      const record = generateSessionRecord({
        mode: 'vocab-quiz',
        title: t.quizSessionTitle,
        startedAt: quizStartedAt,
        completedAt: Date.now(),
        results: quizResults,
        lang,
      });
      onSaveSession(record);
      setQuizCompletedSession(record);
      onFocusModeChange(false);
    } else {
      setQuizIndex((i) => i + 1);
      setQuizSelectedOption(null);
    }
  };

  // ========== BROWSE DECK STATE ==========
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | VocabCategory>('All');
  const [levelFilter, setLevelFilter] = useState<'All' | 'A1' | 'A2'>('All');
  const [visibleLimit, setVisibleLimit] = useState(80);
  const [selectedVocabId, setSelectedVocabId] = useState<string>(VOCAB_DATA[0].id);

  const filteredVocab = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return VOCAB_DATA.filter((v) => {
      if (focusIds?.length && !focusIds.includes(v.id)) return false;
      if (levelFilter !== 'All' && (v.level ?? 'A2') !== levelFilter) return false;
      if (categoryFilter !== 'All' && v.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        v.kanji.toLowerCase().includes(q) ||
        v.reading.toLowerCase().includes(q) ||
        v.romaji.toLowerCase().includes(q) ||
        v.meaning.toLowerCase().includes(q)
      );
    });
  }, [categoryFilter, focusIds, levelFilter, searchQuery]);

  const displayedVocab = useMemo(
    () => filteredVocab.slice(0, visibleLimit),
    [filteredVocab, visibleLimit]
  );

  const inspectedVocab =
    VOCAB_DATA.find((v) => v.id === selectedVocabId) ?? filteredVocab[0] ?? VOCAB_DATA[0];

  const switchMode = (next: VocabSubMode) => {
    setMode(next);
    if (next === 'browse') onFocusModeChange(false);
    if (next === 'srs') startSrsDeck();
    if (next === 'quiz') startQuiz();
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
      {/* Studio Header & Mode Switch */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-4 dark:border-zinc-800">
        <div>
          <h1 className="font-display text-2xl font-bold text-stone-900 dark:text-zinc-100">
            {t.title}
          </h1>
          <p className="mt-1 text-xs text-stone-500 dark:text-zinc-400">
            {t.subtitle(VOCAB_DATA.length)}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div
            role="tablist"
            aria-label={t.tabsAria}
            className="flex items-center gap-1 rounded-lg bg-stone-200/70 p-1 dark:bg-zinc-900"
          >
            {(
              [
                { id: 'srs', label: t.tabSrs },
                { id: 'quiz', label: t.tabQuiz },
                { id: 'browse', label: t.tabBrowse },
              ] as { id: VocabSubMode; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={mode === tab.id}
                type="button"
                onClick={() => switchMode(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  mode === tab.id
                    ? 'bg-white text-stone-900 shadow-xs dark:bg-zinc-800 dark:text-white'
                    : 'text-stone-600 hover:text-stone-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {(mode === 'srs' || mode === 'quiz') && (
            <button
              type="button"
              onClick={() => {
                onFocusModeChange(false);
                setMode('browse');
              }}
              className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              {t.exitFocus}
            </button>
          )}
        </div>
      </div>

      {focusIds && focusIds.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-indigo-200 bg-indigo-50/70 px-4 py-2.5 text-xs text-indigo-950 dark:border-indigo-900/60 dark:bg-indigo-950/30 dark:text-indigo-200">
          <span>
            {t.scheduleFocus} <strong>{focusLabel ?? t.selectedWords}</strong> ({t.wordsCount(focusIds.length)})
          </span>
          {onClearFocus && (
            <button
              type="button"
              onClick={onClearFocus}
              className="font-semibold text-indigo-700 hover:underline dark:text-indigo-400"
            >
              {t.showAllWords(VOCAB_DATA.length)}
            </button>
          )}
        </div>
      )}

      {/* MODE 1: SM-2 SPACED REPETITION */}
      {mode === 'srs' && (
        <>
          {srsCompletedSession ? (
            <SessionFeedbackCard
              session={srsCompletedSession}
              lang={lang}
              onRetry={() => startSrsDeck()}
              onReviewMissed={() => startSrsDeck(srsCompletedSession.missedItemIds)}
              onBackToOverview={() => {
                onFocusModeChange(false);
                onBackToOverview();
              }}
            />
          ) : currentCard ? (
            <div className="mx-auto max-w-2xl space-y-5">
              {/* Progress Bar */}
              <div className="flex items-center justify-between text-xs text-stone-500 dark:text-zinc-400">
                <span>
                  {t.cardLabel} <span className="font-mono-num font-semibold text-stone-800 dark:text-zinc-200">{srsIndex + 1}</span> {t.of}{' '}
                  <span className="font-mono-num">{srsQueue.length}</span> · {localizeVocabCategory(currentCard.category, lang)}
                </span>
                <span className="font-mono-num">
                  {localizeMasteryTier(getMasteryTier(srsMap[currentCard.id]), lang)} · {formatRelativeDue(srsMap[currentCard.id], Date.now(), lang)}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-zinc-800">
                <div
                  className="h-full bg-indigo-700 transition-all dark:bg-indigo-500"
                  style={{ width: `${((srsIndex + 1) / srsQueue.length) * 100}%` }}
                />
              </div>

              {/* Flashcard Surface */}
              <div className="rounded-xl border border-stone-200 bg-white p-6 sm:p-10 dark:border-zinc-800 dark:bg-[#14171E]">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-stone-500 dark:text-zinc-400">
                    {localizePos(currentCard.pos, lang)} · {localizeVocabCategory(currentCard.category, lang)}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => speak(currentCard.kanji, `vocab-${currentCard.id}`)}
                      aria-label={t.listenAria}
                      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                        activeKey === `vocab-${currentCard.id}`
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                          : 'border-stone-200 text-stone-700 hover:bg-stone-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800'
                      }`}
                    >
                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {t.audio}
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(currentCard.id)}
                      aria-label={t.bookmarkAria}
                      aria-pressed={bookmarks.includes(currentCard.id)}
                      className={`rounded-md border p-1.5 transition-colors ${
                        bookmarks.includes(currentCard.id)
                          ? 'border-amber-400 bg-amber-50 text-amber-700 dark:border-amber-600 dark:bg-amber-950/40 dark:text-amber-300'
                          : 'border-stone-200 text-stone-500 hover:bg-stone-50 dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800'
                      }`}
                    >
                      <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Japanese Word */}
                <div className="py-8 text-center">
                  {showFurigana && (
                    <p className="font-jp text-sm text-stone-500 dark:text-zinc-400">
                      {currentCard.reading}
                    </p>
                  )}
                  <h2 className="font-jp mt-1 text-4xl sm:text-5xl font-bold tracking-tight text-stone-900 dark:text-white">
                    {currentCard.kanji}
                  </h2>
                  {showRomaji && (
                    <p className="mt-2 font-mono-num text-xs text-stone-500 dark:text-zinc-400">
                      {currentCard.romaji}
                    </p>
                  )}
                </div>

                {!revealed ? (
                  <div className="pt-2 text-center">
                    <button
                      type="button"
                      onClick={() => setRevealed(true)}
                      className="w-full sm:w-auto rounded-lg bg-indigo-700 px-8 py-3 text-sm font-semibold text-white hover:bg-indigo-800 transition-colors dark:bg-indigo-600 dark:hover:bg-indigo-500"
                    >
                      {t.showMeaning}
                    </button>
                  </div>
                ) : (
                  <div className="space-y-5 border-t border-stone-200 pt-6 dark:border-zinc-800">
                    <div>
                      <div className="text-xs font-medium text-stone-500 dark:text-zinc-400">
                        {t.meaning}
                      </div>
                      <p className="mt-1 text-xl font-semibold text-stone-900 dark:text-zinc-100">
                        {currentCard.meaning}
                      </p>
                      {!showFurigana && (
                        <p className="font-jp mt-0.5 text-sm text-stone-500 dark:text-zinc-400">
                          {currentCard.reading} ({currentCard.romaji})
                        </p>
                      )}
                    </div>

                    {/* Real-World Example */}
                    <div className="rounded-lg border border-stone-200 bg-[#FAF9F6] p-4 dark:border-zinc-800 dark:bg-[#10131A]">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-stone-500 dark:text-zinc-400">
                          {t.realExample}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            speak(currentCard.exampleJp, `ex-${currentCard.id}`)
                          }
                          className="inline-flex items-center gap-1 text-xs font-medium text-indigo-700 hover:underline dark:text-indigo-400"
                        >
                          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                          {t.listen}
                        </button>
                      </div>
                      <p className="font-jp mt-2 text-base font-medium text-stone-900 dark:text-zinc-100">
                        {currentCard.exampleJp}
                      </p>
                      {showFurigana && (
                        <p className="font-jp mt-1 text-xs text-stone-500 dark:text-zinc-400">
                          {currentCard.exampleReading}
                        </p>
                      )}
                      <p className="mt-1.5 text-sm text-stone-700 dark:text-zinc-300">
                        {currentCard.exampleEn}
                      </p>
                    </div>

                    {/* Contextual Note */}
                    <div className="space-y-2 text-sm text-stone-600 dark:text-zinc-300">
                      <p className="leading-relaxed">
                        <span className="font-semibold text-stone-900 dark:text-zinc-100">
                          {t.contextNote}
                        </span>{' '}
                        {currentCard.contextNote}
                      </p>
                      {currentCard.commonMistake && (
                        <p className="flex items-start gap-2 rounded-lg bg-amber-50 p-3 text-xs text-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
                          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{currentCard.commonMistake}</span>
                        </p>
                      )}
                    </div>

                    {/* SM-2 Recall Grading Buttons */}
                    <div className="pt-2">
                      <p className="mb-2 text-xs text-stone-500 dark:text-zinc-400">
                        {t.recallPrompt}
                      </p>
                      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                        {(
                          [
                            {
                              q: 1 as SRSQuality,
                              label: t.gradeAgain,
                              style:
                                'border-red-200 bg-red-50 text-red-900 hover:bg-red-100 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-200 dark:hover:bg-red-950/50',
                            },
                            {
                              q: 2 as SRSQuality,
                              label: t.gradeHard,
                              style:
                                'border-amber-200 bg-amber-50 text-amber-900 hover:bg-amber-100 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200 dark:hover:bg-amber-950/50',
                            },
                            {
                              q: 3 as SRSQuality,
                              label: t.gradeGood,
                              style:
                                'border-indigo-200 bg-indigo-50 text-indigo-900 hover:bg-indigo-100 dark:border-indigo-900/50 dark:bg-indigo-950/40 dark:text-indigo-200 dark:hover:bg-indigo-950/60',
                            },
                            {
                              q: 4 as SRSQuality,
                              label: t.gradeEasy,
                              style:
                                'border-emerald-200 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-200 dark:hover:bg-emerald-950/50',
                            },
                          ] as const
                        ).map((btn) => (
                          <button
                            key={btn.q}
                            type="button"
                            onClick={() => handleGradeCard(btn.q)}
                            className={`flex flex-col items-center rounded-lg border px-3 py-2.5 text-center transition-colors ${btn.style}`}
                          >
                            <span className="text-xs font-semibold">{btn.label}</span>
                            <span className="font-mono-num mt-0.5 text-[11px] opacity-80">
                              {previewIntervalLabel(srsMap[currentCard.id], currentCard.id, 'vocab', btn.q, lang)}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : null}
        </>
      )}

      {/* MODE 2: CONTEXTUAL VOCAB DRILL QUIZ */}
      {mode === 'quiz' && (
        <>
          {quizCompletedSession ? (
            <SessionFeedbackCard
              session={quizCompletedSession}
              lang={lang}
              onRetry={() => startQuiz()}
              onReviewMissed={() => startQuiz(quizCompletedSession.missedItemIds)}
              onBackToOverview={() => {
                onFocusModeChange(false);
                onBackToOverview();
              }}
            />
          ) : currentQuiz ? (
            <div className="mx-auto max-w-2xl space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1 rounded-lg bg-stone-200/60 p-1 dark:bg-zinc-900">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setQuizCategory(cat);
                        startQuiz(undefined, cat);
                      }}
                      className={`rounded-md px-2 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                        quizCategory === cat
                          ? 'bg-white text-stone-900 shadow-xs dark:bg-zinc-800 dark:text-white'
                          : 'text-stone-600 hover:text-stone-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                      }`}
                    >
                      {localizeVocabCategory(cat, lang)}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between text-xs text-stone-500 dark:text-zinc-400">
                <span>
                  {t.questionLabel} <span className="font-mono-num font-semibold text-stone-800 dark:text-zinc-200">{quizIndex + 1}</span> {t.of}{' '}
                  <span className="font-mono-num">{quizQuestions.length}</span> · {localizeVocabCategory(currentQuiz.vocab.category, lang)}
                </span>
                <span className="font-mono-num">
                  {t.score}: {quizResults.filter((r) => r.isCorrect).length}/{quizResults.length}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-zinc-800">
                <div
                  className="h-full bg-indigo-700 transition-all dark:bg-indigo-500"
                  style={{ width: `${((quizIndex + 1) / quizQuestions.length) * 100}%` }}
                />
              </div>

              <div className="rounded-xl border border-stone-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-[#14171E]">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-stone-500 dark:text-zinc-400">
                    {t.selectMeaning} · {localizePos(currentQuiz.vocab.pos, lang)}
                  </span>
                  <button
                    type="button"
                    onClick={() => speak(currentQuiz.vocab.kanji, `quiz-${currentQuiz.vocab.id}`)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-stone-200 px-2.5 py-1 text-xs font-medium text-stone-700 hover:bg-stone-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.audio}
                  </button>
                </div>

                <div className="my-6 text-center">
                  {showFurigana && (
                    <p className="font-jp text-sm text-stone-500 dark:text-zinc-400">
                      {currentQuiz.vocab.reading}
                    </p>
                  )}
                  <h2 className="font-jp mt-1 text-3xl sm:text-4xl font-bold text-stone-900 dark:text-white">
                    {currentQuiz.vocab.kanji}
                  </h2>
                </div>

                <div className="space-y-2.5">
                  {currentQuiz.options.map((opt, idx) => {
                    const isAnswered = quizSelectedOption !== null;
                    const isCorrect = idx === currentQuiz.correctIndex;
                    const isChosen = idx === quizSelectedOption;

                    let cardStyle =
                      'border-stone-200 bg-white hover:bg-stone-50 text-stone-800 dark:border-zinc-800 dark:bg-[#10131A] dark:hover:bg-zinc-800/80 dark:text-zinc-200';
                    if (isAnswered) {
                      if (isCorrect) {
                        cardStyle =
                          'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-100';
                      } else if (isChosen) {
                        cardStyle =
                          'border-red-500 bg-red-50 text-red-950 dark:border-red-600 dark:bg-red-950/40 dark:text-red-100';
                      } else {
                        cardStyle =
                          'border-stone-200 opacity-50 dark:border-zinc-800';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => handleSelectQuizOption(idx)}
                        className={`flex w-full items-center justify-between rounded-lg border px-4 py-3 text-left text-sm font-medium transition-colors ${cardStyle}`}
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

                {quizSelectedOption !== null && (
                  <div className="mt-6 space-y-4 border-t border-stone-200 pt-5 dark:border-zinc-800">
                    <div className="rounded-lg bg-[#FAF9F6] p-4 dark:bg-[#10131A]">
                      <p className="font-jp text-sm font-medium text-stone-900 dark:text-zinc-100">
                        {currentQuiz.vocab.exampleJp}
                      </p>
                      <p className="mt-1 text-xs text-stone-600 dark:text-zinc-300">
                        {currentQuiz.vocab.exampleEn}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-zinc-400">
                        {currentQuiz.vocab.contextNote}
                      </p>
                    </div>
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={handleNextQuiz}
                        className="rounded-lg bg-indigo-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                      >
                        {quizIndex + 1 >= quizQuestions.length ? t.finishReport : t.nextWord}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : null}
        </>
      )}

      {/* MODE 3: DECK EXPLORER */}
      {mode === 'browse' && (
        <div className="space-y-5">
          {/* Search & Level / Category Filters */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative w-full sm:w-64">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setVisibleLimit(80);
                  }}
                  placeholder={t.searchPlaceholder}
                  className="w-full rounded-lg border border-stone-300 bg-white py-2 pl-9 pr-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-indigo-600 focus:outline-none dark:border-zinc-700 dark:bg-[#14171E] dark:text-zinc-100"
                />
              </div>

              <div className="flex items-center gap-1 rounded-lg bg-stone-200/60 p-1 dark:bg-zinc-900">
                {(['All', 'A1', 'A2'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => {
                      setLevelFilter(lvl);
                      setVisibleLimit(80);
                    }}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      levelFilter === lvl
                        ? 'bg-white text-stone-900 shadow-xs dark:bg-zinc-800 dark:text-white'
                        : 'text-stone-600 hover:text-stone-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                    }`}
                  >
                    {lvl === 'All' ? t.allLevels : lvl === 'A1' ? t.levelA1Desc : t.levelA2Desc}
                  </button>
                ))}
              </div>
            </div>

            <span className="font-mono-num text-xs text-stone-500 dark:text-zinc-400">
              {t.matchingWords(filteredVocab.length)}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-stone-200/60 p-1 dark:bg-zinc-900">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategoryFilter(cat);
                  setVisibleLimit(80);
                }}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  categoryFilter === cat
                    ? 'bg-white text-stone-900 shadow-xs dark:bg-zinc-800 dark:text-white'
                    : 'text-stone-600 hover:text-stone-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                }`}
              >
                {localizeVocabCategory(cat, lang)}
              </button>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-12 items-start">
            {/* List */}
            <div className="lg:col-span-5 divide-y divide-stone-200 overflow-hidden rounded-xl border border-stone-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-[#14171E] max-h-[600px] overflow-y-auto">
              {displayedVocab.length === 0 ? (
                <div className="p-6 text-center text-sm text-stone-500 dark:text-zinc-400">
                  {t.noMatchingWords}
                </div>
              ) : (
                <>
                  {displayedVocab.map((v) => {
                    const isSelected = inspectedVocab.id === v.id;
                    const tier = getMasteryTier(srsMap[v.id]);
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setSelectedVocabId(v.id)}
                        className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors ${
                          isSelected
                            ? 'bg-indigo-50/70 dark:bg-indigo-950/30'
                            : 'hover:bg-stone-50 dark:hover:bg-zinc-800/40'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-baseline gap-2">
                            <span className="font-jp text-base font-semibold text-stone-900 dark:text-zinc-100">
                              {v.kanji}
                            </span>
                            {showFurigana && (
                              <span className="font-jp text-xs text-stone-500 dark:text-zinc-400 truncate">
                                {v.reading}
                              </span>
                            )}
                          </div>
                          <p className="truncate text-xs text-stone-600 dark:text-zinc-300">
                            {v.meaning}
                          </p>
                        </div>
                        <span className="font-mono-num shrink-0 text-[11px] text-stone-500 dark:text-zinc-400">
                          {v.level ?? 'A2'} · {localizeMasteryTier(tier, lang)}
                        </span>
                      </button>
                    );
                  })}
                  {filteredVocab.length > displayedVocab.length && (
                    <div className="p-3 text-center">
                      <button
                        type="button"
                        onClick={() => setVisibleLimit((n) => n + 120)}
                        className="rounded-lg border border-stone-300 px-4 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                      >
                        {t.loadMore(filteredVocab.length - displayedVocab.length)}
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Detail Inspector */}
            <div className="lg:col-span-7 rounded-xl border border-stone-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-[#14171E]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-stone-500 dark:text-zinc-400">
                    {localizeVocabCategory(inspectedVocab.category, lang)} · {localizePos(inspectedVocab.pos, lang)} · {localizeMasteryTier(getMasteryTier(srsMap[inspectedVocab.id]), lang)}
                  </p>
                  <h2 className="font-jp mt-2 text-3xl font-bold text-stone-900 dark:text-white">
                    {inspectedVocab.kanji}
                  </h2>
                  <p className="font-jp mt-1 text-sm text-stone-600 dark:text-zinc-400">
                    {inspectedVocab.reading}
                    {showRomaji ? ` · ${inspectedVocab.romaji}` : ''}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => speak(inspectedVocab.kanji, `exp-${inspectedVocab.id}`)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.speak}
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(inspectedVocab.id)}
                    aria-pressed={bookmarks.includes(inspectedVocab.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                      bookmarks.includes(inspectedVocab.id)
                        ? 'border-amber-400 bg-amber-50 text-amber-800 dark:border-amber-600 dark:bg-amber-950/40 dark:text-amber-200'
                        : 'border-stone-200 text-stone-700 hover:bg-stone-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800'
                    }`}
                  >
                    <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                    {bookmarks.includes(inspectedVocab.id) ? t.saved : t.save}
                  </button>
                </div>
              </div>

              <div className="mt-5 border-t border-stone-100 pt-5 dark:border-zinc-800">
                <div className="text-xs font-medium text-stone-500 dark:text-zinc-400">{t.meaning}</div>
                <p className="mt-1 text-lg font-semibold text-stone-900 dark:text-zinc-100">
                  {inspectedVocab.meaning}
                </p>
              </div>

              <div className="mt-5 rounded-lg border border-stone-200 bg-[#FAF9F6] p-4 dark:border-zinc-800 dark:bg-[#10131A]">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-stone-500 dark:text-zinc-400">
                    {t.realExample}
                  </span>
                  <button
                    type="button"
                    onClick={() => speak(inspectedVocab.exampleJp, `exp-ex-${inspectedVocab.id}`)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-indigo-700 hover:underline dark:text-indigo-400"
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.playSentence}
                  </button>
                </div>
                <p className="font-jp mt-2 text-base font-medium text-stone-900 dark:text-zinc-100">
                  {inspectedVocab.exampleJp}
                </p>
                {showFurigana && (
                  <p className="font-jp mt-1 text-xs text-stone-500 dark:text-zinc-400">
                    {inspectedVocab.exampleReading}
                  </p>
                )}
                <p className="mt-1.5 text-sm text-stone-700 dark:text-zinc-300">
                  {inspectedVocab.exampleEn}
                </p>
              </div>

              <div className="mt-5 space-y-3 text-sm text-stone-600 dark:text-zinc-300">
                <p className="leading-relaxed">
                  <span className="font-semibold text-stone-900 dark:text-zinc-100">
                    {t.contextNote}
                  </span>{' '}
                  {inspectedVocab.contextNote}
                </p>
                {inspectedVocab.commonMistake && (
                  <p className="flex items-start gap-2 rounded-lg bg-amber-50 p-3 text-xs text-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
                    <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{inspectedVocab.commonMistake}</span>
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
