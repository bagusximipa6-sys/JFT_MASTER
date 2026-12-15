import { TryoutQuestion } from '../types/study';

const TOPIC_MOJI_1 = 'Mondai 1 (Moji) · Bacaan Kanji ke Hiragana';
const TOPIC_MOJI_2 = 'Mondai 2 (Moji) · Pilih Kanji dari Hiragana';
const TOPIC_BUNPO_1 = 'Mondai 1 (Bunpo) · Tata Bahasa & Percakapan';

export const TRYOUT_N4_LATIHAN_QUESTIONS: TryoutQuestion[] = [
  // =========================================================================
  // 言語知識（文字・語彙）もんだい１ — KANJI KE HIRAGANA (8 SOAL)
  // =========================================================================
  {
    id: 'n4_lat_m1_1',
    section: 'Script & Vocabulary',
    topicLabel: TOPIC_MOJI_1,
    questionType: 'kanji-reading',
    promptInstruction:
      'Pilih cara baca hiragana yang paling tepat (1, 2, 3, atau 4) untuk kata yang digarisbawahi.',
    stemJp: 'くつに　【石】が　入って　いました。',
    highlightTerm: '石',
    options: [
      { label: '1', jp: 'いし', en: 'batu / kerikil' },
      { label: '2', jp: 'すな', en: 'pasir (砂)' },
      { label: '3', jp: 'くさ', en: 'rumput (草)' },
      { label: '4', jp: 'えだ', en: 'ranting (枝)' },
    ],
    correctIndex: 0,
    explanation:
      'Kanji 「石」 dibaca いし (batu/kerikil): 「くつに石が入っていました」 = Ada batu kecil masuk ke dalam sepatu.',
    takeaway: '石 (いし) = batu, 砂 (すな) = pasir, 草 (くさ) = rumput.',
  },
  {
    id: 'n4_lat_m1_2',
    section: 'Script & Vocabulary',
    topicLabel: TOPIC_MOJI_1,
    questionType: 'kanji-reading',
    promptInstruction:
      'Pilih cara baca hiragana yang paling tepat (1, 2, 3, atau 4) untuk kata yang digarisbawahi.',
    stemJp: 'にほんで　いろいろな　【経験】を　しました。',
    highlightTerm: '経験',
    options: [
      { label: '1', jp: 'けいけん', en: 'pengalaman' },
      { label: '2', jp: 'けいげん', en: 'pengurangan (軽減)' },
      { label: '3', jp: 'けけん', en: 'bacaan salah (vokal pendek)' },
      { label: '4', jp: 'けげん', en: 'heran / curiga' },
    ],
    correctIndex: 0,
    explanation:
      '「経験」 dibaca けいけん (bukan けいげん dan memakai bunyi panjang けい) yang berarti pengalaman.',
    takeaway: '経験 (けいけん) = pengalaman.',
  },
  {
    id: 'n4_lat_m1_3',
    section: 'Script & Vocabulary',
    topicLabel: TOPIC_MOJI_1,
    questionType: 'kanji-reading',
    promptInstruction:
      'Pilih cara baca hiragana yang paling tepat (1, 2, 3, atau 4) untuk kata yang digarisbawahi.',
    stemJp: '【店員】に　トイレが　どこに　あるか　聞きました。',
    highlightTerm: '店員',
    options: [
      { label: '1', jp: 'てにん', en: 'kurang ん' },
      { label: '2', jp: 'てんにん', en: 'bacaan salah' },
      { label: '3', jp: 'ていん', en: 'kurang ん' },
      { label: '4', jp: 'てんいん', en: 'pegawai / pelayan toko' },
    ],
    correctIndex: 3,
    explanation:
      '「店」 dibaca てん dan 「員」 dibaca いん, sehingga 「店員」 dibaca てんいん (pelayan toko).',
    takeaway: '店員 (てんいん) = pelayan toko, 駅員 (えきいん) = petugas stasiun.',
  },
  {
    id: 'n4_lat_m1_4',
    section: 'Script & Vocabulary',
    topicLabel: TOPIC_MOJI_1,
    questionType: 'kanji-reading',
    promptInstruction:
      'Pilih cara baca hiragana yang paling tepat (1, 2, 3, atau 4) untuk kata yang digarisbawahi.',
    stemJp: 'きょうは　【食堂】が　こんで　いました。',
    highlightTerm: '食堂',
    options: [
      { label: '1', jp: 'しゅくど', en: 'vokal salah' },
      { label: '2', jp: 'しょくどう', en: 'kantin / ruang makan' },
      { label: '3', jp: 'しょくど', en: 'kurang う panjang' },
      { label: '4', jp: 'しゅくどう', en: 'bukan しゅく' },
    ],
    correctIndex: 1,
    explanation:
      '「食堂」 dibaca しょくどう (kantin/ruang makan) dengan vokal panjang どう di akhir.',
    takeaway: '食堂 (しょくどう) = kantin, 食事 (しょくじ) = makan bersama.',
  },
  {
    id: 'n4_lat_m1_5',
    section: 'Script & Vocabulary',
    topicLabel: TOPIC_MOJI_1,
    questionType: 'kanji-reading',
    promptInstruction:
      'Pilih cara baca hiragana yang paling tepat (1, 2, 3, atau 4) untuk kata yang digarisbawahi.',
    stemJp: 'この　まどから　【港】が　見えます。',
    highlightTerm: '港',
    options: [
      { label: '1', jp: 'うみ', en: 'laut (海)' },
      { label: '2', jp: 'みなと', en: 'pelabuhan (港)' },
      { label: '3', jp: 'みずうみ', en: 'danau (湖)' },
      { label: '4', jp: 'いけ', en: 'kolam (池)' },
    ],
    correctIndex: 1,
    explanation:
      'Kanji 「港」 ketika berdiri sendiri dibaca みなと yang berarti pelabuhan (Onyomi: こう, seperti pada 空港 くうこう = bandara).',
    takeaway: '港 (みなと) = pelabuhan; bedakan dengan 海 (うみ = laut) dan 湖 (みずうみ = danau).',
  },
  {
    id: 'n4_lat_m1_6',
    section: 'Script & Vocabulary',
    topicLabel: TOPIC_MOJI_1,
    questionType: 'kanji-reading',
    promptInstruction:
      'Pilih cara baca hiragana yang paling tepat (1, 2, 3, atau 4) untuk kata yang digarisbawahi.',
    stemJp: 'この　【小説】は　おもしろかったです。',
    highlightTerm: '小説',
    options: [
      { label: '1', jp: 'しょせつ', en: 'vokal pendek salah' },
      { label: '2', jp: 'しょぜつ', en: 'vokal & dakuten salah' },
      { label: '3', jp: 'しょうせつ', en: 'novel / cerita fiksi' },
      { label: '4', jp: 'しょうぜつ', en: 'tidak pakai dakuten ぜ' },
    ],
    correctIndex: 2,
    explanation:
      '「小」 dibaca しょう (panjang) dan 「説」 dibaca せつ (tanpa dakuten), menjadi しょうせつ (novel).',
    takeaway: '小説 (しょうせつ) = novel.',
  },
  {
    id: 'n4_lat_m1_7',
    section: 'Script & Vocabulary',
    topicLabel: TOPIC_MOJI_1,
    questionType: 'kanji-reading',
    promptInstruction:
      'Pilih cara baca hiragana yang paling tepat (1, 2, 3, atau 4) untuk kata yang digarisbawahi.',
    stemJp: 'まいばん　【日記】を　書いて　います。',
    highlightTerm: '日記',
    options: [
      { label: '1', jp: 'にっき', en: 'buku harian (diary)' },
      { label: '2', jp: 'にちき', en: 'tidak mengalami sokuon' },
      { label: '3', jp: 'にっきい', en: 'kelebihan い panjang' },
      { label: '4', jp: 'にちきい', en: 'bacaan salah' },
    ],
    correctIndex: 0,
    explanation:
      '「日」 (にち) bertemu 「記」 (き) mengalami peluluhan bunyi menjadi にっき (buku harian).',
    takeaway: '日記 (にっき) = buku harian.',
  },
  {
    id: 'n4_lat_m1_8',
    section: 'Script & Vocabulary',
    topicLabel: TOPIC_MOJI_1,
    questionType: 'kanji-reading',
    promptInstruction:
      'Pilih cara baca hiragana yang paling tepat (1, 2, 3, atau 4) untuk kata yang digarisbawahi.',
    stemJp: '【夕方】、雨が　ふりました。',
    highlightTerm: '夕方',
    options: [
      { label: '1', jp: 'ゆうほう', en: 'bacaan 方 salah' },
      { label: '2', jp: 'ゆうがた', en: 'sore menjelang malam' },
      { label: '3', jp: 'ゆほう', en: 'kurang う panjang' },
      { label: '4', jp: 'ゆがた', en: 'kurang う panjang' },
    ],
    correctIndex: 1,
    explanation:
      '「夕方」 dibaca ゆうがた (sore menjelang malam), dengan ゆう (vokal panjang) + がた.',
    takeaway: '夕方 (ゆうがた) = sore hari.',
  },

  // =========================================================================
  // 言語知識（文字・語彙）もんだい２ — HIRAGANA KE KANJI (6 SOAL)
  // =========================================================================
  {
    id: 'n4_lat_m2_10',
    section: 'Script & Vocabulary',
    topicLabel: TOPIC_MOJI_2,
    questionType: 'context-vocab',
    promptInstruction:
      'Pilih penulisan kanji yang paling tepat (1, 2, 3, atau 4) untuk kata yang digarisbawahi.',
    stemJp: 'すずきさんは　【あおい】　シャツを　きて　います。',
    highlightTerm: 'あおい',
    options: [
      { label: '1', jp: '青い', en: 'biru (あおい)' },
      { label: '2', jp: '黒い', en: 'hitam (くろい)' },
      { label: '3', jp: '赤い', en: 'merah (あかい)' },
      { label: '4', jp: '白い', en: 'putih (しろい)' },
    ],
    correctIndex: 0,
    explanation:
      '「あおい」 (biru) ditulis dengan kanji 青い. 黒い = くろい (hitam), 赤い = あかい (merah), 白い = しろい (putih).',
    takeaway: '青い (あおい) = biru.',
  },
  {
    id: 'n4_lat_m2_11',
    section: 'Script & Vocabulary',
    topicLabel: TOPIC_MOJI_2,
    questionType: 'context-vocab',
    promptInstruction:
      'Pilih penulisan kanji yang paling tepat (1, 2, 3, atau 4) untuk kata yang digarisbawahi.',
    stemJp: 'かいぎの　【ばしょ】を　おしえて　ください。',
    highlightTerm: 'ばしょ',
    options: [
      { label: '1', jp: '揚戸', en: 'bukan radikal 土 / 所' },
      { label: '2', jp: '場戸', en: 'huruf kedua salah (戸 bukan 所)' },
      { label: '3', jp: '揚所', en: 'huruf pertama pakai 扌 (揚), salah' },
      { label: '4', jp: '場所', en: 'tempat (ばしょ)' },
    ],
    correctIndex: 3,
    explanation:
      '「ばしょ」 (tempat) ditulis 「場所」: huruf pertama 「場」 memakai radikal tanah (土), dan huruf kedua 「所」 (戸 + 斤). Jangan tertukar dengan 「揚」 (radikal tangan 扌).',
    takeaway: '場所 (ばしょ) = tempat/lokasi (radikal 土 pada 場).',
  },
  {
    id: 'n4_lat_m2_12',
    section: 'Script & Vocabulary',
    topicLabel: TOPIC_MOJI_2,
    questionType: 'context-vocab',
    promptInstruction:
      'Pilih penulisan kanji yang paling tepat (1, 2, 3, atau 4) untuk kata yang digarisbawahi.',
    stemJp: 'わたしの　いえは　えきから　【あるいて】　5分です。',
    highlightTerm: 'あるいて',
    options: [
      { label: '1', jp: '徒いて', en: 'kanji salah' },
      { label: '2', jp: '走いて', en: '走 = はしる (berlari)' },
      { label: '3', jp: '渉いて', en: 'kanji salah' },
      { label: '4', jp: '歩いて', en: 'berjalan kaki (あるいて)' },
    ],
    correctIndex: 3,
    explanation:
      '「あるいて」 (berjalan kaki, dari 歩く) ditulis 「歩いて」 (止 di atas 少). Jangan tertukar dengan 「走」 (berlari).',
    takeaway: '歩く / 歩いて (あるいて) = berjalan kaki.',
  },
  {
    id: 'n4_lat_m2_13',
    section: 'Script & Vocabulary',
    topicLabel: TOPIC_MOJI_2,
    questionType: 'context-vocab',
    promptInstruction:
      'Pilih penulisan kanji yang paling tepat (1, 2, 3, atau 4) untuk kata yang digarisbawahi.',
    stemJp: 'ちかてつが　できて　【べんり】に　なりました。',
    highlightTerm: 'べんり',
    options: [
      { label: '1', jp: '便利', en: 'praktis / nyaman (べんり)' },
      { label: '2', jp: '便理', en: 'huruf kedua salah (理 bukan 利)' },
      { label: '3', jp: '使理', en: 'kedua kanji salah' },
      { label: '4', jp: '使利', en: 'huruf pertama salah (使 bukan 便)' },
    ],
    correctIndex: 0,
    explanation:
      '「べんり」 (praktis/mudah diakses) ditulis 「便利」: 「便」 (亻 + 更) dan 「利」 (禾 + 刂). Jangan tertukar dengan 「理」 atau 「使」.',
    takeaway: '便利 (べんり) = praktis.',
  },
  {
    id: 'n4_lat_m2_14',
    section: 'Script & Vocabulary',
    topicLabel: TOPIC_MOJI_2,
    questionType: 'context-vocab',
    promptInstruction:
      'Pilih penulisan kanji yang paling tepat (1, 2, 3, atau 4) untuk kata yang digarisbawahi.',
    stemJp: 'とても　【ねむかった】ので、コーヒーを　飲みました。',
    highlightTerm: 'ねむかった',
    options: [
      { label: '1', jp: '眼むかった', en: 'kanji salah & kelebihan む' },
      { label: '2', jp: '眼かった', en: '眼 = め/がん (mata), bukan 眠' },
      { label: '3', jp: '眠むかった', en: 'kelebihan okurigana む' },
      { label: '4', jp: '眠かった', en: 'mengantuk (ねむかった)' },
    ],
    correctIndex: 3,
    explanation:
      'Kata dasar 「眠い (ねむい)」 hanya memakai okurigana い, sehingga bentuk lampaunya adalah 「眠かった」 (tanpa huruf む di luar kanji). 「眠」 terdiri dari 目 + 民.',
    takeaway: '眠い → 眠かった (ねむかった) = sangat mengantuk (tanpa む setelah 眠).',
  },
  {
    id: 'n4_lat_m2_15',
    section: 'Script & Vocabulary',
    topicLabel: TOPIC_MOJI_2,
    questionType: 'context-vocab',
    promptInstruction:
      'Pilih penulisan kanji yang paling tepat (1, 2, 3, atau 4) untuk kata yang digarisbawahi.',
    stemJp: 'きょうは　【ゆき】が　ふって　います。',
    highlightTerm: 'ゆき',
    options: [
      { label: '1', jp: '雪', en: 'salju (ゆき)' },
      { label: '2', jp: '電', en: 'listrik (でん)' },
      { label: '3', jp: '雷', en: 'petir (かみなり)' },
      { label: '4', jp: '雲', en: 'awan (くも)' },
    ],
    correctIndex: 0,
    explanation:
      '「ゆき」 (salju) ditulis 「雪」 (雨 di atas ヨ). Pilihan lain sama-sama ber-radikal 雨 tetapi artinya berbeda: 電 (listrik), 雷 (petir), 雲 (awan).',
    takeaway: '雪 (ゆき) = salju; kelompok radikal 雨: 雲 (awan), 雷 (petir), 電 (listrik).',
  },

  // =========================================================================
  // 言語知識（文法）もんだい１ — TATA BAHASA & PERCAKAPAN (13 SOAL)
  // =========================================================================
  {
    id: 'n4_lat_g1',
    section: 'Conversation & Expression',
    topicLabel: TOPIC_BUNPO_1,
    questionType: 'grammar-pattern',
    promptInstruction:
      'Pilih partikel atau bentuk kata yang paling tepat (1, 2, 3, atau 4) untuk mengisi bagian（　）.',
    stemJp: 'わたしの　父は　中国語も　英語（　）　話せます。',
    stemReading: 'わたしの ちちは ちゅうごくごも えいご（　）はなせます。',
    options: [
      { label: '1', jp: 'を', en: 'objek tunggal' },
      { label: '2', jp: 'で', en: 'alat / cara' },
      { label: '3', jp: 'も', en: 'juga (〜も〜も)' },
      { label: '4', jp: 'が', en: 'subjek / objek kemampuan' },
    ],
    correctIndex: 2,
    explanation:
      'Untuk menyatakan dua hal sekaligus ("baik bahasa Mandarin maupun bahasa Inggris bisa bicara"), gunakan pasangan partikel 「〜も〜も」.',
    takeaway: 'Pola sejajar ganda: Aも Bも (baik A maupun B).',
  },
  {
    id: 'n4_lat_g2',
    section: 'Conversation & Expression',
    topicLabel: TOPIC_BUNPO_1,
    questionType: 'grammar-pattern',
    promptInstruction:
      'Pilih partikel atau bentuk kata yang paling tepat (1, 2, 3, atau 4) untuk mengisi bagian（　）.',
    stemJp: 'これは　わたしが　米（　）　作った　パンです。',
    stemReading: 'これは わたしが こめ（　）つくった パンです。',
    options: [
      { label: '1', jp: 'に', en: 'arah / tujuan' },
      { label: '2', jp: 'の', en: 'kepemilikan' },
      { label: '3', jp: 'や', en: 'dan lain-lain' },
      { label: '4', jp: 'で', en: 'bahan pembuatan (〜で作る)' },
    ],
    correctIndex: 3,
    explanation:
      'Untuk menyatakan bahan pembuat suatu benda/makanan («roti yang dibuat dengan beras»), partikel yang tepat di antara pilihan ini adalah 「で」 (Nで 作る).',
    takeaway: 'Bahan pembuat benda/masakan = [Bahan] + で + 作ります.',
  },
  {
    id: 'n4_lat_g3',
    section: 'Conversation & Expression',
    topicLabel: TOPIC_BUNPO_1,
    questionType: 'grammar-pattern',
    promptInstruction:
      'Pilih partikel atau bentuk kata yang paling tepat (1, 2, 3, atau 4) untuk mengisi bagian（　）.',
    stemJp: '男の子の　顔は　父親より　母親（　）　にると　いう　話を　聞いた。',
    stemReading: 'おとこのこの かおは ちちおやより ははおや（　）にると いう はなしを きいた。',
    options: [
      { label: '1', jp: 'に', en: 'objek perbandingan "mirip dengan"' },
      { label: '2', jp: 'へ', en: 'arah tujuan' },
      { label: '3', jp: 'も', en: 'juga' },
      { label: '4', jp: 'を', en: 'objek langsung' },
    ],
    correctIndex: 0,
    explanation:
      'Kata kerja 「似る (にる = mirip)」 selalu berpasangan dengan partikel 「に」: 「Aは Bに 似ている / 似る」 (A mirip dengan B).',
    takeaway: 'Pasangan tetap kata kerja: [Orang/Benda] + に + 似る/似ている (mirip dengan).',
  },
  {
    id: 'n4_lat_g4',
    section: 'Conversation & Expression',
    topicLabel: TOPIC_BUNPO_1,
    questionType: 'grammar-pattern',
    promptInstruction:
      'Pilih partikel atau bentuk kata yang paling tepat (1, 2, 3, atau 4) untuk mengisi bagian（　）.',
    stemJp: '妹は　おしゃべりだ。静かなのは、食事の　とき（　）だ。',
    stemReading: 'いもうとは おしゃべりだ。しずかなのは、しょくじの とき（　）だ。',
    options: [
      { label: '1', jp: 'しか', en: 'hanya (wajib diikuti bentuk negatif)' },
      { label: '2', jp: 'だけ', en: 'hanya / saja (kalimat positif)' },
      { label: '3', jp: 'は', en: 'topik' },
      { label: '4', jp: 'の', en: 'penjelas kata benda' },
    ],
    correctIndex: 1,
    explanation:
      'Akhir kalimatnya adalah bentuk positif 「〜だ」 (bukan negatif), jadi tidak boleh memakai 「しか」. Gunakan 「だけ」: "Adik perempuan cerewet. Saat ia diam hanyalah waktu makan saja."',
    takeaway: 'だけ + kalimat positif, sedangkan しか + kalimat negatif (ない/ません).',
  },
  {
    id: 'n4_lat_g5',
    section: 'Conversation & Expression',
    topicLabel: TOPIC_BUNPO_1,
    questionType: 'grammar-pattern',
    promptInstruction:
      'Pilih partikel atau bentuk kata yang paling tepat (1, 2, 3, atau 4) untuk mengisi bagian（　）.',
    stemJp: 'A「誕生日に　田中さんから　何を　もらったんですか。」\nB「田中さん（　）　腕時計を　もらいました。」',
    stemReading: 'A: たんじょうびに たなかさんから なにを もらったんですか。 B: たなかさん（　）うでどけいを もらいました。',
    options: [
      { label: '1', jp: 'からが', en: 'kombinasi tidak alami' },
      { label: '2', jp: 'からに', en: 'kombinasi salah' },
      { label: '3', jp: 'からで', en: 'alasan/sebab' },
      { label: '4', jp: 'からは', en: 'dari ... (penekanan/topik)' },
    ],
    correctIndex: 3,
    explanation:
      'Partikel 「から」 (dari Tanaka-san) dapat digabungkan dengan partikel topik/penegasan 「は」 menjadi 「からは」: "Dari Tanaka-san, saya mendapat jam tangan."',
    takeaway: 'Partikel gabungan yang alami: 〜からは (dari [orang]).',
  },
  {
    id: 'n4_lat_g6',
    section: 'Conversation & Expression',
    topicLabel: TOPIC_BUNPO_1,
    questionType: 'grammar-pattern',
    promptInstruction:
      'Pilih partikel atau bentuk kata yang paling tepat (1, 2, 3, atau 4) untuk mengisi bagian（　）.',
    stemJp:
      '（会社で）\nA「すみません、山田さんは　どこですか。」\nB「山田さんは　会議中ですが、会議は　11時半（　）　終わると　思いますよ。」',
    stemReading:
      '（かいしゃで） A: すみません、やまださんは どこですか。 B: やまださんは かいぎちゅうですが、かいぎは 11じはん（　）おわると おもいますよ。',
    options: [
      { label: '1', jp: 'までは', en: 'berkelanjutan sampai ...' },
      { label: '2', jp: 'までには', en: 'paling lambat / sebelum ...' },
      { label: '3', jp: 'までも', en: 'bahkan sampai ...' },
      { label: '4', jp: 'までにも', en: 'kombinasi tidak tepat di sini' },
    ],
    correctIndex: 1,
    explanation:
      '「終わる」 (selesai) adalah aksi titik waktu/batas selesai, bukan keadaan yang berlangsung terus. Karena itu gunakan batas waktu 「までに」 (+ は untuk penegasan): 「11時半までには終わる」 = paling lambat jam 11.30 akan selesai.',
    takeaway: 'まで = terus berlangsung hingga (durasi); までに = batas waktu paling lambat (deadline).',
  },
  {
    id: 'n4_lat_g7',
    section: 'Conversation & Expression',
    topicLabel: TOPIC_BUNPO_1,
    questionType: 'grammar-pattern',
    promptInstruction:
      'Pilih kata tanya atau ungkapan yang paling tepat (1, 2, 3, atau 4) untuk mengisi bagian（　）.',
    stemJp: '学生「先生、この　言葉は（　）意味ですか。」\n先生「『やさしい』と　いう　意味です。」',
    stemReading: 'がくせい: せんせい、この ことばは（　）いみですか。 せんせい: 『やさしい』と いう いみです。',
    options: [
      { label: '1', jp: 'どうやって', en: 'bagaimana caranya' },
      { label: '2', jp: 'どのぐらい', en: 'berapa lama / seberapa' },
      { label: '3', jp: 'どういう', en: 'yang bagaimana / apa maksudnya' },
      { label: '4', jp: 'どう', en: 'bagaimana (tak bisa langsung + kata benda)' },
    ],
    correctIndex: 2,
    explanation:
      'Di depan kata benda 「意味 (いみ = arti)」 harus memakai bentuk penjelas 「どういう」: 「どういう意味ですか」 = Apa artinya / Maksudnya bagaimana?',
    takeaway: 'どういう + Kata Benda (seperti どういう意味ですか = artinya apa?).',
  },
  {
    id: 'n4_lat_g8',
    section: 'Conversation & Expression',
    topicLabel: TOPIC_BUNPO_1,
    questionType: 'grammar-pattern',
    promptInstruction:
      'Pilih kata keterangan yang paling tepat (1, 2, 3, atau 4) untuk mengisi bagian（　）.',
    stemJp:
      'チャン「古川さん、この　じゅぎょうの　レポート、終わりましたか。」\n古川「はい、一週間　かかりましたが、きのうの　夜、（　）　終わりました。」',
    stemReading:
      'チャン: ふるかわさん、この じゅぎょうの レポート、おわりましたか。 ふるかわ: はい、いっしゅうかん かかりましたが、きのうの よる、（　）おわりました。',
    options: [
      { label: '1', jp: 'やっと', en: 'akhirnya (setelah usaha/waktu lama)' },
      { label: '2', jp: 'ずっと', en: 'terus-menerus / jauh lebih' },
      { label: '3', jp: 'もっと', en: 'lebih lagi' },
      { label: '4', jp: 'きっと', en: 'pasti (dugaan)' },
    ],
    correctIndex: 0,
    explanation:
      'Karena laporan memakan waktu 1 minggu (一週間かかりました), kata yang tepat untuk menyatakan "akhirnya selesai juga" adalah 「やっと」.',
    takeaway: 'やっと = akhirnya (berhasil/selesai setelah menunggu atau berusaha keras).',
  },
  {
    id: 'n4_lat_g9',
    section: 'Conversation & Expression',
    topicLabel: TOPIC_BUNPO_1,
    questionType: 'grammar-pattern',
    promptInstruction:
      'Pilih bentuk sambung yang paling tepat (1, 2, 3, atau 4) untuk mengisi bagian（　）.',
    stemJp:
      'A「あした　いっしょに　ドライブに　行きませんか。」\nB「（　）、ごめんなさい、あしたは　アルバイトが　あるんです。」',
    stemReading:
      'A: あした いっしょに ドライブに いきませんか。 B: （　）、ごめんなさい、あしたは アルバイトが あるんです。',
    options: [
      { label: '1', jp: '行きたいから', en: 'karena ingin pergi (tidak cocok menolak)' },
      { label: '2', jp: '行きたいけれど', en: 'ingin pergi sih, tetapi...' },
      { label: '3', jp: '行きたいし', en: 'sudah ingin pergi dan...' },
      { label: '4', jp: '行きたくて', en: 'karena ingin pergi lalu...' },
    ],
    correctIndex: 1,
    explanation:
      'Untuk menolak ajakan secara halus ("Sebenarnya mau ikut, tapi maaf besok ada kerja paruh waktu"), gunakan 「Vたい + けれど」 untuk menghubungkan dua hal yang berlawanan.',
    takeaway: 'Menolak halus: 行きたいけれど、すみません… (Saya mau sih, tapi maaf...).',
  },
  {
    id: 'n4_lat_g10',
    section: 'Conversation & Expression',
    topicLabel: TOPIC_BUNPO_1,
    questionType: 'grammar-pattern',
    promptInstruction:
      'Pilih bentuk kata kerja yang paling tepat (1, 2, 3, atau 4) untuk mengisi bagian（　）.',
    stemJp: '子ども「ねえ、ゲームを　しても　いい？」\n母親「しゅくだいを（　）　あとでね。」',
    stemReading: 'こども: ねえ、ゲームを しても いい？ ははおや: しゅくだいを（　）あとでね。',
    options: [
      { label: '1', jp: 'していた', en: 'sedang melakukan (lampau)' },
      { label: '2', jp: 'している', en: 'sedang melakukan' },
      { label: '3', jp: 'する', en: 'bentuk kamus (dipakai dengan まえに)' },
      { label: '4', jp: 'した', en: 'bentuk た (dipakai dengan あとで)' },
    ],
    correctIndex: 3,
    explanation:
      'Pola 「setelah melakukan sesuatu」 menggunakan 「Vた + あとで」: 「しゅくだいをしたあとでね」 = Setelah mengerjakan PR, ya.',
    takeaway: 'Vた + あとで = setelah melakukan V (bedakan dengan Vる + まえに).',
  },
  {
    id: 'n4_lat_g11',
    section: 'Conversation & Expression',
    topicLabel: TOPIC_BUNPO_1,
    questionType: 'grammar-pattern',
    promptInstruction:
      'Pilih perubahan kata sifat yang paling tepat (1, 2, 3, atau 4) untuk mengisi bagian（　）.',
    stemJp: 'この　すいかは（　）すぎて、れいぞうこに　入らない。',
    stemReading: 'この すいかは（　）すぎて、れいぞうこに はいらない。',
    options: [
      { label: '1', jp: '大き', en: 'akar kata sifat-い (hilangkan い)' },
      { label: '2', jp: '大きい', en: 'masih ada い (salah)' },
      { label: '3', jp: '大きく', en: 'bentuk く (dipakai untuk なる/て)' },
      { label: '4', jp: '大きくて', en: 'bentuk て (salah sebelum すぎる)' },
    ],
    correctIndex: 0,
    explanation:
      'Pola 「terlalu ...」 (〜すぎる) disambungkan dengan menghilangkan huruf い pada kata sifat-い: 大きい → 大き + すぎて = 大きすぎて (terlalu besar).',
    takeaway: 'Rumus terlalu: [A-い hapus い] + すぎる (contoh: 大きすぎる).',
  },
  {
    id: 'n4_lat_g12',
    section: 'Conversation & Expression',
    topicLabel: TOPIC_BUNPO_1,
    questionType: 'grammar-pattern',
    promptInstruction:
      'Pilih kata kerja yang paling tepat (1, 2, 3, atau 4) untuk mengisi bagian（　）.',
    stemJp:
      'A「誕生日　おめでとうございます。これ、プレゼントです。どうぞ。」\nB「ありがとうございます。大切に（　）。」',
    stemReading:
      'A: たんじょうび おめでとうございます。これ、プレゼントです。どうぞ。 B: ありがとうございます。たいせつに（　）。',
    options: [
      { label: '1', jp: 'します', en: 'menjaga / merawat baik-baik (大切にします)' },
      { label: '2', jp: 'います', en: 'ada (makhluk hidup)' },
      { label: '3', jp: 'なります', en: 'menjadi (tidak cocok)' },
      { label: '4', jp: 'あります', en: 'ada (benda mati)' },
    ],
    correctIndex: 0,
    explanation:
      'Ungkapan tetap saat menerima hadiah adalah 「大切にします」 (たいせつにします = akan saya jaga dan rawat baik-baik).',
    takeaway: '大切にする (たいせつにする) = menjaga / merawat dengan penuh perhatian.',
  },
  {
    id: 'n4_lat_g13',
    section: 'Conversation & Expression',
    topicLabel: TOPIC_BUNPO_1,
    questionType: 'grammar-pattern',
    promptInstruction:
      'Pilih bentuk kata kerja yang paling tepat (1, 2, 3, atau 4) untuk mengisi bagian（　）.',
    stemJp: 'A「きのうは　ひっこしを（　）、どうも　ありがとうございました。」\nB「いいえ、どういたしまして。」',
    stemReading: 'A: きのうは ひっこしを（　）、どうも ありがとうございました。 B: いいえ、どういたしまして。',
    options: [
      { label: '1', jp: '手伝って', en: 'kurang unsur kebaikan くれて' },
      { label: '2', jp: '手伝ったので', en: 'tidak alami sebelum ありがとう' },
      { label: '3', jp: '手伝って くれて', en: 'sudah membantu (saya), terima kasih' },
      { label: '4', jp: '手伝ったから', en: 'alasan langsung (kurang sopan)' },
    ],
    correctIndex: 2,
    explanation:
      'Saat berterima kasih kepada orang lain atas bantuan yang mereka berikan kepada kita, gunakan pola 「Vて + くれて、ありがとうございました」 → 手伝ってくれて (terima kasih telah membantu pindahan).',
    takeaway: 'Berterima kasih atas kebaikan orang lain: Vてくれて、ありがとうございました.',
  },
];
