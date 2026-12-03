import {
  GrammarExample,
  GrammarExercise,
  GrammarItem,
  KanaChar,
  KanjiItem,
  ScheduleDailyBlock,
  ScheduleDay,
  ScheduleTrackId,
  TryoutOption,
  TryoutQuestion,
  VocabItem,
} from '../types/study';
import { GRAMMAR_DATA } from './grammarData';
import { HIRAGANA_DATA, KANJI_250_DATA, KATAKANA_DATA } from './scriptData';
import { TRYOUT_EXAMS } from './tryoutsIndex';
import { VOCAB_DATA } from './vocabData';

// Sort A1 foundational items before A2 items so both schedules follow a natural A1 -> A2 curve
const VOCAB_ORDERED = [
  ...VOCAB_DATA.filter((v) => v.level === 'A1'),
  ...VOCAB_DATA.filter((v) => v.level !== 'A1'),
];

const KANJI_ORDERED = [
  ...KANJI_250_DATA.filter((k) => k.level === 'A1'),
  ...KANJI_250_DATA.filter((k) => k.level !== 'A1'),
];

const VOCAB_BY_ID: Record<string, VocabItem> = Object.fromEntries(
  VOCAB_DATA.map((v) => [v.id, v])
);
const KANJI_BY_ID: Record<string, KanjiItem> = Object.fromEntries(
  KANJI_250_DATA.map((k) => [k.id, k])
);
const GRAMMAR_BY_ID: Record<string, GrammarItem> = Object.fromEntries(
  GRAMMAR_DATA.map((g) => [g.id, g])
);

const ALL_TRYOUT_QUESTIONS: TryoutQuestion[] = TRYOUT_EXAMS.flatMap((exam) => exam.questions);
const ALL_GRAMMAR_EXAMPLES: GrammarExample[] = GRAMMAR_DATA.flatMap((g) => g.examples);

const DAILY_QUESTION_MAP: Record<string, TryoutQuestion> = {};

export const TRYOUT_QUESTION_MAP: Record<string, TryoutQuestion> = {
  ...Object.fromEntries(ALL_TRYOUT_QUESTIONS.map((q) => [q.id, q])),
};

function chunkIds<T extends { id: string }>(items: T[], dayIndex: number, totalBuckets: number): string[] {
  const start = Math.floor((dayIndex * items.length) / totalBuckets);
  const end = Math.floor(((dayIndex + 1) * items.length) / totalBuckets);
  return items.slice(start, end).map((x) => x.id);
}

const KANJI_CHAR_RE = /[\u4e00-\u9faf]/;

function extractKanjiChars(s: string): string[] {
  return [...new Set(s.match(/[\u4e00-\u9faf]/g) || [])];
}

function cleanPrimaryTerm(s: string): string {
  return s
    .split(/[／/,、]+/)[0]
    .replace(/[〜～・（）()\s]/g, '')
    .trim();
}

// Lookup of exact kanji vocabulary strings (>= 2 chars) to VocabItem for auto-linking supporting words
const VOCAB_EXACT_KANJI_ENTRIES: [string, VocabItem][] = (() => {
  const map = new Map<string, VocabItem>();
  for (const v of VOCAB_DATA) {
    for (const part of v.kanji.split(/[／/,、]+/)) {
      const clean = part.replace(/[〜～・（）()\s]/g, '');
      if (clean.length >= 2 && KANJI_CHAR_RE.test(clean) && !map.has(clean)) {
        map.set(clean, v);
      }
    }
  }
  return [...map.entries()].sort((a, b) => b[0].length - a[0].length);
})();

const KANJI_BY_CHAR = new Map<string, KanjiItem>(
  KANJI_250_DATA.map((k) => [k.kanji, k])
);

// Fallback lookup for kanji chars that appear in VOCAB_DATA but not in KANJI_250_DATA (e.g. 狭, 痛, 貼, 何, 阪, 建, 棚, 壁, 惑)
const VOCAB_BY_KANJI_CHAR = new Map<string, VocabItem>();
for (const v of [...VOCAB_DATA].sort((a, b) => cleanPrimaryTerm(a.kanji).length - cleanPrimaryTerm(b.kanji).length)) {
  for (const ch of extractKanjiChars(v.kanji)) {
    if (!VOCAB_BY_KANJI_CHAR.has(ch)) {
      VOCAB_BY_KANJI_CHAR.set(ch, v);
    }
  }
}

// Accurate readings for grammar exercise option stems and non-syllabus words in grammar sentences
const STEM_READING_PAIRS: [string, string][] = [
  ['相談させていただけません', 'そうだんさせていただけません'],
  ['ご相談します', 'ごそうだんします'],
  ['相談しまして', 'そうだんしまして'],
  ['相談ください', 'そうだんください'],
  ['相談して', 'そうだんして'],
  ['お取りください', 'おとりください'],
  ['ご取りください', 'ごとりください'],
  ['取りおください', 'とりおください'],
  ['取ってくださいだ', 'とってくださいだ'],
  ['準備してあります', 'じゅんびしてあります'],
  ['準備したいです', 'じゅんびしたいです'],
  ['準備してください', 'じゅんびしてください'],
  ['準備します', 'じゅんびします'],
  ['勉強しすぎて', 'べんきょうしすぎて'],
  ['勉強してすぎて', 'べんきょうしてすぎて'],
  ['勉強するすぎて', 'べんきょうするすぎて'],
  ['勉強したすぎて', 'べんきょうしたすぎて'],
  ['参加するかどうか', 'さんかするかどうか'],
  ['参加しますかどうか', 'さんかしますかどうか'],
  ['参加してかどうか', 'さんかしてかどうか'],
  ['参加するなら', 'さんかするなら'],
  ['掃除されています', 'そうじされています'],
  ['掃除させています', 'そうじさせています'],
  ['掃除できます', 'そうじできます'],
  ['掃除します', 'そうじします'],
  ['話されました', 'はなされました'],
  ['話させました', 'はなさせました'],
  ['話しました', 'はなしました'],
  ['話せました', 'はなせました'],
  ['書いてあります', 'かいてあります'],
  ['書いています', 'かいています'],
  ['書きました', 'かきました'],
  ['書きます', 'かきます'],
  ['作るように', 'つくるように'],
  ['作ってように', 'つくってように'],
  ['作りように', 'つくりように'],
  ['作ったように', 'つくったように'],
  ['寒くなって', 'さむくなって'],
  ['寒いになって', 'さむいになって'],
  ['寒くになって', 'さむくになって'],
  ['寒くなる', 'さむくなる'],
  ['痛いんです', 'いたいんです'],
  ['痛いなのです', 'いたいなのです'],
  ['痛いですんです', 'いたいですんです'],
  ['痛だんです', 'いただんです'],
  ['狭すぎる', 'せますぎる'],
  ['狭いすぎる', 'せまいすぎる'],
  ['狭くすぎる', 'せまくすぎる'],
  ['狭すぎだ', 'せますぎだ'],
  ['行くなら', 'いくなら'],
  ['行ってなら', 'いってなら'],
  ['行きますなら', 'いきますなら'],
  ['行くと', 'いくと'],
  ['乗り過ごして', 'のりすごして'],
  ['乗り過ごす', 'のりすごす'],
  ['持っていか', 'もっていか'],
  ['持っていき', 'もっていき'],
  ['持って', 'もって'],
  ['新幹線', 'しんかんせん'],
  ['警察官', 'けいさつかん'],
  ['読まれ', 'よまれ'],
  ['読ませ', 'よませ'],
  ['読め', 'よめ'],
  ['読み', 'よみ'],
  ['読む', 'よむ'],
  ['読んで', 'よんで'],
  ['聞かれ', 'きかれ'],
  ['聞こえ', 'きこえ'],
  ['聞いて', 'きいて'],
  ['書き', 'かき'],
  ['書く', 'かく'],
  ['書いて', 'かいて'],
  ['書いた', 'かいた'],
  ['書か', 'かか'],
  ['運転', 'うんてん'],
  ['勉強', 'べんきょう'],
  ['掃除', 'そうじ'],
  ['印刷', 'いんさつ'],
  ['入って', 'はいって'],
  ['入った', 'はいった'],
  ['入ら', 'はいら'],
  ['入る', 'はいる'],
  ['入り', 'はいり'],
  ['入ろう', 'はいろう'],
  ['起き', 'おき'],
  ['置いて', 'おいて'],
  ['置いた', 'おいた'],
  ['置か', 'おか'],
  ['閉めて', 'しめて'],
  ['閉め', 'しめ'],
  ['食べて', 'たべて'],
  ['食べた', 'たべた'],
  ['食べる', 'たべる'],
  ['食べ', 'たべ'],
  ['作って', 'つくって'],
  ['作っ', 'つくっ'],
  ['作ら', 'つくら'],
  ['作り', 'つくり'],
  ['作る', 'つくる'],
  ['行って', 'いって'],
  ['行った', 'いった'],
  ['行く', 'いく'],
  ['行か', 'いか'],
  ['割って', 'わって'],
  ['割ら', 'わら'],
  ['話し', 'はなし'],
  ['話して', 'はなして'],
  ['話す', 'はなす'],
  ['話した', 'はなした'],
  ['思って', 'おもって'],
  ['思い', 'おもい'],
  ['言って', 'いって'],
  ['言い', 'いい'],
  ['着て', 'きて'],
  ['着ます', 'きます'],
  ['着ました', 'きました'],
  ['着たい', 'きたい'],
  ['着', 'き'],
  ['来て', 'きて'],
  ['来た', 'きた'],
  ['来る', 'くる'],
  ['知って', 'しって'],
  ['知り', 'しり'],
  ['知る', 'しる'],
  ['帰って', 'かえって'],
  ['帰った', 'かえった'],
  ['帰る', 'かえる'],
  ['帰り', 'かえり'],
  ['帰', 'かえ'],
  ['飲んで', 'のんで'],
  ['飲ま', 'のま'],
  ['飲む', 'のむ'],
  ['教えて', 'おしえて'],
  ['教え', 'おしえ'],
  ['終わったら', 'おわったら'],
  ['終わると', 'おわると'],
  ['終わる', 'おわる'],
  ['終わっ', 'おわっ'],
  ['運んで', 'はこんで'],
  ['運び', 'はこび'],
  ['休んで', 'やすんで'],
  ['休んだ', 'やすんだ'],
  ['休む', 'やすむ'],
  ['休み', 'やすみ'],
  ['暑かった', 'あつかった'],
  ['暑い', 'あつい'],
  ['暑く', 'あつく'],
  ['高い', 'たかい'],
  ['高く', 'たかく'],
  ['重い', 'おもい'],
  ['重く', 'おもく'],
  ['重', 'おも'],
  ['前に', 'まえに'],
  ['許可', 'きょか'],
  ['温泉', 'おんせん'],
  ['納豆', 'なっとう'],
  ['生活', 'せいかつ'],
  ['混んで', 'こんで'],
  ['佐藤', 'さとう'],
  ['田中', 'たなか'],
  ['漢字', 'かんじ'],
  ['書類', 'しょるい'],
  ['東京', 'とうきょう'],
  ['細い', 'ほそい'],
  ['細くて', 'ほそくて'],
  ['一緒', 'いっしょ'],
  ['桜', 'さくら'],
  ['咲きます', 'さきます'],
  ['普通', 'ふつう'],
  ['日本語', 'にほんご'],
  ['教室', 'きょうしつ'],
  ['冷蔵庫', 'れいぞうこ'],
  ['会議室', 'かいぎしつ'],
  ['電話番号', 'でんわばんごう'],
  ['一番', 'いちばん'],
  ['一度', 'いちど'],
  ['日曜日', 'にちようび'],
  ['交番', 'こうばん'],
  ['工場', 'こうじょう'],
  ['写真', 'しゃしん'],
  ['受付', 'うけつけ'],
  ['店員', 'てんいん'],
  ['危ない', 'あぶない'],
  ['朝七時', 'あさしちじ'],
  ['金曜日', 'きんようび'],
  ['部屋', 'へや'],
  ['友達', 'ともだち'],
  ['料理', 'りょうり'],
  ['読み方', 'よみかた'],
  ['日本', 'にほん'],
  ['仕事', 'しごと'],
  ['春', 'はる'],
  ['冬', 'ふゆ'],
  ['国', 'くに'],
  ['道', 'みち'],
  ['中', 'なか'],
  ['私', 'わたし'],
  ['雨だ', 'あめだ'],
  ['雨な', 'あめな'],
  ['雨で', 'あめで'],
  ['雨', 'あめ'],
  ['日', 'ひ'],
  ['朝', 'あさ'],
  ['次', 'つぎ'],
  ['意味', 'いみ'],
  ['電車', 'でんしゃ'],
  ['テスト', 'テスト'],
];

function toOptionReading(text: string): string {
  let out = text;
  for (const [k, r] of STEM_READING_PAIRS) {
    if (out.includes(k)) {
      out = out.split(k).join(r);
    }
  }
  return out;
}

function annotateUnknownKanjiInline(text: string, knownKanji: Set<string>): string {
  let out = text;
  for (const [term, reading] of STEM_READING_PAIRS) {
    if (!out.includes(term)) continue;
    const termKanji = extractKanjiChars(term);
    if (termKanji.some((ch) => !knownKanji.has(ch))) {
      // Avoid double-annotating if already followed by （
      const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      out = out.replace(new RegExp(`${escaped}(?!（)`, 'g'), `${term}（${reading}）`);
    }
  }
  return out;
}

function buildOptionsDeterministic(
  correct: TryoutOption,
  distractors: TryoutOption[],
  seed: number
): { options: TryoutOption[]; correctIndex: number } {
  const unique: TryoutOption[] = [correct];
  const seen = new Set([correct.jp.trim()]);

  for (const d of distractors) {
    const key = d.jp.trim();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    unique.push(d);
    if (unique.length === 4) break;
  }

  // Fallback pad if less than 4 unique distractors were available
  const padPool = ['わかりません', 'ありません', 'ちがいます', 'そうです'];
  for (const p of padPool) {
    if (unique.length >= 4) break;
    if (!seen.has(p)) {
      seen.add(p);
      unique.push({ label: '', jp: p, reading: p });
    }
  }

  const targetIndex = Math.abs(seed) % unique.length;
  const arranged = [...unique];
  if (targetIndex !== 0) {
    const tmp = arranged[targetIndex];
    arranged[targetIndex] = arranged[0];
    arranged[0] = tmp;
  }

  const labels = ['A', 'B', 'C', 'D'];
  return {
    options: arranged.map((opt, idx) => ({
      ...opt,
      label: labels[idx] ?? String(idx + 1),
    })),
    correctIndex: targetIndex,
  };
}

function getKanaPoolForTarget(target?: ScheduleDay['kanaTarget']): KanaChar[] {
  if (!target) return HIRAGANA_DATA;
  const base =
    target.script === 'katakana'
      ? KATAKANA_DATA
      : target.script === 'mixed'
        ? [...HIRAGANA_DATA, ...KATAKANA_DATA]
        : HIRAGANA_DATA;
  if (target.group === 'all') return base;
  const filtered = base.filter((k) => k.group === target.group);
  return filtered.length >= 8 ? filtered : base;
}

function getVocabTokens(v: VocabItem): string[] {
  const tokens = new Set<string>();
  const addClean = (raw: string, isReading: boolean) => {
    const cleaned = raw.replace(/[〜～・\s]/g, '');
    const variants = [
      cleaned.replace(/[（）()]/g, ''),
      cleaned.replace(/[（(][^）)]*[）)]/g, ''),
    ];
    for (const base of variants) {
      if (!base) continue;
      if (!isReading) {
        if (base.length >= 2 || KANJI_CHAR_RE.test(base)) tokens.add(base);
        if (base.endsWith('します') && base.length >= 5) {
          tokens.add(base.slice(0, -3));
        } else if (base.endsWith('ます') && base.length >= 3) {
          const stem = base.slice(0, -2);
          if (stem.length >= 2) tokens.add(stem);
          else {
            tokens.add(`${stem}ま`);
            tokens.add(`${stem}て`);
            tokens.add(`${stem}た`);
          }
        } else if (base.endsWith('する') && base.length >= 4) {
          tokens.add(base.slice(0, -2));
        }
      } else {
        const plainKanji = v.kanji.replace(/[〜～・（）()\s]/g, '');
        if (plainKanji === base ? base.length >= 2 : base.length >= 3) {
          tokens.add(base);
        }
      }
    }
  };
  for (const part of v.kanji.split(/[／/,、]+/)) addClean(part, false);
  for (const part of v.reading.split(/[／/,、]+/)) addClean(part, true);
  return [...tokens];
}

export function getQuestionDailyConnections(
  q: TryoutQuestion,
  dayVocabs: VocabItem[],
  dayKanji: KanjiItem[],
  dayGrammar: GrammarItem[]
): {
  matchedVocab: VocabItem[];
  matchedKanji: KanjiItem[];
  matchedGrammar: GrammarItem[];
} {
  const full = [
    q.stemJp,
    q.stemReading || '',
    q.passageJp || '',
    ...q.options.map((o) => `${o.jp} ${o.reading || ''} ${o.en || ''}`),
    ...(q.audioDialogue || []).map((d) => `${d.jp} ${d.reading || ''}`),
  ].join(' ');

  const matchedVocab = dayVocabs.filter((v) =>
    getVocabTokens(v).some((tok) => full.includes(tok)) ||
    full.includes(v.meaning)
  );
  const matchedKanji = dayKanji.filter((k) => full.includes(k.kanji));
  const matchedGrammar = dayGrammar.filter((g) => {
    const core = g.pattern.replace(/[〜～（）()]/g, '').split('/')[0].trim();
    return (
      (core && full.includes(core)) ||
      (q.explanation && q.explanation.includes(g.pattern)) ||
      (q.takeaway && q.takeaway.includes(g.pattern))
    );
  });
  return { matchedVocab, matchedKanji, matchedGrammar };
}

const ALL_SYLLABUS_KANJI = new Set<string>([
  ...KANJI_250_DATA.map((k) => k.kanji),
  ...VOCAB_DATA.flatMap((v) => extractKanjiChars(v.kanji)),
]);

function buildDailyScheduleArtifacts(params: {
  dayId: string;
  dayIndex: number;
  baseVocabIds: string[];
  baseKanjiIds: string[];
  grammarIds: string[];
  kanaTarget?: ScheduleDay['kanaTarget'];
  priorVocabSet: Set<string>;
  priorKanjiIdSet: Set<string>;
  priorKnownKanjiChars: Set<string>;
}): {
  vocabIds: string[];
  kanjiIds: string[];
  sampleQuestionIds: string[];
} {
  const {
    dayId,
    dayIndex,
    baseVocabIds,
    baseKanjiIds,
    grammarIds,
    kanaTarget,
    priorVocabSet,
    priorKanjiIdSet,
    priorKnownKanjiChars,
  } = params;
  const isKanaOnlyDay = baseKanjiIds.length === 0;

  const baseVocabs = baseVocabIds.map((id) => VOCAB_BY_ID[id]).filter(Boolean);
  const baseKanjis = baseKanjiIds.map((id) => KANJI_BY_ID[id]).filter(Boolean);
  const dayGrammars = grammarIds.map((id) => GRAMMAR_BY_ID[id]).filter(Boolean);

  // Pick 2 grammar exercises for today
  const grammarExercisePool: { grammar: GrammarItem; ex: GrammarExercise }[] = [];
  for (const g of dayGrammars) {
    for (const ex of g.exercises) {
      grammarExercisePool.push({ grammar: g, ex });
    }
  }
  const chosenGrammarExercises: { grammar: GrammarItem; ex: GrammarExercise }[] = [];
  if (dayGrammars.length >= 2) {
    chosenGrammarExercises.push({
      grammar: dayGrammars[0],
      ex: dayGrammars[0].exercises[dayIndex % dayGrammars[0].exercises.length],
    });
    chosenGrammarExercises.push({
      grammar: dayGrammars[1],
      ex: dayGrammars[1].exercises[(dayIndex + 1) % dayGrammars[1].exercises.length],
    });
  } else if (grammarExercisePool.length >= 2) {
    chosenGrammarExercises.push(grammarExercisePool[0], grammarExercisePool[1]);
  } else if (grammarExercisePool.length === 1) {
    chosenGrammarExercises.push(grammarExercisePool[0]);
  }

  // Pick 1 grammar/vocab listening example
  const listenGrammar = dayGrammars[dayIndex % dayGrammars.length];
  const listenEx =
    listenGrammar?.examples[dayIndex % listenGrammar.examples.length] ??
    ALL_GRAMMAR_EXAMPLES[dayIndex % ALL_GRAMMAR_EXAMPLES.length];

  // Auto-link supporting VOCAB_DATA & KANJI_250_DATA from today's grammar examples/exercises & context sentences
  // so every vocab word and kanji in daily examples and tests has been taught on Days 1..D (no furigana needed!)
  const effectiveVocabIds = [...baseVocabIds];
  const effectiveVocabSet = new Set(baseVocabIds);
  const effectiveKanjiIds = [...baseKanjiIds];
  const effectiveKanjiSet = new Set(baseKanjiIds);

  const registerKanjiFromText = (text: string) => {
    if (isKanaOnlyDay) return;

    // 1. Link exact multi-kanji VOCAB_DATA terms appearing in the sentence
    for (const [kWord, vItem] of VOCAB_EXACT_KANJI_ENTRIES) {
      if (
        text.includes(kWord) &&
        !effectiveVocabSet.has(vItem.id) &&
        !priorVocabSet.has(vItem.id)
      ) {
        effectiveVocabSet.add(vItem.id);
        effectiveVocabIds.push(vItem.id);
      }
    }

    // 2. Link every individual kanji char not yet covered by Days 1..(D-1) or today's kanjiIds/vocabIds
    for (const ch of extractKanjiChars(text)) {
      if (priorKnownKanjiChars.has(ch)) continue;

      const kItem = KANJI_BY_CHAR.get(ch);
      if (kItem) {
        if (!effectiveKanjiSet.has(kItem.id) && !priorKanjiIdSet.has(kItem.id)) {
          effectiveKanjiSet.add(kItem.id);
          effectiveKanjiIds.push(kItem.id);
        }
        continue;
      }

      // If kanji is not in KANJI_250_DATA, ensure at least one VocabItem teaching that kanji is in Days 1..D
      const alreadyInTodayVocab = effectiveVocabIds.some((vid) =>
        VOCAB_BY_ID[vid]?.kanji.includes(ch)
      );
      if (!alreadyInTodayVocab) {
        const vMatch = VOCAB_BY_KANJI_CHAR.get(ch);
        if (vMatch && !effectiveVocabSet.has(vMatch.id)) {
          effectiveVocabSet.add(vMatch.id);
          effectiveVocabIds.push(vMatch.id);
        }
      }
    }
  };

  // Pick 2 cleanest VocabItem context examples (0 unlisted kanji, blankable verbatim, fewest external kanji)
  const initialKnownKanji = new Set<string>([
    ...priorKnownKanjiChars,
    ...baseKanjis.map((k) => k.kanji),
    ...baseVocabs.flatMap((v) => extractKanjiChars(v.kanji)),
  ]);

  const contextCandidates = baseVocabs
    .map((v) => {
      const term = isKanaOnlyDay ? cleanPrimaryTerm(v.reading) : cleanPrimaryTerm(v.kanji);
      const sentence = isKanaOnlyDay ? v.exampleReading : v.exampleJp;
      const canBlank = term.length >= 2 && sentence.includes(term);
      const unlistedCount = isKanaOnlyDay
        ? 0
        : extractKanjiChars(v.exampleJp).filter((c) => !ALL_SYLLABUS_KANJI.has(c)).length;
      const unknownCount = isKanaOnlyDay
        ? 0
        : extractKanjiChars(v.exampleJp).filter((c) => !initialKnownKanji.has(c)).length;
      return { v, term, sentence, canBlank, unlistedCount, unknownCount };
    })
    .sort((a, b) => {
      if (a.unlistedCount !== b.unlistedCount) return a.unlistedCount - b.unlistedCount;
      if (a.canBlank !== b.canBlank) return a.canBlank ? -1 : 1;
      return a.unknownCount - b.unknownCount;
    });

  const chosenContextItems = contextCandidates.slice(0, 2);

  if (!isKanaOnlyDay) {
    for (const item of chosenContextItems) {
      registerKanjiFromText(item.v.exampleJp);
    }
    // Ensure ALL grammar examples & exercises for today's grammar patterns have their vocab/kanji taught on Days 1..D
    for (const g of dayGrammars) {
      for (const ex of g.examples) {
        registerKanjiFromText(ex.jp);
      }
      for (const ex of g.exercises) {
        registerKanjiFromText(`${ex.promptBefore}${ex.promptAfter}${ex.options.join(' ')}`);
      }
    }
    registerKanjiFromText(listenEx.jp);
  }

  const finalVocabs = effectiveVocabIds.map((id) => VOCAB_BY_ID[id]).filter(Boolean);
  const finalKanjis = effectiveKanjiIds.map((id) => KANJI_BY_ID[id]).filter(Boolean);

  const finalKnownKanji = new Set<string>([
    ...priorKnownKanjiChars,
    ...finalKanjis.map((k) => k.kanji),
    ...finalVocabs.flatMap((v) => extractKanjiChars(v.kanji)),
  ]);

  const questions: TryoutQuestion[] = [];
  const pushQ = (q: TryoutQuestion) => {
    DAILY_QUESTION_MAP[q.id] = q;
    TRYOUT_QUESTION_MAP[q.id] = q;
    questions.push(q);
  };

  // Helper to get distractors from today's vocab
  const pickVocabDistractors = (target: VocabItem, count = 6): VocabItem[] => {
    const others = baseVocabs.filter((v) => v.id !== target.id);
    const samePos = others.filter((v) => v.pos === target.pos);
    const ordered = [...samePos, ...others.filter((v) => v.pos !== target.pos)];
    const start = (dayIndex * 3) % Math.max(ordered.length, 1);
    const rotated = [...ordered.slice(start), ...ordered.slice(0, start)];
    return rotated.slice(0, count);
  };

  // ---------------------------------------------------------------------------
  // SLOTS 1–3: Kotoba Harian (Reading & Meaning strictly from today's baseVocabs)
  // ---------------------------------------------------------------------------
  const q1Vocab = baseVocabs[dayIndex % baseVocabs.length];
  const q2Vocab = baseVocabs[(dayIndex + 3) % baseVocabs.length];
  const q3Vocab = baseVocabs[(dayIndex + 6) % baseVocabs.length];

  if (isKanaOnlyDay) {
    // Q1: Pure Kana Kotoba Meaning
    const d1 = pickVocabDistractors(q1Vocab).map((v) => ({
      label: '',
      jp: v.meaning,
    }));
    const o1 = buildOptionsDeterministic({ label: '', jp: q1Vocab.meaning }, d1, dayIndex + 1);
    pushQ({
      id: `${dayId}-q1`,
      section: 'Script & Vocabulary',
      questionType: 'context-vocab',
      promptInstruction: 'Pilih arti yang tepat untuk kosakata harian berikut (ditulis dalam Kana).',
      stemJp: `「${q1Vocab.reading}」の いみは どれですか。`,
      stemReading: `${q1Vocab.reading}（${q1Vocab.romaji}）`,
      options: o1.options,
      correctIndex: o1.correctIndex,
      explanation: `「${q1Vocab.reading}」(${q1Vocab.romaji}) berarti "${q1Vocab.meaning}". Contoh: ${q1Vocab.exampleReading} (${q1Vocab.exampleEn})`,
      takeaway: `Kosakata hari ini: ${q1Vocab.reading} = ${q1Vocab.meaning}.`,
    });

    // Q2: Pure Kana Kotoba Meaning 2
    const d2 = pickVocabDistractors(q2Vocab).map((v) => ({
      label: '',
      jp: v.meaning,
    }));
    const o2 = buildOptionsDeterministic({ label: '', jp: q2Vocab.meaning }, d2, dayIndex + 2);
    pushQ({
      id: `${dayId}-q2`,
      section: 'Script & Vocabulary',
      questionType: 'context-vocab',
      promptInstruction: 'Pilih arti yang tepat untuk kosakata harian berikut.',
      stemJp: `「${q2Vocab.reading}」は インドネシアごで なんですか。`,
      stemReading: `${q2Vocab.reading}（${q2Vocab.romaji}）`,
      options: o2.options,
      correctIndex: o2.correctIndex,
      explanation: `「${q2Vocab.reading}」(${q2Vocab.romaji}) artinya "${q2Vocab.meaning}".`,
      takeaway: `Latih pengucapan ${q2Vocab.reading} agar langsung ingat artinya saat Choukai.`,
    });

    // Q3: Reverse Indonesian -> Kana
    const d3 = pickVocabDistractors(q3Vocab).map((v) => ({
      label: '',
      jp: v.reading,
      en: v.meaning,
    }));
    const o3 = buildOptionsDeterministic(
      { label: '', jp: q3Vocab.reading, en: q3Vocab.meaning },
      d3,
      dayIndex + 3
    );
    pushQ({
      id: `${dayId}-q3`,
      section: 'Script & Vocabulary',
      questionType: 'context-vocab',
      promptInstruction: 'Pilih kosakata Jepang (dalam Kana) yang sesuai dengan arti berikut.',
      stemJp: `「${q3Vocab.meaning}」は にほんごで どれですか。`,
      options: o3.options,
      correctIndex: o3.correctIndex,
      explanation: `Bahasa Jepang untuk "${q3Vocab.meaning}" adalah ${q3Vocab.reading} (${q3Vocab.romaji}).`,
      takeaway: `Hafalkan bentuk kana ${q3Vocab.reading} = ${q3Vocab.meaning}.`,
    });
  } else {
    // Q1: Reading of today's Kanji Vocab
    const d1 = pickVocabDistractors(q1Vocab).map((v) => ({
      label: '',
      jp: v.reading,
      en: v.meaning,
    }));
    const o1 = buildOptionsDeterministic(
      { label: '', jp: q1Vocab.reading, en: q1Vocab.meaning },
      d1,
      dayIndex + 1
    );
    pushQ({
      id: `${dayId}-q1`,
      section: 'Script & Vocabulary',
      questionType: 'kanji-reading',
      promptInstruction: 'Pilih cara baca Hiragana yang tepat untuk kosakata harian berikut.',
      stemJp: `「${q1Vocab.kanji}」の よみかたは どれですか。`,
      options: o1.options,
      correctIndex: o1.correctIndex,
      explanation: `「${q1Vocab.kanji}」dibaca ${q1Vocab.reading} (${q1Vocab.romaji}) dan berarti "${q1Vocab.meaning}".`,
      takeaway: `Kosakata hari ini: ${q1Vocab.kanji} (${q1Vocab.reading}) = ${q1Vocab.meaning}.`,
    });

    // Q2: Meaning of today's Vocab
    const d2 = pickVocabDistractors(q2Vocab).map((v) => ({
      label: '',
      jp: v.meaning,
    }));
    const o2 = buildOptionsDeterministic({ label: '', jp: q2Vocab.meaning }, d2, dayIndex + 2);
    pushQ({
      id: `${dayId}-q2`,
      section: 'Script & Vocabulary',
      questionType: 'context-vocab',
      promptInstruction: 'Pilih arti bahasa Indonesia yang tepat untuk kosakata harian berikut.',
      stemJp: `「${q2Vocab.kanji}」の いみは どれですか。`,
      stemReading: q2Vocab.reading,
      options: o2.options,
      correctIndex: o2.correctIndex,
      explanation: `「${q2Vocab.kanji}」(${q2Vocab.reading}) berarti "${q2Vocab.meaning}". Contoh: ${q2Vocab.exampleJp} (${q2Vocab.exampleEn})`,
      takeaway: `Ingat pasangan kata ${q2Vocab.kanji} = ${q2Vocab.meaning}.`,
    });

    // Q3: Reverse Indonesian -> Japanese Vocab (with furigana reading on options!)
    const d3 = pickVocabDistractors(q3Vocab).map((v) => ({
      label: '',
      jp: v.kanji,
      reading: v.reading,
      en: v.meaning,
    }));
    const o3 = buildOptionsDeterministic(
      { label: '', jp: q3Vocab.kanji, reading: q3Vocab.reading, en: q3Vocab.meaning },
      d3,
      dayIndex + 3
    );
    pushQ({
      id: `${dayId}-q3`,
      section: 'Script & Vocabulary',
      questionType: 'context-vocab',
      promptInstruction: 'Pilih kosakata harian yang paling tepat untuk arti berikut.',
      stemJp: `「${q3Vocab.meaning}」は にほんごで どれですか。`,
      options: o3.options,
      correctIndex: o3.correctIndex,
      explanation: `Kata yang berarti "${q3Vocab.meaning}" adalah ${q3Vocab.kanji} (${q3Vocab.reading}).`,
      takeaway: `Cocokkan arti "${q3Vocab.meaning}" dengan kanji ${q3Vocab.kanji}.`,
    });
  }

  // ---------------------------------------------------------------------------
  // SLOTS 4–5: Huruf Kana Harian (if isKanaOnlyDay) OR Kanji Harian
  // ---------------------------------------------------------------------------
  if (isKanaOnlyDay) {
    const kanaPool = getKanaPoolForTarget(kanaTarget);
    const k1 = kanaPool[dayIndex % kanaPool.length];
    const k2 = kanaPool[(dayIndex + 5) % kanaPool.length];

    const kd1 = kanaPool
      .filter((k) => k.char !== k1.char)
      .slice(0, 6)
      .map((k) => ({ label: '', jp: k.romaji, en: k.exampleMeaning }));
    const ko1 = buildOptionsDeterministic(
      { label: '', jp: k1.romaji, en: k1.exampleMeaning },
      kd1,
      dayIndex + 4
    );
    pushQ({
      id: `${dayId}-q4`,
      section: 'Script & Vocabulary',
      questionType: 'kanji-reading',
      promptInstruction: `Pilih cara baca romaji yang benar untuk huruf ${kanaTarget?.label ?? 'Kana'} hari ini.`,
      stemJp: `「${k1.char}」の よみかたは どれですか。`,
      stemReading: `Contoh kata: ${k1.exampleReading} (${k1.exampleMeaning})`,
      options: ko1.options,
      correctIndex: ko1.correctIndex,
      explanation: `Huruf「${k1.char}」dibaca "${k1.romaji}", seperti pada kata ${k1.exampleReading} (${k1.exampleMeaning}).`,
      takeaway: `Target Kana hari ini: ${k1.char} = ${k1.romaji}.`,
    });

    const kd2 = kanaPool
      .filter((k) => k.char !== k2.char)
      .slice(1, 7)
      .map((k) => ({ label: '', jp: k.char, en: k.exampleMeaning }));
    const ko2 = buildOptionsDeterministic(
      { label: '', jp: k2.char, en: k2.exampleMeaning },
      kd2,
      dayIndex + 5
    );
    pushQ({
      id: `${dayId}-q5`,
      section: 'Script & Vocabulary',
      questionType: 'kanji-reading',
      promptInstruction: `Pilih huruf ${kanaTarget?.script === 'katakana' ? 'Katakana' : 'Hiragana'} yang dibaca "${k2.romaji}".`,
      stemJp: `「${k2.romaji}」は どれですか。`,
      options: ko2.options,
      correctIndex: ko2.correctIndex,
      explanation: `Bunyi "${k2.romaji}" ditulis dengan huruf「${k2.char}」(contoh: ${k2.exampleReading} = ${k2.exampleMeaning}).`,
      takeaway: `Bedakan bentuk huruf「${k2.char}」(${k2.romaji}) dari huruf mirip lainnya.`,
    });
  } else {
    const kj1 = baseKanjis[dayIndex % baseKanjis.length];
    const kj2 = baseKanjis[(dayIndex + 2) % baseKanjis.length];

    // Q4: Kanji meaning
    const kjd1 = baseKanjis
      .filter((k) => k.id !== kj1.id)
      .slice(0, 6)
      .map((k) => ({ label: '', jp: k.meaning }));
    const kjo1 = buildOptionsDeterministic({ label: '', jp: kj1.meaning }, kjd1, dayIndex + 4);
    pushQ({
      id: `${dayId}-q4`,
      section: 'Script & Vocabulary',
      questionType: 'kanji-reading',
      promptInstruction: 'Pilih arti yang tepat untuk kanji harian berikut.',
      stemJp: `かんじ「${kj1.kanji}」の いみは どれですか。`,
      stemReading: `Onyomi: ${kj1.onyomi} · Kunyomi: ${kj1.kunyomi}`,
      options: kjo1.options,
      correctIndex: kjo1.correctIndex,
      explanation: `Kanji「${kj1.kanji}」berarti "${kj1.meaning}" (On: ${kj1.onyomi}, Kun: ${kj1.kunyomi}). Contoh kata: ${kj1.compounds[0]?.word ?? kj1.kanji} (${kj1.compounds[0]?.reading ?? ''} = ${kj1.compounds[0]?.meaning ?? kj1.meaning}).`,
      takeaway: `Kanji hari ini: ${kj1.kanji} = ${kj1.meaning}.`,
    });

    // Q5: Kanji compound reading (strictly pick a compound whose kanji are all in finalKnownKanji, or test single kanji)
    const rotatedKanjis = [
      ...baseKanjis.slice((dayIndex + 2) % baseKanjis.length),
      ...baseKanjis.slice(0, (dayIndex + 2) % baseKanjis.length),
    ];
    let q5Kanji = kj2;
    let comp = kj2.compounds.find((c) =>
      extractKanjiChars(c.word).every((ch) => finalKnownKanji.has(ch))
    );
    if (!comp) {
      for (const candidate of rotatedKanjis) {
        const hit = candidate.compounds.find((c) =>
          extractKanjiChars(c.word).every((ch) => finalKnownKanji.has(ch))
        );
        if (hit) {
          q5Kanji = candidate;
          comp = hit;
          break;
        }
      }
    }
    const stemWord = comp ? comp.word : q5Kanji.kanji;
    const singleReading =
      q5Kanji.kunyomi && q5Kanji.kunyomi !== '—'
        ? q5Kanji.kunyomi.split('・')[0]
        : q5Kanji.onyomi.split('・')[0];
    const correctCompReading = comp ? comp.reading : singleReading;
    const compMeaning = comp ? comp.meaning : q5Kanji.meaning;

    const kjd2 = baseKanjis
      .filter((k) => k.id !== q5Kanji.id)
      .map((k) => {
        const c = k.compounds.find((cp) =>
          extractKanjiChars(cp.word).every((ch) => finalKnownKanji.has(ch))
        );
        const fallbackR =
          k.kunyomi && k.kunyomi !== '—'
            ? k.kunyomi.split('・')[0]
            : k.onyomi.split('・')[0];
        return {
          label: '',
          jp: comp && c ? c.reading : fallbackR,
          en: comp && c ? c.meaning : k.meaning,
        };
      });
    const kjo2 = buildOptionsDeterministic(
      { label: '', jp: correctCompReading, en: compMeaning },
      kjd2,
      dayIndex + 5
    );
    pushQ({
      id: `${dayId}-q5`,
      section: 'Script & Vocabulary',
      questionType: 'kanji-reading',
      promptInstruction: 'Pilih cara baca yang benar untuk kanji harian berikut.',
      stemJp: `「${stemWord}」の よみかたは どれですか。`,
      options: kjo2.options,
      correctIndex: kjo2.correctIndex,
      explanation: `「${stemWord}」dibaca ${correctCompReading} dan berarti "${compMeaning}" (dari kanji「${q5Kanji.kanji}」= ${q5Kanji.meaning}).`,
      takeaway: `Hafalkan bacaan kanji「${stemWord}」(${correctCompReading}).`,
    });
  }

  // ---------------------------------------------------------------------------
  // SLOTS 6–7: Kalimat Konteks Kotoba Harian (Fill-in-blank / Sentence Comprehension)
  // ---------------------------------------------------------------------------
  chosenContextItems.forEach((item, idx) => {
    const qSlot = 6 + idx;
    const { v, term, sentence, canBlank } = item;

    if (canBlank) {
      const blankedRaw = sentence.replace(term, '[ ___ ]');
      const stemJp = isKanaOnlyDay
        ? blankedRaw
        : annotateUnknownKanjiInline(blankedRaw, finalKnownKanji);
      const stemReading = isKanaOnlyDay
        ? undefined
        : v.exampleReading.replace(cleanPrimaryTerm(v.reading), '[ ___ ]');

      const distractors = pickVocabDistractors(v).map((dv) => ({
        label: '',
        jp: isKanaOnlyDay ? cleanPrimaryTerm(dv.reading) : cleanPrimaryTerm(dv.kanji),
        reading: isKanaOnlyDay ? undefined : cleanPrimaryTerm(dv.reading),
        en: dv.meaning,
      }));
      const correctOpt: TryoutOption = {
        label: '',
        jp: term,
        reading: isKanaOnlyDay ? undefined : cleanPrimaryTerm(v.reading),
        en: v.meaning,
      };
      const built = buildOptionsDeterministic(correctOpt, distractors, dayIndex + qSlot);

      pushQ({
        id: `${dayId}-q${qSlot}`,
        section: 'Reading Comprehension',
        questionType: 'context-vocab',
        promptInstruction: 'Lengkapi kalimat berikut menggunakan kotoba harian yang tepat.',
        stemJp,
        stemReading,
        options: built.options,
        correctIndex: built.correctIndex,
        explanation: `Jawaban yang tepat adalah「${term}」(${v.reading} = ${v.meaning}). Kalimat lengkap: ${isKanaOnlyDay ? v.exampleReading : v.exampleJp} — "${v.exampleEn}"`,
        takeaway: `Gunakan kata ${term} (${v.meaning}) sesuai konteks kalimat harian.`,
      });
    } else {
      // Clean sentence comprehension when verb is conjugated in exampleJp
      const stemJp = isKanaOnlyDay
        ? v.exampleReading
        : annotateUnknownKanjiInline(v.exampleJp, finalKnownKanji);
      const distractors = pickVocabDistractors(v).map((dv) => ({
        label: '',
        jp: dv.exampleEn,
      }));
      const built = buildOptionsDeterministic(
        { label: '', jp: v.exampleEn },
        distractors,
        dayIndex + qSlot
      );

      pushQ({
        id: `${dayId}-q${qSlot}`,
        section: 'Reading Comprehension',
        questionType: 'reading-passage',
        promptInstruction: 'Pilih arti kalimat yang memakai kosakata harian berikut.',
        stemJp,
        stemReading: isKanaOnlyDay ? undefined : v.exampleReading,
        options: built.options,
        correctIndex: built.correctIndex,
        explanation: `Kalimat "${isKanaOnlyDay ? v.exampleReading : v.exampleJp}" mengandung kotoba「${isKanaOnlyDay ? v.reading : v.kanji}」(${v.meaning}) dan berarti "${v.exampleEn}".`,
        takeaway: `Pahami makna kalimat utuh dengan mengenali kata kunci ${isKanaOnlyDay ? v.reading : v.kanji}.`,
      });
    }
  });

  // ---------------------------------------------------------------------------
  // SLOTS 8–9: Pola Tata Bahasa Harian (dari dayGrammar)
  // ---------------------------------------------------------------------------
  chosenGrammarExercises.forEach(({ grammar, ex }, idx) => {
    const qSlot = 8 + idx;
    const rawSentence = `${ex.promptBefore}[ ___ ]${ex.promptAfter}`;
    const stemJp = isKanaOnlyDay
      ? ex.promptReading
      : annotateUnknownKanjiInline(rawSentence, finalKnownKanji);

    const optItems: TryoutOption[] = ex.options.map((optStr, oIdx) => {
      const optReading = toOptionReading(optStr);
      return {
        label: ['A', 'B', 'C', 'D'][oIdx] ?? String(oIdx + 1),
        jp: isKanaOnlyDay ? optReading : optStr,
        reading: isKanaOnlyDay ? undefined : optReading,
      };
    });

    pushQ({
      id: `${dayId}-q${qSlot}`,
      section: 'Conversation & Expression',
      questionType: 'dialogue-response',
      promptInstruction: `Pilih bentuk yang tepat sesuai pola tata bahasa hari ini (${grammar.pattern}).`,
      stemJp,
      stemReading: isKanaOnlyDay ? undefined : ex.promptReading,
      options: optItems,
      correctIndex: ex.correctIndex,
      explanation: `${ex.explanation} (${ex.promptEn})`,
      takeaway: `Pola hari ini: ${grammar.pattern} — ${grammar.title}.`,
    });
  });

  // ---------------------------------------------------------------------------
  // SLOT 10: Choukai Harian (Audio Kalimat dari Tata Bahasa / Kotoba Hari Ini)
  // ---------------------------------------------------------------------------
  const listenSpeechJp = isKanaOnlyDay ? listenEx.reading : listenEx.jp;
  const listenDistractors = ALL_GRAMMAR_EXAMPLES.filter((e) => e.en !== listenEx.en)
    .slice((dayIndex * 2) % 20, ((dayIndex * 2) % 20) + 6)
    .map((e) => ({ label: '', jp: e.en }));
  const listenBuilt = buildOptionsDeterministic(
    { label: '', jp: listenEx.en },
    listenDistractors,
    dayIndex + 10
  );

  pushQ({
    id: `${dayId}-q10`,
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction:
      'Putar audio kalimat berikut (dibuat dari tata bahasa & kosakata materi hari ini), lalu pilih arti yang tepat.',
    stemJp: 'おんせいを きいて、ただしい いみを えらんで ください。',
    audioDialogue: [
      {
        speaker: 'A',
        jp: listenSpeechJp,
        reading: listenEx.reading,
        en: listenEx.en,
      },
    ],
    options: listenBuilt.options,
    correctIndex: listenBuilt.correctIndex,
    explanation: `Audio mengatakan: "${listenSpeechJp}" (${listenEx.reading}) yang berarti "${listenEx.en}". Situasi: ${listenEx.scenario}.`,
    takeaway: `Latih telinga menangkap pola ${listenGrammar?.pattern ?? 'tata bahasa hari ini'} dalam kalimat lisan.`,
  });

  return {
    vocabIds: effectiveVocabIds,
    kanjiIds: effectiveKanjiIds,
    sampleQuestionIds: questions.map((q) => q.id),
  };
}

// ============================================================================
// TRACK 1: JALUR 20 HARI (SUDAH BISA HIRAGANA & KATAKANA)
// ============================================================================
interface Plan20Meta {
  phase: string;
  title: string;
  focusSummary: string;
  minutes: number;
  grammarIds: string[];
  stage: 'early' | 'mid' | 'late';
  checkpoint?: {
    title: string;
    description: string;
    targetPct: number;
    count: number;
    focus: 'diagnostic' | 'week1' | 'dokkai' | 'choukai';
  };
  tryoutId?: ScheduleDay['recommendedTryoutId'];
  extraTasks: string[];
}

function buildDailyBlocks20D(meta: Plan20Meta): ScheduleDailyBlock[] {
  if (meta.tryoutId) {
    return [
      { topic: 'Pemanasan Kotoba & Menulis Kanji', minutes: 15, note: 'Tinjau cepat kartu due & tulis kanji kunci' },
      { topic: 'Simulasi Penuh Tryout JFT CBT', minutes: 60, note: '50 soal · 4 seksi · mode timer ujian asli' },
      { topic: 'Bedah Kesalahan & Bookmark', minutes: 15, note: 'Catat soal salah untuk review esok pagi' },
    ];
  }
  if (meta.checkpoint) {
    return [
      { topic: 'Review Kotoba (Pasangan Cepat & Dikte)', minutes: 20, note: 'Ulangi kotoba fase ini dengan audio & ketik' },
      { topic: 'Menulis Kanji & Kanji Match', minutes: 15, note: 'Uji ingat bentuk kanji tanpa panduan' },
      { topic: 'Ujian Evaluasi Terkurasi', minutes: 35, note: `${meta.checkpoint.count} soal 100% materi yang sudah dipelajari` },
      { topic: 'Evaluasi & Latihan Soal Harian', minutes: 15, note: 'Perbaiki kesalahan sebelum fase berikutnya' },
    ];
  }
  return [
    { topic: 'Kotoba (SRS, Pasangan Cepat & Dikte)', minutes: 20, note: 'Hafal + cocokkan cepat + ketik dari audio' },
    { topic: 'Menulis Kanji & Kanji Match', minutes: 15, note: 'Jiplak lalu tulis dari ingatan di kanvas' },
    { topic: 'Bunpou & Drill Pola', minutes: 15, note: 'Pahami pola kalimat & kerjakan drill konteks' },
    { topic: '10 Soal Terhubung & Choukai', minutes: 20, note: 'Latihan baca & dengar tanpa furigana' },
  ];
}

const PLAN_20_META: Plan20Meta[] = [
  // Fase 1: Fondasi A1 Kilat (Hari 1–6)
  {
    phase: 'Fase 1 · Fondasi A1 Kilat',
    title: 'Hari 1 — Angka, Waktu, & Partikel Dasar (は・が)',
    focusSummary: 'Menguasai kosakata waktu/angka A1, menulis kanji angka pertama di kanvas, serta fungsi dasar は dan が sebagai subjek/topik.',
    minutes: 70,
    grammarIds: ['g_15', 'g_16'],
    stage: 'early',
    extraTasks: ['Tulis kanji angka pertama di kanvas (mode Jiplak lalu Tulis dari Ingatan)', 'Latih kosakata hari ini di Pasangan Cepat & Dikte Audio'],
  },
  {
    phase: 'Fase 1 · Fondasi A1 Kilat',
    title: 'Hari 2 — Aktivitas Harian & Batas Waktu (から〜まで / までに)',
    focusSummary: 'Menghafal kata kerja harian A1 dan membedakan rentang waktu (から〜まで) dengan tenggat waktu (までに).',
    minutes: 70,
    grammarIds: ['g_17', 'g_18'],
    stage: 'early',
    extraTasks: ['Ulangi kotoba Hari 1 pagi/malam lewat Pasangan Cepat', 'Praktik dikte & ketik kata kerja aktivitas harian'],
  },
  {
    phase: 'Fase 1 · Fondasi A1 Kilat',
    title: 'Hari 3 — Kata Sifat Dasar, Keinginan & Ajakan',
    focusSummary: 'Menguasai kata sifat い/な A1 beserta pola keinginan (〜たい) dan ajakan sopan (〜ましょう / 〜ませんか).',
    minutes: 70,
    grammarIds: ['g_19', 'g_21'],
    stage: 'early',
    extraTasks: ['Uji kata sifat harian lewat Pasangan Cepat & Quiz Kotoba', 'Tulis kanji kata sifat dasar lalu uji dengan Kanji Match'],
  },
  {
    phase: 'Fase 1 · Fondasi A1 Kilat',
    title: 'Hari 4 — Instruksi Kerja & Larangan Halus (〜てください)',
    focusSummary: 'Mengenali kata kerja tempat kerja dasar, perintah sopan 〜てください, dan larangan 〜ないでください.',
    minutes: 70,
    grammarIds: ['g_20', 'g_22'],
    stage: 'early',
    extraTasks: ['Latih menulis kanji arah & tempat dasar dari ingatan', 'Kerjakan latihan mengisi bagian kosong Grammar Studio'],
  },
  {
    phase: 'Fase 1 · Fondasi A1 Kilat',
    title: 'Hari 5 — Urutan Aksi & Perbandingan Sederhana',
    focusSummary: 'Memahami urutan kejadian (〜てから / 〜前に) dan membandingkan dua pilihan (〜より〜のほうが).',
    minutes: 70,
    grammarIds: ['g_23', 'g_24'],
    stage: 'early',
    extraTasks: ['Review seluruh pola A1 (Hari 1–5) di Grammar Studio', 'Uji kecepatan kosakata lewat Dikte Audio & Ketik'],
  },
  {
    phase: 'Fase 1 · Fondasi A1 Kilat',
    title: 'Hari 6 — Evaluasi Fase 1 (Ujian Terkurasi 20 Soal)',
    focusSummary: 'Mengukur penguasaan fondasi A1 Hari 1–6 menggunakan Ujian Evaluasi Terkurasi (20 soal — 100% memakai kotoba, kanji & bunpou yang sudah dipelajari tanpa kanji asing).',
    minutes: 85,
    grammarIds: ['g_01'],
    stage: 'early',
    checkpoint: {
      title: 'Ujian Evaluasi Fase 1 A1 (20 Soal Terpadu)',
      description: 'Seluruh 20 soal disusun hanya dari materi Hari 1–6 sehingga 100% bisa dibaca dan diukur secara adil sebelum masuk materi A2.',
      targetPct: 75,
      count: 20,
      focus: 'diagnostic',
    },
    extraTasks: ['Selesaikan Ujian Evaluasi Fase 1 (20 Soal) dengan target ≥ 75%', 'Review ulang kanji & kotoba yang masih salah lewat Menulis Kanji & Dikte'],
  },

  // Fase 2: Penguatan A2 Sehari-hari & Layanan (Hari 7–13)
  {
    phase: 'Fase 2 · Kehidupan & Layanan A2',
    title: 'Hari 7 — Aturan Apartemen, Larangan & Kewajiban',
    focusSummary: 'Menguasai pola aturan (〜てはいけません / 〜なければなりません) dan kosakata aturan tempat tinggal.',
    minutes: 70,
    grammarIds: ['g_01', 'g_02'],
    stage: 'mid',
    extraTasks: ['Latih menulis & mencocokkan kanji kehidupan sehari-hari', 'Kerjakan Dikte & Ketik untuk kosakata aturan apartemen'],
  },
  {
    phase: 'Fase 2 · Kehidupan & Layanan A2',
    title: 'Hari 8 — Izin, Keringanan & Alasan (〜てもいい・〜なくてもいい)',
    focusSummary: 'Meminta izin dengan sopan dan menyatakan ketidakharusan serta alasan menggunakan 〜ので / 〜から.',
    minutes: 70,
    grammarIds: ['g_03', 'g_04'],
    stage: 'mid',
    extraTasks: ['Dengarkan contoh audio dialog meminta izin kerja', 'Latih 10 contoh soal terhubung termasuk membaca memo klinik/toko'],
  },
  {
    phase: 'Fase 2 · Kehidupan & Layanan A2',
    title: 'Hari 9 — Belanja, Klinik & Permintaan Sopan (〜ていただけませんか)',
    focusSummary: 'Kosakata belanja/kasir, kesehatan, dan struktur permohonan serta penawaran bantuan (〜ましょうか).',
    minutes: 70,
    grammarIds: ['g_05', 'g_06'],
    stage: 'mid',
    extraTasks: ['Cocokkan cepat kotoba Health & Safety dan Shopping', 'Selesaikan 10 contoh soal terhubung percakapan klinik & kasir'],
  },
  {
    phase: 'Fase 2 · Kehidupan & Layanan A2',
    title: 'Hari 10 — Evaluasi Tengah Program (Ujian Terkurasi 25 Soal)',
    focusSummary: 'Menuntaskan pola penjelasan 〜んです dan mengevaluasi penguasaan materi Hari 1–10 lewat Ujian Terkurasi 25 soal (100% kanji terpelajari).',
    minutes: 85,
    grammarIds: ['g_07', 'g_34'],
    stage: 'mid',
    checkpoint: {
      title: 'Ujian Evaluasi Tengah Program (25 Soal Terpadu · 4 Seksi)',
      description: 'Menguji Moji/Goi, Kaiwa, Dokkai, dan Choukai khusus materi Hari 1–10 tanpa kanji dari paruh kedua jadwal.',
      targetPct: 75,
      count: 25,
      focus: 'week1',
    },
    extraTasks: ['Kerjakan Ujian Evaluasi Tengah Program (25 soal) target ≥ 75%', 'Ulangi kanji yang sulit ditulis di mode Tulis dari Ingatan'],
  },
  {
    phase: 'Fase 2 · Kehidupan & Layanan A2',
    title: 'Hari 11 — Syarat, Saran & Pengalaman (〜たことがあります)',
    focusSummary: 'Menguasai kalimat saran (〜たほうがいい), syarat (〜たら / 〜と), dan menyatakan pengalaman kerja.',
    minutes: 70,
    grammarIds: ['g_08', 'g_09', 'g_25'],
    stage: 'mid',
    extraTasks: ['Review kartu SM-2 kotoba jatuh tempo + Pasangan Cepat', 'Kerjakan 10 contoh soal terhubung syarat & petunjuk arah'],
  },
  {
    phase: 'Fase 2 · Kehidupan & Layanan A2',
    title: 'Hari 12 — Transportasi, Transit & Rencana (〜つもり・〜予定)',
    focusSummary: 'Kosakata kereta, halte, balai kota serta pola mencoba (〜てみる) dan rencana/jadwal (〜つもりです・〜予定です).',
    minutes: 70,
    grammarIds: ['g_10', 'g_11', 'g_31'],
    stage: 'mid',
    extraTasks: ['Tulis kanji stasiun & transportasi (駅・車・道・乗) di kanvas', 'Latih Dikte Audio istilah stasiun (改札・乗り換え・特急)'],
  },
  {
    phase: 'Fase 2 · Kehidupan & Layanan A2',
    title: 'Hari 13 — Evaluasi Dokkai & Prosedur (Ujian Terkurasi 20 Soal)',
    focusSummary: 'Menguji pemahaman prosedur resmi, keadaan hasil persiapan (〜てあります), dan bacaan pengumuman lewat Ujian Evaluasi Dokkai 20 soal.',
    minutes: 85,
    grammarIds: ['g_12', 'g_35'],
    stage: 'mid',
    checkpoint: {
      title: 'Ujian Evaluasi Prosedur & Dokkai (20 Soal Terhubung)',
      description: 'Fokus membaca cepat (読解) dan prosedur kerja/publik menggunakan 100% kosakata & kanji Hari 1–13.',
      targetPct: 75,
      count: 20,
      focus: 'dokkai',
    },
    extraTasks: ['Kerjakan Ujian Evaluasi Dokkai (20 Soal)', 'Tulis ulang kanji prosedur yang belum hafal di kanvas'],
  },

  // Fase 3: Dunia Kerja, Layanan Publik & Final CBT (Hari 14–20)
  {
    phase: 'Fase 3 · Kerja A2 & Simulasi Final',
    title: 'Hari 14 — Perubahan Kondisi & Kontras (〜ようになる・〜てきます)',
    focusSummary: 'Kosakata kerja pabrik/kantor, perubahan kemampuan (〜ようになる・〜てきます), serta kalimat kontras 〜のに / 〜ても.',
    minutes: 70,
    grammarIds: ['g_13', 'g_26', 'g_32'],
    stage: 'late',
    extraTasks: ['Latih 10-Item Drill di Grammar Studio', 'Uji kecepatan membaca kata kerja A2 lewat Pasangan Cepat'],
  },
  {
    phase: 'Fase 3 · Kerja A2 & Simulasi Final',
    title: 'Hari 15 — Bantuan & Batas Wajar (〜てあげる・〜すぎる)',
    focusSummary: 'Menguasai arah bantuan (〜てあげる/もらう/くれる), ungkapan berlebihan (〜すぎる), serta perbandingan & pendapat.',
    minutes: 70,
    grammarIds: ['g_27', 'g_28', 'g_29', 'g_36'],
    stage: 'late',
    extraTasks: ['Latih Kanji Match & Menulis Kanji tema kerja', 'Kerjakan 10 contoh soal terhubung dialog kerja & berita'],
  },
  {
    phase: 'Fase 3 · Kerja A2 & Simulasi Final',
    title: 'Hari 16 — Evaluasi Choukai & Layanan Publik (Ujian Terkurasi 20 Soal)',
    focusSummary: 'Melatih pendengaran intensif (聴解), kabar/kemungkinan (〜そうです・〜かもしれません), dan konfirmasi 〜かどうか melalui 20 soal audio terkurasi.',
    minutes: 85,
    grammarIds: ['g_30', 'g_33', 'g_37'],
    stage: 'late',
    checkpoint: {
      title: 'Ujian Evaluasi Choukai & Layanan Publik (20 Soal Audio)',
      description: 'Menguji pendengaran & pemahaman dialog klinik, balai warga, dan pengumuman memakai materi Hari 1–16.',
      targetPct: 80,
      count: 20,
      focus: 'choukai',
    },
    extraTasks: ['Kerjakan Ujian Evaluasi Choukai (20 Soal) tanpa transkrip dulu', 'Latih Dikte Audio & Ketik untuk kosakata layanan publik'],
  },
  {
    phase: 'Fase 3 · Kerja A2 & Simulasi Final',
    title: `Hari 17 — Penuntasan ${VOCAB_DATA.length} Kotoba, 250 Kanji & 40 Bunpo`,
    focusSummary: `Menuntaskan seluruh ${VOCAB_DATA.length} kotoba, 250 kanji, syarat 〜なら/〜ば, kalimat pasif (〜られます), dan keigo layanan (お〜ください) sebelum masuk 3 hari Simulasi Tryout JFT penuh.`,
    minutes: 75,
    grammarIds: ['g_14', 'g_38', 'g_39', 'g_40'],
    stage: 'late',
    extraTasks: [`Pastikan 100% ${VOCAB_DATA.length} kotoba, 250 kanji & 40 pola bunpo tuntas hari ini`, 'Habiskan antrean Review Due lewat Kanji Match & Dikte Kotoba'],
  },
  {
    phase: 'Fase 3 · Kerja A2 & Simulasi Final',
    title: 'Hari 18 — Simulasi CBT 1: Tryout JFT 3 (50 Soal Penuh)',
    focusSummary: 'Setelah 100% materi dikuasai di Hari 1–17, jalani Tryout JFT 3 berdurasi 60 menit penuh dengan soal berstandar CBT asli.',
    minutes: 90,
    grammarIds: ['g_28', 'g_30', 'g_40'],
    stage: 'late',
    tryoutId: 'tryout-jft-3',
    extraTasks: ['Kerjakan Tryout JFT 3 (50 soal / 60 menit) tanpa furigana', 'Tinjau tiap kesalahan di bagian Dokkai & Choukai'],
  },
  {
    phase: 'Fase 3 · Kerja A2 & Simulasi Final',
    title: 'Hari 19 — Simulasi CBT 2: Tryout JFT 4 (Layanan Publik)',
    focusSummary: 'Simulasi kedua secara penuh menggunakan Tryout JFT 4 untuk menguji ketepatan membaca jadwal, memo klinik, dan dialog kerja.',
    minutes: 90,
    grammarIds: ['g_05', 'g_14', 'g_40'],
    stage: 'late',
    tryoutId: 'tryout-jft-4',
    extraTasks: ['Kerjakan Tryout JFT 4 secara penuh (target tiap seksi ≥ 75%)', 'Review kosakata & kanji yang masih terlewat di Kanji SRS'],
  },
  {
    phase: 'Fase 3 · Kerja A2 & Simulasi Final',
    title: 'Hari 20 — Simulasi Final: Tryout JFT 5 & Review Kesalahan (Target ≥ 200)',
    focusSummary: 'Gladi bersih akhir dengan Tryout JFT 5 (50 soal CBT), tinjau item Bookmark & metrik Progress Analytics untuk kesiapan Hari-H.',
    minutes: 90,
    grammarIds: ['g_01', 'g_15', 'g_25'],
    stage: 'late',
    tryoutId: 'tryout-jft-5',
    extraTasks: ['Kerjakan Tryout JFT 5 dan pastikan skor tembus ≥ 200/250', 'Istirahat cukup sebelum hari ujian resmi JFT-Basic'],
  },
];

export const SCHEDULE_20_DAYS: ScheduleDay[] = (() => {
  const priorVocabSet = new Set<string>();
  const priorKanjiIdSet = new Set<string>();
  const priorKnownKanjiChars = new Set<string>();
  const priorGrammarSet = new Set<string>();

  return PLAN_20_META.map((meta, idx) => {
    // Distribute all 730 vocab & 250 kanji across days 1..17 so 100% syllabus is mastered before Tryouts on Days 18..20
    const baseVocabIds =
      idx < 17
        ? chunkIds(VOCAB_ORDERED, idx, 17).filter((id) => !priorVocabSet.has(id))
        : idx === 17
          ? VOCAB_ORDERED.slice(0, 30).map((v) => v.id)
          : idx === 18
            ? VOCAB_ORDERED.slice(30, 60).map((v) => v.id)
            : VOCAB_ORDERED.slice(-30).map((v) => v.id);

    const baseKanjiIds =
      idx < 17
        ? chunkIds(KANJI_ORDERED, idx, 17).filter((id) => !priorKanjiIdSet.has(id))
        : idx === 17
          ? KANJI_ORDERED.slice(0, 15).map((k) => k.id)
          : idx === 18
            ? KANJI_ORDERED.slice(15, 30).map((k) => k.id)
            : KANJI_ORDERED.slice(-20).map((k) => k.id);

    const dayId = `20d-${idx + 1}`;
    const built = buildDailyScheduleArtifacts({
      dayId,
      dayIndex: idx,
      baseVocabIds,
      baseKanjiIds,
      grammarIds: meta.grammarIds,
      priorVocabSet,
      priorKanjiIdSet,
      priorKnownKanjiChars,
    });

    for (const vid of built.vocabIds) {
      priorVocabSet.add(vid);
      const vItem = VOCAB_BY_ID[vid];
      if (vItem) {
        for (const ch of extractKanjiChars(vItem.kanji)) {
          priorKnownKanjiChars.add(ch);
        }
      }
    }
    for (const kid of built.kanjiIds) {
      priorKanjiIdSet.add(kid);
      const kItem = KANJI_BY_ID[kid];
      if (kItem) priorKnownKanjiChars.add(kItem.kanji);
    }
    for (const gid of meta.grammarIds) {
      priorGrammarSet.add(gid);
    }

    const checkpointExam = meta.checkpoint
      ? {
          title: meta.checkpoint.title,
          description: meta.checkpoint.description,
          targetPct: meta.checkpoint.targetPct,
          questionIds: buildCumulativeCheckpointExam({
            examId: `${dayId}-exam`,
            cumVocabIds: [...priorVocabSet],
            cumKanjiIds: [...priorKanjiIdSet],
            cumGrammarIds: [...priorGrammarSet],
            knownKanjiChars: new Set(priorKnownKanjiChars),
            count: meta.checkpoint.count,
            focus: meta.checkpoint.focus,
            seed: idx + 50,
          }),
        }
      : undefined;

    return {
      id: dayId,
      track: '20d' as const,
      dayNumber: idx + 1,
      phase: meta.phase,
      title: meta.title,
      focusSummary: meta.focusSummary,
      estimatedMinutes: meta.minutes,
      dailyBlocks: buildDailyBlocks20D(meta),
      vocabIds: built.vocabIds,
      kanjiIds: built.kanjiIds,
      grammarIds: meta.grammarIds,
      sampleQuestionIds: built.sampleQuestionIds,
      checkpointExam,
      recommendedTryoutId: meta.tryoutId,
      checklistTasks: [
        `Pelajari & review ${built.vocabIds.length} kotoba hari ini (SRS, Pasangan Cepat & Dikte)`,
        `Latih menulis ${built.kanjiIds.length} kanji di kanvas & ${meta.grammarIds.length} pola bunpo`,
        ...meta.extraTasks,
      ],
    };
  });
})();

// ============================================================================
// TRACK 2: JALUR 30 HARI (BELUM BISA HIRAGANA & KATAKANA)
// ============================================================================
interface Plan30Meta {
  phase: string;
  title: string;
  focusSummary: string;
  minutes: number;
  kanaTarget?: ScheduleDay['kanaTarget'];
  grammarIds: string[];
  stage: 'early' | 'mid' | 'late';
  checkpoint?: {
    title: string;
    description: string;
    targetPct: number;
    count: number;
    focus: 'diagnostic' | 'week1' | 'dokkai' | 'choukai';
  };
  tryoutId?: ScheduleDay['recommendedTryoutId'];
  extraTasks: string[];
}

function buildDailyBlocks30D(meta: Plan30Meta, dayIndex: number): ScheduleDailyBlock[] {
  if (meta.tryoutId) {
    return [
      { topic: 'Pemanasan Kotoba & Kanji Kunci', minutes: 15, note: 'Review cepat kartu jatuh tempo' },
      { topic: 'Simulasi Penuh Tryout JFT CBT', minutes: 60, note: '50 soal · 4 seksi · mode timer 60 menit' },
      { topic: 'Evaluasi Kesalahan', minutes: 15, note: 'Catat soal salah & ulangi di Dikte/Menulis Kanji' },
    ];
  }
  if (meta.checkpoint) {
    return [
      { topic: 'Review Cepat (Pasangan Cepat & Kanji)', minutes: 20, note: 'Segarkan ingatan sebelum tes evaluasi' },
      { topic: 'Ujian Evaluasi Terkurasi', minutes: 35, note: `${meta.checkpoint.count} soal 100% materi yang sudah dipelajari` },
      { topic: 'Review Hasil & 10 Soal Harian', minutes: 15, note: 'Perbaiki materi yang masih di bawah target' },
    ];
  }
  if (dayIndex < 7) {
    return [
      { topic: 'Hafal & Drill Kana + Audio', minutes: 20, note: 'Dengarkan suara & kerjakan Quiz Kana 10 soal' },
      { topic: 'Kotoba (Pasangan Cepat & Dikte)', minutes: 15, note: 'Cocokkan arti & ketik romaji/hiragana dari audio' },
      { topic: 'Tata Bahasa Dasar', minutes: 10, note: 'Pahami partikel & contoh kalimat sederhana' },
      { topic: '10 Soal Terhubung & Choukai', minutes: 15, note: 'Latihan baca kana & dengarkan kalimat pendek' },
    ];
  }
  if (dayIndex < 10) {
    return [
      { topic: 'Review Kana & Menulis Kanji Awal', minutes: 20, note: 'Tulis kanji pertama di kanvas (Jiplak & Ingat)' },
      { topic: 'Kotoba (Pasangan Cepat & Dikte)', minutes: 15, note: 'Ulangi kotoba kemarin + ketik bacaan dari audio' },
      { topic: 'Bunpou Dasar', minutes: 15, note: 'Partikel arah & instruksi sederhana' },
      { topic: '10 Soal Terhubung', minutes: 15, note: 'Latih membaca jam, tanggal & kanji awal' },
    ];
  }
  return [
    { topic: 'Kotoba (SRS, Pasangan Cepat & Dikte)', minutes: 20, note: 'Hafal + cocokkan cepat + dikte audio' },
    { topic: 'Menulis Kanji & Kanji Match', minutes: 15, note: 'Jiplak lalu tulis dari ingatan di kanvas' },
    { topic: 'Bunpou & Drill Pola', minutes: 15, note: 'Pahami pola kalimat & kerjakan drill konteks' },
    { topic: '10 Soal Terhubung & Choukai', minutes: 20, note: 'Latihan baca & dengar materi hari ini' },
  ];
}

const PLAN_30_META: Plan30Meta[] = [
  // Fase 1: Menguasai Hiragana, Katakana & Fondasi Awal (Hari 1–10)
  {
    phase: 'Fase 1 · Kuasai Hiragana & Katakana',
    title: 'Hari 1 — Hiragana Dasar (Gojūon Baris A – So) + Salam Awal',
    focusSummary: 'Mengenal vokal a-i-u-e-o hingga baris sa-ta dengan suara audio, plus 15 kotoba salam & angka dasar (aktifkan Romaji).',
    minutes: 60,
    kanaTarget: { script: 'hiragana', group: 'gojuon', label: 'Hiragana Gojūon (あ〜そ)' },
    grammarIds: ['g_15'],
    stage: 'early',
    extraTasks: ['Aktifkan Reading Aid "Romaji: On" sementara di toolbar atas', 'Klik & dengarkan minimal 25 huruf Hiragana Gojūon lalu latih Pasangan Cepat'],
  },
  {
    phase: 'Fase 1 · Kuasai Hiragana & Katakana',
    title: 'Hari 2 — Hiragana Lanjutan (Baris Ta – N) + Kosakata Waktu',
    focusSummary: 'Menyelesaikan 46 huruf dasar Hiragana Gojūon dan mulai membaca nama hari & waktu dengan bantuan audio.',
    minutes: 60,
    kanaTarget: { script: 'hiragana', group: 'gojuon', label: 'Hiragana Gojūon Lengkap (た〜ん)' },
    grammarIds: ['g_15'],
    stage: 'early',
    extraTasks: ['Kerjakan 10-Item Drill mode Hiragana di Huruf & Kanji', 'Latih Dikte Audio & Ketik dalam romaji untuk kosakata waktu'],
  },
  {
    phase: 'Fase 1 · Kuasai Hiragana & Katakana',
    title: 'Hari 3 — Hiragana Dakuten & Handakuten (が・ざ・だ・ば・ぱ)',
    focusSummary: 'Memahami perubahan bunyi tanda tenten (゛) dan maru (゜) serta menghafal kata kerja harian pertama.',
    minutes: 60,
    kanaTarget: { script: 'hiragana', group: 'dakuten', label: 'Hiragana Dakuten (25 Huruf)' },
    grammarIds: ['g_16'],
    stage: 'early',
    extraTasks: ['Bedakan bunyi ka/ga, sa/za, ha/ba/pa lewat audio', 'Cocokkan cepat kosakata kerja harian di Pasangan Cepat'],
  },
  {
    phase: 'Fase 1 · Kuasai Hiragana & Katakana',
    title: 'Hari 4 — Hiragana Yōon (きゃ・しゃ・ちゃ) + Evaluasi Hiragana',
    focusSummary: 'Menuntaskan bunyi gabungan yōon (33 huruf) dan menguji kelancaran membaca 104 Hiragana tanpa romaji.',
    minutes: 60,
    kanaTarget: { script: 'hiragana', group: 'yoon', label: 'Hiragana Yōon (きゃ〜りょ)' },
    grammarIds: ['g_16'],
    stage: 'early',
    extraTasks: ['Uji Quiz Hiragana hingga skor ≥ 80%', 'Mulai ketik Hiragana di Dikte & Ketik dengan Romaji: Off'],
  },
  {
    phase: 'Fase 1 · Kuasai Hiragana & Katakana',
    title: 'Hari 5 — Katakana Dasar (Gojūon Baris A – So)',
    focusSummary: 'Berkenalan dengan huruf Katakana untuk kata serapan (menu kafe, nama alat, konbini) dan kosakata belanja.',
    minutes: 60,
    kanaTarget: { script: 'katakana', group: 'gojuon', label: 'Katakana Gojūon (ア〜ソ)' },
    grammarIds: ['g_17'],
    stage: 'early',
    extraTasks: ['Perhatikan bentuk mirip Katakana (シ vs ツ, ソ vs ン)', 'Ulangi kotoba Hari 1–4 lewat Pasangan Cepat'],
  },
  {
    phase: 'Fase 1 · Kuasai Hiragana & Katakana',
    title: 'Hari 6 — Katakana Lanjutan (Baris Ta – N) + Makanan & Tempat',
    focusSummary: 'Menyelesaikan 46 huruf dasar Katakana dan langsung menggunakannya untuk membaca nama barang/tempat.',
    minutes: 60,
    kanaTarget: { script: 'katakana', group: 'gojuon', label: 'Katakana Gojūon Lengkap (タ〜ン)' },
    grammarIds: ['g_17'],
    stage: 'early',
    extraTasks: ['Kerjakan 10-Item Drill mode Katakana', 'Latih membaca & dikte nama makanan Katakana'],
  },
  {
    phase: 'Fase 1 · Kuasai Hiragana & Katakana',
    title: 'Hari 7 — Katakana Dakuten & Yōon (ガザダバパ・キャシャ)',
    focusSummary: 'Menguasai variasi bunyi Katakana termasuk kata serapan kerja seperti ロッカー, マニュアル, エアコン.',
    minutes: 60,
    kanaTarget: { script: 'katakana', group: 'dakuten', label: 'Katakana Dakuten & Yōon' },
    grammarIds: ['g_18'],
    stage: 'early',
    extraTasks: ['Uji Quiz Katakana hingga skor ≥ 80%', 'Matikan mode Romaji secara bertahap saat latihan'],
  },
  {
    phase: 'Fase 1 · Kuasai Hiragana & Katakana',
    title: 'Hari 8 — Campuran Kana + Kanji Angka Pertama',
    focusSummary: 'Transisi dari huruf Kana ke Kanji pertama (一〜十, 円, 時) sambil berlatih menulis langsung di kanvas dan memantapkan partikel は/が.',
    minutes: 65,
    kanaTarget: { script: 'mixed', group: 'all', label: 'Mixed Hiragana & Katakana Review' },
    grammarIds: ['g_15', 'g_18'],
    stage: 'early',
    extraTasks: ['Kerjakan Mixed Kana Drill (10 Soal)', 'Tulis kanji angka pertama di kanvas (mode Jiplak lalu Tulis dari Ingatan)'],
  },
  {
    phase: 'Fase 1 · Kuasai Hiragana & Katakana',
    title: 'Hari 9 — Membaca Kata & Kanji Waktu (日・月・火・水・木・金・土)',
    focusSummary: 'Mengenal kanji hari dan waktu serta mempraktikkan partikel tempat & arah (を・で・に・へ).',
    minutes: 65,
    kanaTarget: { script: 'mixed', group: 'all', label: 'Pemantapan Bacaan Kana + Kanji Waktu' },
    grammarIds: ['g_16', 'g_19'],
    stage: 'early',
    extraTasks: ['Latih Menulis Kanji & Kanji Match untuk kanji hari', 'Kerjakan 10 contoh soal terhubung membaca jam & tanggal'],
  },
  {
    phase: 'Fase 1 · Kuasai Hiragana & Katakana',
    title: 'Hari 10 — Kelulusan Fase Huruf & Evaluasi Awal (20 Soal)',
    focusSummary: 'Menuntaskan fondasi 208 Kana & kanji waktu/angka awal lalu mengikuti Ujian Evaluasi Fase Huruf (20 soal terkurasi) sebelum masuk Fase 2.',
    minutes: 70,
    kanaTarget: { script: 'mixed', group: 'all', label: 'Evaluasi Akhir Hiragana & Katakana' },
    grammarIds: ['g_20', 'g_21'],
    stage: 'early',
    checkpoint: {
      title: 'Ujian Evaluasi Fase Huruf & Kotoba Awal (20 Soal)',
      description: 'Menguji kelulusan Kana, kanji angka/waktu yang sudah dipelajari di Hari 8–10, dan partikel dasar sebelum masuk intensif A1–A2.',
      targetPct: 75,
      count: 20,
      focus: 'diagnostic',
    },
    extraTasks: ['Pastikan Romaji: Off dan kerjakan Ujian Evaluasi (20 Soal)', 'Latih Dikte Audio & Ketik untuk kotoba Fase 1'],
  },

  // Fase 2: Fondasi A1 ke A2 & Evaluasi Tengah (Hari 11–20)
  {
    phase: 'Fase 2 · Fondasi A1 ke A2',
    title: 'Hari 11 — Kata Kerja Dasar & Larangan Halus (〜ないでください)',
    focusSummary: 'Memperbanyak kosakata kerja harian A1 dan menguasai pola larangan sopan serta kemampuan (〜ことができます).',
    minutes: 70,
    grammarIds: ['g_22', 'g_07'],
    stage: 'early',
    extraTasks: ['Review antrean SM-2 kotoba Fase 1 lewat Pasangan Cepat', 'Tulis kanji kata kerja dasar di kanvas'],
  },
  {
    phase: 'Fase 2 · Fondasi A1 ke A2',
    title: 'Hari 12 — Urutan Kejadian (〜てから・〜前に) & Kanji Aktivitas',
    focusSummary: 'Menyusun urutan kegiatan sebelum dan sesudah kerja dengan kanji kata kerja dasar.',
    minutes: 70,
    grammarIds: ['g_23'],
    stage: 'early',
    extraTasks: ['Latih Menulis Kanji & Kanji Match untuk kanji aktivitas', 'Jawab 10 contoh soal terhubung urutan instruksi'],
  },
  {
    phase: 'Fase 2 · Fondasi A1 ke A2',
    title: 'Hari 13 — Perbandingan (〜より〜のほうが) & Kata Sifat A1',
    focusSummary: 'Membandingkan harga, jarak, dan kualitas barang dalam belanja sehari-hari.',
    minutes: 70,
    grammarIds: ['g_24'],
    stage: 'early',
    extraTasks: ['Uji kosakata sifat harian dengan Dikte Audio & Ketik', 'Kerjakan 10 contoh soal terhubung termasuk Choukai perbandingan'],
  },
  {
    phase: 'Fase 2 · Fondasi A1 ke A2',
    title: 'Hari 14 — Aturan & Larangan (〜てはいけません・〜なければ)',
    focusSummary: 'Memahami aturan tempat umum, rambu larangan, serta kewajiban pekerja.',
    minutes: 70,
    grammarIds: ['g_01', 'g_02'],
    stage: 'mid',
    extraTasks: ['Tulis & pasangkan kanji rambu larangan (立入禁止・撮影禁止)', 'Kerjakan 10 contoh soal terhubung termasuk membaca rambu'],
  },
  {
    phase: 'Fase 2 · Fondasi A1 ke A2',
    title: 'Hari 15 — Izin & Alasan (〜てもいい・〜ので) + Persiapan Evaluasi',
    focusSummary: 'Review seluruh pola A1 dan aturan dasar untuk menghadapi Ujian Evaluasi Fondasi A1 besok.',
    minutes: 70,
    grammarIds: ['g_03', 'g_04'],
    stage: 'mid',
    extraTasks: ['Selesaikan kartu Review Due lewat Pasangan Cepat & Dikte', 'Latih 10 soal Grammar Drill'],
  },
  {
    phase: 'Fase 2 · Fondasi A1 ke A2',
    title: 'Hari 16 — Evaluasi Fondasi A1 (Ujian Terkurasi 20 Soal)',
    focusSummary: 'Mengukur kesiapan A1 dengan Ujian Evaluasi 20 soal yang 100% hanya memakai kotoba, kanji & pola kalimat Hari 1–16.',
    minutes: 70,
    grammarIds: ['g_05'],
    stage: 'mid',
    checkpoint: {
      title: 'Ujian Evaluasi Fondasi A1 (20 Soal Terpadu)',
      description: 'Menggantikan Tryout JFT penuh sementara karena baru sebagian kanji & kosakata A2 dipelajari — seluruh soal 100% bisa dibaca.',
      targetPct: 75,
      count: 20,
      focus: 'week1',
    },
    extraTasks: ['Kerjakan Ujian Evaluasi Fondasi A1 (20 soal target ≥ 75%)', 'Ulangi kanji yang salah di mode Tulis dari Ingatan'],
  },
  {
    phase: 'Fase 2 · Fondasi A1 ke A2',
    title: 'Hari 17 — Belanja, Kasir & Permintaan Sopan (〜ていただけませんか)',
    focusSummary: 'Memasuki kotoba A2 belanja, kasir konbini, restoran, dan struktur permohonan sopan.',
    minutes: 70,
    grammarIds: ['g_05', 'g_06'],
    stage: 'mid',
    extraTasks: ['Cocokkan cepat kotoba Shopping & Dining di Pasangan Cepat', 'Kerjakan 10 contoh soal terhubung percakapan toko & kasir'],
  },
  {
    phase: 'Fase 2 · Fondasi A1 ke A2',
    title: 'Hari 18 — Kesehatan, Klinik & Alasan (〜たほうがいい・〜んです)',
    focusSummary: 'Kosakata gejala sakit, apotek, klinik, memberi saran, dan menjelaskan keluhan/alasan (〜んです).',
    minutes: 70,
    grammarIds: ['g_08', 'g_25', 'g_34'],
    stage: 'mid',
    extraTasks: ['Latih Dikte Audio kotoba Health & Safety', 'Kerjakan 10 contoh soal terhubung dialog klinik & aturan obat'],
  },
  {
    phase: 'Fase 2 · Fondasi A1 ke A2',
    title: 'Hari 19 — Pengalaman & Kalimat Syarat (〜たことがある・〜たら)',
    focusSummary: 'Menjelaskan pengalaman kerja sebelumnya dan syarat/kondisi operasional mesin.',
    minutes: 70,
    grammarIds: ['g_09', 'g_26'],
    stage: 'mid',
    extraTasks: ['Review kartu SM-2 jatuh tempo', 'Latih Menulis Kanji & Kanji Match tema Kerja & Prosedur'],
  },
  {
    phase: 'Fase 2 · Fondasi A1 ke A2',
    title: 'Hari 20 — Evaluasi Layanan & Kesehatan (Ujian Terkurasi 25 Soal)',
    focusSummary: 'Uji kemajuan hari ke-20 lewat Ujian Evaluasi 25 soal (100% materi Hari 1–20) dan pola keadaan hasil persiapan (〜てあります).',
    minutes: 75,
    grammarIds: ['g_10', 'g_35'],
    stage: 'mid',
    checkpoint: {
      title: 'Ujian Evaluasi Layanan, Klinik & Prosedur (25 Soal)',
      description: 'Menguji 4 seksi JFT menggunakan materi yang sudah dipelajari hingga Hari 20 tanpa kanji asing.',
      targetPct: 75,
      count: 25,
      focus: 'dokkai',
    },
    extraTasks: ['Selesaikan Ujian Evaluasi (25 Soal) target ≥ 75%', 'Perkuat kosakata yang masih ragu di Dikte & Ketik'],
  },

  // Fase 3: Penguasaan A2 Kerja, Choukai/Dokkai & Tryout Penuh (Hari 21–30)
  {
    phase: 'Fase 3 · Penguasaan A2 & Final CBT',
    title: 'Hari 21 — Kehidupan Apartemen & Rencana (〜てみる・〜つもり・〜予定)',
    focusSummary: 'Kosakata lingkungan tinggal, pemilahan sampah, perbaikan kerusakan, serta pola 〜てみる & 〜つもり/〜予定です.',
    minutes: 70,
    grammarIds: ['g_10', 'g_11', 'g_31'],
    stage: 'late',
    extraTasks: ['Latih Menulis Kanji untuk istilah apartemen & kehidupan', 'Kerjakan 10 contoh soal terhubung Daily Life'],
  },
  {
    phase: 'Fase 3 · Penguasaan A2 & Final CBT',
    title: 'Hari 22 — Transportasi & Perubahan (〜ようになる・〜てきます)',
    focusSummary: 'Kosakata transit kereta, bus, dan menggambarkan perubahan kebiasaan/kemampuan (〜ようになる・〜てきます).',
    minutes: 70,
    grammarIds: ['g_12', 'g_13', 'g_32'],
    stage: 'late',
    extraTasks: ['Tulis & pasangkan kanji Transportasi & Arah', 'Kerjakan 10 contoh soal terhubung petunjuk jalan & stasiun'],
  },
  {
    phase: 'Fase 3 · Penguasaan A2 & Final CBT',
    title: 'Hari 23 — Dunia Kerja A2, Bantuan & Batas Wajar (〜すぎる)',
    focusSummary: 'Kosakata shift, lembur, laporan kerja, penggunaan 〜てあげる/もらう/くれる, dan ungkapan berlebihan (〜すぎる).',
    minutes: 70,
    grammarIds: ['g_27', 'g_28', 'g_36'],
    stage: 'late',
    extraTasks: ['Uji cepat kotoba Workplace di Pasangan Cepat & Dikte', 'Latih 10 soal Grammar Studio khusus A2'],
  },
  {
    phase: 'Fase 3 · Penguasaan A2 & Final CBT',
    title: 'Hari 24 — Evaluasi Kerja & Choukai Intensif (Ujian Terkurasi 20 Soal)',
    focusSummary: 'Menguji kosakata prosedur resmi, kerja lapangan, kemungkinan (〜かもしれません), konfirmasi 〜かどうか, dan listening intensif.',
    minutes: 75,
    grammarIds: ['g_29', 'g_33', 'g_37'],
    stage: 'late',
    checkpoint: {
      title: 'Ujian Evaluasi Kerja & Choukai Intensif (20 Soal Audio)',
      description: 'Fokus mendengarkan percakapan kerja, instruksi, dan membaca pengumuman menggunakan materi Hari 1–24.',
      targetPct: 80,
      count: 20,
      focus: 'choukai',
    },
    extraTasks: ['Kerjakan Ujian Evaluasi Choukai (20 Soal) tanpa transkrip', 'Review kanji sulit di mode Tulis dari Ingatan'],
  },
  {
    phase: 'Fase 3 · Penguasaan A2 & Final CBT',
    title: 'Hari 25 — Prakiraan, Berita & Syarat Lanjutan (〜そうです・〜なら/〜ば)',
    focusSummary: 'Menguasai kabar angin (〜そうです), syarat 〜なら/〜ば, dan mempercepat hafalan sisa kotoba & kanji A2.',
    minutes: 70,
    grammarIds: ['g_29', 'g_30', 'g_38'],
    stage: 'late',
    extraTasks: ['Latih Pasangan Cepat & Dikte untuk kosakata A2 hari ini', 'Tulis kanji baru di kanvas hingga ingat bentuknya'],
  },
  {
    phase: 'Fase 3 · Penguasaan A2 & Final CBT',
    title: `Hari 26 — Penuntasan ${VOCAB_DATA.length} Kotoba, 250 Kanji & 40 Bunpo + Pasif/Keigo`,
    focusSummary: `Menuntaskan 100% seluruh ${VOCAB_DATA.length} kotoba, 250 kanji, kalimat pasif (〜(ら)れます), dan keigo layanan (お〜ください) sebelum 4 hari Simulasi Tryout penuh.`,
    minutes: 75,
    grammarIds: ['g_14', 'g_39', 'g_40'],
    stage: 'late',
    extraTasks: [`Pastikan 100% ${VOCAB_DATA.length} kotoba, 250 kanji & 40 bunpo tuntas hari ini`, 'Habiskan Review Due SM-2 & latih Choukai batas 2x putar'],
  },
  {
    phase: 'Fase 3 · Penguasaan A2 & Final CBT',
    title: 'Hari 27 — Simulasi CBT 1: Tryout JFT 1 (50 Soal Penuh)',
    focusSummary: `Setelah seluruh ${VOCAB_DATA.length} kotoba, 250 kanji & 40 bunpo dikuasai, jalani simulasi CBT penuh pertama (Tryout JFT 1) selama 60 menit.`,
    minutes: 90,
    grammarIds: ['g_05', 'g_27', 'g_40'],
    stage: 'late',
    tryoutId: 'tryout-jft-1',
    extraTasks: ['Kerjakan Tryout JFT 1 (50 soal penuh) tanpa furigana', 'Catat bagian terlemah untuk diperbaiki di Hari 28–29'],
  },
  {
    phase: 'Fase 3 · Penguasaan A2 & Final CBT',
    title: 'Hari 28 — Simulasi CBT 2: Tryout JFT 3 (Kerja & Prosedur)',
    focusSummary: 'Menguji kemampuan membaca & mendengarkan skenario kerja dan prosedur resmi lewat Tryout JFT 3 (50 soal CBT).',
    minutes: 90,
    grammarIds: ['g_04', 'g_09', 'g_30'],
    stage: 'late',
    tryoutId: 'tryout-jft-3',
    extraTasks: ['Kerjakan Tryout JFT 3 mode timer 60 menit', 'Review soal salah lewat Menulis Kanji & Dikte Kotoba'],
  },
  {
    phase: 'Fase 3 · Penguasaan A2 & Final CBT',
    title: 'Hari 29 — Simulasi CBT 3: Tryout JFT 4 (Layanan Publik)',
    focusSummary: 'Menguji kesiapan menghadapi bacaan memo, jadwal klinik, slip paket, keigo layanan, dan percakapan publik (target ≥ 190–200).',
    minutes: 90,
    grammarIds: ['g_27', 'g_40'],
    stage: 'late',
    tryoutId: 'tryout-jft-4',
    extraTasks: ['Kerjakan Tryout JFT 4 secara penuh', 'Targetkan skor ≥ 190–200/250'],
  },
  {
    phase: 'Fase 3 · Penguasaan A2 & Final CBT',
    title: 'Hari 30 — Simulasi Final: Tryout JFT 5 & Review Kesalahan (Target ≥ 200)',
    focusSummary: 'Gladi bersih akhir dengan Tryout JFT 5 (Gabungan A1–A2) dalam kondisi CBT 60 menit serta tinjau seluruh Bookmark & statistik Progress.',
    minutes: 90,
    grammarIds: ['g_01', 'g_15', 'g_25'],
    stage: 'late',
    tryoutId: 'tryout-jft-5',
    extraTasks: ['Kerjakan Tryout JFT 5 tanpa jeda dan verifikasi skor ≥ 200/250', 'Tinjau grafik skor Tryout di halaman Progres & istirahat cukup'],
  },
];

// Days 1..7 cover 105 foundational A1 words + all Kana; Days 8..26 distribute remaining 625 words & 250 kanji -> 100% syllabus complete before Tryouts on Days 27..30!
export const SCHEDULE_30_DAYS: ScheduleDay[] = (() => {
  const earlyVocabSlice = VOCAB_ORDERED.slice(0, 105);
  const mainVocabSlice = VOCAB_ORDERED.slice(105);

  const priorVocabSet = new Set<string>();
  const priorKanjiIdSet = new Set<string>();
  // Only start tracking taught Kanji characters once Kanji lessons begin (Day 8+)
  const priorKnownKanjiChars = new Set<string>();
  const priorGrammarSet = new Set<string>();

  return PLAN_30_META.map((meta, idx) => {
    let baseVocabIds: string[] = [];
    if (idx < 7) {
      baseVocabIds = chunkIds(earlyVocabSlice, idx, 7);
    } else if (idx < 26) {
      baseVocabIds = chunkIds(mainVocabSlice, idx - 7, 19).filter((id) => !priorVocabSet.has(id));
    } else if (idx === 26) {
      baseVocabIds = VOCAB_ORDERED.slice(0, 25).map((v) => v.id);
    } else if (idx === 27) {
      baseVocabIds = VOCAB_ORDERED.slice(25, 50).map((v) => v.id);
    } else if (idx === 28) {
      baseVocabIds = VOCAB_ORDERED.slice(50, 75).map((v) => v.id);
    } else {
      baseVocabIds = VOCAB_ORDERED.slice(-25).map((v) => v.id);
    }

    let baseKanjiIds: string[] = [];
    if (idx >= 7 && idx < 26) {
      baseKanjiIds = chunkIds(KANJI_ORDERED, idx - 7, 19).filter((id) => !priorKanjiIdSet.has(id));
    } else if (idx >= 26) {
      const start = ((idx - 26) * 15) % Math.max(1, KANJI_ORDERED.length - 15);
      baseKanjiIds = KANJI_ORDERED.slice(start, start + 15).map((k) => k.id);
    }

    const dayId = `30d-${idx + 1}`;
    const built = buildDailyScheduleArtifacts({
      dayId,
      dayIndex: idx + 100,
      baseVocabIds,
      baseKanjiIds,
      grammarIds: meta.grammarIds,
      kanaTarget: meta.kanaTarget,
      priorVocabSet,
      priorKanjiIdSet,
      priorKnownKanjiChars,
    });

    for (const vid of built.vocabIds) {
      priorVocabSet.add(vid);
      if (idx >= 7) {
        const vItem = VOCAB_BY_ID[vid];
        if (vItem) {
          for (const ch of extractKanjiChars(vItem.kanji)) {
            priorKnownKanjiChars.add(ch);
          }
        }
      }
    }
    for (const kid of built.kanjiIds) {
      priorKanjiIdSet.add(kid);
      const kItem = KANJI_BY_ID[kid];
      if (kItem) priorKnownKanjiChars.add(kItem.kanji);
    }
    for (const gid of meta.grammarIds) {
      priorGrammarSet.add(gid);
    }

    const checkpointExam = meta.checkpoint
      ? {
          title: meta.checkpoint.title,
          description: meta.checkpoint.description,
          targetPct: meta.checkpoint.targetPct,
          questionIds: buildCumulativeCheckpointExam({
            examId: `${dayId}-exam`,
            cumVocabIds: [...priorVocabSet],
            cumKanjiIds: [...priorKanjiIdSet],
            cumGrammarIds: [...priorGrammarSet],
            knownKanjiChars: new Set(priorKnownKanjiChars),
            count: meta.checkpoint.count,
            focus: meta.checkpoint.focus,
            seed: idx + 100,
          }),
        }
      : undefined;

    return {
      id: dayId,
      track: '30d' as const,
      dayNumber: idx + 1,
      phase: meta.phase,
      title: meta.title,
      focusSummary: meta.focusSummary,
      estimatedMinutes: meta.minutes,
      dailyBlocks: buildDailyBlocks30D(meta, idx),
      kanaTarget: meta.kanaTarget,
      vocabIds: built.vocabIds,
      kanjiIds: built.kanjiIds,
      grammarIds: meta.grammarIds,
      sampleQuestionIds: built.sampleQuestionIds,
      checkpointExam,
      recommendedTryoutId: meta.tryoutId,
      checklistTasks: [
        ...(meta.kanaTarget ? [`Latih ${meta.kanaTarget.label} (audio & drill cepat)`] : []),
        `Pelajari ${built.vocabIds.length} kotoba (Pasangan Cepat & Dikte Audio)`,
        ...(built.kanjiIds.length > 0 ? [`Tulis & kuasai ${built.kanjiIds.length} kanji dasar di kanvas`] : []),
        ...meta.extraTasks,
      ],
    };
  });
})();

// ============================================================================
// TRACK 0: JALUR KILAT 14 HARI (PROGRAM INTENSIF 6 JAM/HARI · 84 JAM)
// ============================================================================
interface Plan14Meta {
  phase: string;
  title: string;
  target: string;
  focusSummary: string;
  minutes: number;
  grammarIds: string[];
  checkpoint?: {
    title: string;
    description: string;
    targetPct: number;
    count: number;
    focus: 'diagnostic' | 'week1' | 'dokkai' | 'choukai';
  };
  tryoutId?: ScheduleDay['recommendedTryoutId'];
  extraTasks: string[];
}

function buildCumulativeCheckpointExam(params: {
  examId: string;
  cumVocabIds: string[];
  cumKanjiIds: string[];
  cumGrammarIds: string[];
  knownKanjiChars: Set<string>;
  count: number;
  focus: 'diagnostic' | 'week1' | 'dokkai' | 'choukai';
  seed: number;
}): string[] {
  const {
    examId,
    cumVocabIds,
    cumKanjiIds,
    cumGrammarIds,
    knownKanjiChars,
    count,
    focus,
    seed,
  } = params;

  const cumVocabs = cumVocabIds.map((id) => VOCAB_BY_ID[id]).filter(Boolean);
  const cumKanjis = cumKanjiIds.map((id) => KANJI_BY_ID[id]).filter(Boolean);
  const cumGrammars = cumGrammarIds.map((id) => GRAMMAR_BY_ID[id]).filter(Boolean);

  const rotate = <T,>(arr: T[], offset: number): T[] => {
    if (arr.length === 0) return [];
    const s = ((offset % arr.length) + arr.length) % arr.length;
    return [...arr.slice(s), ...arr.slice(0, s)];
  };

  const pickDistractors = (target: VocabItem, n = 5): VocabItem[] => {
    const others = cumVocabs.filter((v) => v.id !== target.id);
    const samePos = others.filter((v) => v.pos === target.pos);
    const ordered = [...samePos, ...others.filter((v) => v.pos !== target.pos)];
    return rotate(ordered, seed + target.id.length * 7).slice(0, n);
  };

  const allKnownInText = (text: string): boolean =>
    extractKanjiChars(text).every((ch) => knownKanjiChars.has(ch));

  const readableVocabSentences = rotate(
    cumVocabs.filter((v) => allKnownInText(v.exampleJp)),
    seed * 3 + 5
  );
  const readableGrammarExercises = rotate(
    cumGrammars.flatMap((g) =>
      g.exercises
        .filter((ex) => allKnownInText(`${ex.promptBefore}${ex.promptAfter}${ex.options.join(' ')}`))
        .map((ex) => ({ g, ex }))
    ),
    seed * 5 + 2
  );
  const readableGrammarAudio = rotate(
    cumGrammars.flatMap((g) => g.examples.map((ex) => ({ g, ex }))),
    seed * 7 + 1
  );
  const readableVocabAudio = rotate(
    cumVocabs.filter((v) => v.exampleJp && v.exampleEn),
    seed * 11 + 3
  );

  // Target section quotas based on exam focus
  const quotas: Record<'vocab' | 'kanji' | 'reading' | 'grammar' | 'listening', number> =
    focus === 'diagnostic'
      ? { vocab: 4, kanji: 3, reading: 4, grammar: 5, listening: 4 } // 20 soal
      : focus === 'week1'
        ? { vocab: 5, kanji: 4, reading: 5, grammar: 6, listening: 5 } // 25 soal
        : focus === 'dokkai'
          ? { vocab: 3, kanji: 2, reading: 7, grammar: 5, listening: 3 } // 20 soal
          : { vocab: 2, kanji: 2, reading: 3, grammar: 4, listening: 9 }; // 20 soal (choukai)

  const qIds: string[] = [];
  let qNum = 0;
  const pushExamQ = (q: Omit<TryoutQuestion, 'id'>) => {
    qNum++;
    const id = `${examId}-q${qNum}`;
    const fullQ: TryoutQuestion = { ...q, id };
    DAILY_QUESTION_MAP[id] = fullQ;
    TRYOUT_QUESTION_MAP[id] = fullQ;
    qIds.push(id);
  };

  // 1. Vocab Questions (kanji reading / meaning — strictly readable using knownKanjiChars)
  const kanjiKnownVocabs = cumVocabs.filter((v) => allKnownInText(v.kanji));
  const vocabCandidates = rotate(
    kanjiKnownVocabs.length >= quotas.vocab ? kanjiKnownVocabs : cumVocabs,
    seed * 2 + 1
  );
  for (let i = 0; i < quotas.vocab && i < vocabCandidates.length; i++) {
    const v = vocabCandidates[i];
    const d = pickDistractors(v);
    const displayTerm = allKnownInText(v.kanji) ? v.kanji : v.reading;
    if (i % 2 === 0 && displayTerm !== v.reading) {
      const built = buildOptionsDeterministic(
        { label: '', jp: v.reading, en: v.meaning },
        d.map((x) => ({ label: '', jp: x.reading, en: x.meaning })),
        seed + qNum
      );
      pushExamQ({
        section: 'Script & Vocabulary',
        questionType: 'kanji-reading',
        promptInstruction: 'Pilih cara baca Hiragana yang tepat untuk kata yang sudah dipelajari.',
        stemJp: `「${displayTerm}」の よみかたは どれですか。`,
        options: built.options,
        correctIndex: built.correctIndex,
        explanation: `「${displayTerm}」dibaca ${v.reading} dan berarti "${v.meaning}".`,
        takeaway: `Kosakata terpelajari: ${displayTerm} (${v.reading}) = ${v.meaning}.`,
      });
    } else {
      const built = buildOptionsDeterministic(
        { label: '', jp: v.meaning },
        d.map((x) => ({ label: '', jp: x.meaning })),
        seed + qNum
      );
      pushExamQ({
        section: 'Script & Vocabulary',
        questionType: 'context-vocab',
        promptInstruction: 'Pilih arti bahasa Indonesia yang tepat untuk kosakata berikut.',
        stemJp: `「${displayTerm}」の いみは どれですか。`,
        stemReading: v.reading !== displayTerm ? v.reading : undefined,
        options: built.options,
        correctIndex: built.correctIndex,
        explanation: `「${displayTerm}」(${v.reading}) berarti "${v.meaning}".`,
        takeaway: `Ingat pasangan kata ${displayTerm} = ${v.meaning}.`,
      });
    }
  }

  // 2. Kanji Questions (meaning & compound reading strictly using knownKanjiChars)
  const kanjiCandidates = rotate(cumKanjis, seed * 3 + 7);
  for (let i = 0; i < quotas.kanji && i < kanjiCandidates.length; i++) {
    const k = kanjiCandidates[i];
    const otherKanjis = cumKanjis.filter((x) => x.id !== k.id);
    if (i % 2 === 0) {
      const built = buildOptionsDeterministic(
        { label: '', jp: k.meaning },
        rotate(otherKanjis, seed + i).slice(0, 5).map((x) => ({ label: '', jp: x.meaning })),
        seed + qNum
      );
      pushExamQ({
        section: 'Script & Vocabulary',
        questionType: 'kanji-reading',
        promptInstruction: 'Pilih arti yang tepat untuk kanji yang sudah dipelajari.',
        stemJp: `かんじ「${k.kanji}」の いみは どれですか。`,
        stemReading: `On: ${k.onyomi} · Kun: ${k.kunyomi}`,
        options: built.options,
        correctIndex: built.correctIndex,
        explanation: `Kanji「${k.kanji}」berarti "${k.meaning}".`,
        takeaway: `Kanji terpelajari: ${k.kanji} = ${k.meaning}.`,
      });
    } else {
      const comp = k.compounds.find((c) => allKnownInText(c.word));
      const stemWord = comp ? comp.word : k.kanji;
      const singleR =
        k.kunyomi && k.kunyomi !== '—' ? k.kunyomi.split('・')[0] : k.onyomi.split('・')[0];
      const correctR = comp ? comp.reading : singleR;
      const compMean = comp ? comp.meaning : k.meaning;
      const built = buildOptionsDeterministic(
        { label: '', jp: correctR, en: compMean },
        rotate(otherKanjis, seed + i * 2)
          .slice(0, 6)
          .map((x) => {
            const xc = x.compounds.find((c) => allKnownInText(c.word));
            const xr =
              x.kunyomi && x.kunyomi !== '—'
                ? x.kunyomi.split('・')[0]
                : x.onyomi.split('・')[0];
            return {
              label: '',
              jp: comp && xc ? xc.reading : xr,
              en: comp && xc ? xc.meaning : x.meaning,
            };
          }),
        seed + qNum
      );
      pushExamQ({
        section: 'Script & Vocabulary',
        questionType: 'kanji-reading',
        promptInstruction: 'Pilih cara baca yang benar untuk kanji/kata majemuk berikut.',
        stemJp: `「${stemWord}」の よみかたは どれですか。`,
        options: built.options,
        correctIndex: built.correctIndex,
        explanation: `「${stemWord}」dibaca ${correctR} (${compMean}).`,
        takeaway: `Bacaan kanji: ${stemWord} = ${correctR}.`,
      });
    }
  }

  // 3. Reading / Context Sentences (strictly 100% readable kanji)
  const readingPool =
    readableVocabSentences.length >= quotas.reading
      ? readableVocabSentences
      : rotate(cumVocabs, seed);
  for (let i = 0; i < quotas.reading && i < readingPool.length; i++) {
    const v = readingPool[i];
    const term = cleanPrimaryTerm(v.kanji);
    const canBlank = term.length >= 2 && v.exampleJp.includes(term);
    const d = pickDistractors(v);

    if (canBlank && i % 2 === 0) {
      const blanked = annotateUnknownKanjiInline(v.exampleJp.replace(term, '[ ___ ]'), knownKanjiChars);
      const built = buildOptionsDeterministic(
        { label: '', jp: term, reading: cleanPrimaryTerm(v.reading), en: v.meaning },
        d.map((x) => ({
          label: '',
          jp: cleanPrimaryTerm(x.kanji),
          reading: cleanPrimaryTerm(x.reading),
          en: x.meaning,
        })),
        seed + qNum
      );
      pushExamQ({
        section: 'Reading Comprehension',
        questionType: 'context-vocab',
        promptInstruction: 'Lengkapi kalimat bacaan berikut dengan kosakata yang tepat.',
        stemJp: blanked,
        stemReading: v.exampleReading.replace(cleanPrimaryTerm(v.reading), '[ ___ ]'),
        options: built.options,
        correctIndex: built.correctIndex,
        explanation: `Kata yang tepat adalah「${term}」(${v.reading} = ${v.meaning}). Arti kalimat: "${v.exampleEn}"`,
        takeaway: `Pahami konteks kalimat: ${v.exampleJp}`,
      });
    } else {
      const cleanStem = annotateUnknownKanjiInline(v.exampleJp, knownKanjiChars);
      const built = buildOptionsDeterministic(
        { label: '', jp: v.exampleEn },
        d.map((x) => ({ label: '', jp: x.exampleEn })),
        seed + qNum
      );
      pushExamQ({
        section: 'Reading Comprehension',
        questionType: 'reading-passage',
        promptInstruction: 'Pilih arti yang tepat untuk kalimat bacaan berikut.',
        stemJp: cleanStem,
        stemReading: v.exampleReading,
        options: built.options,
        correctIndex: built.correctIndex,
        explanation: `Kalimat "${v.exampleJp}" (${v.exampleReading}) berarti "${v.exampleEn}".`,
        takeaway: `Kenali kata kunci「${v.kanji}」untuk memahami kalimat cepat.`,
      });
    }
  }

  // 4. Grammar & Conversation Exercises (strictly from cumGrammarIds)
  for (let i = 0; i < quotas.grammar && i < readableGrammarExercises.length; i++) {
    const { g, ex } = readableGrammarExercises[i];
    const stemJp = annotateUnknownKanjiInline(
      `${ex.promptBefore}[ ___ ]${ex.promptAfter}`,
      knownKanjiChars
    );
    const optItems: TryoutOption[] = ex.options.map((optStr, oIdx) => ({
      label: ['A', 'B', 'C', 'D'][oIdx] ?? String(oIdx + 1),
      jp: optStr,
      reading: toOptionReading(optStr),
    }));
    pushExamQ({
      section: 'Conversation & Expression',
      questionType: 'dialogue-response',
      promptInstruction: `Pilih pola atau ungkapan yang tepat (${g.pattern}).`,
      stemJp,
      stemReading: ex.promptReading,
      options: optItems,
      correctIndex: ex.correctIndex,
      explanation: `${ex.explanation} (${ex.promptEn})`,
      takeaway: `Pola teruji: ${g.pattern} — ${g.title}.`,
    });
  }

  // 5. Listening Questions (from cumGrammars examples & cumVocabs audio sentences)
  for (let i = 0; i < quotas.listening; i++) {
    if (i < readableGrammarAudio.length) {
      const { g, ex } = readableGrammarAudio[i];
      const distractors = ALL_GRAMMAR_EXAMPLES.filter((x) => x.en !== ex.en)
        .slice((seed + i * 3) % 20, ((seed + i * 3) % 20) + 6)
        .map((x) => ({ label: '', jp: x.en }));
      const built = buildOptionsDeterministic({ label: '', jp: ex.en }, distractors, seed + qNum);
      pushExamQ({
        section: 'Listening Comprehension',
        questionType: 'listening-qa',
        promptInstruction: 'Putar audio kalimat (maksimal 2x seperti ujian asli), lalu pilih maksudnya.',
        stemJp: 'おんせいを きいて、ただしい いみを えらんで ください。',
        audioDialogue: [{ speaker: 'A', jp: ex.jp, reading: ex.reading, en: ex.en }],
        options: built.options,
        correctIndex: built.correctIndex,
        explanation: `Audio: "${ex.jp}" (${ex.reading}) = "${ex.en}". Situasi: ${ex.scenario}.`,
        takeaway: `Tangkap pola ${g.pattern} saat mendengarkan percakapan.`,
      });
    } else if (readableVocabAudio.length > 0) {
      const v = readableVocabAudio[i % readableVocabAudio.length];
      const distractors = pickDistractors(v).map((x) => ({ label: '', jp: x.exampleEn }));
      const built = buildOptionsDeterministic(
        { label: '', jp: v.exampleEn },
        distractors,
        seed + qNum
      );
      pushExamQ({
        section: 'Listening Comprehension',
        questionType: 'listening-qa',
        promptInstruction: 'Putar audio kalimat berikut, lalu pilih arti yang paling tepat.',
        stemJp: 'おんせいを きいて、ただしい いみを えらんで ください。',
        audioDialogue: [{ speaker: 'A', jp: v.exampleJp, reading: v.exampleReading, en: v.exampleEn }],
        options: built.options,
        correctIndex: built.correctIndex,
        explanation: `Audio: "${v.exampleJp}" (${v.exampleReading}) = "${v.exampleEn}".`,
        takeaway: `Perhatikan kata kunci「${v.kanji}」(${v.meaning}) dalam audio.`,
      });
    }
  }

  return qIds.slice(0, count);
}

const DAILY_BLOCKS_14D: ScheduleDailyBlock[] = [
  { topic: 'Kotoba (50+ kata baru + review)', minutes: 60, note: 'Ulangi kosakata hari sebelumnya setiap pagi & malam' },
  { topic: 'Kanji', minutes: 30, note: 'Kanji A1–A2 & kata majemuk tanpa furigana' },
  { topic: 'Bunpou', minutes: 90, note: '20 pola prioritas + bentuk kamus, potensial & pasif' },
  { topic: 'Dokkai', minutes: 60, note: 'Pengumuman, pesan kerja, jadwal & rambu' },
  { topic: 'Choukai', minutes: 90, note: 'Percakapan kerja, instruksi & informasi lisan' },
  { topic: 'Latihan soal', minutes: 30, note: '10 soal harian terhubung + evaluasi kesalahan' },
];

const PLAN_14_META: Plan14Meta[] = [
  {
    phase: 'Minggu 1 · Fondasi & Konjugasi Inti (Hari 1–7)',
    title: 'Hari 1 — Tes kemampuan dan review N5',
    target: 'Menemukan kelemahan',
    focusSummary: 'Mengukur fondasi awal lewat Ujian Diagnostik N5 (20 soal khusus materi Hari 1 yang 100% bisa dibaca tanpa kanji asing) sambil me-review partikel dasar は・が・を・で・に・へ.',
    minutes: 360,
    grammarIds: ['g_15', 'g_16', 'g_21'],
    checkpoint: {
      title: 'Ujian Diagnostik N5 & Kotoba Awal (20 Soal)',
      description: 'Menguji penguasaan partikel dasar, huruf/kotoba awal, membaca kalimat pendek, dan listening N5 — 100% memakai materi Hari 1 tanpa kanji yang belum dipelajari.',
      targetPct: 75,
      count: 20,
      focus: 'diagnostic',
    },
    extraTasks: [
      'Kerjakan Ujian Diagnostik N5 (20 Soal) di bawah untuk memetakan kelemahan awal',
      'Ulangi kotoba & partikel dasar (は・が・を・で・に・へ) di pagi & malam hari',
    ],
  },
  {
    phase: 'Minggu 1 · Fondasi & Konjugasi Inti (Hari 1–7)',
    title: 'Hari 2 — Kata kerja dan perubahan bentuk',
    target: 'Menguasai bentuk dasar',
    focusSummary: 'Menguasai bentuk kamus (辞書形), bentuk ます, pengelompokan kata kerja golongan I/II/III, batas waktu (〜までに), serta permintaan sopan (〜てください).',
    minutes: 360,
    grammarIds: ['g_17', 'g_18', 'g_20'],
    extraTasks: [
      'Latih perubahan bentuk kamus ↔ bentuk ます untuk kata kerja harian',
      'Ulangi 60 kotoba Hari 1 sebelum tidur dan keesokan paginya',
    ],
  },
  {
    phase: 'Minggu 1 · Fondasi & Konjugasi Inti (Hari 1–7)',
    title: 'Hari 3 — Bentuk て, ない, た',
    target: 'Memahami perubahan kata kerja',
    focusSummary: 'Memahami konjugasi て・ない・た serta pola aturan wajib/izin: 〜てください, 〜てもいいです, 〜てはいけません, 〜なくてもいいです, dan 〜なければなりません.',
    minutes: 360,
    grammarIds: ['g_01', 'g_02', 'g_03', 'g_04'],
    extraTasks: [
      'Latih konjugasi て, ない, た hingga otomatis tanpa melihat tabel',
      'Kerjakan 10 soal terhubung & review kotoba hari sebelumnya pagi/malam',
    ],
  },
  {
    phase: 'Minggu 1 · Fondasi & Konjugasi Inti (Hari 1–7)',
    title: 'Hari 4 — Bentuk potensial dan pengalaman',
    target: 'Bisa menyatakan kemampuan',
    focusSummary: 'Menguasai bentuk potensial (可能形) & 〜ことができます untuk menyatakan kemampuan serta 〜たことがあります untuk pengalaman dan 〜てみます.',
    minutes: 360,
    grammarIds: ['g_05', 'g_08', 'g_22'],
    extraTasks: [
      'Bandingkan bentuk kamus vs bentuk potensial (書ける・話せる・できる)',
      'Praktikkan kalimat pengalaman kerja (〜たことがあります) dengan audio',
    ],
  },
  {
    phase: 'Minggu 1 · Fondasi & Konjugasi Inti (Hari 1–7)',
    title: 'Hari 5 — Keinginan, tujuan, dan alasan',
    target: '～たい、～つもり、～から',
    focusSummary: 'Menyatakan keinginan (〜たい), niat & rencana (〜つもりです・〜予定です), serta alasan dan sebab (〜ので・〜から・〜んです).',
    minutes: 360,
    grammarIds: ['g_07', 'g_19', 'g_31', 'g_34'],
    extraTasks: [
      'Latih membedakan alasan kasual (〜から), sopan/objektif (〜ので), dan penjelas (〜んです)',
      'Ulangi kotoba Hari 4 pada sesi pagi & malam',
    ],
  },
  {
    phase: 'Minggu 1 · Fondasi & Konjugasi Inti (Hari 1–7)',
    title: 'Hari 6 — Perbandingan dan kata sifat',
    target: '～より、～ほうが',
    focusSummary: 'Membandingkan dua hal (〜より〜のほうが・一番), kata sifat い/な dengan 〜やすい/〜にくい, dan ungkapan berlebihan 〜すぎる.',
    minutes: 360,
    grammarIds: ['g_14', 'g_27', 'g_36'],
    extraTasks: [
      'Drill kata sifat い/な & bentuk negatif/lampaunya (高くない・静かじゃない)',
      'Kerjakan 10 soal terhubung perbandingan harga, jarak & sifat benda',
    ],
  },
  {
    phase: 'Minggu 1 · Fondasi & Konjugasi Inti (Hari 1–7)',
    title: 'Hari 7 — Review dan simulasi',
    target: 'Evaluasi minggu pertama',
    focusSummary: 'Evaluasi Minggu 1 lewat Ujian Evaluasi Minggu 1 (25 soal terpadu — 100% memakai kotoba, kanji & bunpou Hari 1–7 sehingga seluruh soal bisa dibaca tanpa menebak kanji Minggu 2).',
    minutes: 360,
    grammarIds: ['g_06', 'g_10', 'g_12', 'g_23'],
    checkpoint: {
      title: 'Ujian Evaluasi Minggu 1 (25 Soal Terpadu · 4 Seksi)',
      description: 'Menggantikan Tryout JFT penuh sementara karena materi baru berjalan 58% — seluruh 25 soal hanya menguji kotoba, kanji & pola kalimat Hari 1–7 tanpa kanji asing.',
      targetPct: 75,
      count: 25,
      focus: 'week1',
    },
    extraTasks: [
      'Kerjakan Ujian Evaluasi Minggu 1 (25 Soal) dengan target skor ≥ 75%',
      'Review semua antrean SRS kotoba & kanji Minggu 1 (Hari 1–6)',
    ],
  },
  {
    phase: 'Minggu 2 · A2 Intensif, Konteks & Simulasi (Hari 8–14)',
    title: 'Hari 8 — Tata bahasa N4 penting',
    target: 'Memperkuat pemahaman',
    focusSummary: 'Memperkuat tata bahasa N4 kunci: syarat & pengandaian (〜たら・〜なら・〜ば・〜なければ), kontras (〜のに・〜ても), pendapat (〜と思います), dan bentuk pasif (〜られます).',
    minutes: 360,
    grammarIds: ['g_25', 'g_26', 'g_28', 'g_38', 'g_39'],
    extraTasks: [
      'Pahami perubahan bentuk pasif (〜(ら)れます) dalam aturan & pengumuman',
      'Bedakan penggunaan 〜のに (padahal) dan 〜ので (karena)',
    ],
  },
  {
    phase: 'Minggu 2 · A2 Intensif, Konteks & Simulasi (Hari 8–14)',
    title: 'Hari 9 — Percakapan pekerjaan',
    target: 'Bahasa di tempat kerja',
    focusSummary: 'Melatih bahasa di tempat kerja: memberi/menerima bantuan (〜てあげます/もらいます/くれます), persiapan (〜ておきます・〜てあります), dan keigo layanan/kerja (お〜ください).',
    minutes: 360,
    grammarIds: ['g_09', 'g_11', 'g_29', 'g_35', 'g_40'],
    extraTasks: [
      'Latih dialog percakapan kerja (会話と表現) bersama skenario Irodori/Erin',
      'Ulangi kotoba kategori Workplace pagi dan malam hari',
    ],
  },
  {
    phase: 'Minggu 2 · A2 Intensif, Konteks & Simulasi (Hari 8–14)',
    title: 'Hari 10 — Situasi sehari-hari',
    target: 'Belanja, transportasi, rumah sakit',
    focusSummary: 'Menguasai kosakata & percakapan belanja, transportasi, dan rumah sakit menggunakan pola waktu (〜とき), perubahan kondisi (〜ようになります・〜てきます), dan dugaan (〜かもしれません).',
    minutes: 360,
    grammarIds: ['g_24', 'g_32', 'g_33'],
    extraTasks: [
      'Drill kosakata Health & Safety, Shopping, dan Transportation',
      'Kerjakan 10 soal harian terhubung dialog kasir, klinik & stasiun',
    ],
  },
  {
    phase: 'Minggu 2 · A2 Intensif, Konteks & Simulasi (Hari 8–14)',
    title: 'Hari 11 — Membaca pengumuman dan pesan',
    target: 'Membaca cepat',
    focusSummary: 'Latihan membaca cepat (読解) dan memahami informasi tidak langsung (〜そうです・〜と言っていました・〜かどうか) melalui Ujian Evaluasi Dokkai 20 soal sesuai materi Hari 1–11.',
    minutes: 360,
    grammarIds: ['g_13', 'g_30', 'g_37'],
    checkpoint: {
      title: 'Ujian Evaluasi Dokkai & Pola N4 (20 Soal Terhubung)',
      description: 'Ujian fokus bacaan cepat (読解) dan tata bahasa N4 menggunakan materi yang sudah dipelajari hingga Hari 11 sebelum seluruh kosakata tuntas di Hari 12.',
      targetPct: 75,
      count: 20,
      focus: 'dokkai',
    },
    extraTasks: [
      'Kerjakan Ujian Evaluasi Dokkai (20 Soal) dengan fokus kecepatan baca',
      'Latih membedakan 〜そうです kabar angin vs kelihatannya tanpa furigana',
    ],
  },
  {
    phase: 'Minggu 2 · A2 Intensif, Konteks & Simulasi (Hari 8–14)',
    title: 'Hari 12 — Listening intensif',
    target: 'Memahami percakapan',
    focusSummary: `Menuntaskan seluruh ${VOCAB_DATA.length} kotoba, 250 kanji & 40 bunpo, lalu mengikuti Ujian Evaluasi Choukai Intensif (20 soal audio) sebagai gerbang menuju Tryout JFT penuh besok.`,
    minutes: 360,
    grammarIds: ['g_28', 'g_30', 'g_40'],
    checkpoint: {
      title: 'Ujian Evaluasi Choukai Intensif (20 Soal Audio)',
      description: `Menuntaskan seluruh ${VOCAB_DATA.length} kotoba & 250 kanji hari ini, lalu menguji pendengaran percakapan, instruksi, dan pengumuman lisan (maksimal 2x putar).`,
      targetPct: 80,
      count: 20,
      focus: 'choukai',
    },
    extraTasks: [
      `Pastikan seluruh ${VOCAB_DATA.length} kotoba, 250 kanji & 40 pola bunpo tuntas hari ini`,
      'Kerjakan Ujian Evaluasi Choukai (20 Soal) tanpa membuka transkrip dulu',
    ],
  },
  {
    phase: 'Minggu 2 · A2 Intensif, Konteks & Simulasi (Hari 8–14)',
    title: 'Hari 13 — Simulasi JFT-Basic',
    target: 'Evaluasi akhir',
    focusSummary: `Setelah 100% kosakata (${VOCAB_DATA.length} kata), 250 kanji, dan 40 tata bahasa dikuasai di Hari 1–12, jalani simulasi penuh Tryout JFT 5 (50 soal CBT / 60 menit) untuk target lulus ≥ 200/250.`,
    minutes: 360,
    grammarIds: ['g_05', 'g_22', 'g_31'],
    tryoutId: 'tryout-jft-5',
    extraTasks: [
      'Kerjakan Tryout JFT 5 secara penuh (target lulus ≥ 200/250)',
      'Evaluasi skor per seksi (文字と語彙, 会話と表現, 聴解, 読解)',
    ],
  },
  {
    phase: 'Minggu 2 · A2 Intensif, Konteks & Simulasi (Hari 8–14)',
    title: 'Hari 14 — Review kesalahan dan simulasi',
    target: 'Kesiapan ujian',
    focusSummary: 'Membedah seluruh soal salah & bookmark, membersihkan antrean Review Due SM-2, dan menguji ulang kesiapan lewat Tryout JFT 4 (50 soal) menjelang ujian resmi.',
    minutes: 360,
    grammarIds: ['g_01', 'g_02', 'g_23', 'g_26'],
    tryoutId: 'tryout-jft-4',
    extraTasks: [
      'Buka halaman Progres & bedah kesalahan Tryout sebelumnya per seksi',
      'Kerjakan Tryout JFT 4 atau ulangi 50 kosakata penting sebelum hari ujian',
    ],
  },
];

// Days 1..12 distribute all 730 vocab (~60/day) and 250 kanji (~21/day) so 100% syllabus is mastered before Tryout JFT on Days 13..14!
export const SCHEDULE_14_DAYS: ScheduleDay[] = (() => {
  const priorVocabSet = new Set<string>();
  const priorKanjiIdSet = new Set<string>();
  const priorKnownKanjiChars = new Set<string>();
  const priorGrammarSet = new Set<string>();

  return PLAN_14_META.map((meta, idx) => {
    const baseVocabIds =
      idx < 12
        ? chunkIds(VOCAB_ORDERED, idx, 12).filter((id) => !priorVocabSet.has(id))
        : idx === 12
          ? VOCAB_ORDERED.slice(-50).map((v) => v.id)
          : VOCAB_ORDERED.slice(0, 50).map((v) => v.id);

    const baseKanjiIds =
      idx < 12
        ? chunkIds(KANJI_ORDERED, idx, 12).filter((id) => !priorKanjiIdSet.has(id))
        : idx === 12
          ? KANJI_ORDERED.slice(-25).map((k) => k.id)
          : KANJI_ORDERED.slice(0, 25).map((k) => k.id);

    const dayId = `14d-${idx + 1}`;
    const built = buildDailyScheduleArtifacts({
      dayId,
      dayIndex: idx + 200,
      baseVocabIds,
      baseKanjiIds,
      grammarIds: meta.grammarIds,
      priorVocabSet,
      priorKanjiIdSet,
      priorKnownKanjiChars,
    });

    for (const vid of built.vocabIds) {
      priorVocabSet.add(vid);
      const vItem = VOCAB_BY_ID[vid];
      if (vItem) {
        for (const ch of extractKanjiChars(vItem.kanji)) {
          priorKnownKanjiChars.add(ch);
        }
      }
    }
    for (const kid of built.kanjiIds) {
      priorKanjiIdSet.add(kid);
      const kItem = KANJI_BY_ID[kid];
      if (kItem) priorKnownKanjiChars.add(kItem.kanji);
    }
    for (const gid of meta.grammarIds) {
      priorGrammarSet.add(gid);
    }

    const checkpointExam = meta.checkpoint
      ? {
          title: meta.checkpoint.title,
          description: meta.checkpoint.description,
          targetPct: meta.checkpoint.targetPct,
          questionIds: buildCumulativeCheckpointExam({
            examId: `${dayId}-exam`,
            cumVocabIds: [...priorVocabSet],
            cumKanjiIds: [...priorKanjiIdSet],
            cumGrammarIds: [...priorGrammarSet],
            knownKanjiChars: new Set(priorKnownKanjiChars),
            count: meta.checkpoint.count,
            focus: meta.checkpoint.focus,
            seed: idx + 200,
          }),
        }
      : undefined;

    return {
      id: dayId,
      track: '14d' as const,
      dayNumber: idx + 1,
      phase: meta.phase,
      title: meta.title,
      focusSummary: `Target: ${meta.target}. ${meta.focusSummary}`,
      estimatedMinutes: meta.minutes,
      dailyBlocks: DAILY_BLOCKS_14D,
      vocabIds: built.vocabIds,
      kanjiIds: built.kanjiIds,
      grammarIds: meta.grammarIds,
      sampleQuestionIds: built.sampleQuestionIds,
      checkpointExam,
      recommendedTryoutId: meta.tryoutId,
      checklistTasks: [
        `Target hari ke-${idx + 1}: ${meta.target}`,
        `Pelajari ${built.vocabIds.length} kotoba hari ini + ulangi kotoba hari sebelumnya pagi & malam`,
        `Kuasai ${built.kanjiIds.length} kanji & ${meta.grammarIds.length} pola tata bahasa`,
        ...meta.extraTasks,
      ],
    };
  });
})();

export interface ScheduleTrackMeta {
  id: ScheduleTrackId;
  label: string;
  subtitle: string;
  audience: string;
  dailyPace: string;
  dailyTip?: string;
  prioritySections?: { titleJp: string; titleId: string; desc: string }[];
  priorityGrammarChips?: { pattern: string; functionId: string; grammarId: string }[];
  studyResources?: { name: string; desc: string }[];
  days: ScheduleDay[];
}

export const SCHEDULE_TRACKS: Record<ScheduleTrackId, ScheduleTrackMeta> = {
  '14d': {
    id: '14d',
    label: 'Jalur 14 Hari (Kilat)',
    subtitle: 'Program Intensif 6 Jam/Hari (84 Jam)',
    audience:
      'Program kilat intensif 14 hari menuju A2 (6 jam/hari, total 84 jam) dengan fokus seimbang pada kosakata, tata bahasa, membaca, mendengarkan, dan simulasi JFT-Basic.',
    dailyPace:
      '6 jam/hari (84 jam total) · 50+ kotoba/hari + review pagi & malam, 250 kanji, 40 bunpo & 5 Tryout',
    dailyTip:
      'Jangan menghafalkan 50 kata baru tanpa mengulang. Ulangi kosakata hari sebelumnya setiap pagi dan malam.',
    prioritySections: [
      {
        titleJp: '文字と語彙',
        titleId: 'Huruf dan kosakata',
        desc: 'Membaca kanji, memahami kosakata, dan penggunaannya.',
      },
      {
        titleJp: '会話と表現',
        titleId: 'Percakapan dan ekspresi',
        desc: 'Memilih ungkapan yang tepat dalam situasi tertentu.',
      },
      {
        titleJp: '聴解',
        titleId: 'Mendengarkan',
        desc: 'Memahami percakapan, instruksi, dan informasi lisan.',
      },
      {
        titleJp: '読解',
        titleId: 'Membaca',
        desc: 'Memahami pesan, pengumuman, jadwal, dan informasi tertulis.',
      },
    ],
    priorityGrammarChips: [
      { pattern: '～てください', functionId: 'Tolong lakukan', grammarId: 'g_20' },
      { pattern: '～てもいいです', functionId: 'Boleh', grammarId: 'g_04' },
      { pattern: '～てはいけません', functionId: 'Tidak boleh', grammarId: 'g_01' },
      { pattern: '～なくてもいいです', functionId: 'Tidak perlu', grammarId: 'g_03' },
      { pattern: '～なければなりません', functionId: 'Harus', grammarId: 'g_02' },
      { pattern: '～たことがあります', functionId: 'Pernah', grammarId: 'g_05' },
      { pattern: '～ことができます', functionId: 'Bisa', grammarId: 'g_22' },
      { pattern: '～と思います', functionId: 'Saya pikir', grammarId: 'g_28' },
      { pattern: '～つもりです', functionId: 'Berniat', grammarId: 'g_31' },
      { pattern: '～ながら', functionId: 'Sambil', grammarId: 'g_12' },
      { pattern: '～たり～たり', functionId: 'Melakukan berbagai hal', grammarId: 'g_06' },
      { pattern: '～たほうがいい', functionId: 'Sebaiknya', grammarId: 'g_10' },
      { pattern: '～なければ / ～ば', functionId: 'Jika tidak / Jika', grammarId: 'g_38' },
      { pattern: '～ので', functionId: 'Karena', grammarId: 'g_07' },
      { pattern: '～のに', functionId: 'Padahal', grammarId: 'g_26' },
      { pattern: '～前に', functionId: 'Sebelum', grammarId: 'g_23' },
      { pattern: '～後で / ～てから', functionId: 'Sesudah', grammarId: 'g_23' },
      { pattern: '～までに', functionId: 'Sebelum batas waktu', grammarId: 'g_17' },
      { pattern: '～てから', functionId: 'Setelah melakukan', grammarId: 'g_23' },
      { pattern: '～そうです', functionId: 'Tampaknya / katanya', grammarId: 'g_30' },
      { pattern: '可能形 / 受身形 / 辞書形', functionId: 'Bentuk potensial, pasif & kamus', grammarId: 'g_39' },
    ],
    studyResources: [
      {
        name: 'Irodori Japanese Online Course',
        desc: 'Sangat cocok untuk situasi kehidupan & kerja JFT-Basic.',
      },
      {
        name: 'Situs resmi JFT-Basic',
        desc: 'Informasi ujian, format CBT, dan contoh soal resmi.',
      },
      {
        name: "Erin's Challenge",
        desc: 'Latihan situasi percakapan sehari-hari dan budaya Jepang.',
      },
    ],
    days: SCHEDULE_14_DAYS,
  },
  '20d': {
    id: '20d',
    label: 'Jalur 20 Hari',
    subtitle: 'Sudah Bisa Hiragana & Katakana',
    audience: `Cocok jika kamu sudah lancar membaca dan membedakan seluruh huruf Hiragana & Katakana. Hari 1–17 menuntaskan seluruh ${VOCAB_DATA.length} kotoba, 250 kanji & 40 bunpo sebelum 3 hari simulasi penuh Tryout JFT.`,
    dailyPace: '70–90 menit/hari · Sesi terstruktur, Menulis Kanji, Pasangan Cepat, Dikte, Ujian Evaluasi & 3 Tryout CBT penuh',
    dailyTip:
      'Gunakan Timer Fokus + centang setiap sesi harian. Latih Menulis Kanji (dari ingatan), Pasangan Cepat, dan Dikte Audio agar hafalan menempel kuat sebelum tidur.',
    days: SCHEDULE_20_DAYS,
  },
  '30d': {
    id: '30d',
    label: 'Jalur 30 Hari',
    subtitle: 'Belum Bisa Hiragana & Katakana',
    audience: 'Cocok untuk pemula dari nol: Hari 1–10 khusus menguasai 208 Hiragana/Katakana + kanji awal sebelum intensif A1–A2 (Hari 11–26) dan 4 hari simulasi Tryout JFT.',
    dailyPace: '60–90 menit/hari · Hari 1–10 Kana + Kotoba ringan, Hari 11–26 A1–A2 tuntas, Hari 27–30 Tryout CBT penuh',
    dailyTip:
      'Di Hari 1–7 aktifkan audio dan latih Quiz Kana + Dikte Audio. Mulai Hari 8, biasakan Menulis Kanji di kanvas & Pasangan Cepat setiap hari.',
    days: SCHEDULE_30_DAYS,
  },
};

export const GRAMMAR_LOOKUP = Object.fromEntries(GRAMMAR_DATA.map((g) => [g.id, g]));
export const VOCAB_LOOKUP = Object.fromEntries(VOCAB_DATA.map((v) => [v.id, v]));
export const KANJI_LOOKUP = Object.fromEntries(KANJI_250_DATA.map((k) => [k.id, k]));
