import { TryoutQuestion } from '../types/study';

export const TRYOUT_JFT1_QUESTIONS: TryoutQuestion[] = [
  // =========================================================================
  // BAGIAN 1: HURUF DAN KOSAKATA (MOJI / GOI) — 13 SOAL
  // =========================================================================
  {
    id: 'jft1_q01',
    section: 'Script & Vocabulary',
    questionType: 'kanji-reading',
    promptInstruction: 'Bagaimana cara membaca kata kanji yang diberi tanda 【 】?',
    stemJp: '工場の中に入るときは、必ず【安全靴】をはいてください。',
    highlightTerm: '安全靴',
    options: [
      { label: '1', jp: 'あんぜんぐつ' },
      { label: '2', jp: 'あんぜんか' },
      { label: '3', jp: 'あんしんぐつ' },
      { label: '4', jp: 'あんぜんくつ' },
    ],
    correctIndex: 0,
    explanation: '安全靴 dibaca あんぜんぐつ (sepatu keselamatan kerja; くつ mengalami rendaku menjadi ぐつ).',
    takeaway: 'Kenali istilah perlengkapan K3 pabrik: 安全靴 (あんぜんぐつ) dan 手袋 (てぶくろ).'
  },
  {
    id: 'jft1_q02',
    section: 'Script & Vocabulary',
    questionType: 'kanji-reading',
    promptInstruction: 'Bagaimana cara membaca kata kanji yang diberi tanda 【 】?',
    stemJp: '来月の家賃は二十五日までに【振り込んで】ください。',
    highlightTerm: '振り込んで',
    options: [
      { label: '1', jp: 'ふきこんで' },
      { label: '2', jp: 'とりこんで' },
      { label: '3', jp: 'ふりこんで' },
      { label: '4', jp: 'もりこんで' },
    ],
    correctIndex: 2,
    explanation: '振り込む dibaca ふりこむ (mentransfer uang lewat bank/ATM).',
    takeaway: 'Di ATM Jepang tertulis tombol 「お振込」(おふりこみ) untuk transfer bank.'
  },
  {
    id: 'jft1_q03',
    section: 'Script & Vocabulary',
    questionType: 'kanji-reading',
    promptInstruction: 'Pilih kanji yang tepat untuk kata hiragana dalam 【 】.',
    stemJp: '初めて病院へ行くときは、【ほけんしょう】を忘れないでください。',
    highlightTerm: 'ほけんしょう',
    options: [
      { label: '1', jp: '診察券' },
      { label: '2', jp: '保証書' },
      { label: '3', jp: '証明書' },
      { label: '4', jp: '保険証' },
    ],
    correctIndex: 3,
    explanation: '保険証 (ほけんしょう) adalah kartu asuransi kesehatan yang wajib dibawa saat berobat.',
    takeaway: '診察券 (しんさつけん) adalah kartu pasien klinik, sedangkan 保険証 adalah kartu asuransi kesehatan.'
  },
  {
    id: 'jft1_q04',
    section: 'Script & Vocabulary',
    questionType: 'kanji-reading',
    promptInstruction: 'Bagaimana cara membaca kata kanji yang diberi tanda 【 】?',
    stemJp: '毎週火曜日と金曜日は【燃えるゴミ】の日です。',
    highlightTerm: '燃えるゴミ',
    options: [
      { label: '1', jp: 'もえるゴミ' },
      { label: '2', jp: 'はえるゴミ' },
      { label: '3', jp: 'きえるゴミ' },
      { label: '4', jp: 'たえるゴミ' },
    ],
    correctIndex: 0,
    explanation: '燃えるゴミ dibaca もえるゴミ (sampah yang bisa dibakar).',
    takeaway: 'Bedakan 燃えるゴミ (bisa dibakar), 燃えないゴミ (tidak bisa dibakar), dan 資源ゴミ (daur ulang).'
  },
  {
    id: 'jft1_q05',
    section: 'Script & Vocabulary',
    questionType: 'context-vocab',
    promptInstruction: 'Pilih kata yang paling tepat untuk mengisi bagian (　　　).',
    stemJp: '作業を始める前に、今日のスケジュールを（　　　）しましょう。',
    stemReading: 'さぎょうを はじめる まえに、きょうの スケジュールを（　　　）しましょう。',
    options: [
      { label: '1', jp: '確認', reading: 'かくにん', en: 'memeriksa/konfirmasi' },
      { label: '2', jp: '故障', reading: 'こしょう', en: 'kerusakan' },
      { label: '3', jp: '遅刻', reading: 'ちこく', en: 'terlambat' },
      { label: '4', jp: '中止', reading: 'ちゅうし', en: 'pembatalan' },
    ],
    correctIndex: 0,
    explanation: '確認する (かくにんする) berarti mengecek/memastikan jadwal sebelum memulai pekerjaan.',
    takeaway: '確認 adalah kata kunci komunikasi kerja (Hō-Ren-Sō).'
  },
  {
    id: 'jft1_q06',
    section: 'Script & Vocabulary',
    questionType: 'context-vocab',
    promptInstruction: 'Pilih kata yang paling tepat untuk mengisi bagian (　　　).',
    stemJp: '今日はとても忙しいので、二時間ぐらい（　　　）しなければなりません。',
    stemReading: 'きょうは とても いそがしいので、にじかん ぐらい（　　　）しなければ なりません。',
    options: [
      { label: '1', jp: '両替', reading: 'りょうがえ', en: 'tukar uang' },
      { label: '2', jp: '休憩', reading: 'きゅうけい', en: 'istirahat' },
      { label: '3', jp: '予約', reading: 'よやく', en: 'reservasi' },
      { label: '4', jp: '残業', reading: 'ざんぎょう', en: 'lembur' },
    ],
    correctIndex: 3,
    explanation: '残業 (ざんぎょう) berarti bekerja lembur saat pekerjaan sedang sibuk.',
    takeaway: '残業する = bekerja lembur; 残業代 = uang lembur.'
  },
  {
    id: 'jft1_q07',
    section: 'Script & Vocabulary',
    questionType: 'context-vocab',
    promptInstruction: 'Pilih kata yang paling tepat untuk mengisi bagian (　　　).',
    stemJp: '新宿駅で中央線から山手線に（　　　）てください。',
    stemReading: 'しんじゅくえきで ちゅうおうせんから やまのてせんに（　　　）て ください。',
    options: [
      { label: '1', jp: '乗り換え', reading: 'のりかえ', en: 'pindah kereta' },
      { label: '2', jp: '乗り過ごし', reading: 'のりすごし', en: 'terlewat stasiun' },
      { label: '3', jp: '引き出し', reading: 'ひきだし', en: 'tarik tunai' },
      { label: '4', jp: '片付け', reading: 'かたづけ', en: 'merapikan' },
    ],
    correctIndex: 0,
    explanation: '乗り換える (のりかえる) artinya berganti/transit jalur kereta atau bus (〜線に乗り換える).',
    takeaway: 'Gunakan partikel から (dari jalur A) dan に (ke jalur B) bersama 乗り換える.'
  },
  {
    id: 'jft1_q08',
    section: 'Script & Vocabulary',
    questionType: 'sign-notice',
    promptInstruction: 'Perhatikan papan pengumuman di restoran ini. Apa artinya?',
    stemJp: 'レストランの入り口にこの紙が貼ってあります。',
    visual: 'sign-closed-wed',
    noticeBox: {
      title: '本日 定休日',
      lines: ['毎週水曜日はお休みです。']
    },
    options: [
      { label: '1', jp: '二十四時間いつでも開いています。', en: 'Buka kapan saja 24 jam.' },
      { label: '2', jp: '今日は水曜日だけ半額になります。', en: 'Hari ini khusus hari Rabu diskon setengah harga.' },
      { label: '3', jp: '今日は店が休みなので、食べることができません。', en: 'Hari ini toko libur rutin, jadi tidak bisa makan di sini.' },
      { label: '4', jp: '予約した人だけ入れます。', en: 'Hanya orang yang sudah reservasi yang boleh masuk.' },
    ],
    correctIndex: 2,
    explanation: '定休日 (ていきゅうび) berarti hari libur tetap/rutin toko (setiap Rabu tutup).',
    takeaway: '本日 (ほんじつ) berarti "hari ini" dalam bahasa pengumuman resmi.'
  },
  {
    id: 'jft1_q09',
    section: 'Script & Vocabulary',
    questionType: 'sign-notice',
    promptInstruction: 'Perhatikan tanda di stasiun kereta ini. Apa maksudnya?',
    stemJp: '駅のホームの階段にこの表示があります。',
    visual: 'sign-watch-step',
    noticeBox: {
      title: '足元注意',
      lines: ['段差があります。すべりやすいので気をつけてください。']
    },
    options: [
      { label: '1', jp: 'この階段は立入禁止です。', en: 'Tangga ini dilarang masuk.' },
      { label: '2', jp: 'ここで走らなければなりません。', en: 'Harus berlari di sini.' },
      { label: '3', jp: '靴を脱いで階段を上がってください。', en: 'Lepas sepatu sebelum naik tangga.' },
      { label: '4', jp: '床や階段で転ばないように気をつけて歩く。', en: 'Berhati-hati berjalan agar tidak terpeleset/jatuh di tangga.' },
    ],
    correctIndex: 3,
    explanation: '足元注意 (あしもとちゅうい) memperingatkan agar memperhatikan pijakan kaki karena ada undakan dan licin.',
    takeaway: '段差 (だんさ) berarti perbedaan ketinggian lantai / undakan.'
  },
  {
    id: 'jft1_q10',
    section: 'Script & Vocabulary',
    questionType: 'context-vocab',
    promptInstruction: 'Pilih arti yang paling tepat untuk kata yang diberi tanda 【 】.',
    stemJp: '用事があるので、明日の会議を【欠席】します。',
    stemReading: 'ようじが あるので、あしたの かいぎを（けっせき）します。',
    highlightTerm: '欠席',
    options: [
      { label: '1', jp: '会議で意見を発表すること', en: 'Menyampaikan pendapat di rapat' },
      { label: '2', jp: '会議に早く行くこと', en: 'Datang lebih awal ke rapat' },
      { label: '3', jp: '会議に行かないで休むこと', en: 'Tidak hadir / absen dari rapat' },
      { label: '4', jp: '会議の資料を配ること', en: 'Membagikan berkas rapat' },
    ],
    correctIndex: 2,
    explanation: '欠席する (けっせきする) berarti absen / tidak menghadiri rapat atau kelas. Lawannya adalah 出席する (しゅっせきする = hadir).',
    takeaway: 'Pasangan kata resmi acara & kelas: 出席 (hadir) ↔ 欠席 (tidak hadir).'
  },
  {
    id: 'jft1_q11',
    section: 'Script & Vocabulary',
    questionType: 'context-vocab',
    promptInstruction: 'Pilih kata yang paling tepat untuk mengisi bagian (　　　).',
    stemJp: '部屋のゴミは種類ごとに（　　　）して捨ててください。',
    stemReading: 'へやの ゴミは しゅるいごとに（　　　）して すててください。',
    options: [
      { label: '1', jp: '招待', reading: 'しょうたい', en: 'mengundang' },
      { label: '2', jp: '分別', reading: 'ぶんべつ', en: 'memilah' },
      { label: '3', jp: '到着', reading: 'とうちゃく', en: 'tiba' },
      { label: '4', jp: '予約', reading: 'よやく', en: 'memesan' },
    ],
    correctIndex: 1,
    explanation: '分別する (ぶんべつする) berarti memilah sampah sesuai jenisnya (燃えるゴミ・資源ゴミ, dll.).',
    takeaway: 'ゴミの分別 (ぶんべつ) adalah kosakata wajib kehidupan sehari-hari di apartemen Jepang.'
  },
  {
    id: 'jft1_q12',
    section: 'Script & Vocabulary',
    questionType: 'context-vocab',
    promptInstruction: 'Pilih kata kanji yang paling tepat untuk mengisi bagian (　　　).',
    stemJp: '仕事でわからないことがあったら、先輩に（　　　）してください。',
    stemReading: 'しごとで わからない ことが あったら、せんぱいに（　　　）してください。',
    options: [
      { label: '1', jp: '洗濯', en: 'mencuci pakaian' },
      { label: '2', jp: '相談', en: 'berkonsultasi / berdiskusi' },
      { label: '3', jp: '運転', en: 'mengemudi' },
      { label: '4', jp: '散歩', en: 'jalan-jalan santai' },
    ],
    correctIndex: 1,
    explanation: '相談する (そうだんする) berarti berkonsultasi atau bertanya mencari solusi kepada senior/rekan.',
    takeaway: 'Kenali makna kata kanji tanpa bergantung pada furigana: 相談 (konsultasi), 報告 (lapor), 連絡 (kontak).'
  },
  {
    id: 'jft1_q13',
    section: 'Script & Vocabulary',
    questionType: 'sign-notice',
    promptInstruction: 'Perhatikan tanda di area rumah sakit ini. Apa maksudnya?',
    stemJp: '病院の入り口にこの表示があります。',
    noticeBox: {
      title: '院内 全面禁煙',
      lines: ['病院の建物や敷地内ではたばこを吸えません。']
    },
    options: [
      { label: '1', jp: '病院の入り口でたばこを売っている。', en: 'Menjual rokok di pintu masuk rumah sakit.' },
      { label: '2', jp: '病院の中ではたばこを吸ってはいけない。', en: 'Dilarang merokok di dalam area rumah sakit.' },
      { label: '3', jp: '昼休みだけたばこを吸ってもいい。', en: 'Boleh merokok hanya saat jam istirahat siang.' },
      { label: '4', jp: '待合室の中だけたばこが吸える。', en: 'Boleh merokok hanya di ruang tunggu.' },
    ],
    correctIndex: 1,
    explanation: '全面禁煙 (ぜんめんきんえん) berarti dilarang merokok sepenuhnya di seluruh area bangunan/halaman.',
    takeaway: '禁煙 (きんえん) = dilarang merokok; 喫煙所 (きつえんじょ) = area khusus merokok.'
  },

  // =========================================================================
  // BAGIAN 2: PERCAKAPAN DAN EKSPRESI (KAIWA / HYOGEN) — 13 SOAL
  // =========================================================================
  {
    id: 'jft1_q14',
    section: 'Conversation & Expression',
    questionType: 'context-vocab',
    promptInstruction: 'Pilih bentuk kata kerja yang paling tepat untuk mengisi percakapan berikut.',
    stemJp: '（職場で）\n先輩：「お客さんが来る前に、会議室をきれいに（　　　）ね。」\nあなた：「はい、すぐ掃除します。」',
    stemReading: 'せんぱい：「おきゃくさんが くる まえに、かいぎしつを きれいに（　　　）ね。」',
    options: [
      { label: '1', jp: '掃除してみて', en: 'coba membersihkan' },
      { label: '2', jp: '掃除してしまって', en: 'terlanjur membersihkan' },
      { label: '3', jp: '掃除しておいて', en: 'bersihkan lebih dulu (persiapan)' },
      { label: '4', jp: '掃除しにくくて', en: 'sulit dibersihkan' },
    ],
    correctIndex: 2,
    explanation: 'Meminta melakukan sesuatu sebagai persiapan sebelum tamu datang memakai pola 〜ておく → 掃除しておいてね.',
    takeaway: '〜ておきます / 〜ておいて sangat sering dipakai di tempat kerja untuk instruksi persiapan.'
  },
  {
    id: 'jft1_q15',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih ungkapan yang paling alami untuk mengisi (　　　).',
    stemJp: '（玄関で、出かけるとき）\nあなた：「じゃあ、行ってきます。」\nルームメイト：「（　　　）。」',
    options: [
      { label: '1', jp: '行ってらっしゃい', en: 'Hati-hati di jalan / Selamat berangkat' },
      { label: '2', jp: 'お帰りなさい', en: 'Selamat datang kembali' },
      { label: '3', jp: 'お先に失礼します', en: 'Permisi pulang duluan' },
      { label: '4', jp: 'ごちそうさまでした', en: 'Terima kasih atas makanannya' },
    ],
    correctIndex: 0,
    explanation: 'Balasan standar saat seseorang berpamitan berangkat (行ってきます) adalah 「行ってらっしゃい」.',
    takeaway: 'Pasangan salam rumah/asrama: 行ってきます ↔ 行ってらっしゃい; ただいま ↔ お帰りなさい.'
  },
  {
    id: 'jft1_q16',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih ungkapan izin yang tepat di ruang kelas atau kantor.',
    stemJp: '（会議室で）\nあなた：「すみません、少し暑いので、窓を（　　　）。」\n同僚：「ええ、いいですよ。」',
    options: [
      { label: '1', jp: '開けなくてもいいですか', en: 'Tidak perlu membuka?' },
      { label: '2', jp: '開けてはいけませんか', en: 'Tidakkah dilarang membuka?' },
      { label: '3', jp: '開けてもいいですか', en: 'Bolehkah saya membuka jendela?' },
      { label: '4', jp: '開けてしまいましたか', en: 'Terlanjur membuka?' },
    ],
    correctIndex: 2,
    explanation: 'Meminta izin dengan sopan menggunakan 〜てもいいですか (開けてもいいですか).',
    takeaway: 'Alasan dengan 〜ので + izin 〜てもいいですか adalah pola percakapan A2 yang sangat sopan.'
  },
  {
    id: 'jft1_q17',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih respons yang tepat saat menanggapi ucapan terima kasih rekan.',
    stemJp: '（職場で）\n後輩：「この機械の使い方、教えてくださってありがとうございます。」\nあなた：「（　　　）。わからないことがあったら、また聞いてね。」',
    options: [
      { label: '1', jp: 'お大事にどうぞ', en: 'Semoga lekas sembuh' },
      { label: '2', jp: 'こちらこそすみません', en: 'Saya juga minta maaf' },
      { label: '3', jp: 'はい、いただきます', en: 'Ya, selamat makan' },
      { label: '4', jp: 'いいえ、どういたしまして', en: 'Tidak masalah, sama-sama' },
    ],
    correctIndex: 3,
    explanation: 'Membalas ucapan terima kasih dari junior/teman dengan 「いいえ、どういたしまして」 atau 「いえいえ、とんでもないです」.',
    takeaway: 'Selalu ucapkan balasan ramah agar percakapan terasa alami.'
  },
  {
    id: 'jft1_q18',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih ungkapan yang tepat saat mengunjungi rekan yang sedang sakit.',
    stemJp: '（同僚から「風邪で休みます」と連絡が来た）\nあなた：「そうですか。大変ですね。ゆっくり休んで、（　　　）。」',
    options: [
      { label: '1', jp: 'お邪魔します', en: 'Permisi bertamu' },
      { label: '2', jp: 'おめでとうございます', en: 'Selamat' },
      { label: '3', jp: 'いらっしゃいませ', en: 'Selamat datang' },
      { label: '4', jp: 'お大事に', en: 'Semoga lekas sembuh / Jaga kesehatan' },
    ],
    correctIndex: 3,
    explanation: 'Ucapan empati kepada orang yang sakit atau cedera di Jepang adalah 「お大事に」(おだいじに) / 「お大事になさってください」.',
    takeaway: '「お大事に」 juga diucapkan oleh petugas klinik/apotek saat pasien pulang.'
  },
  {
    id: 'jft1_q19',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih kalimat yang tepat saat memesan makanan di restoran.',
    stemJp: '（レストランで）\nあなた：「すみません、メニューを（　　　）。」\n店員：「はい、かしこまりました。すぐお持ちします。」',
    options: [
      { label: '1', jp: '見ないでください', en: 'Jangan dilihat' },
      { label: '2', jp: '見せていただけますか', en: 'Bisakah saya melihat menunya?' },
      { label: '3', jp: '見たことがありますか', en: 'Apakah pernah melihat?' },
      { label: '4', jp: '見せてはいけません', en: 'Tidak boleh memperlihatkan' },
    ],
    correctIndex: 1,
    explanation: 'Meminta pelayan membawakan/memperlihatkan menu dengan sopan memakai 〜ていただけますか.',
    takeaway: '〜ていただけますか adalah bentuk permintaan yang lebih sopan dari 〜てください.'
  },
  {
    id: 'jft1_q20',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih respons yang tepat saat datang terlambat menemui teman.',
    stemJp: '（駅で待ち合わせ）\nあなた：「ごめん！電車が遅れて、（　　　）。」\n友達：「ううん、私も今来たところだよ。」',
    options: [
      { label: '1', jp: '待たせてごめんね', en: 'Maaf sudah membuatmu menunggu' },
      { label: '2', jp: 'また忘れましたか', en: 'Apakah lupa lagi?' },
      { label: '3', jp: '早く来てありがとう', en: 'Terima kasih datang cepat' },
      { label: '4', jp: '遅刻してはいけません', en: 'Tidak boleh terlambat' },
    ],
    correctIndex: 0,
    explanation: 'Meminta maaf kepada teman karena membuatnya menunggu: 「待たせてごめんね」 atau secara sopan 「お待たせしてすみません」.',
    takeaway: 'Teman biasanya menjawab ramah dengan 「ううん、私も今来たところ」 ("Aku juga baru saja sampai").'
  },
  {
    id: 'jft1_q21',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih kalimat yang paling tepat saat bertanya arti kata Jepang.',
    stemJp: '（工場で、指示書を見て）\nあなた：「すみません、先輩。この「消毒」という漢字は（　　　）。」\n先輩：「ああ、それは『しょうどく』と読みますよ。」',
    options: [
      { label: '1', jp: 'いくらですか', en: 'Berapa harganya?' },
      { label: '2', jp: 'どこにありますか', en: 'Di mana letaknya?' },
      { label: '3', jp: 'だれが書きましたか', en: 'Siapa yang menulis?' },
      { label: '4', jp: '何と読みますか', en: 'Bagaimana cara membacanya?' },
    ],
    correctIndex: 3,
    explanation: 'Karena jawaban senior adalah cara baca 『しょうどく』, pertanyaan yang tepat adalah 「何と読みますか」.',
    takeaway: 'Gunakan 「〜はどういう意味ですか」 untuk tanya arti, dan 「〜は何と読みますか」 untuk tanya cara baca.'
  },
  {
    id: 'jft1_q22',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih ucapan yang tepat saat berkunjung ke rumah teman Jepang.',
    stemJp: '（友達の家の玄関で）\n友達：「どうぞ、上がってください。」\nあなた：「ありがとうございます。（　　　）。」',
    options: [
      { label: '1', jp: 'お邪魔します', en: 'Permisi masuk (bertamu)' },
      { label: '2', jp: 'お邪魔しました', en: 'Permisi pulang (selesai bertamu)' },
      { label: '3', jp: 'ただいま', en: 'Saya pulang (ke rumah sendiri)' },
      { label: '4', jp: 'ごめんください', en: 'Permisi (memanggil dari luar)' },
    ],
    correctIndex: 0,
    explanation: 'Saat melangkah masuk ke rumah orang lain di Jepang, ucapkan 「お邪魔します」(ojama shimasu).',
    takeaway: 'Saat pulang dari bertamu baru ucapkan 「お邪魔しました」 (bentuk lampau).'
  },
  {
    id: 'jft1_q23',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih saran yang tepat saat teman terlihat lelah dan pusing.',
    stemJp: '（休憩室で）\n同僚：「朝から頭が痛くて、少し熱もあるみたいなんです。」\nあなた：「それは大変ですね。今日は無理をしないで、（　　　）。」',
    options: [
      { label: '1', jp: 'もっと残業したほうがいいですよ', en: 'Sebaiknya lembur lebih banyak' },
      { label: '2', jp: '早く帰ったほうがいいですよ', en: 'Sebaiknya cepat pulang saja' },
      { label: '3', jp: '病院へ行ってはいけませんよ', en: 'Dilarang pergi ke rumah sakit' },
      { label: '4', jp: '薬を飲まなくてもいいですよ', en: 'Tidak perlu minum obat' },
    ],
    correctIndex: 1,
    explanation: 'Memberi nasihat peduli memakai bentuk た + ほうがいいですよ: 「早く帰ったほうがいいですよ」.',
    takeaway: '無理をしないで (jangan memaksakan diri) sering diikuti saran 休んだほうがいい / 帰ったほうがいい.'
  },
  {
    id: 'jft1_q24',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih pertanyaan yang tepat di bank/ATM.',
    stemJp: '（銀行の窓口で）\nあなた：「すみません、新しく口座を（　　　）、何が必要ですか。」\n係の人：「在留カードと印鑑をお持ちください。」',
    options: [
      { label: '1', jp: '作りましたが', en: 'Saya sudah membuat, ...' },
      { label: '2', jp: '作りたいんですが', en: 'Saya ingin membuat (rekening), ...' },
      { label: '3', jp: '作ってはいませんが', en: 'Saya tidak membuat, ...' },
      { label: '4', jp: '作りたくないんですが', en: 'Saya tidak mau membuat, ...' },
    ],
    correctIndex: 1,
    explanation: 'Menyampaikan tujuan di loket pelayanan memakai 〜たいんですが (作りたいんですが = saya ingin membuat...).',
    takeaway: 'Akhiran 〜んですが memberi ruang sopan sebelum bertanya syarat atau prosedur.'
  },
  {
    id: 'jft1_q25',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih respons yang tepat saat membeli tiket kereta.',
    stemJp: '（駅の切符売り場で）\nあなた：「すみません、ICカードに（　　　）んですが、どうすればいいですか。」\n駅員：「あちらの機械にお金を入れて『チャージ』を押してください。」',
    options: [
      { label: '1', jp: '遅刻したい', en: 'ingin terlambat' },
      { label: '2', jp: '両替しない', en: 'tidak menukar uang' },
      { label: '3', jp: 'チャージしたい', en: 'ingin mengisi saldo' },
      { label: '4', jp: '修理したい', en: 'ingin memperbaiki' },
    ],
    correctIndex: 2,
    explanation: 'Mengisi saldo kartu transportasi (Suica/PASMO/ICOCA) disebut チャージする (chāji suru).',
    takeaway: 'Di mesin tiket stasiun, tombol isi ulang bertuliskan 「チャージ」.'
  },
  {
    id: 'jft1_q26',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih ungkapan penawaran bantuan yang sopan kepada pelanggan atau tamu.',
    stemJp: '（ホテルのフロントで、お客さんが重いスーツケースを持っている）\nスタッフ：「（　　　）。」\nお客さん：「ありがとうございます。助かります。」',
    options: [
      { label: '1', jp: '荷物を持ってください', en: 'Tolong bawa barangnya' },
      { label: '2', jp: 'お荷物をお持ちしましょうか', en: 'Bolehkah saya bawakan barang Anda?' },
      { label: '3', jp: '荷物を置いてはいけません', en: 'Dilarang menaruh barang' },
      { label: '4', jp: '荷物を捨てましょうか', en: 'Mari kita buang barangnya' },
    ],
    correctIndex: 1,
    explanation: 'Menawarkan bantuan secara halus dan profesional memakai 〜ましょうか atau bentuk hormat お〜しましょうか.',
    takeaway: 'お荷物をお持ちしましょうか = ungkapan keramahtamahan standar di hotel/toko.'
  },

  // =========================================================================
  // BAGIAN 3: MENDENGARKAN (CHOUKAI) — 12 SOAL
  // =========================================================================
  {
    id: 'jft1_q27',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan dua teman. Hari apa mereka akan makan bersama?',
    stemJp: '質問：二人は何曜日に一緒に晩ごはんを食べますか。',
    audioDialogue: [
      { speaker: 'Narration', jp: '会社の前で、男の人と女の人が話しています。二人は何曜日に一緒に晩ごはんを食べますか。', en: 'Di depan kantor, seorang pria dan wanita sedang berbicara. Hari apa mereka makan malam bersama?' },
      { speaker: 'A', jp: 'さくらさん、お疲れさまです。今週の金曜日、仕事が終わったあと、駅前の新しい店で一緒に晩ごはんを食べませんか。', en: 'Sakura, terima kasih kerja kerasnya. Jumat minggu ini setelah selesai kerja, mau makan malam bersama di kedai baru depan stasiun?' },
      { speaker: 'B', jp: 'あ、いいですね。でも、すみません、金曜日はちょっと家族と用事があるんです。次の日の土曜日はどうですか。', en: 'Oh, bagus ya. Tapi maaf, Jumat saya ada urusan dengan keluarga. Bagaimana kalau besoknya, hari Sabtu?' },
      { speaker: 'A', jp: '土曜日ですか。えっと、午後は買い物に行きますが、夜なら空いていますよ。', en: 'Sabtu ya. Hmm, siang saya belanja, tapi kalau malam kosong kok.' },
      { speaker: 'B', jp: 'よかった！じゃあ、土曜日の午後六時に北口の改札の前で会いましょう。', en: 'Syukurlah! Kalau begitu, ketemu hari Sabtu pukul 6 sore di depan gerbang tiket Pintu Utara.' },
      { speaker: 'Narration', jp: '質問です。二人は何曜日に一緒に晩ごはんを食べますか。', en: 'Pertanyaan: Hari apa mereka makan malam bersama?' }
    ],
    options: [
      { label: '1', jp: '木曜日', en: 'Kamis' },
      { label: '2', jp: '土曜日', en: 'Sabtu' },
      { label: '3', jp: '金曜日', en: 'Jumat' },
      { label: '4', jp: '日曜日', en: 'Minggu' },
    ],
    correctIndex: 1,
    explanation: 'Jumat tidak bisa karena ada urusan keluarga, sehingga mereka sepakat bertemu hari Sabtu (土曜日) jam 6 sore.',
    takeaway: 'Cek selalu hari pengganti setelah lawan bicara menolak tawaran pertama.'
  },
  {
    id: 'jft1_q28',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan di tempat kerja dan perhatikan denah ruang. Di mana buku panduan (説明書) diletakkan?',
    stemJp: '質問：機械の説明書はどこにありますか。',
    visual: 'map-office-manual',
    audioDialogue: [
      { speaker: 'Narration', jp: '職場で、新しい社員が先輩に聞いています。機械の説明書はどこにありますか。', en: 'Di tempat kerja, karyawan baru bertanya kepada senior. Di mana buku panduan mesin?' },
      { speaker: 'A', jp: 'すみません、先輩。このコピー機の紙がつまってしまって…。説明書はどこにありますか。', en: 'Permisi, senior. Kertas mesin fotokopi ini macet... Di mana buku panduannya?' },
      { speaker: 'B', jp: 'えっと、机の下の引き出しを見ましたか。いつもそこに入れているんですが。', en: 'Hmm, sudah cek laci di bawah meja? Biasanya ditaruh di situ.' },
      { speaker: 'A', jp: 'はい、見ましたが、ありませんでした。休憩室のテーブルにもなかったです。', en: 'Ya, sudah saya lihat tapi tidak ada. Di meja ruang istirahat juga tidak ada.' },
      { speaker: 'B', jp: 'あ、ごめんなさい！昨日私が使ったあと、棚の一番上の箱の中にしまったんでした。見てみてください。', en: 'Oh, maaf! Kemarin setelah saya pakai, saya simpan di dalam kotak di rak paling atas. Coba lihat.' },
      { speaker: 'A', jp: 'あ、ありました！使ったら、また元の場所に戻しますね。', en: 'Oh, ketemu! Setelah dipakai nanti saya kembalikan ke tempat semula.' },
      { speaker: 'Narration', jp: '質問です。機械の説明書はどこにありますか。', en: 'Pertanyaan: Di mana buku panduan mesin berada?' }
    ],
    options: [
      { label: '1', jp: '机の下の引き出し', en: 'Laci di bawah meja' },
      { label: '2', jp: 'ゴミ箱の横', en: 'Di samping tempat sampah' },
      { label: '3', jp: '休憩室のテーブル', en: 'Meja ruang istirahat' },
      { label: '4', jp: '棚の一番上の箱の中', en: 'Di dalam kotak rak paling atas' },
    ],
    correctIndex: 3,
    explanation: 'Senior mengingat bahwa buku panduan disimpan di dalam kotak di rak paling atas (棚の一番上の箱の中), bukan di laci bawah meja.',
    takeaway: 'Posisi benda seperti 上・下・中・横 sering muncul pada soal Choukai tempat kerja.'
  },
  {
    id: 'jft1_q29',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan di konter toko roti. Berapa total yang dibayar perempuan itu?',
    stemJp: '質問：女の人は全部でいくら払いますか。',
    audioDialogue: [
      { speaker: 'Narration', jp: 'パン屋で、女の人と店員が話しています。女の人は全部でいくら払いますか。', en: 'Di toko roti, seorang wanita dan pelayan berbicara. Berapa total yang dibayar wanita tersebut?' },
      { speaker: 'A', jp: 'すみません、この食パンを一つと、アンパンを二つください。', en: 'Permisi, saya mau roti tawar ini satu dan roti kacang merah dua.' },
      { speaker: 'B', jp: 'ありがとうございます。食パンが300円、アンパンが一つ150円ですので、パンは合わせて600円になります。', en: 'Terima kasih. Roti tawar 300 yen, roti kacang merah satunya 150 yen, jadi total rotinya 600 yen.' },
      { speaker: 'B', jp: 'レジ袋は有料で五円になりますが、ご利用になりますか。', en: 'Kantong belanja berbayar 5 yen, apakah perlu?' },
      { speaker: 'A', jp: 'あ、自分のバッグを忘れてしまったので、袋を一枚お願いします。', en: 'Oh, tas sendiri tertinggal, jadi tolong satu lembar kantong.' },
      { speaker: 'B', jp: 'かしこまりました。袋代が五円ですので、全部で605円になります。', en: 'Baik. Biaya kantong 5 yen, jadi semuanya menjadi 605 yen.' },
      { speaker: 'Narration', jp: '質問です。女の人は全部でいくら払いますか。', en: 'Pertanyaan: Berapa total yang dibayar wanita tersebut?' }
    ],
    options: [
      { label: '1', jp: '450円', en: '450 yen' },
      { label: '2', jp: '605円', en: '605 yen' },
      { label: '3', jp: '600円', en: '600 yen' },
      { label: '4', jp: '610円', en: '610 yen' },
    ],
    correctIndex: 1,
    explanation: 'Total roti 600 yen ditambah biaya kantong plastik 5 yen menjadi 605 yen (合計605円).',
    takeaway: 'Dengarkan hingga akhir dialog kasir untuk memastikan apakah ada tambahan biaya kantong (袋代).'
  },
  {
    id: 'jft1_q30',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan pesan di loket klinik. Apa yang harus dilakukan pasien sekarang?',
    stemJp: '質問：男の人はこれからまず何をしますか。',
    audioDialogue: [
      { speaker: 'Narration', jp: '病院の受付で、男の人と受付の人が話しています。男の人はこれからまず何をしますか。', en: 'Di resepsionis klinik, pria dan petugas berbicara. Apa yang harus dilakukan pria itu terlebih dahulu?' },
      { speaker: 'A', jp: 'すみません、今日初めて来たんですが、熱とのどの痛みがあります。', en: 'Permisi, hari ini pertama kali saya datang, saya demam dan sakit tenggorokan.' },
      { speaker: 'B', jp: 'いらっしゃいませ。まず保険証をお預かりします。お持ちですか。', en: 'Selamat datang. Pertama saya terima kartu asuransinya. Anda membawanya?' },
      { speaker: 'A', jp: 'はい、これです。お願いします。', en: 'Ya, ini dia. Tolong ya.' },
      { speaker: 'B', jp: 'ありがとうございます。では次に、こちらの紙にお名前とご住所、それから今の症状を書いてお待ちください。お熱はあとで看護師が測りますね。', en: 'Terima kasih. Berikutnya, silakan tulis nama, alamat, dan gejala saat ini di formulir ini sambil menunggu. Suhu tubuh nanti diukur oleh perawat.' },
      { speaker: 'Narration', jp: '質問です。男の人はこれからまず何をしますか。', en: 'Pertanyaan: Apa yang harus dilakukan pria itu sekarang?' }
    ],
    options: [
      { label: '1', jp: '体温計を買いに行く', en: 'Pergi membeli termometer' },
      { label: '2', jp: '薬局へ行って薬をもらう', en: 'Pergi ke apotek mengambil obat' },
      { label: '3', jp: '用紙に名前と症状を書く', en: 'Menulis nama dan gejala di formulir' },
      { label: '4', jp: '家に帰って寝る', en: 'Pulang ke rumah dan tidur' },
    ],
    correctIndex: 2,
    explanation: 'Ia baru saja menyerahkan kartu asuransi («これです»), jadi langkah berikutnya adalah menulis nama dan gejala di formulir.',
    takeaway: 'Perhatikan tindakan apa yang sudah selesai dilakukan dalam dialog.'
  },
  {
    id: 'jft1_q31',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan tentang cuaca. Apa yang dibawa laki-laki itu sebelum keluar rumah?',
    stemJp: '質問：男の人は何を持って出かけますか。',
    audioDialogue: [
      { speaker: 'Narration', jp: '家の中で、男の人と女の人が話しています。男の人は何を持って出かけますか。', en: 'Di rumah, pria dan wanita berbicara. Apa yang dibawa pria itu saat keluar?' },
      { speaker: 'A', jp: 'あ、外はよく晴れていますね。今日はいい天気だから、厚いコートも傘もいらないかな。', en: 'Oh, di luar cerah sekali ya. Cuaca bagus begini kayaknya tidak perlu mantel tebal maupun payung.' },
      { speaker: 'B', jp: 'ちょっと待って。さっきテレビの天気予報を見たら、夕方から急に雨が降るそうですよ。', en: 'Tunggu sebentar. Tadi saya lihat ramalan cuaca di TV, katanya mulai sore akan turun hujan mendadak.' },
      { speaker: 'A', jp: '本当ですか。今はこんなに明るいのに。長い傘は邪魔だから、小さい折りたたみ傘を持っていこうかな。', en: 'Benarkah? Padahal sekarang terang begini. Payung panjang merepotkan, saya bawa payung lipat kecil saja.' },
      { speaker: 'B', jp: 'ええ、それがいいですね。帽子やサングラスはいらないと思いますよ。', en: 'Ya, itu bagus. Topi dan kacamata hitam kayaknya tidak perlu.' },
      { speaker: 'A', jp: 'わかりました。じゃあ、折りたたみ傘だけカバンに入れていきます。', en: 'Mengerti. Kalau begitu payung lipat saja yang saya masukkan ke tas.' },
      { speaker: 'Narration', jp: '質問です。男の人は何を持って出かけますか。', en: 'Pertanyaan: Apa yang dibawa pria itu saat keluar rumah?' }
    ],
    visualOnlyOptions: true,
    options: [
      { label: '1', jp: '厚いコート', en: 'Mantel tebal', visual: 'opt-heavy-coat' },
      { label: '2', jp: '折りたたみ傘', en: 'Payung lipat', visual: 'opt-folding-umbrella' },
      { label: '3', jp: '帽子とサングラス', en: 'Topi dan kacamata hitam', visual: 'opt-hat-sunglasses' },
      { label: '4', jp: '何も持っていかない', en: 'Tidak membawa apa-apa', visual: 'opt-empty-hands' },
    ],
    correctIndex: 1,
    explanation: 'Karena ramalan cuaca sore akan hujan, ia memasukkan payung lipat (折りたたみ傘) ke tasnya.',
    takeaway: '折りたたみ傘 (おりたたみがさ) = payung lipat.'
  },
  {
    id: 'jft1_q32',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan di kantor. Kapan rapatnya akan dimulai?',
    stemJp: '質問：会議は何時から始まりますか。',
    audioDialogue: [
      { speaker: 'Narration', jp: '会社で、男の人と女の人が会議の時間について話しています。会議は何時から始まりますか。', en: 'Di kantor, pria dan wanita membicarakan jadwal rapat. Pukul berapa rapat dimulai?' },
      { speaker: 'A', jp: '田中さん、今日の営業部の会議、午後二時からでしたよね。もうすぐですね。', en: 'Tanaka, rapat bagian penjualan hari ini pukul 2 siang kan ya? Sebentar lagi nih.' },
      { speaker: 'B', jp: 'あ、それなんですが、さっき部長から急な連絡があって、時間が変わったんです。', en: 'Oh, soal itu, tadi ada kabar mendadak dari kepala departemen, waktunya berubah.' },
      { speaker: 'A', jp: 'えっ、早くなったんですか。午後一時からですか。', en: 'Lho, dimajukan? Jadi pukul 1 siang?' },
      { speaker: 'B', jp: 'いいえ、逆です。お客さんが遅れるので、一時間遅れて午後三時からになりました。場所は変わらず三階の会議室です。', en: 'Bukan, kebalikannya. Karena tamu terlambat, diundur satu jam menjadi pukul 3 sore. Tempatnya tetap di ruang rapat lantai 3.' },
      { speaker: 'A', jp: '三時ですね。教えてくれてありがとうございます。', en: 'Jam 3 ya. Terima kasih sudah memberi tahu.' },
      { speaker: 'Narration', jp: '質問です。会議は何時から始まりますか。', en: 'Pertanyaan: Rapat dimulai pukul berapa?' }
    ],
    visualOnlyOptions: true,
    options: [
      { label: '1', jp: '午後 3:00', en: '15.00 sore', visual: 'opt-clock-300' },
      { label: '2', jp: '午後 2:00', en: '14.00 siang', visual: 'opt-clock-200' },
      { label: '3', jp: '午後 1:00', en: '13.00 siang', visual: 'opt-clock-100' },
      { label: '4', jp: '午後 4:00', en: '16.00 sore', visual: 'opt-clock-400' },
    ],
    correctIndex: 0,
    explanation: 'Rapat yang semula pukul 14.00 diundur 1 jam menjadi pukul 15.00 (午後三時).',
    takeaway: 'Perhatikan perubahan jadwal seperti 「一時間遅れて〜になりました」.'
  },
  {
    id: 'jft1_q33',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan tentang hobi akhir pekan. Apa yang biasa dilakukan perempuan itu pada hari Minggu?',
    stemJp: '質問：女の人は日曜日によく何をしますか。',
    audioDialogue: [
      { speaker: 'Narration', jp: '休憩室で、男の人とマリアさんが話しています。マリアさんは日曜日によく何をしますか。', en: 'Di ruang istirahat, pria dan Maria sedang mengobrol. Apa yang biasa dilakukan Maria pada hari Minggu?' },
      { speaker: 'A', jp: 'マリアさんは休みの日、いつもどんなことをして過ごしていますか。', en: 'Maria, pada hari libur biasanya menghabiskan waktu dengan melakukan apa?' },
      { speaker: 'B', jp: 'そうですね。土曜日はたいてい部屋の掃除や洗濯をしたり、スーパーへ買い物に行ったりします。', en: 'Hmm, hari Sabtu biasanya saya bersih-bersih kamar, mencuci baju, atau pergi belanja ke supermarket.' },
      { speaker: 'A', jp: 'へえ、じゃあ日曜日も家でゆっくりしているんですか。', en: 'Wah, kalau begitu hari Minggu juga santai di rumah?' },
      { speaker: 'B', jp: 'いいえ、日曜日は外に出ることが多いです。友達と公園でテニスをしたり、そのあとカフェでおしゃべりしたりしていますよ。', en: 'Tidak, hari Minggu lebih sering keluar. Main tenis di taman bersama teman, lalu setelah itu ngobrol di kafe.' },
      { speaker: 'Narration', jp: '質問です。女の人は日曜日によく何をしますか。', en: 'Pertanyaan: Apa yang biasa dilakukan wanita itu pada hari Minggu?' }
    ],
    options: [
      { label: '1', jp: '友達とテニスをしたりカフェへ行ったりする', en: 'Main tenis atau pergi ke kafe bersama teman' },
      { label: '2', jp: '部屋の掃除や洗濯をする', en: 'Membersihkan kamar dan mencuci' },
      { label: '3', jp: '一日中家で寝ている', en: 'Tidur seharian di rumah' },
      { label: '4', jp: 'アルバイトをする', en: 'Bekerja paruh waktu' },
    ],
    correctIndex: 0,
    explanation: 'Bersih-bersih dan mencuci dilakukan hari Sabtu; hari Minggu ia main tenis di taman atau pergi ke kafe bersama teman.',
    takeaway: 'Bedakan kegiatan hari Sabtu (土曜日) dan hari Minggu (日曜日) pada soal rutinitas.'
  },
  {
    id: 'jft1_q34',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan di minimarket. Bagaimana pelanggan itu membayar?',
    stemJp: '質問：お客さんはどうやってお金を払いますか。',
    audioDialogue: [
      { speaker: 'Narration', jp: 'コンビニのレジで、店員とお客さんが話しています。お客さんはどうやってお金を払いますか。', en: 'Di kasir konbini, kasir dan pelanggan berbicara. Bagaimana pelanggan membayar?' },
      { speaker: 'A', jp: 'お待たせいたしました。お会計は全部で850円になります。お支払い方法はどうなさいますか。', en: 'Terima kasih telah menunggu. Total semuanya 850 yen. Metode pembayarannya pakai apa?' },
      { speaker: 'B', jp: 'えっと、現金が足りないので、クレジットカードは使えますか。ポイントカードもありますけど。', en: 'Hmm, uang tunai saya kurang, apakah kartu kredit bisa dipakai? Saya juga punya kartu poin.' },
      { speaker: 'A', jp: 'はい、クレジットカードもご利用いただけます。ポイントはお付けだけにして、お支払いはカードになさいますか。', en: 'Ya, kartu kredit bisa digunakan. Jadi poinnya ditambah saja, dan pembayarannya memakai kartu?' },
      { speaker: 'B', jp: 'はい、それでお願いします。', en: 'Ya, tolong begitu.' },
      { speaker: 'A', jp: 'かしこまりました。こちらの機械にカードを差し込んでください。', en: 'Baik. Silakan masukkan kartu ke mesin ini.' },
      { speaker: 'Narration', jp: '質問です。お客さんはどうやってお金を払いますか。', en: 'Pertanyaan: Bagaimana pelanggan itu membayar?' }
    ],
    visualOnlyOptions: true,
    options: [
      { label: '1', jp: '現金で払う', en: 'Membayar tunai', visual: 'opt-pay-cash' },
      { label: '2', jp: 'ポイントだけで払う', en: 'Membayar hanya dengan poin', visual: 'opt-pay-points' },
      { label: '3', jp: 'クレジットカードで払う', en: 'Membayar dengan kartu kredit', visual: 'opt-pay-card' },
      { label: '4', jp: '銀行振込で払う', en: 'Membayar dengan transfer bank', visual: 'opt-pay-bank' },
    ],
    correctIndex: 2,
    explanation: 'Karena uang tunai kurang, pelanggan membayar dengan kartu kredit (クレジットカード), sedangkan kartu poin hanya untuk mencatat poin.',
    takeaway: 'お支払い方法 (おしはらいほうほう) = metode pembayaran.'
  },
  {
    id: 'jft1_q35',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan pengumuman di pusat perbelanjaan. Apa yang ditemukan di lantai 1?',
    stemJp: '質問：店員は何についてアナウンスしていますか。',
    audioDialogue: [
      { speaker: 'Narration', jp: 'デパートで、店員がアナウンスをしています。店員は何についてアナウンスしていますか。', en: 'Di pusat perbelanjaan, pegawai membuat pengumuman. Tentang apakah pengumuman tersebut?' },
      { speaker: 'A', jp: 'ご来店中のお客様にお知らせいたします。', en: 'Pemberitahuan bagi para pengunjung yang sedang berbelanja.' },
      { speaker: 'A', jp: 'ただいま一階のエレベーターの前で、黒い財布の落とし物が見つかりました。二階の案内所でお預かりしております。', en: 'Baru saja ditemukan barang terjatuh berupa dompet hitam di depan lift lantai 1. Barang tersebut disimpan di pusat informasi lantai 2.' },
      { speaker: 'A', jp: 'お心当たりのある方は、二階の案内所までお越しください。なお、本日は夜八時まで営業しております。', en: 'Bagi yang merasa memiliki, silakan datang ke pusat informasi lantai 2. Sebagai tambahan, hari ini toko buka hingga pukul 8 malam.' },
      { speaker: 'Narration', jp: '質問です。店員は何についてアナウンスしていますか。', en: 'Pertanyaan: Tentang apa pegawai tersebut membuat pengumuman?' }
    ],
    options: [
      { label: '1', jp: '店がもうすぐ閉まること', en: 'Toko akan segera tutup' },
      { label: '2', jp: 'エレベーターが故障したこと', en: 'Lift sedang rusak' },
      { label: '3', jp: '二階でセールが始まったこと', en: 'Diskon dimulai di lantai 2' },
      { label: '4', jp: '黒い財布が見つかったこと', en: 'Ditemukannya dompet hitam' },
    ],
    correctIndex: 3,
    explanation: 'Pengumuman utama adalah barang temuan berupa dompet hitam (黒い財布) di depan lift lantai 1.',
    takeaway: 'お心当たりのある方 = bagi yang merasa kehilangan / memiliki barang tersebut.'
  },
  {
    id: 'jft1_q36',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan dan perhatikan peta rute menuju balai kota. Naik apa yang lebih cepat?',
    stemJp: '質問：市役所へ行くには、何で行くのが一番速いですか。',
    visual: 'map-cityhall-transit',
    audioDialogue: [
      { speaker: 'Narration', jp: '駅の前で、女の人が男の人に聞いています。市役所へ行くには、何で行くのが一番速いですか。', en: 'Di depan stasiun, seorang wanita bertanya kepada pria. Untuk ke balai kota, naik apa yang paling cepat?' },
      { speaker: 'A', jp: 'すみません、初めてこの町に来たんですが、ここから市役所までどうやって行けばいいですか。', en: 'Permisi, saya baru pertama kali ke kota ini, dari sini bagaimana cara ke balai kota?' },
      { speaker: 'B', jp: '市役所ですね。歩いて行くと25分ぐらいかかりますよ。地下鉄も走っていません。', en: 'Balai kota ya. Kalau jalan kaki butuh sekitar 25 menit. Kereta bawah tanah juga tidak lewat sini.' },
      { speaker: 'A', jp: 'そうですか。少し遠いですね。自転車を借りることもできますか。', en: 'Begitu ya. Agak jauh ya. Bisa pinjam sepeda?' },
      { speaker: 'B', jp: '自転車だと15分ぐらいかかりますが、駅前からバスに乗れば、10分で着きますよ。バスが一番速いです。', en: 'Kalau sepeda sekitar 15 menit, tapi kalau naik bus dari depan stasiun, 10 menit sudah sampai. Bus yang paling cepat.' },
      { speaker: 'A', jp: 'わかりました。じゃあ、バスで行きます。', en: 'Mengerti. Kalau begitu saya naik bus.' },
      { speaker: 'Narration', jp: '質問です。市役所へ行くには、何で行くのが一番速いですか。', en: 'Pertanyaan: Naik apa yang paling cepat untuk pergi ke balai kota?' }
    ],
    visualOnlyOptions: true,
    options: [
      { label: '1', jp: '歩いて行く', en: 'Jalan kaki', visual: 'opt-trans-walk' },
      { label: '2', jp: '地下鉄で行く', en: 'Naik kereta bawah tanah', visual: 'opt-trans-subway' },
      { label: '3', jp: '自転車で行く', en: 'Naik sepeda', visual: 'opt-trans-bike' },
      { label: '4', jp: 'バスで行く', en: 'Naik bus', visual: 'opt-trans-bus' },
    ],
    correctIndex: 3,
    explanation: 'Jalan kaki 25 menit, sepeda 15 menit, sedangkan naik bus hanya 10 menit (バスが一番速い).',
    takeaway: 'Bandingkan durasi perjalanan yang disebut dalam percakapan arah.'
  },
  {
    id: 'jft1_q37',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan di kantor tentang liburan. Apa yang dilakukan laki-laki itu saat liburan panjang?',
    stemJp: '質問：男の人はゴールデンウィークに何をしましたか。',
    audioDialogue: [
      { speaker: 'Narration', jp: '会社の食堂で、女の人と高橋さんが話しています。高橋さんはゴールデンウィークに何をしましたか。', en: 'Di kantin kantor, seorang wanita dan Takahashi berbicara. Apa yang dilakukan Takahashi saat Golden Week?' },
      { speaker: 'A', jp: '高橋さん、ゴールデンウィークはどこか旅行に行きましたか。前に北海道へ行きたいと言っていましたよね。', en: 'Takahashi-san, apakah Anda berwisata saat Golden Week? Sebelumnya bilang ingin ke Hokkaido kan?' },
      { speaker: 'B', jp: 'ええ、友達と北海道へ行きたかったんですが、飛行機のチケットがとても高くてやめました。', en: 'Ya, inginnya ke Hokkaido dengan teman, tapi tiket pesawat mahal sekali jadi batal.' },
      { speaker: 'A', jp: 'そうなんですか。じゃあ、毎日アルバイトか何かをしましたか。', en: 'Oh begitu. Jadi kerja paruh waktu setiap hari atau bagaimana?' },
      { speaker: 'B', jp: 'いいえ、仕事は休みでしたから、家でゆっくり映画を見たり、好きな料理を作ったりして過ごしました。', en: 'Tidak, kerja juga libur kok, jadi saya bersantai di rumah menonton film dan memasak masakan kesukaan.' },
      { speaker: 'Narration', jp: '質問です。男の人はゴールデンウィークに何をしましたか。', en: 'Pertanyaan: Apa yang dilakukan pria itu saat Golden Week?' }
    ],
    options: [
      { label: '1', jp: '北海道へ旅行に行った', en: 'Berwisata ke Hokkaido' },
      { label: '2', jp: '毎日会社で働いた', en: 'Bekerja di kantor setiap hari' },
      { label: '3', jp: '家で映画を見たり料理を作ったりした', en: 'Menonton film dan memasak di rumah' },
      { label: '4', jp: '友達の引っ越しを手伝った', en: 'Membantu teman pindahan' },
    ],
    correctIndex: 2,
    explanation: 'Ia ingin ke Hokkaido tapi batal karena tiket mahal, lalu bersantai di rumah menonton film dan memasak.',
    takeaway: 'Perhatikan pola 「〜たかったんですが、…やめました」 (ingin melakukan X, tetapi batal).'
  },
  {
    id: 'jft1_q38',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan pesan aturan kerja lembur. Apa yang harus dilakukan jika ingin lembur?',
    stemJp: '質問：残業したいとき、どうしなければなりませんか。',
    audioDialogue: [
      { speaker: 'Narration', jp: '工場の朝礼で、リーダーが話しています。残業したいとき、どうしなければなりませんか。', en: 'Saat apel pagi pabrik, pemimpin regu berbicara. Jika ingin lembur, apa yang harus dilakukan?' },
      { speaker: 'A', jp: 'みなさんにお知らせします。来月から残業のルールが変わりますので、よく聞いてください。', en: 'Pemberitahuan untuk semua. Mulai bulan depan aturan lembur berubah, jadi dengarkan baik-baik.' },
      { speaker: 'A', jp: 'これから残業したいときは、必ず午後四時までに班長に相談して、許可をもらってください。', en: 'Selanjutnya jika ingin lembur, wajib berkonsultasi dan mendapat izin dari ketua regu paling lambat pukul 4 sore.' },
      { speaker: 'A', jp: 'メールで連絡するだけではなく、直接話してから決めます。自分で勝手に残業してはいけませんよ。', en: 'Bukan hanya lewat email, tapi diputuskan setelah bicara langsung. Dilarang lembur sendiri tanpa izin.' },
      { speaker: 'Narration', jp: '質問です。残業したいとき、どうしなければなりませんか。', en: 'Pertanyaan: Apa yang harus dilakukan saat ingin lembur?' }
    ],
    options: [
      { label: '1', jp: '午後4時までに班長に相談して許可をもらう', en: 'Berkonsultasi dan minta izin ketua regu sebelum jam 4 sore' },
      { label: '2', jp: '許可がなくても自分で残業する', en: 'Lembur sendiri meski tanpa izin' },
      { label: '3', jp: '午後5時以降にメールを送る', en: 'Mengirim email setelah jam 5 sore' },
      { label: '4', jp: '来月から残業は一切禁止になる', en: 'Mulai bulan depan lembur dilarang total' },
    ],
    correctIndex: 0,
    explanation: 'Aturan mewajibkan konsultasi dan izin ketua regu (班長) paling lambat pukul 16.00 (午後四時まで).',
    takeaway: '勝手に (かってに) = seenaknya sendiri / tanpa izin.'
  },

  // =========================================================================
  // BAGIAN 4: MEMBACA (DOKKAI) — 12 SOAL
  // =========================================================================
  {
    id: 'jft1_q39',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca pemberitahuan pemadaman listrik berikut dan jawab pertanyaannya.',
    passageTitle: '停電（ていでん）のお知らせ',
    passageJp: 'さくらマンションにお住まいのみなさまへ\n\nいつも建物の管理にご協力いただき、ありがとうございます。\n電気設備の定期点検（てんけん）のため、次の日時に建物全体が停電します。\n日時：6月20日（日）午前10:00 〜 午後1:00\n\nこの時間はエレベーター、エアコン、共用の自動ドアが使えません。階段をご使用ください。\n冷蔵庫の中の食べ物がぬるくならないよう、ドアはできるだけ開けないでください。\n※ 雨の日でも点検は行います。問い合わせ：管理室 03-5555-0102',
    passageEn: 'Kepada penghuni Apartemen Sakura: Terima kasih atas kerja samanya. Karena pemeriksaan rutin peralatan listrik, seluruh gedung akan mati lampu pada Minggu 20 Juni pukul 10.00–13.00. Selama waktu ini lift, AC, dan pintu otomatis umum tidak dapat digunakan; silakan gunakan tangga. Agar makanan di kulkas tidak hangat, sebisa mungkin jangan buka pintu kulkas. *Pemeriksaan tetap dilakukan walau hujan. Kontak: Ruang Pengelola 03-5555-0102.',
    stemJp: '質問：6月20日の午前11時にできないことは何ですか。',
    options: [
      { label: '1', jp: '冷蔵庫のドアを閉めておくこと', en: 'Menutup pintu kulkas' },
      { label: '2', jp: '階段で外へ出ること', en: 'Keluar lewat tangga' },
      { label: '3', jp: 'エレベーターに乗ること', en: 'Naik lift' },
      { label: '4', jp: '部屋で本を読むこと', en: 'Membaca buku di kamar' },
    ],
    correctIndex: 2,
    explanation: 'Pukul 11.00 berada dalam rentang 10.00–13.00 saat listrik padam, sehingga lift dan AC tidak dapat dipakai.',
    takeaway: 'Cek jam kegiatan terhadap rentang waktu pengumuman.'
  },
  {
    id: 'jft1_q40',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca iklan lowongan kerja paruh waktu berikut dan jawab pertanyaannya.',
    passageTitle: 'アルバイト募集（パン屋「コトリ」）',
    passageJp: '焼きたてのパンを一緒に販売（はんばい）しませんか。明るい方を募集しています！\n・仕事内容：レジ、パンのふくろづめ、簡単な掃除\n・時間：朝7:00〜12:00（週3日からOK／シフト相談可）\n・時給：1,150円（研修期間1か月は1,100円）＋交通費一部支給\n・条件：日本語で簡単な会話ができる方。経験がなくても大丈夫です！\n・応募方法：写真付きの履歴書を持って、直接お店へお越しください。\n※ 火曜日は定休日ですのでご注意ください。担当：店長・森',
    passageEn: 'Lowongan Staf Penjualan Roti Toko Kotori! Tugas: Kasir, mengemas roti, bersih-bersih ringan. Jam: 07.00–12.00 (mulai 3 hari/minggu OK). Gaji per jam: 1.150 yen (training 1 bulan 1.100 yen) + tunjangan transport sebagian. Syarat: Bisa percakapan dasar bahasa Jepang, tanpa pengalaman OK! Cara melamar: Bawa CV berfoto langsung ke toko. *Perhatikan hari Selasa tutup rutin. PIC: Manajer Mori.',
    stemJp: '質問：この仕事に応募したい人は、どうしなければなりませんか。',
    options: [
      { label: '1', jp: '火曜日の朝7時に電話する。', en: 'Menelepon hari Selasa jam 7 pagi.' },
      { label: '2', jp: 'メールで履歴書を送る。', en: 'Mengirim CV melalui email.' },
      { label: '3', jp: 'パン屋で働いた経験が必ず必要だ。', en: 'Wajib punya pengalaman bekerja di toko roti.' },
      { label: '4', jp: '火曜日以外の日に、履歴書を持ってお店へ行く。', en: 'Datang langsung ke toko membawa CV selain hari Selasa.' },
    ],
    correctIndex: 3,
    explanation: 'Pelamar diminta membawa 履歴書 langsung ke toko, namun hari Selasa adalah 定休日 (tutup rutin).',
    takeaway: 'Perhatikan catatan hari tutup (定休日) pada akhir lowongan kerja.'
  },
  {
    id: 'jft1_q41',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca etiket aturan minum obat berikut dan jawab pertanyaannya.',
    passageTitle: 'お薬の飲み方メモ（さくら薬局）',
    passageJp: 'お名前：ブディ 様（7日分お出ししています）\n【かぜ薬（白い錠剤）】\n・1回 2錠、1日 3回、朝・昼・晩の食後30分以内にコップ1杯の水で飲んでください。\n・この薬を飲んだあとは、眠くなることがありますので、車や自転車の運転や危険な機械の操作はしないでください。\n・お酒と一緒に飲まないでください。\n※ 3日飲んでも熱が下がらないときは、お薬を持って、もう一度病院へ来てください。',
    passageEn: 'Apotek Sakura — Nama: Budi (untuk 7 hari). [Obat Flu (tablet putih)]: Sekali minum 2 tablet, 3 kali sehari dalam 30 menit setelah sarapan, makan siang, dan makan malam dengan segelas air putih. Setelah minum obat ini bisa mengantuk, jadi dilarang mengendarai mobil, sepeda, atau mengoperasikan mesin berbahaya. Jangan minum bersama alkohol. *Jika demam tak turun setelah 3 hari, datanglah lagi ke klinik membawa obat ini.',
    stemJp: '質問：この薬を飲むとき、気をつけなければならないことは何ですか。',
    options: [
      { label: '1', jp: '飲んだあと、車や自転車を運転してはいけない。', en: 'Setelah minum obat, dilarang mengendarai mobil atau sepeda.' },
      { label: '2', jp: '食事の前に飲まなければならない。', en: 'Harus diminum sebelum makan.' },
      { label: '3', jp: '1回に3錠ずつ飲む。', en: 'Sekali minum 3 tablet.' },
      { label: '4', jp: '1週間熱が下がらなくても病院へ行かなくていい。', en: 'Tidak perlu ke klinik walau demam tak turun seminggu.' },
    ],
    correctIndex: 0,
    explanation: 'Tertulis larangan mengemudi mobil atau sepeda setelah minum obat karena menyebabkan kantuk (眠くなることがあります).',
    takeaway: 'Perhatikan angka dosis (1回 2錠) dan larangan keamanan di bagian bawah etiket obat.'
  },
  {
    id: 'jft1_q42',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca memo dari manajer toko berikut dan jawab pertanyaannya.',
    passageTitle: 'スタッフへの連絡（土曜日のシフトについて）',
    passageJp: 'スタッフのみなさんへ\n\nいつもお仕事をがんばってくれて、ありがとうございます。\n今週の土曜日、駅の前で大きな夏祭りがあるため、午後からお客さんがとても多くなると思います。\nそれで、土曜日の午前10時から午後4時まで働ける人をもう二人増やしたいです。\nこの日は時給がいつもより100円高くなります。昼ごはんもお店で用意します。\n手伝える人は、明日の昼12時までに、休憩室のボードに自分の名前を書いてください。\n\n店長・佐藤',
    passageEn: 'Kepada seluruh staf: Terima kasih selalu bekerja keras. Sabtu minggu ini ada festival musim panas besar di depan stasiun, jadi mulai siang pelanggan diperkirakan sangat ramai. Karena itu saya ingin menambah 2 orang untuk shift Sabtu 10.00–16.00. Upah per jam hari itu naik 100 yen dan makan siang disediakan toko. Yang bisa membantu, tulis nama di papan ruang istirahat paling lambat besok pukul 12.00 siang. Manajer Sato.',
    stemJp: '質問：土曜日に働けるスタッフは、いつまでに何をしますか。',
    options: [
      { label: '1', jp: '明日の夕方4時までにメールを送る。', en: 'Mengirim email paling lambat besok jam 4 sore.' },
      { label: '2', jp: '土曜日の朝10時に店長に電話する。', en: 'Menelepon manajer Sabtu jam 10 pagi.' },
      { label: '3', jp: '明日の昼12時までに、休憩室のボードに名前を書く。', en: 'Menulis nama di papan ruang istirahat paling lambat besok jam 12 siang.' },
      { label: '4', jp: 'お祭りの会場へ行く。', en: 'Pergi ke lokasi festival.' },
    ],
    correctIndex: 2,
    explanation: 'Staf yang bisa membantu diminta menulis nama di papan ruang istirahat paling lambat besok pukul 12.00.',
    takeaway: 'Cocokkan batas waktu (〜までに) dan media konfirmasi (papan tulis vs telepon).'
  },
  {
    id: 'jft1_q43',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca jadwal pembuangan sampah apartemen berikut dan jawab pertanyaannya.',
    passageTitle: 'みどりハイツ ゴミ出しルール',
    passageJp: '住民のみなさまへ：ルールを守って出しましょう。\n・燃えるゴミ（生ゴミ・紙くず）：月曜日・木曜日\n・燃えないゴミ（われもの・金属）：第1・第3水曜日\n・資源ゴミ（びん・かん・ペットボトル）：土曜日\n\n※ ゴミは当日の朝8時30分までに、1階の裏口に出してください（前日の夜には出さないでください）。\n※ びんとペットボトルはキャップとラベルを外し、中を水で洗ってから、それぞれ別の透明な袋に入れて出してください。',
    passageEn: 'Aturan Sampah Midori Heights: Sampah terbakar (sisa makanan/kertas): Senin & Kamis. Tidak terbakar (pecah belah/logam): Rabu ke-1 & ke-3. Daur ulang (botol kaca, kaleng, botol PET): Sabtu. *Keluarkan paling lambat 08.30 pagi di pintu belakang Lt. 1 (jangan keluarkan malam sebelumnya). *Untuk kaca & botol PET, lepas tutup & label, cuci bagian dalam dengan air, lalu masukkan kantong bening terpisah.',
    stemJp: '質問：飲み終わったペットボトルを捨てたいとき、正しい出し方はどれですか。',
    options: [
      { label: '1', jp: '中を洗って、土曜日の朝8時30分までに出す。', en: 'Cuci bagian dalamnya dan keluarkan paling lambat Sabtu pukul 08.30 pagi.' },
      { label: '2', jp: '洗わずに燃えるゴミと一緒に出す。', en: 'Tanpa dicuci, buang bersama sampah terbakar.' },
      { label: '3', jp: 'びんと同じ袋に入れて水曜日に出す。', en: 'Masukkan satu kantong dengan botol kaca di hari Rabu.' },
      { label: '4', jp: '夜10時ごろに出しておく。', en: 'Dikeluarkan sekitar jam 10 malam.' },
    ],
    correctIndex: 0,
    explanation: 'Botol PET termasuk 資源ゴミ (hari Sabtu), harus dicuci bagian dalamnya, dimasukkan kantong terpisah, dan ditaruh paling lambat 08.30 pagi.',
    takeaway: 'Aturan pisah kantong (別の袋) dan mencuci wadah (中を洗う) sangat umum di Jepang.'
  },
  {
    id: 'jft1_q44',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca pesan email rekan kerja berikut dan jawab pertanyaannya.',
    passageTitle: 'メール：明日の工場見学と集合時間について',
    passageJp: '差出人：総務部 小林 <kobayashi@sakura-kogyo.co.jp>\n件名：明日の工場見学について\n\nみなさん、お疲れさまです。総務部の小林です。\n明日の大阪工場の見学についてご連絡します。\n朝9時に会社の正面玄関の前にバスが来ますので、8時50分までには必ず集まってください。\n工場の中は冷房が効いていて少し寒いので、上着を持ってきてください。また、たくさん歩きますので、動きやすい靴をはいて来てください（サンダルやヒールの高い靴は禁止です）。\n遅れそうな場合は、私の携帯まで電話をお願いします。',
    passageEn: 'Dari: Kobayashi (Bag. Umum). Subjek: Kunjungan pabrik besok. Semuanya, terima kasih kerja kerasnya. Mengenai kunjungan pabrik Osaka besok, bus tiba di depan pintu utama perusahaan pukul 09.00 pagi, jadi wajib berkumpul paling lambat pukul 08.50. Di dalam pabrik AC dingin sehingga agak sejuk, harap bawa jaket. Karena akan banyak berjalan, pakailah sepatu yang nyaman untuk bergerak (sandal dan hak tinggi dilarang). Jika akan terlambat, telepon ke ponsel saya.',
    stemJp: '質問：明日、参加する人が守らなければならないことはどれですか。',
    options: [
      { label: '1', jp: '工場の中が暑いので半袖で行く。', en: 'Karena pabrik panas, pergi memakai lengan pendek.' },
      { label: '2', jp: '9時10分にバスに乗る。', en: 'Naik bus pukul 09.10.' },
      { label: '3', jp: 'サンダルをはいて行く。', en: 'Pergi memakai sandal.' },
      { label: '4', jp: '8時50分までに会社の前に集まり、動きやすい靴をはく。', en: 'Berkumpul di depan kantor paling lambat 08.50 dan memakai sepatu nyaman.' },
    ],
    correctIndex: 3,
    explanation: 'Waktu kumpul adalah 08.50 (sebelum bus datang 09.00) dan wajib memakai sepatu yang nyaman (sandal dilarang).',
    takeaway: 'Bedakan jam bus berangkat (9:00) dan jam wajib berkumpul (8:50).'
  },
  {
    id: 'jft1_q45',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca informasi kartu poin minimarket berikut dan jawab pertanyaannya.',
    passageTitle: 'さくらマート ポイントカードのご案内',
    passageJp: '毎日のお買い物がお得になるポイントカードを無料で発行しています！\n・お買い物200円（税抜）ごとに1ポイント貯まります。\n・1ポイント＝1円として、次のお買い物からレジで使えます。\n・毎月5日と15日と25日は「ポイント2倍デー」です！\n・さらに、自分のエコバッグを持参したお客様には、1回の会計につき2ポイント差し上げます。\n※ たばこと切手、はがき、市指定のゴミ袋のお支払いにはポイントが付きません。',
    passageEn: 'Kartu poin Sakura Mart dibuat gratis! Setiap belanja 200 yen (sebelum pajak) mendapat 1 poin. 1 poin = 1 yen, dapat dipakai mulai belanja berikutnya. Setiap tanggal 5, 15, dan 25 adalah "Hari Poin 2x"! Selain itu, pelanggan yang membawa tas belanja sendiri mendapat 2 poin tambahan per transaksi. *Pembelian rokok, prangko, kartu pos, dan kantong sampah resmi tidak mendapat poin.',
    stemJp: '質問：5月15日にこの店でお弁当を400円買いました（エコバッグは使いませんでした）。何ポイント貯まりますか。',
    options: [
      { label: '1', jp: '0ポイント', en: '0 poin' },
      { label: '2', jp: '2ポイント', en: '2 poin' },
      { label: '3', jp: '1ポイント', en: '1 poin' },
      { label: '4', jp: '4ポイント', en: '4 poin' },
    ],
    correctIndex: 3,
    explanation: 'Belanja 400 yen mendapat 2 poin dasar (200 yen = 1 poin). Karena tanggal 15 adalah ポイント2倍デー (poin ganda) dan tidak membawa eco bag, totalnya menjadi 4 poin.',
    takeaway: 'Hitung kombinasi aturan dasar (200円 = 1pt) dan aturan tanggal khusus (2倍 = 2x lipat).'
  },
  {
    id: 'jft1_q46',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca papan informasi fasilitas olahraga berikut dan jawab pertanyaannya.',
    passageTitle: 'さくら市民体育館（たいいくかん）の利用について',
    passageJp: '市民のみなさまが気軽にスポーツを楽しめる施設です。\n・利用時間：午前9:00〜午後9:00（最終受付 午後8:00）\n・休館日：毎週火曜日（祝日の場合は翌日の水曜日）\n・料金：大人 300円 / 高校生以下 100円（市外の人は倍額）\n・持ち物：運動しやすい服、室内用の運動靴、タオル、飲み物（ふた付き）\n※ 外ではいた靴のままでは体育館に入れません。室内用の靴を忘れた方は、1階の受付で1足200円で借りられます。',
    passageEn: 'GOR Warga Sakura: Jam buka 09.00–21.00 (pendaftaran terakhir 20.00). Tutup tiap Selasa (jika libur nasional geser ke Rabu). Tarif: Dewasa 300 yen / SMA ke bawah 100 yen (luar kota 2x lipat). Bawaan: pakaian olahraga, sepatu olahraga indoor, handuk, minuman bertutup. *Dilarang masuk dengan sepatu luar. Yang lupa sepatu indoor dapat menyewa di resepsionis Lt. 1 seharga 200 yen per pasang.',
    stemJp: '質問：室内用の靴を忘れてしまったとき、どうすればいいですか。',
    options: [
      { label: '1', jp: '外ではいた靴のまま入る。', en: 'Masuk tetap memakai sepatu luar.' },
      { label: '2', jp: '受付で200円払って靴を借りる。', en: 'Membayar 200 yen di resepsionis untuk menyewa sepatu.' },
      { label: '3', jp: 'その日は絶対に入れない。', en: 'Hari itu sama sekali tidak boleh masuk.' },
      { label: '4', jp: '無料で新しい靴をもらう。', en: 'Mendapat sepatu baru secara gratis.' },
    ],
    correctIndex: 1,
    explanation: 'Tertulis bahwa pengunjung yang lupa membawa sepatu indoor dapat menyewanya di resepsionis seharga 200 yen (1足200円で借りられます).',
    takeaway: '借りられます (かりられます) = bentuk potensial yang berarti "dapat menyewa/meminjam".'
  },
  {
    id: 'jft1_q47',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca pesan chat mengenai acara makan bersama dan jawab pertanyaannya.',
    passageTitle: 'チャット：日曜日のピクニック',
    passageJp: 'ユキ：みんなへ！日曜日のさくら公園でのピクニック、楽しみだね！\nユキ：飲み物とスナック菓子は、私がスーパーで買っていくね。レジャーシートも持っていくよ。\nユキ：アディさんは紙コップとお皿、それと割りばしをお願いしてもいい？\nユキ：あ、もしおにぎりかサンドイッチを作れる人がいたら、金曜日の夜までにこのグループに連絡ください。天気も晴れそうだから、午前11時に公園の北口で待っています！',
    passageEn: 'Yuki: Untuk semuanya! Tak sabar piknik di Taman Sakura hari Minggu! Minuman, camilan, dan tikar aku yang beli dan bawa ya. Adi, bolehkah aku minta tolong bawa gelas kertas, piring, dan sumpit sekali pakai? Oh, kalau ada yang bisa membuat onigiri atau sandwich, kabari grup ini paling lambat Jumat malam ya. Cuaca juga cerah, aku tunggu pukul 11.00 di Pintu Utara taman!',
    stemJp: '質問：アディさんがピクニックに持っていくものは何ですか。',
    options: [
      { label: '1', jp: 'おにぎりだけ', en: 'Hanya onigiri' },
      { label: '2', jp: '飲み物とお菓子', en: 'Minuman dan camilan' },
      { label: '3', jp: '紙コップとお皿', en: 'Gelas kertas dan piring' },
      { label: '4', jp: 'テントとレジャーシート', en: 'Tenda dan tikar piknik' },
    ],
    correctIndex: 2,
    explanation: 'Yuki meminta Adi membawa gelas kertas, piring, dan sumpit (紙コップとお皿).',
    takeaway: 'Perhatikan nama orang dan tugas masing-masing di pesan grup.'
  },
  {
    id: 'jft1_q48',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca pemberitahuan loket balai kota berikut dan jawab pertanyaannya.',
    passageTitle: '市役所からのお知らせ：住所が変わった方へ',
    passageJp: '他の市や町から新しく引っ越してきた方は、新しい住所に住み始めた日（引っ越しした日）から14日以内に、市役所の市民課（1階 3番窓口）で「転入届（てんにゅうとどけ）」を出してください。\n【手続きに必要なもの】\n1. 転出証明書（前の市役所や区役所でもらった書類）\n2. 在留カード、またはマイナンバーカード（お持ちの方全員分）\n3. 印鑑（ある方のみ）\n※ 受付時間：月曜日〜金曜日 午前8:30〜午後5:15（土日・祝日はお休みです）',
    passageEn: 'Info Balai Kota: Bagi yang baru pindah dari kota lain, ajukan "Laporan Pindah Masuk" di loket Divisi Kependudukan (Lt. 1 Loket 3) dalam waktu 14 hari sejak tanggal pindah. Dokumen diperlukan: 1. Surat Pindah Keluar (dari balai kota lama), 2. Kartu Izin Tinggal atau Kartu My Number (untuk semua anggota pindah), 3. Stempel pribadi (bila punya). *Jam layanan: Senin–Jumat 08.30–17.15 (Sabtu/Minggu/Libur tutup).',
    stemJp: '質問：新しい市に引っ越してきたあと、いつまでに市役所へ行かなければなりませんか。',
    options: [
      { label: '1', jp: '引っ越しした日から14日以内', en: 'Dalam waktu 14 hari sejak tanggal pindah' },
      { label: '2', jp: '引っ越しする前の日', en: 'Sehari sebelum pindah' },
      { label: '3', jp: '1か月以内', en: 'Dalam waktu 1 bulan' },
      { label: '4', jp: 'いつでもいい', en: 'Kapan saja boleh' },
    ],
    correctIndex: 0,
    explanation: 'Tertulis wajib melaporkan perpindahan masuk dalam waktu 14 hari (14日以内に) sejak tanggal pindah.',
    takeaway: '以内 (いない) berarti "di dalam batas / paling lambat".'
  },
  {
    id: 'jft1_q49',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca petunjuk keselamatan dapur berikut dan jawab pertanyaannya.',
    passageTitle: 'レストラン・キッチンの衛生（えいせい）ルール',
    passageJp: 'おいしい料理を安全に作るため、次のルールを必ず守ってください。\n1. キッチンに入るときは、まず清潔な帽子をかぶって、エプロンをしてください。マスクも必ずつけます。\n2. 長い髪の人は、髪の毛が落ちないよう、帽子の中に全部入れて後ろで結んでください。\n3. 料理を作る前とトイレのあとは、30秒以上石けんで手をよく洗ってから、アルコールで消毒してください。\n4. 異物混入（いぶつこんにゅう）を防ぐため、指輪や時計、ネックレスは必ず外してロッカーにしまってください。',
    passageEn: 'Aturan Kebersihan Dapur Restoran: 1. Saat masuk dapur, pakai topi bersih, celemek, dan wajib memakai masker. 2. Yang berambut panjang, masukkan semua rambut ke dalam topi dan ikat di belakang. 3. Sebelum memasak dan setelah ke toilet, cuci tangan dengan sabun minimal 30 detik lalu disinfeksi alkohol. 4. Untuk mencegah benda asing masuk makanan, lepas cincin, jam tangan, dan kalung lalu simpan di loker.',
    stemJp: '質問：キッチンで料理を作る前に、やってはいけないことはどれですか。',
    options: [
      { label: '1', jp: '帽子をかぶること', en: 'Memakai topi' },
      { label: '2', jp: '時計や指輪をつけたまま働くこと', en: 'Bekerja dengan tetap memakai jam tangan atau cincin' },
      { label: '3', jp: '石けんで30秒以上手を洗うこと', en: 'Mencuci tangan dengan sabun lebih dari 30 detik' },
      { label: '4', jp: 'アルコール消毒をすること', en: 'Melakukan disinfeksi alkohol' },
    ],
    correctIndex: 1,
    explanation: 'Aturan nomor 4 melarang memakai perhiasan/jam: 「指輪や時計、ネックレスは必ず外して」 (Harap lepas cincin, jam tangan, dan kalung).',
    takeaway: 'Perhatikan kata 外す (はずす = melepas aksesoris/kacamata/masker).'
  },
  {
    id: 'jft1_q50',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Cari informasi pada jadwal bus kota berikut untuk menjawab pertanyaan.',
    passageTitle: 'さくら市 循環バス時刻表（駅東口発 → 市役所行き）',
    passageJp: 'いつもさくら市循環バスをご利用いただきありがとうございます。\n■ 平日（月〜金）：08:30 / 09:30 / 10:30 / 11:30 / 13:30 / 14:30\n■ 土・日・祝日：09:00 / 10:00 / 11:00 / 12:00 / 14:00 / 15:00\n所要時間：約15分 ｜ 運賃：大人 200円 / 子ども 100円（交通系ICカード利用可）\n※ 交通事情により少し遅れる場合があります。お年寄りや体の不自由な方に席をおゆずりください。',
    passageEn: 'Jadwal Bus Kota Sakura (Pintu Timur -> Balai Kota): Hari kerja (Sen–Jum): 08:30 / 09:30 / 10:30 / 11:30 / 13:30 / 14:30. Sabtu/Minggu/Libur: 09:00 / 10:00 / 11:00 / 12:00 / 14:00 / 15:00. Waktu tempuh ~15 menit, tarif Dewasa 200 yen / Anak 100 yen (IC card diterima). *Dapat agak terlambat sesuai kondisi lalu lintas.',
    stemJp: '質問：土曜日の午前10時15分に駅の東口に着きました。市役所へ行く次のバスは何時ですか。',
    options: [
      { label: '1', jp: '午前10時30分', en: 'Pukul 10.30 pagi' },
      { label: '2', jp: '午前11時00分', en: 'Pukul 11.00 pagi' },
      { label: '3', jp: '午前10時00分', en: 'Pukul 10.00 pagi' },
      { label: '4', jp: '午後12時00分', en: 'Pukul 12.00 siang' },
    ],
    correctIndex: 1,
    explanation: 'Pada hari Sabtu (土・日・祝日), bus berangkat pukul 09:00, 10:00, 11:00, 12:00. Karena tiba pukul 10:15, bus berikutnya adalah pukul 11:00 (10:30 hanya untuk hari kerja).',
    takeaway: 'Pada soal pencarian informasi jadwal (時刻表), selalu cek kolom hari terlebih dahulu (平日 vs 土日祝).'
  }
];
