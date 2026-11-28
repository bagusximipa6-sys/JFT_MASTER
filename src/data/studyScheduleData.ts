import { ScheduleDay, ScheduleTrackId, TryoutQuestion } from '../types/study';
import { GRAMMAR_DATA } from './grammarData';
import { KANJI_250_DATA } from './scriptData';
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

const ALL_TRYOUT_QUESTIONS: TryoutQuestion[] = TRYOUT_EXAMS.flatMap((exam) => exam.questions);

export const TRYOUT_QUESTION_MAP: Record<string, TryoutQuestion> = Object.fromEntries(
  ALL_TRYOUT_QUESTIONS.map((q) => [q.id, q])
);

function chunkIds<T extends { id: string }>(items: T[], dayIndex: number, totalBuckets: number): string[] {
  const start = Math.floor((dayIndex * items.length) / totalBuckets);
  const end = Math.floor(((dayIndex + 1) * items.length) / totalBuckets);
  return items.slice(start, end).map((x) => x.id);
}

/**
 * Picks 4 real JFT-Basic questions per day from across Tryouts 1–5
 * matching the stage of study (early days focus on Moji/Goi/Kaiwa; mid-late mix Choukai & Dokkai).
 */
function pickSampleQuestions(
  bucketIdx: number,
  stage: 'early' | 'mid' | 'late'
): string[] {
  const scriptQs = ALL_TRYOUT_QUESTIONS.filter((q) => q.section === 'Script & Vocabulary');
  const convQs = ALL_TRYOUT_QUESTIONS.filter((q) => q.section === 'Conversation & Expression');
  const listenQs = ALL_TRYOUT_QUESTIONS.filter((q) => q.section === 'Listening Comprehension');
  const readQs = ALL_TRYOUT_QUESTIONS.filter((q) => q.section === 'Reading Comprehension');

  const pick = (arr: TryoutQuestion[], offset: number) =>
    arr[(bucketIdx + offset) % arr.length]?.id;

  if (stage === 'early') {
    return [
      pick(scriptQs, 0),
      pick(scriptQs, 11),
      pick(convQs, 0),
      pick(listenQs, 0),
    ].filter((id): id is string => Boolean(id));
  }
  if (stage === 'mid') {
    return [
      pick(scriptQs, 5),
      pick(convQs, 4),
      pick(listenQs, 3),
      pick(readQs, 0),
    ].filter((id): id is string => Boolean(id));
  }
  return [
    pick(scriptQs, 9),
    pick(convQs, 8),
    pick(listenQs, 6),
    pick(readQs, 5),
  ].filter((id): id is string => Boolean(id));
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
    extraTasks: ['Dengarkan audio seluruh kotoba waktu & angka hari ini', 'Kerjakan 4 contoh soal pengenalan kanji & partikel dasar'],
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
    extraTasks: ['Uji 10 kata sifat harian lewat Quiz Kotoba', 'Latih 4 contoh soal percakapan ajakan'],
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
    extraTasks: ['Review seluruh pola A1 (Hari 1–5) di Grammar Studio', 'Latih 4 contoh soal Choukai & Moji/Goi'],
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
    extraTasks: ['Dengarkan contoh audio dialog meminta izin kerja', 'Kerjakan 4 contoh soal membaca memo klinik/toko'],
  },
  {
    phase: 'Fase 2 · Kehidupan & Layanan A2',
    title: 'Hari 9 — Belanja, Klinik & Permintaan Sopan (〜ていただけませんか)',
    focusSummary: 'Kosakata belanja/kasir, kesehatan, dan struktur permohonan serta penawaran bantuan (〜ましょうか).',
    minutes: 70,
    grammarIds: ['g_05', 'g_06'],
    stage: 'mid',
    extraTasks: ['Drill 10 kotoba kategori Health & Safety dan Shopping', 'Selesaikan 4 contoh soal percakapan klinik & kasir'],
  },
  {
    phase: 'Fase 2 · Kehidupan & Layanan A2',
    title: 'Hari 10 — Evaluasi Tengah: Tryout JFT 2 (Standar CBT A2)',
    focusSummary: 'Menuntaskan simulasi standar CBT A2 dan membandingkan kenaikan skor dari Tryout 1.',
    minutes: 85,
    grammarIds: ['g_07'],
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
    extraTasks: ['Review kartu SM-2 kotoba yang jatuh tempo hari ini', 'Kerjakan 4 contoh soal syarat & petunjuk arah'],
  },
  {
    phase: 'Fase 2 · Kehidupan & Layanan A2',
    title: 'Hari 12 — Transportasi, Transit & Rencana (〜つもり・〜てみる)',
    focusSummary: 'Kosakata kereta, halte, balai kota serta pola mencoba (〜てみる) dan rencana (〜つもりです).',
    minutes: 75,
    grammarIds: ['g_10', 'g_11'],
    stage: 'mid',
    extraTasks: ['Hafalkan istilah stasiun (改札・乗り換え・特急)', 'Latih 4 contoh soal pengumuman kereta & bus'],
  },
  {
    phase: 'Fase 2 · Kehidupan & Layanan A2',
    title: 'Hari 13 — Simulasi Prosedur Kerja: Tryout JFT 3 (50 Soal)',
    focusSummary: 'Menguji pemahaman prosedur imigrasi, bank, pos, inspeksi pabrik, dan negosiasi jadwal kerja.',
    minutes: 85,
    grammarIds: ['g_12'],
    stage: 'mid',
    tryoutId: 'tryout-jft-3',
    extraTasks: ['Kerjakan Tryout JFT 3 (50 soal / 60 menit)', 'Fokus perbaikan pada bagian Dokkai yang memakan waktu'],
  },

  // Fase 3: Dunia Kerja, Layanan Publik & Final CBT (Hari 14–20)
  {
    phase: 'Fase 3 · Kerja A2 & Simulasi Final',
    title: 'Hari 14 — Perubahan Kondisi & Kontras (〜ようになる・〜のに)',
    focusSummary: 'Kosakata kerja pabrik/kantor, perubahan kemampuan (〜ようになる), serta kalimat kontras 〜のに / 〜ても.',
    minutes: 75,
    grammarIds: ['g_13', 'g_26'],
    stage: 'late',
    extraTasks: ['Latih 10-Item Drill di Grammar Studio', 'Baca keras-keras contoh kalimat cerita kerja Dokkai'],
  },
  {
    phase: 'Fase 3 · Kerja A2 & Simulasi Final',
    title: 'Hari 15 — Memberi/Menerima Bantuan (〜てあげる・もらう・くれる)',
    focusSummary: 'Menguasai arah tindakan antar rekan/atasan dengan tepat dan menyimak berita/prakiraan cuaca (〜そうです).',
    minutes: 75,
    grammarIds: ['g_27', 'g_28', 'g_29'],
    stage: 'late',
    extraTasks: ['Tuntaskan seluruh sisa Kanji A2 dengan Kanji SRS', 'Kerjakan 4 contoh soal dialog kerja & berita'],
  },
  {
    phase: 'Fase 3 · Kerja A2 & Simulasi Final',
    title: 'Hari 16 — Layanan Publik & Komunitas: Tryout JFT 4 (50 Soal)',
    focusSummary: 'Simulasi keempat fokus pada klinik, balai warga, slip kurir (不在連絡票), dan pengumuman gedung.',
    minutes: 85,
    grammarIds: ['g_30'],
    stage: 'late',
    tryoutId: 'tryout-jft-4',
    extraTasks: ['Kerjakan Tryout JFT 4 secara penuh', 'Review hasil tiap seksi (target tiap seksi ≥ 75%)'],
  },
  {
    phase: 'Fase 3 · Kerja A2 & Simulasi Final',
    title: 'Hari 17 — Pengulangan Kotoba & Kanji A2 Final (SM-2 Queue)',
    focusSummary: 'Menuntaskan kotoba A2 terakhir (target kumulatif 680 kata) dan mengulang kartu yang masih berstatus Learning.',
    minutes: 70,
    grammarIds: ['g_14', 'g_29'],
    stage: 'late',
    extraTasks: ['Habiskan antrean Review Due kotoba & kanji hari ini', 'Kerjakan 4 contoh soal rambu & label makanan'],
  },
  {
    phase: 'Fase 3 · Kerja A2 & Simulasi Final',
    title: 'Hari 18 — Pengulangan Bunpo, Pendapat & Dugaan (〜と思います)',
    focusSummary: 'Memantapkan 30 pola tata bahasa, cara menyatakan pendapat/dugaan sopan (〜でしょうか), dan kecepatan membaca Dokkai.',
    minutes: 70,
    grammarIds: ['g_28', 'g_30'],
    stage: 'late',
    extraTasks: ['Uji 10 soal Grammar Drill secara acak', 'Latih 4 contoh soal Choukai dengan batas putar audio 2x'],
  },
  {
    phase: 'Fase 3 · Kerja A2 & Simulasi Final',
    title: 'Hari 19 — Simulasi Akhir Gabungan: Tryout JFT 5 (Target ≥ 200)',
    focusSummary: 'Gladi bersih terakhir dengan Tryout JFT 5 berdurasi 60 menit penuh untuk membuktikan kesiapan lulus skor ≥ 200/250.',
    minutes: 85,
    grammarIds: ['g_05', 'g_14'],
    stage: 'late',
    tryoutId: 'tryout-jft-5',
    extraTasks: ['Kerjakan Tryout JFT 5 tanpa melihat kamus/furigana', 'Pastikan skor tembus ≥ 200/250'],
  },
  {
    phase: 'Fase 3 · Kerja A2 & Simulasi Final',
    title: 'Hari 20 — Review Kesalahan, Bookmark & Kesiapan Hari-H',
    focusSummary: 'Tinjau ulang seluruh item yang di-bookmark, periksa metrik Progress Analytics, dan latih 4 soal pemanasan ringan.',
    minutes: 50,
    grammarIds: ['g_01', 'g_15', 'g_25'],
    stage: 'late',
    extraTasks: ['Buka halaman Progress & tinjau soal salah dari Tryout 1–5', 'Istirahat cukup sebelum hari ujian resmi JFT-Basic'],
  },
];

export const SCHEDULE_20_DAYS: ScheduleDay[] = PLAN_20_META.map((meta, idx) => {
  // Distribute all 680 vocab across days 1..18; days 19..20 use high-value review slice
  const vocabIds =
    idx < 18
      ? chunkIds(VOCAB_ORDERED, idx, 18)
      : VOCAB_ORDERED.slice(0, 20).map((v) => v.id);

  // Distribute all 250 kanji across days 1..18; days 19..20 focus on key A2 review kanji
  const kanjiIds =
    idx < 18
      ? chunkIds(KANJI_ORDERED, idx, 18)
      : KANJI_ORDERED.slice(-20).map((k) => k.id);

  return {
    id: `20d-${idx + 1}`,
    track: '20d',
    dayNumber: idx + 1,
    phase: meta.phase,
    title: meta.title,
    focusSummary: meta.focusSummary,
    estimatedMinutes: meta.minutes,
    vocabIds,
    kanjiIds,
    grammarIds: meta.grammarIds,
    sampleQuestionIds: pickSampleQuestions(idx * 2, meta.stage),
    recommendedTryoutId: meta.tryoutId,
    checklistTasks: [
      `Pelajari & review ${vocabIds.length} kotoba hari ini (SRS / Quiz)`,
      `Tinjau ${kanjiIds.length} kanji & ${meta.grammarIds.length} pola tata bahasa`,
      ...meta.extraTasks,
    ],
  };
});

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
    extraTasks: ['Bedakan bunyi ka/ga, sa/za, ha/ba/pa lewat audio', 'Latih 4 contoh soal kosakata sederhana'],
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
    extraTasks: ['Gunakan Kanji SRS untuk 12 kanji pertama', 'Kerjakan 4 contoh soal membaca jam & tanggal'],
  },
  {
    phase: 'Fase 1 · Kuasai Hiragana & Katakana',
    title: 'Hari 10 — Kelulusan Fase Huruf + Pola Perintah & Ajakan',
    focusSummary: 'Menuntaskan fondasi 208 Kana & 30+ Kanji awal sebelum memasuki intensif A1–A2 di Fase 2.',
    minutes: 65,
    kanaTarget: { script: 'mixed', group: 'all', label: 'Evaluasi Akhir Hiragana & Katakana' },
    grammarIds: ['g_20', 'g_21'],
    stage: 'early',
    extraTasks: ['Pastikan Romaji: Off dan baca hanya dengan Furigana', 'Kerjakan 4 contoh soal perintah & ajakan'],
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
    extraTasks: ['Pelajari kanji kerja harian dengan Kanji SRS', 'Jawab 4 contoh soal urutan instruksi'],
  },
  {
    phase: 'Fase 2 · Fondasi A1 ke A2',
    title: 'Hari 13 — Perbandingan (〜より〜のほうが) & Kata Sifat A1',
    focusSummary: 'Membandingkan harga, jarak, dan kualitas barang dalam belanja sehari-hari.',
    minutes: 65,
    grammarIds: ['g_24'],
    stage: 'early',
    extraTasks: ['Latih Quiz Kotoba kategori Daily Verbs & Adjectives', 'Dengarkan 2 contoh soal Choukai perbandingan'],
  },
  {
    phase: 'Fase 2 · Fondasi A1 ke A2',
    title: 'Hari 14 — Aturan & Larangan (〜てはいけません・〜なければ)',
    focusSummary: 'Memahami aturan tempat umum, rambu larangan, serta kewajiban pekerja.',
    minutes: 70,
    grammarIds: ['g_01', 'g_02'],
    stage: 'mid',
    extraTasks: ['Hafalkan tanda larangan (立入禁止・撮影禁止)', 'Kerjakan 4 contoh soal membaca rambu'],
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
    extraTasks: ['Drill kotoba Shopping & Dining', 'Kerjakan 4 contoh soal percakapan toko & kasir'],
  },
  {
    phase: 'Fase 2 · Fondasi A1 ke A2',
    title: 'Hari 18 — Kesehatan, Klinik & Saran (〜たほうがいい・〜とき)',
    focusSummary: 'Kosakata gejala sakit, apotek, klinik, dan cara memberi saran serta menjelaskan kondisi.',
    minutes: 70,
    grammarIds: ['g_08', 'g_25'],
    stage: 'mid',
    extraTasks: ['Dengarkan audio kotoba Health & Safety', 'Kerjakan 4 contoh soal dialog klinik & aturan obat'],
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
    focusSummary: 'Uji kemajuan di hari ke-20 dengan Tryout JFT 2 (target kenaikan skor +25 poin dibanding Tryout 1).',
    minutes: 85,
    grammarIds: ['g_10'],
    stage: 'mid',
    tryoutId: 'tryout-jft-2',
    extraTasks: ['Selesaikan Tryout JFT 2 mode timer 60 menit', 'Evaluasi peningkatan di bagian Moji/Goi & Kaiwa'],
  },

  // Fase 3: Penguasaan A2 Kerja, Choukai/Dokkai & Tryout 3–5 (Hari 21–30)
  {
    phase: 'Fase 3 · Penguasaan A2 & Final CBT',
    title: 'Hari 21 — Kehidupan Apartemen & Mencoba Hal Baru (〜てみる)',
    focusSummary: 'Kosakata lingkungan tinggal, pemilahan sampah, perbaikan kerusakan, serta pola 〜てみる & 〜つもり.',
    minutes: 70,
    grammarIds: ['g_10', 'g_11'],
    stage: 'late',
    extraTasks: ['Baca contoh memo aturan apartemen', 'Kerjakan 4 contoh soal Daily Life'],
  },
  {
    phase: 'Fase 3 · Penguasaan A2 & Final CBT',
    title: 'Hari 22 — Transportasi, Stasiun & Kebiasaan Baru (〜ようになる)',
    focusSummary: 'Kosakata transit kereta, bus, dan menggambarkan perubahan kebiasaan/kemampuan.',
    minutes: 70,
    grammarIds: ['g_12', 'g_13'],
    stage: 'late',
    extraTasks: ['Pelajari kanji Transportasi & Arah', 'Kerjakan 4 contoh soal petunjuk jalan & stasiun'],
  },
  {
    phase: 'Fase 3 · Penguasaan A2 & Final CBT',
    title: 'Hari 23 — Dunia Kerja A2 & Memberi/Menerima (〜てあげる・もらう・くれる)',
    focusSummary: 'Kosakata shift, lembur, laporan kerja serta penggunaan tepat 〜てあげる/もらう/くれる dengan atasan/rekan.',
    minutes: 75,
    grammarIds: ['g_27', 'g_28'],
    stage: 'late',
    extraTasks: ['Drill kotoba kategori Workplace', 'Latih 10 soal Grammar Studio khusus A2'],
  },
  {
    phase: 'Fase 3 · Penguasaan A2 & Final CBT',
    title: 'Hari 24 — Simulasi Ketiga: Tryout JFT 3 (Kerja & Prosedur)',
    focusSummary: 'Menguji kosakata prosedur resmi (bank, pos, imigrasi) dan kerja lapangan pada Tryout JFT 3.',
    minutes: 85,
    grammarIds: ['g_29'],
    stage: 'late',
    tryoutId: 'tryout-jft-3',
    extraTasks: ['Kerjakan Tryout JFT 3 (50 soal / 60 menit)', 'Fokus mempercepat bacaan Dokkai'],
  },
  {
    phase: 'Fase 3 · Penguasaan A2 & Final CBT',
    title: 'Hari 25 — Prakiraan, Berita & Kontras (〜そうです・〜のに・〜ても)',
    focusSummary: 'Menyelesaikan pola A2 terakhir tentang kabar angin (〜そうです), tampilan, dan kalimat pertentangan.',
    minutes: 75,
    grammarIds: ['g_29', 'g_30', 'g_26'],
    stage: 'late',
    extraTasks: ['Tuntaskan sisa kotoba hingga lengkap 680 kata', 'Tuntaskan seluruh 250 kanji'],
  },
  {
    phase: 'Fase 3 · Penguasaan A2 & Final CBT',
    title: 'Hari 26 — Fokus Choukai (Mendengarkan) & Pengumuman Publik',
    focusSummary: 'Melatih pendengaran audio dialog cepat 2x putar: pengumuman toko, kereta, dan instruksi mandor.',
    minutes: 65,
    grammarIds: ['g_14'],
    stage: 'late',
    extraTasks: ['Kerjakan 4 contoh soal audio Choukai tanpa lihat transkrip dulu', 'Catat kata kunci jebakan listening (waktu & perubahan)'],
  },
  {
    phase: 'Fase 3 · Penguasaan A2 & Final CBT',
    title: 'Hari 27 — Simulasi Keempat: Tryout JFT 4 (Layanan Publik)',
    focusSummary: 'Menguji kesiapan menghadapi bacaan memo, jadwal klinik, slip paket, dan percakapan layanan publik.',
    minutes: 85,
    grammarIds: ['g_27'],
    stage: 'late',
    tryoutId: 'tryout-jft-4',
    extraTasks: ['Kerjakan Tryout JFT 4 secara penuh', 'Targetkan skor ≥ 190–200/250'],
  },
  {
    phase: 'Fase 3 · Penguasaan A2 & Final CBT',
    title: 'Hari 28 — Review SM-2 Menyeluruh (Kotoba, Kanji & Bunpo)',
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
    grammarIds: ['g_05', 'g_28'],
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

// Days 1..7 cover 15 foundational A1 words/day (105 words); Days 8..28 distribute remaining 575 words across 21 buckets -> total 680/680!
// Days 8..28 distribute all 250 kanji across 21 buckets -> total 250/250!
export const SCHEDULE_30_DAYS: ScheduleDay[] = PLAN_30_META.map((meta, idx) => {
  const earlyVocabSlice = VOCAB_ORDERED.slice(0, 105);
  const mainVocabSlice = VOCAB_ORDERED.slice(105);

  let vocabIds: string[] = [];
  if (idx < 7) {
    vocabIds = chunkIds(earlyVocabSlice, idx, 7);
  } else if (idx < 28) {
    vocabIds = chunkIds(mainVocabSlice, idx - 7, 21);
  } else {
    vocabIds = VOCAB_ORDERED.slice(0, 20).map((v) => v.id);
  }

  let kanjiIds: string[] = [];
  if (idx >= 7 && idx < 28) {
    kanjiIds = chunkIds(KANJI_ORDERED, idx - 7, 21);
  } else if (idx >= 28) {
    kanjiIds = KANJI_ORDERED.slice(-20).map((k) => k.id);
  }

  return {
    id: `30d-${idx + 1}`,
    track: '30d',
    dayNumber: idx + 1,
    phase: meta.phase,
    title: meta.title,
    focusSummary: meta.focusSummary,
    estimatedMinutes: meta.minutes,
    kanaTarget: meta.kanaTarget,
    vocabIds,
    kanjiIds,
    grammarIds: meta.grammarIds,
    sampleQuestionIds: pickSampleQuestions(idx + 3, meta.stage),
    recommendedTryoutId: meta.tryoutId,
    checklistTasks: [
      ...(meta.kanaTarget ? [`Latih ${meta.kanaTarget.label}`] : []),
      `Pelajari ${vocabIds.length} kotoba terhubung hari ini`,
      ...(kanjiIds.length > 0 ? [`Pelajari ${kanjiIds.length} kanji dasar`] : []),
      ...meta.extraTasks,
    ],
  };
});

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
    dailyPace: '65–85 menit/hari · Langsung masuk A1–A2, 250 kanji, 30 pola bunpo & 5 Tryout',
    days: SCHEDULE_20_DAYS,
  },
  '30d': {
    id: '30d',
    label: 'Jalur 30 Hari',
    subtitle: 'Belum Bisa Hiragana & Katakana',
    audience: 'Cocok untuk pemula dari nol: Hari 1–10 khusus menguasai Hiragana & Katakana bertahap sebelum ke A1–A2.',
    dailyPace: '45–80 menit/hari · Hari 1–10 Kana + Kotoba ringan, Hari 11–30 A1–A2 & 5 Tryout',
    days: SCHEDULE_30_DAYS,
  },
};

export const GRAMMAR_LOOKUP = Object.fromEntries(GRAMMAR_DATA.map((g) => [g.id, g]));
export const VOCAB_LOOKUP = Object.fromEntries(VOCAB_DATA.map((v) => [v.id, v]));
export const KANJI_LOOKUP = Object.fromEntries(KANJI_250_DATA.map((k) => [k.id, k]));
