import React, { useCallback, useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Search,
  Volume2,
  XCircle,
} from 'lucide-react';
import { HIRAGANA_DATA, KANJI_250_DATA, KATAKANA_DATA } from '../data/scriptData';
import { useJapaneseAudio } from '../hooks/useJapaneseAudio';
import { generateSessionRecord } from '../lib/feedbackEngine';
import {
  localizeKanaGroup,
  localizeMasteryTier,
  UI_TEXT,
} from '../lib/i18n';
import {
  formatRelativeDue,
  getMasteryTier,
  isDue,
  previewIntervalLabel,
} from '../lib/srs';
import {
  AppLanguage,
  KanaChar,
  KanjiItem,
  SessionRecord,
  SRSQuality,
  SRSState,
} from '../types/study';
import { SessionFeedbackCard } from './SessionFeedbackCard';

export type ScriptSubMode = 'hiragana' | 'katakana' | 'kanji' | 'kanji-srs' | 'drill';

interface ScriptStudioProps {
  lang?: AppLanguage;
  initialMode?: ScriptSubMode;
  initialKanaGroup?: KanaGroupFilter;
  initialDrillKind?: DrillKind;
  focusKanjiIds?: string[];
  focusNonce?: number;
  srsMap: Record<string, SRSState>;
  bookmarks: string[];
  showRomaji: boolean;
  onRecordSRS: (itemId: string, itemType: 'vocab' | 'grammar' | 'kanji', quality: SRSQuality) => void;
  onSaveSession: (session: SessionRecord) => void;
  onToggleBookmark: (itemId: string) => void;
  onFocusModeChange: (focus: boolean) => void;
  onBackToOverview: () => void;
}

export type KanaGroupFilter = 'all' | 'gojuon' | 'dakuten' | 'yoon';
export type DrillKind = 'hiragana' | 'katakana' | 'mixed-kana' | 'kanji';

interface ScriptQuizItem {
  id: string;
  prompt: string;
  subPrompt: string;
  speakText: string;
  category: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  kanjiItem?: KanjiItem;
}

const KANJI_THEMES: ('All' | KanjiItem['theme'])[] = [
  'All',
  'Angka & Waktu',
  'Orang & Tubuh',
  'Alam & Cuaca',
  'Arah & Sifat',
  'Kata Kerja Dasar',
  'Tempat & Transportasi',
  'Kerja & Prosedur',
];

function buildScriptQuiz(
  kind: DrillKind,
  srsMap: Record<string, SRSState>,
  lang: AppLanguage = 'id'
): ScriptQuizItem[] {
  const t = UI_TEXT[lang].script;
  if (kind === 'kanji') {
    const sorted = [...KANJI_250_DATA].sort((a, b) => {
      const dueA = isDue(srsMap[a.id]) ? 0 : 1;
      const dueB = isDue(srsMap[b.id]) ? 0 : 1;
      if (dueA !== dueB) return dueA - dueB;
      return (srsMap[a.id]?.repetitions ?? 0) - (srsMap[b.id]?.repetitions ?? 0);
    });
    const selected = sorted.slice(0, 10);
    return selected.map((k) => {
      const target = `${k.meaning} (${k.kunyomi !== '—' ? k.kunyomi : k.onyomi})`;
      const distractors = KANJI_250_DATA.filter((other) => other.id !== k.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map((other) => `${other.meaning} (${other.kunyomi !== '—' ? other.kunyomi : other.onyomi})`);
      const options = [target, ...distractors].sort(() => Math.random() - 0.5);
      return {
        id: k.id,
        prompt: k.kanji,
        subPrompt: `${k.level} · ${k.theme} · ${t.strokesLabel(k.strokes)}`,
        speakText: k.compounds[0]?.word ?? k.kanji,
        category: k.theme,
        options,
        correctIndex: options.indexOf(target),
        explanation:
          lang === 'id'
            ? `On: ${k.onyomi} · Kun: ${k.kunyomi}. Contoh kata: ${k.compounds[0].word} (${k.compounds[0].reading}) = ${k.compounds[0].meaning}.`
            : `On: ${k.onyomi} · Kun: ${k.kunyomi}. Example: ${k.compounds[0].word} (${k.compounds[0].reading}) = ${k.compounds[0].meaning}.`,
        kanjiItem: k,
      };
    });
  }

  const pool: KanaChar[] =
    kind === 'hiragana'
      ? HIRAGANA_DATA
      : kind === 'katakana'
        ? KATAKANA_DATA
        : [...HIRAGANA_DATA, ...KATAKANA_DATA];

  const selected = [...pool].sort(() => Math.random() - 0.5).slice(0, 10);
  return selected.map((ch, idx) => {
    const distractors = pool
      .filter((other) => other.romaji !== ch.romaji)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map((other) => other.romaji);
    const options = [ch.romaji, ...distractors].sort(() => Math.random() - 0.5);
    return {
      id: `kana_${idx}_${ch.char}`,
      prompt: ch.char,
      subPrompt: `${ch.row} · ${localizeKanaGroup(ch.group, lang)}`,
      speakText: ch.char,
      category: ch.group === 'gojuon' ? 'Gojūon' : ch.group === 'dakuten' ? 'Dakuten' : 'Yōon',
      options,
      correctIndex: options.indexOf(ch.romaji),
      explanation:
        lang === 'id'
          ? `${ch.char} dibaca "${ch.romaji}". Contoh kata: ${ch.exampleJp} (${ch.exampleReading}) — ${ch.exampleMeaning}.`
          : `${ch.char} is read "${ch.romaji}". Example word: ${ch.exampleJp} (${ch.exampleReading}) — ${ch.exampleMeaning}.`,
    };
  });
}

export const ScriptStudio: React.FC<ScriptStudioProps> = ({
  lang = 'id',
  initialMode = 'hiragana',
  initialKanaGroup = 'all',
  initialDrillKind = 'hiragana',
  focusKanjiIds,
  focusNonce = 0,
  srsMap,
  bookmarks,
  showRomaji,
  onRecordSRS,
  onSaveSession,
  onToggleBookmark,
  onFocusModeChange,
  onBackToOverview,
}) => {
  const [mode, setMode] = useState<ScriptSubMode>(initialMode);
  const { speak, activeKey } = useJapaneseAudio();
  const t = UI_TEXT[lang].script;

  // Kana explorer state
  const [kanaGroup, setKanaGroup] = useState<KanaGroupFilter>(initialKanaGroup);
  const [selectedKana, setSelectedKana] = useState<KanaChar>(HIRAGANA_DATA[0]);

  const activeKanaDataset = mode === 'katakana' ? KATAKANA_DATA : HIRAGANA_DATA;
  const filteredKana = useMemo(() => {
    if (kanaGroup === 'all') return activeKanaDataset;
    return activeKanaDataset.filter((k) => k.group === kanaGroup);
  }, [activeKanaDataset, kanaGroup]);

  // 250 Kanji explorer state
  const [kanjiQuery, setKanjiQuery] = useState('');
  const [kanjiTheme, setKanjiTheme] = useState<'All' | KanjiItem['theme']>('All');
  const [kanjiLevel, setKanjiLevel] = useState<'All' | 'A1' | 'A2'>('All');
  const [selectedKanjiId, setSelectedKanjiId] = useState<string>(KANJI_250_DATA[0].id);

  const filteredKanji = useMemo(() => {
    const q = kanjiQuery.trim().toLowerCase();
    return KANJI_250_DATA.filter((k) => {
      if (kanjiLevel !== 'All' && k.level !== kanjiLevel) return false;
      if (kanjiTheme !== 'All' && k.theme !== kanjiTheme) return false;
      if (!q) return true;
      return (
        k.kanji.includes(q) ||
        k.onyomi.toLowerCase().includes(q) ||
        k.kunyomi.toLowerCase().includes(q) ||
        k.meaning.toLowerCase().includes(q) ||
        k.compounds.some(
          (c) =>
            c.word.includes(q) ||
            c.reading.toLowerCase().includes(q) ||
            c.meaning.toLowerCase().includes(q)
        )
      );
    });
  }, [kanjiLevel, kanjiQuery, kanjiTheme]);

  const inspectedKanji =
    KANJI_250_DATA.find((k) => k.id === selectedKanjiId) ?? filteredKanji[0] ?? KANJI_250_DATA[0];

  // Kanji SM-2 Flashcard state
  const [kanjiQueue, setKanjiQueue] = useState<KanjiItem[]>([]);
  const [kanjiSrsIdx, setKanjiSrsIdx] = useState(0);
  const [kanjiRevealed, setKanjiRevealed] = useState(false);
  const [kanjiSrsStartedAt, setKanjiSrsStartedAt] = useState(Date.now());
  const [kanjiSrsResults, setKanjiSrsResults] = useState<
    { itemId: string; category: string; isCorrect: boolean }[]
  >([]);
  const [kanjiSrsDone, setKanjiSrsDone] = useState<SessionRecord | null>(null);

  const startKanjiSrs = useCallback(
    (onlyIds?: string[]) => {
      const now = Date.now();
      let pool = onlyIds?.length
        ? KANJI_250_DATA.filter((k) => onlyIds.includes(k.id))
        : KANJI_250_DATA.filter((k) => isDue(srsMap[k.id], now));
      if (pool.length === 0) pool = [...KANJI_250_DATA];
      setKanjiQueue(pool.slice(0, 15));
      setKanjiSrsIdx(0);
      setKanjiRevealed(false);
      setKanjiSrsStartedAt(Date.now());
      setKanjiSrsResults([]);
      setKanjiSrsDone(null);
      onFocusModeChange(true);
    },
    [onFocusModeChange, srsMap]
  );

  const currentKanjiCard = kanjiQueue[kanjiSrsIdx];

  const handleGradeKanji = (quality: SRSQuality) => {
    if (!currentKanjiCard) return;
    onRecordSRS(currentKanjiCard.id, 'kanji', quality);
    const nextResults = [
      ...kanjiSrsResults,
      {
        itemId: currentKanjiCard.id,
        category: currentKanjiCard.theme,
        isCorrect: quality >= 3,
      },
    ];
    setKanjiSrsResults(nextResults);

    if (kanjiSrsIdx + 1 >= kanjiQueue.length) {
      const record = generateSessionRecord({
        mode: 'kanji-srs',
        title: t.kanjiSrsTitle,
        startedAt: kanjiSrsStartedAt,
        completedAt: Date.now(),
        results: nextResults,
        lang,
      });
      onSaveSession(record);
      setKanjiSrsDone(record);
      onFocusModeChange(false);
    } else {
      setKanjiSrsIdx((i) => i + 1);
      setKanjiRevealed(false);
    }
  };

  // Drill quiz state
  const [drillKind, setDrillKind] = useState<DrillKind>('hiragana');
  const [drillItems, setDrillItems] = useState<ScriptQuizItem[]>([]);
  const [drillIdx, setDrillIdx] = useState(0);
  const [drillSelected, setDrillSelected] = useState<number | null>(null);
  const [drillStartedAt, setDrillStartedAt] = useState(Date.now());
  const [drillResults, setDrillResults] = useState<
    { itemId: string; category: string; isCorrect: boolean }[]
  >([]);
  const [drillDone, setDrillDone] = useState<SessionRecord | null>(null);

  const startDrill = useCallback(
    (kind: DrillKind = drillKind) => {
      setDrillKind(kind);
      setDrillItems(buildScriptQuiz(kind, srsMap, lang));
      setDrillIdx(0);
      setDrillSelected(null);
      setDrillStartedAt(Date.now());
      setDrillResults([]);
      setDrillDone(null);
      onFocusModeChange(true);
    },
    [drillKind, lang, onFocusModeChange, srsMap]
  );

  React.useEffect(() => {
    if (focusNonce > 0) {
      setMode(initialMode);
      setKanaGroup(initialKanaGroup);
      if (initialMode === 'katakana') {
        onFocusModeChange(false);
        setSelectedKana(KATAKANA_DATA[0]);
      } else if (initialMode === 'hiragana') {
        onFocusModeChange(false);
        setSelectedKana(HIRAGANA_DATA[0]);
      } else if (initialMode === 'kanji') {
        onFocusModeChange(false);
        if (focusKanjiIds?.length) setSelectedKanjiId(focusKanjiIds[0]);
      } else if (initialMode === 'kanji-srs') {
        startKanjiSrs(focusKanjiIds);
      } else if (initialMode === 'drill') {
        startDrill(initialDrillKind);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusNonce]);

  const switchMode = (next: ScriptSubMode) => {
    setMode(next);
    if (next === 'hiragana') {
      onFocusModeChange(false);
      setSelectedKana(HIRAGANA_DATA[0]);
    } else if (next === 'katakana') {
      onFocusModeChange(false);
      setSelectedKana(KATAKANA_DATA[0]);
    } else if (next === 'kanji') {
      onFocusModeChange(false);
    } else if (next === 'kanji-srs') {
      startKanjiSrs();
    } else if (next === 'drill') {
      startDrill(drillKind);
    }
  };

  const currentDrill = drillItems[drillIdx];

  const handleSelectDrillOption = (idx: number) => {
    if (drillSelected !== null || !currentDrill) return;
    setDrillSelected(idx);
    const isCorrect = idx === currentDrill.correctIndex;
    if (currentDrill.kanjiItem) {
      onRecordSRS(currentDrill.kanjiItem.id, 'kanji', isCorrect ? 3 : 1);
    }
    setDrillResults((prev) => [
      ...prev,
      {
        itemId: currentDrill.id,
        category: currentDrill.category,
        isCorrect,
      },
    ]);
  };

  const handleNextDrill = () => {
    if (drillIdx + 1 >= drillItems.length) {
      const titleMap: Record<DrillKind, string> = {
        hiragana: t.drillHiraganaTitle,
        katakana: t.drillKatakanaTitle,
        'mixed-kana': t.drillMixedTitle,
        kanji: t.drillKanjiTitle,
      };
      const record = generateSessionRecord({
        mode: drillKind === 'kanji' ? 'kanji-quiz' : 'kana-quiz',
        title: titleMap[drillKind],
        startedAt: drillStartedAt,
        completedAt: Date.now(),
        results: drillResults,
        lang,
      });
      onSaveSession(record);
      setDrillDone(record);
      onFocusModeChange(false);
    } else {
      setDrillIdx((i) => i + 1);
      setDrillSelected(null);
    }
  };

  const dueKanjiCount = useMemo(
    () => KANJI_250_DATA.filter((k) => isDue(srsMap[k.id])).length,
    [srsMap]
  );

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
      {/* Studio Header & Mode Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-4 dark:border-zinc-800">
        <div>
          <h1 className="font-display text-2xl font-bold text-stone-900 dark:text-zinc-100">
            {t.title}
          </h1>
          <p className="mt-1 text-xs text-stone-500 dark:text-zinc-400">
            {t.subtitle(HIRAGANA_DATA.length, KATAKANA_DATA.length, KANJI_250_DATA.length)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="tablist"
            aria-label={t.tabsAria}
            className="flex flex-wrap items-center gap-1 rounded-lg bg-stone-200/70 p-1 dark:bg-zinc-900"
          >
            {(
              [
                { id: 'hiragana', label: 'Hiragana (104)' },
                { id: 'katakana', label: 'Katakana (104)' },
                { id: 'kanji', label: '250 Kanji' },
                { id: 'kanji-srs', label: t.tabSrs(dueKanjiCount) },
                { id: 'drill', label: t.tabDrill },
              ] as { id: ScriptSubMode; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={mode === tab.id}
                type="button"
                onClick={() => switchMode(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  mode === tab.id
                    ? 'bg-white text-stone-900 shadow-xs dark:bg-zinc-800 dark:text-white'
                    : 'text-stone-600 hover:text-stone-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {(mode === 'kanji-srs' || mode === 'drill') && (
            <button
              type="button"
              onClick={() => {
                onFocusModeChange(false);
                setMode('kanji');
              }}
              className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              {t.exitFocus}
            </button>
          )}
        </div>
      </div>

      {/* MODE 1 & 2: HIRAGANA / KATAKANA INTERACTIVE CHARTS */}
      {(mode === 'hiragana' || mode === 'katakana') && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-stone-200/60 p-1 dark:bg-zinc-900">
              {(
                [
                  { id: 'all', label: t.allCount(104) },
                  { id: 'gojuon', label: t.gojuonLabel },
                  { id: 'dakuten', label: t.dakutenLabel },
                  { id: 'yoon', label: t.yoonLabel },
                ] as { id: KanaGroupFilter; label: string }[]
              ).map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setKanaGroup(g.id)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    kanaGroup === g.id
                      ? 'bg-white text-stone-900 shadow-xs dark:bg-zinc-800 dark:text-white'
                      : 'text-stone-600 hover:text-stone-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setDrillKind(mode);
                setMode('drill');
                startDrill(mode);
              }}
              className="rounded-lg bg-indigo-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-800 dark:bg-indigo-600 dark:hover:bg-indigo-500"
            >
              {t.quizKanaNow(mode === 'hiragana' ? 'Hiragana' : 'Katakana')}
            </button>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 items-start">
            {/* Character Tiles */}
            <div className="lg:col-span-8 rounded-xl border border-stone-200 bg-white p-4 sm:p-5 dark:border-zinc-800 dark:bg-[#14171E]">
              <div className="grid grid-cols-5 gap-2 sm:grid-cols-6 md:grid-cols-8">
                {filteredKana.map((item) => {
                  const isSelected = selectedKana.char === item.char;
                  return (
                    <button
                      key={`${mode}-${item.char}`}
                      type="button"
                      onClick={() => {
                        setSelectedKana(item);
                        speak(item.char, `kana-${item.char}`);
                      }}
                      className={`flex flex-col items-center justify-center rounded-lg border py-2.5 px-1 transition-colors ${
                        isSelected
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-900 dark:border-indigo-500 dark:bg-indigo-950/50 dark:text-indigo-100'
                          : 'border-stone-200/90 bg-[#FAF9F6] text-stone-900 hover:border-indigo-400 hover:bg-white dark:border-zinc-800 dark:bg-[#10131A] dark:text-zinc-100 dark:hover:border-zinc-600'
                      }`}
                    >
                      <span className="font-jp text-xl sm:text-2xl font-bold leading-none">
                        {item.char}
                      </span>
                      {showRomaji && (
                        <span className="font-mono-num mt-1.5 text-[11px] text-stone-500 dark:text-zinc-400">
                          {item.romaji}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Kana Inspector */}
            <div className="lg:col-span-4 rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E] lg:sticky lg:top-6">
              <div className="flex items-center justify-between">
                <span className="text-xs text-stone-500 dark:text-zinc-400">
                  {selectedKana.row} · {localizeKanaGroup(selectedKana.group, lang)}
                </span>
                <button
                  type="button"
                  onClick={() => speak(selectedKana.char, `kana-det-${selectedKana.char}`)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    activeKey === `kana-det-${selectedKana.char}`
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                      : 'border-stone-200 text-stone-700 hover:bg-stone-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800'
                  }`}
                >
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.sound}
                </button>
              </div>

              <div className="my-6 rounded-xl border border-stone-200/80 bg-[#FAF9F6] py-8 text-center dark:border-zinc-800 dark:bg-[#10131A]">
                <div className="font-jp text-6xl font-bold text-stone-900 dark:text-white">
                  {selectedKana.char}
                </div>
                <div className="font-mono-num mt-2 text-lg font-semibold text-indigo-700 dark:text-indigo-400">
                  {selectedKana.romaji}
                </div>
              </div>

              <div className="space-y-2 rounded-lg border border-stone-200/80 bg-[#FAF9F6] p-4 dark:border-zinc-800 dark:bg-[#10131A]">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-stone-500 dark:text-zinc-400">
                    {t.exampleWord}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      speak(selectedKana.exampleJp, `kana-ex-${selectedKana.char}`)
                    }
                    className="inline-flex items-center gap-1 text-xs font-medium text-indigo-700 hover:underline dark:text-indigo-400"
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.listen}
                  </button>
                </div>
                <p className="font-jp text-lg font-bold text-stone-900 dark:text-zinc-100">
                  {selectedKana.exampleJp}
                </p>
                <p className="font-mono-num text-xs text-stone-500 dark:text-zinc-400">
                  {selectedKana.exampleReading}
                </p>
                <p className="text-sm text-stone-700 dark:text-zinc-300">
                  {selectedKana.exampleMeaning}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODE 3: 250 KANJI DASAR BROWSER */}
      {mode === 'kanji' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative w-full sm:w-64">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={kanjiQuery}
                  onChange={(e) => setKanjiQuery(e.target.value)}
                  placeholder={t.searchKanjiPlaceholder}
                  className="w-full rounded-lg border border-stone-300 bg-white py-2 pl-9 pr-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-indigo-600 focus:outline-none dark:border-zinc-700 dark:bg-[#14171E] dark:text-zinc-100"
                />
              </div>

              <div className="flex items-center gap-1 rounded-lg bg-stone-200/60 p-1 dark:bg-zinc-900">
                {(['All', 'A1', 'A2'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setKanjiLevel(lvl)}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      kanjiLevel === lvl
                        ? 'bg-white text-stone-900 shadow-xs dark:bg-zinc-800 dark:text-white'
                        : 'text-stone-600 hover:text-stone-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                    }`}
                  >
                    {lvl === 'All' ? t.allLevels : t.levelTag(lvl)}
                  </button>
                ))}
              </div>
            </div>

            <span className="font-mono-num text-xs text-stone-500 dark:text-zinc-400">
              {t.showingKanji(filteredKanji.length, KANJI_250_DATA.length)}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-stone-200/60 p-1 dark:bg-zinc-900">
            {KANJI_THEMES.map((theme) => (
              <button
                key={theme}
                type="button"
                onClick={() => setKanjiTheme(theme)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  kanjiTheme === theme
                    ? 'bg-white text-stone-900 shadow-xs dark:bg-zinc-800 dark:text-white'
                    : 'text-stone-600 hover:text-stone-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                }`}
              >
                {theme === 'All' ? (lang === 'id' ? 'Semua' : 'All') : theme}
              </button>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-12 items-start">
            {/* Kanji Grid */}
            <div className="lg:col-span-7 rounded-xl border border-stone-200 bg-white p-4 dark:border-zinc-800 dark:bg-[#14171E] max-h-[600px] overflow-y-auto">
              {filteredKanji.length === 0 ? (
                <div className="p-8 text-center text-sm text-stone-500 dark:text-zinc-400">
                  {t.noMatchingKanji}
                </div>
              ) : (
                <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
                  {filteredKanji.map((k) => {
                    const isSelected = inspectedKanji.id === k.id;
                    const tier = getMasteryTier(srsMap[k.id]);
                    return (
                      <button
                        key={k.id}
                        type="button"
                        onClick={() => setSelectedKanjiId(k.id)}
                        className={`flex flex-col items-center rounded-lg border p-2.5 text-center transition-colors ${
                          isSelected
                            ? 'border-indigo-600 bg-indigo-50/80 text-indigo-950 dark:border-indigo-500 dark:bg-indigo-950/40 dark:text-indigo-100'
                            : 'border-stone-200/80 bg-[#FAF9F6] text-stone-900 hover:border-indigo-400 dark:border-zinc-800 dark:bg-[#10131A] dark:text-zinc-100'
                        }`}
                      >
                        <span className="font-jp text-2xl font-bold leading-none">{k.kanji}</span>
                        <span className="mt-1.5 w-full truncate text-[11px] text-stone-600 dark:text-zinc-300">
                          {k.meaning}
                        </span>
                        <span className="font-mono-num mt-0.5 text-[10px] text-stone-400 dark:text-zinc-500">
                          {k.level} · {tier === 'New' ? t.strokeShort(k.strokes) : localizeMasteryTier(tier, lang)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Kanji Inspector */}
            <div className="lg:col-span-5 rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E] lg:sticky lg:top-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs text-stone-500 dark:text-zinc-400">
                    {inspectedKanji.level} · {inspectedKanji.theme} · {t.strokesLabel(inspectedKanji.strokes)}
                  </p>
                  <div className="mt-3 flex items-baseline gap-4">
                    <span className="font-jp text-5xl font-bold text-stone-900 dark:text-white">
                      {inspectedKanji.kanji}
                    </span>
                    <span className="text-lg font-semibold text-stone-800 dark:text-zinc-200">
                      {inspectedKanji.meaning}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      speak(
                        inspectedKanji.compounds[0]?.word ?? inspectedKanji.kanji,
                        `kj-${inspectedKanji.id}`
                      )
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-stone-200 px-2.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.speak}
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(inspectedKanji.id)}
                    aria-pressed={bookmarks.includes(inspectedKanji.id)}
                    aria-label={t.bookmarkKanjiAria}
                    className={`rounded-lg border p-1.5 transition-colors ${
                      bookmarks.includes(inspectedKanji.id)
                        ? 'border-amber-400 bg-amber-50 text-amber-700 dark:border-amber-600 dark:bg-amber-950/40 dark:text-amber-300'
                        : 'border-stone-200 text-stone-500 hover:bg-stone-50 dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800'
                    }`}
                  >
                    <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <dl className="mt-5 grid grid-cols-2 gap-3 rounded-lg border border-stone-200/80 bg-[#FAF9F6] p-3.5 dark:border-zinc-800 dark:bg-[#10131A]">
                <div>
                  <dt className="text-[11px] font-medium text-stone-500 dark:text-zinc-400">
                    Onyomi (音読み)
                  </dt>
                  <dd className="font-jp mt-1 text-sm font-semibold text-stone-900 dark:text-zinc-100">
                    {inspectedKanji.onyomi}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium text-stone-500 dark:text-zinc-400">
                    Kunyomi (訓読み)
                  </dt>
                  <dd className="font-jp mt-1 text-sm font-semibold text-stone-900 dark:text-zinc-100">
                    {inspectedKanji.kunyomi}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 space-y-2.5">
                <div className="text-xs font-medium text-stone-500 dark:text-zinc-400">
                  {t.compoundsTitle}
                </div>
                {inspectedKanji.compounds.map((c, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-3 rounded-lg border border-stone-200/80 bg-[#FAF9F6] px-3.5 py-2.5 dark:border-zinc-800 dark:bg-[#10131A]"
                  >
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="font-jp text-base font-bold text-stone-900 dark:text-zinc-100">
                          {c.word}
                        </span>
                        <span className="font-jp text-xs text-stone-500 dark:text-zinc-400">
                          {c.reading}
                        </span>
                      </div>
                      <p className="text-xs text-stone-600 dark:text-zinc-300">{c.meaning}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => speak(c.word, `kjc-${inspectedKanji.id}-${idx}`)}
                      aria-label={`Listen to ${c.word}`}
                      className="rounded-md border border-stone-200 p-1.5 text-stone-600 hover:bg-white dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                    >
                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODE 4: KANJI SM-2 SPACED REPETITION */}
      {mode === 'kanji-srs' && (
        <>
          {kanjiSrsDone ? (
            <SessionFeedbackCard
              session={kanjiSrsDone}
              lang={lang}
              onRetry={() => startKanjiSrs()}
              onReviewMissed={() => startKanjiSrs(kanjiSrsDone.missedItemIds)}
              onBackToOverview={() => {
                onFocusModeChange(false);
                onBackToOverview();
              }}
            />
          ) : currentKanjiCard ? (
            <div className="mx-auto max-w-2xl space-y-5">
              <div className="flex items-center justify-between text-xs text-stone-500 dark:text-zinc-400">
                <span>
                  {t.kanjiLabel}{' '}
                  <span className="font-mono-num font-semibold text-stone-800 dark:text-zinc-200">
                    {kanjiSrsIdx + 1}
                  </span>{' '}
                  {t.of} <span className="font-mono-num">{kanjiQueue.length}</span> ·{' '}
                  {currentKanjiCard.level} · {currentKanjiCard.theme}
                </span>
                <span className="font-mono-num">
                  {localizeMasteryTier(getMasteryTier(srsMap[currentKanjiCard.id]), lang)} ·{' '}
                  {formatRelativeDue(srsMap[currentKanjiCard.id], Date.now(), lang)}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-zinc-800">
                <div
                  className="h-full bg-indigo-700 transition-all dark:bg-indigo-500"
                  style={{ width: `${((kanjiSrsIdx + 1) / kanjiQueue.length) * 100}%` }}
                />
              </div>

              <div className="rounded-xl border border-stone-200 bg-white p-6 sm:p-10 dark:border-zinc-800 dark:bg-[#14171E]">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-stone-500 dark:text-zinc-400">
                    {t.strokesLabel(currentKanjiCard.strokes)} · {currentKanjiCard.theme}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      speak(
                        currentKanjiCard.compounds[0]?.word ?? currentKanjiCard.kanji,
                        `ksrs-${currentKanjiCard.id}`
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-md border border-stone-200 px-2.5 py-1 text-xs font-medium text-stone-700 hover:bg-stone-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.audio}
                  </button>
                </div>

                <div className="py-10 text-center">
                  <div className="font-jp text-6xl sm:text-7xl font-bold text-stone-900 dark:text-white">
                    {currentKanjiCard.kanji}
                  </div>
                </div>

                {!kanjiRevealed ? (
                  <div className="text-center">
                    <button
                      type="button"
                      onClick={() => setKanjiRevealed(true)}
                      className="rounded-lg bg-indigo-700 px-8 py-3 text-sm font-semibold text-white hover:bg-indigo-800 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                    >
                      {t.showReadings}
                    </button>
                  </div>
                ) : (
                  <div className="space-y-5 border-t border-stone-200 pt-6 dark:border-zinc-800">
                    <div className="grid gap-4 sm:grid-cols-3">
                      <div>
                        <div className="text-xs text-stone-500 dark:text-zinc-400">{t.meaning}</div>
                        <div className="mt-1 text-lg font-semibold text-stone-900 dark:text-zinc-100">
                          {currentKanjiCard.meaning}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-stone-500 dark:text-zinc-400">Onyomi</div>
                        <div className="font-jp mt-1 text-sm font-semibold text-stone-900 dark:text-zinc-100">
                          {currentKanjiCard.onyomi}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-stone-500 dark:text-zinc-400">Kunyomi</div>
                        <div className="font-jp mt-1 text-sm font-semibold text-stone-900 dark:text-zinc-100">
                          {currentKanjiCard.kunyomi}
                        </div>
                      </div>
                    </div>

                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {currentKanjiCard.compounds.map((c, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between rounded-lg border border-stone-200/80 bg-[#FAF9F6] px-3.5 py-2.5 dark:border-zinc-800 dark:bg-[#10131A]"
                        >
                          <div>
                            <div className="font-jp text-sm font-bold text-stone-900 dark:text-zinc-100">
                              {c.word}{' '}
                              <span className="font-normal text-xs text-stone-500">
                                ({c.reading})
                              </span>
                            </div>
                            <div className="text-xs text-stone-600 dark:text-zinc-300">
                              {c.meaning}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => speak(c.word, `ksrs-c-${idx}`)}
                            className="rounded p-1 text-stone-500 hover:bg-stone-200/60 dark:text-zinc-400 dark:hover:bg-zinc-800"
                          >
                            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {(
                        [
                          {
                            q: 1 as SRSQuality,
                            label: t.gradeAgain,
                            style:
                              'border-red-200 bg-red-50 text-red-900 hover:bg-red-100 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-200',
                          },
                          {
                            q: 2 as SRSQuality,
                            label: t.gradeHard,
                            style:
                              'border-amber-200 bg-amber-50 text-amber-900 hover:bg-amber-100 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200',
                          },
                          {
                            q: 3 as SRSQuality,
                            label: t.gradeGood,
                            style:
                              'border-indigo-200 bg-indigo-50 text-indigo-900 hover:bg-indigo-100 dark:border-indigo-900/50 dark:bg-indigo-950/40 dark:text-indigo-200',
                          },
                          {
                            q: 4 as SRSQuality,
                            label: t.gradeEasy,
                            style:
                              'border-emerald-200 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-200',
                          },
                        ] as const
                      ).map((btn) => (
                        <button
                          key={btn.q}
                          type="button"
                          onClick={() => handleGradeKanji(btn.q)}
                          className={`flex flex-col items-center rounded-lg border px-3 py-2.5 text-center transition-colors ${btn.style}`}
                        >
                          <span className="text-xs font-semibold">{btn.label}</span>
                          <span className="font-mono-num mt-0.5 text-[11px] opacity-80">
                            {previewIntervalLabel(
                              srsMap[currentKanjiCard.id],
                              currentKanjiCard.id,
                              'kanji',
                              btn.q,
                              lang
                            )}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : null}
        </>
      )}

      {/* MODE 5: 10-ITEM KANA & KANJI DRILL */}
      {mode === 'drill' && (
        <>
          {drillDone ? (
            <SessionFeedbackCard
              session={drillDone}
              lang={lang}
              onRetry={() => startDrill(drillKind)}
              onBackToOverview={() => {
                onFocusModeChange(false);
                onBackToOverview();
              }}
            />
          ) : currentDrill ? (
            <div className="mx-auto max-w-2xl space-y-5">
              <div className="flex flex-wrap items-center gap-1 rounded-lg bg-stone-200/60 p-1 dark:bg-zinc-900">
                {(
                  [
                    { id: 'hiragana', label: 'Hiragana' },
                    { id: 'katakana', label: 'Katakana' },
                    { id: 'mixed-kana', label: t.drillMixedKana },
                    { id: 'kanji', label: '250 Kanji' },
                  ] as { id: DrillKind; label: string }[]
                ).map((k) => (
                  <button
                    key={k.id}
                    type="button"
                    onClick={() => startDrill(k.id)}
                    className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                      drillKind === k.id
                        ? 'bg-white text-stone-900 shadow-xs dark:bg-zinc-800 dark:text-white'
                        : 'text-stone-600 hover:text-stone-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                    }`}
                  >
                    {k.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between text-xs text-stone-500 dark:text-zinc-400">
                <span>
                  {t.questionLabel}{' '}
                  <span className="font-mono-num font-semibold text-stone-800 dark:text-zinc-200">
                    {drillIdx + 1}
                  </span>{' '}
                  {t.of} <span className="font-mono-num">{drillItems.length}</span> ·{' '}
                  {currentDrill.subPrompt}
                </span>
                <span className="font-mono-num">
                  {t.score}: {drillResults.filter((r) => r.isCorrect).length}/{drillResults.length}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-zinc-800">
                <div
                  className="h-full bg-indigo-700 transition-all dark:bg-indigo-500"
                  style={{ width: `${((drillIdx + 1) / drillItems.length) * 100}%` }}
                />
              </div>

              <div className="rounded-xl border border-stone-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-[#14171E]">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-stone-500 dark:text-zinc-400">
                    {drillKind === 'kanji'
                      ? t.selectKanjiMatch
                      : t.selectRomajiMatch}
                  </span>
                  <button
                    type="button"
                    onClick={() => speak(currentDrill.speakText, `drill-${currentDrill.id}`)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-stone-200 px-2.5 py-1 text-xs font-medium text-stone-700 hover:bg-stone-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.audio}
                  </button>
                </div>

                <div className="my-7 text-center">
                  <div className="font-jp text-5xl sm:text-6xl font-bold text-stone-900 dark:text-white">
                    {currentDrill.prompt}
                  </div>
                </div>

                <div className="space-y-2.5">
                  {currentDrill.options.map((opt, idx) => {
                    const isAnswered = drillSelected !== null;
                    const isCorrect = idx === currentDrill.correctIndex;
                    const isChosen = idx === drillSelected;

                    let cardStyle =
                      'border-stone-200 bg-white hover:bg-stone-50 text-stone-800 dark:border-zinc-800 dark:bg-[#10131A] dark:hover:bg-zinc-800/80 dark:text-zinc-200';
                    if (isAnswered) {
                      if (isCorrect) {
                        cardStyle =
                          'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-100';
                      } else if (isChosen) {
                        cardStyle =
                          'border-red-500 bg-red-50 text-red-950 dark:border-red-600 dark:bg-red-950/40 dark:text-red-100';
                      } else {
                        cardStyle = 'border-stone-200 opacity-50 dark:border-zinc-800';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => handleSelectDrillOption(idx)}
                        className={`flex w-full items-center justify-between rounded-lg border px-4 py-3 text-left text-sm font-medium transition-colors ${cardStyle}`}
                      >
                        <span className="font-jp">{opt}</span>
                        {isAnswered && isCorrect && (
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400"
                            aria-hidden="true"
                          />
                        )}
                        {isAnswered && isChosen && !isCorrect && (
                          <XCircle
                            className="h-4 w-4 shrink-0 text-red-700 dark:text-red-400"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {drillSelected !== null && (
                  <div className="mt-6 space-y-4 border-t border-stone-200 pt-5 dark:border-zinc-800">
                    <div className="rounded-lg bg-[#FAF9F6] p-4 text-xs leading-relaxed text-stone-700 dark:bg-[#10131A] dark:text-zinc-300">
                      {currentDrill.explanation}
                    </div>
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={handleNextDrill}
                        className="rounded-lg bg-indigo-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                      >
                        {drillIdx + 1 >= drillItems.length ? t.finishReport : t.nextItem}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
};
