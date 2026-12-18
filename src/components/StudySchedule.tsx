import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Clock,
  Keyboard,
  Languages,
  Layers,
  Pause,
  PenLine,
  Play,
  RotateCcw,
  Sparkles,
  Square,
  Timer,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  getQuestionDailyConnections,
  GRAMMAR_LOOKUP,
  KANJI_LOOKUP,
  SCHEDULE_TRACKS,
  TRYOUT_QUESTION_MAP,
  VOCAB_LOOKUP,
} from '../data/studyScheduleData';
import { TRYOUT_EXAMS, TryoutExamConfig } from '../data/tryoutsIndex';
import { useJapaneseAudio } from '../hooks/useJapaneseAudio';
import { localizeMasteryTier } from '../lib/i18n';
import { getMasteryTier } from '../lib/srs';
import {
  AppLanguage,
  GrammarItem,
  KanjiItem,
  ScheduleDay,
  ScheduleTrackId,
  SessionRecord,
  SRSState,
  TryoutQuestion,
  VocabItem,
} from '../types/study';
import { OptionVisual, QuestionVisual } from './QuestionVisual';
import { DrillKind, KanaGroupFilter, ScriptSubMode } from './ScriptStudio';
import { VocabSubMode } from './VocabularyStudio';

interface StudyScheduleProps {
  lang?: AppLanguage;
  activeTrack: ScheduleTrackId;
  completedDayIds: string[];
  srsMap: Record<string, SRSState>;
  sessions: SessionRecord[];
  showFurigana: boolean;
  showRomaji: boolean;
  onChangeTrack: (track: ScheduleTrackId) => void;
  onToggleDayComplete: (dayId: string) => void;
  onLaunchVocab: (mode: VocabSubMode, vocabIds: string[], label: string) => void;
  onLaunchScript: (opts: {
    mode: ScriptSubMode;
    kanaGroup?: KanaGroupFilter;
    drillKind?: DrillKind;
    kanjiIds?: string[];
  }) => void;
  onLaunchGrammar: (mode: 'reference' | 'drill', grammarId?: string, drillIds?: string[]) => void;
  onLaunchTryout: (examId: TryoutExamConfig['id']) => void;
}

export const StudySchedule: React.FC<StudyScheduleProps> = ({
  lang = 'id',
  activeTrack,
  completedDayIds,
  srsMap,
  sessions,
  showFurigana,
  showRomaji,
  onChangeTrack,
  onToggleDayComplete,
  onLaunchVocab,
  onLaunchScript,
  onLaunchGrammar,
  onLaunchTryout,
}) => {
  const track = SCHEDULE_TRACKS[activeTrack];
  const [selectedDayNum, setSelectedDayNum] = useState<number>(() => {
    const firstPending = track.days.find((d) => !completedDayIds.includes(d.id));
    return firstPending?.dayNumber ?? 1;
  });
  const [showAllDayVocab, setShowAllDayVocab] = useState(false);
  const [checkpointOpen, setCheckpointOpen] = useState(false);
  const [sampleAnswers, setSampleAnswers] = useState<Record<string, number>>({});
  const [showTranscript, setShowTranscript] = useState<Record<string, boolean>>({});
  const [completedBlocks, setCompletedBlocks] = useState<Record<string, boolean>>({});
  const [timerDurationMin, setTimerDurationMin] = useState<number>(25);
  const [timerSecondsLeft, setTimerSecondsLeft] = useState<number>(25 * 60);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);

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

  const selectTimerPreset = (minutes: number) => {
    setTimerRunning(false);
    setTimerDurationMin(minutes);
    setTimerSecondsLeft(minutes * 60);
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const { speak, speakDialogue, stop, isSpeaking, activeKey } = useJapaneseAudio();

  const activeDay: ScheduleDay = useMemo(() => {
    return (
      track.days.find((d) => d.dayNumber === selectedDayNum) ?? track.days[0]
    );
  }, [selectedDayNum, track.days]);

  const completedInTrack = useMemo(
    () => track.days.filter((d) => completedDayIds.includes(d.id)).length,
    [completedDayIds, track.days]
  );

  const progressPct = Math.round((completedInTrack / track.days.length) * 100);

  const dayVocab: VocabItem[] = useMemo(
    () =>
      activeDay.vocabIds
        .map((id) => VOCAB_LOOKUP[id])
        .filter((v): v is VocabItem => Boolean(v)),
    [activeDay.vocabIds]
  );

  const dayKanji: KanjiItem[] = useMemo(
    () =>
      activeDay.kanjiIds
        .map((id) => KANJI_LOOKUP[id])
        .filter((k): k is KanjiItem => Boolean(k)),
    [activeDay.kanjiIds]
  );

  const dayGrammar: GrammarItem[] = useMemo(
    () =>
      activeDay.grammarIds
        .map((id) => GRAMMAR_LOOKUP[id])
        .filter((g): g is GrammarItem => Boolean(g)),
    [activeDay.grammarIds]
  );

  const daySampleQuestions: TryoutQuestion[] = useMemo(
    () =>
      activeDay.sampleQuestionIds
        .map((id) => TRYOUT_QUESTION_MAP[id])
        .filter((q): q is TryoutQuestion => Boolean(q)),
    [activeDay.sampleQuestionIds]
  );

  const sampleStats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    for (const q of daySampleQuestions) {
      const chosen = sampleAnswers[`${activeDay.id}_${q.id}`];
      if (chosen !== undefined) {
        answered++;
        if (chosen === q.correctIndex) correct++;
      }
    }
    return { answered, correct, total: daySampleQuestions.length };
  }, [activeDay.id, daySampleQuestions, sampleAnswers]);

  const checkpointQuestions: TryoutQuestion[] = useMemo(
    () =>
      (activeDay.checkpointExam?.questionIds ?? [])
        .map((id) => TRYOUT_QUESTION_MAP[id])
        .filter((q): q is TryoutQuestion => Boolean(q)),
    [activeDay.checkpointExam]
  );

  const checkpointStats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    for (const q of checkpointQuestions) {
      const chosen = sampleAnswers[`${activeDay.id}_${q.id}`];
      if (chosen !== undefined) {
        answered++;
        if (chosen === q.correctIndex) correct++;
      }
    }
    const pct = answered > 0 ? Math.round((correct / checkpointQuestions.length) * 100) : 0;
    return { answered, correct, total: checkpointQuestions.length, pct };
  }, [activeDay.id, checkpointQuestions, sampleAnswers]);

  const recommendedExam = useMemo(
    () =>
      activeDay.recommendedTryoutId
        ? TRYOUT_EXAMS.find((e) => e.id === activeDay.recommendedTryoutId)
        : undefined,
    [activeDay.recommendedTryoutId]
  );

  const recommendedExamLatest = useMemo(
    () =>
      recommendedExam
        ? sessions.find(
            (s) => s.mode === recommendedExam.id || s.tryoutId === recommendedExam.id
          )
        : undefined,
    [recommendedExam, sessions]
  );

  const handleSelectTrack = (nextTrack: ScheduleTrackId) => {
    onChangeTrack(nextTrack);
    const nextDays = SCHEDULE_TRACKS[nextTrack].days;
    const firstPending = nextDays.find((d) => !completedDayIds.includes(d.id));
    setSelectedDayNum(firstPending?.dayNumber ?? 1);
    setShowAllDayVocab(false);
    setCheckpointOpen(false);
  };

  const handleJumpNextDay = () => {
    const firstPending = track.days.find((d) => !completedDayIds.includes(d.id));
    if (firstPending) {
      setSelectedDayNum(firstPending.dayNumber);
      setShowAllDayVocab(false);
      setCheckpointOpen(false);
    }
  };

  const visibleVocab = showAllDayVocab ? dayVocab : dayVocab.slice(0, 8);
  const isDayDone = completedDayIds.includes(activeDay.id);

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
      {/* Header & Track Selector */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-stone-200 pb-5 dark:border-zinc-800">
        <div>
          <p className="text-xs font-medium text-stone-500 dark:text-zinc-400">
            Rencana Belajar Terstruktur · Terhubung ke Kotoba, Kanji, Tata Bahasa & Contoh Soal
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-stone-900 dark:text-zinc-100">
            Jadwal Belajar JFT A2 (14, 20 &amp; 30 Hari)
          </h1>
        </div>

        <div
          role="tablist"
          aria-label="Pilih jalur jadwal"
          className="flex flex-wrap items-center gap-1 rounded-lg bg-stone-200/70 p-1 dark:bg-zinc-900"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTrack === '14d'}
            onClick={() => handleSelectTrack('14d')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeTrack === '14d'
                ? 'bg-white text-stone-900 shadow-xs dark:bg-zinc-800 dark:text-white'
                : 'text-stone-600 hover:text-stone-900 dark:text-zinc-400 dark:hover:text-zinc-200'
            }`}
          >
            14 Hari · Kilat 6 Jam/Hari
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTrack === '20d'}
            onClick={() => handleSelectTrack('20d')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeTrack === '20d'
                ? 'bg-white text-stone-900 shadow-xs dark:bg-zinc-800 dark:text-white'
                : 'text-stone-600 hover:text-stone-900 dark:text-zinc-400 dark:hover:text-zinc-200'
            }`}
          >
            20 Hari · Sudah Bisa Kana
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTrack === '30d'}
            onClick={() => handleSelectTrack('30d')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeTrack === '30d'
                ? 'bg-white text-stone-900 shadow-xs dark:bg-zinc-800 dark:text-white'
                : 'text-stone-600 hover:text-stone-900 dark:text-zinc-400 dark:hover:text-zinc-200'
            }`}
          >
            30 Hari · Belum Bisa Kana
          </button>
        </div>
      </div>

      {/* Track Overview & Progress Bar */}
      <div className="rounded-xl border border-stone-200 bg-white p-5 dark:border-zinc-800 dark:bg-[#14171E]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-2xl space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-zinc-400">
              <CalendarDays className="h-3.5 w-3.5 text-indigo-700 dark:text-indigo-400" aria-hidden="true" />
              <span className="font-semibold text-stone-900 dark:text-zinc-100">
                {track.label} ({track.subtitle})
              </span>
              <span aria-hidden="true">·</span>
              <span>{track.dailyPace}</span>
            </div>
            <p className="text-sm text-stone-600 dark:text-zinc-300">{track.audience}</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="min-w-[160px]">
              <div className="flex items-center justify-between text-xs">
                <span className="text-stone-500 dark:text-zinc-400">Progres Jadwal</span>
                <span className="font-mono-num font-semibold text-stone-900 dark:text-zinc-100">
                  {completedInTrack}/{track.days.length} hari ({progressPct}%)
                </span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-zinc-800">
                <div
                  className="h-full bg-indigo-700 transition-all dark:bg-indigo-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
            {completedInTrack < track.days.length && (
              <button
                type="button"
                onClick={handleJumpNextDay}
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-medium text-stone-800 hover:bg-stone-50 whitespace-nowrap shrink-0 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                <span>Ke Hari Berikutnya</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {track.dailyTip && (
          <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50/70 px-4 py-2.5 text-xs text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/25 dark:text-amber-200">
            <strong className="font-semibold">Tips Belajar Efektif:</strong> {track.dailyTip}
          </div>
        )}

        {(track.prioritySections || track.priorityGrammarChips || track.studyResources) && (
          <details className="mt-4 rounded-lg border border-stone-200 bg-[#FAF9F6] px-4 py-3 dark:border-zinc-800 dark:bg-[#10131A]">
            <summary className="cursor-pointer select-none text-xs font-semibold text-stone-800 dark:text-zinc-200">
              Ringkasan Prioritas Program 14 Hari: 4 Bagian JFT-Basic, 20 Pola Tata Bahasa Wajib &amp; Referensi Belajar
            </summary>
            <div className="mt-4 space-y-5 border-t border-stone-200 pt-4 dark:border-zinc-800">
              {track.prioritySections && (
                <div>
                  <h3 className="text-xs font-semibold text-stone-700 dark:text-zinc-300">
                    4 Bagian Utama yang Diprioritaskan di JFT-Basic
                  </h3>
                  <div className="mt-2 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                    {track.prioritySections.map((sec, sIdx) => (
                      <div
                        key={sec.titleJp}
                        className="rounded-lg border border-stone-200 bg-white p-3 dark:border-zinc-800 dark:bg-[#14171E]"
                      >
                        <div className="font-mono-num text-[11px] font-semibold text-indigo-700 dark:text-indigo-400">
                          0{sIdx + 1}. {sec.titleJp}
                        </div>
                        <div className="mt-0.5 text-xs font-semibold text-stone-900 dark:text-zinc-100">
                          {sec.titleId}
                        </div>
                        <p className="mt-1 text-[11px] leading-relaxed text-stone-600 dark:text-zinc-400">
                          {sec.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {track.priorityGrammarChips && (
                <div>
                  <h3 className="text-xs font-semibold text-stone-700 dark:text-zinc-300">
                    Materi Wajib Dikuasai (20 Pola Prioritas + Bentuk Potensial, Pasif &amp; Kamus)
                  </h3>
                  <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {track.priorityGrammarChips.map((item) => (
                      <button
                        key={item.pattern}
                        type="button"
                        onClick={() => onLaunchGrammar('reference', item.grammarId)}
                        className="flex items-center justify-between gap-2 rounded-lg border border-stone-200 bg-white px-3 py-2 text-left text-xs transition-colors hover:border-indigo-400 dark:border-zinc-800 dark:bg-[#14171E] dark:hover:border-indigo-600"
                      >
                        <span className="font-jp font-semibold text-stone-900 dark:text-zinc-100">
                          {item.pattern}
                        </span>
                        <span className="text-[11px] text-stone-500 dark:text-zinc-400">
                          {item.functionId}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {track.studyResources && (
                <div>
                  <h3 className="text-xs font-semibold text-stone-700 dark:text-zinc-300">
                    Sumber Belajar Pendukung
                  </h3>
                  <div className="mt-2 grid gap-2.5 sm:grid-cols-3">
                    {track.studyResources.map((res) => (
                      <div
                        key={res.name}
                        className="rounded-lg border border-stone-200 bg-white p-3 dark:border-zinc-800 dark:bg-[#14171E]"
                      >
                        <div className="text-xs font-semibold text-stone-900 dark:text-zinc-100">
                          {res.name}
                        </div>
                        <p className="mt-1 text-[11px] text-stone-600 dark:text-zinc-400">
                          {res.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </details>
        )}
      </div>

      {/* Two-Column Schedule Workspace */}
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Left Column: Day Selector List */}
        <aside className="lg:col-span-4 rounded-xl border border-stone-200 bg-white overflow-hidden dark:border-zinc-800 dark:bg-[#14171E]">
          <div className="border-b border-stone-100 px-4 py-3 text-xs font-semibold text-stone-700 dark:border-zinc-800 dark:text-zinc-300">
            Daftar Hari ({track.days.length} Hari)
          </div>
          <div className="max-h-[760px] divide-y divide-stone-100 overflow-y-auto dark:divide-zinc-800/80">
            {track.days.map((day, idx) => {
              const prevPhase = idx > 0 ? track.days[idx - 1].phase : '';
              const showPhaseHeader = day.phase !== prevPhase;
              const isSelected = day.dayNumber === activeDay.dayNumber;
              const done = completedDayIds.includes(day.id);

              return (
                <React.Fragment key={day.id}>
                  {showPhaseHeader && (
                    <div className="bg-[#FAF9F6] px-4 py-2 text-[11px] font-semibold text-stone-500 dark:bg-[#10131A] dark:text-zinc-400">
                      {day.phase}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedDayNum(day.dayNumber);
                      setShowAllDayVocab(false);
                      setCheckpointOpen(false);
                    }}
                    className={`flex w-full items-start justify-between gap-3 px-4 py-3 text-left transition-colors ${
                      isSelected
                        ? 'bg-indigo-50/70 dark:bg-indigo-950/30'
                        : 'hover:bg-stone-50 dark:hover:bg-zinc-800/40'
                    }`}
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      {done ? (
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400"
                          aria-hidden="true"
                        />
                      ) : (
                        <Circle
                          className="mt-0.5 h-4 w-4 shrink-0 text-stone-300 dark:text-zinc-600"
                          aria-hidden="true"
                        />
                      )}
                      <div className="min-w-0">
                        <div className="truncate text-xs font-semibold text-stone-900 dark:text-zinc-100">
                          {day.title}
                        </div>
                        <div className="mt-0.5 text-[11px] text-stone-500 dark:text-zinc-400">
                          {day.vocabIds.length} kotoba · {day.sampleQuestionIds.length} soal
                          {day.recommendedTryoutId
                            ? ' · Tryout 50 Soal'
                            : day.checkpointExam
                              ? ` · Ujian ${day.checkpointExam.questionIds.length} Soal`
                              : ''}
                        </div>
                      </div>
                    </div>
                    <span className="font-mono-num shrink-0 text-[11px] text-stone-500 dark:text-zinc-400">
                      ~{day.estimatedMinutes}m
                    </span>
                  </button>
                </React.Fragment>
              );
            })}
          </div>
        </aside>

        {/* Right Column: Active Day Content & Connected Resources */}
        <div className="lg:col-span-8 space-y-6">
          {/* Day Overview & Checklist */}
          <section className="rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E]">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-100 pb-4 dark:border-zinc-800">
              <div>
                <p className="text-xs text-stone-500 dark:text-zinc-400">
                  {activeDay.phase} · Estimasi {activeDay.estimatedMinutes} menit
                </p>
                <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-stone-900 dark:text-zinc-100">
                  {activeDay.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => onToggleDayComplete(activeDay.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isDayDone
                    ? 'border border-emerald-500 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200'
                    : 'bg-indigo-700 text-white hover:bg-indigo-800 dark:bg-indigo-600 dark:hover:bg-indigo-500'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>{isDayDone ? 'Hari Selesai' : 'Tandai Hari Selesai'}</span>
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-stone-700 dark:text-zinc-300">
              {activeDay.focusSummary}
            </p>

            {/* Interactive Focus Timer & Daily Study Method */}
            <div className="mt-4 grid gap-3 rounded-lg border border-stone-200 bg-[#FAF9F6] p-4 sm:grid-cols-12 dark:border-zinc-800 dark:bg-[#10131A]">
              <div className="sm:col-span-6 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-stone-800 dark:text-zinc-200">
                    <Timer className="h-3.5 w-3.5 text-indigo-700 dark:text-indigo-400" aria-hidden="true" />
                    <span>Timer Fokus Sesi Belajar</span>
                  </span>
                  <span className="font-mono-num text-lg font-bold text-stone-900 dark:text-white">
                    {formatTimer(timerSecondsLeft)}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {[15, 25, 30, 60].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => selectTimerPreset(m)}
                      className={`rounded-md border px-2 py-1 font-mono-num text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                        timerDurationMin === m
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-800 dark:border-indigo-500 dark:bg-indigo-950/40 dark:text-indigo-200'
                          : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50 dark:border-zinc-700 dark:bg-[#14171E] dark:text-zinc-300'
                      }`}
                    >
                      {m}m
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      if (timerSecondsLeft === 0) setTimerSecondsLeft(timerDurationMin * 60);
                      setTimerRunning((r) => !r);
                    }}
                    className="inline-flex items-center gap-1 rounded-md bg-indigo-700 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-indigo-800 whitespace-nowrap shrink-0 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                  >
                    {timerRunning ? (
                      <>
                        <Pause className="h-3 w-3" aria-hidden="true" />
                        <span>Jeda</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3 w-3" aria-hidden="true" />
                        <span>{timerSecondsLeft === 0 ? 'Mulai Ulang' : 'Mulai'}</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => selectTimerPreset(timerDurationMin)}
                    aria-label="Reset timer"
                    className="rounded-md border border-stone-200 bg-white p-1 text-stone-600 hover:bg-stone-50 dark:border-zinc-700 dark:bg-[#14171E] dark:text-zinc-300"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="sm:col-span-6 border-t border-stone-200 pt-3 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0 dark:border-zinc-800">
                <div className="text-xs font-semibold text-stone-800 dark:text-zinc-200">
                  Metode Cepat Hafal (Anti Lupa):
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-stone-600 dark:text-zinc-400">
                  1. Putar audio &amp; tulis kanji di kanvas (ingat bentuk) · 2. Uji kecepatan di{' '}
                  <strong className="text-stone-800 dark:text-zinc-200">Pasangan Cepat</strong> · 3. Ketik ulang dari suara di{' '}
                  <strong className="text-stone-800 dark:text-zinc-200">Dikte &amp; Ketik</strong>.
                </p>
              </div>
            </div>

            {activeDay.dailyBlocks && activeDay.dailyBlocks.length > 0 && (
              <div className="mt-4 rounded-lg border border-stone-200 bg-[#FAF9F6] p-4 dark:border-zinc-800 dark:bg-[#10131A]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="flex items-center gap-1.5 text-xs font-semibold text-stone-800 dark:text-zinc-200">
                    <Clock className="h-3.5 w-3.5 text-indigo-700 dark:text-indigo-400" aria-hidden="true" />
                    <span>
                      Jadwal Sesi Harian (Klik untuk centang selesai ·{' '}
                      {activeDay.estimatedMinutes >= 120
                        ? `${Math.round(activeDay.estimatedMinutes / 60)} Jam / ${activeDay.estimatedMinutes} Menit`
                        : `${activeDay.estimatedMinutes} Menit`}
                      )
                    </span>
                  </h3>
                  <span className="font-mono-num text-[11px] font-semibold text-indigo-700 dark:text-indigo-400">
                    {activeDay.dailyBlocks.filter((b) => completedBlocks[`${activeDay.id}:${b.topic}`]).length}/
                    {activeDay.dailyBlocks.length} sesi selesai
                  </span>
                </div>
                <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {activeDay.dailyBlocks.map((block) => {
                    const blockKey = `${activeDay.id}:${block.topic}`;
                    const blockDone = Boolean(completedBlocks[blockKey]);
                    return (
                      <div
                        key={block.topic}
                        className={`rounded-lg border px-3 py-2.5 transition-colors ${
                          blockDone
                            ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/30'
                            : 'border-stone-200 bg-white dark:border-zinc-800 dark:bg-[#14171E]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setCompletedBlocks((prev) => ({
                                ...prev,
                                [blockKey]: !blockDone,
                              }))
                            }
                            className="flex min-w-0 items-center gap-1.5 text-left"
                          >
                            {blockDone ? (
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                            ) : (
                              <Circle className="h-3.5 w-3.5 shrink-0 text-stone-300 dark:text-zinc-600" aria-hidden="true" />
                            )}
                            <span
                              className={`truncate text-xs font-semibold ${
                                blockDone
                                  ? 'text-emerald-900 line-through dark:text-emerald-200'
                                  : 'text-stone-900 dark:text-zinc-100'
                              }`}
                            >
                              {block.topic}
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              selectTimerPreset(block.minutes);
                              setTimerRunning(true);
                            }}
                            title="Set timer sesi ini"
                            className="font-mono-num shrink-0 text-[11px] font-semibold text-indigo-700 hover:underline dark:text-indigo-400"
                          >
                            {block.minutes}m
                          </button>
                        </div>
                        {block.note && (
                          <p className="mt-1 pl-5 text-[11px] text-stone-500 dark:text-zinc-400">
                            {block.note}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="mt-4 rounded-lg bg-[#FAF9F6] p-4 dark:bg-[#10131A]">
              <h3 className="text-xs font-semibold text-stone-700 dark:text-zinc-300">
                Target aktivitas hari ke-{activeDay.dayNumber}
              </h3>
              <ul className="mt-2 space-y-1.5 text-xs text-stone-600 dark:text-zinc-400">
                {activeDay.checklistTasks.map((task, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="font-mono-num text-indigo-700 dark:text-indigo-400">
                      0{i + 1}.
                    </span>
                    <span>{task}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Active Recall Quick Launchers */}
          <section className="rounded-xl border border-stone-200 bg-white p-5 dark:border-zinc-800 dark:bg-[#14171E]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-sm font-bold text-stone-900 dark:text-zinc-100">
                  Latihan Aktif Cepat Hafal Hari ke-{activeDay.dayNumber}
                </h3>
                <p className="mt-0.5 text-xs text-stone-500 dark:text-zinc-400">
                  Langsung praktik menulis, mencocokkan cepat, dan dikte audio dari materi hari ini
                </p>
              </div>
            </div>

            <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {dayKanji.length > 0 ? (
                <button
                  type="button"
                  onClick={() =>
                    onLaunchScript({
                      mode: 'kanji-write',
                      kanjiIds: activeDay.kanjiIds,
                    })
                  }
                  className="flex items-start gap-2.5 rounded-lg border border-stone-200 bg-[#FAF9F6] p-3 text-left transition-colors hover:border-indigo-500 dark:border-zinc-800 dark:bg-[#10131A] dark:hover:border-indigo-500"
                >
                  <PenLine className="mt-0.5 h-4 w-4 shrink-0 text-indigo-700 dark:text-indigo-400" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-semibold text-stone-900 dark:text-zinc-100">
                      Menulis Kanji ({dayKanji.length})
                    </div>
                    <div className="mt-0.5 text-[11px] text-stone-500 dark:text-zinc-400">
                      Kanvas jiplak &amp; tulis dari ingatan
                    </div>
                  </div>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    onLaunchScript({
                      mode: 'drill',
                      drillKind:
                        activeDay.kanaTarget?.script === 'katakana'
                          ? 'katakana'
                          : activeDay.kanaTarget?.script === 'mixed'
                            ? 'mixed-kana'
                            : 'hiragana',
                    })
                  }
                  className="flex items-start gap-2.5 rounded-lg border border-stone-200 bg-[#FAF9F6] p-3 text-left transition-colors hover:border-indigo-500 dark:border-zinc-800 dark:bg-[#10131A] dark:hover:border-indigo-500"
                >
                  <PenLine className="mt-0.5 h-4 w-4 shrink-0 text-indigo-700 dark:text-indigo-400" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-semibold text-stone-900 dark:text-zinc-100">
                      Latihan Kana Cepat
                    </div>
                    <div className="mt-0.5 text-[11px] text-stone-500 dark:text-zinc-400">
                      Drill baca &amp; dengar 10 huruf
                    </div>
                  </div>
                </button>
              )}

              {dayKanji.length > 0 ? (
                <button
                  type="button"
                  onClick={() =>
                    onLaunchScript({
                      mode: 'kanji-match',
                      kanjiIds: activeDay.kanjiIds,
                    })
                  }
                  className="flex items-start gap-2.5 rounded-lg border border-stone-200 bg-[#FAF9F6] p-3 text-left transition-colors hover:border-indigo-500 dark:border-zinc-800 dark:bg-[#10131A] dark:hover:border-indigo-500"
                >
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-indigo-700 dark:text-indigo-400" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-semibold text-stone-900 dark:text-zinc-100">
                      Pasangkan Kanji
                    </div>
                    <div className="mt-0.5 text-[11px] text-stone-500 dark:text-zinc-400">
                      Tebak cepat huruf &amp; artinya
                    </div>
                  </div>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    onLaunchScript({
                      mode: activeDay.kanaTarget?.script === 'katakana' ? 'katakana' : 'hiragana',
                      kanaGroup: activeDay.kanaTarget?.group ?? 'all',
                    })
                  }
                  className="flex items-start gap-2.5 rounded-lg border border-stone-200 bg-[#FAF9F6] p-3 text-left transition-colors hover:border-indigo-500 dark:border-zinc-800 dark:bg-[#10131A] dark:hover:border-indigo-500"
                >
                  <Languages className="mt-0.5 h-4 w-4 shrink-0 text-indigo-700 dark:text-indigo-400" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-semibold text-stone-900 dark:text-zinc-100">
                      Tabel Kana &amp; Audio
                    </div>
                    <div className="mt-0.5 text-[11px] text-stone-500 dark:text-zinc-400">
                      Dengarkan pengucapan huruf
                    </div>
                  </div>
                </button>
              )}

              <button
                type="button"
                onClick={() =>
                  onLaunchVocab(
                    'match',
                    activeDay.vocabIds,
                    `${track.label} · Hari ${activeDay.dayNumber}`
                  )
                }
                className="flex items-start gap-2.5 rounded-lg border border-stone-200 bg-[#FAF9F6] p-3 text-left transition-colors hover:border-indigo-500 dark:border-zinc-800 dark:bg-[#10131A] dark:hover:border-indigo-500"
              >
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-indigo-700 dark:text-indigo-400" aria-hidden="true" />
                <div>
                  <div className="text-xs font-semibold text-stone-900 dark:text-zinc-100">
                    Pasangan Cepat Kotoba
                  </div>
                  <div className="mt-0.5 text-[11px] text-stone-500 dark:text-zinc-400">
                    Cocokkan {Math.min(10, dayVocab.length)} kata berpasangan
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() =>
                  onLaunchVocab(
                    'dictation',
                    activeDay.vocabIds,
                    `${track.label} · Hari ${activeDay.dayNumber}`
                  )
                }
                className="flex items-start gap-2.5 rounded-lg border border-stone-200 bg-[#FAF9F6] p-3 text-left transition-colors hover:border-indigo-500 dark:border-zinc-800 dark:bg-[#10131A] dark:hover:border-indigo-500"
              >
                <Keyboard className="mt-0.5 h-4 w-4 shrink-0 text-indigo-700 dark:text-indigo-400" aria-hidden="true" />
                <div>
                  <div className="text-xs font-semibold text-stone-900 dark:text-zinc-100">
                    Dikte Audio &amp; Ketik
                  </div>
                  <div className="mt-0.5 text-[11px] text-stone-500 dark:text-zinc-400">
                    Dengar audio &amp; ketik bacaan
                  </div>
                </div>
              </button>
            </div>
          </section>

          {/* Kana Target (for 30-day Track Days 1–10) */}
          {activeDay.kanaTarget && (
            <section className="rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E]">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-zinc-400">
                    <Languages className="h-4 w-4 text-indigo-700 dark:text-indigo-400" aria-hidden="true" />
                    <span>Target Penguasaan Huruf Kana</span>
                  </div>
                  <h3 className="mt-1 font-display text-base font-bold text-stone-900 dark:text-zinc-100">
                    {activeDay.kanaTarget.label}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onLaunchScript({
                        mode:
                          activeDay.kanaTarget?.script === 'katakana'
                            ? 'katakana'
                            : 'hiragana',
                        kanaGroup: activeDay.kanaTarget?.group ?? 'all',
                      })
                    }
                    className="rounded-lg bg-stone-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-stone-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                  >
                    Buka Tabel Kana & Audio
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onLaunchScript({
                        mode: 'drill',
                        drillKind:
                          activeDay.kanaTarget?.script === 'katakana'
                            ? 'katakana'
                            : activeDay.kanaTarget?.script === 'mixed'
                              ? 'mixed-kana'
                              : 'hiragana',
                      })
                    }
                    className="rounded-lg border border-stone-300 px-3.5 py-2 text-xs font-medium text-stone-800 hover:bg-stone-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
                  >
                    Mulai Quiz Kana (10 Soal)
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* Connected Tryout Highlight (if scheduled today) */}
          {recommendedExam && (
            <section className="rounded-xl border border-indigo-200 bg-indigo-50/60 p-6 dark:border-indigo-900/60 dark:bg-indigo-950/25">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-indigo-800 dark:text-indigo-300">
                    <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                    <span>Simulasi CBT Terjadwal Hari Ini</span>
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold text-stone-900 dark:text-zinc-100">
                    {recommendedExam.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-zinc-300">
                    {recommendedExam.focusDescription}
                  </p>
                  {recommendedExamLatest && (
                    <p
                      className={`mt-2 font-mono-num text-xs font-semibold ${
                        recommendedExamLatest.passed
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-amber-700 dark:text-amber-400'
                      }`}
                    >
                      Skor terakhir: {recommendedExamLatest.scaledScore}/250{' '}
                      {recommendedExamLatest.passed ? '(Lulus)' : '(Belum 200)'}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onLaunchTryout(recommendedExam.id)}
                  className="inline-flex items-center gap-2 rounded-lg bg-indigo-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-indigo-800 whitespace-nowrap shrink-0 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                >
                  <span>Buka {recommendedExam.shortLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </section>
          )}

          {/* Cumulative Checkpoint Exam (when scheduled before full Tryout JFT) */}
          {activeDay.checkpointExam && checkpointQuestions.length > 0 && (
            <section className="rounded-xl border border-indigo-200 bg-indigo-50/60 p-6 dark:border-indigo-900/60 dark:bg-indigo-950/25">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2 text-xs font-semibold text-indigo-800 dark:text-indigo-300">
                    <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                    <span>Ujian Evaluasi Terkurasi (100% Materi Terpelajari)</span>
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold text-stone-900 dark:text-zinc-100">
                    {activeDay.checkpointExam.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-zinc-300">
                    {activeDay.checkpointExam.description}
                  </p>
                  <p className="mt-2 font-mono-num text-xs font-semibold text-stone-700 dark:text-zinc-300">
                    Target lulus: ≥ {activeDay.checkpointExam.targetPct}%
                    {checkpointStats.answered > 0 && (
                      <span
                        className={`ml-2 ${
                          checkpointStats.pct >= activeDay.checkpointExam.targetPct
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-indigo-700 dark:text-indigo-400'
                        }`}
                      >
                        · Terjawab {checkpointStats.answered}/{checkpointStats.total} (Benar{' '}
                        {checkpointStats.correct} · {checkpointStats.pct}%)
                      </span>
                    )}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {checkpointStats.answered > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        stop();
                        setSampleAnswers((prev) => {
                          const next = { ...prev };
                          for (const q of checkpointQuestions) {
                            delete next[`${activeDay.id}_${q.id}`];
                          }
                          return next;
                        });
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-medium text-stone-700 hover:bg-stone-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Ulangi</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setCheckpointOpen((o) => !o)}
                    className="inline-flex items-center gap-2 rounded-lg bg-indigo-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-indigo-800 whitespace-nowrap shrink-0 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                  >
                    <span>
                      {checkpointOpen
                        ? 'Tutup Soal Ujian'
                        : `Mulai Ujian (${checkpointQuestions.length} Soal)`}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {checkpointOpen && (
                <div className="mt-5 space-y-5 border-t border-indigo-200/70 pt-5 dark:border-indigo-900/50">
                  {checkpointQuestions.map((q, qIdx) => {
                    const ansKey = `${activeDay.id}_${q.id}`;
                    const chosen = sampleAnswers[ansKey];
                    const isAnswered = chosen !== undefined;
                    const audioKey = `sched-exam-${ansKey}`;
                    const isPlayingQ = isSpeaking && activeKey === audioKey;
                    const scriptVisible = showTranscript[ansKey] ?? false;

                    return (
                      <div
                        key={ansKey}
                        className="rounded-xl border border-stone-200 bg-white p-5 dark:border-zinc-800 dark:bg-[#14171E]"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-zinc-400">
                          <span className="font-mono-num font-semibold text-stone-700 dark:text-zinc-300">
                            Ujian {qIdx + 1}/{checkpointQuestions.length} · {q.section}
                          </span>
                          <button
                            type="button"
                            onClick={() => speak(q.stemJp, `sched-exam-stem-${ansKey}`)}
                            className="inline-flex items-center gap-1 font-medium text-indigo-700 hover:underline dark:text-indigo-400"
                          >
                            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Baca Soal
                          </button>
                        </div>

                        <p className="mt-2 text-xs font-medium text-stone-600 dark:text-zinc-300">
                          {q.promptInstruction}
                        </p>

                        {q.audioDialogue && (
                          <div className="mt-3 rounded-lg border border-stone-200 bg-[#FAF9F6] p-3.5 dark:border-zinc-800 dark:bg-[#10131A]">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  if (isPlayingQ) stop();
                                  else speakDialogue(q.audioDialogue!, audioKey);
                                }}
                                className="inline-flex items-center gap-2 rounded-lg bg-indigo-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-800 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                              >
                                {isPlayingQ ? (
                                  <>
                                    <Square className="h-3.5 w-3.5" aria-hidden="true" />
                                    <span>Hentikan Audio</span>
                                  </>
                                ) : (
                                  <>
                                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                                    <span>Putar Audio Dialog</span>
                                  </>
                                )}
                              </button>

                              <button
                                type="button"
                                onClick={() =>
                                  setShowTranscript((prev) => ({
                                    ...prev,
                                    [ansKey]: !scriptVisible,
                                  }))
                                }
                                className="text-xs font-medium text-stone-600 hover:underline dark:text-zinc-400"
                              >
                                {scriptVisible ? 'Sembunyikan Transkrip' : 'Lihat Transkrip'}
                              </button>
                            </div>

                            {scriptVisible && (
                              <div className="mt-3 space-y-1.5 border-t border-stone-200 pt-2.5 text-xs dark:border-zinc-800">
                                {q.audioDialogue.map((line, li) => (
                                  <div key={li}>
                                    <p className="font-jp text-stone-800 dark:text-zinc-200">
                                      <span className="font-semibold text-indigo-700 dark:text-indigo-400">
                                        {line.speaker}:{' '}
                                      </span>
                                      {line.jp}
                                    </p>
                                    {showFurigana && line.reading && line.reading !== line.jp && (
                                      <p className="font-jp mt-0.5 text-[11px] text-stone-500 dark:text-zinc-400">
                                        {line.reading}
                                      </p>
                                    )}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        )}

                        <p className="font-jp mt-3 whitespace-pre-line text-sm sm:text-base font-semibold text-stone-900 dark:text-zinc-100">
                          {q.stemJp}
                        </p>
                        {showFurigana && q.stemReading && (
                          <p className="font-jp mt-0.5 text-xs text-stone-500 dark:text-zinc-400">
                            {q.stemReading}
                          </p>
                        )}

                        <div className="mt-3 grid gap-2 sm:grid-cols-2">
                          {q.options.map((opt, oIdx) => {
                            const isCorrect = oIdx === q.correctIndex;
                            const isChosen = chosen === oIdx;

                            let cls =
                              'border-stone-200 bg-[#FAF9F6] text-stone-800 hover:bg-stone-100 dark:border-zinc-700 dark:bg-[#10131A] dark:text-zinc-200 dark:hover:bg-zinc-800/70';
                            if (isAnswered) {
                              if (isCorrect) {
                                cls =
                                  'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-100';
                              } else if (isChosen) {
                                cls =
                                  'border-red-500 bg-red-50 text-red-950 dark:border-red-600 dark:bg-red-950/40 dark:text-red-100';
                              } else {
                                cls =
                                  'border-stone-200 bg-[#FAF9F6]/60 opacity-60 dark:border-zinc-800 dark:bg-[#10131A]';
                              }
                            }

                            return (
                              <button
                                key={oIdx}
                                type="button"
                                disabled={isAnswered}
                                onClick={() =>
                                  setSampleAnswers((prev) => ({ ...prev, [ansKey]: oIdx }))
                                }
                                className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-left text-xs transition-colors ${cls}`}
                              >
                                <div className="min-w-0">
                                  <span className="font-jp font-medium">
                                    {opt.label}. {opt.jp}
                                  </span>
                                  {showFurigana && opt.reading && opt.reading !== opt.jp && (
                                    <span className="font-jp mt-0.5 block text-[11px] text-stone-500 dark:text-zinc-400">
                                      {opt.reading}
                                    </span>
                                  )}
                                  {opt.en && isAnswered && (
                                    <span className="mt-0.5 block text-[11px] opacity-80">
                                      {opt.en}
                                    </span>
                                  )}
                                </div>
                                {isAnswered && isCorrect && (
                                  <CheckCircle2
                                    className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400"
                                    aria-hidden="true"
                                  />
                                )}
                                {isAnswered && isChosen && !isCorrect && (
                                  <XCircle
                                    className="h-4 w-4 shrink-0 text-red-700 dark:text-red-400"
                                    aria-hidden="true"
                                  />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {isAnswered && (() => {
                          const isAnsCorrect = chosen === q.correctIndex;
                          const chosenOpt = chosen !== undefined ? q.options[chosen] : undefined;
                          const rightOpt = q.options[q.correctIndex];
                          return (
                            <div className="mt-3 space-y-2 text-xs leading-relaxed">
                              {!isAnsCorrect && (
                                <div className="grid gap-2 sm:grid-cols-2">
                                  <div className="rounded-lg border border-red-200 bg-red-50/70 p-3 text-red-950 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-100">
                                    <span className="font-bold text-red-800 dark:text-red-300">
                                      Kenapa Pilihan Anda Salah:{' '}
                                    </span>
                                    <span>
                                      {chosenOpt
                                        ? `${chosenOpt.label}. ${chosenOpt.jp}${chosenOpt.en ? ` (${chosenOpt.en})` : ''} kurang tepat untuk konteks soal ini.`
                                        : 'Belum memilih jawaban.'}
                                    </span>
                                  </div>
                                  {rightOpt && (
                                    <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 text-emerald-950 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-100">
                                      <span className="font-bold text-emerald-800 dark:text-emerald-300">
                                        Jawaban yang Benar:{' '}
                                      </span>
                                      <span className="font-semibold">
                                        {rightOpt.label}. <span className="font-jp">{rightOpt.jp}</span>
                                        {rightOpt.en ? ` (${rightOpt.en})` : ''}
                                      </span>
                                    </div>
                                  )}
                                </div>
                              )}
                              <div className="rounded-lg border border-stone-200 bg-[#FAF9F6] p-3 text-stone-700 dark:border-zinc-800 dark:bg-[#10131A] dark:text-zinc-300">
                                <p>
                                  <strong className="text-stone-900 dark:text-zinc-100">
                                    {isAnsCorrect ? 'Pembahasan: ' : 'Alasan & Pembahasan: '}
                                  </strong>
                                  {q.explanation}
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
          )}

          {/* Connected Kotoba List & Practice Launchers */}
          <section className="rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-4 dark:border-zinc-800">
              <div>
                <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-zinc-400">
                  <Layers className="h-4 w-4 text-indigo-700 dark:text-indigo-400" aria-hidden="true" />
                  <span>Kotoba Terhubung · {dayVocab.length} Kosakata</span>
                </div>
                <h3 className="mt-1 font-display text-base font-bold text-stone-900 dark:text-zinc-100">
                  Daftar Kotoba Hari ke-{activeDay.dayNumber}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onLaunchVocab(
                      'srs',
                      activeDay.vocabIds,
                      `${track.label} · Hari ${activeDay.dayNumber}`
                    )
                  }
                  className="rounded-lg bg-stone-900 px-3 py-2 text-xs font-semibold text-white hover:bg-stone-800 whitespace-nowrap shrink-0 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                >
                  Flashcard SRS ({dayVocab.length})
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onLaunchVocab(
                      'match',
                      activeDay.vocabIds,
                      `${track.label} · Hari ${activeDay.dayNumber}`
                    )
                  }
                  className="rounded-lg border border-stone-300 px-3 py-2 text-xs font-medium text-stone-800 hover:bg-stone-50 whitespace-nowrap shrink-0 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
                >
                  Pasangan Cepat
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onLaunchVocab(
                      'dictation',
                      activeDay.vocabIds,
                      `${track.label} · Hari ${activeDay.dayNumber}`
                    )
                  }
                  className="rounded-lg border border-stone-300 px-3 py-2 text-xs font-medium text-stone-800 hover:bg-stone-50 whitespace-nowrap shrink-0 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
                >
                  Dikte &amp; Ketik
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onLaunchVocab(
                      'quiz',
                      activeDay.vocabIds,
                      `${track.label} · Hari ${activeDay.dayNumber}`
                    )
                  }
                  className="rounded-lg border border-stone-300 px-3 py-2 text-xs font-medium text-stone-800 hover:bg-stone-50 whitespace-nowrap shrink-0 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
                >
                  Quiz Kotoba
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onLaunchVocab(
                      'browse',
                      activeDay.vocabIds,
                      `${track.label} · Hari ${activeDay.dayNumber}`
                    )
                  }
                  className="rounded-lg border border-stone-300 px-3 py-2 text-xs font-medium text-stone-800 hover:bg-stone-50 whitespace-nowrap shrink-0 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
                >
                  Buka di Deck
                </button>
              </div>
            </div>

            <div className="mt-4 divide-y divide-stone-100 dark:divide-zinc-800/80">
              {visibleVocab.map((v) => {
                const tier = getMasteryTier(srsMap[v.id]);
                const playing = activeKey === `sched-v-${v.id}`;
                return (
                  <div
                    key={v.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="font-jp text-base font-bold text-stone-900 dark:text-zinc-100">
                          {v.kanji}
                        </span>
                        {showFurigana && v.reading !== v.kanji && (
                          <span className="font-jp text-xs text-stone-500 dark:text-zinc-400">
                            ({v.reading})
                          </span>
                        )}
                        {showRomaji && (
                          <span className="text-xs text-stone-500 dark:text-zinc-400">
                            · {v.romaji}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-sm text-stone-700 dark:text-zinc-300">
                        {v.meaning}
                      </p>
                      <p className="font-jp mt-1 text-xs text-stone-500 dark:text-zinc-400">
                        {v.exampleJp} — <span className="font-sans">{v.exampleEn}</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono-num text-[11px] text-stone-500 dark:text-zinc-400">
                        {v.level ?? 'A2'} · {localizeMasteryTier(tier, lang)}
                      </span>
                      <button
                        type="button"
                        onClick={() => speak(v.kanji, `sched-v-${v.id}`)}
                        aria-label={`Dengarkan ${v.kanji}`}
                        className={`rounded-md border p-2 transition-colors ${
                          playing
                            ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:border-indigo-500 dark:bg-indigo-950/40 dark:text-indigo-300'
                            : 'border-stone-200 text-stone-600 hover:bg-stone-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800'
                        }`}
                      >
                        <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {dayVocab.length > 8 && (
              <div className="mt-3 border-t border-stone-100 pt-3 text-center dark:border-zinc-800">
                <button
                  type="button"
                  onClick={() => setShowAllDayVocab((s) => !s)}
                  className="text-xs font-semibold text-indigo-700 hover:underline dark:text-indigo-400"
                >
                  {showAllDayVocab
                    ? 'Tampilkan ringkas (8 kata)'
                    : `Lihat semua ${dayVocab.length} kotoba hari ini`}
                </button>
              </div>
            )}
          </section>

          {/* Connected Kanji & Grammar */}
          <div className="grid gap-6 md:grid-cols-2">
            {/* Kanji Hari Ini */}
            <section className="rounded-xl border border-stone-200 bg-white p-5 dark:border-zinc-800 dark:bg-[#14171E]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-sm font-bold text-stone-900 dark:text-zinc-100">
                  Kanji Hari Ini ({dayKanji.length})
                </h3>
                {dayKanji.length > 0 && (
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        onLaunchScript({
                          mode: 'kanji-write',
                          kanjiIds: activeDay.kanjiIds,
                        })
                      }
                      className="text-xs font-semibold text-indigo-700 hover:underline dark:text-indigo-400"
                    >
                      Menulis Kanji
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onLaunchScript({
                          mode: 'kanji-match',
                          kanjiIds: activeDay.kanjiIds,
                        })
                      }
                      className="text-xs font-semibold text-indigo-700 hover:underline dark:text-indigo-400"
                    >
                      Pasangkan
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onLaunchScript({
                          mode: 'kanji-srs',
                          kanjiIds: activeDay.kanjiIds,
                        })
                      }
                      className="text-xs font-semibold text-indigo-700 hover:underline dark:text-indigo-400"
                    >
                      Kanji SRS
                    </button>
                  </div>
                )}
              </div>

              {dayKanji.length === 0 ? (
                <p className="mt-3 text-xs leading-relaxed text-stone-500 dark:text-zinc-400">
                  Pada hari awal jalur 30 hari ini, fokus utama adalah huruf Hiragana & Katakana
                  terlebih dahulu. Kanji dasar mulai masuk bertahap pada Hari ke-8.
                </p>
              ) : (
                <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {dayKanji.map((k) => (
                    <button
                      key={k.id}
                      type="button"
                      onClick={() =>
                        onLaunchScript({
                          mode: 'kanji',
                          kanjiIds: [k.id],
                        })
                      }
                      className="rounded-lg border border-stone-200 bg-[#FAF9F6] p-2 text-center hover:border-indigo-500 transition-colors dark:border-zinc-800 dark:bg-[#10131A] dark:hover:border-indigo-500"
                    >
                      <div className="font-jp text-xl font-bold text-stone-900 dark:text-zinc-100">
                        {k.kanji}
                      </div>
                      <div className="mt-0.5 truncate text-[11px] text-stone-600 dark:text-zinc-400">
                        {k.meaning}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </section>

            {/* Tata Bahasa Hari Ini */}
            <section className="rounded-xl border border-stone-200 bg-white p-5 dark:border-zinc-800 dark:bg-[#14171E]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <BookOpen className="h-4 w-4 text-indigo-700 dark:text-indigo-400" aria-hidden="true" />
                  <h3 className="font-display text-sm font-bold text-stone-900 dark:text-zinc-100">
                    Pola Tata Bahasa ({dayGrammar.length})
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onLaunchGrammar('drill', undefined, activeDay.grammarIds)
                  }
                  className="text-xs font-semibold text-indigo-700 hover:underline dark:text-indigo-400"
                >
                  Drill Pola Ini
                </button>
              </div>

              <div className="mt-3 space-y-2.5">
                {dayGrammar.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => onLaunchGrammar('reference', g.id)}
                    className="flex w-full items-start justify-between gap-2 rounded-lg border border-stone-200 bg-[#FAF9F6] p-3 text-left hover:border-indigo-500 transition-colors dark:border-zinc-800 dark:bg-[#10131A] dark:hover:border-indigo-500"
                  >
                    <div className="min-w-0">
                      <div className="font-jp text-sm font-bold text-stone-900 dark:text-zinc-100">
                        {g.pattern}
                      </div>
                      <div className="mt-0.5 text-xs text-stone-600 dark:text-zinc-400">
                        {g.title}
                      </div>
                    </div>
                    <span className="font-mono-num shrink-0 text-[11px] text-indigo-700 dark:text-indigo-400">
                      {g.level ?? 'A2'} →
                    </span>
                  </button>
                ))}
              </div>
            </section>
          </div>

          {/* Connected Sample Questions (Interactive Mini-Practice) */}
          <section className="rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-4 dark:border-zinc-800">
              <div>
                <p className="text-xs text-stone-500 dark:text-zinc-400">
                  Soal khusus dari kotoba, kanji/kana & tata bahasa hari ini — dilengkapi furigana agar mudah dibaca
                </p>
                <div className="mt-1 flex flex-wrap items-baseline gap-3">
                  <h3 className="font-display text-base font-bold text-stone-900 dark:text-zinc-100">
                    Contoh Soal Terhubung Hari ke-{activeDay.dayNumber} ({daySampleQuestions.length} Soal)
                  </h3>
                  {sampleStats.answered > 0 && (
                    <span className="font-mono-num text-xs font-semibold text-indigo-700 dark:text-indigo-400">
                      Terjawab {sampleStats.answered}/{sampleStats.total} · Benar {sampleStats.correct}/{sampleStats.answered}
                    </span>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  stop();
                  setSampleAnswers((prev) => {
                    const next = { ...prev };
                    for (const q of daySampleQuestions) {
                      delete next[`${activeDay.id}_${q.id}`];
                    }
                    return next;
                  });
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ulangi Soal Hari Ini</span>
              </button>
            </div>

            <div className="mt-5 space-y-6">
              {daySampleQuestions.map((q, qIdx) => {
                const ansKey = `${activeDay.id}_${q.id}`;
                const chosen = sampleAnswers[ansKey];
                const isAnswered = chosen !== undefined;
                const audioKey = `sched-q-${ansKey}`;
                const isPlayingQ = isSpeaking && activeKey === audioKey;
                const scriptVisible = showTranscript[ansKey] ?? false;
                const connections = getQuestionDailyConnections(
                  q,
                  dayVocab,
                  dayKanji,
                  dayGrammar
                );

                return (
                  <div
                    key={ansKey}
                    className="rounded-xl border border-stone-200/90 bg-[#FAF9F6] p-5 dark:border-zinc-800 dark:bg-[#10131A]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-zinc-400">
                      <span className="font-mono-num font-semibold text-stone-700 dark:text-zinc-300">
                        Soal {qIdx + 1}/{daySampleQuestions.length} · {q.section}
                      </span>
                      <button
                        type="button"
                        onClick={() => speak(q.stemJp, `sched-stem-${ansKey}`)}
                        className="inline-flex items-center gap-1 font-medium text-indigo-700 hover:underline dark:text-indigo-400"
                      >
                        <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Baca Soal
                      </button>
                    </div>

                    {(connections.matchedVocab.length > 0 ||
                      connections.matchedKanji.length > 0 ||
                      connections.matchedGrammar.length > 0) && (
                      <p className="mt-1.5 text-[11px] leading-relaxed text-indigo-800/90 dark:text-indigo-300/90">
                        {connections.matchedVocab.length > 0 && (
                          <span>
                            <strong className="font-semibold">Kotoba hari ini:</strong>{' '}
                            <span className="font-jp">
                              {connections.matchedVocab
                                .slice(0, 4)
                                .map((v) => `${v.kanji} (${v.meaning})`)
                                .join(' · ')}
                              {connections.matchedVocab.length > 4
                                ? ` +${connections.matchedVocab.length - 4} lainnya`
                                : ''}
                            </span>
                          </span>
                        )}
                        {connections.matchedVocab.length === 0 &&
                          connections.matchedKanji.length > 0 && (
                            <span>
                              <strong className="font-semibold">Kanji hari ini:</strong>{' '}
                              <span className="font-jp">
                                {connections.matchedKanji
                                  .slice(0, 4)
                                  .map((k) => `${k.kanji} (${k.meaning})`)
                                  .join(' · ')}
                              </span>
                            </span>
                          )}
                        {connections.matchedVocab.length === 0 &&
                          connections.matchedKanji.length === 0 &&
                          connections.matchedGrammar.length > 0 && (
                            <span>
                              <strong className="font-semibold">Pola hari ini:</strong>{' '}
                              <span className="font-jp">
                                {connections.matchedGrammar.map((g) => g.pattern).join(' · ')}
                              </span>
                            </span>
                          )}
                      </p>
                    )}

                    <p className="mt-2 text-xs font-medium text-stone-600 dark:text-zinc-300">
                      {q.promptInstruction}
                    </p>

                    {/* Reading Passage */}
                    {q.passageJp && (
                      <div className="mt-3 rounded-lg border border-stone-200 bg-white p-4 dark:border-zinc-800 dark:bg-[#14171E]">
                        {q.passageTitle && (
                          <p className="font-jp text-xs font-bold text-stone-700 dark:text-zinc-300">
                            {q.passageTitle}
                          </p>
                        )}
                        <p className="font-jp mt-1.5 whitespace-pre-line text-sm leading-relaxed text-stone-900 dark:text-zinc-100">
                          {q.passageJp}
                        </p>
                      </div>
                    )}

                    {/* Visual Sign / Floor Plan / Notice Box */}
                    {q.visual ? (
                      <div className="mt-3">
                        <QuestionVisual visualId={q.visual} noticeBox={q.noticeBox} />
                      </div>
                    ) : (
                      q.noticeBox && (
                        <div className="mt-3 rounded-lg border border-stone-200 bg-white p-3 dark:border-zinc-800 dark:bg-[#14171E]">
                          <p className="font-jp text-xs font-bold text-stone-800 dark:text-zinc-200">
                            {q.noticeBox.title}
                          </p>
                          <div className="mt-1 space-y-0.5 font-jp text-xs text-stone-700 dark:text-zinc-300">
                            {q.noticeBox.lines.map((line, li) => (
                              <p key={li}>{line}</p>
                            ))}
                          </div>
                        </div>
                      )
                    )}

                    {/* Audio Dialogue for Choukai */}
                    {q.audioDialogue && (
                      <div className="mt-3 rounded-lg border border-stone-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-[#14171E]">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              if (isPlayingQ) stop();
                              else speakDialogue(q.audioDialogue!, audioKey);
                            }}
                            className="inline-flex items-center gap-2 rounded-lg bg-indigo-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-800 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                          >
                            {isPlayingQ ? (
                              <>
                                <Square className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Hentikan Audio</span>
                              </>
                            ) : (
                              <>
                                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Putar Audio Dialog</span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              setShowTranscript((prev) => ({
                                ...prev,
                                [ansKey]: !scriptVisible,
                              }))
                            }
                            className="text-xs font-medium text-stone-600 hover:underline dark:text-zinc-400"
                          >
                            {scriptVisible ? 'Sembunyikan Transkrip' : 'Lihat Transkrip'}
                          </button>
                        </div>

                        {scriptVisible && (
                          <div className="mt-3 space-y-1.5 border-t border-stone-100 pt-2.5 text-xs dark:border-zinc-800">
                            {q.audioDialogue.map((line, li) => (
                              <div key={li}>
                                <p className="font-jp text-stone-800 dark:text-zinc-200">
                                  <span className="font-semibold text-indigo-700 dark:text-indigo-400">
                                    {line.speaker}:{' '}
                                  </span>
                                  {line.jp}
                                </p>
                                {showFurigana && line.reading && line.reading !== line.jp && (
                                  <p className="font-jp mt-0.5 text-[11px] text-stone-500 dark:text-zinc-400">
                                    {line.reading}
                                  </p>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    <p className="font-jp mt-3 whitespace-pre-line text-sm sm:text-base font-semibold text-stone-900 dark:text-zinc-100">
                      {q.stemJp}
                    </p>
                    {showFurigana && q.stemReading && (
                      <p className="font-jp mt-0.5 text-xs text-stone-500 dark:text-zinc-400">
                        {q.stemReading}
                      </p>
                    )}

                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {q.options.map((opt, oIdx) => {
                        const isCorrect = oIdx === q.correctIndex;
                        const isChosen = chosen === oIdx;

                        let cls =
                          'border-stone-200 bg-white text-stone-800 hover:bg-stone-50 dark:border-zinc-700 dark:bg-[#14171E] dark:text-zinc-200 dark:hover:bg-zinc-800/70';
                        if (isAnswered) {
                          if (isCorrect) {
                            cls =
                              'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-100';
                          } else if (isChosen) {
                            cls =
                              'border-red-500 bg-red-50 text-red-950 dark:border-red-600 dark:bg-red-950/40 dark:text-red-100';
                          } else {
                            cls =
                              'border-stone-200 bg-white/60 opacity-60 dark:border-zinc-800 dark:bg-[#14171E]';
                          }
                        }

                        return (
                          <button
                            key={oIdx}
                            type="button"
                            disabled={isAnswered}
                            onClick={() =>
                              setSampleAnswers((prev) => ({ ...prev, [ansKey]: oIdx }))
                            }
                            className={`flex flex-col justify-between gap-2 rounded-lg border px-3 py-2.5 text-left text-xs transition-colors ${cls}`}
                          >
                            {opt.visual && (
                              <div className="w-full">
                                <OptionVisual visualId={opt.visual} />
                              </div>
                            )}
                            <div className="flex w-full items-center justify-between gap-2">
                              <div className="min-w-0">
                                <span className="font-jp font-medium">
                                  {opt.label}. {opt.jp}
                                </span>
                                {showFurigana && opt.reading && opt.reading !== opt.jp && (
                                  <span className="font-jp mt-0.5 block text-[11px] text-stone-500 dark:text-zinc-400">
                                    {opt.reading}
                                  </span>
                                )}
                                {opt.en && isAnswered && (
                                  <span className="mt-0.5 block text-[11px] opacity-80">
                                    {opt.en}
                                  </span>
                                )}
                              </div>
                              {isAnswered && isCorrect && (
                                <CheckCircle2
                                  className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400"
                                  aria-hidden="true"
                                />
                              )}
                              {isAnswered && isChosen && !isCorrect && (
                                <XCircle
                                  className="h-4 w-4 shrink-0 text-red-700 dark:text-red-400"
                                  aria-hidden="true"
                                />
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {isAnswered && (() => {
                      const isAnsCorrect = chosen === q.correctIndex;
                      const chosenOpt = chosen !== undefined ? q.options[chosen] : undefined;
                      const rightOpt = q.options[q.correctIndex];
                      return (
                        <div className="mt-3 space-y-2 text-xs leading-relaxed">
                          {!isAnsCorrect && (
                            <div className="grid gap-2 sm:grid-cols-2">
                              <div className="rounded-lg border border-red-200 bg-red-50/70 p-3 text-red-950 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-100">
                                <span className="font-bold text-red-800 dark:text-red-300">
                                  Kenapa Pilihan Anda Salah:{' '}
                                </span>
                                <span>
                                  {chosenOpt
                                    ? `${chosenOpt.label}. ${chosenOpt.jp}${chosenOpt.en ? ` (${chosenOpt.en})` : ''} kurang sesuai dengan konteks soal ini.`
                                    : 'Belum memilih jawaban.'}
                                </span>
                              </div>
                              {rightOpt && (
                                <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 text-emerald-950 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-100">
                                  <span className="font-bold text-emerald-800 dark:text-emerald-300">
                                    Jawaban yang Benar:{' '}
                                  </span>
                                  <span className="font-semibold">
                                    {rightOpt.label}. <span className="font-jp">{rightOpt.jp}</span>
                                    {rightOpt.en ? ` (${rightOpt.en})` : ''}
                                  </span>
                                </div>
                              )}
                            </div>
                          )}
                          <div className="rounded-lg border border-stone-200 bg-white p-3.5 text-stone-700 dark:border-zinc-800 dark:bg-[#14171E] dark:text-zinc-300">
                            <p>
                              <strong className="text-stone-900 dark:text-zinc-100">
                                {isAnsCorrect ? 'Pembahasan: ' : 'Alasan & Pembahasan: '}
                              </strong>
                              {q.explanation}
                            </p>
                            <p className="mt-1 text-indigo-800 dark:text-indigo-300">
                              <strong>Tips JFT:</strong> {q.takeaway}
                            </p>
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
