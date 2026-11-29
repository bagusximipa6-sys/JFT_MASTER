import { AppLanguage, CategoryBreakdown, SessionRecord } from '../types/study';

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
  lang?: AppLanguage;
}

export function generateSessionRecord(input: BuildFeedbackInput): SessionRecord {
  const { mode, title, startedAt, completedAt, results, isTryout, lang = 'id' } = input;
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

  if (lang === 'en') {
    if (isTryout && scaledScore !== undefined) {
      if (scaledScore >= 220) {
        feedbackSummary = `Strong JFT-Basic A2.2 readiness (${scaledScore}/250 · CEFR A2.2). Your comprehension across workplace and daily contexts well exceeds the 200-point SSW passing threshold.`;
      } else if (scaledScore >= 200) {
        feedbackSummary = `Passing performance (${scaledScore}/250 · CEFR A2.2). You cleared the 200-point official passing benchmark, with room to sharpen speed and accuracy in your weaker sections.`;
      } else if (scaledScore >= 175) {
        feedbackSummary = `Approaching passing level (${scaledScore}/250 · CEFR A2.1). Focus on the sections below 75% to bridge the remaining ${200 - scaledScore} points to reach A2.2 (200+).`;
      } else if (scaledScore >= 145) {
        feedbackSummary = `Basic level (${scaledScore}/250 · CEFR A1). Strengthen A2 vocabulary, kanji, and listening drills daily to move from A1 into A2.2 (200+).`;
      } else {
        feedbackSummary = `Foundation building stage (${scaledScore}/250 · Below A1). Consistent daily spaced-repetition vocabulary and grammar drills will rapidly lift your baseline.`;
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
  } else {
    if (isTryout && scaledScore !== undefined) {
      if (scaledScore >= 220) {
        feedbackSummary = `Kesiapan JFT-Basic sangat kuat (${scaledScore}/250 · Level CEFR A2.2). Pemahaman Anda di konteks kerja dan kehidupan sehari-hari melampaui batas lulus 200 poin SSW/Tokutei Ginou.`;
      } else if (scaledScore >= 200) {
        feedbackSummary = `Lulus batas resmi (${scaledScore}/250 · Level CEFR A2.2). Anda telah melewati ambang 200 poin, dan masih bisa mempertajam kecepatan serta akurasi pada bagian yang lebih lemah.`;
      } else if (scaledScore >= 175) {
        feedbackSummary = `Mendekati batas lulus (${scaledScore}/250 · Level CEFR A2.1). Fokuslah pada bagian di bawah 75% untuk menutup selisih ${200 - scaledScore} poin menuju A2.2 (200+).`;
      } else if (scaledScore >= 145) {
        feedbackSummary = `Tahap dasar (${scaledScore}/250 · Level CEFR A1). Tingkatkan penguasaan kotoba A2, kanji, dan latihan Choukai harian agar naik ke A2.2 (200+).`;
      } else {
        feedbackSummary = `Tahap penguatan awal (${scaledScore}/250 · Di bawah A1). Latihan kosakata SM-2 dan tata bahasa secara rutin setiap hari akan cepat mengangkat skor dasar Anda.`;
      }
    } else {
      if (accuracyPct >= 85) {
        feedbackSummary = `Sesi dengan retensi tinggi (${accuracyPct}%). Daya ingat Anda sangat baik—penjadwal SM-2 telah memperpanjang interval item yang sudah dikuasai.`;
      } else if (accuracyPct >= 65) {
        feedbackSummary = `Progres stabil (${accuracyPct}%). Item yang salah telah dipendekkan intervalnya agar muncul lebih cepat di antrean ulasan sebelum Anda lupa.`;
      } else {
        feedbackSummary = `Sesi cukup menantang (${accuracyPct}%). Luangkan waktu membaca contoh kalimat nyata dan catatan konteks untuk ${missedItemIds.length} item yang terlewat.`;
      }
    }

    if (focusAreas.length > 0) {
      recommendations.push(
        `Prioritaskan ulasan terarah pada ${focusAreas.slice(0, 2).join(' dan ')} di sesi belajar berikutnya.`
      );
    }
    if (missedItemIds.length > 0) {
      recommendations.push(
        `Ulas kembali ${missedItemIds.length} item yang salah dan tandai pola yang sulit untuk latihan singkat 5 menit setiap hari.`
      );
    }
    if (durationSec / Math.max(1, totalItems) > 45 && !isTryout) {
      recommendations.push(
        'Coba baca kalimat dengan lantang bersama tombol audio untuk melatih kecepatan pengenalan alami.'
      );
    }
    if (recommendations.length === 0) {
      recommendations.push(
        'Pertahankan ritme dengan ulasan 10 kartu SM-2 besok atau uji kemampuan Anda di simulasi Tryout JFT berwaktu.'
      );
    }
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
