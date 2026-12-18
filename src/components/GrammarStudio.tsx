import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bookmark,
  CheckCircle2,
  Clock,
  Headphones,
  RotateCcw,
  Search,
  Volume2,
  XCircle,
} from 'lucide-react';
import { GRAMMAR_DATA } from '../data/grammarData';
import {
  CHUUKYUU_CHAPTERS_META,
  CHUUKYUU_SKM_WORKFLOW,
  MINNA_CHAPTERS_META,
  OPTIMAL_PRACTICE_GUIDE,
} from '../data/minnaChaptersMeta';
import { TRYOUT_POLA_KALIMAT_QUESTIONS } from '../data/tryoutPolaKalimatData';
import { TRYOUT_EXAMS } from '../data/tryoutsIndex';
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
  GrammarItem,
  SessionRecord,
  SRSQuality,
  SRSState,
  TryoutQuestion,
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
  onStartN3SkmTest?: () => void;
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

type ChapterBlockId =
  | 'all'
  | '1-13'
  | '14-25'
  | '26-38'
  | '39-50'
  | 'c1-6'
  | 'c7-12'
  | 'c13-18'
  | 'c19-24'
  | 'skm-extra';

const MINNA_BLOCKS: { id: ChapterBlockId; label: string; min: number; max: number }[] = [
  { id: 'all', label: 'Semua Bab Minna (1–50)', min: 1, max: 50 },
  { id: '1-13', label: 'Bab 1–13', min: 1, max: 13 },
  { id: '14-25', label: 'Bab 14–25', min: 14, max: 25 },
  { id: '26-38', label: 'Bab 26–38', min: 26, max: 38 },
  { id: '39-50', label: 'Bab 39–50', min: 39, max: 50 },
];

const N3_BLOCKS: { id: ChapterBlockId; label: string; min?: number; max?: number }[] = [
  { id: 'all', label: 'Semua N3 (24 Bab + SKM)' },
  { id: 'c1-6', label: 'Chuukyuu 1–6', min: 1, max: 6 },
  { id: 'c7-12', label: 'Chuukyuu 7–12', min: 7, max: 12 },
  { id: 'c13-18', label: 'Chuukyuu 13–18', min: 13, max: 18 },
  { id: 'c19-24', label: 'Chuukyuu 19–24', min: 19, max: 24 },
  { id: 'skm-extra', label: 'Fokus Ujian SKM N3' },
];

type SaturdaySectionKey =
  | 'bunpou'
  | 'mojigoi'
  | 'dokkai'
  | 'choukai'
  | 'skm-n3-bunpou'
  | 'chuukyuu-dokkai';

const SATURDAY_SECTIONS: {
  id: SaturdaySectionKey;
  weekLabel: string;
  title: string;
  desc: string;
  targetCount: number;
  durationMin: number;
}[] = [
  {
    id: 'bunpou',
    weekLabel: 'Pekan 1 · A1–A2',
    title: 'Seksi Bunpou & Kaiwa (Minna I–II)',
    desc: 'Pola kalimat Minna I–II, partikel, konjugasi, dan ekspresi percakapan kerja.',
    targetCount: 25,
    durationMin: 30,
  },
  {
    id: 'mojigoi',
    weekLabel: 'Pekan 2 · A2',
    title: 'Seksi Moji & Goi (Kanji & Kosakata)',
    desc: 'Pembacaan kanji, pemilihan kosakata dalam konteks nyata, dan pemahaman istilah.',
    targetCount: 25,
    durationMin: 30,
  },
  {
    id: 'dokkai',
    weekLabel: 'Pekan 3 · A2',
    title: 'Seksi Dokkai (Pemahaman Bacaan)',
    desc: 'Memo kantor, jadwal shift, email, serta pengumuman fasilitas kerja dan asrama.',
    targetCount: 20,
    durationMin: 30,
  },
  {
    id: 'choukai',
    weekLabel: 'Pekan 4 · A2',
    title: 'Seksi Choukai (Mendengarkan)',
    desc: 'Dialog kasir/klinik, instruksi atasan, dan pengumuman stasiun dengan audio TTS.',
    targetCount: 20,
    durationMin: 30,
  },
  {
    id: 'skm-n3-bunpou',
    weekLabel: 'Pekan 5 · N3',
    title: 'Seksi SKM N3 Bunpou (Pilih & Bintang ★)',
    desc: 'Soal bergaya ujian Shin Kanzen Master N3 (Mondai 1 & Mondai 2 ★) tanpa mengulang teori Chuukyuu.',
    targetCount: 25,
    durationMin: 30,
  },
  {
    id: 'chuukyuu-dokkai',
    weekLabel: 'Pekan 6 · N3',
    title: 'Seksi Konteks Bacaan Chuukyuu N3',
    desc: 'Penerapan pola kalimat N3 di dalam wacana konteks Chuukyuu Bab 1–24 + SKM Mondai 3.',
    targetCount: 24,
    durationMin: 30,
  },
];

interface UnifiedTestQuestion {
  id: string;
  grammarId?: string;
  curriculum?: 'minna' | 'chuukyuu-skm';
  minnaChapter?: number;
  chuukyuuChapter?: number;
  skmExamStyle?: 'grammar-choice' | 'star-sort' | 'text-grammar';
  patternLabel: string;
  category: string;
  promptBefore?: string;
  promptAfter?: string;
  stemJp?: string;
  reading?: string;
  translationId: string;
  passageJp?: string;
  noticeBox?: { title: string; lines: string[] };
  audioScript?: { speaker: 'A' | 'B' | 'Narration'; jp: string }[];
  options: { label: string; en?: string }[];
  correctIndex: number;
  explanation: string;
  ttsSentence: string;
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function grammarExerciseToQuestion(
  g: GrammarItem,
  ex: GrammarItem['exercises'][number],
  attachReadingContext = false
): UnifiedTestQuestion {
  const answer = ex.options[ex.correctIndex] ?? '';
  const isN3 = g.curriculum === 'chuukyuu-skm';
  const patternLabel = isN3
    ? g.chuukyuuChapter
      ? `Chuukyuu Bab ${g.chuukyuuChapter} · ${g.pattern}`
      : `${g.skmUnit ?? 'SKM N3'} · ${g.pattern}`
    : `Bab ${g.minnaChapter ?? '?'} · ${g.pattern}`;

  const category = isN3
    ? g.chuukyuuChapter
      ? `Chuukyuu Bab ${g.chuukyuuChapter}`
      : (g.skmUnit ?? 'SKM N3')
    : `Bab ${g.minnaChapter ?? '?'}`;

  const shouldAttachPassage =
    Boolean(g.readingContextJp) &&
    (attachReadingContext || ex.skmExamStyle === 'text-grammar');

  return {
    id: ex.id,
    grammarId: g.id,
    curriculum: g.curriculum,
    minnaChapter: g.minnaChapter,
    chuukyuuChapter: g.chuukyuuChapter,
    skmExamStyle: ex.skmExamStyle,
    patternLabel,
    category,
    promptBefore: ex.promptBefore,
    promptAfter: ex.promptAfter,
    reading: ex.promptReading,
    translationId: ex.promptEn,
    passageJp: shouldAttachPassage ? g.readingContextJp : undefined,
    options: ex.options.map((opt) => ({ label: opt })),
    correctIndex: ex.correctIndex,
    explanation: ex.explanation,
    ttsSentence:
      ex.skmExamStyle === 'star-sort'
        ? `${ex.promptBefore}${ex.options.join(' ')}${ex.promptAfter}`
        : `${ex.promptBefore}${answer}${ex.promptAfter}`,
  };
}

function tryoutToUnifiedQuestion(
  q: TryoutQuestion,
  fallbackCategory?: string
): UnifiedTestQuestion {
  const answer = q.options[q.correctIndex]?.jp ?? '';
  const filledStem = q.stemJp.includes('（　）')
    ? q.stemJp.replace('（　）', answer)
    : q.stemJp;

  const topic = q.topicLabel ?? q.section;
  // Attempt to extract chapter number if topic starts with "Bab "
  const chMatch = topic.match(/Bab\s+(\d+)/);
  const minnaChapter = chMatch ? Number(chMatch[1]) : undefined;

  return {
    id: q.id,
    minnaChapter,
    patternLabel: topic,
    category: fallbackCategory ?? topic,
    stemJp: q.stemJp,
    translationId: q.promptInstruction,
    passageJp: q.passageJp,
    noticeBox: q.noticeBox,
    audioScript: q.audioDialogue,
    options: q.options.map((o) => ({ label: o.jp, en: o.en })),
    correctIndex: q.correctIndex,
    explanation: q.takeaway ? `${q.explanation} (${q.takeaway})` : q.explanation,
    ttsSentence: q.audioDialogue
      ? q.audioDialogue.map((t) => t.jp).join(' ')
      : filledStem,
  };
}

function buildDailyPracticeDeck(
  srsMap: Record<string, SRSState>,
  count: number,
  scope: 'srs' | 'book1' | 'book2' | 'skm-n3',
  onlyGrammarIds?: string[]
): UnifiedTestQuestion[] {
  const items: UnifiedTestQuestion[] = [];
  const filteredGrammar = GRAMMAR_DATA.filter((g) => {
    if (onlyGrammarIds?.length) return onlyGrammarIds.includes(g.id);
    if (scope === 'book1') return (g.curriculum ?? 'minna') === 'minna' && (g.minnaBook ?? 1) === 1;
    if (scope === 'book2') return (g.curriculum ?? 'minna') === 'minna' && g.minnaBook === 2;
    if (scope === 'skm-n3') return g.curriculum === 'chuukyuu-skm';
    return true;
  });

  // Sort due items first, then shuffle within same due tier
  const prioritized = [...filteredGrammar].sort((a, b) => {
    const dueA = isDue(srsMap[a.id]) ? 0 : 1;
    const dueB = isDue(srsMap[b.id]) ? 0 : 1;
    if (dueA !== dueB) return dueA - dueB;
    return Math.random() - 0.5;
  });

  for (const g of prioritized) {
    const exs = shuffleArray(g.exercises);
    for (const ex of exs) {
      items.push(grammarExerciseToQuestion(g, ex));
    }
  }

  const half = Math.min(items.length, count);
  return items.slice(0, half);
}

function buildChapterTestDeck(
  minCh: number,
  maxCh: number,
  targetCount: number,
  track: 'minna' | 'chuukyuu' | 'chuukyuu-all' = 'minna'
): UnifiedTestQuestion[] {
  if (track === 'chuukyuu' || track === 'chuukyuu-all') {
    const n3Items = GRAMMAR_DATA.filter((g) => {
      if (g.curriculum !== 'chuukyuu-skm') return false;
      if (track === 'chuukyuu-all') return true;
      return (g.chuukyuuChapter ?? 99) >= minCh && (g.chuukyuuChapter ?? 99) <= maxCh;
    });
    const pool = n3Items.flatMap((g) =>
      g.exercises.map((ex) => grammarExerciseToQuestion(g, ex))
    );
    return shuffleArray(pool).slice(0, Math.min(targetCount, pool.length));
  }

  const chapterItems = GRAMMAR_DATA.filter(
    (g) =>
      (g.curriculum ?? 'minna') === 'minna' &&
      (g.minnaChapter ?? 1) >= minCh &&
      (g.minnaChapter ?? 1) <= maxCh
  );
  const pool: UnifiedTestQuestion[] = [];
  for (const g of chapterItems) {
    for (const ex of g.exercises) {
      pool.push(grammarExerciseToQuestion(g, ex));
    }
  }

  // Enrich Bab 14–25 tests with Minna 1 Pola Kalimat exam questions for extra depth
  if (minCh <= 25 && maxCh >= 14) {
    const extras = TRYOUT_POLA_KALIMAT_QUESTIONS.filter((q) => {
      if (minCh >= 14 && maxCh <= 25) return true;
      const m = (q.topicLabel ?? '').match(/Bab\s+(\d+)/);
      const ch = m ? Number(m[1]) : 14;
      return ch >= minCh && ch <= maxCh;
    }).map((q) => tryoutToUnifiedQuestion(q, q.topicLabel));
    pool.push(...extras);
  }

  return shuffleArray(pool).slice(0, Math.min(targetCount, pool.length));
}

function buildSaturdaySectionDeck(sectionKey: SaturdaySectionKey): UnifiedTestQuestion[] {
  const cfg = SATURDAY_SECTIONS.find((s) => s.id === sectionKey)!;

  if (sectionKey === 'skm-n3-bunpou') {
    const pool = GRAMMAR_DATA.filter((g) => g.curriculum === 'chuukyuu-skm').flatMap((g) =>
      g.exercises
        .filter((ex) => ex.skmExamStyle === 'grammar-choice' || ex.skmExamStyle === 'star-sort')
        .map((ex) => grammarExerciseToQuestion(g, ex))
    );
    return shuffleArray(pool).slice(0, Math.min(cfg.targetCount, pool.length));
  }

  if (sectionKey === 'chuukyuu-dokkai') {
    const n3Items = GRAMMAR_DATA.filter((g) => g.curriculum === 'chuukyuu-skm');
    const textPool = n3Items.flatMap((g) =>
      g.exercises
        .filter((ex) => ex.skmExamStyle === 'text-grammar')
        .map((ex) => grammarExerciseToQuestion(g, ex, true))
    );
    const contextPool = n3Items
      .filter((g) => Boolean(g.readingContextJp))
      .flatMap((g) =>
        g.exercises
          .filter((ex) => ex.skmExamStyle === 'grammar-choice')
          .slice(0, 1)
          .map((ex) => grammarExerciseToQuestion(g, ex, true))
      );
    const mergedMap = new Map<string, UnifiedTestQuestion>();
    for (const q of [...textPool, ...shuffleArray(contextPool)]) {
      if (!mergedMap.has(q.id)) mergedMap.set(q.id, q);
    }
    return Array.from(mergedMap.values()).slice(0, Math.min(cfg.targetCount, mergedMap.size));
  }

  if (sectionKey === 'bunpou') {
    const minnaII = GRAMMAR_DATA.filter(
      (g) => (g.curriculum ?? 'minna') === 'minna' && (g.minnaChapter ?? 1) >= 26
    ).flatMap((g) => g.exercises.map((ex) => grammarExerciseToQuestion(g, ex)));
    const convFromTryouts = TRYOUT_EXAMS.flatMap((ex) =>
      ex.questions
        .filter(
          (q) =>
            q.section === 'Conversation & Expression' &&
            !q.visual &&
            !q.visualOnlyOptions
        )
        .map((q) => tryoutToUnifiedQuestion(q, 'Kaiwa & Bunpou'))
    );
    const minnaI = TRYOUT_POLA_KALIMAT_QUESTIONS.map((q) =>
      tryoutToUnifiedQuestion(q, q.topicLabel)
    );
    const combined = shuffleArray([
      ...shuffleArray(minnaII).slice(0, 10),
      ...shuffleArray(minnaI).slice(0, 8),
      ...shuffleArray(convFromTryouts).slice(0, 10),
    ]);
    return combined.slice(0, cfg.targetCount);
  }

  if (sectionKey === 'mojigoi') {
    const pool = TRYOUT_EXAMS.flatMap((ex) =>
      ex.questions
        .filter(
          (q) =>
            q.section === 'Script & Vocabulary' &&
            !q.visual &&
            !q.visualOnlyOptions
        )
        .map((q) => tryoutToUnifiedQuestion(q, 'Moji & Goi'))
    );
    return shuffleArray(pool).slice(0, Math.min(cfg.targetCount, pool.length));
  }

  if (sectionKey === 'dokkai') {
    const pool = TRYOUT_EXAMS.flatMap((ex) =>
      ex.questions
        .filter(
          (q) =>
            q.section === 'Reading Comprehension' &&
            !q.visual &&
            !q.visualOnlyOptions
        )
        .map((q) => tryoutToUnifiedQuestion(q, 'Dokkai'))
    );
    return shuffleArray(pool).slice(0, Math.min(cfg.targetCount, pool.length));
  }

  // choukai
  const pool = TRYOUT_EXAMS.flatMap((ex) =>
    ex.questions
      .filter(
        (q) =>
          q.section === 'Listening Comprehension' &&
          !q.visual &&
          !q.visualOnlyOptions &&
          q.audioDialogue &&
          q.audioDialogue.length > 0
      )
      .map((q) => tryoutToUnifiedQuestion(q, 'Choukai'))
  );
  return shuffleArray(pool).slice(0, Math.min(cfg.targetCount, pool.length));
}

function formatTimerClock(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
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
  onStartN3SkmTest,
}) => {
  const [mode, setMode] = useState<GrammarSubMode>(initialMode);
  const { speak, speakDialogue, stop: stopAudio, isSpeaking, activeKey } = useJapaneseAudio();
  const t = UI_TEXT[lang].grammar;

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  // ========== REFERENCE MODE STATE ==========
  const [bookFilter, setBookFilter] = useState<'all' | 1 | 2 | 'n3'>('all');
  const [blockFilter, setBlockFilter] = useState<ChapterBlockId>('all');
  const [catFilter, setCatFilter] = useState<'All' | GrammarCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGrammarId, setSelectedGrammarId] = useState<string>(
    initialGrammarId ?? GRAMMAR_DATA[0].id
  );
  const [inlineExerciseIdx, setInlineExerciseIdx] = useState(0);
  const [inlineCheckAnswer, setInlineCheckAnswer] = useState<Record<string, number>>({});

  useEffect(() => {
    if (focusNonce > 0) {
      setBookFilter('all');
      setBlockFilter('all');
      setCatFilter('All');
      setSearchQuery('');
      if (initialGrammarId) {
        setSelectedGrammarId(initialGrammarId);
        setInlineExerciseIdx(0);
      }
    }
  }, [focusNonce, initialGrammarId]);

  const filteredPatterns = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const minnaBlk = MINNA_BLOCKS.find((b) => b.id === blockFilter);
    const n3Blk = N3_BLOCKS.find((b) => b.id === blockFilter);

    return GRAMMAR_DATA.filter((g) => {
      const isN3 = g.curriculum === 'chuukyuu-skm';
      if (bookFilter === 1 && (isN3 || (g.minnaBook ?? 1) !== 1)) return false;
      if (bookFilter === 2 && (isN3 || g.minnaBook !== 2)) return false;
      if (bookFilter === 'n3' && !isN3) return false;

      if (blockFilter !== 'all') {
        if (blockFilter === 'skm-extra') {
          if (!isN3 || g.sharedWithSkm !== false) return false;
        } else if (n3Blk && n3Blk.min !== undefined && n3Blk.max !== undefined) {
          if (!isN3) return false;
          const ch = g.chuukyuuChapter ?? 99;
          if (ch < n3Blk.min || ch > n3Blk.max) return false;
        } else if (minnaBlk && minnaBlk.id !== 'all') {
          if (isN3) return false;
          const ch = g.minnaChapter ?? 1;
          if (ch < minnaBlk.min || ch > minnaBlk.max) return false;
        }
      }

      if (catFilter !== 'All' && g.category !== catFilter) return false;
      if (q) {
        const chStr = isN3
          ? `chuukyuu bab ${g.chuukyuuChapter ?? ''} ${g.skmUnit ?? ''} n3 skm`
          : `minna bab ${g.minnaChapter ?? ''}`;
        const matches =
          g.pattern.toLowerCase().includes(q) ||
          g.title.toLowerCase().includes(q) ||
          g.explanation.toLowerCase().includes(q) ||
          chStr.toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    });
  }, [bookFilter, blockFilter, catFilter, searchQuery]);

  const activeGrammar =
    GRAMMAR_DATA.find((g) => g.id === selectedGrammarId) ??
    filteredPatterns[0] ??
    GRAMMAR_DATA[0];

  const activeIsN3 = activeGrammar.curriculum === 'chuukyuu-skm';

  const activeChapterMeta = useMemo(
    () =>
      activeIsN3
        ? undefined
        : MINNA_CHAPTERS_META.find((m) => m.chapter === (activeGrammar.minnaChapter ?? 1)),
    [activeGrammar.minnaChapter, activeIsN3]
  );

  const activeChuukyuuMeta = useMemo(
    () =>
      activeIsN3 && activeGrammar.chuukyuuChapter
        ? CHUUKYUU_CHAPTERS_META.find((m) => m.chapter === activeGrammar.chuukyuuChapter)
        : undefined,
    [activeGrammar.chuukyuuChapter, activeIsN3]
  );

  // ========== TEST HUB / ACTIVE RUNNER / REVIEW STATE ==========
  type DrillPhase = 'hub' | 'active' | 'review';
  const [drillPhase, setDrillPhase] = useState<DrillPhase>('hub');

  // Hub selectors
  const [dailyCount, setDailyCount] = useState<15 | 20 | 25>(20);
  const [dailyScope, setDailyScope] = useState<'srs' | 'book1' | 'book2' | 'skm-n3'>('srs');
  const [chapterTestTrack, setChapterTestTrack] = useState<'minna' | 'chuukyuu'>('minna');
  const [customMinCh, setCustomMinCh] = useState<number>(1);
  const [customMaxCh, setCustomMaxCh] = useState<number>(13);
  const [customChuukyuuMin, setCustomChuukyuuMin] = useState<number>(1);
  const [customChuukyuuMax, setCustomChuukyuuMax] = useState<number>(8);
  const [saturdayKey, setSaturdayKey] = useState<SaturdaySectionKey>('bunpou');

  // Active Test State
  const [activeTestMeta, setActiveTestMeta] = useState<{
    title: string;
    sessionMode: SessionRecord['mode'];
    timeLimitSec: number | null;
    kind: 'daily' | 'chapter' | 'saturday';
    retryFn?: () => void;
  } | null>(null);
  const [testQuestions, setTestQuestions] = useState<UnifiedTestQuestion[]>([]);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [testStartedAt, setTestStartedAt] = useState<number>(Date.now());
  const [elapsedSec, setElapsedSec] = useState(0);
  const [completedSession, setCompletedSession] = useState<SessionRecord | null>(null);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong' | 'correct'>('all');
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);

  const reviewSectionRef = useRef<HTMLDivElement | null>(null);

  const beginTestSession = useCallback(
    (opts: {
      title: string;
      sessionMode: SessionRecord['mode'];
      timeLimitSec: number | null;
      kind: 'daily' | 'chapter' | 'saturday';
      questions: UnifiedTestQuestion[];
    }) => {
      if (opts.questions.length === 0) return;
      stopAudio();
      setTestQuestions(opts.questions);
      setQuestionIdx(0);
      setAnswers({});
      setTestStartedAt(Date.now());
      setElapsedSec(0);
      setCompletedSession(null);
      setReviewFilter('all');
      setShowSubmitConfirm(false);
      setActiveTestMeta({
        title: opts.title,
        sessionMode: opts.sessionMode,
        timeLimitSec: opts.timeLimitSec,
        kind: opts.kind,
      });
      setDrillPhase('active');
      onFocusModeChange(true);
    },
    [onFocusModeChange, stopAudio]
  );

  // Trigger direct drill when launched from StudySchedule with specific grammar IDs
  useEffect(() => {
    if (focusNonce > 0 && initialMode === 'drill') {
      setMode('drill');
      if (focusGrammarIds?.length) {
        const deck = buildDailyPracticeDeck(srsMap, 15, 'srs', focusGrammarIds);
        beginTestSession({
          title: 'Latihan Terfokus Jadwal Minna',
          sessionMode: 'grammar-drill',
          timeLimitSec: null,
          kind: 'daily',
          questions: deck,
        });
      } else {
        setDrillPhase('hub');
        onFocusModeChange(false);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusNonce]);

  useEffect(() => {
    if (mode === 'reference') {
      onFocusModeChange(false);
    }
  }, [mode, onFocusModeChange]);

  const finishAndScoreTest = useCallback(() => {
    if (!activeTestMeta || testQuestions.length === 0) return;
    stopAudio();

    const results = testQuestions.map((q, idx) => {
      const chosen = answers[idx];
      const isCorrect = chosen === q.correctIndex;
      if (q.grammarId) {
        onRecordSRS(q.grammarId, 'grammar', isCorrect ? 3 : 1);
      }
      return {
        itemId: q.grammarId ?? q.id,
        category: q.category,
        isCorrect,
      };
    });

    const record = generateSessionRecord({
      mode: activeTestMeta.sessionMode,
      title: activeTestMeta.title,
      startedAt: testStartedAt,
      completedAt: Date.now(),
      results,
      lang,
    });
    onSaveSession(record);
    setCompletedSession(record);
    setReviewFilter(record.missedItemIds.length > 0 ? 'wrong' : 'all');
    setDrillPhase('review');
    onFocusModeChange(false);
  }, [
    activeTestMeta,
    answers,
    lang,
    onFocusModeChange,
    onRecordSRS,
    onSaveSession,
    stopAudio,
    testQuestions,
    testStartedAt,
  ]);

  // Timer tick during active test
  useEffect(() => {
    if (mode !== 'drill' || drillPhase !== 'active') return;
    const id = window.setInterval(() => {
      setElapsedSec((prev) => {
        const next = prev + 1;
        if (activeTestMeta?.timeLimitSec && next >= activeTestMeta.timeLimitSec) {
          window.clearInterval(id);
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeTestMeta?.timeLimitSec, drillPhase, mode]);

  useEffect(() => {
    if (
      drillPhase === 'active' &&
      activeTestMeta?.timeLimitSec &&
      elapsedSec >= activeTestMeta.timeLimitSec
    ) {
      finishAndScoreTest();
    }
  }, [activeTestMeta?.timeLimitSec, drillPhase, elapsedSec, finishAndScoreTest]);

  const handleOpenGrammarRef = (opts: {
    grammarId?: string;
    minnaChapter?: number;
    chuukyuuChapter?: number;
  }) => {
    const match =
      (opts.grammarId ? GRAMMAR_DATA.find((g) => g.id === opts.grammarId) : undefined) ??
      (opts.chuukyuuChapter
        ? GRAMMAR_DATA.find(
            (g) => g.curriculum === 'chuukyuu-skm' && g.chuukyuuChapter === opts.chuukyuuChapter
          )
        : undefined) ??
      (opts.minnaChapter
        ? GRAMMAR_DATA.find(
            (g) => (g.curriculum ?? 'minna') === 'minna' && g.minnaChapter === opts.minnaChapter
          )
        : undefined);
    if (match) {
      setBookFilter(match.curriculum === 'chuukyuu-skm' ? 'n3' : 'all');
      setBlockFilter('all');
      setCatFilter('All');
      setSearchQuery('');
      setSelectedGrammarId(match.id);
      setInlineExerciseIdx(0);
      setMode('reference');
      onFocusModeChange(false);
    }
  };

  const handleStartGrammarQuickDrill = (grammarItem: GrammarItem) => {
    const deck = buildDailyPracticeDeck(srsMap, 15, 'srs', [grammarItem.id]);
    const prefix =
      grammarItem.curriculum === 'chuukyuu-skm'
        ? grammarItem.chuukyuuChapter
          ? `SKM N3 · Chuukyuu Bab ${grammarItem.chuukyuuChapter}`
          : (grammarItem.skmUnit ?? 'SKM N3')
        : `Bab ${grammarItem.minnaChapter ?? '?'}`;
    setMode('drill');
    beginTestSession({
      title: `Latihan Terfokus · ${prefix} (${grammarItem.pattern})`,
      sessionMode: 'grammar-drill',
      timeLimitSec: null,
      kind: 'daily',
      questions: deck,
    });
  };

  const switchMode = (next: GrammarSubMode) => {
    stopAudio();
    setMode(next);
    if (next === 'reference') {
      onFocusModeChange(false);
    } else if (drillPhase !== 'active') {
      setDrillPhase('hub');
      onFocusModeChange(false);
    }
  };

  // Breakdown of mistakes by chapter/pattern in review phase
  const mistakeClusters = useMemo(() => {
    if (drillPhase !== 'review') return [];
    const map = new Map<
      string,
      {
        key: string;
        label: string;
        grammarId?: string;
        minnaChapter?: number;
        chuukyuuChapter?: number;
        wrong: number;
        total: number;
      }
    >();
    testQuestions.forEach((q, idx) => {
      const isN3 = q.curriculum === 'chuukyuu-skm';
      const k = isN3
        ? q.chuukyuuChapter
          ? `chuukyuu-${q.chuukyuuChapter}`
          : `skm-${q.grammarId ?? q.category}`
        : q.minnaChapter
          ? `bab-${q.minnaChapter}`
          : q.category;
      const label = isN3
        ? q.chuukyuuChapter
          ? `Chuukyuu Bab ${q.chuukyuuChapter} · ${
              CHUUKYUU_CHAPTERS_META.find((m) => m.chapter === q.chuukyuuChapter)?.title ??
              q.patternLabel
            }`
          : q.patternLabel
        : q.minnaChapter
          ? `Bab ${q.minnaChapter} · ${
              MINNA_CHAPTERS_META.find((m) => m.chapter === q.minnaChapter)?.title ?? q.patternLabel
            }`
          : q.category;
      const entry = map.get(k) ?? {
        key: k,
        label,
        grammarId: q.grammarId,
        minnaChapter: isN3 ? undefined : q.minnaChapter,
        chuukyuuChapter: q.chuukyuuChapter,
        wrong: 0,
        total: 0,
      };
      entry.total += 1;
      if (answers[idx] !== q.correctIndex) entry.wrong += 1;
      map.set(k, entry);
    });
    return Array.from(map.values())
      .filter((c) => c.wrong > 0)
      .sort((a, b) => b.wrong - a.wrong);
  }, [answers, drillPhase, testQuestions]);

  const currentQuestion = testQuestions[questionIdx];
  const answeredCount = Object.keys(answers).length;
  const totalQuestions = testQuestions.length;

  const wrongCount = useMemo(
    () =>
      testQuestions.reduce(
        (acc, q, idx) => (answers[idx] !== q.correctIndex ? acc + 1 : acc),
        0
      ),
    [answers, testQuestions]
  );
  const correctCount = totalQuestions - wrongCount;

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
      {/* Header & Mode Switch */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-4 dark:border-zinc-800">
        <div>
          <h1 className="font-display text-2xl font-bold text-stone-900 dark:text-zinc-100">
            {lang === 'id'
              ? 'Tata Bahasa Minna (1–50) & Chuukyuu + SKM N3 (24 Bab)'
              : t.title}
          </h1>
          <p className="mt-1 text-xs text-stone-500 dark:text-zinc-400">
            {lang === 'id'
              ? `Minna I–II (50 Bab) + Chuukyuu & Shin Kanzen Master N3 (24 Bab) · ${GRAMMAR_DATA.length} pola · ${GRAMMAR_DATA.reduce(
                  (s, g) => s + g.exercises.length,
                  0
                )} soal latihan`
              : t.subtitle(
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
              {lang === 'id' ? 'Materi Minna & Chuukyuu N3' : t.tabRef}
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
              {lang === 'id' ? 'Tes SKM N3 & Analisis' : t.tabDrill}
            </button>
          </div>

          {mode === 'reference' && onStartN3SkmTest && (bookFilter === 'n3' || activeIsN3) && (
            <button
              type="button"
              onClick={onStartN3SkmTest}
              className="rounded-lg bg-indigo-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-800 transition-colors whitespace-nowrap shrink-0 dark:bg-indigo-600 dark:hover:bg-indigo-500"
            >
              {lang === 'id' ? 'Mock Test N3 SKM (50 Soal · 60m)' : 'N3 SKM Mock (50Q · 60m)'}
            </button>
          )}

          {mode === 'reference' && onStartPolaKalimatTest && bookFilter !== 'n3' && !activeIsN3 && (
            <button
              type="button"
              onClick={onStartPolaKalimatTest}
              className="rounded-lg bg-indigo-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-800 transition-colors whitespace-nowrap shrink-0 dark:bg-indigo-600 dark:hover:bg-indigo-500"
            >
              {lang === 'id' ? 'Mock Test Minna 1 (50 Soal · 60m)' : 'Pattern Test (50Q · 60m)'}
            </button>
          )}

          {mode === 'drill' && drillPhase === 'active' && (
            <button
              type="button"
              onClick={() => {
                stopAudio();
                setDrillPhase('hub');
                onFocusModeChange(false);
              }}
              className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 whitespace-nowrap shrink-0 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              {t.exitFocus}
            </button>
          )}
        </div>
      </div>

      {/* ===================================================================== */}
      {/* MODE 1: MINNA (BAB 1-50) & CHUUKYUU + SKM N3 (24 BAB) REFERENCE */}
      {/* ===================================================================== */}
      {mode === 'reference' && (
        <div className="space-y-5">
          {/* Book, Chapter Block, Search & Category Controls */}
          <div className="space-y-3 rounded-xl border border-stone-200 bg-white p-4 dark:border-zinc-800 dark:bg-[#14171E]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              {/* Book / Curriculum Switcher */}
              <div className="flex flex-wrap items-center gap-1 rounded-lg bg-stone-200/70 p-1 dark:bg-zinc-900">
                {(
                  [
                    { id: 'all', label: 'Semua Materi' },
                    { id: 1, label: 'Minna I (1–25 · A1)' },
                    { id: 2, label: 'Minna II (26–50 · A2)' },
                    { id: 'n3', label: 'Chuukyuu & SKM N3 (24 Bab)' },
                  ] as const
                ).map((b) => (
                  <button
                    key={String(b.id)}
                    type="button"
                    onClick={() => {
                      setBookFilter(b.id);
                      setBlockFilter('all');
                    }}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      bookFilter === b.id
                        ? 'bg-white text-stone-900 shadow-xs dark:bg-zinc-800 dark:text-white'
                        : 'text-stone-600 hover:text-stone-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>

              {/* Search Input */}
              <div className="relative w-full sm:w-64">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-stone-400"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari bab, Chuukyuu, SKM, pola..."
                  className="w-full rounded-lg border border-stone-200 bg-[#FAF9F6] py-1.5 pl-8 pr-3 text-xs text-stone-900 placeholder:text-stone-400 focus:border-indigo-600 focus:outline-none dark:border-zinc-700 dark:bg-[#10131A] dark:text-zinc-100"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-3 dark:border-zinc-800/80">
              {/* Chapter Block Filter */}
              <div className="flex flex-wrap items-center gap-1 rounded-lg bg-stone-100 p-1 dark:bg-zinc-900/70">
                {(bookFilter === 'n3' ? N3_BLOCKS : MINNA_BLOCKS).map((blk) => (
                  <button
                    key={blk.id}
                    type="button"
                    onClick={() => {
                      setBlockFilter(blk.id);
                      if (bookFilter !== 'n3') {
                        if (blk.id === '1-13' || blk.id === '14-25') setBookFilter(1);
                        else if (blk.id === '26-38' || blk.id === '39-50') setBookFilter(2);
                      }
                    }}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      blockFilter === blk.id
                        ? 'bg-white text-stone-900 shadow-xs dark:bg-zinc-800 dark:text-white'
                        : 'text-stone-600 hover:text-stone-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                    }`}
                  >
                    {blk.label}
                  </button>
                ))}
              </div>

              {/* Category Select */}
              <select
                aria-label="Filter fungsi tata bahasa"
                value={catFilter}
                onChange={(e) => setCatFilter(e.target.value as 'All' | GrammarCategory)}
                className="rounded-lg border border-stone-200 bg-[#FAF9F6] px-2.5 py-1.5 text-xs font-medium text-stone-700 focus:border-indigo-600 focus:outline-none dark:border-zinc-700 dark:bg-[#10131A] dark:text-zinc-200"
              >
                {GRAMMAR_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === 'All'
                      ? 'Semua Fungsi Tata Bahasa'
                      : localizeGrammarCategory(cat, lang)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Chuukyuu & Shin Kanzen Master N3 Study Method Banner */}
          {(bookFilter === 'n3' || activeIsN3) && (
            <div className="grid gap-3 rounded-xl border border-indigo-200/80 bg-indigo-50/50 p-4 sm:grid-cols-3 dark:border-indigo-900/50 dark:bg-indigo-950/20">
              {CHUUKYUU_SKM_WORKFLOW.map((item) => (
                <div
                  key={item.step}
                  className="rounded-lg border border-indigo-100 bg-white/90 p-3 dark:border-indigo-900/40 dark:bg-[#14171E]"
                >
                  <div className="text-[11px] font-bold text-indigo-700 dark:text-indigo-400">
                    {item.step}
                  </div>
                  <div className="mt-0.5 text-xs font-semibold text-stone-900 dark:text-zinc-100">
                    {item.role}
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-stone-600 dark:text-zinc-400">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="grid gap-6 lg:grid-cols-12 items-start">
            {/* Chronological Sidebar */}
            <div className="lg:col-span-4 divide-y divide-stone-200 overflow-hidden rounded-xl border border-stone-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-[#14171E] max-h-[760px] overflow-y-auto">
              {filteredPatterns.length === 0 ? (
                <div className="p-6 text-center text-xs text-stone-500 dark:text-zinc-400">
                  Tidak ada pola yang cocok dengan filter. Coba ubah blok bab atau kata kunci.
                </div>
              ) : (
                filteredPatterns.map((g) => {
                  const isSelected = activeGrammar.id === g.id;
                  const tier = getMasteryTier(srsMap[g.id]);
                  const isN3 = g.curriculum === 'chuukyuu-skm';
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => {
                        setSelectedGrammarId(g.id);
                        setInlineExerciseIdx(0);
                      }}
                      className={`flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors ${
                        isSelected
                          ? 'bg-indigo-50/80 dark:bg-indigo-950/35'
                          : 'hover:bg-stone-50 dark:hover:bg-zinc-800/40'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5 font-mono-num text-[11px] font-semibold text-indigo-700 dark:text-indigo-400">
                          <span>
                            {isN3
                              ? g.chuukyuuChapter
                                ? `Chuukyuu Bab ${g.chuukyuuChapter} · N3`
                                : 'SKM N3 · Fokus Ujian'
                              : `Bab ${g.minnaChapter ?? '?'} · Minna ${g.minnaBook === 2 ? 'II' : 'I'}`}
                          </span>
                          {isN3 && (
                            <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-medium text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-300">
                              {g.sharedWithSkm ? 'SKM + Chuukyuu' : 'Khusus SKM'}
                            </span>
                          )}
                        </div>
                        <div className="font-jp mt-0.5 text-sm font-bold text-stone-900 dark:text-zinc-100">
                          {g.pattern}
                        </div>
                        <div className="truncate text-xs text-stone-600 dark:text-zinc-400">
                          {g.title}
                        </div>
                      </div>
                      <span className="font-mono-num shrink-0 text-[11px] text-stone-500 dark:text-zinc-400">
                        {localizeMasteryTier(tier, lang)}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Pattern Detail Lesson */}
            <div className="lg:col-span-8 space-y-6 rounded-xl border border-stone-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-[#14171E]">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-100 pb-5 dark:border-zinc-800">
                <div className="min-w-0">
                  <p className="font-mono-num text-xs text-stone-500 dark:text-zinc-400">
                    {activeIsN3
                      ? `${
                          activeGrammar.chuukyuuChapter
                            ? `Chuukyuu Bab ${activeGrammar.chuukyuuChapter}`
                            : 'Shin Kanzen Master N3'
                        } (${activeGrammar.level ?? 'N3'}) · ${localizeGrammarCategory(
                          activeGrammar.category,
                          lang
                        )} · ${formatRelativeDue(srsMap[activeGrammar.id], Date.now(), lang)}`
                      : `Minna no Nihongo ${activeGrammar.minnaBook === 2 ? 'II' : 'I'} · Bab ${
                          activeGrammar.minnaChapter ?? '?'
                        } (${activeGrammar.level ?? 'A2'}) · ${localizeGrammarCategory(
                          activeGrammar.category,
                          lang
                        )} · ${formatRelativeDue(srsMap[activeGrammar.id], Date.now(), lang)}`}
                  </p>
                  {activeChapterMeta && (
                    <p className="mt-1 text-xs font-medium text-indigo-700 dark:text-indigo-400">
                      Topik Bab {activeChapterMeta.chapter}: {activeChapterMeta.title}
                    </p>
                  )}
                  {activeIsN3 && (
                    <p className="mt-1 text-xs font-medium text-indigo-700 dark:text-indigo-400">
                      {activeChuukyuuMeta
                        ? `Chuukyuu Bab ${activeChuukyuuMeta.chapter}: ${activeChuukyuuMeta.title} · Padanan: ${activeChuukyuuMeta.skmUnit}`
                        : activeGrammar.skmUnit ?? 'Shin Kanzen Master N3 · Fokus Ujian'}
                    </p>
                  )}
                  <h2 className="font-jp mt-2 text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white">
                    {activeGrammar.pattern}
                  </h2>
                  <p className="mt-1 text-base font-medium text-stone-700 dark:text-zinc-300">
                    {activeGrammar.title}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(activeGrammar.id)}
                    aria-pressed={bookmarks.includes(activeGrammar.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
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
                    onClick={() => handleStartGrammarQuickDrill(activeGrammar)}
                    className="rounded-lg bg-indigo-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-800 whitespace-nowrap shrink-0 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                  >
                    {activeIsN3
                      ? 'Latih Soal SKM N3'
                      : `Latih Bab ${activeGrammar.minnaChapter ?? ''}`}
                  </button>
                </div>
              </div>

              {/* Anti-duplication guide note for shared Chuukyuu & SKM N3 items */}
              {activeIsN3 && (
                <div className="rounded-lg border border-indigo-200 bg-indigo-50/60 px-4 py-3 text-xs leading-relaxed text-indigo-950 dark:border-indigo-900/50 dark:bg-indigo-950/25 dark:text-indigo-200">
                  {activeGrammar.sharedWithSkm ? (
                    <span>
                      <strong className="font-semibold">
                        Anti-Duplikasi (Sesi 1 → Sesi 3):{' '}
                      </strong>
                      Pola ini juga muncul di <em>{activeGrammar.skmUnit}</em>. Pelajari penjelasan
                      &amp; bacaan konteksnya cukup sekali di Chuukyuu ini, lalu langsung uji
                      kemampuan dengan soal gaya ujian SKM di Sesi 3 atau Tes Sabtu.
                    </span>
                  ) : (
                    <span>
                      <strong className="font-semibold">Khusus Latihan Ujian SKM N3: </strong>
                      Unit ini menekankan perbedaan ungkapan mirip &amp; trik soal JLPT N3 pada{' '}
                      <em>{activeGrammar.skmUnit}</em>.
                    </span>
                  )}
                </div>
              )}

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

              {/* Sesi 1 Chuukyuu Reading-in-Context Box */}
              {activeGrammar.readingContextJp && (
                <div className="space-y-2.5 rounded-xl border border-stone-200 bg-[#FAF9F6] p-4 dark:border-zinc-800 dark:bg-[#10131A]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-indigo-700 dark:text-indigo-400">
                      Sesi 1 · Konteks Bacaan Chuukyuu (Bab {activeGrammar.chuukyuuChapter ?? '?'})
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        speak(activeGrammar.readingContextJp!, `g-ctx-${activeGrammar.id}`)
                      }
                      className="inline-flex items-center gap-1 text-xs font-medium text-indigo-700 hover:underline dark:text-indigo-400"
                    >
                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {t.listen}
                    </button>
                  </div>
                  <p className="font-jp text-sm leading-relaxed text-stone-900 dark:text-zinc-100">
                    {activeGrammar.readingContextJp}
                  </p>
                  {showFurigana && activeGrammar.readingContextReading && (
                    <p className="font-jp text-xs leading-relaxed text-stone-500 dark:text-zinc-400">
                      {activeGrammar.readingContextReading}
                    </p>
                  )}
                  {activeGrammar.readingContextId && (
                    <p className="border-t border-stone-200/80 pt-2 text-xs leading-relaxed text-stone-600 dark:border-zinc-800 dark:text-zinc-400">
                      {activeGrammar.readingContextId}
                    </p>
                  )}
                </div>
              )}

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

              {/* Multi-question Inline Practice Check */}
              {activeGrammar.exercises.length > 0 && (
                <div className="space-y-3 border-t border-stone-100 pt-5 dark:border-zinc-800">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-stone-900 dark:text-zinc-100">
                      {activeIsN3 ? 'Sesi 3 · Latihan Soal Gaya SKM N3' : t.quickCheck}
                    </h3>
                    {activeGrammar.exercises.length > 1 && (
                      <div className="flex items-center gap-1">
                        {activeGrammar.exercises.map((ex, idx) => (
                          <button
                            key={ex.id}
                            type="button"
                            onClick={() => setInlineExerciseIdx(idx)}
                            className={`font-mono-num rounded px-2 py-0.5 text-xs font-medium transition-colors ${
                              inlineExerciseIdx === idx
                                ? 'bg-indigo-700 text-white dark:bg-indigo-600'
                                : 'bg-stone-100 text-stone-600 hover:bg-stone-200 dark:bg-zinc-800 dark:text-zinc-300'
                            }`}
                          >
                            Soal {idx + 1}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  {(() => {
                    const safeIdx = Math.min(
                      inlineExerciseIdx,
                      activeGrammar.exercises.length - 1
                    );
                    const ex = activeGrammar.exercises[safeIdx];
                    const chosen = inlineCheckAnswer[ex.id];
                    const isAnswered = chosen !== undefined;
                    const isStarSort = ex.skmExamStyle === 'star-sort';
                    return (
                      <div className="rounded-lg border border-stone-200 p-4 dark:border-zinc-800">
                        {ex.skmExamStyle && (
                          <div className="mb-2 text-[11px] font-semibold text-indigo-700 dark:text-indigo-400">
                            {isStarSort
                              ? 'Format SKM N3 · Susun Kalimat Bintang ★ (Pilih posisi ★)'
                              : ex.skmExamStyle === 'text-grammar'
                                ? 'Format SKM N3 · Tata Bahasa dalam Wacana'
                                : 'Format SKM N3 · Pilih Pola Tepat'}
                          </div>
                        )}
                        <p className="font-jp text-sm font-medium text-stone-900 dark:text-zinc-100">
                          {ex.promptBefore}
                          <span className="mx-1 inline-block border-b-2 border-indigo-600 px-3 font-semibold text-indigo-700 dark:text-indigo-400">
                            {isAnswered ? ex.options[chosen] : isStarSort ? '★' : '＿＿＿'}
                          </span>
                          {ex.promptAfter}
                        </p>
                        {showFurigana && (
                          <p className="font-jp mt-1 text-xs text-stone-500 dark:text-zinc-400">
                            {ex.promptReading}
                          </p>
                        )}
                        <p className="mt-1 text-xs text-stone-600 dark:text-zinc-400">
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
                          <p className="mt-3 text-xs leading-relaxed text-stone-700 dark:text-zinc-300">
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

      {/* ===================================================================== */}
      {/* MODE 2A: OPTIMAL PRACTICE & TEST HUB */}
      {/* ===================================================================== */}
      {mode === 'drill' && drillPhase === 'hub' && (
        <div className="space-y-6">
          {/* Core Principle & Optimal Schedule Table */}
          <section className="rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E]">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-100 pb-4 dark:border-zinc-800">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                  Prinsip Latihan Efektif
                </p>
                <h2 className="mt-1 font-display text-lg font-bold text-stone-900 dark:text-zinc-100">
                  Kualitas analisis kesalahan lebih penting daripada jumlah soal
                </h2>
                <p className="mt-1 max-w-3xl text-sm text-stone-600 dark:text-zinc-300">
                  Mengerjakan 15–30 soal dan membedah setiap jawaban yang salah jauh lebih efektif
                  daripada mengerjakan 100 soal tanpa review. Setiap tes di bawah otomatis membuka{' '}
                  <span className="font-semibold text-stone-900 dark:text-zinc-100">
                    Diagnosis Bab &amp; Pembahasan Lengkap
                  </span>{' '}
                  begitu selesai.
                </p>
              </div>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[540px] text-left text-xs">
                <thead>
                  <tr className="border-b border-stone-200 text-stone-500 dark:border-zinc-800 dark:text-zinc-400">
                    <th className="py-2 pr-4 font-semibold">Jenis latihan</th>
                    <th className="py-2 pr-4 font-semibold">Frekuensi</th>
                    <th className="py-2 pr-4 font-semibold">Jumlah soal</th>
                    <th className="py-2 font-semibold">Fokus evaluasi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 dark:divide-zinc-800/80">
                  {OPTIMAL_PRACTICE_GUIDE.map((row) => (
                    <tr key={row.type}>
                      <td className="py-2.5 pr-4 font-semibold text-stone-900 dark:text-zinc-100">
                        {row.type}
                      </td>
                      <td className="py-2.5 pr-4 text-stone-700 dark:text-zinc-300">
                        {row.frequency}
                      </td>
                      <td className="font-mono-num py-2.5 pr-4 font-semibold text-indigo-700 dark:text-indigo-400">
                        {row.count}
                      </td>
                      <td className="py-2.5 text-stone-600 dark:text-zinc-400">{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 4 Interactive Test Launchers */}
          <div className="grid gap-5 md:grid-cols-2">
            {/* Card 1: Latihan Harian (15-25 soal) */}
            <article className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E]">
              <div className="space-y-4">
                <div>
                  <p className="font-mono-num text-xs text-stone-500 dark:text-zinc-400">
                    Senin–Kamis · 15–25 soal · Tanpa batas waktu
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-stone-900 dark:text-zinc-100">
                    1. Latihan Harian (Per Sesi)
                  </h3>
                  <p className="mt-1 text-sm text-stone-600 dark:text-zinc-300">
                    Memprioritaskan pola yang paling sering salah dan jadwal ulang SM-2 agar hafalan
                    konjugasi tetap tajam setiap hari.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div>
                    <span className="block text-xs font-medium text-stone-600 dark:text-zinc-400">
                      Jumlah soal
                    </span>
                    <div className="mt-1.5 flex items-center gap-1.5 rounded-lg bg-stone-100 p-1 dark:bg-zinc-900">
                      {([15, 20, 25] as const).map((cnt) => (
                        <button
                          key={cnt}
                          type="button"
                          onClick={() => setDailyCount(cnt)}
                          className={`flex-1 rounded-md py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                            dailyCount === cnt
                              ? 'bg-white text-stone-900 shadow-xs dark:bg-zinc-800 dark:text-white'
                              : 'text-stone-600 hover:text-stone-900 dark:text-zinc-400'
                          }`}
                        >
                          {cnt} Soal
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-medium text-stone-600 dark:text-zinc-400">
                      Cakupan materi
                    </span>
                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5 rounded-lg bg-stone-100 p-1 dark:bg-zinc-900">
                      {(
                        [
                          { id: 'srs', label: 'Semua (Prioritas SRS)' },
                          { id: 'book1', label: 'Minna I (1–25)' },
                          { id: 'book2', label: 'Minna II (26–50)' },
                          { id: 'skm-n3', label: 'Sesi 3: SKM N3 (24 Bab)' },
                        ] as const
                      ).map((sc) => (
                        <button
                          key={sc.id}
                          type="button"
                          onClick={() => setDailyScope(sc.id)}
                          className={`flex-1 rounded-md px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                            dailyScope === sc.id
                              ? 'bg-white text-stone-900 shadow-xs dark:bg-zinc-800 dark:text-white'
                              : 'text-stone-600 hover:text-stone-900 dark:text-zinc-400'
                          }`}
                        >
                          {sc.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  const deck = buildDailyPracticeDeck(srsMap, dailyCount, dailyScope);
                  const scopeLabel =
                    dailyScope === 'skm-n3' ? 'SKM N3 (Sesi 3)' : 'Tata Bahasa';
                  beginTestSession({
                    title: `Latihan Harian ${scopeLabel} (${deck.length} Soal)`,
                    sessionMode: 'grammar-drill',
                    timeLimitSec: null,
                    kind: 'daily',
                    questions: deck,
                  });
                }}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-indigo-800 transition-colors dark:bg-indigo-600 dark:hover:bg-indigo-500"
              >
                <span>Mulai Latihan Harian ({dailyCount} Soal)</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </article>

            {/* Card 2: Tes Bab Fase Minna & Chuukyuu (20-30 soal) */}
            <article className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E]">
              <div className="space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-mono-num text-xs text-stone-500 dark:text-zinc-400">
                      Tiap akhir bab / blok · 20–30 soal · Wajib bahas tuntas
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-stone-900 dark:text-zinc-100">
                      2. Tes Bab (Minna &amp; Chuukyuu N3)
                    </h3>
                  </div>

                  <div className="flex items-center gap-1 rounded-lg bg-stone-100 p-1 dark:bg-zinc-900">
                    {(
                      [
                        { id: 'minna', label: 'Minna (1–50)' },
                        { id: 'chuukyuu', label: 'Chuukyuu N3 (1–24)' },
                      ] as const
                    ).map((tr) => (
                      <button
                        key={tr.id}
                        type="button"
                        onClick={() => setChapterTestTrack(tr.id)}
                        className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          chapterTestTrack === tr.id
                            ? 'bg-white text-stone-900 shadow-xs dark:bg-zinc-800 dark:text-white'
                            : 'text-stone-600 hover:text-stone-900 dark:text-zinc-400'
                        }`}
                      >
                        {tr.label}
                      </button>
                    ))}
                  </div>
                </div>

                {chapterTestTrack === 'minna' ? (
                  <>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { label: 'Tes Bab 1–13', sub: '25 Soal · N5 Dasar', min: 1, max: 13, count: 25 },
                        { label: 'Tes Bab 14–25', sub: '30 Soal · Minna I Inti', min: 14, max: 25, count: 30 },
                        { label: 'Tes Bab 26–38', sub: '25 Soal · Minna II Awal', min: 26, max: 38, count: 25 },
                        { label: 'Tes Bab 39–50', sub: '25 Soal · Minna II Akhir', min: 39, max: 50, count: 25 },
                      ].map((preset) => (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => {
                            const deck = buildChapterTestDeck(preset.min, preset.max, preset.count, 'minna');
                            beginTestSession({
                              title: `${preset.label} (${deck.length} Soal)`,
                              sessionMode: 'grammar-chapter-test',
                              timeLimitSec: null,
                              kind: 'chapter',
                              questions: deck,
                            });
                          }}
                          className="rounded-lg border border-stone-200 bg-[#FAF9F6] p-3 text-left transition-colors hover:border-indigo-500 hover:bg-indigo-50/40 dark:border-zinc-800 dark:bg-[#10131A] dark:hover:border-indigo-500"
                        >
                          <div className="text-xs font-bold text-stone-900 dark:text-zinc-100">
                            {preset.label}
                          </div>
                          <div className="font-mono-num mt-0.5 text-[11px] text-stone-500 dark:text-zinc-400">
                            {preset.sub}
                          </div>
                        </button>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-stone-200/80 bg-[#FAF9F6] p-3 dark:border-zinc-800 dark:bg-[#10131A]">
                      <div className="flex items-center gap-2 text-xs text-stone-700 dark:text-zinc-300">
                        <span>Rentang Minna:</span>
                        <select
                          aria-label="Bab awal"
                          value={customMinCh}
                          onChange={(e) => {
                            const v = Number(e.target.value);
                            setCustomMinCh(v);
                            if (v > customMaxCh) setCustomMaxCh(v);
                          }}
                          className="rounded border border-stone-300 bg-white px-2 py-1 text-xs font-mono-num dark:border-zinc-700 dark:bg-zinc-900"
                        >
                          {MINNA_CHAPTERS_META.map((m) => (
                            <option key={m.chapter} value={m.chapter}>
                              Bab {m.chapter}
                            </option>
                          ))}
                        </select>
                        <span>–</span>
                        <select
                          aria-label="Bab akhir"
                          value={customMaxCh}
                          onChange={(e) => {
                            const v = Number(e.target.value);
                            setCustomMaxCh(Math.max(customMinCh, v));
                          }}
                          className="rounded border border-stone-300 bg-white px-2 py-1 text-xs font-mono-num dark:border-zinc-700 dark:bg-zinc-900"
                        >
                          {MINNA_CHAPTERS_META.filter((m) => m.chapter >= customMinCh).map((m) => (
                            <option key={m.chapter} value={m.chapter}>
                              Bab {m.chapter}
                            </option>
                          ))}
                        </select>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const deck = buildChapterTestDeck(customMinCh, customMaxCh, 20, 'minna');
                          beginTestSession({
                            title: `Tes Bab ${customMinCh}–${customMaxCh} (${deck.length} Soal)`,
                            sessionMode: 'grammar-chapter-test',
                            timeLimitSec: null,
                            kind: 'chapter',
                            questions: deck,
                          });
                        }}
                        className="rounded-md bg-stone-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-stone-800 whitespace-nowrap shrink-0 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                      >
                        Mulai (Maks 20 Soal)
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { label: 'Chuukyuu Bab 1–8', sub: '24 Soal · Waktu & Pandang', min: 1, max: 8, count: 24, track: 'chuukyuu' as const },
                        { label: 'Chuukyuu Bab 9–16', sub: '24 Soal · Syarat & Tendensi', min: 9, max: 16, count: 24, track: 'chuukyuu' as const },
                        { label: 'Chuukyuu Bab 17–24', sub: '24 Soal · Keigo & Kutipan', min: 17, max: 24, count: 24, track: 'chuukyuu' as const },
                        { label: 'Gabungan 24 Bab + SKM', sub: '30 Soal · Campuran N3', min: 1, max: 24, count: 30, track: 'chuukyuu-all' as const },
                      ].map((preset) => (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => {
                            const deck = buildChapterTestDeck(
                              preset.min,
                              preset.max,
                              preset.count,
                              preset.track
                            );
                            beginTestSession({
                              title: `${preset.label} (${deck.length} Soal)`,
                              sessionMode: 'grammar-chapter-test',
                              timeLimitSec: null,
                              kind: 'chapter',
                              questions: deck,
                            });
                          }}
                          className="rounded-lg border border-stone-200 bg-[#FAF9F6] p-3 text-left transition-colors hover:border-indigo-500 hover:bg-indigo-50/40 dark:border-zinc-800 dark:bg-[#10131A] dark:hover:border-indigo-500"
                        >
                          <div className="text-xs font-bold text-stone-900 dark:text-zinc-100">
                            {preset.label}
                          </div>
                          <div className="font-mono-num mt-0.5 text-[11px] text-stone-500 dark:text-zinc-400">
                            {preset.sub}
                          </div>
                        </button>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-stone-200/80 bg-[#FAF9F6] p-3 dark:border-zinc-800 dark:bg-[#10131A]">
                      <div className="flex items-center gap-2 text-xs text-stone-700 dark:text-zinc-300">
                        <span>Chuukyuu:</span>
                        <select
                          aria-label="Chuukyuu bab awal"
                          value={customChuukyuuMin}
                          onChange={(e) => {
                            const v = Number(e.target.value);
                            setCustomChuukyuuMin(v);
                            if (v > customChuukyuuMax) setCustomChuukyuuMax(v);
                          }}
                          className="rounded border border-stone-300 bg-white px-2 py-1 text-xs font-mono-num dark:border-zinc-700 dark:bg-zinc-900"
                        >
                          {CHUUKYUU_CHAPTERS_META.map((m) => (
                            <option key={m.chapter} value={m.chapter}>
                              Bab {m.chapter}
                            </option>
                          ))}
                        </select>
                        <span>–</span>
                        <select
                          aria-label="Chuukyuu bab akhir"
                          value={customChuukyuuMax}
                          onChange={(e) => {
                            const v = Number(e.target.value);
                            setCustomChuukyuuMax(Math.max(customChuukyuuMin, v));
                          }}
                          className="rounded border border-stone-300 bg-white px-2 py-1 text-xs font-mono-num dark:border-zinc-700 dark:bg-zinc-900"
                        >
                          {CHUUKYUU_CHAPTERS_META.filter((m) => m.chapter >= customChuukyuuMin).map(
                            (m) => (
                              <option key={m.chapter} value={m.chapter}>
                                Bab {m.chapter}
                              </option>
                            )
                          )}
                        </select>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const deck = buildChapterTestDeck(
                            customChuukyuuMin,
                            customChuukyuuMax,
                            24,
                            'chuukyuu'
                          );
                          beginTestSession({
                            title: `Tes Chuukyuu Bab ${customChuukyuuMin}–${customChuukyuuMax} (${deck.length} Soal)`,
                            sessionMode: 'grammar-chapter-test',
                            timeLimitSec: null,
                            kind: 'chapter',
                            questions: deck,
                          });
                        }}
                        className="rounded-md bg-stone-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-stone-800 whitespace-nowrap shrink-0 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                      >
                        Mulai Tes SKM N3
                      </button>
                    </div>
                  </>
                )}
              </div>
            </article>

            {/* Card 3: Tes Seksi Sabtu (1 Seksi Penuh Bergantian) */}
            <article className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E]">
              <div className="space-y-4">
                <div>
                  <p className="font-mono-num text-xs text-stone-500 dark:text-zinc-400">
                    Sabtu · 1 seksi penuh bergantian tiap pekan · Timer 30 menit
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-stone-900 dark:text-zinc-100">
                    3. Tes Seksi Penuh (Rotasi Sabtu A2 &amp; N3)
                  </h3>
                  <p className="mt-1 text-sm text-stone-600 dark:text-zinc-300">
                    Latih stamina per satu seksi ujian secara bergantian (seksi JFT A2 maupun
                    seksi Shin Kanzen Master N3 &amp; konteks bacaan Chuukyuu).
                  </p>
                </div>

                <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                  {SATURDAY_SECTIONS.map((sec) => {
                    const active = saturdayKey === sec.id;
                    return (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => setSaturdayKey(sec.id)}
                        className={`flex w-full items-start justify-between gap-3 rounded-lg border p-3 text-left transition-colors ${
                          active
                            ? 'border-indigo-600 bg-indigo-50/70 dark:border-indigo-500 dark:bg-indigo-950/35'
                            : 'border-stone-200 bg-[#FAF9F6] hover:bg-stone-100 dark:border-zinc-800 dark:bg-[#10131A] dark:hover:bg-zinc-800/70'
                        }`}
                      >
                        <div>
                          <div className="text-xs font-bold text-stone-900 dark:text-zinc-100">
                            {sec.weekLabel} · {sec.title}
                          </div>
                          <div className="mt-0.5 text-[11px] text-stone-500 dark:text-zinc-400">
                            {sec.desc}
                          </div>
                        </div>
                        <span className="font-mono-num shrink-0 text-[11px] font-semibold text-indigo-700 dark:text-indigo-400">
                          {sec.targetCount} Soal
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  const cfg = SATURDAY_SECTIONS.find((s) => s.id === saturdayKey)!;
                  const deck = buildSaturdaySectionDeck(saturdayKey);
                  beginTestSession({
                    title: `Tes Seksi Sabtu (${cfg.weekLabel}) · ${cfg.title}`,
                    sessionMode: 'grammar-section-test',
                    timeLimitSec: cfg.durationMin * 60,
                    kind: 'saturday',
                    questions: deck,
                  });
                }}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-stone-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-stone-800 transition-colors dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                <span>
                  Mulai {SATURDAY_SECTIONS.find((s) => s.id === saturdayKey)?.weekLabel} (30 Menit)
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </article>

            {/* Card 4: Mock Test Lengkap (Tiap 4 Pekan) */}
            <article className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E]">
              <div className="space-y-4">
                <div>
                  <p className="font-mono-num text-xs text-stone-500 dark:text-zinc-400">
                    Tiap 4 pekan · 50 soal · 60 menit penuh
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-stone-900 dark:text-zinc-100">
                    4. Mock Test Lengkap (Simulasi 50 Soal)
                  </h3>
                  <p className="mt-1 text-sm text-stone-600 dark:text-zinc-300">
                    Ujian simulasi berwaktu penuh untuk menguji ketahanan konsentrasi serta memetakan
                    akurasi baik untuk level Minna I (A1–A2) maupun gabungan Chuukyuu &amp; SKM N3.
                  </p>
                </div>

                <div className="space-y-2 rounded-lg border border-stone-200 bg-[#FAF9F6] p-4 text-xs dark:border-zinc-800 dark:bg-[#10131A]">
                  <div className="font-semibold text-stone-900 dark:text-zinc-100">
                    Paket Mock Test Tersedia:
                  </div>
                  <ul className="space-y-1.5 text-stone-600 dark:text-zinc-300">
                    <li>• Mock Test N3: Chuukyuu 24 Bab &amp; SKM N3 (50 Soal · Pilih, ★, Wacana · 60m)</li>
                    <li>• Tes Pola Kalimat Minna 1 (50 Soal Bab 14–25 · 60 Menit)</li>
                    <li>• 5 Paket Tryout JFT-Basic A2 CBT (50 Soal 4 Seksi · Skor 0–250)</li>
                  </ul>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {onStartN3SkmTest && (
                  <button
                    type="button"
                    onClick={onStartN3SkmTest}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-indigo-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-indigo-800 transition-colors whitespace-nowrap shrink-0 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                  >
                    <span>Mock Test N3 SKM (50 Soal)</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
                {onStartPolaKalimatTest && (
                  <button
                    type="button"
                    onClick={onStartPolaKalimatTest}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-xs font-semibold text-stone-900 hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
                  >
                    <span>Mock Test Minna 1 (50 Soal)</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </article>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* MODE 2B: ACTIVE TEST RUNNER */}
      {/* ===================================================================== */}
      {mode === 'drill' && drillPhase === 'active' && activeTestMeta && currentQuestion && (
        <div className="mx-auto max-w-3xl space-y-5">
          {/* Top Runner Status Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-white px-4 py-3 text-xs dark:border-zinc-800 dark:bg-[#14171E]">
            <div>
              <div className="font-semibold text-stone-900 dark:text-zinc-100">
                {activeTestMeta.title}
              </div>
              <div className="font-mono-num text-stone-500 dark:text-zinc-400">
                Soal {questionIdx + 1} dari {totalQuestions} · Terjawab {answeredCount}/
                {totalQuestions}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="inline-flex items-center gap-1.5 font-mono-num font-semibold text-stone-800 dark:text-zinc-200">
                <Clock className="h-3.5 w-3.5 text-indigo-700 dark:text-indigo-400" aria-hidden="true" />
                {activeTestMeta.timeLimitSec
                  ? formatTimerClock(Math.max(0, activeTestMeta.timeLimitSec - elapsedSec))
                  : formatTimerClock(elapsedSec)}
              </div>
              <button
                type="button"
                onClick={() => {
                  if (answeredCount < totalQuestions) {
                    setShowSubmitConfirm(true);
                  } else {
                    finishAndScoreTest();
                  }
                }}
                className="rounded-lg bg-indigo-700 px-3.5 py-1.5 font-semibold text-white hover:bg-indigo-800 whitespace-nowrap shrink-0 dark:bg-indigo-600 dark:hover:bg-indigo-500"
              >
                Selesai &amp; Pembahasan
              </button>
            </div>
          </div>

          {showSubmitConfirm && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950 dark:border-amber-700/70 dark:bg-amber-950/40 dark:text-amber-100">
              <span>
                Masih ada{' '}
                <strong className="font-mono-num">{totalQuestions - answeredCount} soal</strong>{' '}
                yang belum dijawab. Yakin ingin mengakhiri tes dan langsung melihat pembahasan?
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowSubmitConfirm(false)}
                  className="rounded-md border border-amber-400 px-3 py-1 font-medium hover:bg-amber-100 dark:border-amber-600 dark:hover:bg-amber-900/50"
                >
                  Lanjut Mengerjakan
                </button>
                <button
                  type="button"
                  onClick={finishAndScoreTest}
                  className="rounded-md bg-amber-700 px-3 py-1 font-semibold text-white hover:bg-amber-800"
                >
                  Ya, Akhiri &amp; Analisis
                </button>
              </div>
            </div>
          )}

          {/* Question Navigator Strip */}
          <div className="flex flex-wrap gap-1.5 rounded-xl border border-stone-200 bg-white p-3 dark:border-zinc-800 dark:bg-[#14171E]">
            {testQuestions.map((q, idx) => {
              const isCurrent = idx === questionIdx;
              const isAnswered = answers[idx] !== undefined;
              return (
                <button
                  key={q.id + idx}
                  type="button"
                  onClick={() => {
                    stopAudio();
                    setQuestionIdx(idx);
                  }}
                  aria-label={`Ke soal ${idx + 1}`}
                  className={`font-mono-num h-7 min-w-[28px] rounded-md px-1.5 text-xs font-medium transition-colors ${
                    isCurrent
                      ? 'bg-indigo-700 text-white dark:bg-indigo-600'
                      : isAnswered
                        ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                        : 'bg-stone-100 text-stone-600 hover:bg-stone-200 dark:bg-zinc-800 dark:text-zinc-400'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          {/* Question Body Card */}
          <div className="rounded-xl border border-stone-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-[#14171E]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-medium text-indigo-700 dark:text-indigo-400">
                {currentQuestion.patternLabel}
              </p>
              {currentQuestion.skmExamStyle && (
                <span className="rounded bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300">
                  {currentQuestion.skmExamStyle === 'star-sort'
                    ? 'Format SKM N3 · Susun Bintang ★'
                    : currentQuestion.skmExamStyle === 'text-grammar'
                      ? 'Format SKM N3 · Wacana'
                      : 'Format SKM N3'}
                </span>
              )}
            </div>

            {/* Optional Reading Passage / Notice Box (for Seksi Dokkai) */}
            {currentQuestion.passageJp && (
              <div className="mt-4 rounded-lg border border-stone-200 bg-[#FAF9F6] p-4 font-jp text-sm leading-relaxed text-stone-900 whitespace-pre-line dark:border-zinc-800 dark:bg-[#10131A] dark:text-zinc-100">
                {currentQuestion.passageJp}
              </div>
            )}

            {currentQuestion.noticeBox && (
              <div className="mt-4 rounded-lg border border-stone-300 bg-[#FAF9F6] p-4 font-jp text-sm dark:border-zinc-700 dark:bg-[#10131A]">
                <div className="font-bold text-stone-900 dark:text-zinc-100">
                  {currentQuestion.noticeBox.title}
                </div>
                <div className="mt-1.5 space-y-1 text-stone-800 dark:text-zinc-200">
                  {currentQuestion.noticeBox.lines.map((line, i) => (
                    <div key={i}>{line}</div>
                  ))}
                </div>
              </div>
            )}

            {/* Optional Audio Player (for Seksi Choukai) */}
            {currentQuestion.audioScript && currentQuestion.audioScript.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-indigo-200 bg-indigo-50/50 p-4 dark:border-indigo-900/60 dark:bg-indigo-950/25">
                <div className="flex items-center gap-2 text-xs text-indigo-900 dark:text-indigo-200">
                  <Headphones className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Audio percakapan / pengumuman soal mendengarkan</span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    isSpeaking && activeKey === `sat-${currentQuestion.id}`
                      ? stopAudio()
                      : speakDialogue(currentQuestion.audioScript!, `sat-${currentQuestion.id}`)
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-800 dark:bg-indigo-600"
                >
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {isSpeaking && activeKey === `sat-${currentQuestion.id}`
                      ? 'Hentikan Audio'
                      : 'Putar Audio Soal'}
                  </span>
                </button>
              </div>
            )}

            {/* Question Stem */}
            <div className="my-5 space-y-2">
              {currentQuestion.stemJp ? (
                <p className="font-jp text-lg sm:text-xl font-semibold leading-relaxed text-stone-900 whitespace-pre-line dark:text-white">
                  {currentQuestion.stemJp}
                </p>
              ) : (
                <p className="font-jp text-lg sm:text-xl font-semibold leading-relaxed text-stone-900 dark:text-white">
                  {currentQuestion.promptBefore}
                  <span className="mx-1.5 inline-block border-b-2 border-indigo-600 px-3 text-indigo-700 dark:text-indigo-400">
                    {answers[questionIdx] !== undefined
                      ? currentQuestion.options[answers[questionIdx]].label
                      : currentQuestion.skmExamStyle === 'star-sort'
                        ? '★'
                        : '（　　　）'}
                  </span>
                  {currentQuestion.promptAfter}
                </p>
              )}

              {showFurigana && currentQuestion.reading && (
                <p className="font-jp text-xs text-stone-500 dark:text-zinc-400">
                  {currentQuestion.reading}
                </p>
              )}

              <p className="text-sm text-stone-600 dark:text-zinc-300">
                {currentQuestion.translationId}
              </p>
            </div>

            {/* Answer Options */}
            <div className="space-y-2.5">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = answers[questionIdx] === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setAnswers((prev) => ({ ...prev, [questionIdx]: idx }));
                    }}
                    className={`flex w-full items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left transition-colors ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/80 text-indigo-950 dark:border-indigo-500 dark:bg-indigo-950/40 dark:text-indigo-100'
                        : 'border-stone-200 bg-white text-stone-800 hover:bg-stone-50 dark:border-zinc-800 dark:bg-[#10131A] dark:text-zinc-200 dark:hover:bg-zinc-800/70'
                    }`}
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono-num text-xs font-bold text-stone-500 dark:text-zinc-400">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      <div>
                        <span className="font-jp text-sm font-medium">{opt.label}</span>
                        {opt.en && (
                          <span className="ml-2 text-xs text-stone-500 dark:text-zinc-400">
                            ({opt.en})
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Footer Prev / Next */}
            <div className="mt-6 flex items-center justify-between border-t border-stone-100 pt-4 dark:border-zinc-800">
              <button
                type="button"
                disabled={questionIdx === 0}
                onClick={() => {
                  stopAudio();
                  setQuestionIdx((i) => Math.max(0, i - 1));
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 px-3.5 py-2 text-xs font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-40 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Sebelumnya
              </button>

              {questionIdx + 1 < totalQuestions ? (
                <button
                  type="button"
                  onClick={() => {
                    stopAudio();
                    setQuestionIdx((i) => Math.min(totalQuestions - 1, i + 1));
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-4 py-2 text-xs font-semibold text-white hover:bg-stone-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                >
                  Berikutnya
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    if (answeredCount < totalQuestions) {
                      setShowSubmitConfirm(true);
                    } else {
                      finishAndScoreTest();
                    }
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-700 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-800 dark:bg-indigo-600"
                >
                  Selesai &amp; Analisis Kesalahan
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* MODE 2C: MANDATORY POST-TEST ERROR ANALYSIS & FULL REVIEW */}
      {/* ===================================================================== */}
      {mode === 'drill' && drillPhase === 'review' && completedSession && (
        <div className="space-y-6">
          <SessionFeedbackCard
            session={completedSession}
            lang={lang}
            onRetry={() => {
              // Rebuild fresh test of same type or retry same questions
              beginTestSession({
                title: activeTestMeta?.title ?? completedSession.title,
                sessionMode: activeTestMeta?.sessionMode ?? 'grammar-drill',
                timeLimitSec: activeTestMeta?.timeLimitSec ?? null,
                kind: activeTestMeta?.kind ?? 'daily',
                questions: shuffleArray(testQuestions),
              });
            }}
            onReviewMissed={() => {
              setReviewFilter('wrong');
              reviewSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            onBackToOverview={() => {
              setDrillPhase('hub');
              onFocusModeChange(false);
            }}
          >
            {/* Mistake Cluster Diagnosis by Chapter */}
            {mistakeClusters.length > 0 && (
              <section className="rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-base font-bold text-stone-900 dark:text-zinc-100">
                      Diagnosis Pola &amp; Bab yang Perlu Diperkuat
                    </h3>
                    <p className="mt-0.5 text-xs text-stone-500 dark:text-zinc-400">
                      Klik tombol materi di sebelah bab yang salah untuk langsung mempelajari ulang
                      pembentukan polanya.
                    </p>
                  </div>
                </div>

                <div className="mt-4 divide-y divide-stone-100 dark:divide-zinc-800/80">
                  {mistakeClusters.map((c) => (
                    <div
                      key={c.key}
                      className="flex flex-wrap items-center justify-between gap-3 py-3"
                    >
                      <div>
                        <div className="text-sm font-semibold text-stone-900 dark:text-zinc-100">
                          {c.label}
                        </div>
                        <div className="font-mono-num text-xs text-red-700 dark:text-red-400">
                          {c.wrong} salah dari {c.total} soal
                        </div>
                      </div>
                      {(c.grammarId || c.minnaChapter || c.chuukyuuChapter) && (
                        <button
                          type="button"
                          onClick={() =>
                            handleOpenGrammarRef({
                              grammarId: c.grammarId,
                              minnaChapter: c.minnaChapter,
                              chuukyuuChapter: c.chuukyuuChapter,
                            })
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50/70 px-3 py-1.5 text-xs font-semibold text-indigo-800 hover:bg-indigo-100 whitespace-nowrap shrink-0 dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-200"
                        >
                          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                          {c.chuukyuuChapter
                            ? `Buka Chuukyuu Bab ${c.chuukyuuChapter}`
                            : c.minnaChapter
                              ? `Buka Materi Bab ${c.minnaChapter}`
                              : 'Buka Materi SKM N3'}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Full Question-by-Question Review List */}
            <section
              ref={reviewSectionRef}
              className="rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-4 dark:border-zinc-800">
                <div>
                  <h3 className="font-display text-lg font-bold text-stone-900 dark:text-zinc-100">
                    Pembahasan Lengkap Semua Soal
                  </h3>
                  <p className="text-xs text-stone-500 dark:text-zinc-400">
                    Bandingkan pilihan Anda dengan kunci jawaban dan catatan tata bahasa di bawah.
                  </p>
                </div>

                <div className="flex items-center gap-1 rounded-lg bg-stone-100 p-1 dark:bg-zinc-900">
                  {[
                    { id: 'all' as const, label: `Semua (${totalQuestions})` },
                    { id: 'wrong' as const, label: `Salah (${wrongCount})` },
                    { id: 'correct' as const, label: `Benar (${correctCount})` },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setReviewFilter(tab.id)}
                      className={`rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        reviewFilter === tab.id
                          ? 'bg-white text-stone-900 shadow-xs dark:bg-zinc-800 dark:text-white'
                          : 'text-stone-600 hover:text-stone-900 dark:text-zinc-400'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 space-y-4">
                {testQuestions.map((q, idx) => {
                  const chosen = answers[idx];
                  const isCorrect = chosen === q.correctIndex;
                  if (reviewFilter === 'wrong' && isCorrect) return null;
                  if (reviewFilter === 'correct' && !isCorrect) return null;

                  const correctOpt = q.options[q.correctIndex];
                  const chosenOpt = chosen !== undefined ? q.options[chosen] : undefined;

                  return (
                    <div
                      key={q.id + idx}
                      className="rounded-xl border border-stone-200 bg-[#FAF9F6] p-5 dark:border-zinc-800 dark:bg-[#10131A]"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-xs">
                          {isCorrect ? (
                            <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
                              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                              No. {idx + 1} · Benar
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 font-semibold text-red-700 dark:text-red-400">
                              <XCircle className="h-4 w-4" aria-hidden="true" />
                              No. {idx + 1} · {chosen === undefined ? 'Tidak Dijawab' : 'Salah'}
                            </span>
                          )}
                          <span className="text-stone-400">·</span>
                          <span className="font-medium text-stone-600 dark:text-zinc-300">
                            {q.patternLabel}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => speak(q.ttsSentence, `rev-${q.id}-${idx}`)}
                            className="inline-flex items-center gap-1 text-xs font-medium text-indigo-700 hover:underline dark:text-indigo-400"
                          >
                            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Putar Kalimat
                          </button>
                          {(q.grammarId || q.minnaChapter || q.chuukyuuChapter) && (
                            <button
                              type="button"
                              onClick={() =>
                                handleOpenGrammarRef({
                                  grammarId: q.grammarId,
                                  minnaChapter: q.minnaChapter,
                                  chuukyuuChapter: q.chuukyuuChapter,
                                })
                              }
                              className="text-xs font-medium text-stone-600 underline-offset-2 hover:underline dark:text-zinc-400"
                            >
                              {q.chuukyuuChapter
                                ? `Lihat Chuukyuu Bab ${q.chuukyuuChapter}`
                                : q.minnaChapter
                                  ? `Lihat Bab ${q.minnaChapter}`
                                  : 'Lihat SKM N3'}
                            </button>
                          )}
                        </div>
                      </div>

                      {q.passageJp && (
                        <div className="mt-3 rounded border border-stone-200 bg-white p-3 font-jp text-xs leading-relaxed text-stone-700 whitespace-pre-line dark:border-zinc-800 dark:bg-[#14171E] dark:text-zinc-300">
                          {q.passageJp}
                        </div>
                      )}

                      {q.noticeBox && (
                        <div className="mt-3 rounded border border-stone-200 bg-white p-3 font-jp text-xs leading-relaxed text-stone-700 dark:border-zinc-800 dark:bg-[#14171E] dark:text-zinc-300">
                          <div className="font-bold text-stone-900 dark:text-zinc-100">
                            {q.noticeBox.title}
                          </div>
                          {q.noticeBox.lines.map((line, lIdx) => (
                            <div key={lIdx}>{line}</div>
                          ))}
                        </div>
                      )}

                      <p className="font-jp mt-3 text-base font-semibold text-stone-900 whitespace-pre-line dark:text-zinc-100">
                        {q.stemJp
                          ? q.stemJp
                          : `${q.promptBefore ?? ''}${correctOpt?.label ?? ''}${q.promptAfter ?? ''}`}
                      </p>
                      <p className="mt-1 text-xs text-stone-600 dark:text-zinc-400">
                        {q.translationId}
                      </p>

                      <div className="mt-3 grid gap-2 sm:grid-cols-2 text-xs">
                        <div
                          className={`rounded-lg border px-3 py-2 ${
                            isCorrect
                              ? 'border-emerald-300 bg-emerald-50/70 text-emerald-950 dark:border-emerald-700/60 dark:bg-emerald-950/30 dark:text-emerald-100'
                              : 'border-red-300 bg-red-50/70 text-red-950 dark:border-red-700/60 dark:bg-red-950/30 dark:text-red-100'
                          }`}
                        >
                          <span className="font-semibold">Jawaban Anda: </span>
                          <span className="font-jp">
                            {chosenOpt ? chosenOpt.label : '— (Kosong)'}
                          </span>
                        </div>
                        <div className="rounded-lg border border-emerald-300 bg-emerald-50/70 px-3 py-2 text-emerald-950 dark:border-emerald-700/60 dark:bg-emerald-950/30 dark:text-emerald-100">
                          <span className="font-semibold">Jawaban Benar: </span>
                          <span className="font-jp">{correctOpt?.label}</span>
                          {correctOpt?.en && <span className="ml-1">({correctOpt.en})</span>}
                        </div>
                      </div>

                      {!isCorrect && (
                        <div className="mt-3 rounded-lg border border-red-200 bg-red-50/70 p-3 text-xs leading-relaxed text-red-950 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-100">
                          <span className="font-bold text-red-800 dark:text-red-300">
                            Kenapa Pilihan Anda Salah:{' '}
                          </span>
                          <span>
                            {chosenOpt
                              ? `Pilihan "${chosenOpt.label}"${chosenOpt.en ? ` (${chosenOpt.en})` : ''} kurang tepat karena tidak sesuai pola tata bahasa dan konteks kalimat. Jawaban yang benar adalah "${correctOpt?.label}".`
                              : `Anda belum memilih jawaban pada soal ini. Jawaban yang benar adalah "${correctOpt?.label}".`}
                          </span>
                        </div>
                      )}

                      <p className="mt-3 text-xs leading-relaxed text-stone-700 dark:text-zinc-300">
                        <span className="font-semibold text-stone-900 dark:text-zinc-100">
                          {isCorrect ? 'Pembahasan: ' : 'Analisis & Pembahasan: '}
                        </span>
                        {q.explanation}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-4 dark:border-zinc-800">
                <button
                  type="button"
                  onClick={() => {
                    setDrillPhase('hub');
                    onFocusModeChange(false);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 px-4 py-2 text-xs font-medium text-stone-700 hover:bg-stone-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Kembali ke Pusat Tes Optimal
                </button>

                <button
                  type="button"
                  onClick={() =>
                    beginTestSession({
                      title: activeTestMeta?.title ?? completedSession.title,
                      sessionMode: activeTestMeta?.sessionMode ?? 'grammar-drill',
                      timeLimitSec: activeTestMeta?.timeLimitSec ?? null,
                      kind: activeTestMeta?.kind ?? 'daily',
                      questions: shuffleArray(testQuestions),
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-700 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-800 dark:bg-indigo-600"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Ulangi Set Soal Ini
                </button>
              </div>
            </section>
          </SessionFeedbackCard>
        </div>
      )}
    </div>
  );
};
