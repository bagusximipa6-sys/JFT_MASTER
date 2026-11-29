import {
  GrammarExample,
  GrammarExercise,
  GrammarItem,
  KanaChar,
  KanjiItem,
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
  tryoutId?: ScheduleDay['recommendedTryoutId'];
  extraTasks: string[];
}

const PLAN_20_META: Plan20Meta[] = [
  // Fase 1: Fondasi A1 Kilat (Hari 1–6)
  {
    phase: 'Fase 1 · Fondasi A1 Kilat',
    title: 'Hari 1 — Angka, Waktu, & Partikel Dasar (は・が)',
    focusSummary: 'Menguasai kosakata waktu/angka A1, kanji angka pertama, serta fungsi dasar は dan が sebagai subjek/topik.',
    minutes: 65,
    grammarIds: ['g_15', 'g_16'],
    stage: 'early',
    extraTasks: ['Dengarkan audio seluruh kotoba waktu & angka hari ini', 'Kerjakan 10 contoh soal terhubung pengenalan kanji & partikel dasar'],
  },
  {
    phase: 'Fase 1 · Fondasi A1 Kilat',
    title: 'Hari 2 — Aktivitas Harian & Batas Waktu (から〜まで / までに)',
    focusSummary: 'Menghafal kata kerja harian A1 dan membedakan rentang waktu (から〜まで) dengan tenggat waktu (までに).',
    minutes: 65,
    grammarIds: ['g_17', 'g_18'],
    stage: 'early',
    extraTasks: ['Review kartu SM-2 kotoba Hari 1', 'Praktik kalimat aktivitas sedang berlangsung (〜ています)'],
  },
  {
    phase: 'Fase 1 · Fondasi A1 Kilat',
    title: 'Hari 3 — Kata Sifat Dasar, Keinginan & Ajakan',
    focusSummary: 'Menguasai kata sifat い/な A1 beserta pola keinginan (〜たい) dan ajakan sopan (〜ましょう / 〜ませんか).',
    minutes: 65,
    grammarIds: ['g_19', 'g_21'],
    stage: 'early',
    extraTasks: ['Uji 10 kata sifat harian lewat Quiz Kotoba', 'Latih 10 contoh soal terhubung percakapan & kotoba hari ini'],
  },
  {
    phase: 'Fase 1 · Fondasi A1 Kilat',
    title: 'Hari 4 — Instruksi Kerja & Larangan Halus (〜てください)',
    focusSummary: 'Mengenali kata kerja tempat kerja dasar, perintah sopan 〜てください, dan larangan 〜ないでください.',
    minutes: 70,
    grammarIds: ['g_20', 'g_22'],
    stage: 'early',
    extraTasks: ['Hafalkan kanji arah & tempat dasar', 'Kerjakan latihan mengisi bagian kosong Grammar Studio'],
  },
  {
    phase: 'Fase 1 · Fondasi A1 Kilat',
    title: 'Hari 5 — Urutan Aksi & Perbandingan Sederhana',
    focusSummary: 'Memahami urutan kejadian (〜てから / 〜前に) dan membandingkan dua pilihan (〜より〜のほうが).',
    minutes: 70,
    grammarIds: ['g_23', 'g_24'],
    stage: 'early',
    extraTasks: ['Review seluruh pola A1 (Hari 1–5) di Grammar Studio', 'Latih 10 contoh soal Choukai, Kaiwa & Moji/Goi terhubung'],
  },
  {
    phase: 'Fase 1 · Fondasi A1 Kilat',
    title: 'Hari 6 — Evaluasi Awal: Tryout JFT 1 (50 Soal CBT)',
    focusSummary: 'Mengukur baseline skor A1–A2 dengan simulasi penuh 60 menit pertama serta memetakan bagian yang masih lemah.',
    minutes: 85,
    grammarIds: ['g_01'],
    stage: 'early',
    tryoutId: 'tryout-jft-1',
    extraTasks: ['Selesaikan Tryout JFT 1 (50 soal / 60 menit)', 'Catat kesalahan rambu & kosakata ke Bookmark'],
  },

  // Fase 2: Penguatan A2 Sehari-hari & Layanan (Hari 7–13)
  {
    phase: 'Fase 2 · Kehidupan & Layanan A2',
    title: 'Hari 7 — Aturan Apartemen, Larangan & Kewajiban',
    focusSummary: 'Menguasai pola aturan (〜てはいけません / 〜なければなりません) dan kosakata aturan tempat tinggal.',
    minutes: 70,
    grammarIds: ['g_01', 'g_02'],
    stage: 'mid',
    extraTasks: ['Latih kanji kehidupan sehari-hari lewat Kanji SRS', 'Pahami catatan konteks aturan sampah & apartemen'],
  },
  {
    phase: 'Fase 2 · Kehidupan & Layanan A2',
    title: 'Hari 8 — Izin, Keringanan & Alasan (〜てもいい・〜なくてもいい)',
    focusSummary: 'Meminta izin dengan sopan dan menyatakan ketidakharusan serta alasan menggunakan 〜ので / 〜から.',
    minutes: 70,
    grammarIds: ['g_03', 'g_04'],
    stage: 'mid',
    extraTasks: ['Dengarkan contoh audio dialog meminta izin kerja', 'Kerjakan 10 contoh soal terhubung termasuk membaca memo klinik/toko'],
  },
  {
    phase: 'Fase 2 · Kehidupan & Layanan A2',
    title: 'Hari 9 — Belanja, Klinik & Permintaan Sopan (〜ていただけませんか)',
    focusSummary: 'Kosakata belanja/kasir, kesehatan, dan struktur permohonan serta penawaran bantuan (〜ましょうか).',
    minutes: 70,
    grammarIds: ['g_05', 'g_06'],
    stage: 'mid',
    extraTasks: ['Drill 10 kotoba kategori Health & Safety dan Shopping', 'Selesaikan 10 contoh soal terhubung percakapan klinik & kasir'],
  },
  {
    phase: 'Fase 2 · Kehidupan & Layanan A2',
    title: 'Hari 10 — Evaluasi Tengah: Tryout JFT 2 (Standar CBT A2)',
    focusSummary: 'Menuntaskan simulasi standar CBT A2, pola penjelasan 〜んです, dan membandingkan kenaikan skor dari Tryout 1.',
    minutes: 85,
    grammarIds: ['g_07', 'g_34'],
    stage: 'mid',
    tryoutId: 'tryout-jft-2',
    extraTasks: ['Kerjakan Tryout JFT 2 dalam mode timer 60 menit', 'Tinjau seluruh soal Choukai yang salah'],
  },
  {
    phase: 'Fase 2 · Kehidupan & Layanan A2',
    title: 'Hari 11 — Syarat, Saran & Pengalaman (〜たことがあります)',
    focusSummary: 'Menguasai kalimat saran (〜たほうがいい), syarat (〜たら / 〜と), dan menyatakan pengalaman kerja.',
    minutes: 75,
    grammarIds: ['g_08', 'g_09', 'g_25'],
    stage: 'mid',
    extraTasks: ['Review kartu SM-2 kotoba yang jatuh tempo hari ini', 'Kerjakan 10 contoh soal terhubung syarat & petunjuk arah'],
  },
  {
    phase: 'Fase 2 · Kehidupan & Layanan A2',
    title: 'Hari 12 — Transportasi, Transit & Rencana (〜つもり・〜予定)',
    focusSummary: 'Kosakata kereta, halte, balai kota serta pola mencoba (〜てみる) dan rencana/jadwal (〜つもりです・〜予定です).',
    minutes: 75,
    grammarIds: ['g_10', 'g_11', 'g_31'],
    stage: 'mid',
    extraTasks: ['Hafalkan istilah stasiun (改札・乗り換え・特急)', 'Latih 10 contoh soal terhubung termasuk pengumuman kereta & bus'],
  },
  {
    phase: 'Fase 2 · Kehidupan & Layanan A2',
    title: 'Hari 13 — Simulasi Prosedur Kerja: Tryout JFT 3 (50 Soal)',
    focusSummary: 'Menguji pemahaman prosedur imigrasi, bank, pos, keadaan hasil persiapan (〜てあります), dan jadwal kerja.',
    minutes: 85,
    grammarIds: ['g_12', 'g_35'],
    stage: 'mid',
    tryoutId: 'tryout-jft-3',
    extraTasks: ['Kerjakan Tryout JFT 3 (50 soal / 60 menit)', 'Fokus perbaikan pada bagian Dokkai yang memakan waktu'],
  },

  // Fase 3: Dunia Kerja, Layanan Publik & Final CBT (Hari 14–20)
  {
    phase: 'Fase 3 · Kerja A2 & Simulasi Final',
    title: 'Hari 14 — Perubahan Kondisi & Kontras (〜ようになる・〜てきます)',
    focusSummary: 'Kosakata kerja pabrik/kantor, perubahan kemampuan (〜ようになる・〜てきます), serta kalimat kontras 〜のに / 〜ても.',
    minutes: 75,
    grammarIds: ['g_13', 'g_26', 'g_32'],
    stage: 'late',
    extraTasks: ['Latih 10-Item Drill di Grammar Studio', 'Baca keras-keras contoh kalimat cerita kerja Dokkai'],
  },
  {
    phase: 'Fase 3 · Kerja A2 & Simulasi Final',
    title: 'Hari 15 — Bantuan & Batas Wajar (〜てあげる・〜すぎる)',
    focusSummary: 'Menguasai arah bantuan (〜てあげる/もらう/くれる), ungkapan berlebihan (〜すぎる), serta perbandingan & pendapat.',
    minutes: 75,
    grammarIds: ['g_27', 'g_28', 'g_29', 'g_36'],
    stage: 'late',
    extraTasks: ['Tuntaskan seluruh sisa Kanji A2 dengan Kanji SRS', 'Kerjakan 10 contoh soal terhubung dialog kerja & berita'],
  },
  {
    phase: 'Fase 3 · Kerja A2 & Simulasi Final',
    title: 'Hari 16 — Layanan Publik & Dugaan: Tryout JFT 4 (50 Soal)',
    focusSummary: 'Simulasi keempat fokus pada klinik, balai warga, kabar/kemungkinan (〜そうです・〜かもしれません), dan konfirmasi 〜かどうか.',
    minutes: 85,
    grammarIds: ['g_30', 'g_33', 'g_37'],
    stage: 'late',
    tryoutId: 'tryout-jft-4',
    extraTasks: ['Kerjakan Tryout JFT 4 secara penuh', 'Review hasil tiap seksi (target tiap seksi ≥ 75%)'],
  },
  {
    phase: 'Fase 3 · Kerja A2 & Simulasi Final',
    title: 'Hari 17 — Pengulangan Kotoba, Syarat 〜なら/〜ば & Pasif A2',
    focusSummary: 'Menuntaskan kotoba A2 terakhir (target kumulatif 730 kata), bentuk syarat 〜なら/〜ば, dan kalimat pasif pengumuman.',
    minutes: 70,
    grammarIds: ['g_14', 'g_38', 'g_39'],
    stage: 'late',
    extraTasks: ['Habiskan antrean Review Due kotoba & kanji hari ini', 'Kerjakan 10 contoh soal terhubung rambu & pengumuman pasif'],
  },
  {
    phase: 'Fase 3 · Kerja A2 & Simulasi Final',
    title: 'Hari 18 — Pemantapan 40 Bunpo & Keigo Layanan (お〜ください)',
    focusSummary: 'Memantapkan 40 pola tata bahasa JFT A2, keigo ringan layanan publik/kerja (お〜ください・ご〜ください), dan kecepatan Dokkai.',
    minutes: 70,
    grammarIds: ['g_28', 'g_30', 'g_40'],
    stage: 'late',
    extraTasks: ['Uji 10 soal Grammar Drill secara acak', 'Latih 10 contoh soal terhubung termasuk Choukai batas putar audio 2x'],
  },
  {
    phase: 'Fase 3 · Kerja A2 & Simulasi Final',
    title: 'Hari 19 — Simulasi Akhir Gabungan: Tryout JFT 5 (Target ≥ 200)',
    focusSummary: 'Gladi bersih terakhir dengan Tryout JFT 5 berdurasi 60 menit penuh untuk membuktikan kesiapan lulus skor ≥ 200/250.',
    minutes: 85,
    grammarIds: ['g_05', 'g_14', 'g_40'],
    stage: 'late',
    tryoutId: 'tryout-jft-5',
    extraTasks: ['Kerjakan Tryout JFT 5 tanpa melihat kamus/furigana', 'Pastikan skor tembus ≥ 200/250'],
  },
  {
    phase: 'Fase 3 · Kerja A2 & Simulasi Final',
    title: 'Hari 20 — Review Kesalahan, Bookmark & Kesiapan Hari-H',
    focusSummary: 'Tinjau ulang seluruh item yang di-bookmark, periksa metrik Progress Analytics, dan latih 10 soal pemanasan ringan.',
    minutes: 50,
    grammarIds: ['g_01', 'g_15', 'g_25'],
    stage: 'late',
    extraTasks: ['Buka halaman Progress & tinjau soal salah dari Tryout 1–5', 'Istirahat cukup sebelum hari ujian resmi JFT-Basic'],
  },
];

export const SCHEDULE_20_DAYS: ScheduleDay[] = (() => {
  const priorVocabSet = new Set<string>();
  const priorKanjiIdSet = new Set<string>();
  const priorKnownKanjiChars = new Set<string>();

  return PLAN_20_META.map((meta, idx) => {
    // Distribute all 730 vocab across days 1..18 (excluding items already pulled early); days 19..20 use high-value review slice
    const baseVocabIds =
      idx < 18
        ? chunkIds(VOCAB_ORDERED, idx, 18).filter((id) => !priorVocabSet.has(id))
        : VOCAB_ORDERED.slice(0, 20).map((v) => v.id);

    // Distribute all 250 kanji across days 1..18 (excluding items already pulled early); days 19..20 focus on key A2 review kanji
    const baseKanjiIds =
      idx < 18
        ? chunkIds(KANJI_ORDERED, idx, 18).filter((id) => !priorKanjiIdSet.has(id))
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

    return {
      id: dayId,
      track: '20d' as const,
      dayNumber: idx + 1,
      phase: meta.phase,
      title: meta.title,
      focusSummary: meta.focusSummary,
      estimatedMinutes: meta.minutes,
      vocabIds: built.vocabIds,
      kanjiIds: built.kanjiIds,
      grammarIds: meta.grammarIds,
      sampleQuestionIds: built.sampleQuestionIds,
      recommendedTryoutId: meta.tryoutId,
      checklistTasks: [
        `Pelajari & review ${built.vocabIds.length} kotoba hari ini (SRS / Quiz)`,
        `Tinjau ${built.kanjiIds.length} kanji & ${meta.grammarIds.length} pola tata bahasa`,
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
  tryoutId?: ScheduleDay['recommendedTryoutId'];
  extraTasks: string[];
}

const PLAN_30_META: Plan30Meta[] = [
  // Fase 1: Menguasai Hiragana, Katakana & Fondasi Awal (Hari 1–10)
  {
    phase: 'Fase 1 · Kuasai Hiragana & Katakana',
    title: 'Hari 1 — Hiragana Dasar (Gojūon Baris A – So) + Salam Awal',
    focusSummary: 'Mengenal vokal a-i-u-e-o hingga baris sa-ta dengan suara audio, plus 15 kotoba salam & angka dasar (aktifkan Romaji).',
    minutes: 55,
    kanaTarget: { script: 'hiragana', group: 'gojuon', label: 'Hiragana Gojūon (あ〜そ)' },
    grammarIds: ['g_15'],
    stage: 'early',
    extraTasks: ['Aktifkan Reading Aid "Romaji: On" sementara di toolbar atas', 'Klik & dengarkan minimal 25 huruf Hiragana Gojūon'],
  },
  {
    phase: 'Fase 1 · Kuasai Hiragana & Katakana',
    title: 'Hari 2 — Hiragana Lanjutan (Baris Ta – N) + Kosakata Waktu',
    focusSummary: 'Menyelesaikan 46 huruf dasar Hiragana Gojūon dan mulai membaca nama hari & waktu dengan bantuan audio.',
    minutes: 55,
    kanaTarget: { script: 'hiragana', group: 'gojuon', label: 'Hiragana Gojūon Lengkap (た〜ん)' },
    grammarIds: ['g_15'],
    stage: 'early',
    extraTasks: ['Kerjakan 10-Item Drill mode Hiragana di Huruf & Kanji', 'Baca contoh kalimat kosakata hari & jam'],
  },
  {
    phase: 'Fase 1 · Kuasai Hiragana & Katakana',
    title: 'Hari 3 — Hiragana Dakuten & Handakuten (が・ざ・だ・ば・ぱ)',
    focusSummary: 'Memahami perubahan bunyi tanda tenten (゛) dan maru (゜) serta menghafal kata kerja harian pertama.',
    minutes: 55,
    kanaTarget: { script: 'hiragana', group: 'dakuten', label: 'Hiragana Dakuten (25 Huruf)' },
    grammarIds: ['g_16'],
    stage: 'early',
    extraTasks: ['Bedakan bunyi ka/ga, sa/za, ha/ba/pa lewat audio', 'Latih 10 contoh soal terhubung kosakata sederhana'],
  },
  {
    phase: 'Fase 1 · Kuasai Hiragana & Katakana',
    title: 'Hari 4 — Hiragana Yōon (きゃ・しゃ・ちゃ) + Evaluasi Hiragana',
    focusSummary: 'Menuntaskan bunyi gabungan yōon (33 huruf) dan menguji kelancaran membaca 104 Hiragana tanpa romaji.',
    minutes: 60,
    kanaTarget: { script: 'hiragana', group: 'yoon', label: 'Hiragana Yōon (きゃ〜りょ)' },
    grammarIds: ['g_16'],
    stage: 'early',
    extraTasks: ['Uji Quiz Hiragana hingga skor ≥ 80%', 'Mulai matikan Romaji saat membaca kata pendek'],
  },
  {
    phase: 'Fase 1 · Kuasai Hiragana & Katakana',
    title: 'Hari 5 — Katakana Dasar (Gojūon Baris A – So)',
    focusSummary: 'Berkenalan dengan huruf Katakana untuk kata serapan (menu kafe, nama alat, konbini) dan kosakata belanja.',
    minutes: 55,
    kanaTarget: { script: 'katakana', group: 'gojuon', label: 'Katakana Gojūon (ア〜ソ)' },
    grammarIds: ['g_17'],
    stage: 'early',
    extraTasks: ['Perhatikan bentuk mirip Katakana (シ vs ツ, ソ vs ン)', 'Dengarkan 20 kotoba A1 hari ini'],
  },
  {
    phase: 'Fase 1 · Kuasai Hiragana & Katakana',
    title: 'Hari 6 — Katakana Lanjutan (Baris Ta – N) + Makanan & Tempat',
    focusSummary: 'Menyelesaikan 46 huruf dasar Katakana dan langsung menggunakannya untuk membaca nama barang/tempat.',
    minutes: 55,
    kanaTarget: { script: 'katakana', group: 'gojuon', label: 'Katakana Gojūon Lengkap (タ〜ン)' },
    grammarIds: ['g_17'],
    stage: 'early',
    extraTasks: ['Kerjakan 10-Item Drill mode Katakana', 'Latih membaca menu makanan Katakana'],
  },
  {
    phase: 'Fase 1 · Kuasai Hiragana & Katakana',
    title: 'Hari 7 — Katakana Dakuten & Yōon (ガザダバパ・キャシャ)',
    focusSummary: 'Menguasai variasi bunyi Katakana termasuk kata serapan kerja seperti ロッカー, マニュアル, エアコン.',
    minutes: 60,
    kanaTarget: { script: 'katakana', group: 'dakuten', label: 'Katakana Dakuten & Yōon' },
    grammarIds: ['g_18'],
    stage: 'early',
    extraTasks: ['Uji Quiz Katakana hingga skor ≥ 80%', 'Matikan mode Romaji secara bertahap'],
  },
  {
    phase: 'Fase 1 · Kuasai Hiragana & Katakana',
    title: 'Hari 8 — Campuran Kana + 10 Kanji Angka Pertama',
    focusSummary: 'Transisi dari huruf Kana ke Kanji pertama (一〜十, 円, 時) dan memantapkan partikel は/が.',
    minutes: 60,
    kanaTarget: { script: 'mixed', group: 'all', label: 'Mixed Hiragana & Katakana Review' },
    grammarIds: ['g_15', 'g_18'],
    stage: 'early',
    extraTasks: ['Kerjakan Mixed Kana Drill (10 Soal)', 'Pelajari 10 Kanji Angka & Waktu dengan audio'],
  },
  {
    phase: 'Fase 1 · Kuasai Hiragana & Katakana',
    title: 'Hari 9 — Membaca Kata & Kanji Waktu (日・月・火・水・木・金・土)',
    focusSummary: 'Mengenal kanji hari dan waktu serta mempraktikkan partikel tempat & arah (を・で・に・へ).',
    minutes: 60,
    kanaTarget: { script: 'mixed', group: 'all', label: 'Pemantapan Bacaan Kana + Kanji Waktu' },
    grammarIds: ['g_16', 'g_19'],
    stage: 'early',
    extraTasks: ['Gunakan Kanji SRS untuk 12 kanji pertama', 'Kerjakan 10 contoh soal terhubung membaca jam & tanggal'],
  },
  {
    phase: 'Fase 1 · Kuasai Hiragana & Katakana',
    title: 'Hari 10 — Kelulusan Fase Huruf + Pola Perintah & Ajakan',
    focusSummary: 'Menuntaskan fondasi 208 Kana & 30+ Kanji awal sebelum memasuki intensif A1–A2 di Fase 2.',
    minutes: 65,
    kanaTarget: { script: 'mixed', group: 'all', label: 'Evaluasi Akhir Hiragana & Katakana' },
    grammarIds: ['g_20', 'g_21'],
    stage: 'early',
    extraTasks: ['Pastikan Romaji: Off dan baca hanya dengan Furigana', 'Kerjakan 10 contoh soal terhubung perintah & ajakan'],
  },

  // Fase 2: Fondasi A1 ke A2 & Tryout 1–2 (Hari 11–20)
  {
    phase: 'Fase 2 · Fondasi A1 ke A2',
    title: 'Hari 11 — Kata Kerja Dasar & Larangan Halus (〜ないでください)',
    focusSummary: 'Memperbanyak kosakata kerja harian A1 dan menguasai pola larangan sopan serta kemampuan (〜ことができます).',
    minutes: 65,
    grammarIds: ['g_22', 'g_07'],
    stage: 'early',
    extraTasks: ['Review antrean SM-2 kotoba dari Fase 1', 'Kerjakan 10 soal Quiz Kotoba hari ini'],
  },
  {
    phase: 'Fase 2 · Fondasi A1 ke A2',
    title: 'Hari 12 — Urutan Kejadian (〜てから・〜前に) & Kanji Aktivitas',
    focusSummary: 'Menyusun urutan kegiatan sebelum dan sesudah kerja dengan kanji kata kerja dasar.',
    minutes: 65,
    grammarIds: ['g_23'],
    stage: 'early',
    extraTasks: ['Pelajari kanji kerja harian dengan Kanji SRS', 'Jawab 10 contoh soal terhubung urutan instruksi'],
  },
  {
    phase: 'Fase 2 · Fondasi A1 ke A2',
    title: 'Hari 13 — Perbandingan (〜より〜のほうが) & Kata Sifat A1',
    focusSummary: 'Membandingkan harga, jarak, dan kualitas barang dalam belanja sehari-hari.',
    minutes: 65,
    grammarIds: ['g_24'],
    stage: 'early',
    extraTasks: ['Latih Quiz Kotoba kategori Daily Verbs & Adjectives', 'Kerjakan 10 contoh soal terhubung termasuk Choukai perbandingan'],
  },
  {
    phase: 'Fase 2 · Fondasi A1 ke A2',
    title: 'Hari 14 — Aturan & Larangan (〜てはいけません・〜なければ)',
    focusSummary: 'Memahami aturan tempat umum, rambu larangan, serta kewajiban pekerja.',
    minutes: 70,
    grammarIds: ['g_01', 'g_02'],
    stage: 'mid',
    extraTasks: ['Hafalkan tanda larangan (立入禁止・撮影禁止)', 'Kerjakan 10 contoh soal terhubung termasuk membaca rambu'],
  },
  {
    phase: 'Fase 2 · Fondasi A1 ke A2',
    title: 'Hari 15 — Izin & Alasan (〜てもいい・〜ので) + Persiapan Tryout 1',
    focusSummary: 'Review seluruh pola A1 dan aturan dasar untuk menghadapi Tryout pertama besok.',
    minutes: 70,
    grammarIds: ['g_03', 'g_04'],
    stage: 'mid',
    extraTasks: ['Selesaikan seluruh kartu Review Due sebelum Tryout', 'Latih 10 soal Grammar Drill'],
  },
  {
    phase: 'Fase 2 · Fondasi A1 ke A2',
    title: 'Hari 16 — Simulasi Pertama: Tryout JFT 1 (50 Soal CBT)',
    focusSummary: 'Mengukur kemampuan awal pasca penguasaan Kana dan A1 dengan Tryout JFT 1 berdurasi 60 menit.',
    minutes: 85,
    grammarIds: ['g_05'],
    stage: 'mid',
    tryoutId: 'tryout-jft-1',
    extraTasks: ['Kerjakan Tryout JFT 1 (50 soal penuh)', 'Catat bagian terlemah untuk diperbaiki di Hari 17–19'],
  },
  {
    phase: 'Fase 2 · Fondasi A1 ke A2',
    title: 'Hari 17 — Belanja, Kasir & Permintaan Sopan (〜ていただけませんか)',
    focusSummary: 'Memasuki kotoba A2 belanja, kasir konbini, restoran, dan struktur permohonan sopan.',
    minutes: 70,
    grammarIds: ['g_05', 'g_06'],
    stage: 'mid',
    extraTasks: ['Drill kotoba Shopping & Dining', 'Kerjakan 10 contoh soal terhubung percakapan toko & kasir'],
  },
  {
    phase: 'Fase 2 · Fondasi A1 ke A2',
    title: 'Hari 18 — Kesehatan, Klinik & Alasan (〜たほうがいい・〜んです)',
    focusSummary: 'Kosakata gejala sakit, apotek, klinik, memberi saran, dan menjelaskan keluhan/alasan (〜んです).',
    minutes: 70,
    grammarIds: ['g_08', 'g_25', 'g_34'],
    stage: 'mid',
    extraTasks: ['Dengarkan audio kotoba Health & Safety', 'Kerjakan 10 contoh soal terhubung dialog klinik & aturan obat'],
  },
  {
    phase: 'Fase 2 · Fondasi A1 ke A2',
    title: 'Hari 19 — Pengalaman & Kalimat Syarat (〜たことがある・〜たら)',
    focusSummary: 'Menjelaskan pengalaman kerja sebelumnya dan syarat/kondisi operasional mesin.',
    minutes: 70,
    grammarIds: ['g_09', 'g_26'],
    stage: 'mid',
    extraTasks: ['Review kartu SM-2 yang jatuh tempo', 'Latih Kanji SRS untuk tema Kerja & Prosedur'],
  },
  {
    phase: 'Fase 2 · Fondasi A1 ke A2',
    title: 'Hari 20 — Simulasi Kedua: Tryout JFT 2 (Standar CBT A2)',
    focusSummary: 'Uji kemajuan di hari ke-20 dengan Tryout JFT 2 dan pola keadaan hasil persiapan (〜てあります).',
    minutes: 85,
    grammarIds: ['g_10', 'g_35'],
    stage: 'mid',
    tryoutId: 'tryout-jft-2',
    extraTasks: ['Selesaikan Tryout JFT 2 mode timer 60 menit', 'Evaluasi peningkatan di bagian Moji/Goi & Kaiwa'],
  },

  // Fase 3: Penguasaan A2 Kerja, Choukai/Dokkai & Tryout 3–5 (Hari 21–30)
  {
    phase: 'Fase 3 · Penguasaan A2 & Final CBT',
    title: 'Hari 21 — Kehidupan Apartemen & Rencana (〜てみる・〜つもり・〜予定)',
    focusSummary: 'Kosakata lingkungan tinggal, pemilahan sampah, perbaikan kerusakan, serta pola 〜てみる & 〜つもり/〜予定です.',
    minutes: 70,
    grammarIds: ['g_10', 'g_11', 'g_31'],
    stage: 'late',
    extraTasks: ['Baca contoh memo aturan apartemen', 'Kerjakan 10 contoh soal terhubung Daily Life'],
  },
  {
    phase: 'Fase 3 · Penguasaan A2 & Final CBT',
    title: 'Hari 22 — Transportasi & Perubahan (〜ようになる・〜てきます)',
    focusSummary: 'Kosakata transit kereta, bus, dan menggambarkan perubahan kebiasaan/kemampuan (〜ようになる・〜てきます).',
    minutes: 70,
    grammarIds: ['g_12', 'g_13', 'g_32'],
    stage: 'late',
    extraTasks: ['Pelajari kanji Transportasi & Arah', 'Kerjakan 10 contoh soal terhubung petunjuk jalan & stasiun'],
  },
  {
    phase: 'Fase 3 · Penguasaan A2 & Final CBT',
    title: 'Hari 23 — Dunia Kerja A2, Bantuan & Batas Wajar (〜すぎる)',
    focusSummary: 'Kosakata shift, lembur, laporan kerja, penggunaan 〜てあげる/もらう/くれる, dan ungkapan berlebihan (〜すぎる).',
    minutes: 75,
    grammarIds: ['g_27', 'g_28', 'g_36'],
    stage: 'late',
    extraTasks: ['Drill kotoba kategori Workplace', 'Latih 10 soal Grammar Studio khusus A2'],
  },
  {
    phase: 'Fase 3 · Penguasaan A2 & Final CBT',
    title: 'Hari 24 — Simulasi Ketiga: Tryout JFT 3 (Kerja & Dugaan)',
    focusSummary: 'Menguji kosakata prosedur resmi, kerja lapangan, kemungkinan (〜かもしれません), dan konfirmasi 〜かどうか.',
    minutes: 85,
    grammarIds: ['g_29', 'g_33', 'g_37'],
    stage: 'late',
    tryoutId: 'tryout-jft-3',
    extraTasks: ['Kerjakan Tryout JFT 3 (50 soal / 60 menit)', 'Fokus mempercepat bacaan Dokkai'],
  },
  {
    phase: 'Fase 3 · Penguasaan A2 & Final CBT',
    title: 'Hari 25 — Prakiraan, Berita & Syarat Lanjutan (〜そうです・〜なら/〜ば)',
    focusSummary: 'Menuntaskan seluruh 730 kotoba & 250 kanji serta menguasai kabar angin (〜そうです) dan syarat 〜なら/〜ば.',
    minutes: 75,
    grammarIds: ['g_29', 'g_30', 'g_38'],
    stage: 'late',
    extraTasks: ['Tuntaskan sisa kotoba hingga lengkap 730 kata', 'Tuntaskan seluruh 250 kanji'],
  },
  {
    phase: 'Fase 3 · Penguasaan A2 & Final CBT',
    title: 'Hari 26 — Choukai, Pasif & Keigo Layanan (〜られます・お〜ください)',
    focusSummary: 'Melatih pendengaran pengumuman toko, stasiun, kalimat pasif (〜(ら)れます), dan keigo ringan (お〜ください・ご〜ください).',
    minutes: 70,
    grammarIds: ['g_14', 'g_39', 'g_40'],
    stage: 'late',
    extraTasks: ['Kerjakan 10 contoh soal terhubung termasuk audio Choukai batas 2x putar', 'Catat kata kunci pengumuman pasif & keigo layanan'],
  },
  {
    phase: 'Fase 3 · Penguasaan A2 & Final CBT',
    title: 'Hari 27 — Simulasi Keempat: Tryout JFT 4 (Layanan Publik)',
    focusSummary: 'Menguji kesiapan menghadapi bacaan memo, jadwal klinik, slip paket, keigo layanan, dan percakapan publik.',
    minutes: 85,
    grammarIds: ['g_27', 'g_40'],
    stage: 'late',
    tryoutId: 'tryout-jft-4',
    extraTasks: ['Kerjakan Tryout JFT 4 secara penuh', 'Targetkan skor ≥ 190–200/250'],
  },
  {
    phase: 'Fase 3 · Penguasaan A2 & Final CBT',
    title: 'Hari 28 — Review SM-2 Menyeluruh (730 Kotoba, 250 Kanji & 40 Bunpo)',
    focusSummary: 'Membersihkan seluruh antrean kartu Review Due agar retensi berada di puncak sebelum Tryout terakhir.',
    minutes: 70,
    grammarIds: ['g_04', 'g_09', 'g_30'],
    stage: 'late',
    extraTasks: ['Review semua kartu Due di Vocabulary Studio & Kanji SRS', 'Uji 10 soal Grammar Drill campuran'],
  },
  {
    phase: 'Fase 3 · Penguasaan A2 & Final CBT',
    title: 'Hari 29 — Simulasi Akhir: Tryout JFT 5 (Target Lulus ≥ 200)',
    focusSummary: 'Ujian gladi bersih terakhir dengan Tryout JFT 5 (Gabungan A1–A2) dalam kondisi CBT penuh 60 menit.',
    minutes: 85,
    grammarIds: ['g_05', 'g_28', 'g_39'],
    stage: 'late',
    tryoutId: 'tryout-jft-5',
    extraTasks: ['Kerjakan Tryout JFT 5 tanpa jeda dan tanpa melihat bantuan', 'Verifikasi kelulusan di skor ≥ 200/250'],
  },
  {
    phase: 'Fase 3 · Penguasaan A2 & Final CBT',
    title: 'Hari 30 — Evaluasi Final, Bookmark & Persiapan Ujian Resmi',
    focusSummary: 'Bedah item yang di-bookmark, periksa statistik ketuntasan di Progress Analytics, dan pemanasan ringan.',
    minutes: 45,
    grammarIds: ['g_01', 'g_15', 'g_25'],
    stage: 'late',
    extraTasks: ['Tinjau grafik skor Tryout 1–5 di halaman Progress', 'Istirahat cukup agar fokus prima saat ujian resmi'],
  },
];

// Days 1..7 cover 15 foundational A1 words/day (105 words); Days 8..28 distribute remaining words across 21 buckets -> total 730/730!
// Days 8..28 distribute all 250 kanji across 21 buckets -> total 250/250!
export const SCHEDULE_30_DAYS: ScheduleDay[] = (() => {
  const earlyVocabSlice = VOCAB_ORDERED.slice(0, 105);
  const mainVocabSlice = VOCAB_ORDERED.slice(105);

  const priorVocabSet = new Set<string>();
  const priorKanjiIdSet = new Set<string>();
  // Only start tracking taught Kanji characters once Kanji lessons begin (Day 8+)
  const priorKnownKanjiChars = new Set<string>();

  return PLAN_30_META.map((meta, idx) => {
    let baseVocabIds: string[] = [];
    if (idx < 7) {
      baseVocabIds = chunkIds(earlyVocabSlice, idx, 7);
    } else if (idx < 28) {
      baseVocabIds = chunkIds(mainVocabSlice, idx - 7, 21).filter((id) => !priorVocabSet.has(id));
    } else {
      baseVocabIds = VOCAB_ORDERED.slice(0, 20).map((v) => v.id);
    }

    let baseKanjiIds: string[] = [];
    if (idx >= 7 && idx < 28) {
      baseKanjiIds = chunkIds(KANJI_ORDERED, idx - 7, 21).filter((id) => !priorKanjiIdSet.has(id));
    } else if (idx >= 28) {
      baseKanjiIds = KANJI_ORDERED.slice(-20).map((k) => k.id);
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

    return {
      id: dayId,
      track: '30d' as const,
      dayNumber: idx + 1,
      phase: meta.phase,
      title: meta.title,
      focusSummary: meta.focusSummary,
      estimatedMinutes: meta.minutes,
      kanaTarget: meta.kanaTarget,
      vocabIds: built.vocabIds,
      kanjiIds: built.kanjiIds,
      grammarIds: meta.grammarIds,
      sampleQuestionIds: built.sampleQuestionIds,
      recommendedTryoutId: meta.tryoutId,
      checklistTasks: [
        ...(meta.kanaTarget ? [`Latih ${meta.kanaTarget.label}`] : []),
        `Pelajari ${built.vocabIds.length} kotoba terhubung hari ini`,
        ...(built.kanjiIds.length > 0 ? [`Pelajari ${built.kanjiIds.length} kanji dasar`] : []),
        ...meta.extraTasks,
      ],
    };
  });
})();

export const SCHEDULE_TRACKS: Record<
  ScheduleTrackId,
  {
    id: ScheduleTrackId;
    label: string;
    subtitle: string;
    audience: string;
    dailyPace: string;
    days: ScheduleDay[];
  }
> = {
  '20d': {
    id: '20d',
    label: 'Jalur 20 Hari',
    subtitle: 'Sudah Bisa Hiragana & Katakana',
    audience: 'Cocok jika kamu sudah lancar membaca dan membedakan seluruh huruf Hiragana & Katakana.',
    dailyPace: '65–85 menit/hari · Langsung masuk A1–A2, 730 kotoba, 250 kanji, 40 pola bunpo & 5 Tryout',
    days: SCHEDULE_20_DAYS,
  },
  '30d': {
    id: '30d',
    label: 'Jalur 30 Hari',
    subtitle: 'Belum Bisa Hiragana & Katakana',
    audience: 'Cocok untuk pemula dari nol: Hari 1–10 khusus menguasai Hiragana & Katakana bertahap sebelum ke A1–A2.',
    dailyPace: '45–85 menit/hari · Hari 1–10 Kana + Kotoba ringan, Hari 11–30 A1–A2 (40 pola bunpo) & 5 Tryout',
    days: SCHEDULE_30_DAYS,
  },
};

export const GRAMMAR_LOOKUP = Object.fromEntries(GRAMMAR_DATA.map((g) => [g.id, g]));
export const VOCAB_LOOKUP = Object.fromEntries(VOCAB_DATA.map((v) => [v.id, v]));
export const KANJI_LOOKUP = Object.fromEntries(KANJI_250_DATA.map((k) => [k.id, k]));
