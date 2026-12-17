import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Building2,
  CalendarDays,
  ClipboardCheck,
  GraduationCap,
  Languages,
  Layers,
  Sparkles,
  Swords,
} from 'lucide-react';
import { GRAMMAR_DATA } from '../data/grammarData';
import { HOTEL_21_DAYS } from '../data/hotelCurriculumData';
import { HIRAGANA_DATA, KANJI_250_DATA, KATAKANA_DATA } from '../data/scriptData';
import { SCHEDULE_TRACKS } from '../data/studyScheduleData';
import { isTryoutSession, TRYOUT_EXAMS } from '../data/tryoutsIndex';
import { VOCAB_DATA } from '../data/vocabData';
import { getMasteryTier, isDue } from '../lib/srs';
import { UI_TEXT } from '../lib/i18n';
import { AppLanguage, ScheduleTrackId, SessionRecord, SRSState } from '../types/study';
import { AppSection } from './TopNav';

interface OverviewDashboardProps {
  lang?: AppLanguage;
  srsMap: Record<string, SRSState>;
  sessions: SessionRecord[];
  dailyGoal: number;
  reviewedToday: number;
  streak: number;
  scheduleTrack: ScheduleTrackId;
  completedScheduleDays: string[];
  completedHotelDays?: string[];
  onNavigate: (section: AppSection) => void;
  onStartDailyReview: () => void;
  onStartVocabQuiz: () => void;
  onStartGrammarDrill: () => void;
  onStartTryout: () => void;
  onStartHotelTryout?: () => void;
  onStartKanjiGame?: () => void;
  onStartPolaKalimatTest?: () => void;
  onOpenScheduleTrack: (track: ScheduleTrackId) => void;
}

export const OverviewDashboard: React.FC<OverviewDashboardProps> = ({
  lang = 'id',
  srsMap,
  sessions,
  dailyGoal,
  reviewedToday,
  streak,
  scheduleTrack,
  completedScheduleDays,
  completedHotelDays = [],
  onNavigate,
  onStartDailyReview,
  onStartVocabQuiz,
  onStartGrammarDrill,
  onStartTryout,
  onStartHotelTryout,
  onStartKanjiGame,
  onStartPolaKalimatTest,
  onOpenScheduleTrack,
}) => {
  const t = UI_TEXT[lang].overview;
  const now = Date.now();
  const dueVocabCount = VOCAB_DATA.filter((v) => isDue(srsMap[v.id], now)).length;
  const dueGrammarCount = GRAMMAR_DATA.filter((g) => isDue(srsMap[g.id], now)).length;
  const dueKanjiCount = KANJI_250_DATA.filter((k) => isDue(srsMap[k.id], now)).length;
  const totalDue = dueVocabCount + dueGrammarCount + dueKanjiCount;

  const allStudyItems = [...VOCAB_DATA, ...GRAMMAR_DATA, ...KANJI_250_DATA];
  const totalItems = allStudyItems.length;
  const masteredCount = allStudyItems.filter(
    (item) => getMasteryTier(srsMap[item.id]) === 'Mastered'
  ).length;
  const reviewingCount = allStudyItems.filter((item) => {
    const tier = getMasteryTier(srsMap[item.id]);
    return tier === 'Reviewing' || tier === 'Learning';
  }).length;

  const goalPct = Math.min(100, Math.round((reviewedToday / Math.max(1, dailyGoal)) * 100));
  const latestTryout = sessions.find(isTryoutSession);
  const latestSession = sessions[0];
  const grammarExerciseCount = GRAMMAR_DATA.reduce((sum, g) => sum + g.exercises.length, 0);

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6 sm:py-10">
      {/* Focal Hero Anchor */}
      <section className="grid gap-6 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-8 flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-[#14171E]">
          <div>
            <p className="text-xs font-medium text-stone-500 dark:text-zinc-400">
              {t.eyebrow}
            </p>
            <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 dark:text-zinc-100 text-balance">
              {t.heroTitle}
            </h1>
            <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-stone-600 dark:text-zinc-300">
              {t.heroDesc(
                HIRAGANA_DATA.length,
                KATAKANA_DATA.length,
                KANJI_250_DATA.length,
                VOCAB_DATA.length,
                GRAMMAR_DATA.length,
                TRYOUT_EXAMS.length
              )}
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onStartDailyReview}
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800 active:scale-[0.99] transition-all dark:bg-indigo-600 dark:hover:bg-indigo-500"
            >
              <span>
                {dueVocabCount > 0 ? t.startDueVocab(dueVocabCount) : t.reviewVocabDeck}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onStartTryout}
              className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-sm font-medium text-stone-800 hover:bg-stone-50 transition-colors dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              {t.launchTryouts(TRYOUT_EXAMS.length)}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('schedule')}
              className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-sm font-medium text-stone-800 hover:bg-stone-50 transition-colors dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <CalendarDays className="h-4 w-4 text-indigo-700 dark:text-indigo-400" aria-hidden="true" />
              <span>{t.scheduleBtn}</span>
            </button>
          </div>
        </div>

        {/* Daily Goal & Retention Snapshot */}
        <div className="lg:col-span-4 flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E]">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-stone-900 dark:text-zinc-100">
                {t.dailyTarget}
              </h2>
              <span className="font-mono-num text-xs font-medium text-stone-500 dark:text-zinc-400">
                {t.streakDays(streak)}
              </span>
            </div>

            <div className="mt-4 flex items-baseline justify-between">
              <span className="font-mono-num text-3xl font-bold text-stone-900 dark:text-white">
                {reviewedToday}
                <span className="text-base font-normal text-stone-500 dark:text-zinc-400">
                  {' '}
                  / {dailyGoal}
                </span>
              </span>
              <span className="font-mono-num text-xs font-semibold text-indigo-700 dark:text-indigo-400">
                {goalPct}%
              </span>
            </div>
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-zinc-800">
              <div
                className="h-full bg-indigo-700 transition-all dark:bg-indigo-500"
                style={{ width: `${goalPct}%` }}
              />
            </div>
          </div>

          <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-stone-100 pt-4 text-center dark:border-zinc-800/80">
            <div>
              <dt className="text-xs text-stone-500 dark:text-zinc-400">{t.dueNow}</dt>
              <dd className="font-mono-num mt-0.5 text-lg font-bold text-stone-900 dark:text-zinc-100">
                {totalDue}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-stone-500 dark:text-zinc-400">{t.active}</dt>
              <dd className="font-mono-num mt-0.5 text-lg font-bold text-stone-900 dark:text-zinc-100">
                {reviewingCount}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-stone-500 dark:text-zinc-400">{t.mastered}</dt>
              <dd className="font-mono-num mt-0.5 text-lg font-bold text-emerald-700 dark:text-emerald-400">
                {masteredCount}/{totalItems}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Structured 14-Day, 20-Day & 30-Day Roadmap Strip */}
      <section aria-labelledby="schedule-strip-heading" className="rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-stone-500 dark:text-zinc-400">
              {t.scheduleEyebrow}
            </p>
            <h2 id="schedule-strip-heading" className="mt-1 font-display text-lg font-bold text-stone-900 dark:text-zinc-100">
              {t.scheduleHeading}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(['14d', '20d', '30d'] as ScheduleTrackId[]).map((trackId) => {
              const track = SCHEDULE_TRACKS[trackId];
              const done = track.days.filter((d) => completedScheduleDays.includes(d.id)).length;
              const isCurrent = scheduleTrack === trackId;
              return (
                <button
                  key={trackId}
                  type="button"
                  onClick={() => onOpenScheduleTrack(trackId)}
                  className={`flex items-center gap-3 rounded-lg border px-4 py-2.5 text-left transition-colors ${
                    isCurrent
                      ? 'border-indigo-600 bg-indigo-50/70 dark:border-indigo-500 dark:bg-indigo-950/30'
                      : 'border-stone-200 bg-[#FAF9F6] hover:bg-stone-100 dark:border-zinc-800 dark:bg-[#10131A] dark:hover:bg-zinc-800/70'
                  }`}
                >
                  <div>
                    <div className="text-xs font-bold text-stone-900 dark:text-zinc-100">
                      {track.label} · {track.subtitle}
                    </div>
                    <div className="font-mono-num text-[11px] text-stone-500 dark:text-zinc-400">
                      {t.daysDone(done, track.days.length)}
                    </div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-indigo-700 dark:text-indigo-400" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Study Tracks */}
      <section aria-labelledby="tracks-heading">
        <div className="flex items-baseline justify-between">
          <h2 id="tracks-heading" className="font-display text-lg font-bold text-stone-900 dark:text-zinc-100">
            {t.tracksHeading}
          </h2>
          <span className="text-xs text-stone-500 dark:text-zinc-400">
            {t.tracksSubheading}
          </span>
        </div>

        <div className="mt-4 grid gap-5 md:grid-cols-2">
          {/* Track 0: Hiragana, Katakana & 250 Kanji */}
          <article className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E]">
            <div>
              <div className="flex items-center justify-between text-xs text-stone-500 dark:text-zinc-400">
                <span>
                  {t.scriptsMeta(HIRAGANA_DATA.length, KATAKANA_DATA.length, KANJI_250_DATA.length)}
                </span>
                <Languages className="h-4 w-4 text-indigo-700 dark:text-indigo-400" aria-hidden="true" />
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold text-stone-900 dark:text-zinc-100">
                {t.scriptsTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-zinc-300">
                {t.scriptsDesc}
              </p>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-stone-100 pt-4 dark:border-zinc-800/80">
              <button
                type="button"
                onClick={() => onNavigate('scripts')}
                className="flex-1 rounded-lg bg-stone-900 px-3 py-2 text-xs font-semibold text-white hover:bg-stone-800 transition-colors whitespace-nowrap shrink-0 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                {t.scriptsCta}
              </button>
              {onStartKanjiGame && (
                <button
                  type="button"
                  onClick={onStartKanjiGame}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-indigo-700 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-800 transition-colors whitespace-nowrap shrink-0 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                >
                  <Swords className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{lang === 'id' ? 'Game Duel Kanji (Lv 1–10)' : 'Kanji Battle (Lv 1–10)'}</span>
                </button>
              )}
            </div>
          </article>

          {/* Track 1: Vocabulary */}
          <article className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E]">
            <div>
              <div className="flex items-center justify-between text-xs text-stone-500 dark:text-zinc-400">
                <span>{t.vocabMeta(VOCAB_DATA.length)}</span>
                <Layers className="h-4 w-4 text-indigo-700 dark:text-indigo-400" aria-hidden="true" />
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold text-stone-900 dark:text-zinc-100">
                {t.vocabTitle(VOCAB_DATA.length)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-zinc-300">
                {t.vocabDesc}
              </p>
            </div>
            <div className="mt-5 flex items-center gap-2 border-t border-stone-100 pt-4 dark:border-zinc-800/80">
              <button
                type="button"
                onClick={onStartDailyReview}
                className="flex-1 rounded-lg bg-stone-900 px-3 py-2 text-xs font-semibold text-white hover:bg-stone-800 transition-colors dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                {t.vocabSrsCta}
              </button>
              <button
                type="button"
                onClick={onStartVocabQuiz}
                className="flex-1 rounded-lg border border-stone-300 px-3 py-2 text-xs font-medium text-stone-800 hover:bg-stone-50 transition-colors dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                {t.vocabQuizCta}
              </button>
            </div>
          </article>

          {/* Track 2: Grammar */}
          <article className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E]">
            <div>
              <div className="flex items-center justify-between text-xs text-stone-500 dark:text-zinc-400">
                <span>{t.grammarMeta(GRAMMAR_DATA.length, grammarExerciseCount)}</span>
                <BookOpen className="h-4 w-4 text-indigo-700 dark:text-indigo-400" aria-hidden="true" />
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold text-stone-900 dark:text-zinc-100">
                {t.grammarTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-zinc-300">
                {t.grammarDesc}
              </p>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-stone-100 pt-4 dark:border-zinc-800/80">
              <button
                type="button"
                onClick={() => onNavigate('grammar')}
                className="flex-1 rounded-lg border border-stone-300 px-3 py-2 text-xs font-medium text-stone-800 hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                {t.grammarRefCta}
              </button>
              <button
                type="button"
                onClick={onStartGrammarDrill}
                className="flex-1 rounded-lg bg-stone-900 px-3 py-2 text-xs font-semibold text-white hover:bg-stone-800 transition-colors whitespace-nowrap shrink-0 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                {t.grammarQuizCta}
              </button>
              {onStartPolaKalimatTest && (
                <button
                  type="button"
                  onClick={onStartPolaKalimatTest}
                  className="w-full rounded-lg bg-indigo-700 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-800 transition-colors whitespace-nowrap shrink-0 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                >
                  {lang === 'id' ? 'Tes Pola Kalimat & Mock N3 (50 Soal · 60m)' : 'Pattern & N3 Mock Tests (50Q · 60m)'}
                </button>
              )}
            </div>
          </article>

          {/* Track 3: Tryout JFT 1-5 */}
          <article className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E]">
            <div>
              <div className="flex items-center justify-between text-xs text-stone-500 dark:text-zinc-400">
                <span>{t.tryoutMeta(TRYOUT_EXAMS.length)}</span>
                <ClipboardCheck className="h-4 w-4 text-indigo-700 dark:text-indigo-400" aria-hidden="true" />
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold text-stone-900 dark:text-zinc-100">
                {t.tryoutTitle(TRYOUT_EXAMS.length)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-zinc-300">
                {t.tryoutDesc(TRYOUT_EXAMS.length)}
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between gap-2 border-t border-stone-100 pt-4 dark:border-zinc-800/80">
              <button
                type="button"
                onClick={onStartTryout}
                className="w-full rounded-lg bg-indigo-700 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-800 transition-colors dark:bg-indigo-600 dark:hover:bg-indigo-500"
              >
                {latestTryout
                  ? t.tryoutCtaLast(latestTryout.scaledScore ?? 0)
                  : t.tryoutCtaNew(TRYOUT_EXAMS.length)}
              </button>
            </div>
          </article>

          {/* Track 4: SSW Perhotelan 21-Day Curriculum & 8 Tryout Packs */}
          <article className="md:col-span-2 flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E]">
            <div>
              <div className="flex items-center justify-between text-xs text-stone-500 dark:text-zinc-400">
                <span>{t.hotelMeta(completedHotelDays.length, HOTEL_21_DAYS.length)}</span>
                <Building2 className="h-4 w-4 text-[#8B2323] dark:text-[#E06D6D]" aria-hidden="true" />
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold text-stone-900 dark:text-zinc-100">
                {t.hotelTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-zinc-300">
                {t.hotelDesc}
              </p>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-stone-100 pt-4 dark:border-zinc-800/80">
              <button
                type="button"
                onClick={() => onNavigate('hotel')}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#8B2323] dark:bg-[#B23434] px-4 py-2 text-xs font-semibold text-white hover:bg-[#731c1c] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.hotelStudyCta}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              {onStartHotelTryout && (
                <button
                  type="button"
                  onClick={onStartHotelTryout}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-stone-300 px-4 py-2 text-xs font-medium text-stone-800 hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
                >
                  <span>{t.hotelTryoutCta}</span>
                </button>
              )}
            </div>
          </article>
        </div>
      </section>

      {/* Latest Feedback Snapshot / Exam Structure */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E]">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-stone-900 dark:text-zinc-100">
              {t.latestFeedbackTitle}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('progress')}
              className="text-xs font-medium text-indigo-700 hover:underline dark:text-indigo-400"
            >
              {t.viewHistory}
            </button>
          </div>

          {latestSession ? (
            <div className="mt-4 space-y-3">
              <div className="flex items-baseline justify-between text-xs text-stone-500 dark:text-zinc-400">
                <span className="font-medium text-stone-800 dark:text-zinc-200">
                  {latestSession.title}
                </span>
                <span className="font-mono-num">
                  {latestSession.scaledScore !== undefined
                    ? `${latestSession.scaledScore}/250`
                    : `${latestSession.accuracyPct}%`}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-stone-600 dark:text-zinc-300">
                {latestSession.feedbackSummary}
              </p>
              {latestSession.recommendations[0] && (
                <div className="flex items-start gap-2 rounded-lg bg-[#FAF9F6] p-3 text-xs text-stone-700 dark:bg-[#10131A] dark:text-zinc-300">
                  <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-700 dark:text-indigo-400" aria-hidden="true" />
                  <span>{latestSession.recommendations[0]}</span>
                </div>
              )}
            </div>
          ) : (
            <div className="mt-4 rounded-lg bg-[#FAF9F6] p-4 text-sm text-stone-600 dark:bg-[#10131A] dark:text-zinc-400">
              {t.noFeedbackYet}
            </div>
          )}
        </div>

        <div className="rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E]">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-stone-900 dark:text-zinc-100">
              {t.blueprintTitle}
            </h2>
            <GraduationCap className="h-4 w-4 text-stone-400 dark:text-zinc-500" aria-hidden="true" />
          </div>
          <dl className="mt-4 divide-y divide-stone-100 text-sm dark:divide-zinc-800/80">
            <div className="flex items-center justify-between py-2">
              <dt className="text-stone-700 dark:text-zinc-300">{t.bp1Label}</dt>
              <dd className="font-mono-num text-xs text-stone-500 dark:text-zinc-400">{t.bp1Desc}</dd>
            </div>
            <div className="flex items-center justify-between py-2">
              <dt className="text-stone-700 dark:text-zinc-300">{t.bp2Label}</dt>
              <dd className="font-mono-num text-xs text-stone-500 dark:text-zinc-400">{t.bp2Desc}</dd>
            </div>
            <div className="flex items-center justify-between py-2">
              <dt className="text-stone-700 dark:text-zinc-300">{t.bp3Label}</dt>
              <dd className="font-mono-num text-xs text-stone-500 dark:text-zinc-400">{t.bp3Desc}</dd>
            </div>
            <div className="flex items-center justify-between py-2">
              <dt className="text-stone-700 dark:text-zinc-300">{t.bp4Label}</dt>
              <dd className="font-mono-num text-xs text-stone-500 dark:text-zinc-400">{t.bp4Desc}</dd>
            </div>
          </dl>
        </div>
      </section>
    </div>
  );
};
