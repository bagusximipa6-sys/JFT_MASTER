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
      { label: '2', jp: 'お待たせしましたか', en: 'kurang alami untuk teman' },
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
      { speaker: 'A', jp: '今週の金曜日、仕事が終わったあと、一緒に晩ごはんを食べませんか。', en: 'Jumat minggu ini setelah selesai kerja, mau makan malam bersama?' },
      { speaker: 'B', jp: 'すみません、金曜日は用事があるんです。土曜日はどうですか。', en: 'Maaf, hari Jumat saya ada urusan. Bagaimana kalau hari Sabtu?' },
      { speaker: 'A', jp: '土曜日ですね。大丈夫ですよ！じゃあ、土曜日の六時に駅で会いましょう。', en: 'Hari Sabtu ya. Bisa kok! Kalau begitu, ketemu di stasiun hari Sabtu jam 6.' }
    ],
    options: [
      { label: '1', jp: '木曜日', en: 'Kamis' },
      { label: '2', jp: '土曜日', en: 'Sabtu' },
      { label: '3', jp: '金曜日', en: 'Jumat' },
      { label: '4', jp: '日曜日', en: 'Minggu' },
    ],
    correctIndex: 1,
    explanation: 'Jumat tidak bisa karena ada urusan, sehingga mereka sepakat bertemu hari Sabtu (土曜日) jam 6.',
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
      { speaker: 'A', jp: 'すみません、このコピー機の説明書はどこにありますか。', en: 'Permisi, di mana buku panduan mesin fotokopi ini?' },
      { speaker: 'B', jp: '棚の一番上の箱の中にしまってありますよ。', en: 'Disimpan di dalam kotak di rak paling atas.' },
      { speaker: 'A', jp: 'あ、ありました。使ったら、また元の場所に戻しますね。', en: 'Ah, ketemu. Setelah dipakai saya kembalikan ke tempat semula ya.' }
    ],
    options: [
      { label: '1', jp: '机の下の引き出し', en: 'Laci di bawah meja' },
      { label: '2', jp: 'ゴミ箱の横', en: 'Di samping tempat sampah' },
      { label: '3', jp: '休憩室のテーブル', en: 'Meja ruang istirahat' },
      { label: '4', jp: '棚の一番上の箱の中', en: 'Di dalam kotak rak paling atas' },
    ],
    correctIndex: 3,
    explanation: 'Pembicara B mengatakan panduan disimpan di dalam kotak di rak paling atas (棚の一番上の箱の中).',
    takeaway: 'Posisi benda seperti 上・下・中・横 sering muncul pada soal Choukai tempat kerja.'
  },
  {
    id: 'jft1_q29',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan di konter toko roti. Berapa total yang dibayar perempuan itu?',
    stemJp: '質問：女の人は全部でいくら払いますか。',
    audioDialogue: [
      { speaker: 'A', jp: 'この食パンを一つと、アンパンを二つください。', en: 'Saya mau roti tawar ini satu dan roti kacang merah dua.' },
      { speaker: 'B', jp: 'はい。食パンが300円、アンパンが一つ150円ですので、合わせて600円になります。袋はいりますか。', en: 'Baik. Roti tawar 300 yen, roti kacang merah satunya 150 yen, jadi totalnya 600 yen. Perlu kantong?' },
      { speaker: 'A', jp: 'はい、一枚お願いします。', en: 'Ya, satu lembar tolong.' },
      { speaker: 'B', jp: '袋代が5円ですので、合計605円です。', en: 'Biaya kantong 5 yen, jadi total 605 yen.' }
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
      { speaker: 'A', jp: 'すみません、初めて来たんですが。', en: 'Permisi, saya baru pertama kali datang.' },
      { speaker: 'B', jp: 'いらっしゃいませ。まず保険証をお預かりします。それから、こちらの紙にお名前と症状を書いてください。', en: 'Selamat datang. Pertama saya terima kartu asuransinya. Setelah itu, tulis nama dan gejala Anda di kertas ini.' },
      { speaker: 'A', jp: 'はい、わかりました。保険証はこれです。', en: 'Baik, mengerti. Ini kartu asuransi saya.' }
    ],
    options: [
      { label: '1', jp: '体温計を買いに行く', en: 'Pergi membeli termometer' },
      { label: '2', jp: '薬局へ行って薬をもらう', en: 'Pergi ke apotek mengambil obat' },
      { label: '3', jp: '用紙に名前と症状を書く', en: 'Menulis nama dan gejala di formulir' },
      { label: '4', jp: '家に帰って寝る', en: 'Pulang ke rumah dan tidur' },
    ],
    correctIndex: 2,
    explanation: 'Ia baru saja menyerahkan kartu asuransi («保険証はこれです»), jadi langkah berikutnya adalah menulis nama dan gejala di formulir.',
    takeaway: 'Perhatikan tindakan apa yang sudah selesai dilakukan dalam dialog.'
  },
  {
    id: 'jft1_q31',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan tentang cuaca. Apa yang dibawa laki-laki itu sebelum keluar rumah?',
    stemJp: '質問：男の人は何を持って出かけますか。',
    audioDialogue: [
      { speaker: 'A', jp: 'あ、外は晴れていますね。傘はいらないかな。', en: 'Oh, di luar cerah ya. Kayaknya tidak perlu payung.' },
      { speaker: 'B', jp: 'ちょっと待って。さっき天気予報を見たら、夕方から雨が降るそうですよ。折りたたみ傘を持っていったほうがいいですよ。', en: 'Tunggu sebentar. Tadi saya lihat ramalan cuaca, katanya sore nanti turun hujan. Sebaiknya bawa payung lipat.' },
      { speaker: 'A', jp: '本当ですか。じゃあ、カバンに入れていきます。', en: 'Benarkah? Kalau begitu saya masukkan ke tas.' }
    ],
    visualOnlyOptions: true,
    options: [
      { label: '1', jp: '厚いコート', en: 'Mantel tebal', visual: 'opt-heavy-coat' },
      { label: '2', jp: '折りたたみ傘', en: 'Payung lipat', visual: 'opt-folding-umbrella' },
      { label: '3', jp: '帽子とサングラス', en: 'Topi dan kacamata hitam', visual: 'opt-hat-sunglasses' },
      { label: '4', jp: '何も持っていかない', en: 'Tidak membawa apa-apa', visual: 'opt-empty-hands' },
    ],
    correctIndex: 1,
    explanation: 'Karena ramalan cuaca sore akan hujan, ia membawa payung lipat (折りたたみ傘) di dalam tasnya.',
    takeaway: '折りたたみ傘 (おりたたみがさ) = payung lipat.'
  },
  {
    id: 'jft1_q32',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan di kantor. Kapan rapatnya akan dimulai?',
    stemJp: '質問：会議は何時から始まりますか。',
    audioDialogue: [
      { speaker: 'A', jp: '今日の会議、午後二時からでしたよね。', en: 'Rapat hari ini jam 2 siang kan ya?' },
      { speaker: 'B', jp: 'いいえ、さっき部長から連絡があって、一時間遅れて午後三時からになりました。', en: 'Bukan, tadi ada kabar dari kepala departemen, diundur satu jam menjadi pukul 3 sore.' },
      { speaker: 'A', jp: 'あ、三時ですね。教えてくれてありがとうございます。', en: 'Oh, jam 3 ya. Terima kasih sudah memberi tahu.' }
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
      { speaker: 'A', jp: 'マリアさんは休みの日、いつも何をしていますか。', en: 'Maria, pada hari libur biasanya melakukan apa?' },
      { speaker: 'B', jp: '土曜日はたいてい部屋の掃除や洗濯をします。日曜日は友達と公園でテニスをしたり、カフェでおしゃべりしたりしています。', en: 'Sabtu biasanya bersih-bersih kamar dan mencuci. Hari Minggu saya main tenis di taman bersama teman atau ngobrol di kafe.' }
    ],
    options: [
      { label: '1', jp: '友達とテニスをしたりカフェへ行ったりする', en: 'Main tenis atau pergi ke kafe bersama teman' },
      { label: '2', jp: '部屋の掃除や洗濯をする', en: 'Membersihkan kamar dan mencuci' },
      { label: '3', jp: '一日中家で寝ている', en: 'Tidur seharian di rumah' },
      { label: '4', jp: 'アルバイトをする', en: 'Bekerja paruh waktu' },
    ],
    correctIndex: 0,
    explanation: 'Bersih-bersih dan mencuci dilakukan hari Sabtu; hari Minggu ia main tenis atau mengobrol di kafe bersama teman.',
    takeaway: 'Bedakan kegiatan hari Sabtu (土曜日) dan hari Minggu (日曜日) pada soal rutinitas.'
  },
  {
    id: 'jft1_q34',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan di minimarket. Bagaimana pelanggan itu membayar?',
    stemJp: '質問：お客さんはどうやってお金を払いますか。',
    audioDialogue: [
      { speaker: 'A', jp: 'お会計は850円になります。お支払い方法はどうなさいますか。', en: 'Total belanja 850 yen. Metode pembayarannya mau pakai apa?' },
      { speaker: 'B', jp: 'クレジットカードは使えますか。', en: 'Apakah kartu kredit bisa dipakai?' },
      { speaker: 'A', jp: 'はい、ご利用いただけます。こちらの機械にカードを差し込んでください。', en: 'Ya, bisa digunakan. Silakan masukkan kartu ke mesin ini.' }
    ],
    visualOnlyOptions: true,
    options: [
      { label: '1', jp: '現金で払う', en: 'Membayar tunai', visual: 'opt-pay-cash' },
      { label: '2', jp: 'ポイントだけで払う', en: 'Membayar hanya dengan poin', visual: 'opt-pay-points' },
      { label: '3', jp: 'クレジットカードで払う', en: 'Membayar dengan kartu kredit', visual: 'opt-pay-card' },
      { label: '4', jp: '銀行振込で払う', en: 'Membayar dengan transfer bank', visual: 'opt-pay-bank' },
    ],
    correctIndex: 2,
    explanation: 'Pelanggan menanyakan apakah kartu kredit bisa dipakai, dan kasir memintanya memasukkan kartu kredit ke mesin.',
    takeaway: 'お支払い方法 (おしはらいほうほう) = metode pembayaran.'
  },
  {
    id: 'jft1_q35',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan pengumuman di pusat perbelanjaan. Apa yang ditemukan di lantai 1?',
    stemJp: '質問：店員は何についてアナウンスしていますか。',
    audioDialogue: [
      { speaker: 'Narration', jp: 'お客様にお知らせいたします。先ほど、一階のエレベーターの前で黒い財布が見つかりました。お心当たりのある方は、二階の案内所までお越しください。', en: 'Pemberitahuan untuk pengunjung. Baru saja ditemukan dompet hitam di depan lift lantai 1. Bagi yang merasa kehilangan, silakan datang ke pusat informasi lantai 2.' }
    ],
    options: [
      { label: '1', jp: '店がもうすぐ閉まること', en: 'Toko akan segera tutup' },
      { label: '2', jp: 'エレベーターが故障したこと', en: 'Lift sedang rusak' },
      { label: '3', jp: '二階でセールが始まったこと', en: 'Diskon dimulai di lantai 2' },
      { label: '4', jp: '黒い財布が見つかったこと', en: 'Ditemukannya dompet hitam' },
    ],
    correctIndex: 3,
    explanation: 'Pengumuman barang temuan mengenai dompet hitam (黒い財布) yang ditemukan di depan lift lantai 1.',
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
      { speaker: 'A', jp: 'すみません、ここから市役所までどうやって行けばいいですか。', en: 'Permisi, dari sini bagaimana cara ke balai kota?' },
      { speaker: 'B', jp: '歩いて行くと25分ぐらいかかりますよ。駅前からバスに乗れば、10分で着きます。', en: 'Kalau jalan kaki butuh sekitar 25 menit. Kalau naik bus dari depan stasiun, 10 menit sampai.' },
      { speaker: 'A', jp: 'そうですか。じゃあ、バスで行きます。', en: 'Begitu ya. Kalau begitu saya naik bus.' }
    ],
    visualOnlyOptions: true,
    options: [
      { label: '1', jp: '歩いて行く', en: 'Jalan kaki', visual: 'opt-trans-walk' },
      { label: '2', jp: '地下鉄で行く', en: 'Naik kereta bawah tanah', visual: 'opt-trans-subway' },
      { label: '3', jp: '自転車で行く', en: 'Naik sepeda', visual: 'opt-trans-bike' },
      { label: '4', jp: 'バスで行く', en: 'Naik bus', visual: 'opt-trans-bus' },
    ],
    correctIndex: 3,
    explanation: 'Jalan kaki 25 menit sedangkan naik bus hanya 10 menit, jadi ia memilih naik bus.',
    takeaway: 'Bandingkan durasi perjalanan yang disebut dalam percakapan arah.'
  },
  {
    id: 'jft1_q37',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan di kantor tentang liburan. Ke mana laki-laki itu pergi saat liburan panjang?',
    stemJp: '質問：男の人はゴールデンウィークに何をしましたか。',
    audioDialogue: [
      { speaker: 'A', jp: '高橋さん、ゴールデンウィークはどこか旅行に行きましたか。', en: 'Takahashi-san, apakah Anda pergi berwisata saat Golden Week?' },
      { speaker: 'B', jp: '北海道へ行きたかったんですが、飛行機のチケットが高くてやめました。それで、家でゆっくり映画を見たり、料理を作ったりしました。', en: 'Saya ingin ke Hokkaido, tapi tiket pesawat mahal jadi batal. Jadi saya bersantai di rumah menonton film dan memasak.' }
    ],
    options: [
      { label: '1', jp: '北海道へ旅行に行った', en: 'Berwisata ke Hokkaido' },
      { label: '2', jp: '毎日会社で働いた', en: 'Bekerja di kantor setiap hari' },
      { label: '3', jp: '家で映画を見たり料理を作ったりした', en: 'Menonton film dan memasak di rumah' },
      { label: '4', jp: '友達の引っ越しを手伝った', en: 'Membantu teman pindahan' },
    ],
    correctIndex: 2,
    explanation: 'Ia ingin ke Hokkaido tapi batal karena tiket mahal, lalu menghabiskan waktu di rumah menonton film dan memasak.',
    takeaway: 'Perhatikan pola 「〜たかったんですが、…やめました」 (ingin melakukan X, tetapi batal).'
  },
  {
    id: 'jft1_q38',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan pesan aturan kerja lembur. Apa yang harus dilakukan jika ingin lembur?',
    stemJp: '質問：残業したいとき、どうしなければなりませんか。',
    audioDialogue: [
      { speaker: 'Narration', jp: 'みなさんにお知らせします。来月から、残業したいときは、必ず午後四時までに班長に相談して許可をもらってください。自分で勝手に残業してはいけません。', en: 'Pemberitahuan untuk semua. Mulai bulan depan, jika ingin lembur, wajib berkonsultasi dan mendapat izin dari ketua regu paling lambat pukul 4 sore. Dilarang lembur sendiri tanpa izin.' }
    ],
    options: [
      { label: '1', jp: '午後4時までに班長に相談して許可をもらう', en: 'Berkonsultasi dan minta izin ketua regu sebelum jam 4 sore' },
      { label: '2', jp: '許可がなくても自分で残業する', en: 'Lembur sendiri meski tanpa izin' },
      { label: '3', jp: '午後5時以降にメールを送る', en: 'Mengirim email setelah jam 5 sore' },
      { label: '4', jp: '来月から残業は一切禁止になる', en: 'Mulai bulan depan lembur dilarang total' },
    ],
    correctIndex: 0,
    explanation: 'Aturan mewajibkan konsultasi dan izin ketua regu (班長) sebelum pukul 16.00.',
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
    passageJp: 'マンションのみなさまへ\n\n電気設備の点検のため、次の日時に建物全体が停電します。\n日時：6月20日（日）午前10:00 〜 午後1:00\n\nこの時間はエレベーターやエアコンが使えません。冷蔵庫のドアはできるだけ開けないでください。\nご協力よろしくお願いいたします。',
    passageEn: 'Kepada penghuni apartemen: Karena pemeriksaan peralatan listrik, seluruh gedung akan mati lampu pada: Minggu 20 Juni pukul 10.00–13.00. Selama waktu ini lift dan AC tidak dapat digunakan. Sebisa mungkin jangan membuka pintu kulkas.',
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
    passageJp: 'パンの販売（はんばい）スタッフを募集しています！\n・時間：朝7:00〜12:00（週3日からOK）\n・時給：1,150円（研修期間1か月は1,100円）\n・条件：日本語で簡単な会話ができる方。経験がなくても大丈夫です！\n・応募方法：履歴書を持って、直接お店へお越しください（火曜日は定休日です）。',
    passageEn: 'Dibutuhkan staf penjualan roti! Jam: 07.00–12.00 (mulai 3 hari/minggu OK). Gaji per jam: 1.150 yen (masa training 1 bulan 1.100 yen). Syarat: Bisa percakapan dasar bahasa Jepang, tanpa pengalaman tidak masalah! Cara melamar: Bawa CV langsung ke toko (Selasa tutup rutin).',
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
    passageTitle: 'お薬の飲み方メモ',
    passageJp: '【かぜ薬（白い錠剤）】\n・1回 2錠、1日 3回、食後30分以内に水で飲んでください。\n・この薬を飲んだあとは、眠くなることがありますので、車や自転車の運転はしないでください。\n・3日飲んでも熱が下がらないときは、もう一度病院へ来てください。',
    passageEn: 'Obat flu (tablet putih): Sekali minum 2 tablet, 3 kali sehari dalam 30 menit setelah makan dengan air putih. Setelah minum obat ini bisa mengantuk, jadi jangan mengendarai mobil atau sepeda. Jika demam tidak turun setelah 3 hari minum, datanglah ke klinik lagi.',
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
    passageTitle: 'スタッフへの連絡',
    passageJp: '今週の土曜日、駅の前でお祭りがあるため、お客さんがとても多くなると思います。\nそれで、土曜日の午前10時から午後4時まで働く人をもう二人増やしたいです。\n手伝える人は、明日の昼12時までに、休憩室のボードに名前を書いてください。',
    passageEn: 'Sabtu minggu ini ada festival di depan stasiun, jadi pelanggan diperkirakan sangat ramai. Karena itu, saya ingin menambah 2 orang untuk bekerja Sabtu pukul 10.00–16.00. Yang bisa membantu, tulis nama di papan ruang istirahat paling lambat besok pukul 12.00 siang.',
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
    passageTitle: 'ゴミ出しルール',
    passageJp: '・燃えるゴミ：月曜日・木曜日\n・燃えないゴミ：第1・第3水曜日\n・資源ゴミ（びん・かん・ペットボトル）：土曜日\n\n※ 朝8時30分までに出してください。\n※ びんとペットボトルは中を水で洗ってから、別の袋に入れて出してください。',
    passageEn: 'Sampah terbakar: Senin & Kamis. Tidak terbakar: Rabu ke-1 & ke-3. Daur ulang (botol kaca, kaleng, botol PET): Sabtu. *Keluarkan paling lambat 08.30 pagi. *Cuci bagian dalam botol kaca dan botol PET dengan air lalu masukkan ke kantong terpisah.',
    stemJp: '質問：飲み終わったペットボトルを捨てたいとき、正しい出し方はどれですか。',
    options: [
      { label: '1', jp: '中を洗って、土曜日の朝8時30分までに出す。', en: 'Cuci bagian dalamnya dan keluarkan paling lambat Sabtu pukul 08.30 pagi.' },
      { label: '2', jp: '洗わずに燃えるゴミと一緒に出す。', en: 'Tanpa dicuci, buang bersama sampah terbakar.' },
      { label: '3', jp: 'びんと同じ袋に入れて水曜日に出す。', en: 'Masukkan satu kantong dengan botol kaca di hari Rabu.' },
      { label: '4', jp: '夜10時ごろに出しておく。', en: 'Dikeluarkan sekitar jam 10 malam.' },
    ],
    correctIndex: 0,
    explanation: 'Botol PET termasuk 資源ゴミ (hari Sabtu), harus dicuci bagian dalamnya, dimasukkan kantong terpisah, dan ditaruh sebelum 08.30.',
    takeaway: 'Aturan pisah kantong (別の袋) dan mencuci wadah (中を洗う) sangat umum di Jepang.'
  },
  {
    id: 'jft1_q44',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca pesan email rekan kerja berikut dan jawab pertanyaannya.',
    passageTitle: '明日の集合について',
    passageJp: 'みなさん\n\n明日の工場見学について連絡します。\n朝9時に会社の前にバスが来ますので、8時50分までには集まってください。\n工場の中は少し寒いので、上着を持ってきてください。また、動きやすい靴をはいて来てください（サンダルは禁止です）。\n\n総務部・小林',
    passageEn: 'Semuanya, info mengenai kunjungan pabrik besok. Bus datang di depan kantor pukul 09.00 pagi, jadi harap berkumpul paling lambat pukul 08.50. Di dalam pabrik agak dingin, jadi bawa jaket. Gunakan juga sepatu yang mudah dipakai bergerak (sandal dilarang).',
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
    passageJp: '・お買い物200円ごとに1ポイント貯まります。\n・1ポイント＝1円として、次のお買い物から使えます。\n・毎月5日と15日は「ポイント2倍デー」です！\n※ たばこと切手、ゴミ袋のお支払いにはポイントが付きません。',
    passageEn: 'Setiap belanja 200 yen mendapat 1 poin. 1 poin = 1 yen, dapat dipakai mulai belanja berikutnya. Setiap tanggal 5 dan 15 adalah Hari Poin 2x! *Pembelian rokok, prangko, dan kantong sampah resmi tidak mendapat poin.',
    stemJp: '質問：5月15日にこの店でお弁当を400円買いました。何ポイント貯まりますか。',
    options: [
      { label: '1', jp: '0ポイント', en: '0 poin' },
      { label: '2', jp: '2ポイント', en: '2 poin' },
      { label: '3', jp: '1ポイント', en: '1 poin' },
      { label: '4', jp: '4ポイント', en: '4 poin' },
    ],
    correctIndex: 3,
    explanation: 'Belanja 400 yen biasanya mendapat 2 poin (200 yen = 1 poin). Karena tanggal 15 adalah ポイント2倍デー (poin ganda), totalnya menjadi 4 poin.',
    takeaway: 'Hitung kombinasi aturan dasar (200円 = 1pt) dan aturan tanggal khusus (2倍 = 2x lipat).'
  },
  {
    id: 'jft1_q46',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca papan informasi fasilitas olahraga berikut dan jawab pertanyaannya.',
    passageTitle: '市民体育館（たいいくかん）の利用について',
    passageJp: '・利用時間：9:00〜21:00（最終受付 20:00）\n・料金：大人 300円 / 高校生以下 100円\n・持ち物：室内用の運動靴、タオル\n※ 外ではいた靴のままでは入れません。忘れた方は受付で200円で借りられます。',
    passageEn: 'Jam buka: 09.00–21.00 (pendaftaran terakhir 20.00). Tarif: Dewasa 300 yen / SMA ke bawah 100 yen. Bawaan: sepatu olahraga indoor, handuk. *Tidak boleh masuk dengan sepatu luar. Yang lupa bisa menyewa di resepsionis seharga 200 yen.',
    stemJp: '質問：室内用の靴を忘れてしまったとき、どうすればいいですか。',
    options: [
      { label: '1', jp: '外ではいた靴のまま入る。', en: 'Masuk tetap memakai sepatu luar.' },
      { label: '2', jp: '受付で200円払って靴を借りる。', en: 'Membayar 200 yen di resepsionis untuk menyewa sepatu.' },
      { label: '3', jp: 'その日は絶対に入れない。', en: 'Hari itu sama sekali tidak boleh masuk.' },
      { label: '4', jp: '無料で新しい靴をもらう。', en: 'Mendapat sepatu baru secara gratis.' },
    ],
    correctIndex: 1,
    explanation: 'Tertulis bahwa pengunjung yang lupa membawa sepatu indoor dapat menyewanya di resepsionis seharga 200 yen.',
    takeaway: '借りられます (かりられます) = bentuk potensial yang berarti "dapat menyewa/meminjam".'
  },
  {
    id: 'jft1_q47',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca pesan chat mengenai acara makan bersama dan jawab pertanyaannya.',
    passageTitle: 'チャット：日曜日のピクニック',
    passageJp: 'みんなへ\n日曜日のピクニック、楽しみだね！\n飲み物とお菓子は私が買っていくね。アディさんは紙コップとお皿をお願いしてもいい？\nあ、もしおにぎりを作れる人がいたら、連絡ください。11時に公園の北口で待っています！',
    passageEn: 'Untuk semuanya: Tak sabar piknik hari Minggu! Minuman dan camilan aku yang belikan ya. Adi, bolehkah aku minta tolong bawa gelas kertas dan piring? Oh, kalau ada yang bisa membuat onigiri, kabari ya. Aku tunggu jam 11 di Pintu Utara taman!',
    stemJp: '質問：アディさんがピクニックに持っていくものは何ですか。',
    options: [
      { label: '1', jp: 'おにぎりだけ', en: 'Hanya onigiri' },
      { label: '2', jp: '飲み物とお菓子', en: 'Minuman dan camilan' },
      { label: '3', jp: '紙コップとお皿', en: 'Gelas kertas dan piring' },
      { label: '4', jp: 'テントとレジャーシート', en: 'Tenda dan tikar piknik' },
    ],
    correctIndex: 2,
    explanation: 'Pengirim pesan meminta Adi membawa gelas kertas dan piring (紙コップとお皿).',
    takeaway: 'Perhatikan nama orang dan tugas masing-masing di pesan grup.'
  },
  {
    id: 'jft1_q48',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca pemberitahuan loket balai kota berikut dan jawab pertanyaannya.',
    passageTitle: '市役所からのお知らせ：住所が変わった方へ',
    passageJp: '他の市から引っ越してきた方は、引っ越しした日から14日以内に市役所で「転入届（てんにゅうとどけ）」を出してください。\n必要なもの：\n1. 転出証明書（前の市役所でもらった紙）\n2. 在留カード（またはマイナンバーカード）\n3. 印鑑（ある方）',
    passageEn: 'Bagi yang pindah dari kota lain, ajukan "Laporan Pindah Masuk" di balai kota dalam waktu 14 hari sejak tanggal pindah. Yang diperlukan: 1. Surat Keterangan Pindah Keluar (dari balai kota lama), 2. Kartu Izin Tinggal (atau Kartu My Number), 3. Stempel pribadi (jika ada).',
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
    passageTitle: 'レストラン・キッチンのルール',
    passageJp: '1. キッチンに入るときは、必ず帽子をかぶって、エプロンをしてください。\n2. 長い髪の人は、後ろで結んでください。\n3. 料理を作る前に、30秒以上石けんで手を洗ってから、アルコールで消毒してください。\n4. 指輪や時計は外してください。',
    passageEn: '1. Saat masuk dapur, wajib memakai topi dan celemek. 2. Yang berambut panjang, ikat di belakang. 3. Sebelum memasak, cuci tangan dengan sabun minimal 30 detik lalu disinfeksi alkohol. 4. Lepas cincin dan jam tangan.',
    stemJp: '質問：キッチンで料理を作る前に、やってはいけないことはどれですか。',
    options: [
      { label: '1', jp: '帽子をかぶること', en: 'Memakai topi' },
      { label: '2', jp: '時計や指輪をつけたまま働くこと', en: 'Bekerja dengan tetap memakai jam tangan atau cincin' },
      { label: '3', jp: '石けんで30秒以上手を洗うこと', en: 'Mencuci tangan dengan sabun lebih dari 30 detik' },
      { label: '4', jp: 'アルコール消毒をすること', en: 'Melakukan disinfeksi alkohol' },
    ],
    correctIndex: 1,
    explanation: 'Aturan nomor 4 melarang memakai perhiasan/jam: 「指輪や時計は外してください」 (Harap lepas cincin dan jam tangan).',
    takeaway: 'Perhatikan kata 外す (はずす = melepas aksesoris/kacamata/masker).'
  },
  {
    id: 'jft1_q50',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Cari informasi pada jadwal bus kota berikut untuk menjawab pertanyaan.',
    passageTitle: 'さくら市 循環バス時刻表（東口発 → 市役所行き）',
    passageJp: '■ 平日（月〜金）：08:30 / 09:30 / 10:30 / 11:30\n■ 土・日・祝日：09:00 / 10:00 / 11:00 / 12:00\n所要時間：約15分 ｜ 運賃：大人 200円（ICカード利用可）',
    passageEn: 'Jadwal Bus Kota Sakura (Pintu Timur -> Balai Kota): Hari kerja 08:30 / 09:30 / 10:30 / 11:30. Sabtu/Minggu/Libur 09:00 / 10:00 / 11:00 / 12:00. Waktu tempuh ~15 menit, tarif 200 yen.',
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
