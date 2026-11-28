import React from 'react';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  GraduationCap,
  Languages,
  Layers,
  Sparkles,
} from 'lucide-react';
import { GRAMMAR_DATA } from '../data/grammarData';
import { HIRAGANA_DATA, KANJI_250_DATA, KATAKANA_DATA } from '../data/scriptData';
import { SCHEDULE_TRACKS } from '../data/studyScheduleData';
import { isTryoutSession, TRYOUT_EXAMS } from '../data/tryoutsIndex';
import { VOCAB_DATA } from '../data/vocabData';
import { getMasteryTier, isDue } from '../lib/srs';
import { ScheduleTrackId, SessionRecord, SRSState } from '../types/study';
import { AppSection } from './TopNav';

interface OverviewDashboardProps {
  srsMap: Record<string, SRSState>;
  sessions: SessionRecord[];
  dailyGoal: number;
  reviewedToday: number;
  streak: number;
  scheduleTrack: ScheduleTrackId;
  completedScheduleDays: string[];
  onNavigate: (section: AppSection) => void;
  onStartDailyReview: () => void;
  onStartVocabQuiz: () => void;
  onStartGrammarDrill: () => void;
  onStartTryout: () => void;
  onOpenScheduleTrack: (track: ScheduleTrackId) => void;
}

export const OverviewDashboard: React.FC<OverviewDashboardProps> = ({
  srsMap,
  sessions,
  dailyGoal,
  reviewedToday,
  streak,
  scheduleTrack,
  completedScheduleDays,
  onNavigate,
  onStartDailyReview,
  onStartVocabQuiz,
  onStartGrammarDrill,
  onStartTryout,
  onOpenScheduleTrack,
}) => {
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

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6 sm:py-10">
      {/* Focal Hero Anchor */}
      <section className="grid gap-6 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-8 flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-[#14171E]">
          <div>
            <p className="text-xs font-medium text-stone-500 dark:text-zinc-400">
              JFT-Basic A2 Study Workspace · CEFR A2 / Real-World Japanese
            </p>
            <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 dark:text-zinc-100 text-balance">
              Focused daily preparation for Japanese workplace and daily life
            </h1>
            <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-stone-600 dark:text-zinc-300">
              Complete A1–A2 preparation with {HIRAGANA_DATA.length} Hiragana,{' '}
              {KATAKANA_DATA.length} Katakana, {KANJI_250_DATA.length} basic kanji,{' '}
              {VOCAB_DATA.length} foundational & workplace words, {GRAMMAR_DATA.length} grammar
              patterns, and {TRYOUT_EXAMS.length} full 50-question CBT tryouts.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onStartDailyReview}
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800 active:scale-[0.99] transition-all dark:bg-indigo-600 dark:hover:bg-indigo-500"
            >
              <span>
                {dueVocabCount > 0 ? `Start Due Vocab Review (${dueVocabCount})` : 'Review Vocabulary Deck'}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onStartTryout}
              className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-sm font-medium text-stone-800 hover:bg-stone-50 transition-colors dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              Launch Tryout Center ({TRYOUT_EXAMS.length} Exams)
            </button>
            <button
              type="button"
              onClick={() => onNavigate('schedule')}
              className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-sm font-medium text-stone-800 hover:bg-stone-50 transition-colors dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <CalendarDays className="h-4 w-4 text-indigo-700 dark:text-indigo-400" aria-hidden="true" />
              <span>Jadwal 20 & 30 Hari</span>
            </button>
          </div>
        </div>

        {/* Daily Goal & Retention Snapshot */}
        <div className="lg:col-span-4 flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E]">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-stone-900 dark:text-zinc-100">
                Daily study target
              </h2>
              <span className="font-mono-num text-xs font-medium text-stone-500 dark:text-zinc-400">
                {streak}d streak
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
              <dt className="text-xs text-stone-500 dark:text-zinc-400">Due now</dt>
              <dd className="font-mono-num mt-0.5 text-lg font-bold text-stone-900 dark:text-zinc-100">
                {totalDue}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-stone-500 dark:text-zinc-400">Active</dt>
              <dd className="font-mono-num mt-0.5 text-lg font-bold text-stone-900 dark:text-zinc-100">
                {reviewingCount}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-stone-500 dark:text-zinc-400">Mastered</dt>
              <dd className="font-mono-num mt-0.5 text-lg font-bold text-emerald-700 dark:text-emerald-400">
                {masteredCount}/{totalItems}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Structured 20-Day & 30-Day Roadmap Strip */}
      <section aria-labelledby="schedule-strip-heading" className="rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-stone-500 dark:text-zinc-400">
              Jadwal Belajar Terpandu · Terhubung ke Kotoba, Kanji, Tata Bahasa & Contoh Soal
            </p>
            <h2 id="schedule-strip-heading" className="mt-1 font-display text-lg font-bold text-stone-900 dark:text-zinc-100">
              Pilih Jalur Persiapan JFT-Basic A2 Anda
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(['20d', '30d'] as ScheduleTrackId[]).map((trackId) => {
              const t = SCHEDULE_TRACKS[trackId];
              const done = t.days.filter((d) => completedScheduleDays.includes(d.id)).length;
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
                      {t.label} · {t.subtitle}
                    </div>
                    <div className="font-mono-num text-[11px] text-stone-500 dark:text-zinc-400">
                      {done}/{t.days.length} hari selesai
                    </div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-indigo-700 dark:text-indigo-400" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Three Study Tracks */}
      <section aria-labelledby="tracks-heading">
        <div className="flex items-baseline justify-between">
          <h2 id="tracks-heading" className="font-display text-lg font-bold text-stone-900 dark:text-zinc-100">
            Study tracks
          </h2>
          <span className="text-xs text-stone-500 dark:text-zinc-400">
            Select a focused practice block
          </span>
        </div>

        <div className="mt-4 grid gap-5 md:grid-cols-2">
          {/* Track 0: Hiragana, Katakana & 250 Kanji */}
          <article className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E]">
            <div>
              <div className="flex items-center justify-between text-xs text-stone-500 dark:text-zinc-400">
                <span>
                  {HIRAGANA_DATA.length} Hiragana · {KATAKANA_DATA.length} Katakana ·{' '}
                  {KANJI_250_DATA.length} Kanji
                </span>
                <Languages className="h-4 w-4 text-indigo-700 dark:text-indigo-400" aria-hidden="true" />
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold text-stone-900 dark:text-zinc-100">
                Huruf & 250 Kanji Dasar
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-zinc-300">
                Interactive Hiragana and Katakana charts (Gojūon, Dakuten, Yōon) plus 250 essential
                A1–A2 kanji with Onyomi/Kunyomi readings, compounds, audio, and SM-2 flashcards.
              </p>
            </div>
            <div className="mt-5 flex items-center gap-2 border-t border-stone-100 pt-4 dark:border-zinc-800/80">
              <button
                type="button"
                onClick={() => onNavigate('scripts')}
                className="w-full rounded-lg bg-stone-900 px-3 py-2 text-xs font-semibold text-white hover:bg-stone-800 transition-colors dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                Open Kana & 250 Kanji
              </button>
            </div>
          </article>

          {/* Track 1: Vocabulary */}
          <article className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E]">
            <div>
              <div className="flex items-center justify-between text-xs text-stone-500 dark:text-zinc-400">
                <span>{VOCAB_DATA.length} words (A1 & A2) · SM-2 algorithm</span>
                <Layers className="h-4 w-4 text-indigo-700 dark:text-indigo-400" aria-hidden="true" />
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold text-stone-900 dark:text-zinc-100">
                Vocabulary & Signs ({VOCAB_DATA.length} Words)
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-zinc-300">
                High-frequency A2 kanji, workplace terms, clinic words, and public signage with
                spoken audio and real-world sentences.
              </p>
            </div>
            <div className="mt-5 flex items-center gap-2 border-t border-stone-100 pt-4 dark:border-zinc-800/80">
              <button
                type="button"
                onClick={onStartDailyReview}
                className="flex-1 rounded-lg bg-stone-900 px-3 py-2 text-xs font-semibold text-white hover:bg-stone-800 transition-colors dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                SRS Flashcards
              </button>
              <button
                type="button"
                onClick={onStartVocabQuiz}
                className="flex-1 rounded-lg border border-stone-300 px-3 py-2 text-xs font-medium text-stone-800 hover:bg-stone-50 transition-colors dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                10-Item Drill
              </button>
            </div>
          </article>

          {/* Track 2: Grammar */}
          <article className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E]">
            <div>
              <div className="flex items-center justify-between text-xs text-stone-500 dark:text-zinc-400">
                <span>
                  {GRAMMAR_DATA.length} patterns (A1 & A2) ·{' '}
                  {GRAMMAR_DATA.reduce((sum, g) => sum + g.exercises.length, 0)} exercises
                </span>
                <BookOpen className="h-4 w-4 text-indigo-700 dark:text-indigo-400" aria-hidden="true" />
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold text-stone-900 dark:text-zinc-100">
                Contextual Grammar
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-zinc-300">
                Master particles, conjugations, rules, polite requests, and experience forms with
                scenario notes and fill-in-the-blank drills.
              </p>
            </div>
            <div className="mt-5 flex items-center gap-2 border-t border-stone-100 pt-4 dark:border-zinc-800/80">
              <button
                type="button"
                onClick={() => onNavigate('grammar')}
                className="flex-1 rounded-lg border border-stone-300 px-3 py-2 text-xs font-medium text-stone-800 hover:bg-stone-50 transition-colors dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                Study Patterns
              </button>
              <button
                type="button"
                onClick={onStartGrammarDrill}
                className="flex-1 rounded-lg bg-stone-900 px-3 py-2 text-xs font-semibold text-white hover:bg-stone-800 transition-colors dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                Practice Quiz
              </button>
            </div>
          </article>

          {/* Track 3: Tryout JFT 1-5 */}
          <article className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E]">
            <div>
              <div className="flex items-center justify-between text-xs text-stone-500 dark:text-zinc-400">
                <span>{TRYOUT_EXAMS.length} full exams · 50 soal / 60 min</span>
                <ClipboardCheck className="h-4 w-4 text-indigo-700 dark:text-indigo-400" aria-hidden="true" />
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold text-stone-900 dark:text-zinc-100">
                Tryout JFT 1 – {TRYOUT_EXAMS.length} (CBT)
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-zinc-300">
                {TRYOUT_EXAMS.length} full 50-question CBT mock exams (Moji/Goi/Bunpo, Kaiwa, Choukai
                audio, and Dokkai) with instant 0–250 scoring.
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between gap-2 border-t border-stone-100 pt-4 dark:border-zinc-800/80">
              <button
                type="button"
                onClick={onStartTryout}
                className="w-full rounded-lg bg-indigo-700 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-800 transition-colors dark:bg-indigo-600 dark:hover:bg-indigo-500"
              >
                {latestTryout
                  ? `Open Tryouts (Last: ${latestTryout.scaledScore}/250)`
                  : `Open Exam Simulator (${TRYOUT_EXAMS.length} Sets)`}
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* Latest Feedback Snapshot / Exam Structure */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E]">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-stone-900 dark:text-zinc-100">
              Latest automated feedback
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('progress')}
              className="text-xs font-medium text-indigo-700 hover:underline dark:text-indigo-400"
            >
              View all history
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
              Complete any vocabulary drill, grammar quiz, or Tryout JFT 2 session to receive an
              automated diagnostic report with strengths and next-step focus areas.
            </div>
          )}
        </div>

        <div className="rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E]">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-stone-900 dark:text-zinc-100">
              JFT-Basic A2 exam blueprint
            </h2>
            <GraduationCap className="h-4 w-4 text-stone-400 dark:text-zinc-500" aria-hidden="true" />
          </div>
          <dl className="mt-4 divide-y divide-stone-100 text-sm dark:divide-zinc-800/80">
            <div className="flex items-center justify-between py-2">
              <dt className="text-stone-700 dark:text-zinc-300">01. Script & Vocabulary (文字と語彙)</dt>
              <dd className="font-mono-num text-xs text-stone-500 dark:text-zinc-400">Kanji · Signs · Context</dd>
            </div>
            <div className="flex items-center justify-between py-2">
              <dt className="text-stone-700 dark:text-zinc-300">02. Conversation & Expression (会話と表現)</dt>
              <dd className="font-mono-num text-xs text-stone-500 dark:text-zinc-400">Dialogues · Register</dd>
            </div>
            <div className="flex items-center justify-between py-2">
              <dt className="text-stone-700 dark:text-zinc-300">03. Listening Comprehension (聴解)</dt>
              <dd className="font-mono-num text-xs text-stone-500 dark:text-zinc-400">Audio · 2-Play Limit</dd>
            </div>
            <div className="flex items-center justify-between py-2">
              <dt className="text-stone-700 dark:text-zinc-300">04. Reading Comprehension (読解)</dt>
              <dd className="font-mono-num text-xs text-stone-500 dark:text-zinc-400">Memos · Rules · Flyers</dd>
            </div>
          </dl>
        </div>
      </section>
    </div>
  );
};
