import React, { useMemo } from 'react';
import { Bookmark, Volume2 } from 'lucide-react';
import { GRAMMAR_DATA } from '../data/grammarData';
import { KANJI_250_DATA } from '../data/scriptData';
import { VOCAB_DATA } from '../data/vocabData';
import { useJapaneseAudio } from '../hooks/useJapaneseAudio';
import { localizeMasteryTier, UI_TEXT } from '../lib/i18n';
import { getMasteryTier, isDue } from '../lib/srs';
import { AppLanguage, SessionRecord, SRSState } from '../types/study';

interface ProgressAnalyticsProps {
  lang?: AppLanguage;
  srsMap: Record<string, SRSState>;
  sessions: SessionRecord[];
  bookmarks: string[];
  dailyGoal: number;
  onUpdateDailyGoal: (goal: number) => void;
  onToggleBookmark: (itemId: string) => void;
}

export const ProgressAnalytics: React.FC<ProgressAnalyticsProps> = ({
  lang = 'id',
  srsMap,
  sessions,
  bookmarks,
  dailyGoal,
  onUpdateDailyGoal,
  onToggleBookmark,
}) => {
  const { speak } = useJapaneseAudio();
  const t = UI_TEXT[lang].progress;
  const dateLocale = lang === 'id' ? 'id-ID' : 'en-US';

  const masteryCounts = useMemo(() => {
    const allItems = [...VOCAB_DATA, ...GRAMMAR_DATA, ...KANJI_250_DATA];
    const counts = { New: 0, Learning: 0, Reviewing: 0, Mastered: 0 };
    for (const item of allItems) {
      const tier = getMasteryTier(srsMap[item.id]);
      counts[tier] += 1;
    }
    return { ...counts, total: allItems.length };
  }, [srsMap]);

  // 7-Day Review Forecast based on SM-2 nextReviewAt timestamps
  const forecast = useMemo(() => {
    const days: { label: string; count: number }[] = [];
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const states = Object.values(srsMap);

    for (let d = 0; d < 7; d++) {
      const dayStart = new Date(now);
      dayStart.setDate(now.getDate() + d);
      const dayEnd = new Date(dayStart);
      dayEnd.setDate(dayStart.getDate() + 1);

      const count =
        d === 0
          ? [...VOCAB_DATA, ...GRAMMAR_DATA, ...KANJI_250_DATA].filter((i) =>
              isDue(srsMap[i.id])
            ).length
          : states.filter(
              (s) => s.nextReviewAt >= dayStart.getTime() && s.nextReviewAt < dayEnd.getTime()
            ).length;

      const label =
        d === 0
          ? t.today
          : dayStart.toLocaleDateString(dateLocale, { weekday: 'short' });
      days.push({ label, count });
    }
    return days;
  }, [dateLocale, srsMap, t.today]);

  const maxForecast = Math.max(1, ...forecast.map((f) => f.count));

  const bookmarkedVocab = VOCAB_DATA.filter((v) => bookmarks.includes(v.id));
  const bookmarkedGrammar = GRAMMAR_DATA.filter((g) => bookmarks.includes(g.id));
  const bookmarkedKanji = KANJI_250_DATA.filter((k) => bookmarks.includes(k.id));

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-4 dark:border-zinc-800">
        <div>
          <h1 className="font-display text-2xl font-bold text-stone-900 dark:text-zinc-100">
            {t.title}
          </h1>
          <p className="mt-1 text-xs text-stone-500 dark:text-zinc-400">
            {t.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <label htmlFor="daily-goal-select" className="text-stone-600 dark:text-zinc-400">
            {t.dailyTarget}
          </label>
          <select
            id="daily-goal-select"
            value={dailyGoal}
            onChange={(e) => onUpdateDailyGoal(Number(e.target.value))}
            className="font-mono-num rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-900 dark:border-zinc-700 dark:bg-[#14171E] dark:text-zinc-100"
          >
            <option value={10}>{t.perDay(10)}</option>
            <option value={20}>{t.perDay(20)}</option>
            <option value={30}>{t.perDay(30)}</option>
            <option value={50}>{t.perDay(50)}</option>
          </select>
        </div>
      </div>

      {/* Mastery Breakdown + 7-Day SM-2 Forecast */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E]">
          <h2 className="font-display text-base font-bold text-stone-900 dark:text-zinc-100">
            {t.masteryDist(masteryCounts.total)}
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {(
              [
                { tier: 'New' as const, count: masteryCounts.New, color: 'text-stone-700 dark:text-zinc-300' },
                { tier: 'Learning' as const, count: masteryCounts.Learning, color: 'text-amber-700 dark:text-amber-400' },
                { tier: 'Reviewing' as const, count: masteryCounts.Reviewing, color: 'text-indigo-700 dark:text-indigo-400' },
                { tier: 'Mastered' as const, count: masteryCounts.Mastered, color: 'text-emerald-700 dark:text-emerald-400' },
              ] as const
            ).map((item) => (
              <div
                key={item.tier}
                className="rounded-lg border border-stone-200/80 bg-[#FAF9F6] p-3.5 dark:border-zinc-800 dark:bg-[#10131A]"
              >
                <div className="text-xs text-stone-500 dark:text-zinc-400">
                  {localizeMasteryTier(item.tier, lang)}
                </div>
                <div className={`font-mono-num mt-1 text-2xl font-bold ${item.color}`}>
                  {item.count}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-stone-500 dark:text-zinc-400">
            {t.masteryNotePrefix} <strong>{t.masteryNoteBold}</strong> {t.masteryNoteSuffix}
          </p>
        </section>

        <section className="rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E]">
          <h2 className="font-display text-base font-bold text-stone-900 dark:text-zinc-100">
            {t.forecastTitle}
          </h2>
          <div className="mt-5 flex items-end justify-between gap-2 h-32">
            {forecast.map((day) => {
              const heightPct = Math.max(8, Math.round((day.count / maxForecast) * 100));
              return (
                <div key={day.label} className="flex flex-1 flex-col items-center gap-1.5">
                  <span className="font-mono-num text-[11px] font-medium text-stone-600 dark:text-zinc-400">
                    {day.count}
                  </span>
                  <div className="flex h-20 w-full items-end rounded-md bg-stone-100 p-1 dark:bg-zinc-900">
                    <div
                      className="w-full rounded-sm bg-indigo-700 dark:bg-indigo-500 transition-all"
                      style={{ height: `${day.count === 0 ? 4 : heightPct}%` }}
                    />
                  </div>
                  <span className="text-[11px] text-stone-500 dark:text-zinc-400">
                    {day.label}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Session History Table */}
      <section className="rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E]">
        <h2 className="font-display text-base font-bold text-stone-900 dark:text-zinc-100">
          {t.historyTitle}
        </h2>

        {sessions.length === 0 ? (
          <p className="mt-3 text-sm text-stone-500 dark:text-zinc-400">
            {t.noSessions}
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-stone-200 text-xs text-stone-500 dark:border-zinc-800 dark:text-zinc-400">
                  <th className="py-2.5 pr-4 font-medium">{t.colSession}</th>
                  <th className="py-2.5 px-3 font-medium">{t.colDate}</th>
                  <th className="py-2.5 px-3 font-medium text-right">{t.colScore}</th>
                  <th className="py-2.5 pl-3 font-medium">{t.colFeedback}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-zinc-800/80">
                {sessions.map((s) => (
                  <tr key={s.id}>
                    <td className="py-3 pr-4 font-medium text-stone-900 dark:text-zinc-100">
                      {s.title}
                    </td>
                    <td className="font-mono-num py-3 px-3 text-xs text-stone-500 dark:text-zinc-400 whitespace-nowrap">
                      {new Date(s.completedAt).toLocaleDateString(dateLocale, {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </td>
                    <td className="font-mono-num py-3 px-3 text-right font-semibold text-stone-900 dark:text-zinc-100 whitespace-nowrap">
                      {s.scaledScore !== undefined
                        ? `${s.scaledScore}/250`
                        : `${s.accuracyPct}%`}
                    </td>
                    <td className="py-3 pl-3 text-xs text-stone-600 dark:text-zinc-300">
                      {s.feedbackSummary}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Bookmarked Items */}
      <section className="rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E]">
        <h2 className="font-display text-base font-bold text-stone-900 dark:text-zinc-100">
          {t.bookmarksTitle(bookmarks.length)}
        </h2>
        {bookmarks.length === 0 ? (
          <p className="mt-3 text-sm text-stone-500 dark:text-zinc-400">
            {t.noBookmarks}
          </p>
        ) : (
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {bookmarkedVocab.map((v) => (
              <div
                key={v.id}
                className="flex items-start justify-between gap-2 rounded-lg border border-stone-200/80 bg-[#FAF9F6] p-3.5 dark:border-zinc-800 dark:bg-[#10131A]"
              >
                <div>
                  <div className="font-jp text-sm font-bold text-stone-900 dark:text-zinc-100">
                    {v.kanji} <span className="font-normal text-xs text-stone-500">({v.reading})</span>
                  </div>
                  <div className="mt-0.5 text-xs text-stone-600 dark:text-zinc-300">
                    {v.meaning}
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => speak(v.kanji, `bm-${v.id}`)}
                    aria-label={t.listenTo(v.kanji)}
                    className="rounded p-1 text-stone-500 hover:bg-stone-200/60 dark:text-zinc-400 dark:hover:bg-zinc-800"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(v.id)}
                    aria-label={t.removeBookmark}
                    className="rounded p-1 text-amber-600 hover:bg-amber-100/60 dark:text-amber-400 dark:hover:bg-zinc-800"
                  >
                    <Bookmark className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
            {bookmarkedGrammar.map((g) => (
              <div
                key={g.id}
                className="flex items-start justify-between gap-2 rounded-lg border border-stone-200/80 bg-[#FAF9F6] p-3.5 dark:border-zinc-800 dark:bg-[#10131A]"
              >
                <div>
                  <div className="font-jp text-sm font-bold text-stone-900 dark:text-zinc-100">
                    {g.pattern}
                  </div>
                  <div className="mt-0.5 text-xs text-stone-600 dark:text-zinc-300">
                    {g.title}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleBookmark(g.id)}
                  aria-label={t.removeBookmark}
                  className="rounded p-1 text-amber-600 hover:bg-amber-100/60 dark:text-amber-400 dark:hover:bg-zinc-800 shrink-0"
                >
                  <Bookmark className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
            {bookmarkedKanji.map((k) => (
              <div
                key={k.id}
                className="flex items-start justify-between gap-2 rounded-lg border border-stone-200/80 bg-[#FAF9F6] p-3.5 dark:border-zinc-800 dark:bg-[#10131A]"
              >
                <div>
                  <div className="font-jp text-sm font-bold text-stone-900 dark:text-zinc-100">
                    {k.kanji}{' '}
                    <span className="font-normal text-xs text-stone-500">
                      ({k.kunyomi !== '—' ? k.kunyomi : k.onyomi})
                    </span>
                  </div>
                  <div className="mt-0.5 text-xs text-stone-600 dark:text-zinc-300">
                    {k.meaning}
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => speak(k.compounds[0]?.word ?? k.kanji, `bmk-${k.id}`)}
                    aria-label={t.listenTo(k.kanji)}
                    className="rounded p-1 text-stone-500 hover:bg-stone-200/60 dark:text-zinc-400 dark:hover:bg-zinc-800"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(k.id)}
                    aria-label={t.removeBookmark}
                    className="rounded p-1 text-amber-600 hover:bg-amber-100/60 dark:text-amber-400 dark:hover:bg-zinc-800"
                  >
                    <Bookmark className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
