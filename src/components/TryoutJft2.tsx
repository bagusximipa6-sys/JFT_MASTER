import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Flag,
  Play,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  ALL_SIMULATION_EXAMS,
  POLA_KALIMAT_EXAMS,
  SSW_HOTEL_EXAMS,
  TRYOUT_EXAMS,
  TryoutExamConfig,
} from '../data/tryoutsIndex';
import { useJapaneseAudio } from '../hooks/useJapaneseAudio';
import { generateSessionRecord } from '../lib/feedbackEngine';
import { AppLanguage, JftSection, SessionRecord, TryoutQuestion } from '../types/study';
import { OptionVisual, QuestionVisual } from './QuestionVisual';
import { SessionFeedbackCard } from './SessionFeedbackCard';

interface TryoutJft2Props {
  lang?: AppLanguage;
  initialExamId?: TryoutExamConfig['id'];
  focusNonce?: number;
  showFurigana: boolean;
  sessions: SessionRecord[];
  onSaveSession: (session: SessionRecord) => void;
  onFocusModeChange: (focus: boolean) => void;
  onBackToOverview: () => void;
}

type ExamPhase = 'briefing' | 'active' | 'results';

const SECTION_LABELS: Record<JftSection, string> = {
  'Script & Vocabulary': 'Bagian 1 · 文字と語彙 (Huruf & Kosakata)',
  'Conversation & Expression': 'Bagian 2 · 会話と表現 (Percakapan & Ekspresi)',
  'Listening Comprehension': 'Bagian 3 · 聴解 (Mendengarkan)',
  'Reading Comprehension': 'Bagian 4 · 読解 (Membaca)',
};

const SECTION_ORDER: JftSection[] = [
  'Script & Vocabulary',
  'Conversation & Expression',
  'Listening Comprehension',
  'Reading Comprehension',
];

function formatPromptInstruction(text: string): string {
  return text
    .replace(/yang diberi tanda 【\s*】/gi, 'yang digarisbawahi')
    .replace(/diberi tanda 【\s*】/gi, 'yang digarisbawahi')
    .replace(/dalam 【\s*】/gi, 'yang digarisbawahi');
}

function renderStemWithUnderline(stem: string): React.ReactNode {
  if (!stem.includes('【')) return stem;
  const parts = stem.split(/(【[^】]+】)/g);
  return parts.map((part, i) => {
    if (part.startsWith('【') && part.endsWith('】')) {
      const inner = part.slice(1, -1);
      if (inner.trim() === '★') {
        return (
          <span
            key={i}
            className="mx-1 inline-flex items-center justify-center rounded border-b-2 border-indigo-600 bg-indigo-50 px-2.5 py-0.5 text-base font-bold text-indigo-700 dark:border-indigo-400 dark:bg-indigo-950/50 dark:text-indigo-300"
          >
            ★
          </span>
        );
      }
      return (
        <span
          key={i}
          className="mx-0.5 underline decoration-2 underline-offset-4 decoration-stone-900 dark:decoration-zinc-100"
        >
          {inner}
        </span>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

export const TryoutJft2: React.FC<TryoutJft2Props> = ({
  lang = 'id',
  initialExamId,
  focusNonce = 0,
  showFurigana,
  sessions,
  onSaveSession,
  onFocusModeChange,
  onBackToOverview,
}) => {
  const [selectedExamId, setSelectedExamId] = useState<TryoutExamConfig['id']>(
    initialExamId ?? 'tryout-jft-2'
  );
  const [phase, setPhase] = useState<ExamPhase>('briefing');

  useEffect(() => {
    if (focusNonce > 0 && initialExamId && phase !== 'active') {
      setSelectedExamId(initialExamId);
      setPhase('briefing');
    }
  }, [focusNonce, initialExamId, phase]);
  const [timedMode, setTimedMode] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(60 * 60);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [audioPlays, setAudioPlays] = useState<Record<string, number>>({});
  const [showScriptHint, setShowScriptHint] = useState<Record<string, boolean>>({});
  const [startedAt, setStartedAt] = useState<number>(Date.now());
  const [completedSession, setCompletedSession] = useState<SessionRecord | null>(null);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'incorrect' | 'correct'>('all');
  const [reviewSectionFilter, setReviewSectionFilter] = useState<string>('all');
  const reviewSectionRef = useRef<HTMLElement | null>(null);
  // Official JFT-Basic CBT sequential section lock & Listening forward-only state (when timedMode === true)
  const [unlockedSectionIdx, setUnlockedSectionIdx] = useState(0);
  const [maxListeningIdx, setMaxListeningIdx] = useState(-1);
  const [pendingAction, setPendingAction] = useState<'next-section' | 'finish' | null>(null);

  const { speakDialogue, stop, isSpeaking, activeKey } = useJapaneseAudio();

  const activeExam = useMemo(
    () => ALL_SIMULATION_EXAMS.find((e) => e.id === selectedExamId) ?? TRYOUT_EXAMS[0],
    [selectedExamId]
  );

  const isGrammarExam = activeExam.examKind === 'grammar-pattern';
  const isHotelExam = activeExam.examKind === 'ssw-hotel';
  const isDualPartHotelSim =
    isHotelExam && activeExam.questions.some((item) => Boolean(item.hotelPart));
  const isFlexibleExam = isGrammarExam || isHotelExam;
  const isSequentialCbt = !isFlexibleExam;

  const questions = activeExam.questions;
  const currentQuestion: TryoutQuestion = questions[currentIndex] ?? questions[0];

  const finishExam = useCallback(() => {
    stop();
    setPendingAction(null);
    const results = questions.map((q) => ({
      itemId: q.id,
      category: q.topicLabel ?? SECTION_LABELS[q.section],
      isCorrect: answers[q.id] === q.correctIndex,
    }));
    const record = generateSessionRecord({
      mode: activeExam.id,
      title: activeExam.title,
      startedAt,
      completedAt: Date.now(),
      results,
      isTryout: activeExam.examKind === 'jft-cbt',
      lang,
    });
    record.tryoutId = activeExam.id;

    if (isDualPartHotelSim) {
      const gakkaQs = questions.filter((q) => q.hotelPart === 'gakka');
      const jitsugiQs = questions.filter((q) => q.hotelPart === 'jitsugi');
      const gakkaCorrect = gakkaQs.filter((q) => answers[q.id] === q.correctIndex).length;
      const jitsugiCorrect = jitsugiQs.filter((q) => answers[q.id] === q.correctIndex).length;
      const gakkaTotal = gakkaQs.length;
      const jitsugiTotal = jitsugiQs.length;
      const gakkaPct = gakkaTotal > 0 ? Math.round((gakkaCorrect / gakkaTotal) * 100) : 0;
      const jitsugiPct = jitsugiTotal > 0 ? Math.round((jitsugiCorrect / jitsugiTotal) * 100) : 0;
      const passThresholdPct = activeExam.passingScore;
      const dualPassed = gakkaPct >= passThresholdPct && jitsugiPct >= passThresholdPct;

      record.passed = dualPassed;
      record.hotelEvalBreakdown = {
        gakkaCorrect,
        gakkaTotal,
        gakkaPct,
        jitsugiCorrect,
        jitsugiTotal,
        jitsugiPct,
        passThresholdPct,
      };
      record.feedbackSummary = dualPassed
        ? `Lulus standar Prometric (${activeExam.shortLabel}): 学科試験 ${gakkaCorrect}/${gakkaTotal} (${gakkaPct}%) dan 実技試験 ${jitsugiCorrect}/${jitsugiTotal} (${jitsugiPct}%) masing-masing mencapai ≥ ${passThresholdPct}%.`
        : `Belum lulus standar Prometric (${activeExam.shortLabel}): syarat wajib ≥ ${passThresholdPct}% di masing-masing bagian (学科試験 ${gakkaPct}%, 実技試験 ${jitsugiPct}%).`;
    }

    onSaveSession(record);
    setCompletedSession(record);
    setReviewFilter(record.missedItemIds.length > 0 ? 'incorrect' : 'all');
    setReviewSectionFilter('all');
    setPhase('results');
    onFocusModeChange(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [
    activeExam.examKind,
    activeExam.id,
    activeExam.passingScore,
    activeExam.shortLabel,
    activeExam.title,
    answers,
    isDualPartHotelSim,
    lang,
    onFocusModeChange,
    onSaveSession,
    questions,
    startedAt,
    stop,
  ]);

  // 60-minute CBT Countdown Timer
  useEffect(() => {
    if (phase !== 'active' || !timedMode) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          finishExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [finishExam, phase, timedMode]);

  useEffect(() => {
    return () => {
      stop();
      onFocusModeChange(false);
    };
  }, [onFocusModeChange, stop]);

  const startExam = (isTimed: boolean, examId: TryoutExamConfig['id'] = selectedExamId) => {
    stop();
    const targetExam = ALL_SIMULATION_EXAMS.find((e) => e.id === examId) ?? activeExam;
    setSelectedExamId(targetExam.id);
    setTimedMode(isTimed);
    setSecondsLeft(targetExam.durationMinutes * 60);
    setCurrentIndex(0);
    setAnswers({});
    setFlagged({});
    setAudioPlays({});
    setShowScriptHint({});
    setUnlockedSectionIdx(0);
    setMaxListeningIdx(-1);
    setPendingAction(null);
    setStartedAt(Date.now());
    setCompletedSession(null);
    setReviewFilter('all');
    setReviewSectionFilter('all');
    setPhase('active');
    onFocusModeChange(true);
  };

  const answeredCount = Object.keys(answers).length;
  const totalCount = questions.length;

  const formatTimer = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handlePlayListening = (q: TryoutQuestion) => {
    if (!q.audioDialogue) return;
    const key = `tryout-${q.id}`;
    if (isSpeaking && activeKey === key) {
      stop();
      return;
    }
    const playsUsed = audioPlays[q.id] ?? 0;
    const maxPlays = timedMode ? 2 : 99;
    if (playsUsed >= maxPlays) return;

    setAudioPlays((prev) => ({ ...prev, [q.id]: playsUsed + 1 }));
    speakDialogue(q.audioDialogue, key);
  };

  const sectionCounts = useMemo(() => {
    if (isDualPartHotelSim) {
      const gakkaItems = questions
        .map((q, idx) => ({ q, idx }))
        .filter(({ q }) => q.hotelPart === 'gakka');
      const jitsugiItems = questions
        .map((q, idx) => ({ q, idx }))
        .filter(({ q }) => q.hotelPart === 'jitsugi');
      return [
        {
          key: '学科試験',
          section: 'Conversation & Expression' as JftSection,
          label: '学科試験（Teori / Pengetahuan）',
          items: gakkaItems,
        },
        {
          key: '実技試験',
          section: 'Conversation & Expression' as JftSection,
          label: '実技試験（Praktik & Kasus）',
          items: jitsugiItems,
        },
      ];
    }
    if (isFlexibleExam) {
      const groupOrder: string[] = [];
      const map = new Map<string, { q: TryoutQuestion; idx: number }[]>();
      questions.forEach((q, idx) => {
        const key = q.topicLabel ?? SECTION_LABELS[q.section];
        if (!map.has(key)) {
          groupOrder.push(key);
          map.set(key, []);
        }
        map.get(key)!.push({ q, idx });
      });
      return groupOrder.map((key) => ({
        key,
        section: 'Script & Vocabulary' as JftSection,
        label: key,
        items: map.get(key)!,
      }));
    }
    return SECTION_ORDER.map((sec) => ({
      key: sec,
      section: sec,
      label: SECTION_LABELS[sec],
      items: questions
        .map((q, idx) => ({ q, idx }))
        .filter(({ q }) => q.section === sec),
    }));
  }, [isDualPartHotelSim, isFlexibleExam, questions]);

  const currentSectionOrderIdx = SECTION_ORDER.indexOf(currentQuestion.section);
  const currentSectionBounds = useMemo(() => {
    if (!isSequentialCbt) {
      return { first: 0, last: Math.max(0, questions.length - 1) };
    }
    const first = questions.findIndex((q) => q.section === currentQuestion.section);
    let last = first;
    for (let i = first; i < questions.length; i++) {
      if (questions[i].section === currentQuestion.section) last = i;
    }
    return { first, last };
  }, [currentQuestion.section, isSequentialCbt, questions]);

  const isListeningStrict =
    timedMode && isSequentialCbt && currentQuestion.section === 'Listening Comprehension';

  const navigateToQuestion = useCallback(
    (nextIdx: number) => {
      if (nextIdx < 0 || nextIdx >= questions.length) return;
      const targetQ = questions[nextIdx];
      const targetSecIdx = SECTION_ORDER.indexOf(targetQ.section);

      if (timedMode && isSequentialCbt) {
        if (targetSecIdx !== unlockedSectionIdx) return;
        if (targetQ.section === 'Listening Comprehension' && nextIdx < maxListeningIdx) return;
      }

      stop();
      setPendingAction(null);
      setCurrentIndex(nextIdx);
      if (isSequentialCbt && targetQ.section === 'Listening Comprehension') {
        setMaxListeningIdx((prev) => Math.max(prev, nextIdx));
      }
    },
    [isSequentialCbt, maxListeningIdx, questions, stop, timedMode, unlockedSectionIdx]
  );

  const confirmAdvanceSection = useCallback(() => {
    if (!isSequentialCbt) {
      finishExam();
      return;
    }
    const nextSecIdx = unlockedSectionIdx + 1;
    if (nextSecIdx >= SECTION_ORDER.length) {
      finishExam();
      return;
    }
    const nextSec = SECTION_ORDER[nextSecIdx];
    const nextFirstIdx = questions.findIndex((q) => q.section === nextSec);
    if (nextFirstIdx === -1) {
      finishExam();
      return;
    }
    stop();
    setPendingAction(null);
    setUnlockedSectionIdx(nextSecIdx);
    setCurrentIndex(nextFirstIdx);
    if (nextSec === 'Listening Comprehension') {
      setMaxListeningIdx(nextFirstIdx);
    }
  }, [finishExam, isSequentialCbt, questions, stop, unlockedSectionIdx]);

  // ==========================================
  // PHASE 1: BRIEFING & 5 TRYOUT PACKAGES
  // ==========================================
  if (phase === 'briefing') {
    return (
      <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-stone-200 pb-4 dark:border-zinc-800">
          <div>
            <p className="text-xs font-medium text-stone-500 dark:text-zinc-400">
              JFT-Basic Official Simulation · Computer-Based Testing (CBT)
            </p>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-stone-900 dark:text-zinc-100">
              Tryout JFT A2 (Paket 1 – {TRYOUT_EXAMS.length})
            </h1>
          </div>
          <span className="font-mono-num text-xs text-stone-500 dark:text-zinc-400">
            {TRYOUT_EXAMS.length} paket × 50 soal · 60 menit · Skala 0–250 (Lulus 200)
          </span>
        </div>

        {/* Tryout Selector Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TRYOUT_EXAMS.map((exam) => {
            const isSelected = exam.id === selectedExamId;
            const latest = sessions.find(
              (s) => s.mode === exam.id || s.tryoutId === exam.id
            );
            return (
              <button
                key={exam.id}
                type="button"
                onClick={() => setSelectedExamId(exam.id)}
                className={`flex flex-col justify-between rounded-xl border p-5 text-left transition-colors ${
                  isSelected
                    ? 'border-indigo-600 bg-white ring-1 ring-indigo-600 dark:border-indigo-500 dark:bg-[#14171E] dark:ring-indigo-500'
                    : 'border-stone-200 bg-white hover:bg-stone-50 dark:border-zinc-800 dark:bg-[#14171E] dark:hover:bg-zinc-800/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-indigo-700 dark:text-indigo-400">
                      {exam.shortLabel}
                    </span>
                    <span className="font-mono-num text-stone-500 dark:text-zinc-400">
                      {exam.questions.length} soal
                    </span>
                  </div>
                  <h2 className="mt-2 font-display text-base font-bold text-stone-900 dark:text-zinc-100">
                    {exam.title.replace(`${exam.shortLabel} — `, '')}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-zinc-400">
                    {exam.focusDescription}
                  </p>
                </div>

                <div className="mt-4 border-t border-stone-100 pt-3 text-xs dark:border-zinc-800">
                  {latest ? (
                    <span
                      className={`font-mono-num font-semibold ${
                        latest.passed
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-amber-700 dark:text-amber-400'
                      }`}
                    >
                      Skor terakhir: {latest.scaledScore}/250{' '}
                      {latest.passed ? '(Lulus)' : '(Belum 200)'}
                    </span>
                  ) : (
                    <span className="text-stone-500 dark:text-zinc-500">
                      Belum dikerjakan
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Pola Kalimat / Tata Bahasa Tests (50 Soal · 60 Menit) */}
        <div className="space-y-3 pt-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-base font-bold text-stone-900 dark:text-zinc-100">
                Latihan Soal Tambahan, Pola Kalimat &amp; Mock Test N3
              </h2>
              <p className="text-xs text-stone-500 dark:text-zinc-400">
                Latihan tertulis Moji-Goi-Bunpo (27 soal), evaluasi pola kalimat Minna I (50 soal), dan gabungan Chuukyuu + Shin Kanzen Master N3 (50 soal).
              </p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {POLA_KALIMAT_EXAMS.map((exam) => {
              const isSelected = exam.id === selectedExamId;
              const latest = sessions.find(
                (s) => s.mode === exam.id || s.tryoutId === exam.id
              );
              return (
                <button
                  key={exam.id}
                  type="button"
                  onClick={() => setSelectedExamId(exam.id)}
                  className={`flex flex-col justify-between rounded-xl border p-5 text-left transition-colors ${
                    isSelected
                      ? 'border-indigo-600 bg-white ring-1 ring-indigo-600 dark:border-indigo-500 dark:bg-[#14171E] dark:ring-indigo-500'
                      : 'border-stone-200 bg-white hover:bg-stone-50 dark:border-zinc-800 dark:bg-[#14171E] dark:hover:bg-zinc-800/40'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-indigo-700 dark:text-indigo-400">
                        {exam.shortLabel}
                      </span>
                      <span className="font-mono-num text-stone-500 dark:text-zinc-400">
                        {exam.questions.length} soal · {exam.durationMinutes} menit
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-base font-bold text-stone-900 dark:text-zinc-100">
                      {exam.title.replace(`${exam.shortLabel} — `, '')}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-zinc-400">
                      {exam.focusDescription}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-stone-100 pt-3 text-xs dark:border-zinc-800">
                    {latest ? (
                      <span
                        className={`font-mono-num font-semibold ${
                          latest.accuracyPct >= exam.passingScore
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-amber-700 dark:text-amber-400'
                        }`}
                      >
                        Nilai terakhir: {latest.accuracyPct} ({latest.correctItems}/{latest.totalItems} benar)
                      </span>
                    ) : (
                      <span className="text-stone-500 dark:text-zinc-500">
                        Belum dikerjakan
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* SSW Perhotelan Tests (8 Paket · 236 Soal) */}
        <div className="space-y-3 pt-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-base font-bold text-stone-900 dark:text-zinc-100">
                Tes Materi &amp; Simulasi Ujian SSW Perhotelan (特定技能 宿泊分野 · 8 Paket)
              </h2>
              <p className="text-xs text-stone-500 dark:text-zinc-400">
                5 tes per materi (Front Office, Planning &amp; Promo, Customer Service, Restaurant, Safety &amp; Hygiene), 1 latihan teori &amp; praktik (30 soal), serta 2 simulasi CBT Prometric: SSW 1 (36 soal · 3 opsi) &amp; SSW 2 (70 soal · 4 opsi).
              </p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SSW_HOTEL_EXAMS.map((exam) => {
              const isSelected = exam.id === selectedExamId;
              const latest = sessions.find(
                (s) => s.mode === exam.id || s.tryoutId === exam.id
              );
              const latestHotelDual = latest?.hotelEvalBreakdown;
              const cardPassed = latest
                ? latestHotelDual
                  ? Boolean(latest.passed)
                  : latest.accuracyPct >= exam.passingScore
                : false;
              return (
                <button
                  key={exam.id}
                  type="button"
                  onClick={() => setSelectedExamId(exam.id)}
                  className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-colors ${
                    isSelected
                      ? 'border-[#8B2323] bg-white ring-1 ring-[#8B2323] dark:border-[#E06D6D] dark:bg-[#14171E] dark:ring-[#E06D6D]'
                      : 'border-stone-200 bg-white hover:bg-stone-50 dark:border-zinc-800 dark:bg-[#14171E] dark:hover:bg-zinc-800/40'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 text-[11px]">
                      <span className="font-semibold text-[#8B2323] dark:text-[#E06D6D] truncate">
                        {exam.shortLabel}
                      </span>
                      <span className="font-mono-num shrink-0 text-stone-500 dark:text-zinc-400">
                        {exam.questions.length} soal · {exam.durationMinutes}m
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-sm font-bold text-stone-900 dark:text-zinc-100 leading-snug">
                      {exam.title.replace(`${exam.shortLabel} — `, '')}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-stone-600 dark:text-zinc-400 line-clamp-3">
                      {exam.focusDescription}
                    </p>
                  </div>

                  <div className="mt-3 border-t border-stone-100 pt-2.5 text-xs dark:border-zinc-800">
                    {latest ? (
                      <span
                        className={`font-mono-num font-semibold ${
                          cardPassed
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-amber-700 dark:text-amber-400'
                        }`}
                      >
                        {latestHotelDual
                          ? `学科 ${latestHotelDual.gakkaPct}% · 実技 ${latestHotelDual.jitsugiPct}% (${cardPassed ? 'Lulus' : 'Belum'})`
                          : `Nilai terakhir: ${latest.accuracyPct}% (${latest.correctItems}/${latest.totalItems})`}
                      </span>
                    ) : (
                      <span className="text-stone-500 dark:text-zinc-500">
                        Belum dikerjakan
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Exam Details */}
        <div className="rounded-xl border border-stone-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-[#14171E]">
          <h2 className="font-display text-xl font-bold text-stone-900 dark:text-zinc-100">
            {activeExam.title}
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-stone-600 dark:text-zinc-300">
            {activeExam.focusDescription}
          </p>

          <dl className="mt-5 grid grid-cols-2 gap-4 border-y border-stone-100 py-4 sm:grid-cols-4 dark:border-zinc-800">
            <div>
              <dt className="text-xs text-stone-500 dark:text-zinc-400">Jumlah Soal</dt>
              <dd className="font-mono-num mt-1 text-lg font-bold text-stone-900 dark:text-white">
                {activeExam.questions.length} soal
              </dd>
            </div>
            <div>
              <dt className="text-xs text-stone-500 dark:text-zinc-400">Durasi Ujian</dt>
              <dd className="font-mono-num mt-1 text-lg font-bold text-stone-900 dark:text-white">
                {activeExam.durationMinutes} menit
              </dd>
            </div>
            <div>
              <dt className="text-xs text-stone-500 dark:text-zinc-400">Skala Nilai</dt>
              <dd className="font-mono-num mt-1 text-lg font-bold text-stone-900 dark:text-white">
                {isDualPartHotelSim
                  ? '0 – 100% per Bagian'
                  : isFlexibleExam
                    ? activeExam.questions.length === 50
                      ? '0 – 100 (2 poin/soal)'
                      : '0 – 100 (Skor %)'
                    : `0 – ${activeExam.maxScore}`}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-stone-500 dark:text-zinc-400">Target Lulus</dt>
              <dd className="font-mono-num mt-1 text-lg font-bold text-emerald-700 dark:text-emerald-400">
                {isDualPartHotelSim
                  ? `≥ ${activeExam.passingScore}% (学科 & 実技 masing²)`
                  : isFlexibleExam
                    ? `${activeExam.passingScore} (${Math.ceil((activeExam.passingScore / 100) * activeExam.questions.length)}/${activeExam.questions.length} benar)`
                    : `${activeExam.passingScore} poin`}
              </dd>
            </div>
          </dl>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {sectionCounts.map((sec, idx) => (
              <div
                key={sec.key}
                className="flex items-center justify-between gap-2 rounded-lg border border-stone-200/80 bg-[#FAF9F6] px-4 py-2.5 dark:border-zinc-800 dark:bg-[#10131A]"
              >
                <span className="text-xs font-medium text-stone-800 dark:text-zinc-200">
                  0{idx + 1}. {sec.label}
                </span>
                <span className="font-mono-num shrink-0 text-xs font-semibold text-stone-600 dark:text-zinc-400">
                  {sec.items.length} soal
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-lg border border-stone-200 bg-[#FAF9F6] p-3.5 text-xs text-stone-600 space-y-1 dark:border-zinc-800 dark:bg-[#10131A] dark:text-zinc-300">
            {isDualPartHotelSim ? (
              <>
                <p className="font-semibold text-stone-800 dark:text-zinc-100">
                  Struktur Resmi CBT Prometric — {activeExam.shortLabel} ({activeExam.questions.length} Soal · {activeExam.durationMinutes} Menit):
                </p>
                <p>
                  •{' '}
                  {activeExam.id === 'tryout-hotel-sim-1'
                    ? '特定技能1号評価試験: 30 soal 学科試験 (Teori) + 6 soal 実技試験 (Praktik & Visual), masing-masing 3 pilihan jawaban (1・2・3).'
                    : '特定技能2号評価試験: 50 soal 学科試験 (Teori) + 20 soal 実技試験 (Kasus, Hitungan KPI & Visual), masing-masing 4 pilihan jawaban (1・2・3・4).'}
                </p>
                <p>
                  • Syarat lulus resmi: nilai 学科試験 ≥ 65% DAN 実技試験 ≥ 65% secara terpisah (
                  {activeExam.id === 'tryout-hotel-sim-1'
                    ? 'min. 20/30 Teori & 4/6 Praktik'
                    : 'min. 33/50 Teori & 13/20 Praktik'}
                  ).
                </p>
                <p>
                  • Pada mode berwaktu (60 menit), instruksi & label bagian ditampilkan dalam bahasa Jepang tanpa furigana menyerupai ujian Prometric asli; mode latihan tetap menyediakan panduan Indonesia & pembahasan lengkap.
                </p>
              </>
            ) : isHotelExam ? (
              <>
                <p className="font-semibold text-stone-800 dark:text-zinc-100">
                  Aturan {activeExam.shortLabel} ({activeExam.questions.length} Soal · {activeExam.durationMinutes} Menit):
                </p>
                <p>
                  • Menguji standar teori &amp; praktik kerja SSW Perhotelan 1 &amp; 2 (特定技能 宿泊分野) berbasis buku resmi: prosedur Front Office, hukum penginapan/biro perjalanan, etika pelayanan &amp; keigo, restoran &amp; F&amp;B, serta K3L/HACCP.
                </p>
                <p>
                  • Bebas navigasi antar soal dan menandai soal ragu; setelah selesai langsung menampilkan nilai akhir, analisis per topik, serta pembahasan lengkap.
                </p>
              </>
            ) : isGrammarExam ? (
              <>
                <p className="font-semibold text-stone-800 dark:text-zinc-100">
                  Aturan {activeExam.shortLabel} ({activeExam.questions.length} Soal · {activeExam.durationMinutes} Menit):
                </p>
                <p>
                  • Timer berjalan {activeExam.durationMinutes} menit untuk {activeExam.questions.length} soal:{' '}
                  {activeExam.id === 'tryout-n3-skm-1'
                    ? 'gabungan soal pilihan pola (Mondai 1), susun kalimat bintang ★ (Mondai 2), dan wacana konteks Chuukyuu & SKM N3 (Mondai 3).'
                    : activeExam.id === 'tryout-n4-latihan-1'
                      ? 'soal Moji-Goi (bacaan kanji & pilih kanji) dan Bunpo (tata bahasa & percakapan) sesuai lembar latihan.'
                      : 'pola kalimat Minna no Nihongo I (Bab 14–25).'}
                </p>
                <p>
                  • Bebas melompat antar nomor soal dan menandai soal ragu selama waktu berjalan; hasil langsung menampilkan nilai, analisis per kelompok, dan pembahasan lengkap.
                </p>
              </>
            ) : (
              <>
                <p className="font-semibold text-stone-800 dark:text-zinc-100">
                  Aturan Simulasi CBT Resmi (sesuai Japan Foundation / Prometric):
                </p>
                <p>
                  • Ujian berjalan berurutan dari Bagian 1 → 2 → 3 → 4. Setelah lanjut ke bagian berikutnya, bagian sebelumnya terkunci.
                </p>
                <p>
                  • Pada Bagian 3 (聴解 / Listening), audio maksimal diputar 2x per soal dan tidak dapat mundur ke soal sebelumnya.
                </p>
              </>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => startExam(true, activeExam.id)}
              className="rounded-lg bg-indigo-700 px-6 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800 transition-colors dark:bg-indigo-600 dark:hover:bg-indigo-500"
            >
              {isFlexibleExam
                ? `Mulai ${activeExam.shortLabel} (${activeExam.durationMinutes} Menit)`
                : `Mulai ${activeExam.shortLabel} (CBT Resmi 60 Menit)`}
            </button>
            <button
              type="button"
              onClick={() => startExam(false, activeExam.id)}
              className="rounded-lg border border-stone-300 bg-white px-5 py-2.5 text-sm font-medium text-stone-800 hover:bg-stone-50 transition-colors dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              {isFlexibleExam ? 'Mode Latihan (Tanpa Timer)' : 'Mode Latihan (Bebas Navigasi & Furigana)'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // PHASE 3: INSTANT RESULTS & REVIEW
  // ==========================================
  if (phase === 'results' && completedSession) {
    const incorrectCount = questions.length - completedSession.correctItems;
    const correctCount = completedSession.correctItems;

    const displayedQuestions = questions.filter((q) => {
      const isRight = answers[q.id] === q.correctIndex;
      const qGroupKey = isDualPartHotelSim
        ? q.hotelPart === 'jitsugi'
          ? '実技試験'
          : '学科試験'
        : isFlexibleExam
          ? q.topicLabel ?? SECTION_LABELS[q.section]
          : q.section;
      if (reviewFilter === 'incorrect' && isRight) return false;
      if (reviewFilter === 'correct' && !isRight) return false;
      if (reviewSectionFilter !== 'all' && qGroupKey !== reviewSectionFilter) return false;
      return true;
    });

    const scrollToPembahasan = (filterMode?: 'all' | 'incorrect' | 'correct') => {
      if (filterMode) setReviewFilter(filterMode);
      window.setTimeout(() => {
        reviewSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    };

    return (
      <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
        <SessionFeedbackCard
          session={completedSession}
          lang={lang}
          onRetry={() => setPhase('briefing')}
          onReviewMissed={
            incorrectCount > 0 ? () => scrollToPembahasan('incorrect') : undefined
          }
          onBackToOverview={onBackToOverview}
        >
          {/* Quick Action Strip to jump straight to detailed Pembahasan */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-200 bg-indigo-50/70 px-5 py-4 dark:border-indigo-900/60 dark:bg-indigo-950/30">
            <div>
              <h3 className="text-sm font-bold text-indigo-950 dark:text-indigo-100">
                Analisis Jawaban Salah &amp; Kunci Jawaban Benar ({questions.length} Soal)
              </h3>
              <p className="text-xs text-indigo-800 dark:text-indigo-200/80">
                {incorrectCount > 0
                  ? `Menampilkan ${incorrectCount} soal yang salah/kosong lebih dulu beserta alasan kenapa salah dan jawaban yang benar.`
                  : 'Semua jawaban benar! Anda tetap bisa meninjau pembahasan lengkap dan tips setiap soal di bawah.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {incorrectCount > 0 && (
                <button
                  type="button"
                  onClick={() => scrollToPembahasan('incorrect')}
                  className="whitespace-nowrap shrink-0 rounded-lg bg-red-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-red-800 transition-colors dark:bg-red-600 dark:hover:bg-red-500"
                >
                  Bedah Soal Salah ({incorrectCount})
                </button>
              )}
              <button
                type="button"
                onClick={() => scrollToPembahasan('all')}
                className="whitespace-nowrap shrink-0 rounded-lg border border-indigo-300 bg-white px-3.5 py-2 text-xs font-semibold text-indigo-900 hover:bg-indigo-50 transition-colors dark:border-indigo-700 dark:bg-zinc-900 dark:text-indigo-200 dark:hover:bg-zinc-800"
              >
                Lihat Semua Pembahasan
              </button>
            </div>
          </div>

          <section
            id="tryout-pembahasan"
            ref={reviewSectionRef}
            className="rounded-xl border border-stone-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-[#14171E]"
          >
            <div className="space-y-4 border-b border-stone-100 pb-5 dark:border-zinc-800">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-lg font-bold text-stone-900 dark:text-zinc-100">
                    Pembahasan Jawaban ({displayedQuestions.length} ditampilkan)
                  </h3>
                  <p className="text-xs text-stone-500 dark:text-zinc-400">
                    Pilihan Anda (jika salah) ditandai merah, jawaban benar ditandai hijau, beserta pembahasan &amp; tips {isHotelExam ? 'SSW Perhotelan' : 'JFT'}.
                  </p>
                </div>

                {/* Status Filter */}
                <div className="flex flex-wrap items-center gap-1 rounded-lg bg-stone-200/70 p-1 dark:bg-zinc-900">
                  <button
                    type="button"
                    onClick={() => setReviewFilter('all')}
                    className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                      reviewFilter === 'all'
                        ? 'bg-white text-stone-900 shadow-xs dark:bg-zinc-800 dark:text-white'
                        : 'text-stone-600 hover:text-stone-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                    }`}
                  >
                    Semua ({questions.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setReviewFilter('incorrect')}
                    className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                      reviewFilter === 'incorrect'
                        ? 'bg-white text-red-700 shadow-xs dark:bg-zinc-800 dark:text-red-300'
                        : 'text-stone-600 hover:text-stone-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                    }`}
                  >
                    Salah / Kosong ({incorrectCount})
                  </button>
                  <button
                    type="button"
                    onClick={() => setReviewFilter('correct')}
                    className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                      reviewFilter === 'correct'
                        ? 'bg-white text-emerald-700 shadow-xs dark:bg-zinc-800 dark:text-emerald-300'
                        : 'text-stone-600 hover:text-stone-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                    }`}
                  >
                    Benar ({correctCount})
                  </button>
                </div>
              </div>

              {/* Section / Topic Filter */}
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setReviewSectionFilter('all')}
                  className={`whitespace-nowrap shrink-0 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                    reviewSectionFilter === 'all'
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-900 dark:border-indigo-500 dark:bg-indigo-950/50 dark:text-indigo-200'
                      : 'border-stone-200 bg-[#FAF9F6] text-stone-600 hover:bg-stone-100 dark:border-zinc-800 dark:bg-[#10131A] dark:text-zinc-400'
                  }`}
                >
                  {isDualPartHotelSim
                    ? 'Semua Bagian'
                    : isFlexibleExam
                      ? isHotelExam
                        ? 'Semua Topik'
                        : 'Semua Bab'
                      : 'Semua Bagian'}
                </button>
                {sectionCounts.map((sec, sIdx) => (
                  <button
                    key={sec.key}
                    type="button"
                    onClick={() => setReviewSectionFilter(sec.key)}
                    className={`whitespace-nowrap shrink-0 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                      reviewSectionFilter === sec.key
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-900 dark:border-indigo-500 dark:bg-indigo-950/50 dark:text-indigo-200'
                        : 'border-stone-200 bg-[#FAF9F6] text-stone-600 hover:bg-stone-100 dark:border-zinc-800 dark:bg-[#10131A] dark:text-zinc-400'
                    }`}
                  >
                    {isDualPartHotelSim
                      ? sec.label
                      : isFlexibleExam
                        ? sec.label.split(' · ')[0]
                        : `Bagian ${sIdx + 1}: ${
                            sec.section === 'Script & Vocabulary'
                              ? '文字と語彙'
                              : sec.section === 'Conversation & Expression'
                                ? '会話と表現'
                                : sec.section === 'Listening Comprehension'
                                  ? '聴解'
                                  : '読解'
                          }`}
                  </button>
                ))}
              </div>
            </div>

            {displayedQuestions.length === 0 ? (
              <div className="py-10 text-center text-sm text-stone-500 dark:text-zinc-400">
                Tidak ada soal pada filter ini. Pilih tab filter lain di atas untuk melihat pembahasan soal.
              </div>
            ) : (
              <div className="mt-5 divide-y divide-stone-200 dark:divide-zinc-800">
                {displayedQuestions.map((q) => {
                  const chosen = answers[q.id];
                  const isCorrect = chosen === q.correctIndex;
                  const qNum = questions.findIndex((item) => item.id === q.id) + 1;
                  const hasOptionVisuals = q.options.some((o) => Boolean(o.visual));
                  const isPlayingRev = isSpeaking && activeKey === `rev-${q.id}`;

                  return (
                    <div key={q.id} className="py-6 first:pt-2 last:pb-0 space-y-4">
                      {/* Header status */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="text-xs">
                          <span className="font-mono-num font-bold text-stone-900 dark:text-zinc-100">
                            Soal {qNum}
                          </span>
                          <span className="mx-1.5 text-stone-400">·</span>
                          <span className="text-stone-600 dark:text-zinc-400">
                            {q.topicLabel ?? SECTION_LABELS[q.section]}
                          </span>
                        </div>
                        {isCorrect ? (
                          <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-300">
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Jawaban Anda Benar
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-md border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-800 dark:border-red-800/60 dark:bg-red-950/40 dark:text-red-300">
                            <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            {chosen === undefined
                              ? 'Tidak Dijawab (Salah)'
                              : `Pilihan Anda (${q.options[chosen]?.label}) Kurang Tepat`}
                          </span>
                        )}
                      </div>

                      {/* Instruction */}
                      <p className="text-xs font-medium text-stone-500 dark:text-zinc-400">
                        {formatPromptInstruction(q.promptInstruction)}
                      </p>

                      {/* Reading Passage (Dokkai) */}
                      {q.passageJp && (
                        <div className="rounded-lg border border-stone-200 bg-[#FAF9F6] p-4 dark:border-zinc-800 dark:bg-[#10131A]">
                          {q.passageTitle && (
                            <h4 className="font-jp mb-2 border-b border-stone-200 pb-2 text-xs font-bold text-stone-900 dark:border-zinc-800 dark:text-zinc-100">
                              {q.passageTitle}
                            </h4>
                          )}
                          <p className="font-jp whitespace-pre-line text-sm leading-relaxed text-stone-900 dark:text-zinc-100">
                            {q.passageJp}
                          </p>
                          {q.passageEn && (
                            <p className="mt-2 border-t border-stone-200/80 pt-2 text-xs leading-relaxed text-stone-600 dark:border-zinc-800 dark:text-zinc-400">
                              Terjemahan: {q.passageEn}
                            </p>
                          )}
                        </div>
                      )}

                      {/* Visual Sign / Floor Plan / Notice Box */}
                      {q.visual ? (
                        <div className="py-1">
                          <QuestionVisual visualId={q.visual} noticeBox={q.noticeBox} />
                        </div>
                      ) : (
                        q.noticeBox && (
                          <div className="mx-auto max-w-md rounded-lg border-2 border-stone-700 bg-white p-4 text-center dark:border-zinc-400 dark:bg-[#10131A]">
                            <div className="font-jp text-lg font-bold tracking-wide text-stone-900 dark:text-white">
                              {q.noticeBox.title}
                            </div>
                            {q.noticeBox.lines.map((line, i) => (
                              <div key={i} className="font-jp mt-1 text-xs text-stone-600 dark:text-zinc-400">
                                {line}
                              </div>
                            ))}
                          </div>
                        )
                      )}

                      {/* Audio Dialogue Transcript (Choukai) */}
                      {q.audioDialogue && (
                        <div className="rounded-lg border border-stone-200 bg-[#FAF9F6] p-3.5 text-xs space-y-2 dark:border-zinc-800 dark:bg-[#10131A]">
                          <div className="flex items-center justify-between font-medium text-stone-600 dark:text-zinc-400">
                            <span>Transkrip Audio Choukai</span>
                            <button
                              type="button"
                              onClick={() => {
                                if (isPlayingRev) {
                                  stop();
                                } else {
                                  speakDialogue(q.audioDialogue!, `rev-${q.id}`);
                                }
                              }}
                              className="inline-flex items-center gap-1 font-semibold text-indigo-700 hover:underline dark:text-indigo-400"
                            >
                              {isPlayingRev ? (
                                <>
                                  <Square className="h-3.5 w-3.5" aria-hidden="true" />
                                  Stop
                                </>
                              ) : (
                                <>
                                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                                  Putar Ulang
                                </>
                              )}
                            </button>
                          </div>
                          <div className="space-y-1.5">
                            {q.audioDialogue.map((turn, i) => (
                              <div key={i} className="space-y-0.5">
                                <p className="font-jp text-stone-900 dark:text-zinc-100">
                                  <span className="font-mono-num mr-1.5 font-semibold text-stone-500">
                                    {turn.speaker}:
                                  </span>
                                  {turn.jp}
                                </p>
                                {turn.reading && (
                                  <p className="font-jp pl-5 text-[11px] text-stone-500 dark:text-zinc-400">
                                    {turn.reading}
                                  </p>
                                )}
                                <p className="pl-5 text-[11px] text-stone-600 dark:text-zinc-400">
                                  {turn.en}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Stem + Reading */}
                      <div>
                        <p className="font-jp whitespace-pre-line text-sm sm:text-base font-semibold text-stone-900 dark:text-zinc-100">
                          {renderStemWithUnderline(q.stemJp)}
                        </p>
                        {q.stemReading && (
                          <p className="font-jp mt-1 text-xs text-stone-500 dark:text-zinc-400">
                            {q.stemReading}
                          </p>
                        )}
                      </div>

                      {/* All 4 Options Comparison (Right vs Wrong Chosen vs Others) */}
                      <div className={hasOptionVisuals ? 'grid gap-2.5 sm:grid-cols-2' : 'space-y-2'}>
                        {q.options.map((opt, oIdx) => {
                          const isRightOpt = oIdx === q.correctIndex;
                          const isChosenOpt = oIdx === chosen;
                          const isWrongChosen = isChosenOpt && !isRightOpt;

                          return (
                            <div
                              key={oIdx}
                              className={`rounded-lg border px-3.5 py-2.5 text-xs transition-colors ${
                                isRightOpt
                                  ? 'border-emerald-300 bg-emerald-50/70 text-emerald-950 dark:border-emerald-700/70 dark:bg-emerald-950/30 dark:text-emerald-100'
                                  : isWrongChosen
                                    ? 'border-red-300 bg-red-50/70 text-red-950 dark:border-red-700/70 dark:bg-red-950/30 dark:text-red-100'
                                    : 'border-stone-200 bg-white text-stone-700 dark:border-zinc-800 dark:bg-[#10131A] dark:text-zinc-300'
                              }`}
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex items-start gap-2.5 min-w-0">
                                  <span
                                    className={`font-mono-num mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded text-[11px] font-bold ${
                                      isRightOpt
                                        ? 'bg-emerald-700 text-white dark:bg-emerald-600'
                                        : isWrongChosen
                                          ? 'bg-red-700 text-white dark:bg-red-600'
                                          : 'bg-stone-100 text-stone-600 dark:bg-zinc-800 dark:text-zinc-400'
                                    }`}
                                  >
                                    {opt.label}
                                  </span>
                                  <div className="min-w-0 space-y-0.5">
                                    <div className="font-jp text-sm font-medium">{opt.jp}</div>
                                    {opt.reading && (
                                      <div className="font-jp text-[11px] opacity-80">{opt.reading}</div>
                                    )}
                                    {opt.en && (
                                      <div className="text-[11px] opacity-85">{opt.en}</div>
                                    )}
                                  </div>
                                </div>

                                <div className="shrink-0 text-right font-semibold text-[11px]">
                                  {isRightOpt && isChosenOpt && (
                                    <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-300">
                                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                      Pilihan Anda · Benar
                                    </span>
                                  )}
                                  {isRightOpt && !isChosenOpt && (
                                    <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-300">
                                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                      Jawaban Benar
                                    </span>
                                  )}
                                  {isWrongChosen && (
                                    <span className="inline-flex items-center gap-1 text-red-700 dark:text-red-300">
                                      <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                      Pilihan Anda (Salah)
                                    </span>
                                  )}
                                </div>
                              </div>

                              {opt.visual && (
                                <div className="mt-2">
                                  <OptionVisual visualId={opt.visual} />
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      {/* Diagnostic Why Wrong & What Is Right + Explanation */}
                      {(() => {
                        const chosenOpt = chosen !== undefined ? q.options[chosen] : undefined;
                        const rightOpt = q.options[q.correctIndex];
                        return (
                          <div className="space-y-2.5">
                            {!isCorrect && (
                              <div className="grid gap-2.5 sm:grid-cols-2 text-xs">
                                <div className="rounded-lg border border-red-200 bg-red-50/70 p-3.5 text-red-950 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-100 space-y-1">
                                  <div className="font-bold text-red-800 dark:text-red-300">
                                    Kenapa Pilihan Anda Salah
                                  </div>
                                  <p className="leading-relaxed">
                                    {chosenOpt ? (
                                      <>
                                        Anda memilih{' '}
                                        <span className="font-semibold">
                                          {chosenOpt.label}. {chosenOpt.jp}
                                        </span>
                                        {chosenOpt.en ? ` (${chosenOpt.en})` : ''}. Pilihan tersebut
                                        kurang tepat karena tidak sesuai dengan konteks atau aturan
                                        pada soal ini.
                                      </>
                                    ) : (
                                      'Anda belum memilih jawaban pada soal ini sehingga dinilai salah.'
                                    )}
                                  </p>
                                </div>
                                {rightOpt && (
                                  <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3.5 text-emerald-950 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-100 space-y-1">
                                    <div className="font-bold text-emerald-800 dark:text-emerald-300">
                                      Jawaban yang Benar
                                    </div>
                                    <p className="font-semibold leading-relaxed">
                                      {rightOpt.label}. <span className="font-jp">{rightOpt.jp}</span>
                                      {rightOpt.reading && (
                                        <span className="font-jp font-normal opacity-80">
                                          {' '}
                                          ({rightOpt.reading})
                                        </span>
                                      )}
                                      {rightOpt.en && (
                                        <span className="font-normal"> — {rightOpt.en}</span>
                                      )}
                                    </p>
                                  </div>
                                )}
                              </div>
                            )}

                            <div className="rounded-lg border border-stone-200 bg-[#FAF9F6] p-3.5 text-xs leading-relaxed space-y-1.5 dark:border-zinc-800 dark:bg-[#10131A]">
                              <p className="text-stone-800 dark:text-zinc-200">
                                <span className="font-bold text-stone-900 dark:text-white">
                                  {isCorrect ? 'Pembahasan: ' : 'Alasan & Pembahasan: '}
                                </span>
                                {q.explanation}
                              </p>
                              <p className="text-indigo-900 dark:text-indigo-300">
                                <span className="font-semibold">
                                  {isHotelExam ? 'Tips SSW Perhotelan: ' : 'Tips JFT: '}
                                </span>
                                {q.takeaway}
                              </p>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </SessionFeedbackCard>
      </div>
    );
  }

  // ==========================================
  // PHASE 2: ACTIVE CBT EXAM WORKSPACE
  // ==========================================
  const playsUsed = audioPlays[currentQuestion.id] ?? 0;
  const maxPlays = timedMode ? 2 : 99;
  const isPlayingThis = isSpeaking && activeKey === `tryout-${currentQuestion.id}`;

  return (
    <div className="mx-auto max-w-6xl space-y-5 px-4 py-5 sm:px-6">
      {/* Exam Top Control Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-stone-200 bg-white px-5 py-3.5 dark:border-zinc-800 dark:bg-[#14171E]">
        <div>
          <div className="text-xs text-stone-500 dark:text-zinc-400">
            {activeExam.shortLabel} ·{' '}
            {timedMode && isDualPartHotelSim
              ? currentQuestion.hotelPart === 'jitsugi'
                ? '実技試験（判断等試験）'
                : '学科試験'
              : currentQuestion.topicLabel ?? SECTION_LABELS[currentQuestion.section]}
          </div>
          <div className="font-mono-num text-sm font-semibold text-stone-900 dark:text-zinc-100">
            Soal {currentIndex + 1} / {totalCount} · Terjawab {answeredCount}/{totalCount}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {timedMode ? (
            <div
              className={`font-mono-num inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-semibold ${
                secondsLeft <= 300
                  ? 'border-red-300 bg-red-50 text-red-800 dark:border-red-800 dark:bg-red-950/40 dark:text-red-200'
                  : 'border-stone-200 bg-[#FAF9F6] text-stone-900 dark:border-zinc-700 dark:bg-[#10131A] dark:text-zinc-100'
              }`}
            >
              <Clock className="h-4 w-4" aria-hidden="true" />
              {formatTimer(secondsLeft)}
            </div>
          ) : (
            <span className="text-xs font-medium text-stone-500 dark:text-zinc-400">
              Mode Tanpa Timer
            </span>
          )}

          <button
            type="button"
            onClick={() => setPendingAction('finish')}
            className="rounded-lg bg-indigo-700 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-800 transition-colors dark:bg-indigo-600 dark:hover:bg-indigo-500"
          >
            Selesai & Hitung Skor
          </button>
        </div>
      </div>

      {/* Inline Confirm Banner for Official CBT Section Lock / Early Finish */}
      {pendingAction && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-300 bg-amber-50 px-5 py-3.5 text-xs dark:border-amber-700 dark:bg-amber-950/40">
          <div className="space-y-0.5 text-amber-950 dark:text-amber-100">
            <p className="font-semibold">
              {pendingAction === 'next-section'
                ? `Pindah ke ${SECTION_LABELS[SECTION_ORDER[unlockedSectionIdx + 1]]}?`
                : 'Kumpulkan ujian dan hitung skor sekarang?'}
            </p>
            <p className="text-amber-800 dark:text-amber-200">
              {pendingAction === 'next-section'
                ? 'Sesuai aturan CBT JFT-Basic resmi, setelah pindah ke bagian berikutnya Anda tidak dapat kembali ke bagian ini.'
                : `Anda baru menjawab ${answeredCount} dari ${totalCount} soal.`}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setPendingAction(null)}
              className="rounded-lg border border-amber-300 bg-white px-3 py-1.5 font-medium text-amber-900 hover:bg-amber-100 dark:border-amber-700 dark:bg-zinc-900 dark:text-amber-200"
            >
              Periksa Lagi
            </button>
            <button
              type="button"
              onClick={pendingAction === 'next-section' ? confirmAdvanceSection : finishExam}
              className="rounded-lg bg-indigo-700 px-3.5 py-1.5 font-semibold text-white hover:bg-indigo-800 dark:bg-indigo-600"
            >
              {pendingAction === 'next-section' ? 'Ya, Lanjut Bagian' : 'Ya, Kumpulkan'}
            </button>
          </div>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Main Question Stage */}
        <div className="lg:col-span-8 space-y-5 rounded-xl border border-stone-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-[#14171E]">
          <div className="flex items-center justify-between gap-2 border-b border-stone-100 pb-3 dark:border-zinc-800">
            <span className="text-xs font-medium text-stone-600 dark:text-zinc-300">
              {timedMode && isDualPartHotelSim
                ? 'つぎの 質問に 対して、もっとも 適切な ものを 1つ 選んで ください。'
                : formatPromptInstruction(currentQuestion.promptInstruction)}
            </span>
            {!isListeningStrict && (
              <button
                type="button"
                onClick={() =>
                  setFlagged((prev) => ({
                    ...prev,
                    [currentQuestion.id]: !prev[currentQuestion.id],
                  }))
                }
                aria-pressed={!!flagged[currentQuestion.id]}
                className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors shrink-0 ${
                  flagged[currentQuestion.id]
                    ? 'border-amber-400 bg-amber-50 text-amber-800 dark:border-amber-600 dark:bg-amber-950/40 dark:text-amber-200'
                    : 'border-stone-200 text-stone-600 hover:bg-stone-50 dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800'
                }`}
              >
                <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                {flagged[currentQuestion.id] ? 'Ditandai' : 'Tandai'}
              </button>
            )}
          </div>

          {/* Reading Passage (Dokkai) */}
          {currentQuestion.passageJp && (
            <div className="rounded-lg border border-stone-200 bg-[#FAF9F6] p-5 dark:border-zinc-800 dark:bg-[#10131A]">
              {currentQuestion.passageTitle && (
                <h2 className="font-jp text-sm font-bold text-stone-900 dark:text-zinc-100 border-b border-stone-200 pb-2 mb-3 dark:border-zinc-800">
                  {currentQuestion.passageTitle}
                </h2>
              )}
              <p className="font-jp whitespace-pre-line text-sm sm:text-base leading-relaxed text-stone-900 dark:text-zinc-100">
                {currentQuestion.passageJp}
              </p>
            </div>
          )}

          {/* Visual Sign / Floor Plan / Notice Box */}
          {currentQuestion.visual ? (
            <QuestionVisual
              visualId={currentQuestion.visual}
              noticeBox={currentQuestion.noticeBox}
            />
          ) : (
            currentQuestion.noticeBox && (
              <div className="mx-auto max-w-md rounded-lg border-2 border-stone-800 bg-white p-5 text-center dark:border-zinc-300 dark:bg-[#10131A]">
                <div className="font-jp text-xl font-bold tracking-wide text-stone-900 dark:text-white">
                  {currentQuestion.noticeBox.title}
                </div>
                {currentQuestion.noticeBox.lines.map((line, i) => (
                  <div key={i} className="font-jp mt-1.5 text-xs text-stone-600 dark:text-zinc-400">
                    {line}
                  </div>
                ))}
              </div>
            )
          )}

          {/* Audio Player (Choukai) */}
          {currentQuestion.audioDialogue && (
            <div className="rounded-lg border border-stone-200 bg-[#FAF9F6] p-4 space-y-3 dark:border-zinc-800 dark:bg-[#10131A]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    disabled={!isPlayingThis && playsUsed >= maxPlays}
                    onClick={() => handlePlayListening(currentQuestion)}
                    className="inline-flex items-center gap-2 rounded-lg bg-indigo-700 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-800 disabled:opacity-45 transition-colors dark:bg-indigo-600 dark:hover:bg-indigo-500"
                  >
                    {isPlayingThis ? (
                      <>
                        <Square className="h-3.5 w-3.5" aria-hidden="true" />
                        Stop Audio
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        Putar Audio Choukai
                      </>
                    )}
                  </button>
                  <span className="font-mono-num text-xs text-stone-600 dark:text-zinc-400">
                    {timedMode
                      ? `Pemutaran: ${playsUsed} / 2`
                      : `Diputar: ${playsUsed}x (Bebas)`}
                  </span>
                </div>

                {!timedMode ? (
                  <button
                    type="button"
                    onClick={() =>
                      setShowScriptHint((prev) => ({
                        ...prev,
                        [currentQuestion.id]: !prev[currentQuestion.id],
                      }))
                    }
                    className="text-xs font-medium text-stone-600 hover:text-stone-900 underline dark:text-zinc-400 dark:hover:text-zinc-200"
                  >
                    {showScriptHint[currentQuestion.id]
                      ? 'Sembunyikan Teks Audio'
                      : 'Buka Teks Audio (Mode Latihan)'}
                  </button>
                ) : (
                  <span className="text-[11px] font-medium text-stone-500 dark:text-zinc-400">
                    CBT Resmi · Maju searah, maks 2x putar
                  </span>
                )}
              </div>

              {!timedMode && showScriptHint[currentQuestion.id] && (
                <div className="border-t border-stone-200 pt-3 space-y-1 text-xs dark:border-zinc-800">
                  {currentQuestion.audioDialogue.map((t, idx) => (
                    <p key={idx} className="font-jp text-stone-800 dark:text-zinc-200">
                      <span className="font-mono-num mr-1.5 text-stone-500">{t.speaker}:</span>
                      {t.jp}
                    </p>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Question Stem */}
          <div>
            <p className="font-jp whitespace-pre-line text-lg font-semibold leading-relaxed text-stone-900 dark:text-white">
              {renderStemWithUnderline(currentQuestion.stemJp)}
            </p>
            {!timedMode && showFurigana && currentQuestion.stemReading && (
              <p className="font-jp mt-1.5 text-xs text-stone-500 dark:text-zinc-400">
                {currentQuestion.stemReading}
              </p>
            )}
          </div>

          {/* Options */}
          {(() => {
            const hasOptionVisuals = currentQuestion.options.some((o) => Boolean(o.visual));
            const isPictureOnlyCbt = Boolean(currentQuestion.visualOnlyOptions && timedMode);
            return (
              <div className="space-y-2.5">
                {hasOptionVisuals && (
                  <p className="text-[11px] font-medium text-stone-500 dark:text-zinc-400">
                    {isPictureOnlyCbt
                      ? 'Soal pilihan gambar (CBT): pilih ilustrasi 1–4 yang sesuai dengan audio.'
                      : 'Soal pilihan gambar (format Choukai JFT-Basic).'}
                  </p>
                )}
                <div className={hasOptionVisuals ? 'grid gap-3 sm:grid-cols-2' : 'space-y-2.5'}>
                  {currentQuestion.options.map((opt, idx) => {
                    const isSelected = answers[currentQuestion.id] === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [currentQuestion.id]: idx }))
                        }
                        className={`flex w-full rounded-lg border transition-colors text-left ${
                          hasOptionVisuals
                            ? 'flex-col gap-2.5 p-3.5'
                            : 'items-start gap-3 px-4 py-3'
                        } ${
                          isSelected
                            ? 'border-indigo-600 bg-indigo-50/80 text-stone-950 dark:border-indigo-500 dark:bg-indigo-950/40 dark:text-white'
                            : 'border-stone-200 bg-white hover:bg-stone-50 text-stone-800 dark:border-zinc-800 dark:bg-[#10131A] dark:hover:bg-zinc-800/70 dark:text-zinc-200'
                        }`}
                      >
                        {opt.visual ? (
                          <>
                            <div className="flex w-full items-center gap-2.5">
                              <span
                                className={`font-mono-num flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-semibold ${
                                  isSelected
                                    ? 'bg-indigo-700 text-white dark:bg-indigo-500'
                                    : 'bg-stone-100 text-stone-700 dark:bg-zinc-800 dark:text-zinc-300'
                                }`}
                              >
                                {opt.label}
                              </span>
                              {isPictureOnlyCbt ? (
                                <span className="text-xs font-medium text-stone-500 dark:text-zinc-400">
                                  Pilihan {opt.label}
                                </span>
                              ) : (
                                <div className="min-w-0 flex-1">
                                  <div className="font-jp text-sm font-medium leading-snug">{opt.jp}</div>
                                  {!timedMode && showFurigana && opt.reading && (
                                    <div className="font-jp text-xs text-stone-500 dark:text-zinc-400">
                                      {opt.reading}
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                            <div className="w-full">
                              <OptionVisual visualId={opt.visual} />
                            </div>
                          </>
                        ) : (
                          <>
                            <span
                              className={`font-mono-num mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-semibold ${
                                isSelected
                                  ? 'bg-indigo-700 text-white dark:bg-indigo-500'
                                  : 'bg-stone-100 text-stone-700 dark:bg-zinc-800 dark:text-zinc-300'
                              }`}
                            >
                              {opt.label}
                            </span>
                            <div>
                              <div className="font-jp text-sm sm:text-base font-medium">{opt.jp}</div>
                              {!timedMode && showFurigana && opt.reading && (
                                <div className="font-jp text-xs text-stone-500 dark:text-zinc-400">
                                  {opt.reading}
                                </div>
                              )}
                            </div>
                          </>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })()}

          {/* Prev / Next Navigation */}
          <div className="flex items-center justify-between border-t border-stone-100 pt-4 dark:border-zinc-800">
            <button
              type="button"
              disabled={
                currentIndex === 0 ||
                (timedMode &&
                  isSequentialCbt &&
                  (currentIndex <= currentSectionBounds.first || isListeningStrict))
              }
              onClick={() => navigateToQuestion(currentIndex - 1)}
              className="rounded-lg border border-stone-300 px-4 py-2 text-xs font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-40 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              Sebelumnya
            </button>
            {currentIndex + 1 < totalCount ? (
              timedMode && isSequentialCbt && currentIndex === currentSectionBounds.last ? (
                <button
                  type="button"
                  onClick={() => setPendingAction('next-section')}
                  className="rounded-lg bg-indigo-700 px-5 py-2 text-xs font-semibold text-white hover:bg-indigo-800 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                >
                  Lanjut ke Bagian {currentSectionOrderIdx + 2} →
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => navigateToQuestion(currentIndex + 1)}
                  className="rounded-lg bg-stone-900 px-5 py-2 text-xs font-semibold text-white hover:bg-stone-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                >
                  Soal Berikutnya
                </button>
              )
            ) : (
              <button
                type="button"
                onClick={finishExam}
                className="rounded-lg bg-indigo-700 px-5 py-2 text-xs font-semibold text-white hover:bg-indigo-800 dark:bg-indigo-600 dark:hover:bg-indigo-500"
              >
                Kumpulkan Ujian
              </button>
            )}
          </div>
        </div>

        {/* Question Navigator Sidebar */}
        <aside className="lg:col-span-4 rounded-xl border border-stone-200 bg-white p-5 space-y-4 dark:border-zinc-800 dark:bg-[#14171E]">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-stone-900 dark:text-zinc-100">
              Navigasi {totalCount} Soal
            </h2>
            <span className="font-mono-num text-xs text-stone-500 dark:text-zinc-400">
              {answeredCount}/{totalCount}
            </span>
          </div>

          <div className="space-y-4">
            {sectionCounts.map((sec, secIdx) => {
              const secLocked = timedMode && isSequentialCbt && secIdx !== unlockedSectionIdx;
              const secStatus = !timedMode || !isSequentialCbt
                ? ''
                : secIdx < unlockedSectionIdx
                  ? ' · Terkunci (Selesai)'
                  : secIdx > unlockedSectionIdx
                    ? ' · Belum Dibuka'
                    : ' · Aktif';
              return (
                <div key={sec.key}>
                  <div className="mb-1.5 flex items-center justify-between text-[11px] font-medium text-stone-500 dark:text-zinc-400">
                    <span className="truncate">{sec.label}</span>
                    {secStatus && <span className="shrink-0">{secStatus}</span>}
                  </div>
                  <div className="grid grid-cols-6 gap-1.5">
                    {sec.items.map(({ q, idx }) => {
                      const isCurrent = idx === currentIndex;
                      const isAns = answers[q.id] !== undefined;
                      const isFlag = !!flagged[q.id];
                      const isListeningPast =
                        timedMode &&
                        isSequentialCbt &&
                        sec.section === 'Listening Comprehension' &&
                        idx < maxListeningIdx;
                      const isDisabled = secLocked || isListeningPast;

                      let cellCls =
                        'border-stone-200 bg-[#FAF9F6] text-stone-700 hover:bg-stone-100 dark:border-zinc-800 dark:bg-[#10131A] dark:text-zinc-300 dark:hover:bg-zinc-800';
                      if (isCurrent) {
                        cellCls =
                          'border-indigo-700 bg-indigo-700 text-white dark:border-indigo-500 dark:bg-indigo-600';
                      } else if (isDisabled) {
                        cellCls = isAns
                          ? 'border-emerald-200/70 bg-emerald-50/50 text-emerald-700/60 opacity-60 cursor-not-allowed dark:border-emerald-900/50 dark:bg-emerald-950/20 dark:text-emerald-400/60'
                          : 'border-stone-200/70 bg-stone-100/70 text-stone-400 opacity-60 cursor-not-allowed dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-600';
                      } else if (isFlag) {
                        cellCls =
                          'border-amber-400 bg-amber-50 text-amber-900 dark:border-amber-600 dark:bg-amber-950/40 dark:text-amber-200';
                      } else if (isAns) {
                        cellCls =
                          'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-200';
                      }

                      return (
                        <button
                          key={q.id}
                          type="button"
                          disabled={isDisabled}
                          onClick={() => navigateToQuestion(idx)}
                          className={`font-mono-num h-8 rounded-md border text-xs font-medium transition-colors ${cellCls}`}
                        >
                          {idx + 1}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="border-t border-stone-100 pt-3 text-[11px] text-stone-500 space-y-1 dark:border-zinc-800 dark:text-zinc-400">
            <p>Hijau: Sudah dijawab · Kuning: Ditandai · Biru: Aktif</p>
            {timedMode && isSequentialCbt && (
              <p>Mode CBT Resmi: Bagian tidak bisa mundur & Listening maju searah.</p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};
