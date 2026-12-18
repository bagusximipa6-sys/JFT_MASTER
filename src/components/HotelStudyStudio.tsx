import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Eye,
  EyeOff,
  FileText,
  Layers,
  ListChecks,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Square,
  Timer,
  Volume2,
} from 'lucide-react';
import { HOTEL_21_DAYS, HOTEL_MODULE_BLOCKS } from '../data/hotelCurriculumData';
import { getDailyPracticeQuestions, getHotelQuestionById } from '../data/hotelDailyPractice';
import { SSW_HOTEL_EXAMS, TryoutExamConfig } from '../data/tryoutsIndex';
import { useJapaneseAudio } from '../hooks/useJapaneseAudio';
import {
  HotelModuleId,
  HotelRoutineSessionId,
  SessionRecord,
  TryoutQuestion,
} from '../types/study';
import { QuestionVisual } from './QuestionVisual';

interface HotelStudyStudioProps {
  completedDays: string[];
  showFurigana: boolean;
  sessions: SessionRecord[];
  onToggleDayComplete: (dayId: string) => void;
  onLaunchTryout: (examId: TryoutExamConfig['id']) => void;
}

interface RoutineSessionMeta {
  id: HotelRoutineSessionId;
  shortLabel: string;
  title: string;
  minutes: number;
  description: string;
}

const ROUTINE_SESSIONS: RoutineSessionMeta[] = [
  {
    id: 'materi',
    shortLabel: 'Sesi 1',
    title: 'Materi',
    minutes: 60,
    description: 'Memahami konsep pekerjaan hotel dan prosedur operasional.',
  },
  {
    id: 'kosakata',
    shortLabel: 'Sesi 2',
    title: 'Kosakata',
    minutes: 45,
    description: 'Menghafal 20+ kosakata penting hotel dan contoh penggunaannya.',
  },
  {
    id: 'latihan',
    shortLabel: 'Sesi 3',
    title: 'Latihan',
    minutes: 45,
    description: 'Mengerjakan 15–20 soal.',
  },
  {
    id: 'evaluasi',
    shortLabel: 'Sesi 4',
    title: 'Evaluasi',
    minutes: 30,
    description: 'Mengulang soal yang salah dan membuat catatan.',
  },
];

const LS_ROUTINE_SESSIONS = 'jft_hotel_routine_sessions_v1';
const LS_VOCAB_MASTERED = 'jft_hotel_vocab_mastered_v1';
const LS_DAILY_QUIZ = 'jft_hotel_daily_quiz_v1';
const LS_EVAL_RETRIED = 'jft_hotel_eval_retried_v1';
const LS_DAILY_NOTES = 'jft_hotel_daily_notes_v1';

function loadStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function saveStoredJson<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const HotelStudyStudio: React.FC<HotelStudyStudioProps> = ({
  completedDays,
  showFurigana,
  sessions,
  onToggleDayComplete,
  onLaunchTryout,
}) => {
  const [selectedModuleId, setSelectedModuleId] = useState<HotelModuleId>('front-office');
  const [selectedDayId, setSelectedDayId] = useState<string>(HOTEL_21_DAYS[0].id);
  const [activeSession, setActiveSession] = useState<HotelRoutineSessionId>('materi');

  // Persisted daily routine states
  const [routineCompleted, setRoutineCompleted] = useState<
    Record<string, Partial<Record<HotelRoutineSessionId, boolean>>>
  >(() => loadStoredJson(LS_ROUTINE_SESSIONS, {}));
  const [vocabMastered, setVocabMastered] = useState<Record<string, boolean>>(() =>
    loadStoredJson(LS_VOCAB_MASTERED, {})
  );
  const [dailyQuizAnswers, setDailyQuizAnswers] = useState<
    Record<string, Record<string, number>>
  >(() => loadStoredJson(LS_DAILY_QUIZ, {}));
  const [evalRetryAnswers, setEvalRetryAnswers] = useState<
    Record<string, Record<string, number>>
  >(() => loadStoredJson(LS_EVAL_RETRIED, {}));
  const [dailyNotes, setDailyNotes] = useState<Record<string, string>>(() =>
    loadStoredJson(LS_DAILY_NOTES, {})
  );

  // Local UI states for Sesi 2 (Vocab) & Timer
  const [vocabMode, setVocabMode] = useState<'flashcard' | 'list'>('flashcard');
  const [cardIndex, setCardIndex] = useState<number>(0);
  const [cardRevealed, setCardRevealed] = useState<boolean>(false);
  const [onlyUnmastered, setOnlyUnmastered] = useState<boolean>(false);
  const [showNotesArchive, setShowNotesArchive] = useState<boolean>(false);

  const [timerSecondsLeft, setTimerSecondsLeft] = useState<number>(60 * 60);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);

  const audio = useJapaneseAudio();

  // Persist changes to localStorage
  useEffect(() => {
    saveStoredJson(LS_ROUTINE_SESSIONS, routineCompleted);
  }, [routineCompleted]);

  useEffect(() => {
    saveStoredJson(LS_VOCAB_MASTERED, vocabMastered);
  }, [vocabMastered]);

  useEffect(() => {
    saveStoredJson(LS_DAILY_QUIZ, dailyQuizAnswers);
  }, [dailyQuizAnswers]);

  useEffect(() => {
    saveStoredJson(LS_EVAL_RETRIED, evalRetryAnswers);
  }, [evalRetryAnswers]);

  useEffect(() => {
    saveStoredJson(LS_DAILY_NOTES, dailyNotes);
  }, [dailyNotes]);

  // Countdown timer
  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setTimerSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const completedSet = useMemo(() => new Set(completedDays), [completedDays]);

  const moduleDays = useMemo(
    () => HOTEL_21_DAYS.filter((d) => d.moduleId === selectedModuleId),
    [selectedModuleId]
  );

  const activeDay = useMemo(
    () => HOTEL_21_DAYS.find((d) => d.id === selectedDayId) ?? moduleDays[0] ?? HOTEL_21_DAYS[0],
    [selectedDayId, moduleDays]
  );

  const activeModule = useMemo(
    () =>
      HOTEL_MODULE_BLOCKS.find((m) => m.id === activeDay.moduleId) ?? HOTEL_MODULE_BLOCKS[0],
    [activeDay.moduleId]
  );

  const activeSessionMeta = useMemo(
    () => ROUTINE_SESSIONS.find((s) => s.id === activeSession) ?? ROUTINE_SESSIONS[0],
    [activeSession]
  );

  const dayIndex = HOTEL_21_DAYS.findIndex((d) => d.id === activeDay.id);
  const prevDay = dayIndex > 0 ? HOTEL_21_DAYS[dayIndex - 1] : null;
  const nextDay =
    dayIndex >= 0 && dayIndex < HOTEL_21_DAYS.length - 1 ? HOTEL_21_DAYS[dayIndex + 1] : null;

  const isCompleted = completedSet.has(activeDay.id);
  const overallPct = Math.round((completedDays.length / HOTEL_21_DAYS.length) * 100);

  const examStatsById = useMemo(() => {
    const map: Record<string, { attempts: number; bestPct: number; passed: boolean }> = {};
    for (const exam of SSW_HOTEL_EXAMS) {
      const relevant = sessions.filter((s) => s.mode === exam.id);
      const bestPct = relevant.reduce((max, s) => Math.max(max, s.accuracyPct), 0);
      map[exam.id] = {
        attempts: relevant.length,
        bestPct,
        passed: bestPct >= exam.passingScore,
      };
    }
    return map;
  }, [sessions]);

  const activeExamConfig = useMemo(
    () => SSW_HOTEL_EXAMS.find((e) => e.id === activeDay.recommendedTestId) ?? SSW_HOTEL_EXAMS[0],
    [activeDay.recommendedTestId]
  );
  const activeExamStats = examStatsById[activeExamConfig.id] ?? {
    attempts: 0,
    bestPct: 0,
    passed: false,
  };

  // Day-specific derived data
  const daySessionMap = routineCompleted[activeDay.id] ?? {};
  const completedSessionCount = ROUTINE_SESSIONS.filter((s) => daySessionMap[s.id]).length;

  const getTermKey = (dayId: string, idx: number) => `${dayId}::${idx}`;
  const masteredVocabCount = activeDay.glossary.filter(
    (_, idx) => vocabMastered[getTermKey(activeDay.id, idx)]
  ).length;

  const filteredVocabEntries = useMemo(() => {
    const entries = activeDay.glossary.map((term, idx) => ({ term, idx }));
    if (!onlyUnmastered) return entries;
    const unmastered = entries.filter(
      ({ idx }) => !vocabMastered[getTermKey(activeDay.id, idx)]
    );
    return unmastered.length > 0 ? unmastered : entries;
  }, [activeDay.glossary, activeDay.id, onlyUnmastered, vocabMastered]);

  const safeCardIdx =
    filteredVocabEntries.length > 0
      ? Math.min(cardIndex, filteredVocabEntries.length - 1)
      : 0;
  const activeFlashcard = filteredVocabEntries[safeCardIdx];

  const dailyQuestions = useMemo(() => getDailyPracticeQuestions(activeDay), [activeDay]);
  const dayQuizMap = useMemo(
    () => dailyQuizAnswers[activeDay.id] ?? {},
    [dailyQuizAnswers, activeDay.id]
  );
  const dayRetryMap = useMemo(
    () => evalRetryAnswers[activeDay.id] ?? {},
    [evalRetryAnswers, activeDay.id]
  );

  const answeredPracticeCount = dailyQuestions.filter(
    (q) => dayQuizMap[q.id] !== undefined
  ).length;
  const correctPracticeCount = dailyQuestions.filter(
    (q) => dayQuizMap[q.id] === q.correctIndex
  ).length;
  const wrongPracticeQuestions = useMemo(
    () =>
      dailyQuestions.filter(
        (q) => dayQuizMap[q.id] !== undefined && dayQuizMap[q.id] !== q.correctIndex
      ),
    [dailyQuestions, dayQuizMap]
  );

  // Also include missed questions from related Tryout sessions
  const evaluationItems = useMemo(() => {
    const result: { question: TryoutQuestion; source: 'latihan' | 'tryout'; prevPicked?: number }[] =
      [];
    const seen = new Set<string>();

    for (const q of wrongPracticeQuestions) {
      seen.add(q.id);
      result.push({ question: q, source: 'latihan', prevPicked: dayQuizMap[q.id] });
    }

    const relevantSessions = sessions.filter((s) => s.mode === activeDay.recommendedTestId);
    for (const s of relevantSessions) {
      for (const mId of s.missedItemIds ?? []) {
        if (seen.has(mId)) continue;
        const found = getHotelQuestionById(mId);
        if (found) {
          seen.add(mId);
          result.push({ question: found, source: 'tryout' });
        }
      }
    }

    return result;
  }, [wrongPracticeQuestions, dayQuizMap, sessions, activeDay.recommendedTestId]);

  const retriedCorrectCount = evaluationItems.filter(
    ({ question }) => dayRetryMap[question.id] === question.correctIndex
  ).length;

  const activeNoteText = dailyNotes[activeDay.id] ?? '';
  const daysWithNotes = useMemo(
    () => HOTEL_21_DAYS.filter((d) => (dailyNotes[d.id] ?? '').trim().length > 0),
    [dailyNotes]
  );

  const switchSession = (sessionId: HotelRoutineSessionId) => {
    audio.stop();
    setActiveSession(sessionId);
    const meta = ROUTINE_SESSIONS.find((s) => s.id === sessionId);
    if (meta) {
      setTimerRunning(false);
      setTimerSecondsLeft(meta.minutes * 60);
    }
  };

  const handleSelectModule = (modId: HotelModuleId) => {
    audio.stop();
    setSelectedModuleId(modId);
    const firstInMod = HOTEL_21_DAYS.find((d) => d.moduleId === modId);
    if (firstInMod) {
      setSelectedDayId(firstInMod.id);
      setCardIndex(0);
      setCardRevealed(false);
      setTimerRunning(false);
      setTimerSecondsLeft(activeSessionMeta.minutes * 60);
    }
  };

  const handleSelectDay = (dayId: string) => {
    const found = HOTEL_21_DAYS.find((d) => d.id === dayId);
    if (!found) return;
    audio.stop();
    setSelectedDayId(found.id);
    setSelectedModuleId(found.moduleId);
    setCardIndex(0);
    setCardRevealed(false);
    setTimerRunning(false);
    setTimerSecondsLeft(activeSessionMeta.minutes * 60);
  };

  const toggleRoutineDone = (sessionId: HotelRoutineSessionId, forceValue?: boolean) => {
    setRoutineCompleted((prev) => {
      const currentDay = prev[activeDay.id] ?? {};
      const nextVal = forceValue !== undefined ? forceValue : !currentDay[sessionId];
      return {
        ...prev,
        [activeDay.id]: {
          ...currentDay,
          [sessionId]: nextVal,
        },
      };
    });
  };

  const toggleVocabMastered = (idx: number) => {
    const key = getTermKey(activeDay.id, idx);
    setVocabMastered((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleAnswerDailyQuestion = (qId: string, optionIdx: number) => {
    setDailyQuizAnswers((prev) => ({
      ...prev,
      [activeDay.id]: {
        ...(prev[activeDay.id] ?? {}),
        [qId]: optionIdx,
      },
    }));
  };

  const handleResetDailyQuiz = () => {
    setDailyQuizAnswers((prev) => {
      const next = { ...prev };
      delete next[activeDay.id];
      return next;
    });
  };

  const handleAnswerRetry = (qId: string, optionIdx: number) => {
    setEvalRetryAnswers((prev) => ({
      ...prev,
      [activeDay.id]: {
        ...(prev[activeDay.id] ?? {}),
        [qId]: optionIdx,
      },
    }));
  };

  const handleResetRetries = () => {
    setEvalRetryAnswers((prev) => {
      const next = { ...prev };
      delete next[activeDay.id];
      return next;
    });
  };

  const handleAppendNotes = (snippet: string) => {
    if (!snippet.trim()) return;
    setDailyNotes((prev) => {
      const existing = prev[activeDay.id] ?? '';
      const separator = existing.trim().length > 0 ? '\n\n' : '';
      return {
        ...prev,
        [activeDay.id]: `${existing}${separator}${snippet}`,
      };
    });
  };

  const insertWrongQuestionsToNotes = () => {
    if (evaluationItems.length === 0) return;
    const lines = evaluationItems.map(({ question }, i) => {
      const rightOpt = question.options[question.correctIndex];
      const stemShort =
        question.stemJp.length > 90 ? `${question.stemJp.slice(0, 90)}…` : question.stemJp;
      return `${i + 1}. ${stemShort}\n   Jawaban tepat: ${rightOpt?.label ?? ''}. ${rightOpt?.jp ?? ''}\n   Poin: ${question.takeaway}`;
    });
    handleAppendNotes(`[Evaluasi Soal Salah — Hari ${activeDay.dayNumber}]\n${lines.join('\n')}`);
  };

  const insertUnmasteredVocabToNotes = () => {
    const unmastered = activeDay.glossary
      .map((term, idx) => ({ term, idx }))
      .filter(({ idx }) => !vocabMastered[getTermKey(activeDay.id, idx)]);
    const target = unmastered.length > 0 ? unmastered : activeDay.glossary.map((term, idx) => ({ term, idx }));
    const lines = target.map(
      ({ term }) => `- ${term.jp} (${term.reading}) = ${term.id}`
    );
    handleAppendNotes(`[Daftar Kosakata Prioritas — Hari ${activeDay.dayNumber}]\n${lines.join('\n')}`);
  };

  const getSessionStatusLabel = (sessionId: HotelRoutineSessionId): string => {
    if (daySessionMap[sessionId]) return 'Selesai';
    switch (sessionId) {
      case 'materi':
        return `${activeDay.sections.length} topik`;
      case 'kosakata':
        return `${masteredVocabCount}/${activeDay.glossary.length} hafal`;
      case 'latihan':
        return `${answeredPracticeCount}/${dailyQuestions.length} soal`;
      case 'evaluasi':
        if (evaluationItems.length > 0) {
          return `${retriedCorrectCount}/${evaluationItems.length} diulang`;
        }
        return activeNoteText.trim() ? 'Catatan ada' : 'Ulang & Catat';
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-16">
      {/* Header & 21-Day Progress */}
      <section className="rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#14171E] p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-zinc-400">
              Kurikulum 21 Hari · SSW Perhotelan (特定技能 1号・2号 宿泊分野) · 4 Sesi / 180 Menit
            </p>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-zinc-100">
              Materi Lengkap &amp; Rutinitas Belajar SSW Perhotelan
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-zinc-400">
              Susunan belajar harian terstruktur 180 menit (Sesi 1 Materi 60m, Sesi 2 Kosakata 45m,
              Sesi 3 Latihan 45m, Sesi 4 Evaluasi 30m) dari buku resmi Tokutei Ginou Perhotelan
              Tingkat 1 &amp; 2, terhubung langsung dengan 8 paket Tryout bergaya Prometric.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onLaunchTryout('tryout-hotel-fo')}
              className="inline-flex items-center gap-2 rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 py-2.5 text-sm font-medium text-stone-800 dark:text-zinc-200 hover:bg-stone-50 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0"
            >
              <ClipboardCheck className="h-4 w-4 text-[#8B2323] dark:text-[#E06D6D]" />
              <span>Buka 8 Tes di Tryout</span>
            </button>
            <button
              type="button"
              onClick={() => onLaunchTryout(activeDay.recommendedTestId)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#8B2323] dark:bg-[#B23434] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#731c1c] dark:hover:bg-[#992b2b] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Kerjakan Tes Materi</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-stone-200 dark:border-zinc-800 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3 text-xs text-stone-600 dark:text-zinc-400">
            <span className="font-semibold text-stone-900 dark:text-zinc-100">
              Progres 21 Hari: {completedDays.length} / {HOTEL_21_DAYS.length} hari selesai (
              {overallPct}%)
            </span>
            <span>·</span>
            <span>Rutinitas harian: 4 sesi (180 menit/hari)</span>
            <span>·</span>
            <span>Bank soal Tryout: 236 soal (8 paket)</span>
          </div>
          <div className="w-full sm:w-56 h-2 rounded-full bg-stone-100 dark:bg-zinc-800 overflow-hidden">
            <div
              className="h-full bg-[#2E6B4E] dark:bg-[#49A078] transition-all duration-300"
              style={{ width: `${overallPct}%` }}
            />
          </div>
        </div>
      </section>

      {/* 8-Block Module Selector */}
      <section className="rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#14171E] p-4 sm:p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-stone-900 dark:text-zinc-100">
            Pilih Tahap Kurikulum (Hari 1–21)
          </h2>
          <span className="text-xs text-stone-500 dark:text-zinc-400">
            {activeModule.dayRange} · {activeModule.title}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {HOTEL_MODULE_BLOCKS.map((mod) => {
            const daysInMod = HOTEL_21_DAYS.filter((d) => d.moduleId === mod.id);
            const doneInMod = daysInMod.filter((d) => completedSet.has(d.id)).length;
            const isSelected = activeDay.moduleId === mod.id;
            const modExamStat = examStatsById[mod.examId];

            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => handleSelectModule(mod.id)}
                className={`text-left rounded-lg border p-3 transition-colors ${
                  isSelected
                    ? 'border-stone-900 bg-stone-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                    : 'border-stone-200 dark:border-zinc-800 bg-[#FAF9F6] dark:bg-zinc-900/50 text-stone-800 dark:text-zinc-200 hover:border-stone-400 dark:hover:border-zinc-600'
                }`}
              >
                <div className="flex items-center justify-between gap-1 text-[11px]">
                  <span
                    className={
                      isSelected
                        ? 'text-stone-300 dark:text-zinc-600 font-semibold'
                        : 'text-[#8B2323] dark:text-[#E06D6D] font-semibold'
                    }
                  >
                    {mod.dayRange}
                  </span>
                  <span
                    className={
                      isSelected
                        ? 'text-stone-300 dark:text-zinc-600'
                        : 'text-stone-500 dark:text-zinc-400'
                    }
                  >
                    {doneInMod}/{daysInMod.length}
                  </span>
                </div>
                <div className="mt-1 text-xs sm:text-sm font-semibold leading-snug line-clamp-1">
                  {mod.title}
                </div>
                <div
                  className={`mt-1 text-[11px] truncate ${
                    isSelected
                      ? 'text-stone-300 dark:text-zinc-600'
                      : 'text-stone-500 dark:text-zinc-400'
                  }`}
                >
                  {modExamStat && modExamStat.attempts > 0
                    ? `Skor terbaik: ${modExamStat.bestPct}%`
                    : mod.jpTitle}
                </div>
              </button>
            );
          })}
        </div>

        {/* Sub-navigation for Days within Selected Module */}
        <div className="mt-3 pt-3 border-t border-stone-200 dark:border-zinc-800 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-stone-500 dark:text-zinc-400 mr-1">
            Jadwal dalam tahap ini:
          </span>
          {moduleDays.map((day) => {
            const active = day.id === activeDay.id;
            const done = completedSet.has(day.id);
            return (
              <button
                key={day.id}
                type="button"
                onClick={() => handleSelectDay(day.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-[#8B2323] bg-[#8B2323]/10 text-[#8B2323] dark:border-[#E06D6D] dark:bg-[#E06D6D]/15 dark:text-[#E06D6D]'
                    : 'border-stone-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-700 dark:text-zinc-300 hover:bg-stone-50 dark:hover:bg-zinc-800'
                }`}
              >
                {done && <Check className="h-3.5 w-3.5 text-[#2E6B4E] dark:text-[#49A078]" />}
                <span>Hari {day.dayNumber}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Content + Sidebar */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Day Overview + 4-Session Routine */}
        <div className="lg:col-span-8 space-y-5">
          {/* Day Header Card */}
          <article className="rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#14171E] p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-xs font-medium text-stone-500 dark:text-zinc-400">
                  {activeDay.dayRangeLabel} · Est. {activeDay.estimatedMinutes} menit (4 Sesi) ·{' '}
                  <span className="font-jp">{activeDay.jpTitle}</span>
                </p>
                <h2 className="mt-1 font-display text-xl sm:text-2xl font-semibold text-stone-900 dark:text-zinc-100">
                  {activeDay.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => onToggleDayComplete(activeDay.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isCompleted
                    ? 'border-[#2E6B4E] bg-[#2E6B4E] text-white dark:border-[#49A078] dark:bg-[#2E6B4E]'
                    : 'border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-800 dark:text-zinc-200 hover:bg-stone-50 dark:hover:bg-zinc-800'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>{isCompleted ? 'Hari Selesai' : 'Tandai Hari Selesai'}</span>
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-stone-700 dark:text-zinc-300">
              {activeDay.summary}
            </p>
          </article>

          {/* Rutinitas Belajar Harian (4 Sesi) + Focus Timer */}
          <section className="rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#14171E] p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-stone-200 dark:border-zinc-800">
              <div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#8B2323] dark:text-[#E06D6D]" />
                  <h3 className="text-base font-semibold text-stone-900 dark:text-zinc-100">
                    Rutinitas Belajar — Hari {activeDay.dayNumber}
                  </h3>
                  <span className="rounded border border-stone-200 dark:border-zinc-700 bg-[#FAF9F6] dark:bg-zinc-900 px-2 py-0.5 text-[11px] font-semibold text-stone-700 dark:text-zinc-300">
                    {completedSessionCount}/4 sesi selesai
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-stone-500 dark:text-zinc-400">
                  Pilih sesi untuk fokus belajar dan atur timer otomatis sesuai durasi sesi.
                </p>
              </div>

              {/* Session Focus Timer */}
              <div className="flex items-center gap-2 rounded-lg border border-stone-200 dark:border-zinc-700 bg-[#FAF9F6] dark:bg-zinc-900/70 px-3 py-2 shrink-0">
                <Timer className="h-4 w-4 text-[#8B2323] dark:text-[#E06D6D]" />
                <span className="text-xs font-medium text-stone-500 dark:text-zinc-400 hidden sm:inline">
                  {activeSessionMeta.shortLabel}:
                </span>
                <span
                  className={`font-mono text-sm font-bold tabular-nums ${
                    timerSecondsLeft === 0
                      ? 'text-[#2E6B4E] dark:text-[#49A078]'
                      : 'text-stone-900 dark:text-zinc-100'
                  }`}
                >
                  {formatClock(timerSecondsLeft)}
                </span>
                <button
                  type="button"
                  onClick={() => setTimerRunning((r) => !r)}
                  aria-label={timerRunning ? 'Jeda timer' : 'Mulai timer'}
                  className="inline-flex items-center gap-1 rounded border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-2 py-1 text-[11px] font-semibold text-stone-800 dark:text-zinc-200 hover:bg-stone-100 dark:hover:bg-zinc-700 transition-colors"
                >
                  {timerRunning ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                  <span>{timerRunning ? 'Jeda' : 'Mulai'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTimerRunning(false);
                    setTimerSecondsLeft(activeSessionMeta.minutes * 60);
                  }}
                  aria-label="Reset timer"
                  className="inline-flex items-center justify-center rounded border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 p-1 text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-700 transition-colors"
                  title={`Reset ke ${activeSessionMeta.minutes} menit`}
                >
                  <RotateCcw className="h-3 w-3" />
                </button>
              </div>
            </div>

            {/* 4 Session Selector Grid */}
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {ROUTINE_SESSIONS.map((sess) => {
                const isSelected = activeSession === sess.id;
                const isSessDone = !!daySessionMap[sess.id];
                const statusLabel = getSessionStatusLabel(sess.id);

                return (
                  <div
                    key={sess.id}
                    onClick={() => switchSession(sess.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        switchSession(sess.id);
                      }
                    }}
                    className={`group cursor-pointer rounded-lg border p-3.5 transition-colors flex flex-col justify-between ${
                      isSelected
                        ? 'border-[#8B2323] bg-[#8B2323]/[0.06] dark:border-[#E06D6D] dark:bg-[#E06D6D]/[0.10]'
                        : 'border-stone-200 dark:border-zinc-800 bg-[#FAF9F6] dark:bg-zinc-900/40 hover:border-stone-400 dark:hover:border-zinc-600'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[11px] font-semibold uppercase tracking-wider ${
                            isSelected
                              ? 'text-[#8B2323] dark:text-[#E06D6D]'
                              : 'text-stone-500 dark:text-zinc-400'
                          }`}
                        >
                          {sess.shortLabel} · {sess.minutes}m
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleRoutineDone(sess.id);
                          }}
                          aria-label={`Tandai ${sess.shortLabel} ${sess.title} selesai`}
                          className={`h-5 w-5 rounded border flex items-center justify-center transition-colors shrink-0 ${
                            isSessDone
                              ? 'border-[#2E6B4E] bg-[#2E6B4E] text-white dark:border-[#49A078] dark:bg-[#2E6B4E]'
                              : 'border-stone-300 dark:border-zinc-600 bg-white dark:bg-zinc-900 text-transparent hover:border-stone-500'
                          }`}
                        >
                          <Check className="h-3 w-3" />
                        </button>
                      </div>

                      <div className="mt-1 text-sm font-semibold text-stone-900 dark:text-zinc-100">
                        {sess.title}
                      </div>
                      <p className="mt-1 text-[11px] leading-snug text-stone-600 dark:text-zinc-400">
                        {sess.description}
                      </p>
                    </div>

                    <div className="mt-2.5 pt-2 border-t border-stone-200/70 dark:border-zinc-800/80 flex items-center justify-between text-[11px]">
                      <span
                        className={`font-semibold ${
                          isSessDone
                            ? 'text-[#2E6B4E] dark:text-[#49A078]'
                            : isSelected
                            ? 'text-[#8B2323] dark:text-[#E06D6D]'
                            : 'text-stone-500 dark:text-zinc-400'
                        }`}
                      >
                        {statusLabel}
                      </span>
                      <span className="text-stone-400 dark:text-zinc-500">
                        {isSelected ? 'Aktif' : 'Buka'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* ================= SESI 1 — MATERI (60 MENIT) ================= */}
          {activeSession === 'materi' && (
            <div className="space-y-5">
              <div className="rounded-xl border border-stone-200 dark:border-zinc-800 bg-[#FAF9F6] dark:bg-zinc-900/50 px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-stone-900 dark:text-zinc-100">
                  <BookOpen className="h-4 w-4 text-[#8B2323] dark:text-[#E06D6D]" />
                  <span>Sesi 1 — Materi (60 menit): Konsep &amp; Prosedur Operasional</span>
                </div>
                <span className="text-xs text-stone-500 dark:text-zinc-400">
                  {activeDay.sections.length} pokok bahasan
                </span>
              </div>

              {activeDay.sections.map((sec, idx) => {
                const audioKey = `${activeDay.id}-sec-${idx}`;
                const isPlayingThis = audio.isSpeaking && audio.activeKey === audioKey;

                return (
                  <section
                    key={sec.title}
                    className="rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#14171E] p-6"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-base sm:text-lg font-semibold text-stone-900 dark:text-zinc-100">
                        {idx + 1}. {sec.title}
                      </h3>
                      <span className="text-xs font-semibold text-stone-500 dark:text-zinc-400">
                        {sec.levelTag}
                        {sec.jpTitle ? ` · ${sec.jpTitle}` : ''}
                      </span>
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-zinc-400">
                      {sec.summary}
                    </p>

                    <ul className="mt-4 space-y-2.5">
                      {sec.keyPoints.map((point, pIdx) => (
                        <li
                          key={pIdx}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-stone-800 dark:text-zinc-200"
                        >
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#8B2323] dark:bg-[#E06D6D] shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {sec.exampleJp && (
                      <div className="mt-5 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF9F6] dark:bg-zinc-900/60 p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-zinc-400">
                              Contoh Kalimat &amp; Prosedur Jepang
                            </p>
                            <p className="font-jp text-base sm:text-lg font-medium text-stone-900 dark:text-zinc-100 leading-relaxed">
                              {sec.exampleJp.jp}
                            </p>
                            {showFurigana && (
                              <p className="font-jp text-xs text-stone-500 dark:text-zinc-400">
                                {sec.exampleJp.reading}
                              </p>
                            )}
                            <p className="text-xs sm:text-sm text-stone-700 dark:text-zinc-300 pt-1">
                              {sec.exampleJp.id}
                            </p>
                          </div>

                          {audio.ttsAvailable && (
                            <button
                              type="button"
                              onClick={() =>
                                isPlayingThis
                                  ? audio.stop()
                                  : audio.speak(sec.exampleJp!.jp, audioKey, 0.95)
                              }
                              aria-label={isPlayingThis ? 'Hentikan audio' : 'Putar audio contoh'}
                              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                                isPlayingThis
                                  ? 'border-[#8B2323] bg-[#8B2323] text-white'
                                  : 'border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-700 dark:text-zinc-200 hover:bg-stone-100 dark:hover:bg-zinc-800'
                              }`}
                            >
                              {isPlayingThis ? (
                                <Square className="h-3.5 w-3.5" />
                              ) : (
                                <Volume2 className="h-3.5 w-3.5" />
                              )}
                              <span>{isPlayingThis ? 'Berhenti' : 'Dengar'}</span>
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </section>
                );
              })}

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    toggleRoutineDone('materi', true);
                    switchSession('kosakata');
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#8B2323] dark:bg-[#B23434] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#731c1c] transition-colors"
                >
                  <span>Tandai Sesi 1 Selesai &amp; Lanjut ke Kosakata</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* ================= SESI 2 — KOSAKATA (45 MENIT) ================= */}
          {activeSession === 'kosakata' && (
            <section className="rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#14171E] p-6 space-y-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-stone-200 dark:border-zinc-800">
                <div>
                  <h3 className="text-base font-semibold text-stone-900 dark:text-zinc-100 flex items-center gap-2">
                    <Layers className="h-4 w-4 text-[#8B2323] dark:text-[#E06D6D]" />
                    <span>
                      Sesi 2 — Kosakata (45 menit): {activeDay.glossary.length} Kosakata &amp;
                      Contoh Penggunaan
                    </span>
                  </h3>
                  <p className="mt-0.5 text-xs text-stone-500 dark:text-zinc-400">
                    Progres hafalan hari ini: {masteredVocabCount} dari {activeDay.glossary.length}{' '}
                    kosakata sudah hafal.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setVocabMode('flashcard')}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      vocabMode === 'flashcard'
                        ? 'border-stone-900 bg-stone-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                        : 'border-stone-200 dark:border-zinc-700 text-stone-700 dark:text-zinc-300 hover:bg-stone-50 dark:hover:bg-zinc-800'
                    }`}
                  >
                    Kartu Hafalan
                  </button>
                  <button
                    type="button"
                    onClick={() => setVocabMode('list')}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      vocabMode === 'list'
                        ? 'border-stone-900 bg-stone-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                        : 'border-stone-200 dark:border-zinc-700 text-stone-700 dark:text-zinc-300 hover:bg-stone-50 dark:hover:bg-zinc-800'
                    }`}
                  >
                    Daftar Lengkap ({activeDay.glossary.length})
                  </button>
                </div>
              </div>

              {/* Vocab Progress Bar */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-stone-600 dark:text-zinc-400">
                    Target: Hafalkan seluruh {activeDay.glossary.length} kata + contoh kalimatnya
                  </span>
                  <span className="font-semibold text-[#2E6B4E] dark:text-[#49A078]">
                    {Math.round((masteredVocabCount / Math.max(1, activeDay.glossary.length)) * 100)}%
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-stone-100 dark:bg-zinc-800 overflow-hidden">
                  <div
                    className="h-full bg-[#2E6B4E] dark:bg-[#49A078] transition-all duration-300"
                    style={{
                      width: `${Math.round(
                        (masteredVocabCount / Math.max(1, activeDay.glossary.length)) * 100
                      )}%`,
                    }}
                  />
                </div>
              </div>

              {vocabMode === 'flashcard' && activeFlashcard && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-stone-600 dark:text-zinc-400">
                      Kartu {safeCardIdx + 1} dari {filteredVocabEntries.length}
                      {onlyUnmastered ? ' (filter belum hafal)' : ''}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setOnlyUnmastered((v) => !v);
                        setCardIndex(0);
                        setCardRevealed(false);
                      }}
                      className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                        onlyUnmastered
                          ? 'border-[#8B2323] bg-[#8B2323]/10 text-[#8B2323] dark:border-[#E06D6D] dark:text-[#E06D6D]'
                          : 'border-stone-200 dark:border-zinc-700 text-stone-600 dark:text-zinc-400 hover:bg-stone-50 dark:hover:bg-zinc-800'
                      }`}
                    >
                      {onlyUnmastered ? 'Tampilkan Semua Kata' : 'Fokus Yang Belum Hafal'}
                    </button>
                  </div>

                  {/* Flashcard Body */}
                  {(() => {
                    const { term, idx } = activeFlashcard;
                    const isMastered = !!vocabMastered[getTermKey(activeDay.id, idx)];
                    const termAudioKey = `${activeDay.id}-fc-term-${idx}`;
                    const exAudioKey = `${activeDay.id}-fc-ex-${idx}`;
                    const isPlayingTerm = audio.isSpeaking && audio.activeKey === termAudioKey;
                    const isPlayingEx = audio.isSpeaking && audio.activeKey === exAudioKey;

                    return (
                      <div className="rounded-xl border border-stone-200 dark:border-zinc-700 bg-[#FAF9F6] dark:bg-zinc-900/50 p-6">
                        <div className="flex items-start justify-between gap-3">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-zinc-400">
                            Istilah #{idx + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleVocabMastered(idx)}
                            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1 text-xs font-semibold transition-colors ${
                              isMastered
                                ? 'border-[#2E6B4E] bg-[#2E6B4E] text-white'
                                : 'border-stone-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-stone-700 dark:text-zinc-200 hover:bg-stone-100 dark:hover:bg-zinc-700'
                            }`}
                          >
                            <Check className="h-3.5 w-3.5" />
                            <span>{isMastered ? 'Sudah Hafal' : 'Tandai Hafal'}</span>
                          </button>
                        </div>

                        <div className="mt-4 text-center py-4">
                          <div className="font-jp text-2xl sm:text-3xl font-bold text-stone-900 dark:text-zinc-100">
                            {term.jp}
                          </div>
                          {showFurigana && (
                            <div className="mt-1.5 font-jp text-sm text-stone-500 dark:text-zinc-400">
                              {term.reading}
                            </div>
                          )}

                          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                            {audio.ttsAvailable && (
                              <button
                                type="button"
                                onClick={() =>
                                  isPlayingTerm
                                    ? audio.stop()
                                    : audio.speak(term.jp, termAudioKey, 0.9)
                                }
                                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                                  isPlayingTerm
                                    ? 'border-[#8B2323] bg-[#8B2323] text-white'
                                    : 'border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-stone-700 dark:text-zinc-200 hover:bg-stone-100'
                                }`}
                              >
                                {isPlayingTerm ? (
                                  <Square className="h-3.5 w-3.5" />
                                ) : (
                                  <Volume2 className="h-3.5 w-3.5" />
                                )}
                                <span>{isPlayingTerm ? 'Berhenti' : 'Dengar Kata'}</span>
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => setCardRevealed((r) => !r)}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-900 dark:border-zinc-200 bg-stone-900 dark:bg-zinc-100 px-3.5 py-1.5 text-xs font-semibold text-white dark:text-zinc-900 hover:opacity-90 transition-opacity"
                            >
                              {cardRevealed ? (
                                <EyeOff className="h-3.5 w-3.5" />
                              ) : (
                                <Eye className="h-3.5 w-3.5" />
                              )}
                              <span>
                                {cardRevealed
                                  ? 'Sembunyikan Arti'
                                  : 'Lihat Arti & Contoh Kalimat'}
                              </span>
                            </button>
                          </div>
                        </div>

                        {cardRevealed && (
                          <div className="mt-4 pt-4 border-t border-stone-200 dark:border-zinc-700 space-y-3">
                            <div>
                              <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-zinc-400">
                                Arti Bahasa Indonesia
                              </div>
                              <div className="mt-0.5 text-base font-semibold text-stone-900 dark:text-zinc-100">
                                {term.id}
                              </div>
                              {term.note && (
                                <div className="mt-0.5 text-xs text-stone-500 dark:text-zinc-400">
                                  Catatan: {term.note}
                                </div>
                              )}
                            </div>

                            {term.exampleJp && (
                              <div className="rounded-lg border border-stone-200 dark:border-zinc-700 bg-white dark:bg-[#14171E] p-3.5 flex items-start justify-between gap-3">
                                <div className="space-y-1">
                                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8B2323] dark:text-[#E06D6D]">
                                    Contoh Penggunaan di Hotel
                                  </div>
                                  <div className="font-jp text-sm sm:text-base font-medium text-stone-900 dark:text-zinc-100">
                                    {term.exampleJp}
                                  </div>
                                  {showFurigana && term.exampleReading && (
                                    <div className="font-jp text-xs text-stone-500 dark:text-zinc-400">
                                      {term.exampleReading}
                                    </div>
                                  )}
                                  {term.exampleId && (
                                    <div className="text-xs text-stone-700 dark:text-zinc-300 pt-0.5">
                                      {term.exampleId}
                                    </div>
                                  )}
                                </div>

                                {audio.ttsAvailable && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      isPlayingEx
                                        ? audio.stop()
                                        : audio.speak(term.exampleJp!, exAudioKey, 0.94)
                                    }
                                    aria-label="Dengar contoh kalimat"
                                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors shrink-0 ${
                                      isPlayingEx
                                        ? 'border-[#8B2323] bg-[#8B2323] text-white'
                                        : 'border-stone-300 dark:border-zinc-700 text-stone-700 dark:text-zinc-200 hover:bg-stone-100 dark:hover:bg-zinc-800'
                                    }`}
                                  >
                                    {isPlayingEx ? (
                                      <Square className="h-3.5 w-3.5" />
                                    ) : (
                                      <Volume2 className="h-3.5 w-3.5" />
                                    )}
                                    <span>{isPlayingEx ? 'Stop' : 'Dengar'}</span>
                                  </button>
                                )}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })()}

                  {/* Flashcard Navigation */}
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      disabled={safeCardIdx <= 0}
                      onClick={() => {
                        setCardIndex((i) => Math.max(0, i - 1));
                        setCardRevealed(false);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 dark:border-zinc-700 px-3.5 py-2 text-xs font-medium text-stone-800 dark:text-zinc-200 hover:bg-stone-50 dark:hover:bg-zinc-800 disabled:opacity-40 disabled:pointer-events-none transition-colors"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span>Sebelumnya</span>
                    </button>

                    <button
                      type="button"
                      disabled={safeCardIdx >= filteredVocabEntries.length - 1}
                      onClick={() => {
                        setCardIndex((i) =>
                          Math.min(filteredVocabEntries.length - 1, i + 1)
                        );
                        setCardRevealed(false);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 dark:border-zinc-700 px-3.5 py-2 text-xs font-medium text-stone-800 dark:text-zinc-200 hover:bg-stone-50 dark:hover:bg-zinc-800 disabled:opacity-40 disabled:pointer-events-none transition-colors"
                    >
                      <span>Berikutnya</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {vocabMode === 'list' && (
                <div className="divide-y divide-stone-200 dark:divide-zinc-800">
                  {activeDay.glossary.map((term, tIdx) => {
                    const termKey = `${activeDay.id}-list-term-${tIdx}`;
                    const exKey = `${activeDay.id}-list-ex-${tIdx}`;
                    const isPlayingTerm = audio.isSpeaking && audio.activeKey === termKey;
                    const isPlayingEx = audio.isSpeaking && audio.activeKey === exKey;
                    const isMastered = !!vocabMastered[getTermKey(activeDay.id, tIdx)];

                    return (
                      <div key={tIdx} className="py-4 first:pt-1 last:pb-1 space-y-2.5">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-baseline gap-2">
                              <span className="text-xs font-semibold text-stone-400 dark:text-zinc-500">
                                {tIdx + 1}.
                              </span>
                              <span className="font-jp text-base font-bold text-stone-900 dark:text-zinc-100">
                                {term.jp}
                              </span>
                              {showFurigana && (
                                <span className="font-jp text-xs text-stone-500 dark:text-zinc-400">
                                  ({term.reading})
                                </span>
                              )}
                            </div>
                            <div className="mt-1 text-sm font-medium text-stone-800 dark:text-zinc-200">
                              {term.id}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {audio.ttsAvailable && (
                              <button
                                type="button"
                                onClick={() =>
                                  isPlayingTerm
                                    ? audio.stop()
                                    : audio.speak(term.jp, termKey, 0.92)
                                }
                                aria-label={`Putar pelafalan ${term.jp}`}
                                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                                  isPlayingTerm
                                    ? 'border-[#8B2323] bg-[#8B2323] text-white'
                                    : 'border-stone-200 dark:border-zinc-700 text-stone-700 dark:text-zinc-200 hover:bg-stone-100 dark:hover:bg-zinc-800'
                                }`}
                              >
                                {isPlayingTerm ? (
                                  <Square className="h-3.5 w-3.5" />
                                ) : (
                                  <Volume2 className="h-3.5 w-3.5" />
                                )}
                                <span>Kata</span>
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => toggleVocabMastered(tIdx)}
                              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                                isMastered
                                  ? 'border-[#2E6B4E] bg-[#2E6B4E] text-white'
                                  : 'border-stone-300 dark:border-zinc-700 text-stone-700 dark:text-zinc-300 hover:bg-stone-50 dark:hover:bg-zinc-800'
                              }`}
                            >
                              <Check className="h-3.5 w-3.5" />
                              <span>{isMastered ? 'Hafal' : 'Tandai'}</span>
                            </button>
                          </div>
                        </div>

                        {term.exampleJp && (
                          <div className="rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF9F6] dark:bg-zinc-900/50 p-3 flex items-start justify-between gap-3">
                            <div className="space-y-0.5">
                              <div className="font-jp text-xs sm:text-sm font-medium text-stone-900 dark:text-zinc-100">
                                {term.exampleJp}
                              </div>
                              {showFurigana && term.exampleReading && (
                                <div className="font-jp text-[11px] text-stone-500 dark:text-zinc-400">
                                  {term.exampleReading}
                                </div>
                              )}
                              {term.exampleId && (
                                <div className="text-xs text-stone-600 dark:text-zinc-300 pt-0.5">
                                  {term.exampleId}
                                </div>
                              )}
                            </div>
                            {audio.ttsAvailable && (
                              <button
                                type="button"
                                onClick={() =>
                                  isPlayingEx
                                    ? audio.stop()
                                    : audio.speak(term.exampleJp!, exKey, 0.94)
                                }
                                aria-label="Dengar contoh penggunaan"
                                className={`p-1.5 rounded-lg border transition-colors shrink-0 ${
                                  isPlayingEx
                                    ? 'border-[#8B2323] bg-[#8B2323] text-white'
                                    : 'border-stone-200 dark:border-zinc-700 text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800'
                                }`}
                              >
                                {isPlayingEx ? (
                                  <Square className="h-3.5 w-3.5" />
                                ) : (
                                  <Volume2 className="h-3.5 w-3.5" />
                                )}
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="pt-3 border-t border-stone-200 dark:border-zinc-800 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    toggleRoutineDone('kosakata', true);
                    switchSession('latihan');
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#8B2323] dark:bg-[#B23434] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#731c1c] transition-colors"
                >
                  <span>Tandai Sesi 2 Selesai &amp; Lanjut ke Latihan</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </section>
          )}

          {/* ================= SESI 3 — LATIHAN (45 MENIT, 15-20 SOAL) ================= */}
          {activeSession === 'latihan' && (
            <section className="rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#14171E] p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stone-200 dark:border-zinc-800">
                <div>
                  <h3 className="text-base font-semibold text-stone-900 dark:text-zinc-100 flex items-center gap-2">
                    <ListChecks className="h-4 w-4 text-[#8B2323] dark:text-[#E06D6D]" />
                    <span>
                      Sesi 3 — Latihan (45 menit): {dailyQuestions.length} Soal Hari{' '}
                      {activeDay.dayNumber}
                    </span>
                  </h3>
                  <p className="mt-0.5 text-xs text-stone-500 dark:text-zinc-400">
                    Soal gabungan teori (学科) &amp; praktik (実技). Jawaban salah otomatis masuk ke
                    Sesi 4 Evaluasi.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  <span className="rounded border border-stone-200 dark:border-zinc-700 bg-[#FAF9F6] dark:bg-zinc-900 px-2.5 py-1 font-semibold text-stone-800 dark:text-zinc-200">
                    Terjawab: {answeredPracticeCount}/{dailyQuestions.length}
                  </span>
                  {answeredPracticeCount > 0 && (
                    <>
                      <span className="rounded border border-[#2E6B4E]/40 bg-[#2E6B4E]/10 px-2.5 py-1 font-semibold text-[#2E6B4E] dark:text-[#49A078]">
                        Benar: {correctPracticeCount}
                      </span>
                      {wrongPracticeQuestions.length > 0 && (
                        <span className="rounded border border-[#8B2323]/40 bg-[#8B2323]/10 px-2.5 py-1 font-semibold text-[#8B2323] dark:text-[#E06D6D]">
                          Salah: {wrongPracticeQuestions.length}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={handleResetDailyQuiz}
                        className="inline-flex items-center gap-1 rounded-lg border border-stone-300 dark:border-zinc-700 px-2.5 py-1 font-medium text-stone-700 dark:text-zinc-300 hover:bg-stone-50 dark:hover:bg-zinc-800 transition-colors"
                      >
                        <RotateCcw className="h-3 w-3" />
                        <span>Reset Latihan</span>
                      </button>
                    </>
                  )}
                </div>
              </div>

              <div className="space-y-5">
                {dailyQuestions.map((q, qIdx) => {
                  const picked = dayQuizMap[q.id];
                  const hasAnswered = picked !== undefined;
                  const isCorrect = picked === q.correctIndex;
                  const stemAudioKey = `${activeDay.id}-q-${q.id}`;
                  const isPlayingStem = audio.isSpeaking && audio.activeKey === stemAudioKey;

                  return (
                    <div
                      key={q.id}
                      className="rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF9F6] dark:bg-zinc-900/40 p-4 sm:p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-stone-900 dark:text-zinc-100">
                            Soal {qIdx + 1} / {dailyQuestions.length}
                          </span>
                          {q.hotelPart && (
                            <span className="rounded border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-2 py-0.5 font-semibold text-stone-700 dark:text-zinc-300">
                              {q.hotelPart === 'jitsugi' ? 'Praktik (実技)' : 'Teori (学科)'}
                            </span>
                          )}
                          {q.topicLabel && (
                            <span className="text-stone-500 dark:text-zinc-400">
                              {q.topicLabel}
                            </span>
                          )}
                        </div>

                        {audio.ttsAvailable && (
                          <button
                            type="button"
                            onClick={() =>
                              isPlayingStem
                                ? audio.stop()
                                : audio.speak(q.stemJp, stemAudioKey, 0.94)
                            }
                            aria-label="Dengarkan soal"
                            className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[11px] font-medium transition-colors ${
                              isPlayingStem
                                ? 'border-[#8B2323] bg-[#8B2323] text-white'
                                : 'border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-600 dark:text-zinc-300 hover:bg-stone-100'
                            }`}
                          >
                            {isPlayingStem ? (
                              <Square className="h-3 w-3" />
                            ) : (
                              <Volume2 className="h-3 w-3" />
                            )}
                            <span>{isPlayingStem ? 'Stop' : 'Dengar'}</span>
                          </button>
                        )}
                      </div>

                      <p className="text-xs font-medium text-stone-500 dark:text-zinc-400">
                        {q.promptInstruction}
                      </p>

                      {q.visual && <QuestionVisual visualId={q.visual} noticeBox={q.noticeBox} />}

                      {!q.visual && q.noticeBox && (
                        <div className="rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-3 text-xs">
                          <div className="font-semibold text-stone-900 dark:text-zinc-100">
                            {q.noticeBox.title}
                          </div>
                          {q.noticeBox.lines.map((line, lIdx) => (
                            <div key={lIdx} className="mt-1 text-stone-600 dark:text-zinc-300">
                              {line}
                            </div>
                          ))}
                        </div>
                      )}

                      <div>
                        <p className="font-jp text-sm sm:text-base font-semibold text-stone-900 dark:text-zinc-100 leading-relaxed">
                          {q.stemJp}
                        </p>
                        {showFurigana && q.stemReading && (
                          <p className="mt-1 font-jp text-xs text-stone-500 dark:text-zinc-400">
                            {q.stemReading}
                          </p>
                        )}
                      </div>

                      <div className="grid gap-2 sm:grid-cols-1">
                        {q.options.map((opt, oIdx) => {
                          const isPicked = picked === oIdx;
                          const isRightOpt = oIdx === q.correctIndex;
                          let optClass =
                            'border-stone-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-800 dark:text-zinc-200 hover:border-stone-400 dark:hover:border-zinc-500';
                          if (hasAnswered) {
                            if (isRightOpt) {
                              optClass =
                                'border-[#2E6B4E] bg-[#2E6B4E]/10 text-[#1F4F38] dark:border-[#49A078] dark:bg-[#49A078]/15 dark:text-[#A4E3C1] font-medium';
                            } else if (isPicked) {
                              optClass =
                                'border-[#8B2323] bg-[#8B2323]/10 text-[#8B2323] dark:border-[#E06D6D] dark:bg-[#E06D6D]/15 dark:text-[#F4A6A6]';
                            } else {
                              optClass =
                                'border-stone-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/40 text-stone-400 dark:text-zinc-500';
                            }
                          }

                          return (
                            <button
                              key={oIdx}
                              type="button"
                              onClick={() => handleAnswerDailyQuestion(q.id, oIdx)}
                              className={`text-left rounded-lg border px-3.5 py-2.5 text-xs sm:text-sm transition-colors ${optClass}`}
                            >
                              <div className="flex items-start gap-2">
                                <span className="font-bold shrink-0">{opt.label}.</span>
                                <div className="min-w-0">
                                  <div className="font-jp">{opt.jp}</div>
                                  {showFurigana && opt.reading && (
                                    <div className="font-jp text-[11px] opacity-80 mt-0.5">
                                      {opt.reading}
                                    </div>
                                  )}
                                  {hasAnswered && opt.en && (
                                    <div className="text-[11px] opacity-80 mt-0.5">{opt.en}</div>
                                  )}
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {hasAnswered && (() => {
                        const pickedOpt = picked !== undefined ? q.options[picked] : undefined;
                        const rightOpt = q.options[q.correctIndex];
                        return (
                          <div className="space-y-2">
                            {!isCorrect && (
                              <div className="grid gap-2 sm:grid-cols-2 text-xs">
                                <div className="rounded-lg border border-red-200 dark:border-red-900/60 bg-red-50/70 dark:bg-red-950/30 p-3 text-red-950 dark:text-red-100 space-y-1">
                                  <div className="font-bold text-[#8B2323] dark:text-[#E06D6D]">
                                    Kenapa Pilihan Anda Salah
                                  </div>
                                  <p className="leading-relaxed">
                                    {pickedOpt ? (
                                      <>
                                        Anda memilih{' '}
                                        <span className="font-semibold">
                                          {pickedOpt.label}. {pickedOpt.jp}
                                        </span>
                                        {pickedOpt.en ? ` (${pickedOpt.en})` : ''}. Pilihan ini tidak
                                        tepat untuk konteks/prosedur soal ini.
                                      </>
                                    ) : (
                                      'Jawaban belum dipilih.'
                                    )}
                                  </p>
                                </div>
                                {rightOpt && (
                                  <div className="rounded-lg border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/70 dark:bg-emerald-950/30 p-3 text-emerald-950 dark:text-emerald-100 space-y-1">
                                    <div className="font-bold text-[#2E6B4E] dark:text-[#49A078]">
                                      Jawaban yang Benar
                                    </div>
                                    <p className="font-semibold leading-relaxed">
                                      {rightOpt.label}. <span className="font-jp">{rightOpt.jp}</span>
                                      {rightOpt.en ? (
                                        <span className="font-normal"> — {rightOpt.en}</span>
                                      ) : null}
                                    </p>
                                  </div>
                                )}
                              </div>
                            )}

                            <div className="rounded-lg border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#14171E] p-3.5 text-xs leading-relaxed space-y-1">
                              <div>
                                <span
                                  className={`font-semibold ${
                                    isCorrect
                                      ? 'text-[#2E6B4E] dark:text-[#49A078]'
                                      : 'text-[#8B2323] dark:text-[#E06D6D]'
                                  }`}
                                >
                                  {isCorrect
                                    ? 'Jawaban Anda Benar — '
                                    : 'Analisis & Pembahasan — '}
                                </span>
                                <span className="text-stone-700 dark:text-zinc-300">
                                  {q.explanation}
                                </span>
                              </div>
                              {q.takeaway && (
                                <div className="text-[11px] font-medium text-stone-500 dark:text-zinc-400">
                                  Poin penting: {q.takeaway}
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  );
                })}
              </div>

              {answeredPracticeCount > 0 && answeredPracticeCount === dailyQuestions.length && (
                <div className="rounded-xl border border-stone-200 dark:border-zinc-800 bg-[#FAF9F6] dark:bg-zinc-900/50 p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h4 className="text-sm font-bold text-stone-900 dark:text-zinc-100">
                        Ringkasan Analisis Hasil Latihan Hari {activeDay.dayNumber}
                      </h4>
                      <p className="text-xs text-stone-600 dark:text-zinc-400">
                        Skor akhir: {correctPracticeCount}/{dailyQuestions.length} benar (
                        {Math.round((correctPracticeCount / dailyQuestions.length) * 100)}%) ·{' '}
                        {wrongPracticeQuestions.length === 0
                          ? 'Semua soal berhasil dijawab dengan benar!'
                          : `${wrongPracticeQuestions.length} soal perlu dipahami alasannya & diulang di Sesi 4.`}
                      </p>
                    </div>
                    {wrongPracticeQuestions.length > 0 && (
                      <button
                        type="button"
                        onClick={() => switchSession('evaluasi')}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#8B2323] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#731c1c] transition-colors"
                      >
                        <span>Ulangi Soal Salah di Sesi 4</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>

                  {wrongPracticeQuestions.length > 0 && (
                    <div className="space-y-2.5">
                      {wrongPracticeQuestions.map((wq, wIdx) => {
                        const wrongPick = dayQuizMap[wq.id];
                        const wrongOpt = wrongPick !== undefined ? wq.options[wrongPick] : undefined;
                        const rightOpt = wq.options[wq.correctIndex];
                        return (
                          <div
                            key={wq.id}
                            className="rounded-lg border border-red-200 dark:border-red-900/50 bg-white dark:bg-[#14171E] p-3.5 text-xs space-y-1.5"
                          >
                            <div className="font-semibold text-stone-900 dark:text-zinc-100">
                              Salah #{wIdx + 1}: <span className="font-jp">{wq.stemJp}</span>
                            </div>
                            <div className="grid gap-1.5 sm:grid-cols-2">
                              <p className="text-[#8B2323] dark:text-[#E06D6D]">
                                <span className="font-semibold">Pilihan Anda (Salah): </span>
                                {wrongOpt ? `${wrongOpt.label}. ${wrongOpt.jp}` : '—'}
                              </p>
                              <p className="text-[#2E6B4E] dark:text-[#49A078]">
                                <span className="font-semibold">Jawaban Benar: </span>
                                {rightOpt ? `${rightOpt.label}. ${rightOpt.jp}` : '—'}
                              </p>
                            </div>
                            <p className="text-stone-700 dark:text-zinc-300 leading-relaxed">
                              <span className="font-semibold">Kenapa salah: </span>
                              {wq.explanation}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* Optional link to full timed exam in Tryout */}
              <div className="rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF9F6] dark:bg-zinc-900/50 p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-stone-600 dark:text-zinc-400">
                  Ingin ujian berwaktu penuh? Paket terkait:{' '}
                  <span className="font-semibold text-stone-900 dark:text-zinc-100">
                    {activeExamConfig.shortLabel} ({activeExamConfig.questions.length} soal)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onLaunchTryout(activeDay.recommendedTestId)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-stone-800 dark:text-zinc-200 hover:bg-stone-100 dark:hover:bg-zinc-800 transition-colors"
                >
                  <span>Buka Ujian Penuh di Tryout</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    toggleRoutineDone('latihan', true);
                    switchSession('evaluasi');
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#8B2323] dark:bg-[#B23434] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#731c1c] transition-colors"
                >
                  <span>Tandai Sesi 3 Selesai &amp; Lanjut ke Evaluasi</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </section>
          )}

          {/* ================= SESI 4 — EVALUASI (30 MENIT) ================= */}
          {activeSession === 'evaluasi' && (
            <div className="space-y-5">
              {/* Part A: Retry Incorrect Questions */}
              <section className="rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#14171E] p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-stone-200 dark:border-zinc-800">
                  <div>
                    <h3 className="text-base font-semibold text-stone-900 dark:text-zinc-100 flex items-center gap-2">
                      <RotateCcw className="h-4 w-4 text-[#8B2323] dark:text-[#E06D6D]" />
                      <span>Sesi 4 — Evaluasi (30 menit): Mengulang Soal yang Salah</span>
                    </h3>
                    <p className="mt-0.5 text-xs text-stone-500 dark:text-zinc-400">
                      Jawab ulang soal yang salah dari Sesi 3 Latihan maupun riwayat Tryout modul
                      ini hingga benar.
                    </p>
                  </div>

                  {evaluationItems.length > 0 && (
                    <div className="flex items-center gap-2 text-xs">
                      <span className="rounded border border-stone-200 dark:border-zinc-700 bg-[#FAF9F6] dark:bg-zinc-900 px-2.5 py-1 font-semibold text-stone-800 dark:text-zinc-200">
                        Diperbaiki: {retriedCorrectCount}/{evaluationItems.length}
                      </span>
                      {Object.keys(dayRetryMap).length > 0 && (
                        <button
                          type="button"
                          onClick={handleResetRetries}
                          className="inline-flex items-center gap-1 rounded-lg border border-stone-300 dark:border-zinc-700 px-2.5 py-1 font-medium text-stone-700 dark:text-zinc-300 hover:bg-stone-50 dark:hover:bg-zinc-800 transition-colors"
                        >
                          <RotateCcw className="h-3 w-3" />
                          <span>Reset Uji Ulang</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {evaluationItems.length === 0 ? (
                  answeredPracticeCount === 0 ? (
                    <div className="rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF9F6] dark:bg-zinc-900/40 p-5 text-center space-y-3">
                      <p className="text-sm font-medium text-stone-800 dark:text-zinc-200">
                        Anda belum mengerjakan soal di Sesi 3 — Latihan untuk Hari{' '}
                        {activeDay.dayNumber}.
                      </p>
                      <p className="text-xs text-stone-500 dark:text-zinc-400">
                        Kerjakan 15–20 soal latihan terlebih dahulu agar soal yang salah otomatis
                        dikumpulkan di sini.
                      </p>
                      <button
                        type="button"
                        onClick={() => switchSession('latihan')}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#8B2323] dark:bg-[#B23434] px-4 py-2 text-xs font-semibold text-white hover:bg-[#731c1c] transition-colors"
                      >
                        <span>Kerjakan Sesi 3 — Latihan Sekarang</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div className="rounded-lg border border-[#2E6B4E]/40 bg-[#2E6B4E]/10 p-5 space-y-2">
                      <div className="flex items-center gap-2 text-sm font-semibold text-[#1F4F38] dark:text-[#A4E3C1]">
                        <CheckCircle2 className="h-4 w-4" />
                        <span>
                          Tidak ada soal salah! ({correctPracticeCount}/{answeredPracticeCount} soal
                          latihan benar)
                        </span>
                      </div>
                      <p className="text-xs text-stone-700 dark:text-zinc-300">
                        Pertahankan pemahaman ini dengan menuliskan rangkuman prosedur atau istilah
                        kunci pada catatan belajar di bawah.
                      </p>
                    </div>
                  )
                ) : (
                  <div className="space-y-4">
                    {evaluationItems.map(({ question: q, source, prevPicked }, idx) => {
                      const retryPicked = dayRetryMap[q.id];
                      const hasRetried = retryPicked !== undefined;
                      const isRetryCorrect = retryPicked === q.correctIndex;
                      const prevOpt =
                        prevPicked !== undefined ? q.options[prevPicked] : undefined;

                      return (
                        <div
                          key={q.id}
                          className="rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF9F6] dark:bg-zinc-900/40 p-4 space-y-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-bold text-stone-900 dark:text-zinc-100">
                                Ulang #{idx + 1}
                              </span>
                              <span className="rounded border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-2 py-0.5 font-medium text-stone-600 dark:text-zinc-300">
                                {source === 'tryout' ? 'Dari Riwayat Tryout' : 'Dari Sesi 3 Latihan'}
                              </span>
                              {prevOpt && (
                                <span className="text-[#8B2323] dark:text-[#E06D6D] font-medium">
                                  Sebelumnya memilih: {prevOpt.label}
                                </span>
                              )}
                            </div>
                            {hasRetried && (
                              <span
                                className={`font-semibold ${
                                  isRetryCorrect
                                    ? 'text-[#2E6B4E] dark:text-[#49A078]'
                                    : 'text-[#8B2323] dark:text-[#E06D6D]'
                                }`}
                              >
                                {isRetryCorrect ? 'Berhasil Diperbaiki' : 'Masih Salah — Coba Lagi'}
                              </span>
                            )}
                          </div>

                          {q.visual && <QuestionVisual visualId={q.visual} noticeBox={q.noticeBox} />}

                          <p className="font-jp text-sm font-semibold text-stone-900 dark:text-zinc-100">
                            {q.stemJp}
                          </p>
                          {showFurigana && q.stemReading && (
                            <p className="font-jp text-xs text-stone-500 dark:text-zinc-400">
                              {q.stemReading}
                            </p>
                          )}

                          <div className="grid gap-2">
                            {q.options.map((opt, oIdx) => {
                              const isPicked = retryPicked === oIdx;
                              const isRightOpt = oIdx === q.correctIndex;
                              let cls =
                                'border-stone-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-800 dark:text-zinc-200 hover:border-stone-400';
                              if (hasRetried) {
                                if (isRightOpt && isRetryCorrect) {
                                  cls =
                                    'border-[#2E6B4E] bg-[#2E6B4E]/10 text-[#1F4F38] dark:border-[#49A078] dark:bg-[#49A078]/15 dark:text-[#A4E3C1] font-medium';
                                } else if (isPicked && !isRightOpt) {
                                  cls =
                                    'border-[#8B2323] bg-[#8B2323]/10 text-[#8B2323] dark:border-[#E06D6D] dark:bg-[#E06D6D]/15 dark:text-[#F4A6A6]';
                                }
                              }

                              return (
                                <button
                                  key={oIdx}
                                  type="button"
                                  onClick={() => handleAnswerRetry(q.id, oIdx)}
                                  className={`text-left rounded-lg border px-3 py-2 text-xs sm:text-sm transition-colors ${cls}`}
                                >
                                  <span className="font-bold mr-1.5">{opt.label}.</span>
                                  <span className="font-jp">{opt.jp}</span>
                                </button>
                              );
                            })}
                          </div>

                          {hasRetried && (() => {
                            const retryOpt =
                              retryPicked !== undefined ? q.options[retryPicked] : undefined;
                            const rightOpt = q.options[q.correctIndex];
                            return (
                              <div className="rounded-lg border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#14171E] p-3.5 text-xs leading-relaxed space-y-2">
                                {!isRetryCorrect && retryOpt && (
                                  <div className="rounded border border-red-200 dark:border-red-900/50 bg-red-50/70 dark:bg-red-950/30 p-2.5 text-red-950 dark:text-red-100">
                                    <span className="font-bold text-[#8B2323] dark:text-[#E06D6D]">
                                      Kenapa pilihan {retryOpt.label} masih salah:{' '}
                                    </span>
                                    <span>
                                      {retryOpt.jp}
                                      {retryOpt.en ? ` (${retryOpt.en})` : ''} belum sesuai
                                      dengan aturan soal.
                                    </span>
                                  </div>
                                )}
                                {rightOpt && (
                                  <div className="rounded border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/70 dark:bg-emerald-950/30 p-2.5 text-emerald-950 dark:text-emerald-100">
                                    <span className="font-bold text-[#2E6B4E] dark:text-[#49A078]">
                                      Jawaban yang Benar:{' '}
                                    </span>
                                    <span className="font-semibold">
                                      {rightOpt.label}. <span className="font-jp">{rightOpt.jp}</span>
                                    </span>
                                    {rightOpt.en ? ` — ${rightOpt.en}` : ''}
                                  </div>
                                )}
                                <div className="text-stone-700 dark:text-zinc-300">
                                  <span className="font-semibold text-stone-900 dark:text-zinc-100">
                                    Analisis &amp; Pembahasan:{' '}
                                  </span>
                                  {q.explanation}
                                </div>
                                {q.takeaway && (
                                  <div className="text-[11px] font-medium text-stone-500 dark:text-zinc-400">
                                    Poin penting: {q.takeaway}
                                  </div>
                                )}
                              </div>
                            );
                          })()}
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>

              {/* Part B: Daily Study Notes */}
              <section className="rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#14171E] p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-stone-200 dark:border-zinc-800">
                  <div>
                    <h3 className="text-base font-semibold text-stone-900 dark:text-zinc-100 flex items-center gap-2">
                      <FileText className="h-4 w-4 text-[#8B2323] dark:text-[#E06D6D]" />
                      <span>Catatan Belajar Harian — Hari {activeDay.dayNumber}</span>
                    </h3>
                    <p className="mt-0.5 text-xs text-stone-500 dark:text-zinc-400">
                      Catat poin prosedur operasional, jebakan soal, dan kosakata yang perlu
                      diingat sebelum ujian.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {evaluationItems.length > 0 && (
                      <button
                        type="button"
                        onClick={insertWrongQuestionsToNotes}
                        className="inline-flex items-center gap-1 rounded-lg border border-stone-300 dark:border-zinc-700 bg-[#FAF9F6] dark:bg-zinc-900 px-2.5 py-1.5 text-xs font-medium text-stone-700 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800 transition-colors"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Sisipkan Soal Salah</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={insertUnmasteredVocabToNotes}
                      className="inline-flex items-center gap-1 rounded-lg border border-stone-300 dark:border-zinc-700 bg-[#FAF9F6] dark:bg-zinc-900 px-2.5 py-1.5 text-xs font-medium text-stone-700 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800 transition-colors"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Sisipkan Kosakata Prioritas</span>
                    </button>
                  </div>
                </div>

                <textarea
                  value={activeNoteText}
                  onChange={(e) =>
                    setDailyNotes((prev) => ({
                      ...prev,
                      [activeDay.id]: e.target.value,
                    }))
                  }
                  rows={7}
                  placeholder={`Tulis catatan penting untuk Hari ${activeDay.dayNumber} (${activeDay.title})...\nContoh: Urutan posisi tamu, sudut ojigi, atau kata keigo yang masih tertukar.`}
                  className="w-full rounded-lg border border-stone-300 dark:border-zinc-700 bg-[#FAF9F6] dark:bg-zinc-900/60 p-3.5 text-sm leading-relaxed text-stone-900 dark:text-zinc-100 placeholder:text-stone-400 dark:placeholder:text-zinc-500 focus:border-[#8B2323] dark:focus:border-[#E06D6D] focus:outline-none"
                />

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-zinc-400">
                  <span>
                    {activeNoteText.length} karakter · Tersimpan otomatis di perangkat ini
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowNotesArchive((v) => !v)}
                    className="font-semibold text-[#8B2323] dark:text-[#E06D6D] hover:underline"
                  >
                    {showNotesArchive
                      ? 'Tutup Arsip Catatan'
                      : `Lihat Arsip Catatan 21 Hari (${daysWithNotes.length})`}
                  </button>
                </div>

                {showNotesArchive && (
                  <div className="pt-3 border-t border-stone-200 dark:border-zinc-800 space-y-2.5">
                    {daysWithNotes.length === 0 ? (
                      <p className="text-xs text-stone-500 dark:text-zinc-400">
                        Belum ada catatan tersimpan di hari mana pun.
                      </p>
                    ) : (
                      daysWithNotes.map((d) => (
                        <div
                          key={d.id}
                          className="rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF9F6] dark:bg-zinc-900/50 p-3 flex items-start justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-stone-900 dark:text-zinc-100">
                              Hari {d.dayNumber} — {d.title}
                            </div>
                            <p className="mt-1 text-xs text-stone-600 dark:text-zinc-400 line-clamp-2 whitespace-pre-line">
                              {dailyNotes[d.id]}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleSelectDay(d.id)}
                            className="shrink-0 rounded border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-2.5 py-1 text-[11px] font-semibold text-stone-700 dark:text-zinc-200 hover:bg-stone-100 dark:hover:bg-zinc-800"
                          >
                            Buka
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                )}

                <div className="pt-2 border-t border-stone-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => toggleRoutineDone('evaluasi', true)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 dark:border-zinc-700 px-3.5 py-2 text-xs font-semibold text-stone-800 dark:text-zinc-200 hover:bg-stone-50 dark:hover:bg-zinc-800 transition-colors"
                  >
                    <Check className="h-3.5 w-3.5 text-[#2E6B4E]" />
                    <span>Tandai Sesi 4 Selesai</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      toggleRoutineDone('evaluasi', true);
                      if (!isCompleted) {
                        onToggleDayComplete(activeDay.id);
                      }
                      if (nextDay) {
                        handleSelectDay(nextDay.id);
                        switchSession('materi');
                      }
                    }}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#2E6B4E] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#24563e] transition-colors"
                  >
                    <span>
                      {nextDay
                        ? `Selesaikan Hari ${activeDay.dayNumber} & Lanjut ke Hari ${nextDay.dayNumber}`
                        : 'Selesaikan Hari 21'}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </section>
            </div>
          )}

          {/* Prev / Next Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              disabled={!prevDay}
              onClick={() => prevDay && handleSelectDay(prevDay.id)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-[#14171E] px-4 py-2 text-xs sm:text-sm font-medium text-stone-800 dark:text-zinc-200 hover:bg-stone-50 dark:hover:bg-zinc-800 disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>{prevDay ? `Hari ${prevDay.dayNumber}` : 'Awal Kurikulum'}</span>
            </button>

            <button
              type="button"
              onClick={() => onLaunchTryout(activeDay.recommendedTestId)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#8B2323] dark:bg-[#B23434] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#731c1c] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Tes: {activeExamConfig.shortLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              disabled={!nextDay}
              onClick={() => nextDay && handleSelectDay(nextDay.id)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-[#14171E] px-4 py-2 text-xs sm:text-sm font-medium text-stone-800 dark:text-zinc-200 hover:bg-stone-50 dark:hover:bg-zinc-800 disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0"
            >
              <span>{nextDay ? `Hari ${nextDay.dayNumber}` : 'Hari Terakhir'}</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Right Sidebar: Routine Summary, Exam Card & 21-Day Jump Grid */}
        <aside className="lg:col-span-4 space-y-5">
          {/* Daily Routine Summary Card */}
          <div className="rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#14171E] p-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-stone-900 dark:text-zinc-100">
                Ringkasan 4 Sesi (180 Menit)
              </h3>
              <span className="text-xs font-semibold text-[#2E6B4E] dark:text-[#49A078]">
                {completedSessionCount}/4 selesai
              </span>
            </div>
            <div className="mt-3 space-y-2">
              {ROUTINE_SESSIONS.map((sess) => {
                const isDone = !!daySessionMap[sess.id];
                const isActive = activeSession === sess.id;
                return (
                  <button
                    key={sess.id}
                    type="button"
                    onClick={() => switchSession(sess.id)}
                    className={`w-full rounded-lg border px-3 py-2.5 text-left transition-colors flex items-center justify-between gap-2 ${
                      isActive
                        ? 'border-[#8B2323] bg-[#8B2323]/[0.06] dark:border-[#E06D6D] dark:bg-[#E06D6D]/10'
                        : 'border-stone-200 dark:border-zinc-800 bg-[#FAF9F6] dark:bg-zinc-900/40 hover:border-stone-400'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-stone-900 dark:text-zinc-100">
                        {sess.shortLabel} — {sess.title}
                      </div>
                      <div className="text-[11px] text-stone-500 dark:text-zinc-400">
                        {sess.minutes} menit · {getSessionStatusLabel(sess.id)}
                      </div>
                    </div>
                    <span
                      className={`h-5 w-5 rounded border flex items-center justify-center shrink-0 ${
                        isDone
                          ? 'border-[#2E6B4E] bg-[#2E6B4E] text-white'
                          : 'border-stone-300 dark:border-zinc-600 text-transparent'
                      }`}
                    >
                      <Check className="h-3 w-3" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Exam Card */}
          <div className="rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#14171E] p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-zinc-400">
              <Award className="h-4 w-4 text-[#8B2323] dark:text-[#E06D6D]" />
              <span>Tes Materi &amp; Evaluasi</span>
            </div>
            <h3 className="mt-2 text-base font-semibold text-stone-900 dark:text-zinc-100">
              {activeExamConfig.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-stone-600 dark:text-zinc-400">
              {activeExamConfig.focusDescription}
            </p>

            <div className="mt-4 pt-3 border-t border-stone-200 dark:border-zinc-800 grid grid-cols-3 gap-2 text-center">
              <div>
                <div className="text-[11px] text-stone-500 dark:text-zinc-400">Jumlah</div>
                <div className="text-sm font-bold text-stone-900 dark:text-zinc-100">
                  {activeExamConfig.questions.length} soal
                </div>
              </div>
              <div>
                <div className="text-[11px] text-stone-500 dark:text-zinc-400">Target Lulus</div>
                <div className="text-sm font-bold text-stone-900 dark:text-zinc-100">
                  {activeExamConfig.passingScore}%
                </div>
              </div>
              <div>
                <div className="text-[11px] text-stone-500 dark:text-zinc-400">Skor Terbaik</div>
                <div
                  className={`text-sm font-bold ${
                    activeExamStats.passed
                      ? 'text-[#2E6B4E] dark:text-[#49A078]'
                      : 'text-stone-900 dark:text-zinc-100'
                  }`}
                >
                  {activeExamStats.attempts > 0 ? `${activeExamStats.bestPct}%` : 'Belum'}
                </div>
              </div>
            </div>

            {activeDay.moduleId === 'exam-simulation' ? (
              <div className="mt-4 space-y-2">
                <button
                  type="button"
                  onClick={() => onLaunchTryout('tryout-hotel-sim-1')}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#8B2323] dark:bg-[#B23434] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#731c1c] transition-colors"
                >
                  <span>Simulasi Prometric SSW 1 (36 Soal)</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onLaunchTryout('tryout-hotel-sim-2')}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-stone-900 dark:bg-zinc-100 px-4 py-2.5 text-xs font-semibold text-white dark:text-zinc-900 hover:bg-stone-800 dark:hover:bg-zinc-200 transition-colors"
                >
                  <span>Simulasi Prometric SSW 2 (70 Soal)</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onLaunchTryout(activeExamConfig.id)}
                className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-lg bg-stone-900 dark:bg-zinc-100 px-4 py-2.5 text-xs font-semibold text-white dark:text-zinc-900 hover:bg-stone-800 dark:hover:bg-zinc-200 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Mulai Tes di Tab Tryout</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Compact 21-Day Jump Grid */}
          <div className="rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#14171E] p-5">
            <h3 className="text-sm font-semibold text-stone-900 dark:text-zinc-100">
              Peta Cepat 21 Hari
            </h3>
            <div className="mt-3 grid grid-cols-7 gap-1.5">
              {HOTEL_21_DAYS.map((day) => {
                const isCurrent = day.id === activeDay.id;
                const isDone = completedSet.has(day.id);
                return (
                  <button
                    key={day.id}
                    type="button"
                    onClick={() => handleSelectDay(day.id)}
                    title={day.title}
                    className={`h-8 rounded-lg border text-xs font-semibold transition-colors ${
                      isCurrent
                        ? 'border-stone-900 bg-stone-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                        : isDone
                        ? 'border-[#2E6B4E]/50 bg-[#2E6B4E]/10 text-[#2E6B4E] dark:border-[#49A078]/40 dark:bg-[#49A078]/15 dark:text-[#49A078]'
                        : 'border-stone-200 dark:border-zinc-800 bg-[#FAF9F6] dark:bg-zinc-900/40 text-stone-700 dark:text-zinc-300 hover:border-stone-400'
                    }`}
                  >
                    {day.dayNumber}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
