import { SessionRecord, TryoutQuestion } from '../types/study';
import { TRYOUT_JFT1_QUESTIONS } from './tryoutJft1Data';
import { TRYOUT_JFT2_QUESTIONS } from './tryoutJft2Data';
import { TRYOUT_JFT3_QUESTIONS } from './tryoutJft3Data';
import { TRYOUT_JFT4_QUESTIONS } from './tryoutJft4Data';
import { TRYOUT_JFT5_QUESTIONS } from './tryoutJft5Data';
import { TRYOUT_N3_SKM_QUESTIONS } from './tryoutN3SkmData';
import { TRYOUT_N4_LATIHAN_QUESTIONS } from './tryoutN4LatihanData';
import { TRYOUT_POLA_KALIMAT_QUESTIONS } from './tryoutPolaKalimatData';

export interface TryoutExamConfig {
  id:
    | 'tryout-jft-1'
    | 'tryout-jft-2'
    | 'tryout-jft-3'
    | 'tryout-jft-4'
    | 'tryout-jft-5'
    | 'tryout-pola-kalimat-1'
    | 'tryout-n3-skm-1'
    | 'tryout-n4-latihan-1';
  examKind?: 'jft-cbt' | 'grammar-pattern';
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

export const ALL_SIMULATION_EXAMS: TryoutExamConfig[] = [
  ...TRYOUT_EXAMS,
  ...POLA_KALIMAT_EXAMS,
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
