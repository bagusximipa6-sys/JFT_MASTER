export interface MinnaChapterMeta {
  chapter: number;
  book: 1 | 2;
  title: string;
  jlptEquiv: 'N5 / A1' | 'N4 / A2';
}

export const MINNA_CHAPTERS_META: MinnaChapterMeta[] = [
  // Minna no Nihongo I (Bab 1-25)
  { chapter: 1, book: 1, title: 'Perkenalan Diri & Kalimat Nominal (〜は〜です)', jlptEquiv: 'N5 / A1' },
  { chapter: 2, book: 1, title: 'Kata Tunjuk Benda (これ・それ・あれ / この・その・あの)', jlptEquiv: 'N5 / A1' },
  { chapter: 3, book: 1, title: 'Kata Tunjuk Tempat & Harga (ここ・そこ・あそこ)', jlptEquiv: 'N5 / A1' },
  { chapter: 4, book: 1, title: 'Jam, Hari & Kata Kerja Dasar (〜ます・〜ました)', jlptEquiv: 'N5 / A1' },
  { chapter: 5, book: 1, title: 'Perpindahan, Transportasi & Tanggal (へ・で・と・に)', jlptEquiv: 'N5 / A1' },
  { chapter: 6, book: 1, title: 'Objek Tindakan, Tempat Aksi & Ajakan (を・で・ませんか)', jlptEquiv: 'N5 / A1' },
  { chapter: 7, book: 1, title: 'Alat, Bahasa & Memberi/Menerima Dasar (で・あげます・もらいます)', jlptEquiv: 'N5 / A1' },
  { chapter: 8, book: 1, title: 'Kata Sifat-い & Kata Sifat-な Dasar', jlptEquiv: 'N5 / A1' },
  { chapter: 9, book: 1, title: 'Kesukaan, Kemahiran & Alasan (好き・上手・わかります・から)', jlptEquiv: 'N5 / A1' },
  { chapter: 10, book: 1, title: 'Keberadaan Benda & Makhluk Hidup (あります・います・posisi)', jlptEquiv: 'N5 / A1' },
  { chapter: 11, book: 1, title: 'Kata Bantu Bilangan, Durasi & Frekuensi', jlptEquiv: 'N5 / A1' },
  { chapter: 12, book: 1, title: 'Lampau Kata Sifat & Perbandingan (より〜のほうが・一番)', jlptEquiv: 'N5 / A1' },
  { chapter: 13, book: 1, title: 'Keinginan & Tujuan Pergi (〜がほしい・〜たい・〜へ行きます)', jlptEquiv: 'N5 / A1' },
  { chapter: 14, book: 1, title: 'Bentuk て, Permintaan & Sedang Berlangsung (〜てください・〜ています)', jlptEquiv: 'N5 / A1' },
  { chapter: 15, book: 1, title: 'Izin, Larangan & Keadaan Menetap (〜てもいい・〜てはいけません)', jlptEquiv: 'N5 / A1' },
  { chapter: 16, book: 1, title: 'Rangkaian Aksi & Sambung Kata Sifat (Vて、Vて・くて・で)', jlptEquiv: 'N5 / A1' },
  { chapter: 17, book: 1, title: 'Bentuk ない, Larangan Halus & Kewajiban (〜ないで・〜なければなりません)', jlptEquiv: 'N5 / A1' },
  { chapter: 18, book: 1, title: 'Bentuk Kamus, Kemampuan, Hobi & Sebelum (ことができます・まえに)', jlptEquiv: 'N5 / A1' },
  { chapter: 19, book: 1, title: 'Bentuk た, Pengalaman, Contoh & Perubahan (〜たことがある・〜たり〜たり)', jlptEquiv: 'N5 / A1' },
  { chapter: 20, book: 1, title: 'Ragam Biasa / Kasual (普通形)', jlptEquiv: 'N5 / A1' },
  { chapter: 21, book: 1, title: 'Pendapat, Kutipan & Konfirmasi (〜と思います・〜と言いました)', jlptEquiv: 'N5 / A1' },
  { chapter: 22, book: 1, title: 'Modifikasi Kata Benda oleh Kalimat (普通形 + 名詞)', jlptEquiv: 'N5 / A1' },
  { chapter: 23, book: 1, title: 'Waktu (〜とき) & Konsekuensi Otomatis (〜と)', jlptEquiv: 'N5 / A1' },
  { chapter: 24, book: 1, title: 'Memberi & Menerima Bantuan (〜てあげます・もらいます・くれます)', jlptEquiv: 'N5 / A1' },
  { chapter: 25, book: 1, title: 'Pengandaian & Konsesif (〜たら・〜ても)', jlptEquiv: 'N5 / A1' },

  // Minna no Nihongo II (Bab 26-50)
  { chapter: 26, book: 2, title: 'Penjelasan Alasan & Permintaan Halus (〜んです・〜ていただけませんか)', jlptEquiv: 'N4 / A2' },
  { chapter: 27, book: 2, title: 'Kata Kerja Potensial (可能形) & Pembatas しか〜ない', jlptEquiv: 'N4 / A2' },
  { chapter: 28, book: 2, title: 'Aksi Bersamaan & Penambahan Alasan (〜ながら・〜し、〜し)', jlptEquiv: 'N4 / A2' },
  { chapter: 29, book: 2, title: 'Keadaan Hasil & Ketidaksengajaan/Tuntas (〜ています・〜てしまいます)', jlptEquiv: 'N4 / A2' },
  { chapter: 30, book: 2, title: 'Hasil Sengaja & Persiapan Sebelumnya (〜てあります・〜ておきます)', jlptEquiv: 'N4 / A2' },
  { chapter: 31, book: 2, title: 'Bentuk Maksud (意向形) & Rencana (〜ようと思います・つもり)', jlptEquiv: 'N4 / A2' },
  { chapter: 32, book: 2, title: 'Saran & Dugaan Kemungkinan (〜たほうがいい・〜かもしれません)', jlptEquiv: 'N4 / A2' },
  { chapter: 33, book: 2, title: 'Bentuk Perintah & Larangan Tegas (命令形・禁止形・〜と書いてある)', jlptEquiv: 'N4 / A2' },
  { chapter: 34, book: 2, title: 'Sesuai Contoh, Sesudah & Tanpa Melakukan (〜とおりに・あとで・ないで)', jlptEquiv: 'N4 / A2' },
  { chapter: 35, book: 2, title: 'Bentuk Syarat (〜ば) & Pengandaian Topik (〜なら)', jlptEquiv: 'N4 / A2' },
  { chapter: 36, book: 2, title: 'Tujuan & Perubahan Kebiasaan/Kemampuan (〜ように・〜ようになります)', jlptEquiv: 'N4 / A2' },
  { chapter: 37, book: 2, title: 'Kalimat Pasif (受身形 〜られます)', jlptEquiv: 'N4 / A2' },
  { chapter: 38, book: 2, title: 'Nominalisasi Kata Kerja (〜のは・〜のが・〜のを)', jlptEquiv: 'N4 / A2' },
  { chapter: 39, book: 2, title: 'Penyebab Emosi/Kejadian & Alasan Halus (〜て・〜ので)', jlptEquiv: 'N4 / A2' },
  { chapter: 40, book: 2, title: 'Kalimat Tanya Tersemat & Mencoba (〜かどうか・疑問詞〜か・〜てみる)', jlptEquiv: 'N4 / A2' },
  { chapter: 41, book: 2, title: 'Memberi & Menerima Sopan/Merendah (いただきます・くださいます)', jlptEquiv: 'N4 / A2' },
  { chapter: 42, book: 2, title: 'Tujuan & Kegunaan/Biaya (〜ために・〜のに)', jlptEquiv: 'N4 / A2' },
  { chapter: 43, book: 2, title: 'Tampak/Kelihatannya (〜そうです) & Pergerakan Baru Saja (〜てきます)', jlptEquiv: 'N4 / A2' },
  { chapter: 44, book: 2, title: 'Berlebihan (〜すぎる), Mudah/Sulit (〜やすい/にくい) & Perubahan', jlptEquiv: 'N4 / A2' },
  { chapter: 45, book: 2, title: 'Situasi Pengandaian (〜場合は) & Kekecewaan (〜のに)', jlptEquiv: 'N4 / A2' },
  { chapter: 46, book: 2, title: 'Saat Ini/Baru Saja/Pasti (〜ところです・〜たばかり・〜はずです)', jlptEquiv: 'N4 / A2' },
  { chapter: 47, book: 2, title: 'Kabar Angin (〜そうです) & Dugaan Berdasarkan Bukti (〜ようです)', jlptEquiv: 'N4 / A2' },
  { chapter: 48, book: 2, title: 'Kalimat Kausatif (使役形 〜させます) & Memohon Izin', jlptEquiv: 'N4 / A2' },
  { chapter: 49, book: 2, title: 'Bahasa Hormat / Sonkeigo (尊敬語: お〜になります・お〜ください)', jlptEquiv: 'N4 / A2' },
  { chapter: 50, book: 2, title: 'Bahasa Merendah / Kenjougo (謙譲語: お〜します・まいります・おります)', jlptEquiv: 'N4 / A2' },
];

export const OPTIMAL_PRACTICE_GUIDE = [
  {
    type: 'Latihan harian (per sesi 3)',
    frequency: 'Senin–Kamis',
    count: '15–25 soal per seksi',
    detail: 'Fase Minna: pola jatuh tempo. Fase N3: soal bergaya ujian Shin Kanzen Master N3 (materi dipelajari di Chuukyuu Sesi 1).',
  },
  {
    type: 'Tes bab (fase Minna & Chuukyuu)',
    frequency: 'Tiap akhir bab / blok',
    count: '20–30 soal',
    detail: 'Evaluasi penguasaan pola per blok Minna (Bab 1–50) maupun Chuukyuu 24 Bab (Bab 1–24).',
  },
  {
    type: 'Tes seksi (fase N4/N3/N2)',
    frequency: 'Sabtu',
    count: '1 seksi penuh, bergantian tiap pekan',
    detail: 'Rotasi mingguan: SKM N3 Bunpou (Pilih + Bintang ★), Bacaan Konteks Chuukyuu, Moji/Goi, & Choukai.',
  },
  {
    type: 'Mock test lengkap',
    frequency: 'Tiap 4 pekan',
    count: '50 soal (60 menit)',
    detail: 'Simulasi penuh (Minna 1 50 Soal, Gabungan Chuukyuu & SKM N3 50 Soal, atau Tryout JFT A2 CBT).',
  },
];

export interface ChuukyuuChapterMeta {
  chapter: number;
  title: string;
  skmUnit: string;
  sharedFocus: boolean;
}

export const CHUUKYUU_CHAPTERS_META: ChuukyuuChapterMeta[] = [
  { chapter: 1, title: 'Waktu Berlangsung & Kebiasaan (〜うちに・たびに)', skmUnit: 'SKM N3 §1 Waktu & Frekuensi', sharedFocus: true },
  { chapter: 2, title: 'Seketika & Prasyarat Urutan (〜たとたん・てからでないと)', skmUnit: 'SKM N3 §1 Urutan Segera', sharedFocus: true },
  { chapter: 3, title: 'Momen Resmi & Nyaris Terjadi (〜際・ところだった)', skmUnit: 'SKM N3 §1 Momen & Aspek', sharedFocus: true },
  { chapter: 4, title: 'Titik Awal Sadar & Akibat Menyesal (〜てはじめて・ばかりに)', skmUnit: 'SKM N3 §2 Titik Awal & Sebab', sharedFocus: true },
  { chapter: 5, title: 'Sudut Pandang & Kontras Sikap (〜にとって・に対して)', skmUnit: 'SKM N3 §4 Sudut Pandang', sharedFocus: true },
  { chapter: 6, title: 'Peran, Posisi & Topik Pembahasan (〜として・について・に関して)', skmUnit: 'SKM N3 §4 Peran & Topik', sharedFocus: true },
  { chapter: 7, title: 'Alasan Pribadi & Pengaruh Baik/Buruk (〜ものだから・おかげで・せいで)', skmUnit: 'SKM N3 §3 Alasan & Akibat', sharedFocus: true },
  { chapter: 8, title: 'Kesimpulan Logis & Tidak Mungkin Dilakukan (〜わけだ・わけにはいかない)', skmUnit: 'SKM N3 §6 Penjelasan わけ', sharedFocus: true },
  { chapter: 9, title: 'Keyakinan Tidak Mungkin & Tidak Perlu (〜わけがない・ことはない)', skmUnit: 'SKM N3 §6 Keyakinan Negatif', sharedFocus: true },
  { chapter: 10, title: 'Pertentangan & Kekesalan Sikap (〜ながら（も）・くせに)', skmUnit: 'SKM N3 §3 Pertentangan', sharedFocus: true },
  { chapter: 11, title: 'Syarat Minimal & Konsesif Pengandaian (〜さえ〜ば・にしても・としても)', skmUnit: 'SKM N3 §3 Syarat & Konsesi', sharedFocus: true },
  { chapter: 12, title: 'Perbedaan Kondisi & Tidak Selalu (〜によって・とは限らない)', skmUnit: 'SKM N3 §4 Variasi & Batasan', sharedFocus: true },
  { chapter: 13, title: 'Tidak Hanya A tapi Juga B (〜だけでなく・ばかりでなく・はもちろん)', skmUnit: 'SKM N3 §5 Penambahan', sharedFocus: true },
  { chapter: 14, title: 'Dugaan Wajar & Kemiripan Sifat (〜らしい・っぽい)', skmUnit: 'SKM N3 §6 Kemiripan & Kesan', sharedFocus: true },
  { chapter: 15, title: 'Kecenderungan & Batas Tuntas (〜ぎみ・がち・きる)', skmUnit: 'SKM N3 §5 Kecenderungan', sharedFocus: true },
  { chapter: 16, title: 'Upaya Pembiasaan & Keputusan Sistem (〜ようにしている・ことになる)', skmUnit: 'SKM N3 §2 Aturan & Kebiasaan', sharedFocus: true },
  { chapter: 17, title: 'Kewajiban Moral & Saran Kuat (〜べきだ・べきではない)', skmUnit: 'SKM N3 §6 Saran & Kewajiban', sharedFocus: true },
  { chapter: 18, title: 'Perubahan Berkelanjutan Masa Depan & Lalu (〜ていく・てくる)', skmUnit: 'SKM N3 §1 Arah Perubahan', sharedFocus: true },
  { chapter: 19, title: 'Tindakan Setengah Jalan & Penyesalan Tuntas (〜かける・てしまう)', skmUnit: 'SKM N3 §1 Aspek Tindakan', sharedFocus: true },
  { chapter: 20, title: 'Keigo Bisnis & Permohonan Izin Sopan (〜ていただく・させていただく)', skmUnit: 'SKM N3 §7 Keigo Lanjutan', sharedFocus: true },
  { chapter: 21, title: 'Kausatif-Pasif & Bantuan Diterima (〜させられる・てもらえる)', skmUnit: 'SKM N3 §7 Diatesis Kerja', sharedFocus: true },
  { chapter: 22, title: 'Korelasi Makin–Makin & Perumpamaan Tingkat (〜ば〜ほど・くらい)', skmUnit: 'SKM N3 §5 Tingkatan & Korelasi', sharedFocus: true },
  { chapter: 23, title: 'Kutipan Tidak Langsung & Penamaan Umum (〜ということだ・と呼ばれる)', skmUnit: 'SKM N3 §6 Kutipan Resmi', sharedFocus: true },
  { chapter: 24, title: 'Dasar Penarikan Kesimpulan & Harapan (〜ことから・てほしい)', skmUnit: 'SKM N3 §4 Kesimpulan & Harapan', sharedFocus: true },
];

export const CHUUKYUU_SKM_WORKFLOW = [
  {
    step: 'Sesi 1 · Chuukyuu (Bab 1–24)',
    role: 'Pelajari Materi & Konteks Bacaan',
    detail: 'Pahami pembentukan pola, nuansa antarungkapan mirip, dan bacaan konteks N3 langsung di tiap bab Chuukyuu.',
  },
  {
    step: 'Sesi 3 & Tes Sabtu · Shin Kanzen Master N3',
    role: 'Latihan Soal Bergaya Ujian JLPT N3',
    detail: 'Latih ketajaman ujian lewat soal pilihan tata bahasa (Mondai 1), susun kalimat bintang ★ (Mondai 2), dan wacana (Mondai 3).',
  },
  {
    step: 'Aturan Anti-Duplikasi (Efisiensi)',
    role: 'Jangan Pelajari Dua Kali Penuh',
    detail: 'Pola yang sama di kedua buku ditandai "Sudah di Chuukyuu → Langsung Soal SKM". Cukup kuasai teorinya sekali di Chuukyuu, lalu langsung eksekusi soal di SKM N3.',
  },
];

