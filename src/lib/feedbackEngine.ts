import { CategoryBreakdown, SessionRecord } from '../types/study';

interface BuildFeedbackInput {
  mode: SessionRecord['mode'];
  title: string;
  startedAt: number;
  completedAt: number;
  results: {
    itemId: string;
    category: string;
    isCorrect: boolean;
    label?: string;
  }[];
  isTryout?: boolean;
}

export function generateSessionRecord(input: BuildFeedbackInput): SessionRecord {
  const { mode, title, startedAt, completedAt, results, isTryout } = input;
  const totalItems = results.length;
  const correctItems = results.filter((r) => r.isCorrect).length;
  const accuracyPct = totalItems > 0 ? Math.round((correctItems / totalItems) * 100) : 0;
  const durationSec = Math.max(1, Math.round((completedAt - startedAt) / 1000));

  const categoryMap = new Map<string, { total: number; correct: number }>();
  const missedItemIds: string[] = [];

  for (const r of results) {
    const entry = categoryMap.get(r.category) ?? { total: 0, correct: 0 };
    entry.total += 1;
    if (r.isCorrect) entry.correct += 1;
    else missedItemIds.push(r.itemId);
    categoryMap.set(r.category, entry);
  }

  const sectionBreakdowns: CategoryBreakdown[] = Array.from(categoryMap.entries()).map(
    ([category, counts]) => ({
      category,
      total: counts.total,
      correct: counts.correct,
      accuracyPct: counts.total > 0 ? Math.round((counts.correct / counts.total) * 100) : 0,
    })
  );

  const strengths = sectionBreakdowns
    .filter((s) => s.accuracyPct >= 80)
    .map((s) => `${s.category} (${s.accuracyPct}%)`);

  const focusAreas = sectionBreakdowns
    .filter((s) => s.accuracyPct < 75)
    .sort((a, b) => a.accuracyPct - b.accuracyPct)
    .map((s) => `${s.category} (${s.accuracyPct}%)`);

  let scaledScore: number | undefined;
  let passed: boolean | undefined;

  if (isTryout) {
    // Official JFT-Basic uses a 10–250 scaled score with 200 as the passing benchmark (80%)
    scaledScore = Math.max(10, Math.min(250, Math.round((accuracyPct / 100) * 250)));
    passed = scaledScore >= 200;
  }

  let feedbackSummary = '';
  const recommendations: string[] = [];

  if (isTryout && scaledScore !== undefined) {
    if (scaledScore >= 220) {
      feedbackSummary = `Strong JFT-Basic A2 readiness (${scaledScore}/250). Your comprehension across workplace and daily contexts exceeds the 200-point passing threshold.`;
    } else if (scaledScore >= 200) {
      feedbackSummary = `Passing performance (${scaledScore}/250). You cleared the 200-point benchmark, with room to sharpen speed and accuracy in your weaker sections.`;
    } else if (scaledScore >= 165) {
      feedbackSummary = `Approaching passing level (${scaledScore}/250). Focus on the sections below 75% to bridge the remaining ${200 - scaledScore} points before exam day.`;
    } else {
      feedbackSummary = `Foundation building stage (${scaledScore}/250). Consistent daily spaced-repetition vocabulary and grammar drills will rapidly lift your baseline.`;
    }
  } else {
    if (accuracyPct >= 85) {
      feedbackSummary = `High retention session (${accuracyPct}%). Your recall is solid—the SM-2 scheduler has extended intervals for mastered items.`;
    } else if (accuracyPct >= 65) {
      feedbackSummary = `Steady progress (${accuracyPct}%). Missed items have been shortened in your review queue so you encounter them again before forgetting.`;
    } else {
      feedbackSummary = `Challenging set (${accuracyPct}%). Take time to read the real-world example sentences and contextual notes for the ${missedItemIds.length} missed items.`;
    }
  }

  if (focusAreas.length > 0) {
    recommendations.push(
      `Prioritize targeted review in ${focusAreas.slice(0, 2).join(' and ')} during your next study block.`
    );
  }
  if (missedItemIds.length > 0) {
    recommendations.push(
      `Revisit the ${missedItemIds.length} missed item${missedItemIds.length > 1 ? 's' : ''} and bookmark tricky patterns for short 5-minute daily drills.`
    );
  }
  if (durationSec / Math.max(1, totalItems) > 45 && !isTryout) {
    recommendations.push(
      'Try reading sentences aloud with the audio button to build faster natural recognition speed.'
    );
  }
  if (recommendations.length === 0) {
    recommendations.push(
      'Maintain momentum with a 10-card SM-2 review tomorrow or challenge yourself with a timed Tryout JFT simulation.'
    );
  }

  return {
    id: `sess_${completedAt}_${Math.random().toString(36).slice(2, 7)}`,
    mode,
    title,
    startedAt,
    completedAt,
    totalItems,
    correctItems,
    accuracyPct,
    durationSec,
    scaledScore,
    passed,
    sectionBreakdowns,
    strengths,
    focusAreas,
    feedbackSummary,
    recommendations,
    missedItemIds,
    updatedAt: completedAt,
  };
}
