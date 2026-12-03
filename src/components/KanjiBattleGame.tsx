import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  CheckCircle2,
  ChevronRight,
  Flame,
  Lock,
  RotateCcw,
  Shield,
  Sparkles,
  Star,
  Swords,
  Unlock,
  Users,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { useJapaneseAudio } from '../hooks/useJapaneseAudio';
import { gameAudio } from '../lib/gameAudio';
import {
  ALL_GAME_KANJI_ITEMS,
  BattlePromptQuestion,
  BattleScope,
  buildBattleQuestion,
  buildQuestionForItem,
  GameKanjiItem,
  getItemsForLevel,
  getPoolForScope,
  JFT_TOTAL_UNIQUE_KANJI_COUNT,
  KANJI_BATTLE_LEVELS,
  KanjiBattleLevelConfig,
} from '../lib/kanjiGameCurriculum';
import {
  AppLanguage,
  KanjiBattleProgress,
  SessionRecord,
  SRSQuality,
  SRSState,
} from '../types/study';

interface KanjiBattleGameProps {
  lang?: AppLanguage;
  srsMap: Record<string, SRSState>;
  battleProgress?: KanjiBattleProgress;
  onUpdateBattleProgress: (next: KanjiBattleProgress) => void;
  onRecordSRS: (itemId: string, itemType: 'vocab' | 'grammar' | 'kanji', quality: SRSQuality) => void;
  onSaveSession: (session: SessionRecord) => void;
  onFocusModeChange?: (focus: boolean) => void;
}

type GameScreenState = 'TITLE_MENU' | 'PLAYING_SOLO' | 'PLAYING_DUEL' | 'SUMMARY';
type GamePlayMode = 'solo' | 'duel';
type RoundMode = 'boss' | 'marathon';
type DeckOrder = 'progressive' | 'random';

interface CombatBanner {
  id: number;
  kind: 'hit' | 'crit' | 'block' | 'damage' | 'p1-hit' | 'p2-hit';
  title: string;
  subtitle: string;
}

interface EncounterLog {
  item: GameKanjiItem;
  isCorrect: boolean;
  wasBlocked?: boolean;
}

const DEFAULT_PROGRESS: KanjiBattleProgress = {
  xp: 0,
  highestUnlockedLevel: 1,
  wins: 0,
  totalBattles: 0,
  bestCombo: 0,
  masteredItemIds: [],
  levelStats: {},
};

const P1_KEYS = ['a', 's', 'd', 'f'];
const P2_KEYS = ['j', 'k', 'l', ';'];

const BOSS_ACCENT_STYLES: Record<
  KanjiBattleLevelConfig['accentTheme'],
  { border: string; ring: string; glow: string; badge: string }
> = {
  emerald: {
    border: 'border-emerald-500/40',
    ring: 'from-emerald-600/30 to-teal-900/40',
    glow: 'text-emerald-300',
    badge: 'text-emerald-400',
  },
  sky: {
    border: 'border-sky-500/40',
    ring: 'from-sky-600/30 to-indigo-900/40',
    glow: 'text-sky-300',
    badge: 'text-sky-400',
  },
  indigo: {
    border: 'border-indigo-500/40',
    ring: 'from-indigo-600/30 to-slate-900/40',
    glow: 'text-indigo-300',
    badge: 'text-indigo-400',
  },
  amber: {
    border: 'border-amber-500/40',
    ring: 'from-amber-600/30 to-orange-950/40',
    glow: 'text-amber-300',
    badge: 'text-amber-400',
  },
  rose: {
    border: 'border-rose-500/40',
    ring: 'from-rose-600/30 to-red-950/40',
    glow: 'text-rose-300',
    badge: 'text-rose-400',
  },
  violet: {
    border: 'border-violet-500/40',
    ring: 'from-violet-600/30 to-indigo-950/40',
    glow: 'text-violet-300',
    badge: 'text-violet-400',
  },
};

function getPlayerRank(xp: number): { rankTitle: string; levelNum: number; nextXp: number } {
  const levelNum = Math.floor(xp / 250) + 1;
  const nextXp = levelNum * 250;
  if (levelNum >= 15) return { rankTitle: 'Shogun Kanji JFT A2', levelNum, nextXp };
  if (levelNum >= 10) return { rankTitle: 'Master Aksara A2', levelNum, nextXp };
  if (levelNum >= 6) return { rankTitle: 'Ksatria Kanji', levelNum, nextXp };
  if (levelNum >= 3) return { rankTitle: 'Penjelajah A1–A2', levelNum, nextXp };
  return { rankTitle: 'Pemula Dojo', levelNum, nextXp };
}

function getBaseSrsId(itemId: string): string {
  return itemId.replace(/_alt\d+$/, '');
}

export const KanjiBattleGame: React.FC<KanjiBattleGameProps> = ({
  lang = 'id',
  srsMap,
  battleProgress,
  onUpdateBattleProgress,
  onRecordSRS,
  onSaveSession,
  onFocusModeChange,
}) => {
  const progress = battleProgress ?? DEFAULT_PROGRESS;
  const { speak, stop: stopSpeech } = useJapaneseAudio();

  const [screen, setScreen] = useState<GameScreenState>('TITLE_MENU');
  const [playMode, setPlayMode] = useState<GamePlayMode>('solo');
  const [battleScope, setBattleScope] = useState<BattleScope>('all-jft');
  const [roundMode, setRoundMode] = useState<RoundMode>('marathon');
  const [deckOrder, setDeckOrder] = useState<DeckOrder>('progressive');
  const [unlockAllPractice, setUnlockAllPractice] = useState(true);
  const [muted, setMuted] = useState(false);
  const [selectedLevelNum, setSelectedLevelNum] = useState<number>(
    Math.min(10, Math.max(1, progress.highestUnlockedLevel || 1))
  );

  // Active run config snapshot (kept fixed during a battle even if menu defaults change)
  const [runScope, setRunScope] = useState<BattleScope>('all-jft');
  const [runRoundMode, setRunRoundMode] = useState<RoundMode>('marathon');
  const [runDeckTotal, setRunDeckTotal] = useState<number>(ALL_GAME_KANJI_ITEMS.length);
  const [runDeckIdx, setRunDeckIdx] = useState<number>(0);

  // Solo state
  const [playerHp, setPlayerHp] = useState(100);
  const [bossHp, setBossHp] = useState(160);
  const [combo, setCombo] = useState(0);
  const [maxRunCombo, setMaxRunCombo] = useState(0);
  const [shieldReady, setShieldReady] = useState(false);
  const [shieldCharge, setShieldCharge] = useState(0); // 0..2 consecutive hits -> 2 grants BLOCK
  const [blocksUsed, setBlocksUsed] = useState(0);
  const [soloQuestion, setSoloQuestion] = useState<BattlePromptQuestion | null>(null);
  const [soloPickedIdx, setSoloPickedIdx] = useState<number | null>(null);
  const [timeLeftMs, setTimeLeftMs] = useState(15000);
  const [turnStartedAt, setTurnStartedAt] = useState(Date.now());
  const [battleStartedAt, setBattleStartedAt] = useState(Date.now());
  const [encounterLogs, setEncounterLogs] = useState<EncounterLog[]>([]);
  const [banner, setBanner] = useState<CombatBanner | null>(null);
  const [xpEarnedLast, setXpEarnedLast] = useState(0);
  const [summaryWinner, setSummaryWinner] = useState<'player' | 'boss' | 'p1' | 'p2'>('player');

  // 2-Player Split Duel state
  const [p1Hp, setP1Hp] = useState(150);
  const [p2Hp, setP2Hp] = useState(150);
  const [p1Combo, setP1Combo] = useState(0);
  const [p2Combo, setP2Combo] = useState(0);
  const [p1Shield, setP1Shield] = useState(false);
  const [p2Shield, setP2Shield] = useState(false);
  const [p1Question, setP1Question] = useState<BattlePromptQuestion | null>(null);
  const [p2Question, setP2Question] = useState<BattlePromptQuestion | null>(null);
  const [p1Picked, setP1Picked] = useState<number | null>(null);
  const [p2Picked, setP2Picked] = useState<number | null>(null);

  const recentIdsRef = useRef<Set<string>>(new Set());
  const marathonQueueRef = useRef<GameKanjiItem[]>([]);
  const marathonCursorRef = useRef<number>(0);
  const duelQueueRef = useRef<GameKanjiItem[]>([]);
  const duelCursorRef = useRef<number>(0);
  const nextTimerRef = useRef<number | null>(null);
  const duelLockP1Ref = useRef(false);
  const duelLockP2Ref = useRef(false);

  const activeLevelConfig = useMemo(
    () => KANJI_BATTLE_LEVELS.find((l) => l.level === selectedLevelNum) ?? KANJI_BATTLE_LEVELS[0],
    [selectedLevelNum]
  );

  // Sync mute state
  useEffect(() => {
    gameAudio.muted = muted;
  }, [muted]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (nextTimerRef.current) window.clearTimeout(nextTimerRef.current);
      stopSpeech();
      onFocusModeChange?.(false);
    };
  }, [onFocusModeChange, stopSpeech]);

  const weakItemIds = useMemo(() => {
    const masteredSet = new Set(progress.masteredItemIds);
    return ALL_GAME_KANJI_ITEMS.filter((item) => {
      const s = srsMap[getBaseSrsId(item.id)];
      return !masteredSet.has(item.id) || (s && s.lapses > 0);
    }).map((item) => item.id);
  }, [progress.masteredItemIds, srsMap]);

  const triggerBanner = useCallback(
    (kind: CombatBanner['kind'], title: string, subtitle: string) => {
      setBanner({ id: Date.now() + Math.random(), kind, title, subtitle });
    },
    []
  );

  const levelPoolStats = useMemo(() => {
    const masteredSet = new Set(progress.masteredItemIds);
    return KANJI_BATTLE_LEVELS.map((lvl) => {
      const pool = getItemsForLevel(lvl.level);
      const masteredCount = pool.filter((it) => masteredSet.has(it.id)).length;
      return {
        level: lvl.level,
        total: pool.length,
        masteredCount,
      };
    });
  }, [progress.masteredItemIds]);

  const finishSoloBattle = useCallback(
    (didWin: boolean, logs: EncounterLog[], maxComboAchieved: number) => {
      if (nextTimerRef.current) window.clearTimeout(nextTimerRef.current);
      const correctCount = logs.filter((l) => l.isCorrect).length;
      const totalCount = Math.max(1, logs.length);
      const accuracyPct = Math.round((correctCount / totalCount) * 100);
      const stars = didWin ? (accuracyPct >= 90 ? 3 : accuracyPct >= 75 ? 2 : 1) : 0;
      const baseXp =
        runRoundMode === 'marathon'
          ? correctCount * 18 + maxComboAchieved * 15
          : didWin
            ? activeLevelConfig.xpReward + maxComboAchieved * 15
            : Math.max(25, correctCount * 12);

      const newMastered = new Set(progress.masteredItemIds);
      logs.forEach((l) => {
        if (l.isCorrect) newMastered.add(l.item.id);
      });

      const shouldUpdateLevelStat = runScope === 'level' && runRoundMode === 'boss';
      const prevLvlStat = progress.levelStats[activeLevelConfig.level];
      const nextUnlock =
        shouldUpdateLevelStat && didWin
          ? Math.min(10, Math.max(progress.highestUnlockedLevel, activeLevelConfig.level + 1))
          : progress.highestUnlockedLevel;

      const nextLevelStats = shouldUpdateLevelStat
        ? {
            ...progress.levelStats,
            [activeLevelConfig.level]: {
              stars: Math.max(prevLvlStat?.stars ?? 0, stars),
              bestAccuracy: Math.max(prevLvlStat?.bestAccuracy ?? 0, accuracyPct),
              clears: (prevLvlStat?.clears ?? 0) + (didWin ? 1 : 0),
            },
          }
        : progress.levelStats;

      onUpdateBattleProgress({
        xp: progress.xp + baseXp,
        highestUnlockedLevel: nextUnlock,
        wins: progress.wins + (didWin ? 1 : 0),
        totalBattles: progress.totalBattles + 1,
        bestCombo: Math.max(progress.bestCombo, maxComboAchieved),
        masteredItemIds: Array.from(newMastered),
        levelStats: nextLevelStats,
      });

      const scopeTitle =
        runScope === 'all-jft'
          ? `Maraton Semua Kanji JFT A2 (${ALL_GAME_KANJI_ITEMS.length})`
          : runScope === 'core-250'
            ? 'Maraton 250 Kanji Inti'
            : activeLevelConfig.titleId;

      const durationSec = Math.max(10, Math.round((Date.now() - battleStartedAt) / 1000));
      const missedIds = logs.filter((l) => !l.isCorrect).map((l) => getBaseSrsId(l.item.id));
      onSaveSession({
        id: `sess_battle_${Date.now()}`,
        mode: 'kanji-battle',
        title: `Arena Kanji · ${scopeTitle}`,
        startedAt: battleStartedAt,
        completedAt: Date.now(),
        totalItems: totalCount,
        correctItems: correctCount,
        accuracyPct,
        durationSec,
        sectionBreakdowns: [
          {
            category:
              runScope === 'level'
                ? `Level ${activeLevelConfig.level} · ${activeLevelConfig.bossName}`
                : scopeTitle,
            total: totalCount,
            correct: correctCount,
            accuracyPct,
          },
        ],
        strengths: didWin ? [`Menuntaskan ${scopeTitle} (${accuracyPct}%)`] : [],
        focusAreas:
          missedIds.length > 0
            ? [`${missedIds.length} kanji perlu diulang`]
            : [],
        feedbackSummary:
          runRoundMode === 'marathon'
            ? `Sesi ${scopeTitle}: menjawab ${correctCount}/${totalCount} soal tepat (${accuracyPct}%) dengan kombo maksimal ${maxComboAchieved}x.`
            : didWin
              ? `Menang melawan ${activeLevelConfig.bossName} pada ${activeLevelConfig.titleId} dengan akurasi ${accuracyPct}% dan kombo maksimal ${maxComboAchieved}x.`
              : `Pertarungan Level ${activeLevelConfig.level} selesai dengan akurasi ${accuracyPct}%. Tinjau kanji yang terlewat di bawah lalu coba lagi.`,
        recommendations: [
          didWin && runScope === 'level' && activeLevelConfig.level < 10
            ? `Lanjutkan ke Level ${activeLevelConfig.level + 1} atau coba mode Maraton Semua Kanji.`
            : 'Ulangi kanji yang ditandai merah di bawah atau latih di tab Menulis Kanji.',
        ],
        missedItemIds: missedIds,
        updatedAt: Date.now(),
      });

      if (didWin) gameAudio.playVictory();
      else gameAudio.playDefeat();

      setXpEarnedLast(baseXp);
      setSummaryWinner(didWin ? 'player' : 'boss');
      setScreen('SUMMARY');
      onFocusModeChange?.(false);
    },
    [
      activeLevelConfig,
      battleStartedAt,
      onFocusModeChange,
      onSaveSession,
      onUpdateBattleProgress,
      progress,
      runRoundMode,
      runScope,
    ]
  );

  const dealNextSoloQuestion = useCallback(
    (lvlConfig: KanjiBattleLevelConfig, scopeOverride?: BattleScope, rModeOverride?: RoundMode) => {
      const effScope = scopeOverride ?? runScope;
      const effRound = rModeOverride ?? runRoundMode;

      let q: BattlePromptQuestion;
      if (effRound === 'marathon' || effScope !== 'level') {
        const queue = marathonQueueRef.current;
        const idx = marathonCursorRef.current;
        const item = queue[idx % Math.max(1, queue.length)];
        setRunDeckIdx((idx % Math.max(1, queue.length)) + 1);
        marathonCursorRef.current = idx + 1;
        q = buildQuestionForItem(
          item,
          ['kanji-to-meaning', 'kanji-to-reading', 'meaning-to-kanji'],
          item.levelNumber
        );
      } else {
        q = buildBattleQuestion(lvlConfig, recentIdsRef.current, weakItemIds);
        recentIdsRef.current.add(q.item.id);
        if (recentIdsRef.current.size > 80) {
          const first = recentIdsRef.current.values().next().value;
          if (first) recentIdsRef.current.delete(first);
        }
      }

      setSoloQuestion(q);
      setSoloPickedIdx(null);
      setTimeLeftMs(lvlConfig.secondsPerTurn * 1000);
      setTurnStartedAt(Date.now());
    },
    [runRoundMode, runScope, weakItemIds]
  );

  const buildDuelQuestionFromQueue = useCallback(
    (lvlConfig: KanjiBattleLevelConfig, scopeToUse: BattleScope) => {
      if (scopeToUse === 'level') {
        const nextQ = buildBattleQuestion(lvlConfig, recentIdsRef.current, []);
        recentIdsRef.current.add(nextQ.item.id);
        return nextQ;
      }
      const queue = duelQueueRef.current;
      const idx = duelCursorRef.current;
      const item = queue[idx % Math.max(1, queue.length)];
      duelCursorRef.current = idx + 1;
      return buildQuestionForItem(
        item,
        ['kanji-to-meaning', 'kanji-to-reading', 'meaning-to-kanji'],
        item.levelNumber
      );
    },
    []
  );

  const startBattle = useCallback(
    (
      levelNum: number,
      modeChoice: GamePlayMode,
      opts?: { scope?: BattleScope; rMode?: RoundMode; order?: DeckOrder }
    ) => {
      if (nextTimerRef.current) window.clearTimeout(nextTimerRef.current);
      const lvlCfg = KANJI_BATTLE_LEVELS.find((l) => l.level === levelNum) ?? KANJI_BATTLE_LEVELS[0];
      const effScope = opts?.scope ?? battleScope;
      const effRound = opts?.rMode ?? (effScope !== 'level' ? 'marathon' : roundMode);
      const effOrder = opts?.order ?? deckOrder;

      setSelectedLevelNum(lvlCfg.level);
      setBattleScope(effScope);
      setRoundMode(effRound);
      setRunScope(effScope);
      setRunRoundMode(effRound);
      setPlayMode(modeChoice);
      recentIdsRef.current = new Set();
      setEncounterLogs([]);
      setBanner(null);
      setBattleStartedAt(Date.now());
      onFocusModeChange?.(true);

      const deckPool = getPoolForScope(effScope, lvlCfg.level, effOrder);
      marathonQueueRef.current = deckPool;
      marathonCursorRef.current = 0;
      duelQueueRef.current = deckPool;
      duelCursorRef.current = 0;
      setRunDeckTotal(deckPool.length);
      setRunDeckIdx(1);

      if (modeChoice === 'solo') {
        const targetBossHp =
          effRound === 'marathon' ? deckPool.length * 20 : lvlCfg.bossHp;
        setPlayerHp(100);
        setBossHp(targetBossHp);
        setCombo(0);
        setMaxRunCombo(0);
        setShieldReady(false);
        setShieldCharge(0);
        setBlocksUsed(0);
        dealNextSoloQuestion(lvlCfg, effScope, effRound);
        setScreen('PLAYING_SOLO');

        const startTitle =
          effScope === 'all-jft'
            ? `MARATON ${deckPool.length} KANJI JFT A2`
            : effScope === 'core-250'
              ? 'MARATON 250 KANJI INTI'
              : effRound === 'marathon'
                ? `MARATON LEVEL ${lvlCfg.level} (${deckPool.length} ITEM)`
                : `LEVEL ${lvlCfg.level} DIMULAI`;
        const startSub =
          effRound === 'marathon'
            ? `Urutan ${effOrder === 'progressive' ? 'Mudah → Sulit' : 'Acak'} · Setiap 5x kombo memulihkan +15 HP`
            : `Hadapi ${lvlCfg.bossName} (${lvlCfg.difficultyLabel})`;
        triggerBanner('hit', startTitle, startSub);
      } else {
        setP1Hp(150);
        setP2Hp(150);
        setP1Combo(0);
        setP2Combo(0);
        setP1Shield(false);
        setP2Shield(false);
        setP1Picked(null);
        setP2Picked(null);
        duelLockP1Ref.current = false;
        duelLockP2Ref.current = false;
        const q1 = buildDuelQuestionFromQueue(lvlCfg, effScope);
        const q2 = buildDuelQuestionFromQueue(lvlCfg, effScope);
        setP1Question(q1);
        setP2Question(q2);
        setScreen('PLAYING_DUEL');
        triggerBanner(
          'hit',
          effScope === 'all-jft'
            ? `DUEL P1 vs P2 · SEMUA ${deckPool.length} KANJI`
            : effScope === 'core-250'
              ? 'DUEL P1 vs P2 · 250 KANJI INTI'
              : `DUEL P1 vs P2 · LEVEL ${lvlCfg.level}`,
          'Jawab cepat untuk menyerang & isi perisai BLOCK!'
        );
      }
    },
    [
      battleScope,
      buildDuelQuestionFromQueue,
      dealNextSoloQuestion,
      deckOrder,
      onFocusModeChange,
      roundMode,
      triggerBanner,
    ]
  );

  const resolveSoloPick = useCallback(
    (pickedIdx: number | null) => {
      if (screen !== 'PLAYING_SOLO' || !soloQuestion || soloPickedIdx !== null) return;
      const isTimeout = pickedIdx === null;
      const isCorrect = !isTimeout && pickedIdx === soloQuestion.correctIndex;
      setSoloPickedIdx(isTimeout ? -1 : pickedIdx);

      const srsTargetId = getBaseSrsId(soloQuestion.item.id);
      onRecordSRS(srsTargetId, soloQuestion.item.sourceType, isCorrect ? 3 : 1);

      const responseMs = Date.now() - turnStartedAt;
      if (!muted) {
        speak(soloQuestion.item.kanji, `game-${soloQuestion.item.id}`);
      }

      const effectiveLvl =
        runRoundMode === 'marathon' && runScope !== 'level'
          ? KANJI_BATTLE_LEVELS[Math.min(9, Math.max(0, soloQuestion.item.levelNumber - 1))]
          : activeLevelConfig;

      if (isCorrect) {
        const nextCombo = combo + 1;
        const nextMaxCombo = Math.max(maxRunCombo, nextCombo);
        const isCrit = responseMs <= 3800 || nextCombo >= 3;
        const dmg =
          runRoundMode === 'marathon'
            ? 20
            : isCrit
              ? Math.round(effectiveLvl.damageToBoss * 1.45)
              : effectiveLvl.damageToBoss;
        const nextBossHp = Math.max(0, bossHp - dmg);
        const nextCharge = shieldReady ? 2 : Math.min(2, shieldCharge + 1);
        const grantedShieldNow = !shieldReady && nextCharge >= 2;

        // Heal +15 HP every 5x combo in marathon mode so players can go through hundreds of kanji
        const healedNow = runRoundMode === 'marathon' && nextCombo % 5 === 0 && playerHp < 100;
        if (healedNow) {
          setPlayerHp((hp) => Math.min(100, hp + 15));
        }

        gameAudio.playHit(isCrit);
        setCombo(nextCombo);
        setMaxRunCombo(nextMaxCombo);
        setBossHp(nextBossHp);
        setShieldCharge(nextCharge);
        if (grantedShieldNow) setShieldReady(true);

        const logEntry: EncounterLog = { item: soloQuestion.item, isCorrect: true };
        const updatedLogs = [...encounterLogs, logEntry];
        setEncounterLogs(updatedLogs);

        const finishedWholeDeck =
          runRoundMode === 'marathon' && updatedLogs.length >= runDeckTotal;

        triggerBanner(
          isCrit ? 'crit' : 'hit',
          runRoundMode === 'marathon'
            ? isCrit
              ? `TEPAT & KRITIS! Kombo ${nextCombo}x`
              : `TEPAT! (${updatedLogs.length}/${runDeckTotal})`
            : isCrit
              ? `SERANGAN KRITIS! -${dmg} HP`
              : `SERANGAN TEPAT! -${dmg} HP`,
          healedNow
            ? `Bonus Kombo ${nextCombo}x: +15 HP dipulihkan!`
            : grantedShieldNow
              ? `Kombo ${nextCombo}x · Perisai BLOCK Aktif!`
              : `${soloQuestion.item.kanji} (${soloQuestion.item.reading}) = ${soloQuestion.item.meaning}`
        );

        nextTimerRef.current = window.setTimeout(() => {
          if (finishedWholeDeck || (runRoundMode === 'boss' && nextBossHp <= 0)) {
            finishSoloBattle(true, updatedLogs, nextMaxCombo);
          } else {
            dealNextSoloQuestion(activeLevelConfig);
          }
        }, 800);
      } else {
        // Incorrect or timeout
        if (shieldReady) {
          gameAudio.playBlock();
          setShieldReady(false);
          setShieldCharge(0);
          setCombo(0);
          setBlocksUsed((b) => b + 1);

          const logEntry: EncounterLog = {
            item: soloQuestion.item,
            isCorrect: false,
            wasBlocked: true,
          };
          const updatedLogs = [...encounterLogs, logEntry];
          setEncounterLogs(updatedLogs);

          triggerBanner(
            'block',
            'BLOCK! PERISAI MENAHAN SERANGAN',
            `0 Damage · Jawaban benar: ${soloQuestion.options[soloQuestion.correctIndex].text}`
          );

          const finishedWholeDeck =
            runRoundMode === 'marathon' && updatedLogs.length >= runDeckTotal;

          nextTimerRef.current = window.setTimeout(() => {
            if (finishedWholeDeck) {
              finishSoloBattle(true, updatedLogs, maxRunCombo);
            } else {
              dealNextSoloQuestion(activeLevelConfig);
            }
          }, 1100);
        } else {
          gameAudio.playDamage();
          const dmg = runRoundMode === 'marathon' ? 12 : effectiveLvl.damageToPlayer;
          const nextPlayerHp = Math.max(0, playerHp - dmg);
          setPlayerHp(nextPlayerHp);
          setCombo(0);
          setShieldCharge(0);

          const logEntry: EncounterLog = { item: soloQuestion.item, isCorrect: false };
          const updatedLogs = [...encounterLogs, logEntry];
          setEncounterLogs(updatedLogs);

          triggerBanner(
            'damage',
            isTimeout ? `WAKTU HABIS! -${dmg} HP` : `TERKENA SERANGAN! -${dmg} HP`,
            `Jawaban benar: ${soloQuestion.options[soloQuestion.correctIndex].text} (${soloQuestion.item.reading})`
          );

          const finishedWholeDeck =
            runRoundMode === 'marathon' && updatedLogs.length >= runDeckTotal;

          nextTimerRef.current = window.setTimeout(() => {
            if (nextPlayerHp <= 0) {
              finishSoloBattle(false, updatedLogs, maxRunCombo);
            } else if (finishedWholeDeck) {
              finishSoloBattle(true, updatedLogs, maxRunCombo);
            } else {
              dealNextSoloQuestion(activeLevelConfig);
            }
          }, 1150);
        }
      }
    },
    [
      activeLevelConfig,
      bossHp,
      combo,
      dealNextSoloQuestion,
      encounterLogs,
      finishSoloBattle,
      maxRunCombo,
      muted,
      onRecordSRS,
      playerHp,
      runDeckTotal,
      runRoundMode,
      runScope,
      screen,
      shieldCharge,
      shieldReady,
      soloPickedIdx,
      soloQuestion,
      speak,
      triggerBanner,
      turnStartedAt,
    ]
  );

  // Solo countdown timer
  useEffect(() => {
    if (screen !== 'PLAYING_SOLO' || soloPickedIdx !== null) return;
    const totalMs = activeLevelConfig.secondsPerTurn * 1000;
    const iv = window.setInterval(() => {
      const elapsed = Date.now() - turnStartedAt;
      const rem = Math.max(0, totalMs - elapsed);
      setTimeLeftMs(rem);
      if (rem <= 0) {
        window.clearInterval(iv);
        resolveSoloPick(null);
      }
    }, 80);
    return () => window.clearInterval(iv);
  }, [activeLevelConfig.secondsPerTurn, resolveSoloPick, screen, soloPickedIdx, turnStartedAt]);

  // Handle 2-Player Duel picks
  const resolveDuelPick = useCallback(
    (who: 'p1' | 'p2', idx: number) => {
      if (screen !== 'PLAYING_DUEL') return;
      const q = who === 'p1' ? p1Question : p2Question;
      if (!q) return;
      if (who === 'p1' && duelLockP1Ref.current) return;
      if (who === 'p2' && duelLockP2Ref.current) return;

      const isCorrect = idx === q.correctIndex;
      if (who === 'p1') {
        duelLockP1Ref.current = true;
        setP1Picked(idx);
      } else {
        duelLockP2Ref.current = true;
        setP2Picked(idx);
      }

      setEncounterLogs((prev) => [...prev, { item: q.item, isCorrect }]);

      if (who === 'p1') {
        if (isCorrect) {
          const nextCombo = p1Combo + 1;
          const isCrit = nextCombo >= 3;
          const rawDmg = isCrit ? 26 : 18;
          setP1Combo(nextCombo);
          if (nextCombo >= 2 && !p1Shield) setP1Shield(true);

          if (p2Shield) {
            gameAudio.playBlock();
            setP2Shield(false);
            setP2Combo(0);
            triggerBanner('block', 'P2 BLOCK! SERANGAN P1 DITANGKIS', `${q.item.kanji} = ${q.item.meaning}`);
          } else {
            gameAudio.playHit(isCrit);
            const nextHp = Math.max(0, p2Hp - rawDmg);
            setP2Hp(nextHp);
            triggerBanner(
              'p1-hit',
              isCrit ? `P1 KRITIS! -${rawDmg} HP ke P2` : `P1 MENYERANG! -${rawDmg} HP`,
              `${q.item.kanji} (${q.item.reading})`
            );
            if (nextHp <= 0) {
              gameAudio.playVictory();
              window.setTimeout(() => {
                setSummaryWinner('p1');
                setScreen('SUMMARY');
                onFocusModeChange?.(false);
              }, 600);
              return;
            }
          }
        } else {
          gameAudio.playDamage();
          setP1Combo(0);
          if (p1Shield) {
            setP1Shield(false);
            triggerBanner('block', 'PERISAI P1 PECAH!', `Jawaban P1: ${q.options[q.correctIndex].text}`);
          } else {
            const nextHp = Math.max(0, p1Hp - 10);
            setP1Hp(nextHp);
            triggerBanner('damage', 'P1 MELESET! -10 HP', `Jawaban benar: ${q.options[q.correctIndex].text}`);
            if (nextHp <= 0) {
              gameAudio.playVictory();
              window.setTimeout(() => {
                setSummaryWinner('p2');
                setScreen('SUMMARY');
                onFocusModeChange?.(false);
              }, 600);
              return;
            }
          }
        }
        window.setTimeout(() => {
          const nextQ = buildDuelQuestionFromQueue(activeLevelConfig, runScope);
          setP1Question(nextQ);
          setP1Picked(null);
          duelLockP1Ref.current = false;
        }, 550);
      } else {
        if (isCorrect) {
          const nextCombo = p2Combo + 1;
          const isCrit = nextCombo >= 3;
          const rawDmg = isCrit ? 26 : 18;
          setP2Combo(nextCombo);
          if (nextCombo >= 2 && !p2Shield) setP2Shield(true);

          if (p1Shield) {
            gameAudio.playBlock();
            setP1Shield(false);
            setP1Combo(0);
            triggerBanner('block', 'P1 BLOCK! SERANGAN P2 DITANGKIS', `${q.item.kanji} = ${q.item.meaning}`);
          } else {
            gameAudio.playHit(isCrit);
            const nextHp = Math.max(0, p1Hp - rawDmg);
            setP1Hp(nextHp);
            triggerBanner(
              'p2-hit',
              isCrit ? `P2 KRITIS! -${rawDmg} HP ke P1` : `P2 MENYERANG! -${rawDmg} HP`,
              `${q.item.kanji} (${q.item.reading})`
            );
            if (nextHp <= 0) {
              gameAudio.playVictory();
              window.setTimeout(() => {
                setSummaryWinner('p2');
                setScreen('SUMMARY');
                onFocusModeChange?.(false);
              }, 600);
              return;
            }
          }
        } else {
          gameAudio.playDamage();
          setP2Combo(0);
          if (p2Shield) {
            setP2Shield(false);
            triggerBanner('block', 'PERISAI P2 PECAH!', `Jawaban P2: ${q.options[q.correctIndex].text}`);
          } else {
            const nextHp = Math.max(0, p2Hp - 10);
            setP2Hp(nextHp);
            triggerBanner('damage', 'P2 MELESET! -10 HP', `Jawaban benar: ${q.options[q.correctIndex].text}`);
            if (nextHp <= 0) {
              gameAudio.playVictory();
              window.setTimeout(() => {
                setSummaryWinner('p1');
                setScreen('SUMMARY');
                onFocusModeChange?.(false);
              }, 600);
              return;
            }
          }
        }
        window.setTimeout(() => {
          const nextQ = buildDuelQuestionFromQueue(activeLevelConfig, runScope);
          setP2Question(nextQ);
          setP2Picked(null);
          duelLockP2Ref.current = false;
        }, 550);
      }
    },
    [
      activeLevelConfig,
      buildDuelQuestionFromQueue,
      onFocusModeChange,
      p1Combo,
      p1Hp,
      p1Question,
      p1Shield,
      p2Combo,
      p2Hp,
      p2Question,
      p2Shield,
      runScope,
      screen,
      triggerBanner,
    ]
  );

  // Keyboard shortcuts (1-4 for Solo, ASDF / JKL; for 2P Duel)
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const key = e.key.toLowerCase();
      if (screen === 'PLAYING_SOLO') {
        const idx = ['1', '2', '3', '4'].indexOf(key);
        if (idx !== -1) {
          e.preventDefault();
          resolveSoloPick(idx);
        }
      } else if (screen === 'PLAYING_DUEL') {
        const p1Idx = P1_KEYS.indexOf(key);
        if (p1Idx !== -1) {
          e.preventDefault();
          resolveDuelPick('p1', p1Idx);
        }
        const p2Idx = P2_KEYS.indexOf(key);
        if (p2Idx !== -1) {
          e.preventDefault();
          resolveDuelPick('p2', p2Idx);
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [resolveDuelPick, resolveSoloPick, screen]);

  const exitToMenu = () => {
    if (nextTimerRef.current) window.clearTimeout(nextTimerRef.current);
    stopSpeech();
    setScreen('TITLE_MENU');
    onFocusModeChange?.(false);
  };

  const rankInfo = getPlayerRank(progress.xp);
  const totalMasteredPct = Math.round(
    (progress.masteredItemIds.length / Math.max(1, ALL_GAME_KANJI_ITEMS.length)) * 100
  );

  // ==========================================
  // SCREEN 1: TITLE MENU & 10-LEVEL PROGRESSION MAP
  // ==========================================
  if (screen === 'TITLE_MENU') {
    return (
      <div className="space-y-6">
        {/* Top Arena Hero Banner */}
        <section className="overflow-hidden rounded-xl border border-stone-800 bg-[#0F131D] text-zinc-100">
          <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-7">
              <div className="text-xs font-medium text-indigo-300">
                Arena Duel Kanji JFT-Basic A2 · 10 Level Progresif · {ALL_GAME_KANJI_ITEMS.length} Soal ({JFT_TOTAL_UNIQUE_KANJI_COUNT} Kanji Unik)
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
                Hafalkan Seluruh Kanji JFT A2 Sekaligus atau Bertahap
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-zinc-300">
                Pilih mode Maraton Semua Kanji untuk langsung melatih 250 kanji inti maupun seluruh {ALL_GAME_KANJI_ITEMS.length} kosakata berkanji JFT A2 dari mudah ke sulit tanpa batas ronde kecil, atau pilih pertarungan per level melawan Boss &amp; Duel 2 Pemain.
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    startBattle(1, 'solo', { scope: 'all-jft', rMode: 'marathon', order: deckOrder })
                  }
                  className="whitespace-nowrap shrink-0 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 active:scale-[0.99] transition-all"
                >
                  <Swords className="h-4 w-4" aria-hidden="true" />
                  Mainkan Semua {ALL_GAME_KANJI_ITEMS.length} Kanji Sekaligus
                </button>
                <button
                  type="button"
                  onClick={() =>
                    startBattle(1, 'solo', { scope: 'core-250', rMode: 'marathon', order: deckOrder })
                  }
                  className="whitespace-nowrap shrink-0 inline-flex items-center gap-2 rounded-lg border border-emerald-500/50 bg-emerald-950/60 px-4 py-2.5 text-sm font-semibold text-emerald-200 hover:bg-emerald-900/70 transition-colors"
                >
                  250 Kanji Inti Sekaligus
                </button>
                <button
                  type="button"
                  onClick={() =>
                    startBattle(selectedLevelNum, 'duel', {
                      scope: battleScope,
                      rMode: 'marathon',
                      order: deckOrder,
                    })
                  }
                  className="whitespace-nowrap shrink-0 inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-zinc-100 hover:bg-zinc-800 transition-colors"
                >
                  <Users className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  Duel 2 Pemain
                </button>
              </div>
            </div>

            {/* Player Rank & A2 Kanji Mastery Panel */}
            <div className="rounded-xl border border-zinc-800 bg-[#161B28] p-5 space-y-4 lg:col-span-5">
              <div className="flex items-center justify-between gap-2 border-b border-zinc-800 pb-3">
                <div>
                  <div className="text-xs text-zinc-400">Peringkat Pemain</div>
                  <div className="font-display text-lg font-bold text-white">{rankInfo.rankTitle}</div>
                </div>
                <div className="text-right font-mono-num">
                  <div className="text-xs text-indigo-300">Lv. {rankInfo.levelNum}</div>
                  <div className="text-sm font-bold text-white">{progress.xp} XP</div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs text-zinc-300 mb-1.5">
                  <span>Cakupan Kanji & Kosakata JFT A2</span>
                  <span className="font-mono-num font-semibold text-emerald-400">
                    {progress.masteredItemIds.length} / {ALL_GAME_KANJI_ITEMS.length} ({totalMasteredPct}%)
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                  <div
                    className="h-full bg-emerald-500 transition-all"
                    style={{ width: `${Math.min(100, totalMasteredPct)}%` }}
                  />
                </div>
              </div>

              <dl className="grid grid-cols-3 gap-2 pt-1 text-center">
                <div className="rounded-lg bg-[#0F131D] px-2 py-2.5">
                  <dt className="text-[11px] text-zinc-400">Boss Kalah</dt>
                  <dd className="font-mono-num mt-0.5 text-base font-bold text-white">{progress.wins}</dd>
                </div>
                <div className="rounded-lg bg-[#0F131D] px-2 py-2.5">
                  <dt className="text-[11px] text-zinc-400">Kombo Terbaik</dt>
                  <dd className="font-mono-num mt-0.5 text-base font-bold text-amber-400">{progress.bestCombo}x</dd>
                </div>
                <div className="rounded-lg bg-[#0F131D] px-2 py-2.5">
                  <dt className="text-[11px] text-zinc-400">Terbuka</dt>
                  <dd className="font-mono-num mt-0.5 text-base font-bold text-sky-400">
                    {progress.highestUnlockedLevel}/10
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* Controls Bar: Cakupan Bank Kanji + Urutan + Unlock Toggle + Mute */}
        <div className="space-y-3 rounded-xl border border-stone-200 bg-white px-5 py-4 dark:border-zinc-800 dark:bg-[#14171E]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-stone-900 dark:text-zinc-100">
                Pengaturan Deck &amp; Peta Level (Level 1 Mudah → Level 10 Master JFT A2)
              </h3>
              <p className="text-xs text-stone-500 dark:text-zinc-400">
                Pilih apakah ingin langsung menampilkan seluruh kanji sekaligus (Maraton tanpa pengulangan) atau bertahap per level.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setDeckOrder((o) => (o === 'progressive' ? 'random' : 'progressive'))}
                className="whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-[#FAF9F6] px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 dark:border-zinc-700 dark:bg-[#10131A] dark:text-zinc-300"
              >
                {deckOrder === 'progressive' ? 'Urutan: Mudah → Sulit' : 'Urutan: Acak'}
              </button>
              <button
                type="button"
                onClick={() => setUnlockAllPractice((v) => !v)}
                className={`whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  unlockAllPractice
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-900 dark:border-indigo-500 dark:bg-indigo-950/40 dark:text-indigo-200'
                    : 'border-stone-300 bg-[#FAF9F6] text-stone-700 hover:bg-stone-100 dark:border-zinc-700 dark:bg-[#10131A] dark:text-zinc-300'
                }`}
              >
                {unlockAllPractice ? (
                  <Unlock className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {unlockAllPractice ? 'Semua Level Terbuka' : 'Mode Kunci Bertahap'}
              </button>
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                className="whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-[#FAF9F6] px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 dark:border-zinc-700 dark:bg-[#10131A] dark:text-zinc-300"
              >
                {muted ? (
                  <>
                    <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                    Suara Nonaktif
                  </>
                ) : (
                  <>
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Suara Aktif
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-stone-100 pt-3 dark:border-zinc-800/80">
            <span className="text-xs font-medium text-stone-500 dark:text-zinc-400 mr-1">
              Bank Duel 2P / Default:
            </span>
            {(
              [
                { id: 'all-jft', label: `Semua JFT A2 (${ALL_GAME_KANJI_ITEMS.length})` },
                { id: 'core-250', label: '250 Kanji Inti' },
                { id: 'level', label: `Level ${selectedLevelNum} Saja` },
              ] as { id: BattleScope; label: string }[]
            ).map((sc) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => setBattleScope(sc.id)}
                className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  battleScope === sc.id
                    ? 'bg-indigo-700 text-white dark:bg-indigo-600'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
                }`}
              >
                {sc.label}
              </button>
            ))}
          </div>
        </div>

        {/* 10-Level Grid */}
        <div className="grid gap-4 md:grid-cols-2">
          {KANJI_BATTLE_LEVELS.map((lvl) => {
            const isUnlocked = unlockAllPractice || lvl.level <= progress.highestUnlockedLevel;
            const isSelected = selectedLevelNum === lvl.level;
            const lvlStat = progress.levelStats[lvl.level];
            const poolStat = levelPoolStats.find((s) => s.level === lvl.level);
            const stars = lvlStat?.stars ?? 0;

            return (
              <article
                key={lvl.level}
                className={`flex flex-col justify-between rounded-xl border p-5 transition-colors ${
                  isSelected
                    ? 'border-indigo-600 bg-white dark:border-indigo-500 dark:bg-[#14171E]'
                    : isUnlocked
                      ? 'border-stone-200 bg-white hover:border-stone-300 dark:border-zinc-800 dark:bg-[#14171E] dark:hover:border-zinc-700'
                      : 'border-stone-200/70 bg-stone-50/70 opacity-75 dark:border-zinc-800/60 dark:bg-[#10131A]'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div
                      className={`font-jp flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border text-xl font-bold ${
                        isUnlocked
                          ? 'border-stone-200 bg-[#FAF9F6] text-stone-900 dark:border-zinc-700 dark:bg-[#0F131D] dark:text-white'
                          : 'border-stone-200 bg-stone-100 text-stone-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-600'
                      }`}
                    >
                      {lvl.bossKanji}
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 text-xs text-stone-500 dark:text-zinc-400">
                        <span className="font-semibold text-indigo-700 dark:text-indigo-400">
                          {lvl.difficultyLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-num">{poolStat?.total ?? 0} item</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-num">{lvl.secondsPerTurn}d/soal</span>
                      </div>
                      <h4 className="mt-0.5 font-display text-base font-bold text-stone-900 dark:text-zinc-100">
                        {lvl.titleId}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-zinc-300">
                        {lvl.subtitleId}
                      </p>
                    </div>
                  </div>

                  {/* 3 Stars Display */}
                  <div className="flex items-center gap-0.5 shrink-0" aria-label={`${stars} dari 3 bintang`}>
                    {[1, 2, 3].map((s) => (
                      <Star
                        key={s}
                        className={`h-4 w-4 ${
                          s <= stars
                            ? 'fill-amber-400 text-amber-500'
                            : 'text-stone-300 dark:text-zinc-700'
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-3.5 dark:border-zinc-800">
                  <div className="text-xs text-stone-500 dark:text-zinc-400 font-mono-num">
                    Boss: <span className="font-medium text-stone-700 dark:text-zinc-200">{lvl.bossName}</span> ({lvl.bossHp} HP) · Dikuasai {poolStat?.masteredCount ?? 0}/{poolStat?.total ?? 0}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {isUnlocked ? (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            startBattle(lvl.level, 'duel', {
                              scope: 'level',
                              rMode: 'boss',
                              order: deckOrder,
                            })
                          }
                          className="whitespace-nowrap shrink-0 rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 transition-colors dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                        >
                          Duel 2P
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            startBattle(lvl.level, 'solo', {
                              scope: 'level',
                              rMode: 'marathon',
                              order: deckOrder,
                            })
                          }
                          className="whitespace-nowrap shrink-0 rounded-lg border border-indigo-300 bg-indigo-50/70 px-2.5 py-1.5 text-xs font-semibold text-indigo-800 hover:bg-indigo-100 transition-colors dark:border-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-200 dark:hover:bg-indigo-900/50"
                        >
                          Semua ({poolStat?.total ?? 0})
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            startBattle(lvl.level, 'solo', {
                              scope: 'level',
                              rMode: 'boss',
                              order: deckOrder,
                            })
                          }
                          className="whitespace-nowrap shrink-0 inline-flex items-center gap-1 rounded-lg bg-indigo-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-800 transition-colors dark:bg-indigo-600 dark:hover:bg-indigo-500"
                        >
                          Lawan Boss
                          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-stone-400 dark:text-zinc-500">
                        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                        Kalahkan Level {lvl.level - 1} dulu
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    );
  }

  // ==========================================
  // SCREEN 2: SOLO BOSS BATTLE ARENA
  // ==========================================
  if (screen === 'PLAYING_SOLO' && soloQuestion) {
    const accent = BOSS_ACCENT_STYLES[activeLevelConfig.accentTheme];
    const timePct = Math.max(
      0,
      Math.min(100, (timeLeftMs / (activeLevelConfig.secondsPerTurn * 1000)) * 100)
    );
    const maxBossHp = runRoundMode === 'marathon' ? runDeckTotal * 20 : activeLevelConfig.bossHp;
    const bossHpPct = Math.max(0, Math.min(100, (bossHp / Math.max(1, maxBossHp)) * 100));
    const arenaLabel =
      runScope === 'all-jft'
        ? `Maraton Semua Kanji JFT A2 (${runDeckIdx}/${runDeckTotal})`
        : runScope === 'core-250'
          ? `Maraton 250 Kanji Inti (${runDeckIdx}/${runDeckTotal})`
          : runRoundMode === 'marathon'
            ? `Maraton Level ${activeLevelConfig.level} (${runDeckIdx}/${runDeckTotal})`
            : `${activeLevelConfig.titleId} · ${activeLevelConfig.difficultyLabel}`;

    return (
      <div className="space-y-4">
        {/* Top Arcade Battle Stage (Inspired by Reference Photo) */}
        <section className="overflow-hidden rounded-xl border border-zinc-800 bg-[#0B0F19] text-zinc-100">
          {/* HUD Top Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800/90 bg-[#111626] px-5 py-3">
            <div className="text-xs text-zinc-300 font-mono-num">
              <span className="font-bold text-white">{arenaLabel}</span>
              <span className="mx-1.5 text-zinc-600">·</span>
              <span>Level Kanji {soloQuestion.item.levelNumber}/10</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => speak(soloQuestion.item.kanji, `solo-speak-${soloQuestion.item.id}`)}
                className="whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-zinc-800 transition-colors"
              >
                <Volume2 className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
                Ucapkan
              </button>
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                className="whitespace-nowrap shrink-0 rounded-lg border border-zinc-700 bg-zinc-900 p-1.5 text-zinc-300 hover:bg-zinc-800"
                aria-label={muted ? 'Aktifkan suara' : 'Bisukan suara'}
              >
                {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>
              {runRoundMode === 'marathon' && encounterLogs.length > 0 && (
                <button
                  type="button"
                  onClick={() => finishSoloBattle(true, encounterLogs, maxRunCombo)}
                  className="whitespace-nowrap shrink-0 rounded-lg border border-emerald-500/50 bg-emerald-950/60 px-3 py-1.5 text-xs font-semibold text-emerald-200 hover:bg-emerald-900/70 transition-colors"
                >
                  Akhiri &amp; Rekap ({encounterLogs.length})
                </button>
              )}
              <button
                type="button"
                onClick={exitToMenu}
                className="whitespace-nowrap shrink-0 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-zinc-800 transition-colors"
              >
                Keluar Arena
              </button>
            </div>
          </div>

          {/* Battle Visual Stage: Player Left vs Boss Center/Right */}
          <div className={`relative bg-gradient-to-r ${accent.ring} px-5 py-5 sm:px-8`}>
            <div className="grid gap-5 md:grid-cols-12 md:items-center">
              {/* Left Fighter: Player */}
              <div className="space-y-2 md:col-span-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold tracking-wide text-rose-300">P1 · PENANTANG</span>
                  <span className="font-mono-num font-bold text-white">HP {playerHp}/100</span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded bg-zinc-950/80 border border-zinc-700">
                  <div
                    className="h-full bg-gradient-to-r from-rose-600 to-rose-400 transition-all duration-200"
                    style={{ width: `${playerHp}%` }}
                  />
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs pt-0.5">
                  <span className="inline-flex items-center gap-1 font-mono-num font-semibold text-amber-300">
                    <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                    COMBO {combo}x
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 font-semibold ${
                      shieldReady ? 'text-sky-300' : 'text-zinc-400'
                    }`}
                  >
                    <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                    {shieldReady ? 'BLOCK SIAP' : `Perisai ${shieldCharge}/2`}
                  </span>
                </div>
              </div>

              {/* Center Boss Guardian & Combat Banner */}
              <div className="flex flex-col items-center justify-center text-center md:col-span-4">
                <div
                  className={`relative flex h-24 w-24 items-center justify-center rounded-xl border-2 ${accent.border} bg-[#0F131D]/90`}
                >
                  <span className={`font-jp text-5xl font-bold ${accent.glow}`}>
                    {activeLevelConfig.bossKanji}
                  </span>
                </div>

                {banner && (
                  <div
                    key={banner.id}
                    className={`mt-3 w-full rounded-lg border px-3 py-2 text-center transition-all duration-200 ${
                      banner.kind === 'block'
                        ? 'border-sky-400 bg-sky-950/90 text-sky-100'
                        : banner.kind === 'crit'
                          ? 'border-amber-400 bg-amber-950/90 text-amber-100'
                          : banner.kind === 'damage'
                            ? 'border-rose-500 bg-rose-950/90 text-rose-100'
                            : 'border-emerald-400 bg-emerald-950/90 text-emerald-100'
                    }`}
                  >
                    <div className="text-xs font-extrabold tracking-wide">{banner.title}</div>
                    <div className="mt-0.5 truncate text-[11px] opacity-90">{banner.subtitle}</div>
                  </div>
                )}
              </div>

              {/* Right Fighter: Boss */}
              <div className="space-y-2 md:col-span-4">
                <div className="flex items-center justify-between text-xs">
                  <span className={`font-bold tracking-wide ${accent.badge}`}>
                    {runRoundMode === 'marathon' ? 'PROGRES BANK KANJI' : activeLevelConfig.bossName.toUpperCase()}
                  </span>
                  <span className="font-mono-num font-bold text-white">
                    {runRoundMode === 'marathon'
                      ? `${encounterLogs.filter((l) => l.isCorrect).length}/${runDeckTotal} Tepat`
                      : `HP ${bossHp}/${maxBossHp}`}
                  </span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded bg-zinc-950/80 border border-zinc-700">
                  <div
                    className="h-full bg-gradient-to-r from-sky-500 to-indigo-400 transition-all duration-200"
                    style={{ width: `${bossHpPct}%` }}
                  />
                </div>
                <div className="space-y-1 pt-0.5">
                  <div className="flex items-center justify-between text-[11px] text-zinc-300">
                    <span>Waktu Serangan Boss</span>
                    <span className="font-mono-num font-bold">
                      {(timeLeftMs / 1000).toFixed(1)}d
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded bg-zinc-950/80">
                    <div
                      className={`h-full transition-all duration-75 ${
                        timePct <= 30 ? 'bg-rose-500' : 'bg-amber-400'
                      }`}
                      style={{ width: `${timePct}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Question & 4 Tactile Arcade Answer Cards */}
          <div className="bg-[#0F131D] p-5 sm:p-8 space-y-6">
            <div className="text-center space-y-2">
              <div className="text-xs font-medium text-zinc-400">
                {soloQuestion.promptLabel} · {soloQuestion.item.categoryLabel} · {soloQuestion.item.levelTag}
              </div>
              <div
                className={`${
                  soloQuestion.format === 'meaning-to-kanji'
                    ? 'font-display text-2xl sm:text-4xl font-bold text-white'
                    : 'font-jp text-5xl sm:text-6xl font-bold text-white tracking-wider'
                }`}
              >
                {soloQuestion.promptMain}
              </div>
              {soloQuestion.promptSub && (
                <div className="font-jp text-sm text-indigo-300">{soloQuestion.promptSub}</div>
              )}
            </div>

            <div className="mx-auto grid max-w-3xl gap-3 sm:grid-cols-2">
              {soloQuestion.options.map((opt, idx) => {
                const isAnswered = soloPickedIdx !== null;
                const isRight = idx === soloQuestion.correctIndex;
                const isPicked = idx === soloPickedIdx;

                let cardCls =
                  'border-zinc-700 bg-[#171D2D] text-white hover:border-indigo-400 hover:bg-[#1E263B]';
                if (isAnswered) {
                  if (isRight) {
                    cardCls = 'border-emerald-400 bg-emerald-950/70 text-emerald-100';
                  } else if (isPicked) {
                    cardCls = 'border-rose-500 bg-rose-950/70 text-rose-100';
                  } else {
                    cardCls = 'border-zinc-800 bg-[#121622] text-zinc-500 opacity-60';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => resolveSoloPick(idx)}
                    className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-4 text-left transition-all active:scale-[0.99] min-h-[68px] ${cardCls}`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="font-mono-num flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-zinc-800 text-xs font-bold text-zinc-200">
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <div
                          className={`${
                            soloQuestion.format === 'meaning-to-kanji'
                              ? 'font-jp text-xl font-bold'
                              : soloQuestion.format === 'kanji-to-reading'
                                ? 'font-jp text-lg font-semibold'
                                : 'text-sm sm:text-base font-semibold'
                          }`}
                        >
                          {opt.text}
                        </div>
                        {opt.sub && <div className="font-jp text-xs text-zinc-400">{opt.sub}</div>}
                      </div>
                    </div>

                    {isAnswered && isRight && (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
                    )}
                    {isAnswered && isPicked && !isRight && (
                      <XCircle className="h-5 w-5 shrink-0 text-rose-400" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="text-center text-[11px] text-zinc-500">
              Tekan tombol <span className="font-mono-num text-zinc-300">1 2 3 4</span> di keyboard atau klik/sentuh kartu jawaban · Jawab &lt;3,8 detik atau kombo 3x untuk Serangan Kritis
            </div>
          </div>
        </section>
      </div>
    );
  }

  // ==========================================
  // SCREEN 3: 2-PLAYER SPLIT DUEL ARENA (P1 vs P2)
  // ==========================================
  if (screen === 'PLAYING_DUEL' && p1Question && p2Question) {
    return (
      <div className="space-y-4">
        <section className="overflow-hidden rounded-xl border border-zinc-800 bg-[#0B0F19] text-zinc-100">
          {/* Shared Top Duel Arena HUD */}
          <div className="border-b border-zinc-800 bg-gradient-to-r from-rose-950/60 via-[#121726] to-sky-950/60 px-4 py-4 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 text-xs">
              <span className="font-bold text-white">
                Duel 2 Pemain ·{' '}
                {runScope === 'all-jft'
                  ? `Semua ${ALL_GAME_KANJI_ITEMS.length} Kanji JFT A2`
                  : runScope === 'core-250'
                    ? 'Semua 250 Kanji Inti'
                    : activeLevelConfig.titleId}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMuted((m) => !m)}
                  className="whitespace-nowrap shrink-0 rounded-lg border border-zinc-700 bg-zinc-900 p-1.5 text-zinc-300 hover:bg-zinc-800"
                  aria-label={muted ? 'Aktifkan suara' : 'Bisukan suara'}
                >
                  {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={exitToMenu}
                  className="whitespace-nowrap shrink-0 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-zinc-800"
                >
                  Keluar Duel
                </button>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-12 md:items-center">
              {/* P1 HUD */}
              <div className="space-y-1.5 md:col-span-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-rose-300">P1 · MERAH</span>
                  <span className="font-mono-num font-bold text-white">HP {p1Hp}/150</span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded bg-zinc-950 border border-rose-500/40">
                  <div
                    className="h-full bg-gradient-to-r from-rose-600 to-rose-400 transition-all duration-200"
                    style={{ width: `${Math.min(100, Math.round((p1Hp / 150) * 100))}%` }}
                  />
                </div>
                <div className="flex items-center gap-3 text-[11px]">
                  <span className="font-mono-num text-amber-300">COMBO {p1Combo}x</span>
                  <span className={p1Shield ? 'font-bold text-sky-300' : 'text-zinc-400'}>
                    {p1Shield ? 'BLOCK SIAP' : 'Perisai: 2x benar'}
                  </span>
                </div>
              </div>

              {/* Center Combat Clash */}
              <div className="flex flex-col items-center justify-center text-center md:col-span-4">
                {banner ? (
                  <div
                    key={banner.id}
                    className={`w-full rounded-lg border px-3 py-2 ${
                      banner.kind === 'block'
                        ? 'border-sky-400 bg-sky-950/90 text-sky-100'
                        : banner.kind === 'p1-hit'
                          ? 'border-rose-400 bg-rose-950/90 text-rose-100'
                          : banner.kind === 'p2-hit'
                            ? 'border-sky-400 bg-indigo-950/90 text-indigo-100'
                            : 'border-amber-400 bg-amber-950/90 text-amber-100'
                    }`}
                  >
                    <div className="text-xs font-extrabold">{banner.title}</div>
                    <div className="mt-0.5 truncate text-[11px] opacity-90">{banner.subtitle}</div>
                  </div>
                ) : (
                  <div className="text-xs font-bold text-zinc-300">VS</div>
                )}
              </div>

              {/* P2 HUD */}
              <div className="space-y-1.5 md:col-span-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-sky-300">P2 · BIRU</span>
                  <span className="font-mono-num font-bold text-white">HP {p2Hp}/150</span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded bg-zinc-950 border border-sky-500/40">
                  <div
                    className="h-full bg-gradient-to-r from-sky-500 to-cyan-400 transition-all duration-200"
                    style={{ width: `${Math.min(100, Math.round((p2Hp / 150) * 100))}%` }}
                  />
                </div>
                <div className="flex items-center justify-end gap-3 text-[11px]">
                  <span className={p2Shield ? 'font-bold text-sky-300' : 'text-zinc-400'}>
                    {p2Shield ? 'BLOCK SIAP' : 'Perisai: 2x benar'}
                  </span>
                  <span className="font-mono-num text-amber-300">COMBO {p2Combo}x</span>
                </div>
              </div>
            </div>
          </div>

          {/* Split-Screen P1 (Left) & P2 (Right) Simultaneous Controls */}
          <div className="grid divide-y divide-zinc-800 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
            {/* LEFT PANEL: P1 */}
            <div className="bg-[#111522] p-5 space-y-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-rose-300">Sisi Pemain 1 (Tombol A / S / D / F)</span>
                <span className="text-zinc-400">{p1Question.promptLabel}</span>
              </div>
              <div className="rounded-xl border border-rose-500/30 bg-[#0B0F19] p-4 text-center">
                <div
                  className={
                    p1Question.format === 'meaning-to-kanji'
                      ? 'font-display text-2xl font-bold text-white'
                      : 'font-jp text-4xl font-bold text-white'
                  }
                >
                  {p1Question.promptMain}
                </div>
                {p1Question.promptSub && (
                  <div className="font-jp mt-1 text-xs text-rose-300">{p1Question.promptSub}</div>
                )}
              </div>
              <div className="space-y-2.5">
                {p1Question.options.map((opt, idx) => {
                  const isLocked = p1Picked !== null;
                  const isRight = idx === p1Question.correctIndex;
                  const isPicked = idx === p1Picked;
                  let cls = 'border-zinc-700 bg-[#181E30] text-white hover:border-rose-400';
                  if (isLocked) {
                    if (isRight) cls = 'border-emerald-400 bg-emerald-950/70 text-emerald-100';
                    else if (isPicked) cls = 'border-rose-500 bg-rose-950/70 text-rose-100';
                    else cls = 'border-zinc-800 bg-[#121622] opacity-50';
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isLocked}
                      onClick={() => resolveDuelPick('p1', idx)}
                      className={`flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left transition-all min-h-[52px] ${cls}`}
                    >
                      <span className="font-mono-num flex h-6 w-6 shrink-0 items-center justify-center rounded bg-rose-950 text-xs font-bold text-rose-200 border border-rose-700/50">
                        {P1_KEYS[idx].toUpperCase()}
                      </span>
                      <span className="font-jp text-sm sm:text-base font-semibold">{opt.text}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RIGHT PANEL: P2 */}
            <div className="bg-[#0F1624] p-5 space-y-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-sky-300">Sisi Pemain 2 (Tombol J / K / L / ;)</span>
                <span className="text-zinc-400">{p2Question.promptLabel}</span>
              </div>
              <div className="rounded-xl border border-sky-500/30 bg-[#0B0F19] p-4 text-center">
                <div
                  className={
                    p2Question.format === 'meaning-to-kanji'
                      ? 'font-display text-2xl font-bold text-white'
                      : 'font-jp text-4xl font-bold text-white'
                  }
                >
                  {p2Question.promptMain}
                </div>
                {p2Question.promptSub && (
                  <div className="font-jp mt-1 text-xs text-sky-300">{p2Question.promptSub}</div>
                )}
              </div>
              <div className="space-y-2.5">
                {p2Question.options.map((opt, idx) => {
                  const isLocked = p2Picked !== null;
                  const isRight = idx === p2Question.correctIndex;
                  const isPicked = idx === p2Picked;
                  let cls = 'border-zinc-700 bg-[#172033] text-white hover:border-sky-400';
                  if (isLocked) {
                    if (isRight) cls = 'border-emerald-400 bg-emerald-950/70 text-emerald-100';
                    else if (isPicked) cls = 'border-rose-500 bg-rose-950/70 text-rose-100';
                    else cls = 'border-zinc-800 bg-[#121622] opacity-50';
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isLocked}
                      onClick={() => resolveDuelPick('p2', idx)}
                      className={`flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left transition-all min-h-[52px] ${cls}`}
                    >
                      <span className="font-mono-num flex h-6 w-6 shrink-0 items-center justify-center rounded bg-sky-950 text-xs font-bold text-sky-200 border border-sky-700/50">
                        {P2_KEYS[idx].toUpperCase()}
                      </span>
                      <span className="font-jp text-sm sm:text-base font-semibold">{opt.text}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // ==========================================
  // SCREEN 4: ROUND SUMMARY & MISSED KANJI REVIEW
  // ==========================================
  const correctCount = encounterLogs.filter((l) => l.isCorrect).length;
  const totalCount = Math.max(1, encounterLogs.length);
  const accuracy = Math.round((correctCount / totalCount) * 100);
  const missedUnique = Array.from(
    new Map(
      encounterLogs.filter((l) => !l.isCorrect).map((l) => [l.item.id, l.item])
    ).values()
  );

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-stone-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-[#14171E]">
        <div className="flex flex-wrap items-start justify-between gap-6 border-b border-stone-100 pb-6 dark:border-zinc-800">
          <div className="space-y-1.5">
            <div className="text-xs font-medium text-stone-500 dark:text-zinc-400">
              {playMode === 'solo' ? activeLevelConfig.titleId : `Duel 2 Pemain · ${activeLevelConfig.titleId}`}
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white">
              {summaryWinner === 'player'
                ? runRoundMode === 'marathon'
                  ? 'Sesi Maraton Kanji Selesai!'
                  : `Menang! ${activeLevelConfig.bossName} Dikalahkan`
                : summaryWinner === 'boss'
                  ? runRoundMode === 'marathon'
                    ? 'HP Habis di Mode Maraton — Coba Lagi!'
                    : `Kalah dari ${activeLevelConfig.bossName} — Coba Lagi!`
                  : summaryWinner === 'p1'
                    ? 'Pemain 1 (Merah) Menang Duel!'
                    : 'Pemain 2 (Biru) Menang Duel!'}
            </h2>
            <p className="text-sm text-stone-600 dark:text-zinc-300">
              {runRoundMode === 'marathon'
                ? `Anda telah berlatih ${totalCount} kanji dalam sesi ini. Seluruh jawaban otomatis memperbarui jadwal ulangan SRS Anda.`
                : summaryWinner === 'player' && activeLevelConfig.level < 10
                  ? `Level ${activeLevelConfig.level + 1} kini terbuka! Seluruh jawaban Anda otomatis memperbarui jadwal ulangan SRS.`
                  : 'Tinjau daftar kanji yang sempat terlewat di bawah lalu lanjutkan bertarung untuk menuntaskan semua 10 level.'}
            </p>
          </div>

          <div className="flex flex-col items-end text-right shrink-0">
            <div className="font-mono-num text-3xl font-bold text-indigo-700 dark:text-indigo-400">
              {accuracy}%
            </div>
            <div className="font-mono-num text-xs text-stone-500 dark:text-zinc-400">
              {correctCount}/{totalCount} tepat · Kombo {maxRunCombo}x · Blok {blocksUsed}x
            </div>
            {playMode === 'solo' && (
              <div className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />+{xpEarnedLast} XP
              </div>
            )}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          {runRoundMode === 'boss' && summaryWinner === 'player' && activeLevelConfig.level < 10 && (
            <button
              type="button"
              onClick={() => startBattle(activeLevelConfig.level + 1, 'solo', { scope: 'level', rMode: 'boss' })}
              className="whitespace-nowrap shrink-0 inline-flex items-center gap-2 rounded-lg bg-indigo-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800 transition-colors dark:bg-indigo-600 dark:hover:bg-indigo-500"
            >
              Lanjut ke Level {activeLevelConfig.level + 1}
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={() =>
              startBattle(activeLevelConfig.level, playMode, {
                scope: runScope,
                rMode: runRoundMode,
                order: deckOrder,
              })
            }
            className="whitespace-nowrap shrink-0 inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-sm font-medium text-stone-800 hover:bg-stone-50 transition-colors dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Main Lagi
          </button>
          <button
            type="button"
            onClick={exitToMenu}
            className="whitespace-nowrap shrink-0 inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-stone-600 hover:text-stone-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            <Award className="h-4 w-4" aria-hidden="true" />
            Pilih Level Lain
          </button>
        </div>
      </section>

      {/* Missed Kanji Breakdown */}
      {missedUnique.length > 0 && (
        <section className="rounded-xl border border-stone-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#14171E]">
          <h3 className="font-display text-base font-bold text-stone-900 dark:text-zinc-100">
            Kanji yang Perlu Diingat ({missedUnique.length})
          </h3>
          <p className="mt-1 text-xs text-stone-500 dark:text-zinc-400">
            Ketuk tombol audio untuk mendengar pelafalan dan simpan artinya sebelum ronde berikutnya.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {missedUnique.map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between gap-3 rounded-lg border border-red-200 bg-red-50/50 p-3.5 dark:border-red-900/50 dark:bg-red-950/20"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-jp text-2xl font-bold text-stone-900 dark:text-white">
                      {item.kanji}
                    </span>
                    <span className="font-jp text-xs font-medium text-indigo-700 dark:text-indigo-300">
                      {item.reading}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-stone-800 dark:text-zinc-200">
                    {item.meaning}
                  </div>
                  <div className="text-[11px] leading-relaxed text-stone-600 dark:text-zinc-400">
                    {item.detailHint}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => speak(item.kanji, `sum-${item.id}`)}
                  className="shrink-0 rounded-lg border border-stone-200 bg-white p-2 text-stone-700 hover:bg-stone-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
                  aria-label={`Ucapkan ${item.kanji}`}
                >
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
