export type ThemeMode = 'light' | 'dark';
export type AppLanguage = 'id' | 'en';

export type VocabCategory =
  | 'Workplace'
  | 'Daily Life'
  | 'Shopping & Dining'
  | 'Health & Safety'
  | 'Transit & Procedures'
  | 'Time & Numbers'
  | 'Daily Verbs & Adjectives';

export interface VocabItem {
  id: string;
  kanji: string;
  reading: string;
  romaji: string;
  meaning: string;
  pos: string;
  category: VocabCategory;
  level?: 'A1' | 'A2';
  exampleJp: string;
  exampleReading: string;
  exampleEn: string;
  contextNote: string;
  commonMistake?: string;
}

export interface KanaChar {
  char: string;
  romaji: string;
  group: 'gojuon' | 'dakuten' | 'yoon';
  row: string;
  exampleJp: string;
  exampleReading: string;
  exampleMeaning: string;
}

export interface KanjiCompound {
  word: string;
  reading: string;
  meaning: string;
}

export interface KanjiItem {
  id: string;
  kanji: string;
  onyomi: string;
  kunyomi: string;
  meaning: string;
  strokes: number;
  level: 'A1' | 'A2';
  theme:
    | 'Angka & Waktu'
    | 'Orang & Tubuh'
    | 'Alam & Cuaca'
    | 'Arah & Sifat'
    | 'Kata Kerja Dasar'
    | 'Tempat & Transportasi'
    | 'Kerja & Prosedur';
  compounds: KanjiCompound[];
}

export type GrammarCategory =
  | 'Particles & Basics'
  | 'Permission & Rules'
  | 'Requests & Offers'
  | 'Reasons & Conditions'
  | 'Experience & Ability'
  | 'Time & Sequence'
  | 'Comparison & Nuance';

export interface GrammarExample {
  jp: string;
  reading: string;
  en: string;
  scenario: string;
}

export interface GrammarExercise {
  id: string;
  grammarId: string;
  skmExamStyle?: 'grammar-choice' | 'star-sort' | 'text-grammar';
  promptBefore: string;
  promptAfter: string;
  promptReading: string;
  promptEn: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface GrammarItem {
  id: string;
  curriculum?: 'minna' | 'chuukyuu-skm';
  pattern: string;
  title: string;
  category: GrammarCategory;
  level?: 'A1' | 'A2' | 'N3';
  minnaChapter?: number;
  minnaBook?: 1 | 2;
  chuukyuuChapter?: number;
  skmUnit?: string;
  sharedWithSkm?: boolean;
  readingContextJp?: string;
  readingContextReading?: string;
  readingContextId?: string;
  formation: string;
  explanation: string;
  contextNote: string;
  examples: GrammarExample[];
  exercises: GrammarExercise[];
}

export type JftSection =
  | 'Script & Vocabulary'
  | 'Conversation & Expression'
  | 'Listening Comprehension'
  | 'Reading Comprehension';

export type TryoutQuestionType =
  | 'kanji-reading'
  | 'context-vocab'
  | 'sign-notice'
  | 'dialogue-response'
  | 'listening-qa'
  | 'reading-passage'
  | 'grammar-pattern';

export type QuestionVisualId =
  | 'sign-closed-wed'
  | 'sign-watch-step'
  | 'sign-no-entry'
  | 'sign-out-of-order'
  | 'sign-no-photo'
  | 'sign-no-rush'
  | 'sign-bus-schedule'
  | 'sign-bicycle-park'
  | 'sign-priority-seat'
  | 'sign-working'
  | 'sign-keep-cold'
  | 'sign-paid-bag'
  | 'map-office-manual'
  | 'map-cityhall-transit'
  | 'map-station-platforms'
  | 'map-station-meeting'
  | 'map-living-room'
  | 'map-cityhall-counters'
  | 'map-dept-floors'
  | 'map-bus-stop'
  | 'hotel-washoku-layout'
  | 'hotel-youshoku-cutlery'
  | 'hotel-ojigi-angles'
  | 'hotel-emergency-evac'
  | 'hotel-allergen-halal'
  | 'hotel-checkin-passport';

export type OptionVisualId =
  | 'opt-folding-umbrella'
  | 'opt-heavy-coat'
  | 'opt-hat-sunglasses'
  | 'opt-empty-hands'
  | 'opt-long-umbrella'
  | 'opt-locker-key'
  | 'opt-blue-notebook'
  | 'opt-black-bag'
  | 'opt-cup-table'
  | 'opt-cup-shelf-bottom'
  | 'opt-cup-shelf-top'
  | 'opt-cup-fridge'
  | 'opt-rain-boots'
  | 'opt-sunglasses'
  | 'opt-black-wallet'
  | 'opt-white-umbrella'
  | 'opt-blue-scarf'
  | 'opt-smartphone'
  | 'opt-check-pencil'
  | 'opt-check-blue-ox'
  | 'opt-check-red-ox'
  | 'opt-check-blank'
  | 'opt-clock-100'
  | 'opt-clock-200'
  | 'opt-clock-300'
  | 'opt-clock-400'
  | 'opt-clock-430'
  | 'opt-clock-500'
  | 'opt-clock-530'
  | 'opt-clock-600'
  | 'opt-clock-630'
  | 'opt-clock-700'
  | 'opt-pay-cash'
  | 'opt-pay-points'
  | 'opt-pay-card'
  | 'opt-pay-bank'
  | 'opt-trans-walk'
  | 'opt-trans-subway'
  | 'opt-trans-bike'
  | 'opt-trans-bus'
  | 'opt-trans-train'
  | 'opt-food-curry'
  | 'opt-food-udon'
  | 'opt-food-bento'
  | 'opt-food-ramen'
  | 'opt-lunch-small-icedtea'
  | 'opt-lunch-reg-coffee'
  | 'opt-lunch-small-hotcoffee'
  | 'opt-lunch-curry-icedtea'
  | 'opt-cloth-shoes'
  | 'opt-cloth-shirt-pants'
  | 'opt-cloth-coat'
  | 'opt-cloth-blue-dress'
  | 'opt-act-gloves-cardboard'
  | 'opt-act-box-stairs'
  | 'opt-act-sweep-room'
  | 'opt-act-order-box'
  | 'opt-prob-leak'
  | 'opt-prob-noise'
  | 'opt-prob-key'
  | 'opt-prob-ac';

export interface TryoutOption {
  label: string;
  jp: string;
  reading?: string;
  en?: string;
  visual?: OptionVisualId;
}

export interface TryoutQuestion {
  id: string;
  section: JftSection;
  topicLabel?: string;
  hotelPart?: 'gakka' | 'jitsugi';
  questionType: TryoutQuestionType;
  promptInstruction: string;
  stemJp: string;
  stemReading?: string;
  highlightTerm?: string;
  visual?: QuestionVisualId;
  visualOnlyOptions?: boolean;
  noticeBox?: {
    title: string;
    lines: string[];
  };
  passageTitle?: string;
  passageJp?: string;
  passageEn?: string;
  audioDialogue?: {
    speaker: 'A' | 'B' | 'Narration';
    jp: string;
    reading?: string;
    en: string;
  }[];
  options: TryoutOption[];
  correctIndex: number;
  explanation: string;
  takeaway: string;
}

export type SRSQuality = 1 | 2 | 3 | 4; // 1: Again, 2: Hard, 3: Good, 4: Easy

export interface SRSState {
  itemId: string;
  itemType: 'vocab' | 'grammar' | 'kanji';
  repetitions: number;
  intervalDays: number;
  easeFactor: number;
  lapses: number;
  lastReviewedAt: number;
  nextReviewAt: number;
  updatedAt: number;
}

export interface CategoryBreakdown {
  category: string;
  total: number;
  correct: number;
  accuracyPct: number;
}

export interface SessionRecord {
  id: string;
  mode:
    | 'vocab-srs'
    | 'vocab-quiz'
    | 'grammar-drill'
    | 'grammar-chapter-test'
    | 'grammar-section-test'
    | 'kana-quiz'
    | 'kanji-srs'
    | 'kanji-quiz'
    | 'kanji-battle'
    | 'tryout-jft-1'
    | 'tryout-jft-2'
    | 'tryout-jft-3'
    | 'tryout-jft-4'
    | 'tryout-jft-5'
    | 'tryout-pola-kalimat-1'
    | 'tryout-n3-skm-1'
    | 'tryout-n4-latihan-1'
    | 'tryout-hotel-fo'
    | 'tryout-hotel-plan'
    | 'tryout-hotel-cs'
    | 'tryout-hotel-rest'
    | 'tryout-hotel-safety'
    | 'tryout-hotel-practice'
    | 'tryout-hotel-sim-1'
    | 'tryout-hotel-sim-2';
  tryoutId?: string;
  title: string;
  startedAt: number;
  completedAt: number;
  totalItems: number;
  correctItems: number;
  accuracyPct: number;
  durationSec: number;
  scaledScore?: number; // JFT-Basic 0-250 scale
  passed?: boolean; // 200+ on JFT-Basic or dual 65%+ on Prometric SSW Hotel
  hotelEvalBreakdown?: {
    gakkaCorrect: number;
    gakkaTotal: number;
    gakkaPct: number;
    jitsugiCorrect: number;
    jitsugiTotal: number;
    jitsugiPct: number;
    passThresholdPct: number;
  };
  sectionBreakdowns: CategoryBreakdown[];
  strengths: string[];
  focusAreas: string[];
  feedbackSummary: string;
  recommendations: string[];
  missedItemIds: string[];
  updatedAt: number;
}

export type HotelModuleId =
  | 'front-office'
  | 'planning-promotion'
  | 'customer-service'
  | 'restaurant-service'
  | 'safety-hygiene'
  | 'service-ethics'
  | 'theory-practice'
  | 'exam-simulation';

export type HotelExamId =
  | 'tryout-hotel-fo'
  | 'tryout-hotel-plan'
  | 'tryout-hotel-cs'
  | 'tryout-hotel-rest'
  | 'tryout-hotel-safety'
  | 'tryout-hotel-practice'
  | 'tryout-hotel-sim-1'
  | 'tryout-hotel-sim-2';

export type HotelRoutineSessionId = 'materi' | 'kosakata' | 'latihan' | 'evaluasi';

export interface HotelTermItem {
  jp: string;
  reading: string;
  id: string;
  note?: string;
  exampleJp?: string;
  exampleReading?: string;
  exampleId?: string;
}

export interface HotelMaterialSection {
  title: string;
  jpTitle?: string;
  levelTag: 'SSW 1' | 'SSW 2' | 'SSW 1 & 2';
  summary: string;
  keyPoints: string[];
  exampleJp?: {
    jp: string;
    reading: string;
    id: string;
  };
}

export interface HotelQuickCheck {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface HotelStudyDay {
  id: string;
  dayNumber: number;
  moduleId: HotelModuleId;
  moduleLabel: string;
  dayRangeLabel: string;
  title: string;
  jpTitle: string;
  estimatedMinutes: number;
  summary: string;
  sections: HotelMaterialSection[];
  glossary: HotelTermItem[];
  quickChecks: HotelQuickCheck[];
  recommendedTestId: HotelExamId;
}

export type ScheduleTrackId = '14d' | '20d' | '30d';

export interface ScheduleDailyBlock {
  topic: string;
  minutes: number;
  note?: string;
}

export interface ScheduleDay {
  id: string;
  track: ScheduleTrackId;
  dayNumber: number;
  phase: string;
  title: string;
  focusSummary: string;
  estimatedMinutes: number;
  dailyBlocks?: ScheduleDailyBlock[];
  kanaTarget?: {
    script: 'hiragana' | 'katakana' | 'mixed';
    group: 'all' | 'gojuon' | 'dakuten' | 'yoon';
    label: string;
  };
  vocabIds: string[];
  kanjiIds: string[];
  grammarIds: string[];
  sampleQuestionIds: string[];
  checkpointExam?: {
    title: string;
    description: string;
    targetPct: number;
    questionIds: string[];
  };
  recommendedTryoutId?:
    | 'tryout-jft-1'
    | 'tryout-jft-2'
    | 'tryout-jft-3'
    | 'tryout-jft-4'
    | 'tryout-jft-5';
  checklistTasks: string[];
}

export interface KanjiBattleLevelStats {
  stars: number; // 0..3
  bestAccuracy: number;
  clears: number;
}

export interface KanjiBattleProgress {
  xp: number;
  highestUnlockedLevel: number; // 1..10
  wins: number;
  totalBattles: number;
  bestCombo: number;
  masteredItemIds: string[];
  levelStats: Record<number, KanjiBattleLevelStats>;
}

export interface UserPreferences {
  theme: ThemeMode;
  language?: AppLanguage;
  showFurigana: boolean;
  showRomaji: boolean;
  dailyGoal: number;
  scheduleTrack?: ScheduleTrackId;
  completedScheduleDays?: string[];
  completedHotelDays?: string[];
  kanjiBattleProgress?: KanjiBattleProgress;
  updatedAt: number;
}

export interface SyncQueueEntry {
  id: string;
  entityType: 'srs' | 'session' | 'bookmark' | 'preferences';
  entityId: string;
  timestamp: number;
}

export interface StudyDatabaseSnapshot {
  version: number;
  deviceId: string;
  exportedAt: number;
  preferences: UserPreferences;
  srsStates: Record<string, SRSState>;
  sessions: SessionRecord[];
  bookmarks: string[];
}
