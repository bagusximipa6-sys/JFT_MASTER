import React from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { UI_TEXT } from '../lib/i18n';
import { AppLanguage, SessionRecord } from '../types/study';

interface SessionFeedbackCardProps {
  session: SessionRecord;
  lang?: AppLanguage;
  onRetry?: () => void;
  onBackToOverview?: () => void;
  onReviewMissed?: () => void;
  children?: React.ReactNode;
}

export const SessionFeedbackCard: React.FC<SessionFeedbackCardProps> = ({
  session,
  lang = 'id',
  onRetry,
  onBackToOverview,
  onReviewMissed,
  children,
}) => {
  const t = UI_TEXT[lang].feedback;
  const mins = Math.floor(session.durationSec / 60);
  const secs = session.durationSec % 60;
  const durationLabel =
    lang === 'id'
      ? mins > 0
        ? `${mins}m ${secs}d`
        : `${secs}d`
      : mins > 0
        ? `${mins}m ${secs}s`
        : `${secs}s`;

  const isTryout = session.mode.startsWith('tryout-jft') && session.scaledScore !== undefined;
  const hotelEval = session.hotelEvalBreakdown;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Main Score & Automated Diagnostic Header */}
      <section className="rounded-xl border border-stone-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-[#14171E]">
        <div className="flex flex-wrap items-start justify-between gap-6 border-b border-stone-100 pb-6 dark:border-zinc-800/80">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-stone-500 dark:text-zinc-400">
              {t.automatedReport} · {durationLabel}
            </p>
            <h2 className="font-display text-2xl font-bold text-stone-900 dark:text-zinc-100 text-balance">
              {session.title}
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-stone-600 dark:text-zinc-300">
              {session.feedbackSummary}
            </p>
          </div>

          <div className="flex flex-col items-end text-right shrink-0">
            {isTryout ? (
              <>
                <div className="font-mono-num text-3xl font-bold text-stone-900 dark:text-white">
                  {session.scaledScore}
                  <span className="text-base font-normal text-stone-500 dark:text-zinc-400">
                    {' '}
                    / 250
                  </span>
                </div>
                <div className="mt-1 flex items-center gap-1.5 text-xs font-semibold">
                  {session.passed ? (
                    <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      {t.passReached}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400">
                      <AlertCircle className="h-4 w-4" aria-hidden="true" />
                      {t.belowPass}
                    </span>
                  )}
                </div>
              </>
            ) : hotelEval ? (
              <>
                <div className="font-mono-num text-3xl font-bold text-stone-900 dark:text-white">
                  {session.accuracyPct}%
                </div>
                <p className="mt-0.5 font-mono-num text-xs text-stone-500 dark:text-zinc-400">
                  {t.correctCount(session.correctItems, session.totalItems)}
                </p>
                <div className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold">
                  {session.passed ? (
                    <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      Lulus Prometric (≥ {hotelEval.passThresholdPct}% per Bagian)
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400">
                      <AlertCircle className="h-4 w-4" aria-hidden="true" />
                      Belum Lulus (Min. {hotelEval.passThresholdPct}% per Bagian)
                    </span>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="font-mono-num text-3xl font-bold text-stone-900 dark:text-white">
                  {session.accuracyPct}%
                </div>
                <p className="mt-1 font-mono-num text-xs text-stone-500 dark:text-zinc-400">
                  {t.correctCount(session.correctItems, session.totalItems)}
                </p>
              </>
            )}
          </div>
        </div>

        {/* Prometric Dual-Gate Breakdown (学科試験 & 実技試験) */}
        {hotelEval && (
          <div className="mt-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-stone-900 dark:text-zinc-100">
                Kelulusan Resmi Prometric (Minimal {hotelEval.passThresholdPct}% di Masing-Masing Bagian)
              </h3>
              <span className="text-xs text-stone-500 dark:text-zinc-400">
                学科試験 &amp; 実技試験 dinilai terpisah
              </span>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {[
                {
                  key: 'gakka',
                  title: '学科試験（Teori / Pengetahuan）',
                  correct: hotelEval.gakkaCorrect,
                  total: hotelEval.gakkaTotal,
                  pct: hotelEval.gakkaPct,
                },
                {
                  key: 'jitsugi',
                  title: '実技試験（Praktik & Kasus）',
                  correct: hotelEval.jitsugiCorrect,
                  total: hotelEval.jitsugiTotal,
                  pct: hotelEval.jitsugiPct,
                },
              ].map((part) => {
                const ok = part.pct >= hotelEval.passThresholdPct;
                return (
                  <div
                    key={part.key}
                    className={`rounded-lg border p-4 ${
                      ok
                        ? 'border-emerald-200 bg-emerald-50/50 dark:border-emerald-900/60 dark:bg-emerald-950/20'
                        : 'border-amber-200 bg-amber-50/50 dark:border-amber-900/60 dark:bg-amber-950/20'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-stone-900 dark:text-zinc-100">
                        {part.title}
                      </span>
                      <span
                        className={`font-mono-num font-bold ${
                          ok
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-amber-700 dark:text-amber-400'
                        }`}
                      >
                        {ok ? 'LULUS' : 'BELUM'} (≥ {hotelEval.passThresholdPct}%)
                      </span>
                    </div>
                    <div className="mt-2 flex items-baseline justify-between font-mono-num">
                      <span className="text-xl font-bold text-stone-900 dark:text-white">
                        {part.pct}%
                      </span>
                      <span className="text-xs text-stone-600 dark:text-zinc-400">
                        {part.correct}/{part.total} benar
                      </span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-zinc-800">
                      <div
                        className={`h-full transition-all ${
                          ok
                            ? 'bg-emerald-600 dark:bg-emerald-500'
                            : 'bg-amber-600 dark:bg-amber-500'
                        }`}
                        style={{ width: `${part.pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Category / Section Breakdown */}
        {session.sectionBreakdowns.length > 0 && (
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-stone-900 dark:text-zinc-100">
              {t.performanceByTopic}
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {session.sectionBreakdowns.map((sec) => (
                <div
                  key={sec.category}
                  className="rounded-lg border border-stone-200/80 bg-[#FAF9F6] p-3.5 dark:border-zinc-800 dark:bg-[#10131A]"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-stone-800 dark:text-zinc-200">
                      {sec.category}
                    </span>
                    <span className="font-mono-num text-stone-600 dark:text-zinc-400">
                      {sec.correct}/{sec.total} · {sec.accuracyPct}%
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-zinc-800">
                    <div
                      className={`h-full transition-all ${
                        sec.accuracyPct >= 80
                          ? 'bg-emerald-600 dark:bg-emerald-500'
                          : sec.accuracyPct >= 60
                            ? 'bg-indigo-600 dark:bg-indigo-500'
                            : 'bg-amber-600 dark:bg-amber-500'
                      }`}
                      style={{ width: `${sec.accuracyPct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Strengths & Priority Next Steps */}
        <div className="mt-6 grid gap-6 border-t border-stone-100 pt-6 sm:grid-cols-2 dark:border-zinc-800/80">
          <div>
            <h3 className="text-sm font-semibold text-stone-900 dark:text-zinc-100">
              {t.diagnosticHighlights}
            </h3>
            <div className="mt-2.5 space-y-2 text-sm text-stone-600 dark:text-zinc-300">
              {session.strengths.length > 0 ? (
                <p>
                  <span className="font-medium text-emerald-700 dark:text-emerald-400">
                    {t.strongAreas}
                  </span>{' '}
                  {session.strengths.join(' · ')}
                </p>
              ) : (
                <p className="text-stone-500 dark:text-zinc-400">
                  {t.noStrongYet}
                </p>
              )}
              {session.focusAreas.length > 0 && (
                <p>
                  <span className="font-medium text-amber-700 dark:text-amber-400">
                    {t.needsFocus}
                  </span>{' '}
                  {session.focusAreas.join(' · ')}
                </p>
              )}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-stone-900 dark:text-zinc-100">
              {t.recommendedNext}
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-sm text-stone-600 dark:text-zinc-300">
              {session.recommendations.map((rec, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <ArrowRight
                    className="mt-1 h-3.5 w-3.5 shrink-0 text-indigo-700 dark:text-indigo-400"
                    aria-hidden="true"
                  />
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-stone-100 pt-5 dark:border-zinc-800/80">
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-700 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-800 transition-colors dark:bg-indigo-600 dark:hover:bg-indigo-500"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              {t.practiceAgain}
            </button>
          )}
          {onReviewMissed && session.missedItemIds.length > 0 && (
            <button
              type="button"
              onClick={onReviewMissed}
              className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-800 hover:bg-stone-50 transition-colors dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              {t.reviewMissed(session.missedItemIds.length)}
            </button>
          )}
          {onBackToOverview && (
            <button
              type="button"
              onClick={onBackToOverview}
              className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-stone-600 hover:text-stone-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              {t.backToOverview}
            </button>
          )}
        </div>
      </section>

      {children}
    </div>
  );
};
