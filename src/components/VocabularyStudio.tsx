import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  Keyboard,
  Search,
  Sparkles,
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

export type VocabSubMode = 'srs' | 'quiz' | 'match' | 'dictation' | 'browse';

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

function buildVocabPracticePool(
  srsMap: Record<string, SRSState>,
  filterIds?: string[],
  category: 'All' | VocabCategory = 'All',
  limit = 10
): VocabItem[] {
  const pool = filterIds?.length
    ? VOCAB_DATA.filter((v) => filterIds.includes(v.id))
    : category !== 'All'
      ? VOCAB_DATA.filter((v) => v.category === category)
      : [...VOCAB_DATA];

  const sorted = [...pool].sort((a, b) => {
    const sa = srsMap[a.id];
    const sb = srsMap[b.id];
    const dueA = isDue(sa) ? 0 : 1;
    const dueB = isDue(sb) ? 0 : 1;
    if (dueA !== dueB) return dueA - dueB;
    return (sa?.repetitions ?? 0) - (sb?.repetitions ?? 0);
  });

  return sorted.slice(0, Math.min(limit, sorted.length));
}

function normalizeRomajiOrKana(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[\s\-_'’~〜・、。()（）]/g, '')
    .replace(/ā/g, 'aa')
    .replace(/ī/g, 'ii')
    .replace(/ū/g, 'uu')
    .replace(/ē/g, 'ee')
    .replace(/ō/g, 'ou');
}

function isDictationAnswerCorrect(rawInput: string, vocab: VocabItem): boolean {
  const userNorm = normalizeRomajiOrKana(rawInput);
  if (!userNorm) return false;
  const targets = [vocab.romaji, vocab.reading, vocab.kanji].map(normalizeRomajiOrKana);
  if (targets.includes(userNorm)) return true;
  // Also allow relaxed long vowel forms (e.g. gakkou vs gakkō vs gakko, ohayou vs ohayo)
  const relax = (s: string) => s.replace(/ou/g, 'o').replace(/uu/g, 'u').replace(/aa/g, 'a').replace(/ee/g, 'e').replace(/ii/g, 'i');
  return targets.some((t) => relax(t) === relax(userNorm));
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
    if (mode === 'browse') {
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
  const [quizReviewLog, setQuizReviewLog] = useState<
    {
      id: string;
      kanji: string;
      reading: string;
      chosenText: string;
      correctText: string;
      exampleJp: string;
      exampleEn: string;
      contextNote: string;
      isCorrect: boolean;
    }[]
  >([]);

  const startQuiz = useCallback(
    (onlyIds?: string[], cat: 'All' | VocabCategory = quizCategory) => {
      const targetIds = onlyIds?.length ? onlyIds : focusIds?.length ? focusIds : undefined;
      setQuizQuestions(buildVocabQuiz(srsMap, targetIds, cat));
      setQuizIndex(0);
      setQuizSelectedOption(null);
      setQuizStartedAt(Date.now());
      setQuizResults([]);
      setQuizReviewLog([]);
      setQuizCompletedSession(null);
      onFocusModeChange(true);
    },
    [focusIds, onFocusModeChange, quizCategory, srsMap]
  );

  // ========== SPEED MATCHING STATE ==========
  const [matchRounds, setMatchRounds] = useState<VocabItem[][]>([]);
  const [matchRoundIdx, setMatchRoundIdx] = useState(0);
  const [matchRightOrder, setMatchRightOrder] = useState<VocabItem[]>([]);
  const [matchSelectedLeft, setMatchSelectedLeft] = useState<string | null>(null);
  const [matchSelectedRight, setMatchSelectedRight] = useState<string | null>(null);
  const [matchSolvedIds, setMatchSolvedIds] = useState<string[]>([]);
  const [matchErrorPair, setMatchErrorPair] = useState<[string, string] | null>(null);
  const [matchHadMistake, setMatchHadMistake] = useState<Record<string, boolean>>({});
  const [matchMistakesTotal, setMatchMistakesTotal] = useState(0);
  const [matchResults, setMatchResults] = useState<
    { itemId: string; category: string; isCorrect: boolean }[]
  >([]);
  const [matchStartedAt, setMatchStartedAt] = useState<number>(Date.now());
  const [matchCompletedSession, setMatchCompletedSession] = useState<SessionRecord | null>(null);

  const startMatch = useCallback(
    (onlyIds?: string[], cat: 'All' | VocabCategory = quizCategory) => {
      const targetIds = onlyIds?.length ? onlyIds : focusIds?.length ? focusIds : undefined;
      const picked = buildVocabPracticePool(srsMap, targetIds, cat, 10);
      const rounds: VocabItem[][] = [];
      for (let i = 0; i < picked.length; i += 5) {
        rounds.push(picked.slice(i, i + 5));
      }
      const firstRound = rounds[0] ?? [];
      setMatchRounds(rounds);
      setMatchRoundIdx(0);
      setMatchRightOrder([...firstRound].sort(() => Math.random() - 0.5));
      setMatchSelectedLeft(null);
      setMatchSelectedRight(null);
      setMatchSolvedIds([]);
      setMatchErrorPair(null);
      setMatchHadMistake({});
      setMatchMistakesTotal(0);
      setMatchResults([]);
      setMatchStartedAt(Date.now());
      setMatchCompletedSession(null);
      onFocusModeChange(true);
    },
    [focusIds, onFocusModeChange, quizCategory, srsMap]
  );

  // ========== DICTATION & TYPING STATE ==========
  const [dictQueue, setDictQueue] = useState<VocabItem[]>([]);
  const [dictIdx, setDictIdx] = useState(0);
  const [dictInput, setDictInput] = useState('');
  const [dictChecked, setDictChecked] = useState<boolean | null>(null);
  const [dictHintShown, setDictHintShown] = useState(false);
  const [dictStartedAt, setDictStartedAt] = useState<number>(Date.now());
  const [dictResults, setDictResults] = useState<
    { itemId: string; category: string; isCorrect: boolean }[]
  >([]);
  const [dictCompletedSession, setDictCompletedSession] = useState<SessionRecord | null>(null);
  const [dictReviewLog, setDictReviewLog] = useState<
    {
      id: string;
      kanji: string;
      reading: string;
      romaji: string;
      meaning: string;
      userInput: string;
      exampleJp: string;
      exampleEn: string;
      contextNote: string;
      isCorrect: boolean;
    }[]
  >([]);

  const startDictation = useCallback(
    (onlyIds?: string[], cat: 'All' | VocabCategory = quizCategory) => {
      const targetIds = onlyIds?.length ? onlyIds : focusIds?.length ? focusIds : undefined;
      const picked = buildVocabPracticePool(srsMap, targetIds, cat, 10);
      setDictQueue(picked);
      setDictIdx(0);
      setDictInput('');
      setDictChecked(null);
      setDictHintShown(false);
      setDictStartedAt(Date.now());
      setDictResults([]);
      setDictReviewLog([]);
      setDictCompletedSession(null);
      onFocusModeChange(true);
    },
    [focusIds, onFocusModeChange, quizCategory, srsMap]
  );

  useEffect(() => {
    if (focusNonce > 0) {
      setMode(initialMode);
      if (initialMode === 'srs') startSrsDeck(focusIds);
      else if (initialMode === 'quiz') startQuiz(focusIds);
      else if (initialMode === 'match') startMatch(focusIds);
      else if (initialMode === 'dictation') startDictation(focusIds);
      else onFocusModeChange(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusNonce]);

  useEffect(() => {
    if (mode === 'quiz' && quizQuestions.length === 0 && !quizCompletedSession) {
      startQuiz();
    }
    if (mode === 'match' && matchRounds.length === 0 && !matchCompletedSession) {
      startMatch();
    }
    if (mode === 'dictation' && dictQueue.length === 0 && !dictCompletedSession) {
      startDictation();
    }
  }, [
    dictCompletedSession,
    dictQueue.length,
    matchCompletedSession,
    matchRounds.length,
    mode,
    quizCompletedSession,
    quizQuestions.length,
    startDictation,
    startMatch,
    startQuiz,
  ]);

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
    setQuizReviewLog((prev) => [
      ...prev,
      {
        id: currentQuiz.vocab.id,
        kanji: currentQuiz.vocab.kanji,
        reading: currentQuiz.vocab.reading,
        chosenText: currentQuiz.options[idx] ?? '',
        correctText: currentQuiz.options[currentQuiz.correctIndex] ?? currentQuiz.vocab.meaning,
        exampleJp: currentQuiz.vocab.exampleJp,
        exampleEn: currentQuiz.vocab.exampleEn,
        contextNote: currentQuiz.vocab.contextNote,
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

  // Match interaction handler
  const currentMatchRound = matchRounds[matchRoundIdx] ?? [];

  const attemptVocabMatch = (leftId: string, rightId: string) => {
    if (leftId === rightId) {
      const item = currentMatchRound.find((v) => v.id === leftId);
      if (item) {
        speak(item.kanji, `vmatch-${item.id}`);
        const hadErr = Boolean(matchHadMistake[item.id]);
        onRecordSRS(item.id, 'vocab', hadErr ? 2 : 4);
        setMatchResults((prev) =>
          prev.some((r) => r.itemId === item.id)
            ? prev
            : [...prev, { itemId: item.id, category: item.category, isCorrect: !hadErr }]
        );
      }
      setMatchSolvedIds((prev) => [...prev, leftId]);
      setMatchSelectedLeft(null);
      setMatchSelectedRight(null);
      setMatchErrorPair(null);
    } else {
      setMatchErrorPair([leftId, rightId]);
      setMatchMistakesTotal((m) => m + 1);
      setMatchHadMistake((prev) => ({ ...prev, [leftId]: true, [rightId]: true }));
      window.setTimeout(() => {
        setMatchErrorPair(null);
        setMatchSelectedLeft(null);
        setMatchSelectedRight(null);
      }, 420);
    }
  };

  const handleAdvanceMatchRound = () => {
    if (matchRoundIdx + 1 >= matchRounds.length) {
      const record = generateSessionRecord({
        mode: 'vocab-quiz',
        title: lang === 'id' ? 'Pasangan Cepat Kosakata' : 'Vocabulary Speed Match',
        startedAt: matchStartedAt,
        completedAt: Date.now(),
        results: matchResults,
        lang,
      });
      onSaveSession(record);
      setMatchCompletedSession(record);
      onFocusModeChange(false);
    } else {
      const nextIdx = matchRoundIdx + 1;
      const nextRound = matchRounds[nextIdx] ?? [];
      setMatchRoundIdx(nextIdx);
      setMatchRightOrder([...nextRound].sort(() => Math.random() - 0.5));
      setMatchSelectedLeft(null);
      setMatchSelectedRight(null);
      setMatchSolvedIds([]);
      setMatchErrorPair(null);
    }
  };

  // Dictation handlers
  const currentDictItem = dictQueue[dictIdx];

  const handleSubmitDictation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentDictItem) return;
    if (dictChecked !== null) {
      // Advance to next item
      if (dictIdx + 1 >= dictQueue.length) {
        const record = generateSessionRecord({
          mode: 'vocab-quiz',
          title: lang === 'id' ? 'Dikte Audio & Ketik Kosakata' : 'Vocabulary Dictation Drill',
          startedAt: dictStartedAt,
          completedAt: Date.now(),
          results: dictResults,
          lang,
        });
        onSaveSession(record);
        setDictCompletedSession(record);
        onFocusModeChange(false);
      } else {
        setDictIdx((i) => i + 1);
        setDictInput('');
        setDictChecked(null);
        setDictHintShown(false);
      }
      return;
    }

    const ok = isDictationAnswerCorrect(dictInput, currentDictItem);
    setDictChecked(ok);
    onRecordSRS(currentDictItem.id, 'vocab', ok ? (dictHintShown ? 2 : 4) : 1);
    setDictResults((prev) => [
      ...prev,
      {
        itemId: currentDictItem.id,
        category: currentDictItem.category,
        isCorrect: ok,
      },
    ]);
    setDictReviewLog((prev) => [
      ...prev,
      {
        id: currentDictItem.id,
        kanji: currentDictItem.kanji,
        reading: currentDictItem.reading,
        romaji: currentDictItem.romaji,
        meaning: currentDictItem.meaning,
        userInput: dictInput.trim(),
        exampleJp: currentDictItem.exampleJp,
        exampleEn: currentDictItem.exampleEn,
        contextNote: currentDictItem.contextNote,
        isCorrect: ok,
      },
    ]);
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
    if (next === 'match') startMatch();
    if (next === 'dictation') startDictation();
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

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="tablist"
            aria-label={t.tabsAria}
            className="flex flex-wrap items-center gap-1 rounded-lg bg-stone-200/70 p-1 dark:bg-zinc-900"
          >
            {(
              [
                { id: 'srs', label: t.tabSrs },
                { id: 'quiz', label: t.tabQuiz },
                { id: 'match', label: lang === 'id' ? 'Pasangan Cepat' : 'Speed Match' },
                { id: 'dictation', label: lang === 'id' ? 'Dikte & Ketik' : 'Dictation' },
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

          {mode !== 'browse' && (
            <button
              type="button"
              onClick={() => {
                onFocusModeChange(false);
                setMode('browse');
              }}
              className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 whitespace-nowrap shrink-0 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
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
            >
              {quizReviewLog.length > 0 && (() => {
                const wrongLogs = quizReviewLog.filter((item) => !item.isCorrect);
                const itemsToShow = wrongLogs.length > 0 ? wrongLogs : quizReviewLog;
                return (
                  <section className="rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E] space-y-4">
                    <div>
                      <h3 className="font-display text-base font-bold text-stone-900 dark:text-zinc-100">
                        {wrongLogs.length > 0
                          ? `Analisis Jawaban Salah & Jawaban Benar (${wrongLogs.length} Soal)`
                          : 'Ringkasan Semua Jawaban Benar'}
                      </h3>
                      <p className="text-xs text-stone-500 dark:text-zinc-400">
                        {wrongLogs.length > 0
                          ? 'Periksa arti yang Anda pilih vs arti yang benar beserta catatan konteks penggunaannya.'
                          : 'Semua kosakata dijawab tepat! Tinjau kembali contoh kalimat untuk memperkuat ingatan.'}
                      </p>
                    </div>
                    <div className="space-y-3">
                      {itemsToShow.map((item, rIdx) => (
                        <div
                          key={`${item.id}-${rIdx}`}
                          className={`rounded-lg border p-4 text-xs space-y-2 ${
                            item.isCorrect
                              ? 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-900/50 dark:bg-emerald-950/20'
                              : 'border-red-200 bg-red-50/40 dark:border-red-900/50 dark:bg-red-950/20'
                          }`}
                        >
                          <div className="flex flex-wrap items-baseline gap-2">
                            <span className="font-jp text-lg font-bold text-stone-900 dark:text-white">
                              {item.kanji}
                            </span>
                            <span className="font-jp text-xs text-stone-500 dark:text-zinc-400">
                              ({item.reading})
                            </span>
                          </div>
                          {!item.isCorrect ? (
                            <div className="grid gap-2 sm:grid-cols-2">
                              <div className="rounded border border-red-200 bg-white/80 p-2.5 text-red-950 dark:border-red-900/60 dark:bg-[#10131A] dark:text-red-200">
                                <span className="font-bold text-red-700 dark:text-red-300">
                                  Kenapa Pilihan Anda Salah:{' '}
                                </span>
                                Anda memilih "{item.chosenText}", yang bukan arti dari{' '}
                                <span className="font-jp">{item.kanji}</span>.
                              </div>
                              <div className="rounded border border-emerald-200 bg-white/80 p-2.5 text-emerald-950 dark:border-emerald-900/60 dark:bg-[#10131A] dark:text-emerald-200">
                                <span className="font-bold text-emerald-700 dark:text-emerald-300">
                                  Jawaban yang Benar:{' '}
                                </span>
                                <span className="font-semibold">{item.correctText}</span>
                              </div>
                            </div>
                          ) : (
                            <div className="text-emerald-800 dark:text-emerald-300 font-semibold">
                              Jawaban Benar: {item.correctText}
                            </div>
                          )}
                          <div className="rounded bg-white/80 p-2.5 text-stone-700 dark:bg-[#10131A] dark:text-zinc-300 space-y-1">
                            <p>{item.contextNote}</p>
                            <p className="font-jp font-medium text-stone-900 dark:text-zinc-100">
                              {item.exampleJp} — <span className="font-sans font-normal text-stone-600 dark:text-zinc-400">{item.exampleEn}</span>
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                );
              })()}
            </SessionFeedbackCard>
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
                    {quizSelectedOption !== currentQuiz.correctIndex && (
                      <div className="grid gap-2 sm:grid-cols-2 text-xs">
                        <div className="rounded-lg border border-red-200 bg-red-50/70 p-3 text-red-950 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-100">
                          <span className="font-bold text-red-800 dark:text-red-300">
                            Kenapa Pilihan Anda Salah:{' '}
                          </span>
                          <span>
                            "{currentQuiz.options[quizSelectedOption]}" bukan arti dari{' '}
                            <span className="font-jp font-semibold">{currentQuiz.vocab.kanji}</span>{' '}
                            ({currentQuiz.vocab.reading}).
                          </span>
                        </div>
                        <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 text-emerald-950 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-100">
                          <span className="font-bold text-emerald-800 dark:text-emerald-300">
                            Jawaban yang Benar:{' '}
                          </span>
                          <span className="font-semibold">
                            {currentQuiz.options[currentQuiz.correctIndex]}
                          </span>
                        </div>
                      </div>
                    )}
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

      {/* MODE 2B: SPEED MATCHING (PASANGAN CEPAT) */}
      {mode === 'match' && (
        <>
          {matchCompletedSession ? (
            <SessionFeedbackCard
              session={matchCompletedSession}
              lang={lang}
              onRetry={() => startMatch()}
              onReviewMissed={() => startMatch(matchCompletedSession.missedItemIds)}
              onBackToOverview={() => {
                onFocusModeChange(false);
                onBackToOverview();
              }}
            />
          ) : currentMatchRound.length > 0 ? (
            <div className="mx-auto max-w-3xl space-y-5">
              {!focusIds?.length && (
                <div className="flex flex-wrap items-center gap-1 rounded-lg bg-stone-200/60 p-1 dark:bg-zinc-900">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setQuizCategory(cat);
                        startMatch(undefined, cat);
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
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-zinc-400">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-indigo-700 dark:text-indigo-400" aria-hidden="true" />
                  <span>
                    {lang === 'id' ? 'Ronde' : 'Round'}{' '}
                    <span className="font-mono-num font-semibold text-stone-900 dark:text-zinc-100">
                      {matchRoundIdx + 1}/{matchRounds.length}
                    </span>{' '}
                    · {lang === 'id' ? 'Cocokkan kata Jepang & artinya' : 'Match Japanese word & meaning'}
                  </span>
                </span>
                <span className="font-mono-num">
                  {lang === 'id' ? 'Cocok' : 'Matched'}: {matchSolvedIds.length}/{currentMatchRound.length} ·{' '}
                  {lang === 'id' ? 'Salah' : 'Mistakes'}: {matchMistakesTotal}
                </span>
              </div>

              <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-zinc-800">
                <div
                  className="h-full bg-indigo-700 transition-all dark:bg-indigo-500"
                  style={{
                    width: `${((matchRoundIdx * 5 + matchSolvedIds.length) / Math.max(1, matchRounds.flat().length)) * 100}%`,
                  }}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {/* Left Column: Japanese */}
                <div className="space-y-2.5">
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-zinc-400">
                    {lang === 'id' ? '1. Pilih Kata Jepang' : '1. Japanese Word'}
                  </div>
                  {currentMatchRound.map((v) => {
                    const isSolved = matchSolvedIds.includes(v.id);
                    const isSel = matchSelectedLeft === v.id;
                    const isErr = matchErrorPair?.[0] === v.id;

                    return (
                      <button
                        key={v.id}
                        type="button"
                        disabled={isSolved}
                        onClick={() => {
                          speak(v.kanji, `vm-tap-${v.id}`);
                          if (matchSelectedRight) {
                            attemptVocabMatch(v.id, matchSelectedRight);
                          } else {
                            setMatchSelectedLeft(isSel ? null : v.id);
                          }
                        }}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors ${
                          isSolved
                            ? 'border-emerald-300 bg-emerald-50/70 text-emerald-900 opacity-60 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-200'
                            : isErr
                              ? 'border-red-500 bg-red-50 text-red-900 dark:border-red-600 dark:bg-red-950/40 dark:text-red-100'
                              : isSel
                                ? 'border-indigo-600 bg-indigo-50 text-indigo-950 dark:border-indigo-500 dark:bg-indigo-950/50 dark:text-indigo-100'
                                : 'border-stone-200 bg-white text-stone-900 hover:border-indigo-400 dark:border-zinc-800 dark:bg-[#14171E] dark:text-zinc-100 dark:hover:border-indigo-600'
                        }`}
                      >
                        <div>
                          <div className="font-jp text-lg font-bold leading-tight">{v.kanji}</div>
                          {showFurigana && v.reading !== v.kanji && (
                            <div className="font-jp mt-0.5 text-xs text-stone-500 dark:text-zinc-400">
                              {v.reading}
                            </div>
                          )}
                        </div>
                        {isSolved ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                        ) : (
                          <Volume2 className="h-3.5 w-3.5 shrink-0 text-stone-400 dark:text-zinc-500" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Right Column: Meaning */}
                <div className="space-y-2.5">
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-zinc-400">
                    {lang === 'id' ? '2. Pilih Artinya' : '2. Meaning'}
                  </div>
                  {matchRightOrder.map((v) => {
                    const isSolved = matchSolvedIds.includes(v.id);
                    const isSel = matchSelectedRight === v.id;
                    const isErr = matchErrorPair?.[1] === v.id;

                    return (
                      <button
                        key={v.id}
                        type="button"
                        disabled={isSolved}
                        onClick={() => {
                          if (matchSelectedLeft) {
                            attemptVocabMatch(matchSelectedLeft, v.id);
                          } else {
                            setMatchSelectedRight(isSel ? null : v.id);
                          }
                        }}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition-colors ${
                          isSolved
                            ? 'border-emerald-300 bg-emerald-50/70 text-emerald-900 opacity-60 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-200'
                            : isErr
                              ? 'border-red-500 bg-red-50 text-red-900 dark:border-red-600 dark:bg-red-950/40 dark:text-red-100'
                              : isSel
                                ? 'border-indigo-600 bg-indigo-50 text-indigo-950 dark:border-indigo-500 dark:bg-indigo-950/50 dark:text-indigo-100'
                                : 'border-stone-200 bg-white text-stone-800 hover:border-indigo-400 dark:border-zinc-800 dark:bg-[#14171E] dark:text-zinc-200 dark:hover:border-indigo-600'
                        }`}
                      >
                        <span>{v.meaning}</span>
                        {isSolved && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {matchSolvedIds.length === currentMatchRound.length && (
                <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50/80 px-4 py-3 dark:border-emerald-900/50 dark:bg-emerald-950/30">
                  <span className="text-xs font-semibold text-emerald-900 dark:text-emerald-200">
                    {lang === 'id'
                      ? 'Semua pasangan ronde ini cocok!'
                      : 'All pairs matched in this round!'}
                  </span>
                  <button
                    type="button"
                    onClick={handleAdvanceMatchRound}
                    className="rounded-lg bg-indigo-700 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-800 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                  >
                    {matchRoundIdx + 1 >= matchRounds.length
                      ? t.finishReport
                      : lang === 'id'
                        ? 'Ronde Berikutnya →'
                        : 'Next Round →'}
                  </button>
                </div>
              )}
            </div>
          ) : null}
        </>
      )}

      {/* MODE 2C: AUDIO DICTATION & TYPING (DIKTE & KETIK) */}
      {mode === 'dictation' && (
        <>
          {dictCompletedSession ? (
            <SessionFeedbackCard
              session={dictCompletedSession}
              lang={lang}
              onRetry={() => startDictation()}
              onReviewMissed={() => startDictation(dictCompletedSession.missedItemIds)}
              onBackToOverview={() => {
                onFocusModeChange(false);
                onBackToOverview();
              }}
            >
              {dictReviewLog.length > 0 && (() => {
                const wrongLogs = dictReviewLog.filter((item) => !item.isCorrect);
                const itemsToShow = wrongLogs.length > 0 ? wrongLogs : dictReviewLog;
                return (
                  <section className="rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E] space-y-4">
                    <div>
                      <h3 className="font-display text-base font-bold text-stone-900 dark:text-zinc-100">
                        {wrongLogs.length > 0
                          ? `Analisis Jawaban Dikte Salah & Penulisan Benar (${wrongLogs.length} Soal)`
                          : 'Ringkasan Semua Jawaban Dikte Benar'}
                      </h3>
                      <p className="text-xs text-stone-500 dark:text-zinc-400">
                        Bandingkan ketikan Anda dengan bacaan kana, romaji, dan penulisan kanji yang tepat.
                      </p>
                    </div>
                    <div className="space-y-3">
                      {itemsToShow.map((item, dIdx) => (
                        <div
                          key={`${item.id}-${dIdx}`}
                          className={`rounded-lg border p-4 text-xs space-y-2 ${
                            item.isCorrect
                              ? 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-900/50 dark:bg-emerald-950/20'
                              : 'border-red-200 bg-red-50/40 dark:border-red-900/50 dark:bg-red-950/20'
                          }`}
                        >
                          <div className="font-semibold text-stone-900 dark:text-zinc-100">
                            Arti: {item.meaning}
                          </div>
                          {!item.isCorrect ? (
                            <div className="grid gap-2 sm:grid-cols-2">
                              <div className="rounded border border-red-200 bg-white/80 p-2.5 text-red-950 dark:border-red-900/60 dark:bg-[#10131A] dark:text-red-200">
                                <span className="font-bold text-red-700 dark:text-red-300">
                                  Kenapa Input Anda Salah:{' '}
                                </span>
                                Ketikan "<span className="font-jp">{item.userInput || '—'}</span>" tidak
                                cocok dengan bacaan/tulisan target (<span className="font-jp">{item.reading}</span> /{' '}
                                {item.romaji}).
                              </div>
                              <div className="rounded border border-emerald-200 bg-white/80 p-2.5 text-emerald-950 dark:border-emerald-900/60 dark:bg-[#10131A] dark:text-emerald-200">
                                <span className="font-bold text-emerald-700 dark:text-emerald-300">
                                  Jawaban yang Benar:{' '}
                                </span>
                                <span className="font-jp font-semibold">{item.kanji}</span> ({item.reading} /{' '}
                                {item.romaji})
                              </div>
                            </div>
                          ) : (
                            <div className="text-emerald-800 dark:text-emerald-300 font-semibold">
                              Jawaban Benar: <span className="font-jp">{item.kanji}</span> ({item.reading} / {item.romaji})
                            </div>
                          )}
                          <div className="rounded bg-white/80 p-2.5 text-stone-700 dark:bg-[#10131A] dark:text-zinc-300">
                            {item.contextNote}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                );
              })()}
            </SessionFeedbackCard>
          ) : currentDictItem ? (
            <div className="mx-auto max-w-2xl space-y-5">
              {!focusIds?.length && (
                <div className="flex flex-wrap items-center gap-1 rounded-lg bg-stone-200/60 p-1 dark:bg-zinc-900">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setQuizCategory(cat);
                        startDictation(undefined, cat);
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
              )}

              <div className="flex items-center justify-between text-xs text-stone-500 dark:text-zinc-400">
                <span>
                  {t.questionLabel}{' '}
                  <span className="font-mono-num font-semibold text-stone-800 dark:text-zinc-200">
                    {dictIdx + 1}
                  </span>{' '}
                  {t.of} <span className="font-mono-num">{dictQueue.length}</span> ·{' '}
                  {localizeVocabCategory(currentDictItem.category, lang)}
                </span>
                <span className="font-mono-num">
                  {t.score}: {dictResults.filter((r) => r.isCorrect).length}/{dictResults.length}
                </span>
              </div>

              <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-zinc-800">
                <div
                  className="h-full bg-indigo-700 transition-all dark:bg-indigo-500"
                  style={{ width: `${((dictIdx + 1) / dictQueue.length) * 100}%` }}
                />
              </div>

              <form
                onSubmit={handleSubmitDictation}
                className="rounded-xl border border-stone-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-[#14171E]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-1.5 text-xs font-medium text-stone-500 dark:text-zinc-400">
                    <Keyboard className="h-3.5 w-3.5 text-indigo-700 dark:text-indigo-400" aria-hidden="true" />
                    <span>
                      {lang === 'id'
                        ? 'Dengar audio & ketik bacaan (Romaji atau Hiragana)'
                        : 'Listen & type the reading (Romaji or Hiragana)'}
                    </span>
                  </span>

                  <button
                    type="button"
                    onClick={() => speak(currentDictItem.kanji, `dict-${currentDictItem.id}`)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      activeKey === `dict-${currentDictItem.id}`
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                        : 'border-stone-200 text-stone-700 hover:bg-stone-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800'
                    }`}
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {lang === 'id' ? 'Putar Audio' : 'Play Audio'}
                  </button>
                </div>

                <div className="my-6 rounded-xl border border-stone-200 bg-[#FAF9F6] p-5 text-center dark:border-zinc-800 dark:bg-[#10131A]">
                  <p className="text-[11px] font-medium uppercase tracking-wide text-stone-500 dark:text-zinc-400">
                    {localizePos(currentDictItem.pos, lang)}
                  </p>
                  <h2 className="mt-1.5 text-2xl font-bold text-stone-900 dark:text-white">
                    {currentDictItem.meaning}
                  </h2>
                  {dictHintShown && dictChecked === null && (
                    <p className="mt-2 font-mono-num text-xs text-indigo-700 dark:text-indigo-400">
                      {lang === 'id' ? 'Petunjuk awal:' : 'Hint:'}{' '}
                      {currentDictItem.romaji.slice(0, Math.min(3, currentDictItem.romaji.length))}... (
                      {currentDictItem.reading.length} huruf kana)
                    </p>
                  )}
                </div>

                <div className="space-y-3">
                  <label htmlFor="dictation-input" className="block text-xs font-medium text-stone-600 dark:text-zinc-400">
                    {lang === 'id'
                      ? 'Ketik bahasa Jepangnya (contoh: tabemasu atau たべます):'
                      : 'Type Japanese reading (e.g., tabemasu or たべます):'}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    <input
                      id="dictation-input"
                      type="text"
                      value={dictInput}
                      disabled={dictChecked !== null}
                      onChange={(e) => setDictInput(e.target.value)}
                      autoComplete="off"
                      placeholder={lang === 'id' ? 'Ketik romaji / hiragana...' : 'Type romaji / hiragana...'}
                      className="font-jp flex-1 min-w-[200px] rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-base text-stone-900 placeholder:text-stone-400 focus:border-indigo-600 focus:outline-none disabled:bg-stone-100 dark:border-zinc-700 dark:bg-[#10131A] dark:text-zinc-100 dark:disabled:bg-zinc-900"
                    />

                    {dictChecked === null ? (
                      <>
                        <button
                          type="button"
                          onClick={() => setDictHintShown(true)}
                          className="rounded-lg border border-stone-300 px-3 py-2.5 text-xs font-medium text-stone-700 hover:bg-stone-50 whitespace-nowrap shrink-0 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                        >
                          {lang === 'id' ? 'Petunjuk' : 'Hint'}
                        </button>
                        <button
                          type="submit"
                          disabled={!dictInput.trim()}
                          className="rounded-lg bg-indigo-700 px-5 py-2.5 text-xs font-semibold text-white hover:bg-indigo-800 disabled:opacity-50 whitespace-nowrap shrink-0 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                        >
                          {lang === 'id' ? 'Periksa' : 'Check'}
                        </button>
                      </>
                    ) : (
                      <button
                        type="submit"
                        className="rounded-lg bg-indigo-700 px-5 py-2.5 text-xs font-semibold text-white hover:bg-indigo-800 whitespace-nowrap shrink-0 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                      >
                        {dictIdx + 1 >= dictQueue.length ? t.finishReport : t.nextWord}
                      </button>
                    )}
                  </div>
                </div>

                {dictChecked !== null && (
                  <div
                    className={`mt-5 rounded-xl border p-4 ${
                      dictChecked
                        ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/30'
                        : 'border-red-300 bg-red-50/70 dark:border-red-800 dark:bg-red-950/30'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      {dictChecked ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                          <span className="text-emerald-900 dark:text-emerald-200">
                            {lang === 'id' ? 'Tepat sekali!' : 'Correct!'}
                          </span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4 text-red-700 dark:text-red-400" aria-hidden="true" />
                          <span className="text-red-900 dark:text-red-200">
                            {lang === 'id' ? 'Belum tepat — perhatikan penulisan yang benar:' : 'Not quite — check the correct form:'}
                          </span>
                        </>
                      )}
                    </div>

                    <div className="mt-3 flex flex-wrap items-baseline gap-3">
                      <span className="font-jp text-2xl font-bold text-stone-900 dark:text-white">
                        {currentDictItem.kanji}
                      </span>
                      <span className="font-jp text-sm text-stone-700 dark:text-zinc-300">
                        {currentDictItem.reading}
                      </span>
                      <span className="font-mono-num text-xs text-stone-500 dark:text-zinc-400">
                        ({currentDictItem.romaji})
                      </span>
                    </div>

                    <p className="font-jp mt-2 text-xs text-stone-700 dark:text-zinc-300">
                      {currentDictItem.exampleJp} —{' '}
                      <span className="font-sans">{currentDictItem.exampleEn}</span>
                    </p>
                  </div>
                )}
              </form>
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
