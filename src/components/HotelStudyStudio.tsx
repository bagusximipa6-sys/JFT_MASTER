import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  RotateCcw,
  Square,
  Volume2,
} from 'lucide-react';
import { HOTEL_21_DAYS, HOTEL_MODULE_BLOCKS } from '../data/hotelCurriculumData';
import { SSW_HOTEL_EXAMS, TryoutExamConfig } from '../data/tryoutsIndex';
import { useJapaneseAudio } from '../hooks/useJapaneseAudio';
import { HotelModuleId, SessionRecord } from '../types/study';

interface HotelStudyStudioProps {
  completedDays: string[];
  showFurigana: boolean;
  sessions: SessionRecord[];
  onToggleDayComplete: (dayId: string) => void;
  onLaunchTryout: (examId: TryoutExamConfig['id']) => void;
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
  const [quickAnswers, setQuickAnswers] = useState<Record<string, number>>({});
  const audio = useJapaneseAudio();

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

  const handleSelectModule = (modId: HotelModuleId) => {
    setSelectedModuleId(modId);
    const firstInMod = HOTEL_21_DAYS.find((d) => d.moduleId === modId);
    if (firstInMod) {
      setSelectedDayId(firstInMod.id);
    }
  };

  const handleSelectDay = (dayId: string) => {
    const found = HOTEL_21_DAYS.find((d) => d.id === dayId);
    if (!found) return;
    setSelectedDayId(found.id);
    setSelectedModuleId(found.moduleId);
  };

  const handleResetQuickChecks = () => {
    setQuickAnswers((prev) => {
      const next = { ...prev };
      for (const qc of activeDay.quickChecks) {
        delete next[qc.id];
      }
      return next;
    });
  };

  const answeredCountForDay = activeDay.quickChecks.filter(
    (qc) => quickAnswers[qc.id] !== undefined
  ).length;
  const correctCountForDay = activeDay.quickChecks.filter(
    (qc) => quickAnswers[qc.id] === qc.correctIndex
  ).length;

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-16">
      {/* Header & 21-Day Progress */}
      <section className="rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#14171E] p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-zinc-400">
              Kurikulum 21 Hari · SSW Perhotelan (特定技能 1号・2号 宿泊分野)
            </p>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-zinc-100">
              Materi Lengkap & Tes SSW Perhotelan
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-zinc-400">
              Susunan belajar terstruktur dari buku resmi Tokutei Ginou Perhotelan Tingkat 1 &amp; 2
              (Bab 00–05). Setiap kelompok materi terhubung langsung ke paket soal latihan dan simulasi ujian di tab Tryout.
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
          <div className="flex items-center gap-3 text-xs text-stone-600 dark:text-zinc-400">
            <span className="font-semibold text-stone-900 dark:text-zinc-100">
              Progres 21 Hari: {completedDays.length} / {HOTEL_21_DAYS.length} hari selesai ({overallPct}%)
            </span>
            <span>·</span>
            <span>Total bank soal SSW Perhotelan: 236 soal (8 paket Tryout)</span>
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
        {/* Left: Day Material & Quick Checks */}
        <div className="lg:col-span-8 space-y-5">
          {/* Day Header Card */}
          <article className="rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#14171E] p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-xs font-medium text-stone-500 dark:text-zinc-400">
                  {activeDay.dayRangeLabel} · Est. {activeDay.estimatedMinutes} menit ·{' '}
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
                <span>{isCompleted ? 'Hari Selesai' : 'Tandai Selesai'}</span>
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-stone-700 dark:text-zinc-300">
              {activeDay.summary}
            </p>

            {/* Quick Launch Bar for Exam(s) */}
            <div className="mt-4 pt-4 border-t border-stone-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-stone-600 dark:text-zinc-400">
                Tes terkait:{' '}
                <span className="font-semibold text-stone-900 dark:text-zinc-100">
                  {activeExamConfig.shortLabel} ({activeExamConfig.questions.length} soal)
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {activeDay.moduleId === 'exam-simulation' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => onLaunchTryout('tryout-hotel-sim-1')}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#8B2323] dark:bg-[#B23434] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#731c1c] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Mulai Simulasi SSW 1 (36 Soal)</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onLaunchTryout('tryout-hotel-sim-2')}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-stone-800 dark:text-zinc-200 hover:bg-stone-50 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Mulai Simulasi SSW 2 (70 Soal)</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => onLaunchTryout(activeDay.recommendedTestId)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#8B2323] dark:bg-[#B23434] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#731c1c] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Kerjakan Tes di Tab Tryout</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </article>

          {/* Study Sections */}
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
                    {sec.title}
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

          {/* Interactive Daily Quick Check */}
          <section className="rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#14171E] p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-stone-200 dark:border-zinc-800">
              <div>
                <h3 className="text-base font-semibold text-stone-900 dark:text-zinc-100 flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-[#8B2323] dark:text-[#E06D6D]" />
                  <span>Cek Pemahaman Harian (Hari {activeDay.dayNumber})</span>
                </h3>
                <p className="mt-0.5 text-xs text-stone-500 dark:text-zinc-400">
                  Uji cepat sebelum mengerjakan paket soal penuh di tab Tryout.
                </p>
              </div>
              {answeredCountForDay > 0 && (
                <div className="flex items-center gap-3 text-xs">
                  <span className="font-semibold text-stone-700 dark:text-zinc-300">
                    Skor: {correctCountForDay}/{activeDay.quickChecks.length}
                  </span>
                  <button
                    type="button"
                    onClick={handleResetQuickChecks}
                    className="inline-flex items-center gap-1 rounded-lg border border-stone-300 dark:border-zinc-700 px-2.5 py-1 text-xs font-medium text-stone-700 dark:text-zinc-300 hover:bg-stone-50 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Ulangi</span>
                  </button>
                </div>
              )}
            </div>

            <div className="mt-4 space-y-5">
              {activeDay.quickChecks.map((qc, qIdx) => {
                const picked = quickAnswers[qc.id];
                const hasAnswered = picked !== undefined;
                const isCorrect = picked === qc.correctIndex;

                return (
                  <div
                    key={qc.id}
                    className="rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF9F6] dark:bg-zinc-900/40 p-4"
                  >
                    <p className="text-sm font-semibold text-stone-900 dark:text-zinc-100">
                      {qIdx + 1}. {qc.question}
                    </p>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {qc.options.map((opt, oIdx) => {
                        const isPicked = picked === oIdx;
                        const isRightOpt = oIdx === qc.correctIndex;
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
                            onClick={() =>
                              setQuickAnswers((prev) => ({
                                ...prev,
                                [qc.id]: oIdx,
                              }))
                            }
                            className={`text-left rounded-lg border px-3 py-2.5 text-xs sm:text-sm transition-colors ${optClass}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {hasAnswered && (
                      <div className="mt-3 rounded-lg border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#14171E] p-3 text-xs leading-relaxed">
                        <span
                          className={`font-semibold ${
                            isCorrect
                              ? 'text-[#2E6B4E] dark:text-[#49A078]'
                              : 'text-[#8B2323] dark:text-[#E06D6D]'
                          }`}
                        >
                          {isCorrect ? 'Benar — ' : 'Perlu dicek ulang — '}
                        </span>
                        <span className="text-stone-700 dark:text-zinc-300">
                          {qc.explanation}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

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

        {/* Right Sidebar: Glossary, Exam Link & 21-Day Jump Grid */}
        <aside className="lg:col-span-4 space-y-5">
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

            <button
              type="button"
              onClick={() => onLaunchTryout(activeExamConfig.id)}
              className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-lg bg-stone-900 dark:bg-zinc-100 px-4 py-2.5 text-xs font-semibold text-white dark:text-zinc-900 hover:bg-stone-800 dark:hover:bg-zinc-200 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Mulai Tes di Tab Tryout</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Glossary Card */}
          <div className="rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#14171E] p-5">
            <h3 className="text-sm font-semibold text-stone-900 dark:text-zinc-100">
              Kosakata &amp; Istilah Kunci (Hari {activeDay.dayNumber})
            </h3>
            <p className="mt-0.5 text-xs text-stone-500 dark:text-zinc-400">
              Tekan ikon suara untuk mendengar pelafalan istilah kerja Jepang.
            </p>
            <div className="mt-3 divide-y divide-stone-200 dark:divide-zinc-800">
              {activeDay.glossary.map((term, tIdx) => {
                const termKey = `${activeDay.id}-term-${tIdx}`;
                const isSpeakingTerm = audio.isSpeaking && audio.activeKey === termKey;
                return (
                  <div key={tIdx} className="py-2.5 flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-jp text-sm font-semibold text-stone-900 dark:text-zinc-100">
                        {term.jp}
                      </div>
                      {showFurigana && (
                        <div className="font-jp text-[11px] text-stone-500 dark:text-zinc-400">
                          {term.reading}
                        </div>
                      )}
                      <div className="text-xs text-stone-700 dark:text-zinc-300 mt-0.5">
                        {term.id}
                      </div>
                      {term.note && (
                        <div className="text-[11px] text-stone-500 dark:text-zinc-400 mt-0.5">
                          {term.note}
                        </div>
                      )}
                    </div>
                    {audio.ttsAvailable && (
                      <button
                        type="button"
                        onClick={() =>
                          isSpeakingTerm ? audio.stop() : audio.speak(term.jp, termKey, 0.92)
                        }
                        aria-label={`Putar pelafalan ${term.jp}`}
                        className={`p-1.5 rounded-lg border transition-colors shrink-0 ${
                          isSpeakingTerm
                            ? 'border-[#8B2323] bg-[#8B2323] text-white'
                            : 'border-stone-200 dark:border-zinc-700 text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800'
                        }`}
                      >
                        {isSpeakingTerm ? (
                          <Square className="h-3.5 w-3.5" />
                        ) : (
                          <Volume2 className="h-3.5 w-3.5" />
                        )}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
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
