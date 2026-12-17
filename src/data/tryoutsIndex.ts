import { SessionRecord, TryoutQuestion } from '../types/study';
import { TRYOUT_JFT1_QUESTIONS } from './tryoutJft1Data';
import { TRYOUT_JFT2_QUESTIONS } from './tryoutJft2Data';
import { TRYOUT_JFT3_QUESTIONS } from './tryoutJft3Data';
import { TRYOUT_JFT4_QUESTIONS } from './tryoutJft4Data';
import { TRYOUT_JFT5_QUESTIONS } from './tryoutJft5Data';
import { TRYOUT_N3_SKM_QUESTIONS } from './tryoutN3SkmData';
import { TRYOUT_N4_LATIHAN_QUESTIONS } from './tryoutN4LatihanData';
import { TRYOUT_POLA_KALIMAT_QUESTIONS } from './tryoutPolaKalimatData';
import {
  TRYOUT_HOTEL_CS_QUESTIONS,
  TRYOUT_HOTEL_FO_QUESTIONS,
  TRYOUT_HOTEL_PLAN_QUESTIONS,
} from './tryoutHotelPart1Data';
import {
  TRYOUT_HOTEL_PRACTICE_QUESTIONS,
  TRYOUT_HOTEL_REST_QUESTIONS,
  TRYOUT_HOTEL_SAFETY_QUESTIONS,
} from './tryoutHotelPart2Data';
import {
  TRYOUT_HOTEL_SIM1_QUESTIONS,
  TRYOUT_HOTEL_SIM2_QUESTIONS,
} from './tryoutHotelSimData';

export interface TryoutExamConfig {
  id:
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
  examKind?: 'jft-cbt' | 'grammar-pattern' | 'ssw-hotel';
  shortLabel: string;
  title: string;
  focusDescription: string;
  questions: TryoutQuestion[];
  durationMinutes: number;
  maxScore: number;
  passingScore: number;
}

export const TRYOUT_EXAMS: TryoutExamConfig[] = [
  {
    id: 'tryout-jft-1',
    examKind: 'jft-cbt',
    shortLabel: 'Tryout JFT 1',
    title: 'Tryout JFT 1 — Dasar & Kehidupan Sehari-hari (50 Soal)',
    focusDescription:
      'Fokus pada kosakata dasar kerja, rambu fasilitas umum, percakapan klinik/kasir, dan bacaan aturan apartemen serta jadwal shift.',
    questions: TRYOUT_JFT1_QUESTIONS,
    durationMinutes: 60,
    maxScore: 250,
    passingScore: 200,
  },
  {
    id: 'tryout-jft-2',
    examKind: 'jft-cbt',
    shortLabel: 'Tryout JFT 2',
    title: 'Tryout JFT 2 — Simulasi Standar CBT A2 (50 Soal)',
    focusDescription:
      'Komposisi seimbang Moji/Goi/Bunpo, dialog tempat kerja & layanan, pengumuman stasiun/apotek, serta promo dan memo kantor.',
    questions: TRYOUT_JFT2_QUESTIONS,
    durationMinutes: 60,
    maxScore: 250,
    passingScore: 200,
  },
  {
    id: 'tryout-jft-3',
    examKind: 'jft-cbt',
    shortLabel: 'Tryout JFT 3',
    title: 'Tryout JFT 3 — Kerja Lapangan & Prosedur Lanjutan (50 Soal)',
    focusDescription:
      'Menekankan istilah prosedur resmi (imigrasi, bank, pos), inspeksi pabrik, negosiasi jadwal, dan teks pengumuman padat.',
    questions: TRYOUT_JFT3_QUESTIONS,
    durationMinutes: 60,
    maxScore: 250,
    passingScore: 200,
  },
  {
    id: 'tryout-jft-4',
    examKind: 'jft-cbt',
    shortLabel: 'Tryout JFT 4',
    title: 'Tryout JFT 4 — Layanan Publik, Transportasi & Komunitas (50 Soal)',
    focusDescription:
      'Melatih kosakata balai warga, pos, bank, kesehatan, cuaca/bencana ringan, audio pengumuman fasilitas umum, dan slip pengiriman.',
    questions: TRYOUT_JFT4_QUESTIONS,
    durationMinutes: 60,
    maxScore: 250,
    passingScore: 200,
  },
  {
    id: 'tryout-jft-5',
    examKind: 'jft-cbt',
    shortLabel: 'Tryout JFT 5',
    title: 'Tryout JFT 5 — Simulasi Akhir Gabungan A1–A2 (50 Soal)',
    focusDescription:
      'Evaluasi menyeluruh partikel & konjugasi A1–A2, 250 kanji inti, dialog kerja shift & keigo ringan, serta formulir dan memo terpadu.',
    questions: TRYOUT_JFT5_QUESTIONS,
    durationMinutes: 60,
    maxScore: 250,
    passingScore: 200,
  },
];

export const POLA_KALIMAT_EXAMS: TryoutExamConfig[] = [
  {
    id: 'tryout-pola-kalimat-1',
    examKind: 'grammar-pattern',
    shortLabel: 'Tes Pola Kalimat 1',
    title: 'Tes Pola Kalimat — Latihan Soal Minna 1 (50 Soal)',
    focusDescription:
      'Evaluasi komprehensif tata bahasa Minna no Nihongo I (Bab 14–25): bentuk て, larangan/kewajiban, kemampuan, pengalaman (た), bentuk biasa, kutipan と思います, modifikasi kata benda, とき/と, memberi/menerima, serta pengandaian たら/ても.',
    questions: TRYOUT_POLA_KALIMAT_QUESTIONS,
    durationMinutes: 60,
    maxScore: 100,
    passingScore: 80,
  },
  {
    id: 'tryout-n3-skm-1',
    examKind: 'grammar-pattern',
    shortLabel: 'Mock Test N3 · Chuukyuu & SKM',
    title: 'Mock Test N3 — Gabungan Chuukyuu (24 Bab) & Shin Kanzen Master N3 (50 Soal)',
    focusDescription:
      'Simulasi ujian JLPT N3 format Shin Kanzen Master: 30 soal Pilih Pola (Mondai 1), 15 soal Susun Kalimat Bintang ★ (Mondai 2), dan 5 soal Konteks Wacana Chuukyuu (Mondai 3).',
    questions: TRYOUT_N3_SKM_QUESTIONS,
    durationMinutes: 60,
    maxScore: 100,
    passingScore: 80,
  },
  {
    id: 'tryout-n4-latihan-1',
    examKind: 'grammar-pattern',
    shortLabel: 'Latihan Moji & Bunpo (27 Soal)',
    title: 'Latihan Soal Moji-Goi & Bunpo — Paket N4 / A2+ (27 Soal)',
    focusDescription:
      'Latihan paket soal tertulis lengkap: 8 soal Bacaan Kanji (Mondai 1), 6 soal Pilih Kanji (Mondai 2), dan 13 soal Tata Bahasa & Percakapan (Bunpo Mondai 1).',
    questions: TRYOUT_N4_LATIHAN_QUESTIONS,
    durationMinutes: 30,
    maxScore: 100,
    passingScore: 80,
  },
];

export const SSW_HOTEL_EXAMS: TryoutExamConfig[] = [
  {
    id: 'tryout-hotel-fo',
    examKind: 'ssw-hotel',
    shortLabel: 'Hotel · Front Office',
    title: 'Tes Materi 1: Front Office & 旅館業法 (Hari 1–3 · 20 Soal)',
    focusDescription:
      'Evaluasi materi Hari 1–3: UU Perhotelan (Ryokangyouhou), manajemen reservasi, overbooking vs double booking, check-in & salinan paspor WNA, layanan kamar, check-out, kasir, KPI front, dan 遺失物.',
    questions: TRYOUT_HOTEL_FO_QUESTIONS,
    durationMinutes: 25,
    maxScore: 100,
    passingScore: 80,
  },
  {
    id: 'tryout-hotel-plan',
    examKind: 'ssw-hotel',
    shortLabel: 'Hotel · Planning & Promo',
    title: 'Tes Materi 2: Planning & Promotion (Hari 4–5 · 20 Soal)',
    focusDescription:
      'Evaluasi materi Hari 4–5: perencanaan paket & UU Biro Perjalanan (旅行業法), 1泊2食/B&B/PMS/OTA/Direct Booking, rumus OCC/ADR/RevPAR, Revenue & Yield Management, serta Website (6–15 paket, SEO) & SNS.',
    questions: TRYOUT_HOTEL_PLAN_QUESTIONS,
    durationMinutes: 25,
    maxScore: 100,
    passingScore: 80,
  },
  {
    id: 'tryout-hotel-cs',
    examKind: 'ssw-hotel',
    shortLabel: 'Hotel · Customer Service',
    title: 'Tes Materi 3: Customer Service & Etika Pelayanan (Hari 6–8 & 14 · 20 Soal)',
    focusDescription:
      'Evaluasi materi Hari 6–8 & 14: 8 salam tamu & 4 salam staf, postur & 3 jenis ojigi (15°/30°/45°), 3 jenis Keigo, 16 praktik pelayanan & disabilitas, aturan telepon, dan 6 kasus komplain.',
    questions: TRYOUT_HOTEL_CS_QUESTIONS,
    durationMinutes: 25,
    maxScore: 100,
    passingScore: 80,
  },
  {
    id: 'tryout-hotel-rest',
    examKind: 'ssw-hotel',
    shortLabel: 'Hotel · Restaurant Service',
    title: 'Tes Materi 4: Restaurant Service (Hari 9–11 · 20 Soal)',
    focusDescription:
      'Evaluasi materi Hari 9–11: standar senyum & kebersihan, penyajian piring/gelas & Nihonshu/Wine, etika Washoku (一汁三菜/懐石) & Youshoku (cutlery), Halal/Vegan, 8 alergen, sanitasi buka-tutup, dan F&B/FL%/ABC.',
    questions: TRYOUT_HOTEL_REST_QUESTIONS,
    durationMinutes: 25,
    maxScore: 100,
    passingScore: 80,
  },
  {
    id: 'tryout-hotel-safety',
    examKind: 'ssw-hotel',
    shortLabel: 'Hotel · Safety & Hygiene',
    title: 'Tes Materi 5: Safety & Hygiene (Hari 12–13 · 20 Soal)',
    focusDescription:
      'Evaluasi materi Hari 12–13: evakuasi 2 arah, latihan damkar 2x/thn, APAR (batas langit-langit), gempa tanpa lift, 119, 盲導犬, demam 37,5°C, Norovirus + natrium hipoklorit, HACCP 2–5°C, 3 prinsip keracunan makanan, Universal Design & SDGs.',
    questions: TRYOUT_HOTEL_SAFETY_QUESTIONS,
    durationMinutes: 25,
    maxScore: 100,
    passingScore: 80,
  },
  {
    id: 'tryout-hotel-practice',
    examKind: 'ssw-hotel',
    shortLabel: 'Hotel · Teori & Praktik',
    title: 'Tes Terpadu 6: Latihan Soal Teori & Praktik Lintas Bab (Hari 15–17 · 30 Soal)',
    focusDescription:
      'Latihan kasus praktik lapangan dan perhitungan KPI (OCC/ADR/RevPAR/FL%), penanganan tamu disabilitas/alergi/Halal, keigo & komplain, serta prosedur darurat terpadu.',
    questions: TRYOUT_HOTEL_PRACTICE_QUESTIONS,
    durationMinutes: 40,
    maxScore: 100,
    passingScore: 80,
  },
  {
    id: 'tryout-hotel-sim-1',
    examKind: 'ssw-hotel',
    shortLabel: 'Simulasi SSW Hotel 1',
    title: 'Simulasi Ujian SSW Perhotelan 1 — Tingkat Dasar / 特定技能1号 (Hari 18–19 · 36 Soal)',
    focusDescription:
      'Simulasi Prometric CBT resmi tingkat Tokutei Ginou 1: 36 soal (30 学科/Teori + 6 実技/Praktik & Visual), masing-masing 3 opsi pilihan, waktu 60 menit, lulus jika ≥ 65% di tiap bagian (min. 20/30 Teori & 4/6 Praktik).',
    questions: TRYOUT_HOTEL_SIM1_QUESTIONS,
    durationMinutes: 60,
    maxScore: 100,
    passingScore: 65,
  },
  {
    id: 'tryout-hotel-sim-2',
    examKind: 'ssw-hotel',
    shortLabel: 'Simulasi SSW Hotel 2',
    title: 'Simulasi Ujian SSW Perhotelan 2 — Lanjutan & Manajemen / 特定技能2号 (Hari 20–21 · 70 Soal)',
    focusDescription:
      'Simulasi Prometric CBT resmi tingkat Tokutei Ginou 2: 70 soal (50 学科/Teori + 20 実技/Praktik, Kasus & Hitungan KPI), masing-masing 4 opsi pilihan, waktu 60 menit, lulus jika ≥ 65% di tiap bagian (min. 33/50 Teori & 13/20 Praktik).',
    questions: TRYOUT_HOTEL_SIM2_QUESTIONS,
    durationMinutes: 60,
    maxScore: 100,
    passingScore: 65,
  },
];

export const ALL_SIMULATION_EXAMS: TryoutExamConfig[] = [
  ...TRYOUT_EXAMS,
  ...POLA_KALIMAT_EXAMS,
  ...SSW_HOTEL_EXAMS,
];

export function isTryoutSession(s: SessionRecord): boolean {
  return (
    s.mode === 'tryout-jft-1' ||
    s.mode === 'tryout-jft-2' ||
    s.mode === 'tryout-jft-3' ||
    s.mode === 'tryout-jft-4' ||
    s.mode === 'tryout-jft-5'
  );
}

