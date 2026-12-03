import { TryoutQuestion } from '../types/study';

export const TRYOUT_JFT2_META = {
  title: 'Tryout JFT 2 — Simulasi Ujian CBT A2 (50 Soal)',
  subtitle:
    'Ujian berbasis komputer (CBT) berdurasi 60 menit mencakup 4 bagian resmi JFT-Basic dengan skor skala 0–250 (batas lulus 200).',
  totalQuestions: 50,
  recommendedMinutes: 60,
  maxScore: 250,
  passingScore: 200,
};

export const TRYOUT_JFT2_QUESTIONS: TryoutQuestion[] = [
  // =========================================================================
  // BAGIAN 1: HURUF DAN KOSAKATA (MOJI / GOI) — 13 SOAL
  // =========================================================================
  {
    id: 'jft2_q01',
    section: 'Script & Vocabulary',
    questionType: 'kanji-reading',
    promptInstruction: 'Bagaimana cara membaca kata kanji yang diberi tanda 【 】?',
    stemJp: '仕事のあとに、道具を【片付け】てください。',
    highlightTerm: '片付け',
    options: [
      { label: '1', jp: 'きづけ' },
      { label: '2', jp: 'かたづけ' },
      { label: '3', jp: 'みつけ' },
      { label: '4', jp: 'とどけ' },
    ],
    correctIndex: 1,
    explanation: '片付ける dibaca かたづける (membereskan / merapikan). Perhatikan huruf づ ditulis dengan つ + tenten.',
    takeaway: '片付け (かたづけ) adalah kata kerja frekuensi tinggi untuk merapikan alat kerja.'
  },
  {
    id: 'jft2_q02',
    section: 'Script & Vocabulary',
    questionType: 'kanji-reading',
    promptInstruction: 'Bagaimana cara membaca kata kanji yang diberi tanda 【 】?',
    stemJp: 'このスーパーの【営業時間】は夜九時までです。',
    highlightTerm: '営業時間',
    options: [
      { label: '1', jp: 'えいごうじかん' },
      { label: '2', jp: 'えいぎょうじかん' },
      { label: '3', jp: 'けいぎょうじかん' },
      { label: '4', jp: 'あんないじかん' },
    ],
    correctIndex: 1,
    explanation: '営業時間 dibaca えいぎょうじかん (jam buka / jam operasional toko).',
    takeaway: 'Kenali 営業時間 (jam operasional) dan 定休日 (hari libur rutin) pada papan toko.'
  },
  {
    id: 'jft2_q03',
    section: 'Script & Vocabulary',
    questionType: 'kanji-reading',
    promptInstruction: 'Pilih kanji yang tepat untuk kata hiragana dalam 【 】.',
    stemJp: 'あしたは【よやく】した病院へ行きます。',
    highlightTerm: 'よやく',
    options: [
      { label: '1', jp: '用意' },
      { label: '2', jp: '予定' },
      { label: '3', jp: '予約' },
      { label: '4', jp: '約束' },
    ],
    correctIndex: 2,
    explanation: '予約 (よやく) berarti reservasi/janji temu. 予定 (rencana), 用意 (persiapan), 約束 (janji).',
    takeaway: 'Bedakan 予約 (membuat reservasi) dengan 予定 (jadwal pribadi).'
  },
  {
    id: 'jft2_q04',
    section: 'Script & Vocabulary',
    questionType: 'kanji-reading',
    promptInstruction: 'Bagaimana cara membaca kata kanji yang diberi tanda 【 】?',
    stemJp: '台風の影響で、電車が十分ぐらい【遅れて】います。',
    highlightTerm: '遅れて',
    options: [
      { label: '1', jp: 'おくれて' },
      { label: '2', jp: 'はなれて' },
      { label: '3', jp: 'わかれて' },
      { label: '4', jp: 'たおれて' },
    ],
    correctIndex: 0,
    explanation: '遅れる dibaca おくれる (terlambat / tertunda, sering dipakai untuk jadwal kereta atau bus).',
    takeaway: 'Untuk keterlambatan kereta gunakan 遅れる (おくれる); untuk datang terlambat ke kerja gunakan 遅刻する (ちこくする).'
  },
  {
    id: 'jft2_q05',
    section: 'Script & Vocabulary',
    questionType: 'context-vocab',
    promptInstruction: 'Pilih kata yang paling tepat untuk mengisi bagian (　　　).',
    stemJp: '電車が止まったので、会社に少し（　　　）してしまいました。',
    stemReading: 'でんしゃが とまったので、かいしゃに すこし（　　　）してしまいました。',
    options: [
      { label: '1', jp: '残業', reading: 'ざんぎょう', en: 'lembur' },
      { label: '2', jp: '遅刻', reading: 'ちこく', en: 'terlambat masuk' },
      { label: '3', jp: '交代', reading: 'こうたい', en: 'ganti shift' },
      { label: '4', jp: '故障', reading: 'こしょう', en: 'rusak' },
    ],
    correctIndex: 1,
    explanation: '遅刻 (ちこく) berarti terlambat masuk kerja atau sekolah (会社に遅刻する).',
    takeaway: 'Partikel に menandai tempat/acara tujuan keterlambatan (会社に遅刻する).'
  },
  {
    id: 'jft2_q06',
    section: 'Script & Vocabulary',
    questionType: 'context-vocab',
    promptInstruction: 'Pilih kata yang paling tepat untuk mengisi bagian (　　　).',
    stemJp: 'この申込書に名前と電話番号を（　　　）してください。',
    stemReading: 'この もうしこみしょに なまえと でんわばんごうを（　　　）して ください。',
    options: [
      { label: '1', jp: '確認', reading: 'かくにん', en: 'memeriksa' },
      { label: '2', jp: '配達', reading: 'はいたつ', en: 'pengiriman' },
      { label: '3', jp: '割引', reading: 'わりびき', en: 'diskon' },
      { label: '4', jp: '記入', reading: 'きにゅう', en: 'mengisi formulir' },
    ],
    correctIndex: 3,
    explanation: '記入する (きにゅうする) berarti menuliskan/mengisi data pada formulir resmi (申込書).',
    takeaway: 'Formulir resmi di Jepang memakai 記入してください sebagai bentuk formal dari 書いてください.'
  },
  {
    id: 'jft2_q07',
    section: 'Script & Vocabulary',
    questionType: 'context-vocab',
    promptInstruction: 'Pilih kata yang paling tepat untuk mengisi bagian (　　　).',
    stemJp: '牛乳の（　　　）はあしたまでですから、今日中に飲みましょう。',
    stemReading: 'ぎゅうにゅうの（　　　）は あしたまでですから、きょうじゅうに のみましょう。',
    options: [
      { label: '1', jp: '賞味期限', reading: 'しょうみきげん', en: 'baik digunakan sebelum' },
      { label: '2', jp: '保険証', reading: 'ほけんしょう', en: 'kartu asuransi' },
      { label: '3', jp: '休憩時間', reading: 'きゅうけいじかん', en: 'jam istirahat' },
      { label: '4', jp: '説明書', reading: 'せつめいしょ', en: 'buku panduan' },
    ],
    correctIndex: 0,
    explanation: '賞味期限 (しょうみきげん) adalah tanggal batas terbaik rasa makanan/minuman kemasan.',
    takeaway: 'Bedakan 賞味期限 (batas kualitas rasa) dan 消費期限 (batas aman konsumsi).'
  },
  {
    id: 'jft2_q08',
    section: 'Script & Vocabulary',
    questionType: 'sign-notice',
    promptInstruction: 'Perhatikan tanda di pintu pabrik berikut. Apa artinya?',
    stemJp: '工場のドアに下の表示（ひょうじ）が貼ってあります。',
    visual: 'sign-no-entry',
    noticeBox: {
      title: '関係者以外 立入禁止',
      lines: ['かんけいしゃ いがい たちいりきんし']
    },
    options: [
      { label: '1', jp: '誰でも自由に見学してもいいです。', en: 'Siapa pun boleh melihat-lihat dengan bebas.' },
      { label: '2', jp: 'ここで靴を脱がなければなりません。', en: 'Harus melepas sepatu di sini.' },
      { label: '3', jp: '働いている人以外は入ってはいけません。', en: 'Selain petugas/staf yang berwenang, dilarang masuk.' },
      { label: '4', jp: '火事のときはここから逃げてください。', en: 'Saat kebakaran, silakan keluar dari sini.' },
    ],
    correctIndex: 2,
    explanation: '関係者以外 = selain pihak terkait; 立入禁止 = dilarang masuk.',
    takeaway: 'Akhiran 禁止 (きんし = dilarang) dan 以外 (いがい = selain) sangat sering muncul di soal rambu.'
  },
  {
    id: 'jft2_q09',
    section: 'Script & Vocabulary',
    questionType: 'sign-notice',
    promptInstruction: 'Perhatikan kertas yang ditempel di mesin penjual otomatis. Apa maksudnya?',
    stemJp: '飲み物の自動販売機（じどうはんばいき）にこの紙が貼ってあります。',
    visual: 'sign-out-of-order',
    noticeBox: {
      title: '故障中',
      lines: ['ただいま使えません。ご迷惑をおかけします。']
    },
    options: [
      { label: '1', jp: 'おつりが出ないので注意してください。', en: 'Harap berhati-hati karena uang kembalian tidak keluar.' },
      { label: '2', jp: '今だけ飲み物が安くなっています。', en: 'Minuman sedang diskon saat ini.' },
      { label: '3', jp: '新しい商品を入れているところです。', en: 'Sedang mengisi stok produk baru.' },
      { label: '4', jp: '壊れているので、今買うことができません。', en: 'Sedang rusak, jadi tidak bisa membeli sekarang.' },
    ],
    correctIndex: 3,
    explanation: '故障中 (こしょうちゅう) berarti sedang rusak / dalam perbaikan (out of order).',
    takeaway: 'Akhiran 〜中 (-chū) berarti "sedang dalam keadaan...", seperti 故障中 atau 準備中.'
  },
  {
    id: 'jft2_q10',
    section: 'Script & Vocabulary',
    questionType: 'context-vocab',
    promptInstruction: 'Pilih arti yang paling tepat untuk kata yang diberi tanda 【 】.',
    stemJp: '駅から私のアパートまで【徒歩】で五分かかります。',
    stemReading: 'えきから わたしの アパートまで（とほ）で ごふん かかります。',
    highlightTerm: '徒歩',
    options: [
      { label: '1', jp: '歩いて行くこと', en: 'Pergi dengan berjalan kaki' },
      { label: '2', jp: '自転車で行くこと', en: 'Pergi dengan sepeda' },
      { label: '3', jp: 'バスに乗って行くこと', en: 'Pergi dengan naik bus' },
      { label: '4', jp: '電車に乗り換えること', en: 'Pindah kereta' },
    ],
    correctIndex: 0,
    explanation: '徒歩 (とほ) berarti berjalan kaki. Sering tertulis di iklan apartemen atau peta seperti 「駅徒歩5分」.',
    takeaway: '徒歩 (とほ) = jalan kaki; 車 (くるま) = mobil; 自転車 (じてんしゃ) = sepeda.'
  },
  {
    id: 'jft2_q11',
    section: 'Script & Vocabulary',
    questionType: 'context-vocab',
    promptInstruction: 'Pilih kata yang paling tepat untuk mengisi bagian (　　　).',
    stemJp: '銀行のATMでお金を（　　　）してから、スーパーへ行きます。',
    stemReading: 'ぎんこうの ATMで おかねを（　　　）してから、スーパーへ いきます。',
    options: [
      { label: '1', jp: '取り消して', reading: 'とりけして', en: 'membatalkan' },
      { label: '2', jp: '片づけて', reading: 'かたづけて', en: 'membereskan' },
      { label: '3', jp: '引き出して', reading: 'ひきだして', en: 'menarik (uang)' },
      { label: '4', jp: '間違えて', reading: 'まちがえて', en: 'melakukan kesalahan' },
    ],
    correctIndex: 2,
    explanation: '引き出す (ひきだす) berarti menarik uang tunai dari rekening/ATM (di layar ATM tertulis 「お引き出し」).',
    takeaway: 'Tombol ATM Jepang: お預入れ (setor), お引き出し (tarik tunai), お振込み (transfer).'
  },
  {
    id: 'jft2_q12',
    section: 'Script & Vocabulary',
    questionType: 'context-vocab',
    promptInstruction: 'Pilih kata kanji yang paling tepat untuk mengisi bagian (　　　).',
    stemJp: 'のどが痛いので、薬局で（　　　）を買いました。',
    stemReading: 'のどが いたいので、やっきょくで（　　　）を かいました。',
    options: [
      { label: '1', jp: '鍵', en: 'kunci' },
      { label: '2', jp: '靴', en: 'sepatu' },
      { label: '3', jp: '傘', en: 'payung' },
      { label: '4', jp: '薬', en: 'obat' },
    ],
    correctIndex: 3,
    explanation: '薬 (くすり) berarti obat yang dibeli di apotek (薬局) ketika sakit tenggorokan.',
    takeaway: 'Kenali kanji benda dasar sehari-hari: 薬 (obat), 靴 (sepatu), 傘 (payung), 鍵 (kunci).'
  },
  {
    id: 'jft2_q13',
    section: 'Script & Vocabulary',
    questionType: 'sign-notice',
    promptInstruction: 'Perhatikan tanda di pintu fasilitas umum berikut. Apa maksudnya?',
    stemJp: '公民館（こうみんかん）の玄関にこの紙が貼ってあります。',
    noticeBox: {
      title: '館内 土足厳禁',
      lines: ['入り口で靴を脱いで、スリッパに履き替えてください。']
    },
    options: [
      { label: '1', jp: '靴をはいたまま部屋に入ってもいい。', en: 'Boleh masuk ke ruangan tetap memakai sepatu luar.' },
      { label: '2', jp: '外ではいた靴を脱いで、スリッパをはかなければならない。', en: 'Harus melepas sepatu luar dan berganti ke sandal dalam ruangan.' },
      { label: '3', jp: 'ここではスリッパを売っている。', en: 'Di sini menjual sandal.' },
      { label: '4', jp: '雨の日だけ靴を脱ぐ。', en: 'Melepas sepatu hanya saat hari hujan.' },
    ],
    correctIndex: 1,
    explanation: '土足厳禁 (どそくげんきん) berarti dilarang keras masuk dengan sepatu luar; harus berganti ke sandal dalam (スリッパ).',
    takeaway: '厳禁 (げんきん) = dilarang keras; 履き替える (はきかえる) = mengganti alas kaki.'
  },

  // =========================================================================
  // BAGIAN 2: PERCAKAPAN DAN EKSPRESI (KAIWA / HYOGEN) — 13 SOAL
  // =========================================================================
  {
    id: 'jft2_q14',
    section: 'Conversation & Expression',
    questionType: 'context-vocab',
    promptInstruction: 'Pilih tata bahasa yang paling tepat untuk melengkapi percakapan berikut.',
    stemJp: '（工場で）\n先輩：「ここは危ないので、許可なく中へ（　　　）。」\nあなた：「はい、わかりました。」',
    stemReading: 'せんぱい：「ここは あぶないので、きょかなく なかへ（　　　）。」',
    options: [
      { label: '1', jp: '入ってもいいです', en: 'boleh masuk' },
      { label: '2', jp: '入らなくてもいいです', en: 'tidak perlu masuk' },
      { label: '3', jp: '入ってはいけません', en: 'dilarang masuk' },
      { label: '4', jp: '入ったことがあります', en: 'pernah masuk' },
    ],
    correctIndex: 2,
    explanation: 'Pola 〜てはいけません menyatakan larangan keras ("tidak boleh / dilarang masuk").',
    takeaway: 'Jangan tertukar antara 〜てはいけません (dilarang) dan 〜なくてもいいです (tidak wajib).'
  },
  {
    id: 'jft2_q15',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih ungkapan yang paling alami untuk mengisi (　　　).',
    stemJp: '（コンビニで）\n店員：「お弁当、温めますか。」\n客：「（　　　）」',
    stemReading: 'てんいん：「おべんとう、あたためますか。」 / きゃく：「（　　　）」',
    options: [
      { label: '1', jp: 'はい、お願いします。', en: 'Ya, tolong.' },
      { label: '2', jp: 'はい、温めました。', en: 'Ya, sudah saya hangatkan.' },
      { label: '3', jp: 'いいえ、温めてください。', en: 'Tidak, tolong hangatkan.' },
      { label: '4', jp: 'すみません、わかりません。', en: 'Maaf, saya tidak mengerti.' },
    ],
    correctIndex: 0,
    explanation: 'Saat kasir menawarkan layanan (温めますか = Mau dihangatkan?), jawab dengan 「はい、お願いします」 atau tolak halus dengan 「いいえ、大丈夫です」.',
    takeaway: '「お願いします」 digunakan untuk menerima tawaran bantuan dengan sopan.'
  },
  {
    id: 'jft2_q16',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih ungkapan izin yang paling tepat untuk mengisi (　　　).',
    stemJp: '（会社で、上司に）\nあなた：「部長、明日、銀行へ行かなければならないので、午後から（　　　）。」\n部長：「わかりました。何時ごろ戻りますか。」',
    stemReading: 'あなた：「ぶちょう、あした、ぎんこうへ いかなければ ならないので、ごごから（　　　）。」',
    options: [
      { label: '1', jp: '休んではいけませんか', en: 'tidakkah saya dilarang libur' },
      { label: '2', jp: '休んでもいいですか', en: 'bolehkah saya izin libur/keluar' },
      { label: '3', jp: '休まなくてもいいですか', en: 'tidakkah saya perlu libur' },
      { label: '4', jp: '休んでしまいましたか', en: 'apakah saya terlanjur libur' },
    ],
    correctIndex: 1,
    explanation: 'Meminta izin kepada atasan secara sopan menggunakan 〜てもいいですか.',
    takeaway: 'Sampaikan alasan terlebih dahulu dengan 〜ので sebelum meminta izin 〜てもいいですか.'
  },
  {
    id: 'jft2_q17',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih respons yang paling sesuai untuk situasi di tempat kerja berikut.',
    stemJp: '（職場で、同僚に）\nリナ：「すみません、この重い箱を運ぶのを手伝っていただけませんか。」\nあなた：「（　　　）」',
    stemReading: 'リナ：「すみません、この おもい はこを はこぶのを てつだって いただけませんか。」',
    options: [
      { label: '1', jp: 'ええ、いいですよ。どこへ運びますか。', en: 'Ya, tentu saja. Ke mana kita bawa?' },
      { label: '2', jp: 'はい、手伝ってください。', en: 'Ya, tolong bantu saya.' },
      { label: '3', jp: 'いいえ、どういたしまして。', en: 'Tidak, sama-sama.' },
      { label: '4', jp: 'はい、手伝ったことがあります。', en: 'Ya, saya pernah membantu.' },
    ],
    correctIndex: 0,
    explanation: 'Menjawab permintaan tolong rekan kerja (〜ていただけませんか) paling alami dengan 「ええ、いいですよ」 dan menanyakan tindak lanjut.',
    takeaway: '「ええ、いいですよ」 adalah jawaban ramah sekaligus sopan untuk menyanggupi permintaan bantuan.'
  },
  {
    id: 'jft2_q18',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih kalimat yang tepat saat menjelaskan keluhan sakit di klinik.',
    stemJp: '（病院の受付で）\n受付：「今日はどうなさいましたか。」\nあなた：「昨日の夜から（　　　）。」',
    stemReading: 'うけつけ：「きょうは どうなさいましたか。」 / あなた：「きのうの よるから（　　　）。」',
    options: [
      { label: '1', jp: 'とてもおいしかったです', en: 'sangat lezat' },
      { label: '2', jp: '熱がしまって、元気になります', en: 'kalimat tidak tepat' },
      { label: '3', jp: '薬を飲んではいけません', en: 'saya tidak boleh minum obat' },
      { label: '4', jp: '熱が出て、頭も痛いんです', en: 'Saya demam dan kepala juga sakit' },
    ],
    correctIndex: 3,
    explanation: '「どうなさいましたか」 artinya "Ada keluhan apa hari ini?". Jelaskan gejala memakai pola 〜んです.',
    takeaway: 'Akhiran 〜んです berfungsi menjelaskan kondisi atau alasan kepada lawan bicara.'
  },
  {
    id: 'jft2_q19',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih ungkapan santai yang tepat saat makan bersama teman.',
    stemJp: '（食堂で、友達に）\n友達：「そのカレー、からいですか。」\nあなた：「ううん、あまりからくないよ。ちょっと（　　　）？」',
    stemReading: 'ともだち：「その カレー、からいですか。」 / あなた：「ううん、あまり からくないよ。ちょっと（　　　）？」',
    options: [
      { label: '1', jp: '食べておく', en: 'makan dulu sebelumnya' },
      { label: '2', jp: '食べてしまう', en: 'habiskan semuanya' },
      { label: '3', jp: '食べなければならない', en: 'harus makan' },
      { label: '4', jp: '食べてみる', en: 'mau coba cicipi' },
    ],
    correctIndex: 3,
    explanation: 'Menawarkan teman untuk mencoba sedikit menggunakan bentuk て + みる (食べてみる？).',
    takeaway: '〜てみる menyatakan mencoba melakukan sesuatu untuk mengetahui rasanya/hasilnya.'
  },
  {
    id: 'jft2_q20',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih respons yang tepat saat menerima telepon kantor.',
    stemJp: '（職場で、電話を取って）\n電話の相手：「もしもし、営業部の高橋さんをお願いします。」\nあなた：「申し訳ありません。高橋は今、席を外しております。（　　　）。」',
    stemReading: 'あなた：「もうしわけありません。たかはしは いま、せきを はずしております。（　　　）。」',
    options: [
      { label: '1', jp: '高橋さんは昨日引っ越しました', en: 'Takahashi kemarin pindah rumah' },
      { label: '2', jp: 'すぐ来ますから、もう帰ってください', en: 'Dia segera datang, silakan pulang saja' },
      { label: '3', jp: '伝言をお預かりしましょうか', en: 'Apakah ada pesan yang bisa saya sampaikan?' },
      { label: '4', jp: '名前を忘れてしまいました', en: 'Saya lupa namanya' },
    ],
    correctIndex: 2,
    explanation: 'Ketika rekan tidak ada di meja (席を外しております), tawarkan untuk mencatat pesan (伝言をお預かりしましょうか).',
    takeaway: '伝言 (でんごん) berarti pesan titipan telepon.'
  },
  {
    id: 'jft2_q21',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih pertanyaan yang tepat saat bertanya arah kepada petugas stasiun.',
    stemJp: '（駅で、駅員に）\nあなた：「すみません、渋谷へ行きたいんですが、どの電車に（　　　）。」\n駅員：「二番線の山手線に乗ってください。」',
    stemReading: 'あなた：「すみません、しぶやへ いきたいんですが、どの でんしゃに（　　　）。」',
    options: [
      { label: '1', jp: '乗りにくいですか', en: 'apakah sulit dinaiki' },
      { label: '2', jp: '乗ってはいけませんか', en: 'apakah dilarang naik' },
      { label: '3', jp: '乗ったことがありますか', en: 'apakah pernah naik' },
      { label: '4', jp: '乗ればいいですか', en: 'sebaiknya naik yang mana' },
    ],
    correctIndex: 3,
    explanation: 'Kata tanya + ばいいですか (どの電車に乗ればいいですか) dipakai untuk meminta petunjuk ("sebaiknya naik kereta yang mana?").',
    takeaway: 'Kuasai pola 〜ばいいですか untuk bertanya cara atau pilihan terbaik.'
  },
  {
    id: 'jft2_q22',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih kalimat yang tepat saat menerima barang di toko pakaian.',
    stemJp: '（洋服屋で）\nあなた：「すみません、このジャケット、ちょっと（　　　）。」\n店員：「はい、どうぞ。試着室はあちらです。」',
    stemReading: 'あなた：「すみません、この ジャケット、ちょっと（　　　）。」',
    options: [
      { label: '1', jp: '着てしまってもいいですか', en: 'bolehkah saya terlanjur pakai?' },
      { label: '2', jp: '着てみてもいいですか', en: 'bolehkah saya coba pakai?' },
      { label: '3', jp: '着なければなりませんか', en: 'apakah harus pakai?' },
      { label: '4', jp: '着たことがありますか', en: 'apakah pernah pakai?' },
    ],
    correctIndex: 1,
    explanation: 'Karena staf menunjuk ke ruang pas (試着室), pelanggan meminta izin mencoba memakai baju: 着てみてもいいですか.',
    takeaway: 'Gabungan 〜てみる (mencoba) + 〜てもいいですか (bolehkah) sangat berguna saat berbelanja.'
  },
  {
    id: 'jft2_q23',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih respons yang tepat saat teman mengajak makan malam.',
    stemJp: '（仕事の後で）\n同僚：「今日、みんなでラーメンを食べに行くんだけど、一緒に行かない？」\nあなた：「すみません、今日は用事があるので、（　　　）。」',
    stemReading: 'あなた：「すみません、きょうは ようじが あるので、（　　　）。」',
    options: [
      { label: '1', jp: 'ぜひ行きましょう', en: 'ayo pergi bersama' },
      { label: '2', jp: 'また今度お願いします', en: 'lain kali saja ya, terima kasih' },
      { label: '3', jp: 'ラーメンを食べました', en: 'saya sudah makan ramen' },
      { label: '4', jp: '用事がありません', en: 'saya tidak punya urusan' },
    ],
    correctIndex: 1,
    explanation: 'Untuk menolak ajakan secara sopan setelah memberi alasan (用事があるので), gunakan 「また今度お願いします」 ("lain kali saja").',
    takeaway: 'Di Jepang, menolak ajakan menggunakan ungkapan halus seperti 「すみません、ちょっと…」 atau 「また今度」.'
  },
  {
    id: 'jft2_q24',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih ucapan yang tepat saat selesai bekerja lebih dulu dari rekan.',
    stemJp: '（会社で、帰るとき）\nあなた：「山田さん、今日の仕事は終わりましたので、（　　　）。」\n山田：「お疲れさまでした。気をつけて。」',
    stemReading: 'あなた：「やまださん、きょうの しごとは おわりましたので、（　　　）。」',
    options: [
      { label: '1', jp: 'ただいま帰りました', en: 'saya sudah pulang (di rumah)' },
      { label: '2', jp: 'いってらっしゃい', en: 'selamat jalan' },
      { label: '3', jp: 'お先に失礼します', en: 'permisi pulang duluan' },
      { label: '4', jp: 'ごちそうさまでした', en: 'terima kasih atas makanannya' },
    ],
    correctIndex: 2,
    explanation: 'Ucapan standar saat meninggalkan kantor/tempat kerja ketika rekan lain masih bekerja adalah 「お先に失礼します」.',
    takeaway: 'Pasangan salam kerja: 「お先に失礼します」 → 「お疲れさまでした」.'
  },
  {
    id: 'jft2_q25',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih kalimat yang tepat saat membayar di kasir supermarket.',
    stemJp: '（スーパーのレジで）\n店員：「レジ袋はご利用になりますか。」\nあなた：「いいえ、自分のバッグを持っているので、（　　　）。」',
    stemReading: 'てんいん：「レジぶくろは ごりように なりますか。」 / あなた：「いいえ、じぶんの バッグを もっているので、（　　　）。」',
    options: [
      { label: '1', jp: 'お願いします', en: 'tolong berikan' },
      { label: '2', jp: 'ください', en: 'minta satu' },
      { label: '3', jp: '大丈夫です', en: 'tidak perlu / saya bawa sendiri' },
      { label: '4', jp: '有料です', en: 'berbayar' },
    ],
    correctIndex: 2,
    explanation: 'Karena sudah membawa tas sendiri (自分のバッグを持っているので), tolak kantong plastik dengan 「大丈夫です」 (tidak usah/tidak apa-apa).',
    takeaway: 'Di kasir Jepang, 「大丈夫です」(daijōbu desu) lazim dipakai untuk menolak kantong atau struk dengan sopan.'
  },
  {
    id: 'jft2_q26',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih kalimat yang tepat saat meminta orang lain berbicara lebih pelan.',
    stemJp: '（市役所の窓口で）\n係の人：「こちらの書類に住所と…（速く話す）」\nあなた：「すみません、よく聞き取れなかったので、（　　　）。」',
    stemReading: 'あなた：「すみません、よく ききとれなかったので、（　　　）。」',
    options: [
      { label: '1', jp: 'もう少しゆっくり話していただけませんか', en: 'bisakah berbicara sedikit lebih pelan?' },
      { label: '2', jp: 'もう少し速く話してください', en: 'tolong bicara lebih cepat' },
      { label: '3', jp: '大きな声で話してはいけません', en: 'dilarang bicara keras' },
      { label: '4', jp: 'もう話さなくてもいいです', en: 'tidak perlu bicara lagi' },
    ],
    correctIndex: 0,
    explanation: 'Jika kurang jelas mendengar ucapan bahasa Jepang, minta dengan sopan: 「もう少しゆっくり話していただけませんか」.',
    takeaway: '聞き取れない (ききとれない) berarti tidak bisa menangkap/mendengar ucapan dengan jelas.'
  },

  // =========================================================================
  // BAGIAN 3: MENDENGARKAN (CHOUKAI) — 12 SOAL
  // =========================================================================
  {
    id: 'jft2_q27',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan antara kepala bagian dan karyawan. Jam berapa karyawan itu akan tiba di kantor besok?',
    stemJp: '質問：男の人は明日、何時に会社に来ますか。',
    audioDialogue: [
      { speaker: 'A', jp: 'すみません、課長。明日の朝、市役所へ手続きに行かなければなりません。', en: 'Maaf Pak Kepala Bagian. Besok pagi saya harus pergi ke balai kota untuk mengurus prosedur.' },
      { speaker: 'B', jp: 'そうですか。普段は九時からですが、明日は何時ごろ来られますか。', en: 'Begitu ya. Biasanya mulai jam 9, tapi besok kira-kira bisa datang jam berapa?' },
      { speaker: 'A', jp: '十時までには終わるので、十時半には会社に着くと思います。', en: 'Karena selesai paling lambat jam 10, saya rasa akan tiba di kantor jam 10.30.' },
      { speaker: 'B', jp: 'わかりました。じゃあ、気をつけて行ってきてください。', en: 'Baiklah. Kalau begitu, hati-hati di jalan.' }
    ],
    options: [
      { label: '1', jp: '午前 9:00', en: '09.00 pagi' },
      { label: '2', jp: '午前 10:00', en: '10.00 pagi' },
      { label: '3', jp: '午後 1:00', en: '13.00 siang' },
      { label: '4', jp: '午前 10:30', en: '10.30 pagi' },
    ],
    correctIndex: 3,
    explanation: 'Urusan di balai kota selesai pukul 10.00, dan ia memperkirakan tiba di kantor pukul 10.30 (十時半には会社に着く).',
    takeaway: 'Bedakan jam selesainya urusan (10:00) dan jam tiba di tempat kerja (10:30).'
  },
  {
    id: 'jft2_q28',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan pengumuman di stasiun dan perhatikan denah peron. Penumpang yang ingin ke Stasiun Tokyo sebaiknya naik dari peron nomor berapa?',
    stemJp: '質問：東京駅へ行く人は、何番線へ行くのがいいですか。',
    visual: 'map-station-platforms',
    audioDialogue: [
      { speaker: 'Narration', jp: 'お知らせいたします。ただいま、一番線の電車は大雨の影響で、十分ほど遅れております。', en: 'Pengumuman. Saat ini kereta di Jalur 1 mengalami keterlambatan sekitar 10 menit akibat hujan deras.' },
      { speaker: 'Narration', jp: 'お急ぎのお客様は、隣りの二番線から出る快速電車をご利用ください。二番線の電車は、東京駅まで先につきます。', en: 'Bagi penumpang yang terburu-buru, silakan gunakan kereta ekspres dari Jalur 2 di sebelahnya. Kereta Jalur 2 akan tiba lebih dulu di Stasiun Tokyo.' }
    ],
    options: [
      { label: '1', jp: '1番線', en: 'Jalur 1' },
      { label: '2', jp: '2番線', en: 'Jalur 2' },
      { label: '3', jp: '3番線', en: 'Jalur 3' },
      { label: '4', jp: '4番線', en: 'Jalur 4' },
    ],
    correctIndex: 1,
    explanation: 'Jalur 1 terlambat 10 menit, sedangkan kereta dari Jalur 2 (二番線) tiba lebih dulu di Stasiun Tokyo.',
    takeaway: 'Perhatikan frasa 「お急ぎのお客様は〜をご利用ください」 pada pengumuman stasiun.'
  },
  {
    id: 'jft2_q29',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan di restoran. Apa yang dipesan oleh perempuan itu?',
    stemJp: '質問：女の人は何を注文しましたか。',
    audioDialogue: [
      { speaker: 'A', jp: 'いらっしゃいませ。ご注文はお決まりですか。', en: 'Selamat datang. Sudah menentukan pesanan?' },
      { speaker: 'B', jp: 'えっと、この日替わり定食をお願いします。ごはんは少なめでいいです。', en: 'Hmm, saya pesan paket menu harian ini. Nasinya sedikit saja.' },
      { speaker: 'A', jp: 'かしこまりました。飲み物はコーヒーと紅茶、どちらになさいますか。', en: 'Baik. Untuk minumannya mau kopi atau teh?' },
      { speaker: 'B', jp: '冷たい紅茶をお願いします。', en: 'Es teh, tolong.' }
    ],
    visualOnlyOptions: true,
    options: [
      { label: '1', jp: '日替わり定食（ごはん少なめ）と冷たい紅茶', en: 'Menu harian (nasi sedikit) & es teh', visual: 'opt-lunch-small-icedtea' },
      { label: '2', jp: '日替わり定食（ごはん普通）とコーヒー', en: 'Menu harian (nasi biasa) & kopi', visual: 'opt-lunch-reg-coffee' },
      { label: '3', jp: '日替わり定食（ごはん少なめ）とホットコーヒー', en: 'Menu harian (nasi sedikit) & kopi panas', visual: 'opt-lunch-small-hotcoffee' },
      { label: '4', jp: 'カレーライスと冷たい紅茶', en: 'Nasi kari & es teh', visual: 'opt-lunch-curry-icedtea' },
    ],
    correctIndex: 0,
    explanation: 'Ia memesan 日替わり定食 dengan nasi sedikit (ごはん少なめ) dan es teh (冷たい紅茶).',
    takeaway: '少なめ (すくなめ) = porsi lebih sedikit; 多め (おおめ) = porsi lebih banyak.'
  },
  {
    id: 'jft2_q30',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan instruksi atasan di gudang. Apa yang harus dilakukan pekerja itu PERTAMA KALI?',
    stemJp: '質問：男の人はまず何をしなければなりませんか。',
    audioDialogue: [
      { speaker: 'A', jp: 'アディさん、午後から倉庫の整理をお願いしますね。', en: 'Adi, mulai siang ini tolong rapikan gudang ya.' },
      { speaker: 'B', jp: 'はい、わかりました。まず大きな箱を二階に運びましょうか。', en: 'Baik, mengerti. Apakah saya bawa kotak besar ke lantai 2 dulu?' },
      { speaker: 'A', jp: 'いいえ、その前に手袋をして、古いダンボールを外に出してください。それから箱を運びましょう。', en: 'Tidak, sebelum itu pakailah sarung tangan dan keluarkan kardus bekas ke luar. Setelah itu baru bawa kotaknya.' }
    ],
    options: [
      { label: '1', jp: '大きな箱を二階に運ぶ', en: 'Membawa kotak besar ke lantai 2', visual: 'opt-act-box-stairs' },
      { label: '2', jp: '二階の部屋を掃除する', en: 'Membersihkan ruangan lantai 2', visual: 'opt-act-sweep-room' },
      { label: '3', jp: '手袋をして、古いダンボールを外に出す', en: 'Memakai sarung tangan dan mengeluarkan kardus bekas', visual: 'opt-act-gloves-cardboard' },
      { label: '4', jp: '新しい箱を注文する', en: 'Memesan kotak baru', visual: 'opt-act-order-box' },
    ],
    correctIndex: 2,
    explanation: 'Atasan meralat («いいえ、その前に») dan meminta memakai sarung tangan serta mengeluarkan kardus bekas lebih dulu.',
    takeaway: 'Waspadai kata 「いいえ、その前に」 karena membalik urutan tindakan yang diusulkan pembicara pertama.'
  },
  {
    id: 'jft2_q31',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan tetangga tentang jadwal sampah. Hari apa saja sampah yang bisa dibakar (燃えるゴミ) dibuang?',
    stemJp: '質問：燃えるゴミは何曜日に出しますか。',
    audioDialogue: [
      { speaker: 'A', jp: 'すみません、先週ここに引っ越してきたばかりなんですが、ゴミの出し方を教えていただけますか。', en: 'Permisi, saya baru pindah ke sini minggu lalu, bisakah beri tahu cara membuang sampah?' },
      { speaker: 'B', jp: 'ああ、ようこそ！燃えるゴミは火曜日と金曜日ですよ。朝八時までに出してくださいね。', en: 'Oh, selamat datang! Sampah yang bisa dibakar hari Selasa dan Jumat. Keluarkan sebelum jam 8 pagi ya.' },
      { speaker: 'A', jp: '火曜日と金曜日ですね。ペットボトルは水曜日ですか。', en: 'Selasa dan Jumat ya. Kalau botol PET hari Rabu?' },
      { speaker: 'B', jp: 'ええ、そうです。水曜日の朝です。', en: 'Ya, betul. Rabu pagi.' }
    ],
    options: [
      { label: '1', jp: '月曜日と木曜日', en: 'Senin dan Kamis' },
      { label: '2', jp: '水曜日だけ', en: 'Hanya Rabu' },
      { label: '3', jp: '火曜日と金曜日', en: 'Selasa dan Jumat' },
      { label: '4', jp: '水曜日と土曜日', en: 'Rabu dan Sabtu' },
    ],
    correctIndex: 2,
    explanation: 'Sampah yang bisa dibakar (燃えるゴミ) adalah hari Selasa dan Jumat (火曜日と金曜日), sedangkan hari Rabu untuk botol PET.',
    takeaway: 'Catat pasangan jenis sampah dan harinya saat mendengarkan penjelasan aturan.'
  },
  {
    id: 'jft2_q32',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan penjelasan apoteker. Kapan pasien harus meminum obat putih tersebut?',
    stemJp: '質問：この白い薬はいつ飲みますか。',
    audioDialogue: [
      { speaker: 'A', jp: 'お薬の説明をしますね。この白い薬は一日二回、朝ごはんと晩ごはんのあとに一錠ずつ飲んでください。', en: 'Saya jelaskan obatnya ya. Obat putih ini diminum 2 kali sehari, 1 tablet setelah sarapan dan makan malam.' },
      { speaker: 'B', jp: '昼ごはんのあとは飲まなくてもいいですか。', en: 'Setelah makan siang tidak perlu minum?' },
      { speaker: 'A', jp: 'はい、昼は飲まなくていいです。でも、おなかが痛いときは、こちらの黄色い薬を飲んでください。', en: 'Ya, siang tidak perlu minum. Tetapi kalau sakit perut, minum obat kuning yang ini.' }
    ],
    options: [
      { label: '1', jp: '朝と晩の食後', en: 'Setelah sarapan dan makan malam' },
      { label: '2', jp: '朝・昼・晩の食後', en: 'Setelah sarapan, makan siang, dan malam' },
      { label: '3', jp: '昼ごはんの前だけ', en: 'Hanya sebelum makan siang' },
      { label: '4', jp: '寝る前だけ', en: 'Hanya sebelum tidur' },
    ],
    correctIndex: 0,
    explanation: 'Obat putih diminum dua kali sehari setelah sarapan dan makan malam (朝ごはんと晩ごはんのあと), tidak perlu di siang hari.',
    takeaway: 'Pertanyaan apotek sering menguji frekuensi dosis dan konfirmasi negatif (飲まなくていいです).'
  },
  {
    id: 'jft2_q33',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan tentang rencana akhir pekan. Mengapa mereka batal pergi ke taman?',
    stemJp: '質問：二人はどうして公園へ行きませんか。',
    audioDialogue: [
      { speaker: 'A', jp: '週末、みんなで桜公園でお花見をしませんか。', en: 'Akhir pekan ini, bagaimana kalau kita melihat bunga sakura bersama di Taman Sakura?' },
      { speaker: 'B', jp: 'いいですね。でも、天気予報を見たら、土曜日は朝からずっと雨だそうですよ。', en: 'Bagus juga. Tapi saya lihat ramalan cuaca, katanya hari Sabtu hujan terus dari pagi.' },
      { speaker: 'A', jp: 'ええっ、そうなんですか。じゃあ、雨が降ったら大変ですね。ショッピングモールで映画を見ましょうか。', en: 'Eh, benarkah? Kalau hujan repot ya. Bagaimana kalau kita nonton film di mal saja?' }
    ],
    options: [
      { label: '1', jp: '仕事が忙しいから', en: 'Karena pekerjaan sibuk' },
      { label: '2', jp: '公園が閉まっているから', en: 'Karena tamannya tutup' },
      { label: '3', jp: '雨が降るそうだから', en: 'Karena kabarnya akan turun hujan' },
      { label: '4', jp: '電車の切符が高いから', en: 'Karena tiket keretanya mahal' },
    ],
    correctIndex: 2,
    explanation: 'Berdasarkan ramalan cuaca, hari Sabtu akan hujan terus dari pagi (雨が降るそうだから), sehingga mereka beralih menonton film di mal.',
    takeaway: 'Pola 〜そうです (bentuk kamus + そうです) menyampaikan informasi dari berita/ramalan cuaca.'
  },
  {
    id: 'jft2_q34',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan di kantor pos. Berapa biaya pengiriman yang harus dibayar perempuan itu?',
    stemJp: '質問：女の人は全部でいくら払いますか。',
    audioDialogue: [
      { speaker: 'A', jp: 'すみません、この荷物を大阪まで送りたいんですが、いくらかかりますか。', en: 'Permisi, saya ingin mengirim paket ini ke Osaka, berapa biayanya?' },
      { speaker: 'B', jp: '重さを量りますね。普通便ですと800円ですが、明日中に届けたいなら速達で1,100円になります。', en: 'Saya timbang dulu ya. Pengiriman biasa 800 yen, tetapi jika ingin sampai besok dengan kilat jadi 1.100 yen.' },
      { speaker: 'A', jp: '急ぎではないので、普通でお願いします。', en: 'Karena tidak terburu-buru, pakai yang biasa saja.' }
    ],
    options: [
      { label: '1', jp: '1,100円', en: '1.100 yen' },
      { label: '2', jp: '800円', en: '800 yen' },
      { label: '3', jp: '1,900円', en: '1.900 yen' },
      { label: '4', jp: '300円', en: '300 yen' },
    ],
    correctIndex: 1,
    explanation: 'Ia memilih pengiriman biasa (普通でお願いします) karena tidak terburu-buru, yaitu seharga 800 yen.',
    takeaway: '普通便 (ふつうびん) = pengiriman reguler; 速達 (そくたつ) = pengiriman kilat.'
  },
  {
    id: 'jft2_q35',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan antara dua teman. Bagaimana cara laki-laki itu pergi ke kantor sekarang?',
    stemJp: '質問：男の人は今、どうやって会社に通っていますか。',
    audioDialogue: [
      { speaker: 'A', jp: '木村さん、最近も自転車で会社に来ていますか。', en: 'Kimura-san, akhir-akhir ini masih datang ke kantor naik sepeda?' },
      { speaker: 'B', jp: '先月まではそうでしたが、先週駅の近くに引っ越したんですよ。今は歩いて十分ぐらいです。', en: 'Sampai bulan lalu begitu, tapi minggu lalu saya pindah dekat stasiun. Sekarang jalan kaki sekitar 10 menit.' },
      { speaker: 'A', jp: 'へえ、近くていいですね！', en: 'Wah, dekat sekali ya, enak!' }
    ],
    visualOnlyOptions: true,
    options: [
      { label: '1', jp: '自転車で', en: 'Dengan sepeda', visual: 'opt-trans-bike' },
      { label: '2', jp: '電車で', en: 'Dengan kereta', visual: 'opt-trans-train' },
      { label: '3', jp: 'バスで', en: 'Dengan bus', visual: 'opt-trans-bus' },
      { label: '4', jp: '歩いて', en: 'Dengan berjalan kaki', visual: 'opt-trans-walk' },
    ],
    correctIndex: 3,
    explanation: 'Dulu naik sepeda (先月まで), tetapi sekarang setelah pindah ia berjalan kaki sekitar 10 menit (今は歩いて十分).',
    takeaway: 'Perhatikan perubahan waktu antara 先月まで (sampai bulan lalu) dan 今は (sekarang).'
  },
  {
    id: 'jft2_q36',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan pesan suara dan perhatikan denah stasiun. Di mana mereka akan bertemu?',
    stemJp: '質問：二人はどこで会いますか。',
    visual: 'map-station-meeting',
    audioDialogue: [
      { speaker: 'Narration', jp: 'もしもし、田中です。ごめん、電車が遅れていて五分ぐらい遅れそうです。', en: 'Halo, ini Tanaka. Maaf, keretanya terlambat jadi sepertinya saya telat sekitar 5 menit.' },
      { speaker: 'Narration', jp: '改札の前は人が多いので、駅の中の本屋の前で待っていてくれませんか。すぐ行きます。', en: 'Karena depan gerbang tiket ramai, bisakah tunggu di depan toko buku di dalam stasiun? Saya segera ke sana.' }
    ],
    options: [
      { label: '1', jp: '改札の前', en: 'Di depan gerbang tiket' },
      { label: '2', jp: '電車のホーム', en: 'Di peron kereta' },
      { label: '3', jp: '駅の外のカフェ', en: 'Di kafe luar stasiun' },
      { label: '4', jp: '駅の中の本屋の前', en: 'Di depan toko buku di dalam stasiun' },
    ],
    correctIndex: 3,
    explanation: 'Karena depan gerbang tiket ramai, ia meminta menunggu di depan toko buku di dalam stasiun (駅の中の本屋の前).',
    takeaway: 'Jangan langsung memilih kata tempat pertama yang disebut jika diikuti alasan penolakan.'
  },
  {
    id: 'jft2_q37',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan tentang barang yang tertinggal. Apa yang tertinggal di ruang rapat?',
    stemJp: '質問：女の人は会議室に何を忘れましたか。',
    audioDialogue: [
      { speaker: 'A', jp: 'あ、しまった！さっきの会議室に傘を忘れたかもしれません。', en: 'Ah, gawat! Jangan-jangan saya lupa payung di ruang rapat tadi.' },
      { speaker: 'B', jp: 'ちょっと待って。傘はさっきロッカーに入れましたよ。でも、会議室の机の上に青いノートが置いてありましたよ。', en: 'Tunggu sebentar. Payungnya tadi kan sudah kamu taruh di loker. Tapi di atas meja ruang rapat ada buku catatan biru.' },
      { speaker: 'A', jp: 'あ、本当だ！それは私のです。ありがとう！', en: 'Oh, benar! Itu milik saya. Terima kasih!' }
    ],
    visualOnlyOptions: true,
    options: [
      { label: '1', jp: '傘', en: 'Payung', visual: 'opt-long-umbrella' },
      { label: '2', jp: '青いノート', en: 'Buku catatan biru', visual: 'opt-blue-notebook' },
      { label: '3', jp: 'ロッカーの鍵', en: 'Kunci loker', visual: 'opt-locker-key' },
      { label: '4', jp: '黒いバッグ', en: 'Tas hitam', visual: 'opt-black-bag' },
    ],
    correctIndex: 1,
    explanation: 'Payungnya ternyata sudah disimpan di loker; barang yang tertinggal di ruang rapat adalah buku catatan biru (青いノート).',
    takeaway: 'Cermati koreksi lawan bicara dalam dialog soal barang tertinggal.'
  },
  {
    id: 'jft2_q38',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan pengumuman di supermarket. Barang apa yang menjadi setengah harga (半額) sekarang?',
    stemJp: '質問：今、何が半額になっていますか。',
    audioDialogue: [
      { speaker: 'Narration', jp: 'ご来店ありがとうございます。ただいま午後六時より、お総菜コーナーのコロッケと唐揚げが半額になっております。', en: 'Terima kasih telah berkunjung. Mulai pukul 6 sore ini, kroket dan ayam goreng karaage di sudut lauk siap saji menjadi setengah harga.' },
      { speaker: 'Narration', jp: 'なお、パンと牛乳は通常の値段ですのでご注意ください。', en: 'Perlu diperhatikan bahwa roti dan susu tetap harga normal.' }
    ],
    options: [
      { label: '1', jp: 'コロッケと唐揚げ', en: 'Kroket dan karaage' },
      { label: '2', jp: 'パンと牛乳', en: 'Roti dan susu' },
      { label: '3', jp: 'お米と野菜', en: 'Beras dan sayur' },
      { label: '4', jp: '飲み物全部', en: 'Semua minuman' },
    ],
    correctIndex: 0,
    explanation: 'Mulai pukul 18.00, kroket dan karaage didiskon 50% (半額), sedangkan roti dan susu harga normal.',
    takeaway: '半額 (はんがく) = setengah harga / diskon 50%.'
  },

  // =========================================================================
  // BAGIAN 4: MEMBACA (DOKKAI) — 12 SOAL
  // =========================================================================
  {
    id: 'jft2_q39',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca memo tempat kerja berikut dan jawab pertanyaannya.',
    passageTitle: '連絡メモ（休憩室について）',
    passageJp: 'スタッフのみなさんへ\n\n今週の木曜日（15日）の午後1時から3時まで、休憩室のエアコンを修理（しゅうり）します。\nその時間、休憩室は使うことができません。2階の会議室を休憩のために開けておきますので、そちらを使ってください。\n冷蔵庫の中の飲み物はそのまま置いておいても大丈夫です。\n\n店長・山本',
    passageEn: 'Kepada seluruh staf: Kamis ini (tgl 15) pukul 13.00–15.00, AC ruang istirahat akan diperbaiki. Selama waktu itu ruang istirahat tidak bisa dipakai. Ruang rapat lantai 2 dibuka untuk istirahat, silakan gunakan ruangan itu. Minuman di kulkas boleh dibiarkan di dalam.',
    stemJp: '質問：木曜日の午後2時に休憩したいスタッフは、どうしなければなりませんか。',
    options: [
      { label: '1', jp: '休憩室のエアコンの電源を切る。', en: 'Mematikan AC ruang istirahat.' },
      { label: '2', jp: '冷蔵庫の飲み物を全部持って帰る。', en: 'Membawa pulang semua minuman di kulkas.' },
      { label: '3', jp: '2階の会議室を使って休憩する。', en: 'Menggunakan ruang rapat lantai 2 untuk istirahat.' },
      { label: '4', jp: '午後2時は休憩してはいけない。', en: 'Tidak boleh beristirahat jam 2 siang.' },
    ],
    correctIndex: 2,
    explanation: 'Jam 14.00 masuk rentang 13.00–15.00 saat ruang istirahat diperbaiki, sehingga staf harus memakai ruang rapat lantai 2 (2階の会議室).',
    takeaway: 'Cek rentang jam berlaku dan kalimat pengecualian (そのまま置いておいても大丈夫).'
  },
  {
    id: 'jft2_q40',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca email dari rekan kerja berikut dan jawab pertanyaannya.',
    passageTitle: 'メール：歓迎会（かんげいかい）のお知らせ',
    passageJp: 'ミンさん\n\nお疲れさまです。佐藤です。\n来週の金曜日、新しく入ったグエンさんの歓迎会をします。場所は駅前の「さくら居酒屋」で、午後6時半からです。\n会費（かいひ）は一人3,000円ですが、食べ放題と飲み放題です。\n参加できる人は、今週の水曜日までに私にメールで連絡してください。\n\n佐藤',
    passageEn: 'Min-san, terima kasih kerja kerasnya. Ini Sato. Jumat depan akan diadakan pesta penyambutan untuk Nguyen-san yang baru masuk. Tempatnya di Sakura Izakaya depan stasiun mulai 18.30. Biaya 3.000 yen per orang (makan & minum sepuasnya). Yang bisa ikut, hubungi saya via email paling lambat Rabu ini.',
    stemJp: '質問：ミンさんが歓迎会に参加したいとき、まず何をしなければなりませんか。',
    options: [
      { label: '1', jp: '居酒屋を予約する。', en: 'Memesan tempat di izakaya.' },
      { label: '2', jp: '今日中に3,000円をグエンさんに渡す。', en: 'Menyerahkan 3.000 yen ke Nguyen hari ini.' },
      { label: '3', jp: '今週の水曜日までに佐藤さんにメールを送る。', en: 'Mengirim email ke Sato paling lambat Rabu ini.' },
      { label: '4', jp: '来週の金曜日に電話をする。', en: 'Menelepon Jumat depan.' },
    ],
    correctIndex: 2,
    explanation: 'Email meminta peserta yang bisa hadir menghubungi Sato via email paling lambat Rabu minggu ini (今週の水曜日までに).',
    takeaway: 'Penanda tenggat waktu 〜までに (paling lambat) hampir selalu menjadi inti pertanyaan Dokkai.'
  },
  {
    id: 'jft2_q41',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca poster promo supermarket berikut dan pilih pernyataan yang benar.',
    passageTitle: 'スーパー「みどり」春のセールのお知らせ',
    passageJp: '4月10日（土）〜 4月12日（月）\n営業時間：午前9時〜午後9時\n\n★ お野菜・果物：全品 2割引！\n★ 3,000円以上お買い上げのお客様：配達無料！（通常500円）\n※ お酒とお米は割引になりません。\n※ セール期間中はポイントカードが使えません。',
    passageEn: '10–12 April, Buka 09.00–21.00. Sayur & buah diskon 20%! Belanja minimal 3.000 yen gratis ongkos kirim (biasanya 500 yen). *Alkohol dan beras tidak didiskon. *Kartu poin tidak berlaku selama promo.',
    stemJp: '質問：このポスターの説明と合っているものはどれですか。',
    options: [
      { label: '1', jp: '2,000円買い物したら、配達が無料になる。', en: 'Belanja 2.000 yen gratis ongkos kirim.' },
      { label: '2', jp: 'お米を買っても2割引になる。', en: 'Membeli beras juga mendapat diskon 20%.' },
      { label: '3', jp: '4月11日に野菜を買えば、2割引になる。', en: 'Jika membeli sayur pada 11 April, mendapat diskon 20%.' },
      { label: '4', jp: 'セール中もポイントカードでポイントを貯められる。', en: 'Selama promo tetap bisa mengumpulkan poin.' },
    ],
    correctIndex: 2,
    explanation: 'Tanggal 11 April berada di periode promo (10–12 April) dan sayur didiskon 20% (2割引). Beras dikecualikan dan minimal gratis ongkir adalah 3.000 yen.',
    takeaway: 'Selalu baca baris bertanda ※ di bagian bawah pengumuman karena di situlah jebakan soal berada.'
  },
  {
    id: 'jft2_q42',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca pengumuman apartemen berikut dan jawab pertanyaannya.',
    passageTitle: 'マンション住人のみなさまへ',
    passageJp: '最近、夜11時以降に洗濯機を使ったり、大きな声で話したりする方がいます。近所の人の迷惑になりますので、夜10時からは静かにしてください。\nまた、自転車は決められた自転車置き場に止めてください。入り口の前に止めると、他の人が通れません。\n\n管理人',
    passageEn: 'Kepada penghuni apartemen: Akhir-akhir ini ada yang memakai mesin cuci atau bicara keras setelah jam 11 malam. Karena mengganggu tetangga, harap tenang mulai jam 10 malam. Selain itu, parkirkan sepeda di tempat parkir sepeda yang telah ditentukan.',
    stemJp: '質問：このマンションで守らなければならないルールはどれですか。',
    options: [
      { label: '1', jp: '夜10時からは大きな音を出さないようにする。', en: 'Tidak membuat suara keras mulai jam 10 malam.' },
      { label: '2', jp: '洗濯機は夜11時まで使ってもいい。', en: 'Boleh memakai mesin cuci sampai jam 11 malam.' },
      { label: '3', jp: '自転車は入り口の前に止める。', en: 'Memarkir sepeda di depan pintu masuk.' },
      { label: '4', jp: '朝だけ洗濯機を使う。', en: 'Hanya memakai mesin cuci di pagi hari.' },
    ],
    correctIndex: 0,
    explanation: 'Aturan tertulis dengan jelas: 「夜10時からは静かにしてください」 (Harap tenang mulai pukul 22.00).',
    takeaway: 'Bedakan keluhan (setelah jam 11 malam) dengan aturan resminya (mulai jam 10 malam).'
  },
  {
    id: 'jft2_q43',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca pesan chat dari teman berikut dan jawab pertanyaannya.',
    passageTitle: 'LINEメッセージ：週末のハイキング',
    passageJp: 'ラニさん、明日のハイキングだけど、天気予報によると朝から雨が降るみたいだね。山道がすべりやすくて危ないから、明日は中止にして、駅前の美術館へ行かない？\n美術展は10時から開いているから、9時半に東口の改札の前で会おう。昼ごはんは近くで食べようね。',
    passageEn: 'Rani, soal hiking besok, menurut ramalan cuaca sepertinya hujan dari pagi. Jalan gunung jadi licin dan bahaya, jadi besok kita batalkan dan pergi ke museum seni dekat stasiun saja? Pameran buka jam 10, jadi ketemu jam 9.30 di depan gerbang tiket Pintu Timur.',
    stemJp: '質問：二人は明日、どこで何時に会いますか。',
    options: [
      { label: '1', jp: '10時に美術館の入り口', en: 'Jam 10.00 di pintu masuk museum' },
      { label: '2', jp: '9時半に駅の東口の改札の前', en: 'Jam 09.30 di depan gerbang tiket Pintu Timur stasiun' },
      { label: '3', jp: '9時半に山の入り口', en: 'Jam 09.30 di pintu masuk gunung' },
      { label: '4', jp: '10時に西口の改札の前', en: 'Jam 10.00 di gerbang tiket Pintu Barat' },
    ],
    correctIndex: 1,
    explanation: 'Hiking dibatalkan; mereka bertemu pukul 09.30 di depan gerbang tiket Pintu Timur (9時半に東口の改札の前) sebelum museum buka pukul 10.00.',
    takeaway: 'Perhatikan kata 中止 (ちゅうし = dibatalkan) yang mengubah rencana awal.'
  },
  {
    id: 'jft2_q44',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca aturan perubahan shift part-time berikut dan jawab pertanyaannya.',
    passageTitle: 'アルバイト シフト変更について',
    passageJp: '来月のシフトを提出する締切（しめきり）は、毎月20日です。\nもし急に休みたい日ができたら、少なくとも3日前までに自分で代わりの人を探して、店長に連絡してください。\n当日に熱が出て休む場合は、朝7時までに必ず電話で連絡してください（メールやLINEは不可）。',
    passageEn: 'Batas pengajuan shift bulan depan adalah tanggal 20 setiap bulan. Jika mendadak ingin libur, cari pengganti sendiri minimal 3 hari sebelumnya dan hubungi manajer toko. Jika hari-H demam dan harus libur, wajib menelepon paling lambat jam 7 pagi (email/LINE tidak diperbolehkan).',
    stemJp: '質問：働く当日の朝、急に熱が出ました。どうしなければなりませんか。',
    options: [
      { label: '1', jp: '20日にメールで連絡する。', en: 'Mengirim email pada tanggal 20.' },
      { label: '2', jp: '店長にLINEでメッセージを送る。', en: 'Mengirim pesan LINE ke manajer toko.' },
      { label: '3', jp: '3日前まで待つ。', en: 'Menunggu hingga 3 hari sebelumnya.' },
      { label: '4', jp: '朝7時までに電話で連絡する。', en: 'Menghubungi lewat telepon sebelum jam 7 pagi.' },
    ],
    correctIndex: 3,
    explanation: 'Untuk sakit mendadak di hari kerja (当日), wajib menelepon sebelum jam 07.00; LINE/email bertanda 不可 (tidak diterima).',
    takeaway: '不可 (ふか) berarti tidak diperbolehkan / ditolak.'
  },
  {
    id: 'jft2_q45',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca panduan perpustakaan kota berikut dan jawab pertanyaannya.',
    passageTitle: '市立図書館 利用案内',
    passageJp: '【本を借りるとき】\n・一人で10冊まで、2週間借りることができます。\n・借りたい本と利用カードをカウンターへお持ちください。\n\n【本を返すとき】\n・図書館が閉まっているときは、入り口の横にある「返却ポスト」に入れてください。ただし、CDとDVDはポストに入れないでください。',
    passageEn: 'Meminjam buku: maksimal 10 buku per orang selama 2 minggu. Bawa buku dan kartu anggota ke konter. Mengembalikan: saat perpustakaan tutup, masukkan ke kotak pengembalian di samping pintu masuk. Namun, jangan masukkan CD dan DVD ke kotak.',
    stemJp: '質問：図書館が閉まっている夜に、借りた本とCDを返したいです。正しいのはどれですか。',
    options: [
      { label: '1', jp: '本だけ返却ポストに入れて、CDは図書館が開いているときに返す。', en: 'Masukkan buku saja ke kotak pengembalian, CD dikembalikan saat buka.' },
      { label: '2', jp: '本もCDも一緒に返却ポストに入れる。', en: 'Masukkan buku dan CD bersama-sama ke kotak.' },
      { label: '3', jp: '2週間を過ぎてもポストに入れてはいけない。', en: 'Lewat 2 minggu tidak boleh dimasukkan ke kotak.' },
      { label: '4', jp: '利用カードも返却ポストに入れる。', en: 'Kartu anggota juga dimasukkan ke kotak.' },
    ],
    correctIndex: 0,
    explanation: 'Buku boleh dimasukkan ke 返却ポスト saat tutup, tetapi 「ただし、CDとDVDはポストに入れないでください」 (CD/DVD tidak boleh dimasukkan).',
    takeaway: 'Kata penghubung ただし (namun/kecuali) selalu menandai syarat pengecualian.'
  },
  {
    id: 'jft2_q46',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca email konfirmasi belanja online berikut dan jawab pertanyaannya.',
    passageTitle: 'メール：ご注文ありがとうございます',
    passageJp: '田中様\n\nこのたびは「さくらネットショップ」をご利用いただき、ありがとうございます。\nご注文の商品は、明日（5月8日）の午後2時〜4時の間に配達いたします。\nもし不在（ふざい）の場合は、ポストに「不在連絡票」を入れますので、一週間以内に再配達（さいはいたつ）の連絡をしてください。',
    passageEn: 'Kepada Tanaka: Terima kasih telah berbelanja di Sakura Net Shop. Pesanan Anda akan dikirim besok (8 Mei) pukul 14.00–16.00. Jika tidak ada di rumah, kurir akan memasukkan slip pemberitahuan ke kotak surat; harap hubungi pengiriman ulang dalam 1 minggu.',
    stemJp: '質問：田中さんが5月8日の午後3時に家にいなかったら、どうなりますか。',
    options: [
      { label: '1', jp: '商品はすぐに店へ返される。', en: 'Barang langsung dikembalikan ke toko.' },
      { label: '2', jp: 'ポストに紙が入るので、一週間以内に再配達を頼む。', en: 'Ada slip di kotak surat, lalu minta kirim ulang dalam 1 minggu.' },
      { label: '3', jp: '次の日の朝に自動で届く。', en: 'Otomatis datang keesokan paginya.' },
      { label: '4', jp: '一週間後に店へ取りに行く。', en: 'Mengambil ke toko setelah 1 minggu.' },
    ],
    correctIndex: 1,
    explanation: 'Jika sedang tidak di rumah (不在), slip 不在連絡票 dimasukkan ke kotak surat dan penerima harus mengatur pengiriman ulang (再配達) dalam 1 minggu.',
    takeaway: '不在連絡票 (ふざいれんらくひょう) = slip pemberitahuan paket saat penerima tidak di rumah.'
  },
  {
    id: 'jft2_q47',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca label petunjuk makanan berikut dan jawab pertanyaannya.',
    passageTitle: '冷凍チャーハン（作り方）',
    passageJp: '【電子レンジの場合】\n1. 袋の端（はし）を2cmほど切ってください。\n2. お皿に乗せて、電子レンジで温めてください（500W：約4分30秒 / 600W：約4分）。\n※ 袋のまま温めると破裂（はれつ）することがありますので、必ず少し切ってください。\n※ 加熱後は大変熱くなりますので、やけどに注意してください。',
    passageEn: 'Nasi Goreng Beku (Microwave): 1. Gunting ujung kemasan sekitar 2 cm. 2. Taruh di piring dan panaskan (500W: ~4 menit 30 detik / 600W: ~4 menit). *Memanaskan tanpa menggunting bisa meledak, jadi wajib gunting sedikit. *Sangat panas setelah dipanaskan, hati-hati luka bakar.',
    stemJp: '質問：600Wの電子レンジで作るとき、正しいやり方はどれですか。',
    options: [
      { label: '1', jp: '500Wで4分温める。', en: 'Panaskan 4 menit di 500W.' },
      { label: '2', jp: '袋を切らないで、そのまま4分30秒温める。', en: 'Tanpa digunting, langsung panaskan 4 menit 30 detik.' },
      { label: '3', jp: '中身をお皿に出してから、2分温める。', en: 'Keluarkan isi ke piring lalu panaskan 2 menit.' },
      { label: '4', jp: '袋の端を2cm切ってから、お皿に乗せて約4分温める。', en: 'Gunting ujung kemasan 2 cm, taruh di piring, panaskan ~4 menit.' },
    ],
    correctIndex: 3,
    explanation: 'Langkahnya: potong ujung kemasan 2 cm (袋の端を2cm切る), letakkan di piring, dan untuk 600W panaskan sekitar 4 menit (約4分).',
    takeaway: 'Cocokkan angka watt (500W vs 600W) dan syarat wajib (必ず少し切ってください) pada label produk.'
  },
  {
    id: 'jft2_q48',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca papan informasi jadwal klinik berikut dan jawab pertanyaannya.',
    passageTitle: 'あおば内科クリニック 診療時間',
    passageJp: '午前：9:00 〜 12:30\n午後：14:30 〜 18:00\n休診日（きゅうしんび）：木曜日の午後・日曜日・祝日\n\n※ 初めて受診（じゅしん）される方は、保険証を必ずお持ちください。\n※ 受付は診療終了の30分前までです。',
    passageEn: 'Klinik Aoba: Pagi 09.00–12.30, Sore 14.30–18.00. Tutup: Kamis sore, Minggu, Hari Libur Nasional. *Pasien baru wajib membawa kartu asuransi kesehatan. *Pendaftaran ditutup 30 menit sebelum jam praktik berakhir.',
    stemJp: '質問：木曜日の午後3時に病院へ行きたいです。診てもらえますか。',
    options: [
      { label: '1', jp: '午後6時までなので、診てもらえる。', en: 'Bisa, karena buka sampai jam 6 sore.' },
      { label: '2', jp: '木曜日の午後は休診日なので、診てもらえない。', en: 'Tidak bisa, karena Kamis sore klinik tutup.' },
      { label: '3', jp: '保険証がなくても午後3時なら大丈夫。', en: 'Bisa jam 3 sore walau tanpa kartu asuransi.' },
      { label: '4', jp: '木曜日は一日中休みである。', en: 'Hari Kamis libur seharian penuh.' },
    ],
    correctIndex: 1,
    explanation: 'Pada bagian 休診日 tertulis 「木曜日の午後」 (Kamis sore tutup), sedangkan Kamis pagi tetap buka.',
    takeaway: 'Perhatikan klinik di Jepang sering tutup hanya setengah hari di hari tertentu (木曜日の午後).'
  },
  {
    id: 'jft2_q49',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca pengumuman kursus bahasa Jepang berikut dan jawab pertanyaannya.',
    passageTitle: '外国人向け 日本語教室のご案内',
    passageJp: '市内に住んでいる、または市内の会社で働いている外国人のための日本語教室です。\n・日時：毎週日曜日 午前10:00〜11:30\n・場所：市民センター 3階\n・料金：無料（ただし、テキスト代として最初に1,000円かかります）\n・申し込み：参加したい日の前の金曜日までに、電話かメールで申し込んでください。',
    passageEn: 'Kelas Bahasa Jepang bagi warga asing yang tinggal atau bekerja di kota ini. Waktu: Tiap Minggu 10.00–11.30. Tempat: Balai Warga Lt. 3. Biaya: Gratis (namun biaya buku teks 1.000 yen di awal). Pendaftaran: Daftar via telepon/email paling lambat Jumat sebelum hari ikut.',
    stemJp: '質問：この日本語教室に参加する人は、お金をいくら払いますか。',
    options: [
      { label: '1', jp: '最初にテキスト代の1,000円だけ払う。', en: 'Hanya membayar 1.000 yen di awal untuk buku teks.' },
      { label: '2', jp: '毎週1,000円払う。', en: 'Membayar 1.000 yen setiap minggu.' },
      { label: '3', jp: '一円も払わなくていい。', en: 'Tidak perlu membayar sepeser pun.' },
      { label: '4', jp: '市民センターに毎月3,000円払う。', en: 'Membayar 3.000 yen tiap bulan ke balai warga.' },
    ],
    correctIndex: 0,
    explanation: 'Kelasnya gratis (無料), namun ada keterangan 「ただし、テキスト代として最初に1,000円かかります」 (hanya biaya buku 1.000 yen di awal).',
    takeaway: 'Perhatikan kata 最初 (さいしょ = pertama kali/di awal) vs 毎週 (まいしゅう = tiap minggu).'
  },
  {
    id: 'jft2_q50',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Cari informasi pada brosur pengiriman bento berikut untuk menjawab pertanyaan.',
    passageTitle: 'お弁当屋「さくら」配達メニュー',
    passageJp: '・からあげ弁当：600円 ｜ ・やきざかな弁当：700円 ｜ ・カレー弁当：550円\n※ 1,500円以上のご注文で配達無料（1,500円未満は配達料 300円）\n※ 毎週火曜日は「全品100円引き」サービスデー！（水曜日は定休日）',
    passageEn: 'Menu Delivery Bento Sakura: Karaage 600 yen | Ikan Bakar 700 yen | Kari 550 yen. Gratis ongkir minimal belanja 1.500 yen (kurang dari 1.500 yen ongkir 300 yen). Tiap Selasa semua menu diskon 100 yen! (Rabu tutup).',
    stemJp: '質問：火曜日にからあげ弁当を2つ配達で注文しました。全部でいくら払いますか。',
    options: [
      { label: '1', jp: '1,200円', en: '1.200 yen' },
      { label: '2', jp: '1,000円', en: '1.000 yen' },
      { label: '3', jp: '1,500円', en: '1.500 yen' },
      { label: '4', jp: '1,300円', en: '1.300 yen' },
    ],
    correctIndex: 3,
    explanation: 'Harga karaage 600 yen, hari Selasa diskon 100 yen per item menjadi 500 yen × 2 = 1.000 yen. Karena di bawah 1.500 yen, ditambah ongkir 300 yen → total 1.300 yen.',
    takeaway: 'Hitung berurutan: cek diskon hari khusus, lalu cek syarat batas gratis ongkos kirim.'
  }
];
