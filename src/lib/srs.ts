import { AppLanguage, SRSQuality, SRSState } from '../types/study';

const DAY_MS = 24 * 60 * 60 * 1000;
const TEN_MIN_MS = 10 * 60 * 1000;

export function createInitialSRSState(
  itemId: string,
  itemType: 'vocab' | 'grammar' | 'kanji',
  now: number = Date.now()
): SRSState {
  return {
    itemId,
    itemType,
    repetitions: 0,
    intervalDays: 0,
    easeFactor: 2.5,
    lapses: 0,
    lastReviewedAt: 0,
    nextReviewAt: now,
    updatedAt: now,
  };
}

/**
 * SM-2 Spaced Repetition Algorithm adapted for 4-button recall grading:
 * 1 = Again (reset repetitions, 10-minute re-queue)
 * 2 = Hard  (slight EF penalty, conservative interval growth)
 * 3 = Good  (standard SM-2 progression: 1d -> 6d -> interval * EF)
 * 4 = Easy  (EF bonus, accelerated interval)
 */
export function calculateSM2(
  current: SRSState | undefined,
  itemId: string,
  itemType: 'vocab' | 'grammar' | 'kanji',
  quality: SRSQuality,
  now: number = Date.now()
): SRSState {
  const base = current ?? createInitialSRSState(itemId, itemType, now);

  // Map 1..4 UI rating to SM-2 0..5 scale (Again=1, Hard=3, Good=4, Easy=5)
  const sm2Score = quality === 1 ? 1 : quality === 2 ? 3 : quality === 3 ? 4 : 5;

  let easeFactor =
    base.easeFactor +
    (0.1 - (5 - sm2Score) * (0.08 + (5 - sm2Score) * 0.02));
  if (easeFactor < 1.3) easeFactor = 1.3;
  if (easeFactor > 3.0) easeFactor = 3.0;
  easeFactor = Math.round(easeFactor * 100) / 100;

  let repetitions = base.repetitions;
  let intervalDays = base.intervalDays;
  let lapses = base.lapses;
  let nextReviewAt = now;

  if (quality === 1) {
    // Again: lapse, review again in 10 minutes
    repetitions = 0;
    intervalDays = 0;
    lapses += 1;
    nextReviewAt = now + TEN_MIN_MS;
  } else {
    if (repetitions === 0) {
      intervalDays = quality === 2 ? 1 : quality === 3 ? 1 : 3;
    } else if (repetitions === 1) {
      intervalDays = quality === 2 ? 3 : quality === 3 ? 6 : 9;
    } else {
      const multiplier =
        quality === 2 ? Math.max(1.2, easeFactor * 0.78) : quality === 3 ? easeFactor : easeFactor * 1.28;
      intervalDays = Math.max(1, Math.round(base.intervalDays * multiplier));
    }
    repetitions += 1;
    nextReviewAt = now + intervalDays * DAY_MS;
  }

  return {
    itemId,
    itemType,
    repetitions,
    intervalDays,
    easeFactor,
    lapses,
    lastReviewedAt: now,
    nextReviewAt,
    updatedAt: now,
  };
}

export function previewIntervalLabel(
  current: SRSState | undefined,
  itemId: string,
  itemType: 'vocab' | 'grammar' | 'kanji',
  quality: SRSQuality,
  lang: AppLanguage = 'id'
): string {
  const next = calculateSM2(current, itemId, itemType, quality, Date.now());
  if (lang === 'en') {
    if (next.intervalDays === 0) return '10 min';
    if (next.intervalDays === 1) return '1 day';
    if (next.intervalDays < 30) return `${next.intervalDays} days`;
    const months = Math.round((next.intervalDays / 30) * 10) / 10;
    return `${months} mo`;
  }
  if (next.intervalDays === 0) return '10 mnt';
  if (next.intervalDays === 1) return '1 hari';
  if (next.intervalDays < 30) return `${next.intervalDays} hari`;
  const months = Math.round((next.intervalDays / 30) * 10) / 10;
  return `${months} bln`;
}

export function isDue(state: SRSState | undefined, now: number = Date.now()): boolean {
  if (!state) return true;
  return state.nextReviewAt <= now;
}

export type MasteryTier = 'New' | 'Learning' | 'Reviewing' | 'Mastered';

export function getMasteryTier(state: SRSState | undefined): MasteryTier {
  if (!state || state.lastReviewedAt === 0) return 'New';
  if (state.repetitions < 2 || state.intervalDays < 4) return 'Learning';
  if (state.intervalDays < 21) return 'Reviewing';
  return 'Mastered';
}

export function formatRelativeDue(
  state: SRSState | undefined,
  now: number = Date.now(),
  lang: AppLanguage = 'id'
): string {
  if (!state || state.lastReviewedAt === 0) {
    return lang === 'id' ? 'Kartu baru' : 'New card';
  }
  const diff = state.nextReviewAt - now;
  if (diff <= 0) {
    return lang === 'id' ? 'Jatuh tempo' : 'Due now';
  }
  const mins = Math.round(diff / 60000);
  if (mins < 60) {
    return lang === 'id' ? `${mins} mnt lagi` : `In ${mins}m`;
  }
  const hours = Math.round(diff / 3600000);
  if (hours < 24) {
    return lang === 'id' ? `${hours} jam lagi` : `In ${hours}h`;
  }
  const days = Math.round(diff / DAY_MS);
  return lang === 'id' ? `${days} hari lagi` : `In ${days}d`;
}
