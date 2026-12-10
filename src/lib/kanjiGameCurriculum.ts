import { KANJI_250_DATA } from '../data/scriptData';
import { VOCAB_DATA } from '../data/vocabData';
import { KanjiItem, VocabItem } from '../types/study';

export type BattleQuestionFormat = 'kanji-to-meaning' | 'kanji-to-reading' | 'meaning-to-kanji';

export interface GameKanjiItem {
  id: string; // Matches KANJI_250_DATA id (k_001) or VOCAB_DATA id (v_01, vf_001, vt_001)
  sourceType: 'kanji' | 'vocab';
  kanji: string;
  reading: string;
  meaning: string;
  detailHint: string;
  categoryLabel: string;
  levelTag: 'A1' | 'A2';
  strokesScore: number;
  levelNumber: number; // 1..10
}

export interface KanjiBattleLevelConfig {
  level: number;
  titleId: string;
  subtitleId: string;
  difficultyLabel: string;
  bossName: string;
  bossTitle: string;
  bossKanji: string;
  bossHp: number;
  secondsPerTurn: number;
  damageToBoss: number;
  damageToPlayer: number;
  xpReward: number;
  formats: BattleQuestionFormat[];
  accentTheme: 'emerald' | 'sky' | 'indigo' | 'amber' | 'rose' | 'violet';
  includePreviousReview: boolean;
}

export interface BattlePromptQuestion {
  item: GameKanjiItem;
  format: BattleQuestionFormat;
  promptLabel: string;
  promptMain: string;
  promptSub?: string;
  options: {
    text: string;
    sub?: string;
    isCorrect: boolean;
  }[];
  correctIndex: number;
}

const KANJI_CHAR_RE = /[\u4e00-\u9faf]/g;
const HAS_KANJI_RE = /[\u4e00-\u9faf]/;
const STROKE_BY_CHAR = new Map<string, number>(
  KANJI_250_DATA.map((k) => [k.kanji, k.strokes])
);

const NUMBER_COUNTER_KANJI = new Set(['一', '二', '三', '四', '五', '六', '七', '八', '九']);

const PRIMARY_ONYOMI_READINGS: Record<string, string> = {
  千: 'せん',
  円: 'えん',
  半: 'はん',
  回: 'かい',
  度: 'ど',
  自: 'じ',
  病: 'びょう',
  天: 'てん',
  温: 'おん',
  社: 'しゃ',
  図: 'ず',
  館: 'かん',
  公: 'こう',
  園: 'えん',
  市: 'し',
  門: 'もん',
  室: 'しつ',
  転: 'てん',
  仕: 'し',
  業: 'ぎょう',
  刻: 'こく',
  交: 'こう',
  説: 'せつ',
  記: 'き',
  注: 'ちゅう',
  全: 'ぜん',
  用: 'よう',
};

function toHiragana(text: string): string {
  return text.replace(/[\u30a1-\u30f6]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0x60)
  );
}

function cleanKunyomiReading(kun: string, kanjiChar: string): string {
  if (!kun || kun === '—') return '';
  const parts = kun.split('・').filter(Boolean);
  if (parts.length === 1) return parts[0];

  // Number kanji like 一 (ひと・ひとつ) or 八 (や・やっつ) -> take full -つ counter (last part)
  if (NUMBER_COUNTER_KANJI.has(kanjiChar)) {
    return parts[parts.length - 1];
  }

  const [p0, p1] = parts;
  // Cases like 円 (まる・まるい), 夜 (よ・よる), 分 (わ・わかる) where parts[1] already includes parts[0]
  if (p1.startsWith(p0) && p1.length > p0.length) {
    return p1;
  }

  // Distinct single-kana noun readings (e.g. 日: ひ・か)
  if (p0 === 'ひ' && p1 === 'か') {
    return 'ひ';
  }

  // Stem + okurigana suffix (e.g. た・べる, おお・きい, あか・るい, ちい・さい, おな・じ, もち・いる)
  const okuriganaRe =
    /^(い|しい|かい|たい|ない|るい|きい|さい|じ|べる|いる|る|す|む|く|つ|う|ぶ|ぐ|ぬ|ける|める|れる|える|きる|がる|こす|わす|わる|かる|ざる|ら|ば|か|ず|て|し|ろ|りる|まる)$/;
  if (okuriganaRe.test(p1) || (p0.length === 1 && p1.length === 1)) {
    return p0 + p1;
  }

  // Distinct kunyomi alternatives separated by nakaguro (e.g. 家: いえ・や, 口: くち・ぐち)
  return p0;
}

function cleanSlashPairs(kanjiRaw: string, readingRaw: string): { kanji: string; reading: string }[] {
  const kParts = kanjiRaw.split(/[／/]/).map((s) => s.replace(/[（(][^）)]*[）)]/g, '').trim());
  const rParts = readingRaw.split(/[／/]/).map((s) => s.replace(/[（(][^）)]*[）)]/g, '').trim());
  const out: { kanji: string; reading: string }[] = [];
  for (let i = 0; i < kParts.length; i++) {
    let k = kParts[i];
    if (k && HAS_KANJI_RE.test(k)) {
      const r = (rParts[i] ?? rParts[0] ?? '').replace(/\s+/g, '');
      // Handle entries like 働きます・勤めます when single reading つとめます is provided
      if (k === '働きます・勤めます' && r === 'つとめます') {
        k = '勤めます';
      }
      out.push({ kanji: k, reading: r });
    }
  }
  return out;
}

function cleanMeaningShort(raw: string): string {
  // Keep concise Indonesian meaning for readable 4-option battle cards
  const noParens = raw.replace(/\s*\([^)]*\)/g, '').trim();
  const parts = noParens.split(/\s*\/\s*/).map((s) => s.trim()).filter(Boolean);
  if (parts.length <= 2) return parts.join(' / ');
  return `${parts[0]} / ${parts[1]}`;
}

function estimateKanjiComplexity(term: string, level: 'A1' | 'A2'): number {
  const chars = term.match(KANJI_CHAR_RE) || [];
  let maxStrokes = 0;
  let totalStrokes = 0;
  for (const ch of chars) {
    const s = STROKE_BY_CHAR.get(ch) ?? 12;
    maxStrokes = Math.max(maxStrokes, s);
    totalStrokes += s;
  }
  const baseLevel = level === 'A1' ? 0 : 30;
  const charCountWeight = Math.min(4, chars.length) * 14;
  return baseLevel + charCountWeight + maxStrokes * 1.4 + totalStrokes * 0.35;
}

function classifyKanji250Level(k: KanjiItem): number {
  if (k.level === 'A1') {
    if (k.strokes <= 5) return 1;
    if (k.strokes <= 8) return 2;
    return 3;
  }
  if (k.theme === 'Angka & Waktu' || k.theme === 'Arah & Sifat' || k.strokes <= 7) return 4;
  if (k.theme === 'Kata Kerja Dasar' || k.theme === 'Orang & Tubuh') return 5;
  if (k.theme === 'Tempat & Transportasi') return 6;
  if (k.theme === 'Alam & Cuaca') return 6;
  if (k.strokes <= 11) return 7;
  if (k.strokes <= 14) return 8;
  return 9;
}

function classifyVocabLevel(v: VocabItem, score: number): number {
  if (v.level === 'A1') {
    return score < 32 ? 2 : 3;
  }
  if (v.category === 'Time & Numbers' || v.category === 'Daily Verbs & Adjectives') {
    return score < 62 ? 4 : 5;
  }
  if (v.category === 'Shopping & Dining') return 6;
  if (v.category === 'Workplace') return score > 88 ? 9 : 7;
  if (v.category === 'Health & Safety') return 8;
  if (v.category === 'Transit & Procedures') return score > 86 ? 9 : 6;
  // Daily Life A2
  return score < 70 ? 5 : score < 88 ? 8 : 9;
}

export type BattleScope = 'level' | 'core-250' | 'all-jft';

export const KANJI_BATTLE_LEVELS: KanjiBattleLevelConfig[] = [
  {
    level: 1,
    titleId: 'Level 1 · Huruf Angka & Alam A1',
    subtitleId: 'Kanji 1–5 guratan paling mendasar: angka, hari, orang, dan alam.',
    difficultyLabel: 'Sangat Mudah',
    bossName: 'Kodama Pemula',
    bossTitle: 'Penjaga Gerbang A1',
    bossKanji: '初',
    bossHp: 160,
    secondsPerTurn: 18,
    damageToBoss: 25,
    damageToPlayer: 16,
    xpReward: 120,
    formats: ['kanji-to-meaning', 'kanji-to-reading'],
    accentTheme: 'emerald',
    includePreviousReview: false,
  },
  {
    level: 2,
    titleId: 'Level 2 · Tubuh, Arah & Dasar A1',
    subtitleId: 'Membedakan kanji arah, ukuran, tubuh, serta kata dasar A1.',
    difficultyLabel: 'Mudah',
    bossName: 'Kitsune Arah',
    bossTitle: 'Roh Penunjuk Jalan',
    bossKanji: '道',
    bossHp: 110,
    secondsPerTurn: 17,
    damageToBoss: 22,
    damageToPlayer: 20,
    xpReward: 150,
    formats: ['kanji-to-meaning', 'kanji-to-reading', 'meaning-to-kanji'],
    accentTheme: 'emerald',
    includePreviousReview: true,
  },
  {
    level: 3,
    titleId: 'Level 3 · Kata Harian A1',
    subtitleId: 'Mulai membaca gabungan 2 kanji sehari-hari (stasiun, sekolah, waktu).',
    difficultyLabel: 'Mudah+',
    bossName: 'Tanuki Kota',
    bossTitle: 'Penjaga Distrik Harian',
    bossKanji: '町',
    bossHp: 120,
    secondsPerTurn: 16,
    damageToBoss: 22,
    damageToPlayer: 20,
    xpReward: 180,
    formats: ['kanji-to-meaning', 'kanji-to-reading', 'meaning-to-kanji'],
    accentTheme: 'sky',
    includePreviousReview: true,
  },
  {
    level: 4,
    titleId: 'Level 4 · Batas Waktu, Angka & Sifat A2',
    subtitleId: 'Kosakata angka batas JFT: 以上, 以下, 以内, 以外, 未満, dan kata sifat A2.',
    difficultyLabel: 'Menengah Awal',
    bossName: 'Kappa Waktu',
    bossTitle: 'Pengukur Batas JFT',
    bossKanji: '以',
    bossHp: 130,
    secondsPerTurn: 15,
    damageToBoss: 20,
    damageToPlayer: 22,
    xpReward: 220,
    formats: ['kanji-to-meaning', 'kanji-to-reading', 'meaning-to-kanji'],
    accentTheme: 'sky',
    includePreviousReview: true,
  },
  {
    level: 5,
    titleId: 'Level 5 · Kata Kerja Hidup & Aktivitas A2',
    subtitleId: 'Menguasai kata kerja wajib JFT: 確認, 連絡, 捨てます, 払います, 守ります.',
    difficultyLabel: 'Menengah',
    bossName: 'Shishi Pekerja',
    bossTitle: 'Penguji Kata Kerja',
    bossKanji: '動',
    bossHp: 140,
    secondsPerTurn: 14,
    damageToBoss: 20,
    damageToPlayer: 22,
    xpReward: 260,
    formats: ['kanji-to-reading', 'kanji-to-meaning', 'meaning-to-kanji'],
    accentTheme: 'indigo',
    includePreviousReview: true,
  },
  {
    level: 6,
    titleId: 'Level 6 · Kota, Kuliner & Transportasi A2',
    subtitleId: 'Rambu belanja & stasiun: 割引, 営業時間, 賞味期限, 乗換, 改札口, 列車.',
    difficultyLabel: 'Menengah+',
    bossName: 'Oni Stasiun',
    bossTitle: 'Penguasa Jalur Kereta',
    bossKanji: '駅',
    bossHp: 150,
    secondsPerTurn: 13,
    damageToBoss: 20,
    damageToPlayer: 24,
    xpReward: 300,
    formats: ['kanji-to-reading', 'kanji-to-meaning', 'meaning-to-kanji'],
    accentTheme: 'indigo',
    includePreviousReview: true,
  },
  {
    level: 7,
    titleId: 'Level 7 · Tempat Kerja & Shift Pabrik',
    subtitleId: 'Kanji lingkungan kerja JFT: 職場, 上司, 残業, 遅刻, 履歴書, 面接, 引継ぎ.',
    difficultyLabel: 'Menantang',
    bossName: 'Samurai Pabrik',
    bossTitle: 'Kepala Regu Shift',
    bossKanji: '職',
    bossHp: 160,
    secondsPerTurn: 12,
    damageToBoss: 20,
    damageToPlayer: 25,
    xpReward: 350,
    formats: ['kanji-to-reading', 'kanji-to-meaning', 'meaning-to-kanji'],
    accentTheme: 'amber',
    includePreviousReview: true,
  },
  {
    level: 8,
    titleId: 'Level 8 · Rambu Larangan, Medis & Evakuasi',
    subtitleId: 'Tanda bahaya & klinik: 立入禁止, 土足厳禁, 優先席, 避難訓練, 診療時間, 錠剤.',
    difficultyLabel: 'Sulit',
    bossName: 'Golem Keamanan',
    bossTitle: 'Penjaga Keselamatan',
    bossKanji: '禁',
    bossHp: 170,
    secondsPerTurn: 12,
    damageToBoss: 20,
    damageToPlayer: 25,
    xpReward: 400,
    formats: ['kanji-to-reading', 'kanji-to-meaning', 'meaning-to-kanji'],
    accentTheme: 'amber',
    includePreviousReview: true,
  },
  {
    level: 9,
    titleId: 'Level 9 · Prosedur Resmi & Kanji Kompleks',
    subtitleId: 'Kanji 14–20 guratan & dokumen: 手続き, 振込, 契約書, 登録, 撤去, 取扱注意.',
    difficultyLabel: 'Sangat Sulit',
    bossName: 'Tengu Birokrat',
    bossTitle: 'Penguji Dokumen Resmi',
    bossKanji: '続',
    bossHp: 180,
    secondsPerTurn: 11,
    damageToBoss: 20,
    damageToPlayer: 25,
    xpReward: 460,
    formats: ['kanji-to-reading', 'kanji-to-meaning', 'meaning-to-kanji'],
    accentTheme: 'rose',
    includePreviousReview: true,
  },
  {
    level: 10,
    titleId: 'Level 10 · Boss Final Kelulusan JFT-Basic A2',
    subtitleId: 'Ujian cepat seluruh 250 Kanji Inti & ratusan kata berkanji wajib lulus JFT A2!',
    difficultyLabel: 'Master JFT A2',
    bossName: 'Shogun Kanji JFT',
    bossTitle: 'Ujian Akhir Kelulusan A2',
    bossKanji: '極',
    bossHp: 300,
    secondsPerTurn: 11,
    damageToBoss: 20,
    damageToPlayer: 25,
    xpReward: 600,
    formats: ['kanji-to-reading', 'kanji-to-meaning', 'meaning-to-kanji'],
    accentTheme: 'violet',
    includePreviousReview: true,
  },
];

export const ALL_GAME_KANJI_ITEMS: GameKanjiItem[] = (() => {
  const items: GameKanjiItem[] = [];
  const seenKey = new Set<string>();

  // 1. All 250 Core Kanji (KANJI_250_DATA)
  for (const k of KANJI_250_DATA) {
    const rawReading =
      PRIMARY_ONYOMI_READINGS[k.kanji] ??
      (k.kunyomi !== '—'
        ? cleanKunyomiReading(k.kunyomi, k.kanji)
        : k.onyomi.split('・')[0]);
    const cleanReading = toHiragana(rawReading);
    const ex = k.compounds[0];
    items.push({
      id: k.id,
      sourceType: 'kanji',
      kanji: k.kanji,
      reading: cleanReading,
      meaning: cleanMeaningShort(k.meaning),
      detailHint: `On: ${k.onyomi} · Kun: ${k.kunyomi}${ex ? ` · Contoh: ${ex.word} (${ex.reading}) = ${ex.meaning}` : ''}`,
      categoryLabel: `${k.theme} (${k.strokes} guratan)`,
      levelTag: k.level,
      strokesScore: k.strokes,
      levelNumber: classifyKanji250Level(k),
    });
    seenKey.add(k.kanji);
  }

  // 2. All Kanji-containing JFT Vocabulary & Tryout Supplement Words (VOCAB_DATA)
  for (const v of VOCAB_DATA) {
    const pairs = cleanSlashPairs(v.kanji, v.reading);
    for (let pIdx = 0; pIdx < pairs.length; pIdx++) {
      const { kanji: cleanTerm, reading: cleanRead } = pairs[pIdx];
      if (!HAS_KANJI_RE.test(cleanTerm)) continue;
      if (seenKey.has(cleanTerm)) continue;
      seenKey.add(cleanTerm);

      const lvl = v.level ?? 'A2';
      const complexity = estimateKanjiComplexity(cleanTerm, lvl);
      const assignedLevel = classifyVocabLevel(v, complexity);

      items.push({
        id: pIdx === 0 ? v.id : `${v.id}_alt${pIdx}`,
        sourceType: 'vocab',
        kanji: cleanTerm,
        reading: cleanRead,
        meaning: cleanMeaningShort(v.meaning),
        detailHint: v.contextNote,
        categoryLabel: v.category,
        levelTag: lvl,
        strokesScore: Math.round(complexity),
        levelNumber: assignedLevel,
      });
    }
  }

  return items;
})();

// Precompute unique kanji character coverage stats
export const JFT_TOTAL_UNIQUE_KANJI_COUNT = (() => {
  const chars = new Set<string>();
  for (const item of ALL_GAME_KANJI_ITEMS) {
    for (const m of item.kanji.match(KANJI_CHAR_RE) || []) {
      chars.add(m);
    }
  }
  return chars.size;
})();

export function getItemsForLevel(level: number): GameKanjiItem[] {
  if (level === 10) {
    // Master Final boss pulls high-difficulty items across Lv 7-9 + signature core items
    return ALL_GAME_KANJI_ITEMS.filter((it) => it.levelNumber >= 6);
  }
  return ALL_GAME_KANJI_ITEMS.filter((it) => it.levelNumber === level);
}

function shuffleArr<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getPoolForScope(
  scope: BattleScope,
  levelNumber: number,
  order: 'progressive' | 'random' = 'progressive'
): GameKanjiItem[] {
  let pool: GameKanjiItem[];
  if (scope === 'core-250') {
    pool = ALL_GAME_KANJI_ITEMS.filter((it) => it.sourceType === 'kanji');
  } else if (scope === 'all-jft') {
    pool = [...ALL_GAME_KANJI_ITEMS];
  } else {
    pool = getItemsForLevel(levelNumber);
  }

  if (order === 'random') {
    return shuffleArr(pool);
  }

  // Sort smoothly from easiest (Level 1, lowest strokesScore) to hardest (Level 9, highest strokesScore)
  return [...pool].sort((a, b) => {
    if (a.levelNumber !== b.levelNumber) return a.levelNumber - b.levelNumber;
    if (a.strokesScore !== b.strokesScore) return a.strokesScore - b.strokesScore;
    return a.id.localeCompare(b.id);
  });
}

export function buildQuestionForItem(
  target: GameKanjiItem,
  formats: BattleQuestionFormat[],
  _hintLevel: number = target.levelNumber
): BattlePromptQuestion {
  const format = formats[Math.floor(Math.random() * formats.length)];

  // Pick 3 unique distractors from similar sourceType/level so choices never repeat
  const distractorCandidates = shuffleArr(
    ALL_GAME_KANJI_ITEMS.filter((other) => {
      if (other.id === target.id) return false;
      if (other.kanji === target.kanji) return false;
      if (other.meaning === target.meaning) return false;
      if (other.reading === target.reading) return false;
      return Math.abs(other.levelNumber - target.levelNumber) <= 2;
    })
  );

  const distractors: GameKanjiItem[] = [];
  const usedMeanings = new Set<string>([target.meaning]);
  const usedReadings = new Set<string>([target.reading]);
  const usedKanji = new Set<string>([target.kanji]);
  for (const cand of distractorCandidates) {
    if (
      usedMeanings.has(cand.meaning) ||
      usedReadings.has(cand.reading) ||
      usedKanji.has(cand.kanji)
    ) {
      continue;
    }
    distractors.push(cand);
    usedMeanings.add(cand.meaning);
    usedReadings.add(cand.reading);
    usedKanji.add(cand.kanji);
    if (distractors.length >= 3) break;
  }

  if (format === 'kanji-to-meaning') {
    const rawOpts = shuffleArr([
      { text: target.meaning, sub: undefined, isCorrect: true },
      ...distractors.map((d) => ({ text: d.meaning, sub: undefined, isCorrect: false })),
    ]);
    return {
      item: target,
      format,
      promptLabel: 'Pilih arti yang tepat',
      promptMain: target.kanji,
      promptSub: undefined,
      options: rawOpts,
      correctIndex: rawOpts.findIndex((o) => o.isCorrect),
    };
  }

  if (format === 'kanji-to-reading') {
    const rawOpts = shuffleArr([
      { text: target.reading, sub: undefined, isCorrect: true },
      ...distractors.map((d) => ({ text: d.reading, sub: undefined, isCorrect: false })),
    ]);
    return {
      item: target,
      format,
      promptLabel: 'Pilih cara baca Hiragana yang benar',
      promptMain: target.kanji,
      promptSub: target.meaning,
      options: rawOpts,
      correctIndex: rawOpts.findIndex((o) => o.isCorrect),
    };
  }

  // meaning-to-kanji
  const rawOpts = shuffleArr([
    {
      text: target.kanji,
      sub: undefined,
      isCorrect: true,
    },
    ...distractors.map((d) => ({
      text: d.kanji,
      sub: undefined,
      isCorrect: false,
    })),
  ]);
  return {
    item: target,
    format,
    promptLabel: 'Pilih Kanji yang sesuai dengan arti ini',
    promptMain: target.meaning,
    promptSub: undefined,
    options: rawOpts,
    correctIndex: rawOpts.findIndex((o) => o.isCorrect),
  };
}

export function buildBattleQuestion(
  levelConfig: KanjiBattleLevelConfig,
  recentIds: Set<string>,
  preferredWeakIds: string[] = []
): BattlePromptQuestion {
  const levelPool = getItemsForLevel(levelConfig.level);
  const reviewPool =
    levelConfig.includePreviousReview && levelConfig.level > 1 && levelConfig.level < 10
      ? ALL_GAME_KANJI_ITEMS.filter((it) => it.levelNumber === levelConfig.level - 1)
      : [];

  // 80% current level items (prioritizing weak/unseen items), 20% previous level review
  const useReview = reviewPool.length > 0 && Math.random() < 0.2;
  const candidatePool = useReview ? reviewPool : levelPool;

  const prioritized = candidatePool.filter((it) => !recentIds.has(it.id));
  const poolToPick = prioritized.length > 0 ? prioritized : candidatePool;

  const weakMatches = poolToPick.filter((it) => preferredWeakIds.includes(it.id));
  const target =
    weakMatches.length > 0 && Math.random() < 0.45
      ? weakMatches[Math.floor(Math.random() * weakMatches.length)]
      : poolToPick[Math.floor(Math.random() * poolToPick.length)];

  return buildQuestionForItem(target, levelConfig.formats, levelConfig.level);
}
