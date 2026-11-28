import { SessionRecord, TryoutQuestion } from '../types/study';
import { TRYOUT_JFT1_QUESTIONS } from './tryoutJft1Data';
import { TRYOUT_JFT2_QUESTIONS } from './tryoutJft2Data';
import { TRYOUT_JFT3_QUESTIONS } from './tryoutJft3Data';
import { TRYOUT_JFT4_QUESTIONS } from './tryoutJft4Data';
import { TRYOUT_JFT5_QUESTIONS } from './tryoutJft5Data';

export interface TryoutExamConfig {
  id:
    | 'tryout-jft-1'
    | 'tryout-jft-2'
    | 'tryout-jft-3'
    | 'tryout-jft-4'
    | 'tryout-jft-5';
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

export function isTryoutSession(s: SessionRecord): boolean {
  return (
    s.mode === 'tryout-jft-1' ||
    s.mode === 'tryout-jft-2' ||
    s.mode === 'tryout-jft-3' ||
    s.mode === 'tryout-jft-4' ||
    s.mode === 'tryout-jft-5'
  );
}
