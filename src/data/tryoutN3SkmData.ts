import { GrammarItem, TryoutQuestion } from '../types/study';
import { GRAMMAR_CHUUKYUU_SKM } from './grammarChuukyuuSkm';

const TOPIC_MONDAI_1 = 'Mondai 1 · Pilih Pola Tata Bahasa (SKM N3)';
const TOPIC_MONDAI_2 = 'Mondai 2 · Susun Kalimat Bintang ★ (SKM N3)';
const TOPIC_MONDAI_3 = 'Mondai 3 · Tata Bahasa Konteks (Chuukyuu & SKM N3)';

function toChoiceQuestion(
  g: GrammarItem,
  ex: GrammarItem['exercises'][number],
  seq: number
): TryoutQuestion {
  const sourceRef = g.chuukyuuChapter
    ? `Chuukyuu Bab ${g.chuukyuuChapter} (${g.skmUnit ?? 'SKM N3'})`
    : (g.skmUnit ?? 'Shin Kanzen Master N3');

  return {
    id: `n3_skm_m1_${seq}_${ex.id}`,
    section: 'Script & Vocabulary',
    topicLabel: TOPIC_MONDAI_1,
    questionType: 'grammar-pattern',
    promptInstruction:
      'Pilih jawaban yang paling tepat (A, B, C, atau D) untuk mengisi bagian rumpang sesuai konteks JLPT N3.',
    stemJp: `${ex.promptBefore}（　）${ex.promptAfter}`,
    stemReading: ex.promptReading,
    options: ex.options.map((opt, idx) => ({
      label: String.fromCharCode(65 + idx),
      jp: opt,
    })),
    correctIndex: ex.correctIndex,
    explanation: `${ex.explanation} (${ex.promptEn})`,
    takeaway: `${sourceRef} · Pola ${g.pattern}`,
  };
}

function toStarSortQuestion(
  g: GrammarItem,
  ex: GrammarItem['exercises'][number],
  seq: number
): TryoutQuestion {
  const sourceRef = g.chuukyuuChapter
    ? `Chuukyuu Bab ${g.chuukyuuChapter} (${g.skmUnit ?? 'SKM N3'})`
    : (g.skmUnit ?? 'Shin Kanzen Master N3');

  return {
    id: `n3_skm_m2_${seq}_${ex.id}`,
    section: 'Conversation & Expression',
    topicLabel: TOPIC_MONDAI_2,
    questionType: 'grammar-pattern',
    promptInstruction:
      'Susun ke-4 potongan kata ke kotak kosong agar kalimat bermakna alami, lalu pilih kata yang tepat di posisi 【 ★ 】.',
    stemJp: `${ex.promptBefore}【 ★ 】${ex.promptAfter}`,
    stemReading: ex.promptReading,
    options: ex.options.map((opt, idx) => ({
      label: String.fromCharCode(65 + idx),
      jp: opt,
    })),
    correctIndex: ex.correctIndex,
    explanation: `${ex.explanation} Arti target: ${ex.promptEn}`,
    takeaway: `${sourceRef} · Latihan Susun Bintang ★ (${g.pattern})`,
  };
}

function toTextGrammarQuestion(
  g: GrammarItem,
  ex: GrammarItem['exercises'][number],
  seq: number
): TryoutQuestion {
  const cleanBefore = ex.promptBefore.replace(/^【Wacana SKM】\s*/, '');
  const sourceRef = g.chuukyuuChapter
    ? `Chuukyuu Bab ${g.chuukyuuChapter} (${g.skmUnit ?? 'SKM N3'})`
    : (g.skmUnit ?? 'Shin Kanzen Master N3');

  return {
    id: `n3_skm_m3_${seq}_${ex.id}`,
    section: 'Reading Comprehension',
    topicLabel: TOPIC_MONDAI_3,
    questionType: 'grammar-pattern',
    promptInstruction:
      'Perhatikan konteks bacaan singkat Chuukyuu / SKM N3, lalu pilih bentuk tata bahasa yang paling tepat untuk melengkapi kalimat.',
    passageTitle: g.chuukyuuChapter
      ? `Konteks Bacaan · Chuukyuu Bab ${g.chuukyuuChapter}`
      : `Konteks Ujian · ${g.skmUnit ?? 'SKM N3'}`,
    passageJp: g.readingContextJp,
    passageEn: g.readingContextId,
    stemJp: `${cleanBefore}（　）${ex.promptAfter}`,
    stemReading: ex.promptReading,
    options: ex.options.map((opt, idx) => ({
      label: String.fromCharCode(65 + idx),
      jp: opt,
    })),
    correctIndex: ex.correctIndex,
    explanation: `${ex.explanation} (${ex.promptEn})`,
    takeaway: `${sourceRef} · Pola ${g.pattern}`,
  };
}

function buildTryoutN3SkmQuestions(): TryoutQuestion[] {
  // Mondai 1 (30 Soal): 1 soal pilihan dari tiap 28 unit + 2 soal tambahan pilihan dari SKM/Chuukyuu
  const mondai1Pairs: { g: GrammarItem; ex: GrammarItem['exercises'][number] }[] = [];
  const usedIds = new Set<string>();

  for (const g of GRAMMAR_CHUUKYUU_SKM) {
    const firstChoice = g.exercises.find((e) => e.skmExamStyle === 'grammar-choice');
    if (firstChoice) {
      mondai1Pairs.push({ g, ex: firstChoice });
      usedIds.add(firstChoice.id);
    }
  }
  for (const g of GRAMMAR_CHUUKYUU_SKM) {
    if (mondai1Pairs.length >= 30) break;
    const extraChoice = g.exercises.find(
      (e) => e.skmExamStyle === 'grammar-choice' && !usedIds.has(e.id)
    );
    if (extraChoice) {
      mondai1Pairs.push({ g, ex: extraChoice });
      usedIds.add(extraChoice.id);
    }
  }

  // Mondai 2 (15 Soal): Susun Bintang ★ merata dari Bab 1-24 + unit fokus SKM N3
  const allStarPairs: { g: GrammarItem; ex: GrammarItem['exercises'][number] }[] = [];
  for (const g of GRAMMAR_CHUUKYUU_SKM) {
    const starEx = g.exercises.find((e) => e.skmExamStyle === 'star-sort');
    if (starEx) {
      allStarPairs.push({ g, ex: starEx });
    }
  }
  const starIndices = [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 25, 27];
  const mondai2Pairs = starIndices
    .map((idx) => allStarPairs[idx])
    .filter((pair): pair is { g: GrammarItem; ex: GrammarItem['exercises'][number] } => Boolean(pair));

  // Mondai 3 (5 Soal): Tata bahasa dalam konteks wacana Chuukyuu & SKM N3
  const mondai3Pairs: { g: GrammarItem; ex: GrammarItem['exercises'][number] }[] = [];
  for (const g of GRAMMAR_CHUUKYUU_SKM) {
    const textEx = g.exercises.find((e) => e.skmExamStyle === 'text-grammar');
    if (textEx) {
      mondai3Pairs.push({ g, ex: textEx });
    }
  }

  return [
    ...mondai1Pairs.slice(0, 30).map((p, idx) => toChoiceQuestion(p.g, p.ex, idx + 1)),
    ...mondai2Pairs.slice(0, 15).map((p, idx) => toStarSortQuestion(p.g, p.ex, idx + 1)),
    ...mondai3Pairs.slice(0, 5).map((p, idx) => toTextGrammarQuestion(p.g, p.ex, idx + 1)),
  ];
}

export const TRYOUT_N3_SKM_QUESTIONS: TryoutQuestion[] = buildTryoutN3SkmQuestions();
