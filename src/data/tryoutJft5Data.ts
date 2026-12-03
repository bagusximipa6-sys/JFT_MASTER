import { TryoutQuestion } from '../types/study';

export const TRYOUT_JFT5_QUESTIONS: TryoutQuestion[] = [
  // =========================================================================
  // BAGIAN 1: HURUF DAN KOSAKATA (MOJI / GOI) — 13 SOAL
  // =========================================================================
  {
    id: 'jft5_q01',
    section: 'Script & Vocabulary',
    questionType: 'kanji-reading',
    promptInstruction: 'Bagaimana cara membaca kata kanji yang diberi tanda 【 】?',
    stemJp: '来月の【計画】について、みんなで話し合います。',
    highlightTerm: '計画',
    options: [
      { label: '1', jp: 'けいが' },
      { label: '2', jp: 'きかく' },
      { label: '3', jp: 'けいかく' },
      { label: '4', jp: 'けいさん' },
    ],
    correctIndex: 2,
    explanation: '計画 dibaca けいかく yang berarti rencana (kegiatan/proyek).',
    takeaway: 'Bedakan 計画 (けいかく = rencana) dengan 計算 (けいさん = hitungan).'
  },
  {
    id: 'jft5_q02',
    section: 'Script & Vocabulary',
    questionType: 'kanji-reading',
    promptInstruction: 'Bagaimana cara membaca kata kanji yang diberi tanda 【 】?',
    stemJp: '工場の中は【安全】のために、ヘルメットが必要です。',
    highlightTerm: '安全',
    options: [
      { label: '1', jp: 'あんしん' },
      { label: '2', jp: 'あんぜん' },
      { label: '3', jp: 'ぜんあん' },
      { label: '4', jp: 'あんてい' },
    ],
    correctIndex: 1,
    explanation: '安全 dibaca あんぜん yang berarti keselamatan / keamanan fisik.',
    takeaway: '安心 (あんしん) = lega secara perasaan, sedangkan 安全 (あんぜん) = aman secara keselamatan.'
  },
  {
    id: 'jft5_q03',
    section: 'Script & Vocabulary',
    questionType: 'kanji-reading',
    promptInstruction: 'Pilih kanji yang paling tepat untuk kata hiragana dalam 【 】.',
    stemJp: 'テストの【けっか】がメールで届きました。',
    highlightTerm: 'けっか',
    options: [
      { label: '1', jp: '結果' },
      { label: '2', jp: '結婚' },
      { label: '3', jp: '経験' },
      { label: '4', jp: '景色' },
    ],
    correctIndex: 0,
    explanation: '結果 (けっか) berarti hasil (ujian, pemeriksaan, dll.).',
    takeaway: 'Kanji pasangan populer: 結果 (hasil), 結婚 (menikah), 経験 (pengalaman), 景色 (pemandangan).'
  },
  {
    id: 'jft5_q04',
    section: 'Script & Vocabulary',
    questionType: 'kanji-reading',
    promptInstruction: 'Bagaimana cara membaca kata kanji yang diberi tanda 【 】?',
    stemJp: '荷物が【重い】ので、台車を使って運びます。',
    highlightTerm: '重い',
    options: [
      { label: '1', jp: 'おもい' },
      { label: '2', jp: 'かるい' },
      { label: '3', jp: 'はやい' },
      { label: '4', jp: 'おそい' },
    ],
    correctIndex: 0,
    explanation: '重い dibaca おもい (berat). Lawan katanya adalah 軽い (かるい = ringan).',
    takeaway: 'Hafal pasangan kata sifat A1: 重い↔軽い, 暑い↔寒い, 高い↔低い/安い.'
  },
  {
    id: 'jft5_q05',
    section: 'Script & Vocabulary',
    questionType: 'context-vocab',
    promptInstruction: 'Pilih kata yang paling tepat untuk mengisi bagian (　　　).',
    stemJp: '電車の出発時間に（　　　）ので、走って駅へ行きました。',
    stemReading: 'でんしゃの しゅっぱつじかんに（　　　）ので、はしって えきへ いきました。',
    options: [
      { label: '1', jp: '間違えない', reading: 'まちがえない', en: 'tidak salah' },
      { label: '2', jp: '手伝わない', reading: 'てつだわない', en: 'tidak membantu' },
      { label: '3', jp: '片づけない', reading: 'かたづけない', en: 'tidak membereskan' },
      { label: '4', jp: '間に合わない', reading: 'まにあわない', en: 'tidak keburu / terlambat' },
    ],
    correctIndex: 3,
    explanation: '間に合う (まにあう) berarti tepat waktu / keburu; bentuk negatifnya 間に合わない berarti hampir tidak keburu/terlambat.',
    takeaway: 'Pasangan partikel tetap: [waktu/acara] + に + 間に合う.'
  },
  {
    id: 'jft5_q06',
    section: 'Script & Vocabulary',
    questionType: 'context-vocab',
    promptInstruction: 'Pilih kata yang paling tepat untuk mengisi bagian (　　　).',
    stemJp: '今日はシフトの交代があるので、引き継ぎノートを（　　　）確認してください。',
    stemReading: 'きょうは しふとの こうたいが あるので、ひきつぎのーとを（　　　）かくにんして ください。',
    options: [
      { label: '1', jp: 'しっかり', reading: 'しっかり', en: 'dengan saksama / teliti' },
      { label: '2', jp: 'だんだん', reading: 'だんだん', en: 'lambat laun' },
      { label: '3', jp: 'たまに', reading: 'たまに', en: 'sesekali' },
      { label: '4', jp: 'ぜんぜん', reading: 'ぜんぜん', en: 'sama sekali (tidak)' },
    ],
    correctIndex: 0,
    explanation: 'しっかり確認する berarti memeriksa dengan sungguh-sungguh / teliti.',
    takeaway: 'Kata keterangan kerja: しっかり (teliti), すぐ (segera), もう一度 (sekali lagi).'
  },
  {
    id: 'jft5_q07',
    section: 'Script & Vocabulary',
    questionType: 'context-vocab',
    promptInstruction: 'Pilih kata yang paling tepat untuk mengisi bagian (　　　).',
    stemJp: '部屋の中が暗いので、（　　　）をつけてください。',
    stemReading: 'へやの なかが くらいので、（　　　）を つけて ください。',
    options: [
      { label: '1', jp: '天気', reading: 'てんき', en: 'cuaca' },
      { label: '2', jp: '電話', reading: 'でんわ', en: 'telepon' },
      { label: '3', jp: '空気', reading: 'くうき', en: 'udara' },
      { label: '4', jp: '電気', reading: 'でんき', en: 'lampu / listrik' },
    ],
    correctIndex: 3,
    explanation: '電気をつける (でんきをつける) berarti menyalakan lampu ketika ruangan gelap.',
    takeaway: 'Pasangan kata kerja peralatan: 電気をつける (menyalakan lampu) ↔ 電気を消す (mematikan lampu).'
  },
  {
    id: 'jft5_q08',
    section: 'Script & Vocabulary',
    questionType: 'context-vocab',
    promptInstruction: 'Pilih arti yang paling tepat untuk kata yang diberi tanda 【 】.',
    stemJp: '出かける前に、持ち物をもう一度【確認】してください。',
    stemReading: 'でかける まえに、もちものを もういちど（かくにん）して ください。',
    highlightTerm: '確認',
    options: [
      { label: '1', jp: '新しい物を店で買ってくること', en: 'Membeli barang baru di toko' },
      { label: '2', jp: 'いらない物を全部捨てること', en: 'Membuang semua barang yang tidak perlu' },
      { label: '3', jp: '間違っていないかよく見ること', en: 'Memeriksa dengan saksama apakah tidak ada yang salah/tertinggal' },
      { label: '4', jp: '友達に荷物を貸してあげること', en: 'Meminjamkan barang kepada teman' },
    ],
    correctIndex: 2,
    explanation: '確認する (かくにんする) berarti memeriksa ulang atau memastikan sesuatu tidak ada yang salah/tertinggal.',
    takeaway: '確認 (konfirmasi/pengecekan) adalah salah satu kata terpenting dalam soal kosakata JFT-Basic.'
  },
  {
    id: 'jft5_q09',
    section: 'Script & Vocabulary',
    questionType: 'context-vocab',
    promptInstruction: 'Pilih kata kanji yang paling tepat untuk mengisi bagian (　　　).',
    stemJp: '雨で駅の階段がすべりやすいので、（　　　）に気をつけてください。',
    stemReading: 'あめで えきの かいだんが すべりやすいので、（　　　）に きを つけて ください。',
    options: [
      { label: '1', jp: '天気', en: 'cuaca' },
      { label: '2', jp: '手紙', en: 'surat' },
      { label: '3', jp: '建物', en: 'bangunan' },
      { label: '4', jp: '足元', en: 'pijakan kaki' },
    ],
    correctIndex: 3,
    explanation: '足元 (あしもと) berarti area di sekitar pijakan kaki; papan stasiun sering bertuliskan 「足元注意」.',
    takeaway: '足元に気をつけて = hati-hati melangkah / perhatikan pijakan Anda.'
  },
  {
    id: 'jft5_q10',
    section: 'Script & Vocabulary',
    questionType: 'sign-notice',
    promptInstruction: 'Anda melihat papan bertuliskan 「作業中」 di depan pintu gudang. Apa artinya?',
    stemJp: '倉庫のドアに「作業中」と書いてあります。どういう意味ですか。',
    visual: 'sign-working',
    noticeBox: {
      title: '作業中',
      lines: ['ただいま倉庫内で作業を行っております。']
    },
    options: [
      { label: '1', jp: 'この倉庫はもう使われていない。', en: 'Gudang ini sudah tidak dipakai lagi.' },
      { label: '2', jp: '今、中で掃除や仕事をしている。', en: 'Saat ini di dalam sedang dilakukan pekerjaan.' },
      { label: '3', jp: '誰でも自由に入って休憩できる。', en: 'Siapa saja boleh bebas masuk beristirahat.' },
      { label: '4', jp: '午前中だけ開いている。', en: 'Hanya buka pada pagi hari.' },
    ],
    correctIndex: 1,
    explanation: 'Akhiran 「〜中 (ちゅう)」 berarti "sedang berlangsung": 作業中 = sedang bekerja/beroperasi.',
    takeaway: 'Tanda 「〜中」 umum: 清掃中 (sedang dibersihkan), 準備中 (sedang persiapan), 使用中 (sedang dipakai).'
  },
  {
    id: 'jft5_q11',
    section: 'Script & Vocabulary',
    questionType: 'sign-notice',
    promptInstruction: 'Di dinding stasiun tertulis 「駆け込み乗車はおやめください」. Apa maksudnya?',
    stemJp: '駅のポスターに「駆け込み乗車はおやめください」と書いてあります。',
    visual: 'sign-no-rush',
    noticeBox: {
      title: '駆け込み乗車はおやめください',
      lines: ['ドアが閉まる直前に走って乗ると大変危険です。']
    },
    options: [
      { label: '1', jp: '電車の中では静かに寝てください。', en: 'Silakan tidur dengan tenang di dalam kereta.' },
      { label: '2', jp: '閉まりそうな電車に走って乗らないでください。', en: 'Jangan berlari memaksa naik ke kereta yang pintunya hampir tertutup.' },
      { label: '3', jp: '切符を持たずに電車に乗ってください。', en: 'Silakan naik kereta tanpa membeli tiket.' },
      { label: '4', jp: 'ホームで走って運動してください。', en: 'Silakan berlari berolahraga di peron.' },
    ],
    correctIndex: 1,
    explanation: '駆け込み乗車 (かけこみじょうしゃ) berarti berlari menerobos masuk kereta saat pintu hampir menutup; おやめください = mohon hentikan / jangan lakukan.',
    takeaway: '「お〜ください」 adalah instruksi sopan di tempat umum.'
  },
  {
    id: 'jft5_q12',
    section: 'Script & Vocabulary',
    questionType: 'sign-notice',
    promptInstruction: 'Di kemasan makanan tertulis 「要冷蔵（10℃以下）」. Bagaimana cara menyimpannya?',
    stemJp: '食品の袋に「要冷蔵（10℃以下）」と書いてあります。',
    visual: 'sign-keep-cold',
    noticeBox: {
      title: '要冷蔵（10℃以下）',
      lines: ['お買い上げ後は冷蔵庫に保管してください。']
    },
    options: [
      { label: '1', jp: '電子レンジで10分温める。', en: 'Panaskan 10 menit di microwave.' },
      { label: '2', jp: '直射日光の当たる場所に置く。', en: 'Letakkan di tempat yang terkena sinar matahari langsung.' },
      { label: '3', jp: '冷蔵庫に入れて保存する。', en: 'Simpan di dalam kulkas (suhu 10°C ke bawah).' },
      { label: '4', jp: '冷凍庫でカチカチに凍らせる。', en: 'Bekukan hingga keras di freezer.' },
    ],
    correctIndex: 2,
    explanation: '要冷蔵 (ようれいぞう) artinya wajib disimpan di kulkas (pendingin); 冷凍 (れいとう) adalah freezer.',
    takeaway: '冷蔵 = kulkas biasa, 冷凍 = freezer, 常温 = suhu ruang.'
  },
  {
    id: 'jft5_q13',
    section: 'Script & Vocabulary',
    questionType: 'sign-notice',
    promptInstruction: 'Di kasir toko tertulis 「レジ袋有料（1枚5円）」. Apa artinya?',
    stemJp: 'お店のレジに「レジ袋有料（1枚5円）」と書いてあります。',
    visual: 'sign-paid-bag',
    noticeBox: {
      title: 'レジ袋有料（1枚5円）',
      lines: ['マイバッグのご持参にご協力ください。']
    },
    options: [
      { label: '1', jp: '袋が欲しいときは1枚5円かかる。', en: 'Jika butuh kantong plastik, dikenakan biaya 5 yen per lembar.' },
      { label: '2', jp: '袋は無料でもらえる。', en: 'Kantong belanja didapat gratis.' },
      { label: '3', jp: '5円以上の買い物をしないと袋を買えない。', en: 'Harus belanja di atas 5 yen agar bisa beli kantong.' },
      { label: '4', jp: 'マイバッグを持ってきてはいけない。', en: 'Tidak boleh membawa tas belanja sendiri.' },
    ],
    correctIndex: 0,
    explanation: '有料 (ゆうりょう) berarti berbayar, kebalikan dari 無料 (むりょう = gratis).',
    takeaway: 'Hafalkan pasangan biaya: 無料 (gratis) ↔ 有料 (berbayar).'
  },

  // =========================================================================
  // BAGIAN 2: PERCAKAPAN DAN EKSPRESI (KAIWA / HYOGEN) — 13 SOAL
  // =========================================================================
  {
    id: 'jft5_q14',
    section: 'Conversation & Expression',
    questionType: 'context-vocab',
    promptInstruction: 'Pilih bentuk tata bahasa yang paling tepat untuk melengkapi percakapan berikut.',
    stemJp: '（工場で）\n先輩：「この機械の使い方が（　　　）、いつでも聞いてくださいね。」\nあなた：「はい、ありがとうございます。」',
    stemReading: 'せんぱい：「この きかいの つかいかたが（　　　）、いつでも きいて くださいね。」',
    options: [
      { label: '1', jp: '分からなかったら', en: 'kalau tidak mengerti' },
      { label: '2', jp: '分からなくても', en: 'meskipun tidak mengerti' },
      { label: '3', jp: '分からなかったり', en: 'kadang tidak mengerti' },
      { label: '4', jp: '分からないのに', en: 'padahal tidak mengerti' },
    ],
    correctIndex: 0,
    explanation: 'Pola syarat 「〜たら」 (bentuk lampau negatif 分からなかった + ら → 分からなかったら) dipakai untuk menyatakan "jika tidak mengerti cara pakainya, silakan tanya kapan saja".',
    takeaway: 'Bentuk syarat 「〜たら」 selalu menempel pada kata kerja bentuk た/なかった (lampau).'
  },
  {
    id: 'jft5_q15',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih balasan yang paling alami untuk percakapan di tempat kerja.',
    stemJp: '同僚：「あ、コピー機の紙がなくなりましたね。私が入れておきましょうか。」\nあなた：「（　　　）」',
    stemReading: 'どうりょう：「あ、こぴーきの かみが なくなりましたね。わたしが いれておきましょうか。」',
    options: [
      { label: '1', jp: 'どういたしまして。', en: 'Sama-sama.' },
      { label: '2', jp: 'いいえ、紙はもう買いました。', en: 'Tidak, kertasnya sudah saya beli.' },
      { label: '3', jp: 'はい、私が紙を食べました。', en: 'Ya, saya yang memakan kertasnya.' },
      { label: '4', jp: 'すみません、お願いします。助かります。', en: 'Maaf merepotkan, tolong ya. Sangat membantu.' },
    ],
    correctIndex: 3,
    explanation: 'Ketika rekan menawarkan bantuan (〜ておきましょうか), respons paling tepat adalah menerima dengan sopan 「すみません、お願いします。助かります。」.',
    takeaway: '「助かります」(tasukarimasu) sangat natural untuk berterima kasih saat ditolong.'
  },
  {
    id: 'jft5_q16',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Anda datang terlambat 10 menit karena kereta tertahan kecelakaan. Apa yang dikatakan ke atasan?',
    stemJp: 'あなた：「課長、申し訳ありません。（　　　）」\n課長：「ああ、そうだったの。分かったよ、気をつけて入って。」',
    options: [
      { label: '1', jp: '電車が遅れて、少し遅刻してしまいました。', en: 'Kereta terlambat sehingga saya agak telat.' },
      { label: '2', jp: '電車が速すぎて、早く着きました。', en: 'Kereta terlalu cepat sehingga datang awal.' },
      { label: '3', jp: '今日は会社に来るつもりでした。', en: 'Hari ini saya berencana datang ke kantor.' },
      { label: '4', jp: '課長も遅れましたか。', en: 'Apakah kepala bagian juga terlambat?' },
    ],
    correctIndex: 0,
    explanation: 'Menjelaskan alasan keterlambatan secara singkat dan sopan menggunakan 「〜てしまいました」 (bentuk penyesalan).',
    takeaway: 'Polanya: おはようございます。申し訳ありません。〜で遅れてしまいました。'
  },
  {
    id: 'jft5_q17',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Rekan kerja terlihat batuk dan pucat. Bagaimana Anda menegurnya dengan perhatian?',
    stemJp: 'あなた：「山本さん、顔色が悪いですね。（　　　）」\n山本：「ありがとう。少し熱があるみたいなんです。」',
    options: [
      { label: '1', jp: '元気そうでよかったです。', en: 'Syukurlah Anda terlihat sehat.' },
      { label: '2', jp: '大丈夫ですか。無理しないでくださいね。', en: 'Anda baik-baik saja? Jangan memaksakan diri ya.' },
      { label: '3', jp: '仕事をもっと頑張ってください。', en: 'Tolong bekerja lebih keras lagi.' },
      { label: '4', jp: '病院へ行かないほうがいいですよ。', en: 'Sebaiknya jangan pergi ke rumah sakit.' },
    ],
    correctIndex: 1,
    explanation: 'Ungkapan standar saat rekan tampak tidak enak badan: 「大丈夫ですか。無理しないでくださいね。」.',
    takeaway: '無理しないでください = Jangan memaksakan diri.'
  },
  {
    id: 'jft5_q18',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Anda ingin meminjam pulpen rekan sebentar karena milik Anda habis tintanya.',
    stemJp: 'あなた：「すみません、今ペンを持っていますか。（　　　）」\n同僚：「ええ、いいですよ。どうぞ。」',
    options: [
      { label: '1', jp: 'もう返さなくてもいいですか。', en: 'Bolehkah tidak usah dikembalikan?' },
      { label: '2', jp: 'ちょっと借りてあげませんか。', en: 'Maukah Anda meminjam untuk saya?' },
      { label: '3', jp: 'ペンを一つ買ってください。', en: 'Tolong belikan satu pulpen.' },
      { label: '4', jp: 'ちょっと貸していただけませんか。', en: 'Bisakah saya pinjam sebentar?' },
    ],
    correctIndex: 3,
    explanation: 'Meminjam barang = 借りる (kariru), meminjamkan kepada kita = 貸す (kasu). Jadi meminta pinjam adalah 「貸していただけませんか」.',
    takeaway: 'Selalu bedakan arah aksi: 貸してください (tolong pinjamkan) vs 借りてもいいですか (bolehkah saya pinjam).'
  },
  {
    id: 'jft5_q19',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih balasan yang tepat saat menolak ajakan makan malam karena ada janji lain.',
    stemJp: '友達：「今夜、みんなで駅前のラーメン屋に行かない？」\nあなた：「あ、ごめん。（　　　）また今度誘ってね。」',
    options: [
      { label: '1', jp: 'ぜひ行きます！ラーメンが大好きです。', en: 'Tentu ikut! Saya suka sekali ramen.' },
      { label: '2', jp: '今夜はちょっと用事があって…。', en: 'Malam ini kebetulan saya ada urusan...' },
      { label: '3', jp: 'ラーメンは嫌いだから食べない。', en: 'Karena benci ramen saya tidak makan.' },
      { label: '4', jp: '今夜は何時に集まりますか。', en: 'Malam ini kumpul jam berapa?' },
    ],
    correctIndex: 1,
    explanation: 'Dalam budaya Jepang, menolak ajakan dilakukan secara halus dengan memberi alasan samar 「ちょっと用事があって…」 sebelum mengajak lain kali.',
    takeaway: 'Menolak halus: 「すみません、その日はちょっと…」「ちょっと用事があって…」.'
  },
  {
    id: 'jft5_q20',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih kalimat yang tepat saat meminta kasir memisahkan struk pembayaran.',
    stemJp: '店員：「全部で1,250円になります。」\nあなた：「すみません、（　　　）」\n店員：「はい、かしこまりました。」',
    options: [
      { label: '1', jp: '袋に全部入れてください。', en: 'Tolong masukkan semua ke kantong.' },
      { label: '2', jp: 'お釣りはいりません。', en: 'Kembaliannya tidak usah.' },
      { label: '3', jp: 'レシートを別々にしてもらえますか。', en: 'Bisakah struknya dipisah?' },
      { label: '4', jp: 'ここで食べてもいいですか。', en: 'Boleh makan di sini?' },
    ],
    correctIndex: 2,
    explanation: '別々にする (べつべつにする) artinya memisahkan (pembayaran atau struk).',
    takeaway: 'Di konter/restoran: 一緒 (いっしょ = digabung) vs 別々 (べつべつ = dipisah).'
  },
  {
    id: 'jft5_q21',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Anda belum pernah mencoba makanan Jepang ini dan ingin menanyakan rasanya kepada teman.',
    stemJp: 'あなた：「これ、すごくおいしそうですね。（　　　）」\n友達：「ちょっと甘いけど、おいしいよ。」',
    options: [
      { label: '1', jp: 'どんな味ですか。', en: 'Rasanya seperti apa?' },
      { label: '2', jp: 'いくらでしたか。', en: 'Harganya berapa?' },
      { label: '3', jp: 'どこで買いましたか。', en: 'Belinya di mana?' },
      { label: '4', jp: '誰が作りましたか。', en: 'Siapa yang membuatnya?' },
    ],
    correctIndex: 0,
    explanation: 'Teman menjawab 「ちょっと甘いけど」(agak manis), sehingga pertanyaan yang sesuai adalah 「どんな味ですか」(rasanya seperti apa?).',
    takeaway: 'Kata tanya kondisi/rasa: どんな〜 (seperti apa).'
  },
  {
    id: 'jft5_q22',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Anda ingin bertanya izin apakah boleh mengambil foto di dalam museum.',
    stemJp: 'あなた：「すみません、（　　　）」\nスタッフ：「申し訳ありません。展示室の中は撮影禁止なんです。」',
    options: [
      { label: '1', jp: 'ここで絵を買ってもいいですか。', en: 'Bolehkah membeli lukisan di sini?' },
      { label: '2', jp: 'ここで写真を撮ってもいいですか。', en: 'Bolehkah mengambil foto di sini?' },
      { label: '3', jp: '何時まで開いていますか。', en: 'Buka sampai jam berapa?' },
      { label: '4', jp: 'トイレはどちらですか。', en: 'Toilet di sebelah mana?' },
    ],
    correctIndex: 1,
    explanation: 'Staf menolak dengan alasan 「撮影禁止」(dilarang memotret), maka pertanyaan sebelumnya adalah meminta izin memotret 「写真を撮ってもいいですか」.',
    takeaway: '撮影 (さつえい) = pemotretan/perekaman.'
  },
  {
    id: 'jft5_q23',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Seorang tamu menanyakan jalan ke pintu keluar timur (東口), dan Anda ingin menjelaskan arah.',
    stemJp: '通行人：「すみません、駅の東口はどちらですか。」\nあなた：「（　　　）すぐ右側に階段がありますよ。」',
    options: [
      { label: '1', jp: '昨日駅へ行きましたが、', en: 'Kemarin saya pergi ke stasiun,' },
      { label: '2', jp: 'この道をまっすぐ行くと、', en: 'Kalau jalan lurus melewati jalan ini,' },
      { label: '3', jp: '東口には電車が来ないので、', en: 'Karena kereta tidak datang di pintu timur,' },
      { label: '4', jp: '私は電車に乗ったことがないので、', en: 'Karena saya belum pernah naik kereta,' },
    ],
    correctIndex: 1,
    explanation: 'Pola 「〜と、…」 menjelaskan petunjuk arah otomatis: "Jika jalan lurus lewat jalan ini, langsung di sebelah kanan ada tangga."',
    takeaway: 'Petunjuk arah standar: まっすぐ行く (lurus) + と + 〜が見えます / 〜があります.'
  },
  {
    id: 'jft5_q24',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Atasan memuji laporan yang Anda buat dengan cepat dan rapi.',
    stemJp: '店長：「アンディさん、この間の報告書、すごく分かりやすかったよ。ありがとう。」\nあなた：「（　　　）」',
    options: [
      { label: '1', jp: 'どういたしまして、もっと払ってください。', en: 'Sama-sama, tolong bayar lebih banyak.' },
      { label: '2', jp: 'はい、私は本当に頭がいいですから。', en: 'Ya, karena saya memang pintar.' },
      { label: '3', jp: 'いいえ、とんでもないです。そう言っていただけて嬉しいです。', en: 'Ah, tidak apa-apa. Saya senang mendengar Bapak berkata begitu.' },
      { label: '4', jp: 'いいえ、全然分かりやすくないです。', en: 'Tidak, sama sekali tidak mudah dipahami.' },
    ],
    correctIndex: 2,
    explanation: 'Ketika dipuji atasan di Jepang, merendah secara sopan dengan 「いいえ、とんでもないです」 atau mengungkapkan rasa senang adalah respons terbaik.',
    takeaway: '「とんでもないです」 adalah respons rendah hati saat menerima pujian maupun ucapan terima kasih.'
  },
  {
    id: 'jft5_q25',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Saat pulang dari kantor lebih dulu sementara rekan masih bekerja, apa salam yang wajib diucapkan?',
    stemJp: 'あなた：「仕事が終わりましたので、失礼します。（　　　）」\n同僚：「お疲れ様でした。気をつけて。」',
    options: [
      { label: '1', jp: 'ごちそうさまでした。', en: 'Terima kasih atas makanannya.' },
      { label: '2', jp: 'いってらっしゃい。', en: 'Selamat jalan.' },
      { label: '3', jp: 'ただいま帰りました。', en: 'Saya baru pulang ke rumah.' },
      { label: '4', jp: 'お先に失礼します。', en: 'Saya permisi pulang duluan.' },
    ],
    correctIndex: 3,
    explanation: 'Salam pulang kerja wajib di Jepang saat orang lain masih tinggal adalah 「お先に失礼します」(Osaki ni shitsurei shimasu).',
    takeaway: 'Yang pulang bilang 「お先に失礼します」; yang tinggal menjawab 「お疲れ様でした」.'
  },
  {
    id: 'jft5_q26',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Anda salah mengirim berkas lewat email dan segera menelepon rekan untuk meminta maaf.',
    stemJp: 'あなた：「すみません、さっき送ったメールなんですが、（　　　）」\n相手：「あ、本当ですね。じゃあ正しいものをもう一度送ってもらえますか。」',
    options: [
      { label: '1', jp: 'メールはまだ届いていません。', en: 'Emailnya belum sampai.' },
      { label: '2', jp: '正しいファイルを見ないでください。', en: 'Tolong jangan lihat file yang benar.' },
      { label: '3', jp: '間違えて違うファイルを送ってしまいました。', en: 'Saya tidak sengaja salah mengirim file yang berbeda.' },
      { label: '4', jp: 'ファイルを送るのを忘れましたか。', en: 'Apakah Anda lupa mengirim file?' },
    ],
    correctIndex: 2,
    explanation: 'Penggunaan 「間違えて〜てしまいました」 menyatakan kekhilafan dengan jelas sehingga lawan bicara meminta dikirim ulang.',
    takeaway: 'Saat salah kirim, segera akui dengan 「間違えて〜てしまいました」 dan kirim ulang yang benar.'
  },

  // =========================================================================
  // BAGIAN 3: MENDENGARKAN (CHOUKAI) — 12 SOAL
  // =========================================================================
  {
    id: 'jft5_q27',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan tentang jadwal lembur minggu ini. Hari apa mereka kerja lembur?',
    stemJp: '二人は今週の何曜日に残業しますか。',
    audioDialogue: [
      { speaker: 'A', jp: '今週、忙しいから残業をお願いしたいんだけど、水曜日と金曜日はどうかな。', en: 'Minggu ini sibuk jadi saya mau minta lembur, bagaimana hari Rabu dan Jumat?' },
      { speaker: 'B', jp: 'すみません、水曜日は歯医者の予約があるんです。金曜日なら大丈夫ですが。', en: 'Maaf, hari Rabu saya ada janji dokter gigi. Kalau Jumat bisa.' },
      { speaker: 'A', jp: '分かった。じゃあ金曜日だけ2時間お願いします。', en: 'Mengerti. Kalau begitu hari Jumat saja 2 jam ya.' },
    ],
    options: [
      { label: '1', jp: '水曜日だけ', en: 'Hanya hari Rabu' },
      { label: '2', jp: '水曜日と金曜日', en: 'Hari Rabu dan Jumat' },
      { label: '3', jp: '金曜日だけ', en: 'Hanya hari Jumat' },
      { label: '4', jp: '今週は残業しない', en: 'Minggu ini tidak lembur' },
    ],
    correctIndex: 2,
    explanation: 'Rabu ada janji dokter gigi, sehingga disepakati lembur hanya hari Jumat selama 2 jam (金曜日だけ).',
    takeaway: 'Perhatikan perubahan rencana terakhir setelah kata 「じゃあ」 (kalau begitu).'
  },
  {
    id: 'jft5_q28',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan pengumuman di kereta akibat angin kencang. Apa yang harus dilakukan penumpang menuju Kyoto?',
    stemJp: '京都へ行く人はどうすればいいですか。',
    audioDialogue: [
      { speaker: 'Narration', jp: 'お客様にお知らせいたします。ただいま強風のため、この電車は次の山科駅までで運転を中止いたします。', en: 'Pemberitahuan. Karena angin kencang, kereta ini berhenti beroperasi di stasiun berikutnya, Stasiun Yamashina.' },
      { speaker: 'Narration', jp: '京都方面へお急ぎのお客様は、山科駅で地下鉄にお乗り換えください。', en: 'Penumpang yang menuju arah Kyoto, silakan pindah naik kereta bawah tanah di Stasiun Yamashina.' },
    ],
    options: [
      { label: '1', jp: 'このまま電車に乗って京都まで行く。', en: 'Tetap duduk di kereta ini sampai Kyoto.' },
      { label: '2', jp: '風が止むまで3時間ホームで待つ。', en: 'Menunggu di peron 3 jam sampai angin berhenti.' },
      { label: '3', jp: '今すぐ駅の外に出てバスを待つ。', en: 'Keluar stasiun sekarang juga dan tunggu bus.' },
      { label: '4', jp: '山科駅で降りて、地下鉄に乗り換える。', en: 'Turun di Stasiun Yamashina lalu pindah ke subway.' },
    ],
    correctIndex: 3,
    explanation: 'Kereta berhenti di Stasiun Yamashina dan penumpang menuju Kyoto diminta pindah ke subway (地下鉄にお乗り換えください).',
    takeaway: '乗り換え (のりかえ) = transit/pindah jalur; 運転中止 (うんてんちゅうし) = operasi dihentikan.'
  },
  {
    id: 'jft5_q29',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan dialog di apotek mengenai cara minum obat.',
    stemJp: 'この薬はいつ飲みますか。',
    audioDialogue: [
      { speaker: 'A', jp: 'こちらが熱と喉の薬です。1日3回、朝・昼・晩、ご飯を食べた後で飲んでください。', en: 'Ini obat demam dan tenggorokan. Minum 3 kali sehari pagi, siang, malam setelah makan.' },
      { speaker: 'B', jp: '朝ご飯を食べないときはどうすればいいですか。', en: 'Kalau saya tidak sarapan bagaimana?' },
      { speaker: 'A', jp: '何か少しでも食べてから飲んでくださいね。胃に悪いですから。', en: 'Makanlah sedikit sesuatu dulu baru minum ya, karena kurang baik untuk lambung.' },
    ],
    options: [
      { label: '1', jp: 'ご飯を食べる前', en: 'Sebelum makan' },
      { label: '2', jp: '何か食べた後で1日3回', en: 'Setelah makan sesuatu, 3 kali sehari' },
      { label: '3', jp: '寝る前に1回だけ', en: 'Hanya sekali sebelum tidur' },
      { label: '4', jp: '朝は何も食べずに飲む', en: 'Pagi hari minum tanpa makan apa pun' },
    ],
    correctIndex: 1,
    explanation: 'Obat diminum 3 kali sehari setelah makan (食べた後), dan jika tidak sarapan penuh tetap harus makan sedikit dulu.',
    takeaway: 'Istilah minum obat: 食前 (sebelum makan), 食後 (sesudah makan), 就寝前 (sebelum tidur).'
  },
  {
    id: 'jft5_q30',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan dua rekan tentang makan siang hari ini. Mereka jadi makan apa?',
    stemJp: '二人は今日のお昼ご飯、何を食べることにしましたか。',
    audioDialogue: [
      { speaker: 'A', jp: 'お昼ご飯、どこか食べに行きませんか。駅前のカレー屋はどうですか。', en: 'Makan siang mau makan ke mana? Bagaimana kedai kari depan stasiun?' },
      { speaker: 'B', jp: 'あそこは昨日行ったばかりなんです。となりのうどん屋は安くておいしいですよ。', en: 'Saya baru ke sana kemarin. Kedai udon di sebelahnya murah dan enak lho.' },
      { speaker: 'A', jp: 'いいですね！今日は寒いから、温かいうどんにしましょう。', en: 'Bagus! Hari ini dingin, ayo pilih udon hangat.' },
    ],
    visualOnlyOptions: true,
    options: [
      { label: '1', jp: 'カレーライス', en: 'Nasi kari', visual: 'opt-food-curry' },
      { label: '2', jp: '温かいうどん', en: 'Udon hangat', visual: 'opt-food-udon' },
      { label: '3', jp: 'お弁当', en: 'Bento', visual: 'opt-food-bento' },
      { label: '4', jp: 'ラーメン', en: 'Ramen', visual: 'opt-food-ramen' },
    ],
    correctIndex: 1,
    explanation: 'Kari ditolak karena kemarin baru ke sana, dan akhirnya keduanya sepakat 「温かいうどんにしましょう」.',
    takeaway: '「〜にしましょう」 menandai keputusan final dalam dialog listening.'
  },
  {
    id: 'jft5_q31',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan pesan suara (留守番電話) dari teman bernama Rina.',
    stemJp: 'リナさんはどうして電話をかけましたか。',
    audioDialogue: [
      { speaker: 'A', jp: 'もしもし、リナです。今、電車の乗り換えで少し遅れています。', en: 'Halo, ini Rina. Sekarang saya agak telat karena transit kereta.' },
      { speaker: 'A', jp: '1時に駅の改札で待ち合わせでしたが、1時15分ごろになりそうです。ごめんね、先にお店に入っていて。', en: 'Janji kita jam 1 di gerbang tiket stasiun, sepertinya jadi sekitar 1:15. Maaf ya, masuk saja ke kafe duluan.' },
    ],
    options: [
      { label: '1', jp: '15分ぐらい遅れることを伝えるため', en: 'Untuk memberi tahu bahwa dia terlambat sekitar 15 menit' },
      { label: '2', jp: '約束の時間を翌日に変えたいから', en: 'Karena ingin mengubah waktu janji ke besok' },
      { label: '3', jp: '駅の場所を忘れたから聞くため', en: 'Untuk bertanya karena lupa lokasi stasiun' },
      { label: '4', jp: '今日の予定をキャンセルするため', en: 'Untuk membatalkan rencana hari ini' },
    ],
    correctIndex: 0,
    explanation: 'Rina menelepon untuk memberi tahu keterlambatan sekitar 15 menit (1時15分ごろ) dan menyuruh temannya masuk ke kedai duluan.',
    takeaway: '待ち合わせ (まちあわせ) = janji bertemu di suatu titik.'
  },
  {
    id: 'jft5_q32',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan petugas perpustakaan dengan pengunjung. Berapa buku yang bisa dipinjam hari ini?',
    stemJp: '男の人はあと何冊本を借りることができますか。',
    audioDialogue: [
      { speaker: 'A', jp: 'すみません、この本を3冊借りたいんですが。', en: 'Permisi, saya ingin meminjam 3 buku ini.' },
      { speaker: 'B', jp: 'お一人5冊まで借りられますが、カードを見たら先週2冊借りていますね。', en: 'Per orang bisa pinjam maksimal 5 buku, tapi dilihat dari kartu Anda minggu lalu sudah pinjam 2 buku ya.' },
      { speaker: 'A', jp: 'はい、まだ家にあります。じゃあ今日は全部は無理ですね。', en: 'Ya, masih ada di rumah. Berarti hari ini semua tidak bisa ya.' },
    ],
    options: [
      { label: '1', jp: '3冊（全部借りられる）', en: '3 buku (semua bisa dipinjam)' },
      { label: '2', jp: '5冊', en: '5 buku' },
      { label: '3', jp: '2冊', en: '2 buku' },
      { label: '4', jp: '1冊も借りられない', en: 'Tidak bisa pinjam satu pun' },
    ],
    correctIndex: 0,
    explanation: 'Batas maksimal adalah 5 buku. Sudah pinjam 2 buku, maka sisa kuota adalah 5 − 2 = 3 buku! Jadi ketiga buku tersebut sebenarnya BISA dipinjam.',
    takeaway: 'Hati-hati jebakan hitung sisa kuota di Choukai! 5 − 2 = 3 buku masih cukup.'
  },
  {
    id: 'jft5_q33',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan instruksi mandor mengenai pengisian formulir pemeriksaan barang.',
    stemJp: 'チェック表にはどうやって書きますか。',
    audioDialogue: [
      { speaker: 'A', jp: '箱の中身を確認したら、このチェック表に印をつけてください。', en: 'Setelah mengecek isi kotak, tolong beri tanda di lembar ceklis ini.' },
      { speaker: 'B', jp: '「レ」のチェックマークでもいいですか。', en: 'Pakai tanda centang boleh?' },
      { speaker: 'A', jp: 'いえ、問題がないときは○を書いて、壊れているときは×を書いてください。ボールペンは赤を使ってくださいね。', en: 'Tidak, kalau tidak ada masalah tulis lingkaran (○), kalau rusak tulis silang (×). Pakai pulpen merah ya.' },
    ],
    visualOnlyOptions: true,
    options: [
      { label: '1', jp: '鉛筆でチェックマークを書く', en: 'Menulis tanda centang dengan pensil', visual: 'opt-check-pencil' },
      { label: '2', jp: '赤いボールペンで○や×を書く', en: 'Menulis ○ atau × dengan pulpen merah', visual: 'opt-check-red-ox' },
      { label: '3', jp: '青いペンで○と×を書く', en: 'Menulis ○ dan × dengan pulpen biru', visual: 'opt-check-blue-ox' },
      { label: '4', jp: '何も書かなくてよい', en: 'Tidak perlu menulis apa pun', visual: 'opt-check-blank' },
    ],
    correctIndex: 1,
    explanation: 'Instruksi jelas: masalah tidak ada tulis ○, rusak tulis ×, dan pakai pulpen merah (赤いボールペン).',
    takeaway: 'Di pabrik Jepang, tanda OK hampir selalu lingkaran 「○」 dan NG adalah silang 「×」.'
  },
  {
    id: 'jft5_q34',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan dialog di loket balai kota dan perhatikan denah lantai 1. Ke loket mana perempuan itu pergi sekarang?',
    stemJp: '女の人はこれから何番の窓口へ行きますか。',
    visual: 'map-cityhall-counters',
    audioDialogue: [
      { speaker: 'A', jp: 'すみません、引っ越しをしたので住所を変更したいんですが。', en: 'Permisi, saya pindah rumah jadi mau ganti alamat.' },
      { speaker: 'B', jp: 'まずあちらの2番の窓口で紙をもらって書いてください。その後、1階の5番窓口に出してください。', en: 'Pertama ambil formulir dan isi di loket nomor 2 sana. Setelah itu serahkan ke loket nomor 5 di lantai 1.' },
      { speaker: 'A', jp: 'はい、まず2番ですね。', en: 'Baik, pertama loket 2 ya.' },
    ],
    options: [
      { label: '1', jp: '2番の窓口', en: 'Loket nomor 2' },
      { label: '2', jp: '1番の窓口', en: 'Loket nomor 1' },
      { label: '3', jp: '5番の窓口', en: 'Loket nomor 5' },
      { label: '4', jp: '3番の窓口', en: 'Loket nomor 3' },
    ],
    correctIndex: 0,
    explanation: 'Langkah pertama yang akan dilakukan sekarang (これから) adalah menuju loket nomor 2 untuk mengambil dan mengisi kertas.',
    takeaway: 'Perhatikan kata 「これから」(mulai sekarang/pertama) vs 「その後」(setelah itu).'
  },
  {
    id: 'jft5_q35',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan tentang kondisi kamar apartemen.',
    stemJp: '部屋の中で今困っていることは何ですか。',
    audioDialogue: [
      { speaker: 'A', jp: '管理会社ですか。302号室のアリです。ちょっと困っていることがあって…。', en: 'Kantor pengelola? Saya Ali dari kamar 302. Ada masalah sedikit...' },
      { speaker: 'B', jp: 'どうされましたか。水漏れですか。', en: 'Ada apa ya? Kebocoran air?' },
      { speaker: 'A', jp: 'いいえ、水道は大丈夫なんですが、エアコンのリモコンを押しても冷たい風が出ないんです。', en: 'Bukan, airnya aman, tapi meski tombol remote AC ditekan, angin dinginnya tidak keluar.' },
    ],
    visualOnlyOptions: true,
    options: [
      { label: '1', jp: '台所の水が漏れていること', en: 'Air dapur bocor', visual: 'opt-prob-leak' },
      { label: '2', jp: '隣の部屋がうるさいこと', en: 'Kamar sebelah berisik', visual: 'opt-prob-noise' },
      { label: '3', jp: '部屋の鍵をなくしたこと', en: 'Kehilangan kunci kamar', visual: 'opt-prob-key' },
      { label: '4', jp: 'エアコンから冷たい風が出ないこと', en: 'AC tidak mengeluarkan angin dingin', visual: 'opt-prob-ac' },
    ],
    correctIndex: 3,
    explanation: 'Air tidak bermasalah, keluhannya adalah AC tidak mengeluarkan udara dingin saat remote ditekan.',
    takeaway: 'Kosakata keluhan apartemen: 水漏れ (bocor air), 故障 (rusak), 電気がつかない (lampu mati).'
  },
  {
    id: 'jft5_q36',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan pengumuman dan perhatikan denah lantai toko elektronik. Di lantai berapa rice cooker dijual?',
    stemJp: '炊飯器はどの階にありますか。',
    visual: 'map-dept-floors',
    audioDialogue: [
      { speaker: 'Narration', jp: 'さくら電気へようこそ。1階はスマートフォンとパソコンの売り場です。', en: 'Selamat datang di Sakura Denki. Lantai 1 adalah bagian smartphone dan PC.' },
      { speaker: 'Narration', jp: '冷蔵庫・洗濯機・電子レンジ・炊飯器などの生活家電は、エスカレーターで上がった2階にございます。', en: 'Kulkas, mesin cuci, microwave, rice cooker, dan alat rumah tangga lainnya ada di lantai 2 naik eskalator.' },
    ],
    options: [
      { label: '1', jp: '1階', en: 'Lantai 1' },
      { label: '2', jp: '3階', en: 'Lantai 3' },
      { label: '3', jp: '2階', en: 'Lantai 2' },
      { label: '4', jp: '地下1階', en: 'Basement 1' },
    ],
    correctIndex: 2,
    explanation: 'Peralatan rumah tangga termasuk 炊飯器 (rice cooker) berada di lantai 2 (2階).',
    takeaway: '炊飯器 (すいはんき) = rice cooker; 洗濯機 (せんたくき) = mesin cuci.'
  },
  {
    id: 'jft5_q37',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan dan perhatikan peta halte bus. Bus mana yang menuju rumah sakit?',
    stemJp: '病院へ行くバスはどれですか。',
    visual: 'map-bus-stop',
    audioDialogue: [
      { speaker: 'A', jp: 'すみません、中央病院へ行きたいんですが、このバス停からどのバスに乗ればいいですか。', en: 'Permisi, saya mau ke RS Chuo, dari halte ini harus naik bus nomor berapa?' },
      { speaker: 'B', jp: '10番は市役所行き、12番は大学行きですよ。病院へ行くなら15番に乗ってください。', en: 'Nomor 10 tujuan Balai Kota, nomor 12 tujuan Universitas. Kalau ke rumah sakit, naiklah nomor 15.' },
    ],
    options: [
      { label: '1', jp: '10番のバス', en: 'Bus nomor 10' },
      { label: '2', jp: '12番のバス', en: 'Bus nomor 12' },
      { label: '3', jp: 'どのバスでも行ける', en: 'Bus mana saja bisa sampai' },
      { label: '4', jp: '15番のバス', en: 'Bus nomor 15' },
    ],
    correctIndex: 3,
    explanation: 'Untuk pergi ke rumah sakit (病院へ行くなら) naiklah bus nomor 15 (15番).',
    takeaway: 'Akhiran 「〜行き (ゆき / いき)」 berarti "jurusan/tujuan ke...".'
  },
  {
    id: 'jft5_q38',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan antara dua teman tentang rencana liburan akhir pekan.',
    stemJp: '男の人は週末、何をしますか。',
    audioDialogue: [
      { speaker: 'A', jp: 'もうすぐ週末ですね。どこか出かけますか。', en: 'Sebentar lagi akhir pekan ya. Mau pergi jalan ke mana?' },
      { speaker: 'B', jp: '先週京都へ旅行に行ったばかりなので、今度の土日は家でゆっくり掃除したり料理したりしようと思っています。', en: 'Karena minggu lalu baru saja jalan-jalan ke Kyoto, Sabtu-Minggu kali ini rencananya mau santai bersih-bersih dan masak di rumah.' },
    ],
    options: [
      { label: '1', jp: '京都へ旅行に行く', en: 'Pergi berwisata ke Kyoto' },
      { label: '2', jp: '会社へ行って仕事をする', en: 'Pergi ke kantor untuk bekerja' },
      { label: '3', jp: '家で掃除や料理をする', en: 'Membersihkan rumah dan memasak di rumah' },
      { label: '4', jp: '友達と海で泳ぐ', en: 'Berenang di laut bersama teman' },
    ],
    correctIndex: 2,
    explanation: 'Kyoto adalah rencana minggu lalu (先週行ったばかり), sementara akhir pekan ini (今度の土日) di rumah bersih-bersih dan memasak.',
    takeaway: 'Bedakan keterangan waktu lampau (先週〜たばかり) dengan rencana mendatang (今度〜ようと思っている).'
  },

  // =========================================================================
  // BAGIAN 4: MEMBACA (DOKKAI) — 12 SOAL
  // =========================================================================
  {
    id: 'jft5_q39',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca papan jadwal latihan evakuasi gempa (避難訓練) di pabrik.',
    stemJp: '雨が降った場合、避難訓練はどこで行われますか。',
    passageTitle: '避難訓練のお知らせ',
    passageJp: '日時：9月1日（金）14:00〜14:45\n集合場所：工場の前の駐車場\n※雨が降った場合は、第2体育館に集まってください。\n持ち物：ヘルメット・作業靴・タオル',
    passageEn: 'Pemberitahuan Latihan Evakuasi: Jumat 1 Sept 14.00–14.45. Titik kumpul: Parkiran depan pabrik. *Jika turun hujan, harap berkumpul di GOR 2 (Dai-ni Taiikukan). Bawaan: helm, sepatu kerja, handuk.',
    options: [
      { label: '1', jp: '工場の前の駐車場', en: 'Parkiran depan pabrik' },
      { label: '2', jp: '中止になる', en: 'Dibatalkan' },
      { label: '3', jp: '社員食堂', en: 'Kantin karyawan' },
      { label: '4', jp: '第2体育館', en: 'GOR ke-2 (Dai-ni Taiikukan)' },
    ],
    correctIndex: 3,
    explanation: 'Pada catatan kondisi hujan (雨が降った場合は), lokasi berkumpul dipindah ke 第2体育館.',
    takeaway: '避難訓練 (ひなんくんれん) = latihan evakuasi bencana, rutin diadakan tiap September di Jepang.'
  },
  {
    id: 'jft5_q40',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca pengumuman kartu anggota (ポイントカード) di supermarket.',
    stemJp: '毎月15日に買い物をすると、どんなよいことがありますか。',
    passageTitle: 'みどりスーパー ポイントカードのご案内',
    passageJp: '・200円のお買い物ごとに1ポイントつきます。\n・500ポイントたまると、500円分の割引券として使えます。\n・毎月15日と25日は「ポイント2倍デー」です！\n※たばこや切手はポイントの対象外です。',
    passageEn: 'Setiap belanja 200 yen dapat 1 poin. Terkumpul 500 poin bisa dipakai sebagai kupon diskon 500 yen. Tiap tgl 15 dan 25 adalah Hari Poin 2x Lipat! *Rokok dan perangko tidak mendapat poin.',
    options: [
      { label: '1', jp: '商品がすべて半額になる。', en: 'Semua barang diskon setengah harga.' },
      { label: '2', jp: '200円しか払わなくていい。', en: 'Hanya perlu membayar 200 yen.' },
      { label: '3', jp: 'たばこと切手が無料でもらえる。', en: 'Mendapat rokok dan perangko gratis.' },
      { label: '4', jp: 'いつもよりポイントが2倍たまる。', en: 'Poin terkumpul 2 kali lipat dari biasanya.' },
    ],
    correctIndex: 3,
    explanation: 'Setiap tanggal 15 dan 25 adalah hari poin 2 kali lipat (ポイント2倍デー).',
    takeaway: '対象外 (たいしょうがい) = di luar cakupan promo / tidak termasuk.'
  },
  {
    id: 'jft5_q41',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca pesan catatan (メモ) dari kepala tim di meja kerja.',
    stemJp: '田中さんはこれからまず何をしますか。',
    passageTitle: '田中さんへ（鈴木より）',
    passageJp: 'お疲れ様です。先ほどA社から電話がありました。\n注文した部品の数が間違っているそうです。\n申し訳ありませんが、すぐA社の山田さんに折り返し電話をしてください。\n電話番号は 03-1234-5678 です。よろしくお願いします。',
    passageEn: 'Untuk Tanaka (dari Suzuki): Tadi ada telepon dari Perusahaan A. Katanya jumlah suku cadang yang dipesan salah. Maaf merepotkan, segera telepon balik Bapak Yamada di Perusahaan A (03-1234-5678).',
    options: [
      { label: '1', jp: '鈴木さんにメールで電話番を聞く。', en: 'Bertanya nomor telepon ke Suzuki lewat email.' },
      { label: '2', jp: '新しい部品を自分の家へ届ける。', en: 'Mengantar suku cadang baru ke rumahnya sendiri.' },
      { label: '3', jp: 'すぐA社の山田さんに電話をかける。', en: 'Segera menelepon Bapak Yamada dari Perusahaan A.' },
      { label: '4', jp: '明日まで何もしないで待つ。', en: 'Menunggu tanpa berbuat apa-apa sampai besok.' },
    ],
    correctIndex: 2,
    explanation: 'Instruksi memo jelas: segera telepon balik (折り返し電話をしてください) Bapak Yamada di nomor yang tertulis.',
    takeaway: '折り返し電話 (おりかえしでんわ) = menelepon balik.'
  },
  {
    id: 'jft5_q42',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca informasi jam buka kolam renang umum kota.',
    stemJp: '木曜日の夜7時に泳ぎに行きたいです。泳ぐことができますか。',
    passageTitle: '市立プール ご利用案内',
    passageJp: '営業時間：火曜〜土曜 9:00〜21:00／日曜・祝日 9:00〜17:00\n休館日：毎週月曜日・年末年始\n料金：大人 400円／子ども 200円\n※必ず水泳帽子をかぶってください。',
    passageEn: 'Jam buka: Sel–Sab 09.00–21.00 / Minggu & Libur Nasional 09.00–17.00. Tutup: Setiap Senin & Akhir-Awal Tahun. Tarif: Dewasa 400 yen. Wajib memakai topi renang.',
    options: [
      { label: '1', jp: 'いいえ、木曜日は休館日なので泳げない。', en: 'Tidak, hari Kamis tutup sehingga tidak bisa berenang.' },
      { label: '2', jp: 'いいえ、17時で閉まるので泳げない。', en: 'Tidak, tutup pukul 17.00 sehingga tidak bisa berenang.' },
      { label: '3', jp: 'はい、21時まで開いているので泳げる。', en: 'Ya, buka sampai pukul 21.00 sehingga bisa berenang.' },
      { label: '4', jp: 'はい、水泳帽子がなくても泳げる。', en: 'Ya, tanpa topi renang pun boleh berenang.' },
    ],
    correctIndex: 2,
    explanation: 'Kamis masuk rentang 火曜〜土曜 (buka 9:00–21:00), jadi jam 7 malam (19:00) masih buka dan bisa berenang.',
    takeaway: '休館日 (きゅうかんび) = hari libur gedung/fasilitas; 年末年始 = libur akhir & awal tahun.'
  },
  {
    id: 'jft5_q43',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca pengumuman perubahan jadwal bus antar-jemput karyawan (送迎バス).',
    stemJp: '来週の月曜日から、朝のバスはどこから出発しますか。',
    passageTitle: '通勤バス 乗り場変更のお知らせ',
    passageJp: '駅の工事のため、来週の月曜日（7月3日）から、朝の通勤バスの乗り場が変わります。\nこれまで：東口ロータリー\nこれから：西口コンビニの前\n※出発時間（7:40・8:00）は今までと同じです。',
    passageEn: 'Karena perbaikan stasiun, mulai Senin depan (3 Juli) halte bus komuter pagi berubah. Sebelumnya: Bundaran Pintu Timur. Sekarang: Depan Konbini Pintu Barat. Jam berangkat (7:40 & 8:00) tetap sama.',
    options: [
      { label: '1', jp: '東口ロータリー', en: 'Bundaran Pintu Timur' },
      { label: '2', jp: '西口コンビニの前', en: 'Depan Konbini Pintu Barat' },
      { label: '3', jp: '会社の駐車場', en: 'Parkiran perusahaan' },
      { label: '4', jp: '南口タクシー乗り場', en: 'Pangkalan taksi Pintu Selatan' },
    ],
    correctIndex: 1,
    explanation: 'Tercantum jelas: これまで (sebelumnya) Pintu Timur → これから (selanjutnya) Depan Konbini Pintu Barat (西口コンビニの前).',
    takeaway: 'これまで (sejauh ini) vs これから (ke depan/mulai sekarang) sering muncul di memo perubahan.'
  },
  {
    id: 'jft5_q44',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca catatan label obat batuk yang dibeli di apotek.',
    stemJp: 'この薬を飲むとき、気をつけなければならないことは何ですか。',
    passageTitle: 'かぜ薬の使用上の注意',
    passageJp: '・15歳以上：1回2錠を1日3回飲んでください。\n・この薬を飲むと眠くなることがありますので、飲んだ後は車やバイクの運転をしないでください。\n・お酒と一緒に飲まないでください。',
    passageEn: '15 tahun ke atas: 2 tablet per minum, 3 kali sehari. Obat ini dapat menyebabkan kantuk, jadi jangan mengemudi mobil atau motor setelah minum. Jangan diminum bersama alkohol.',
    options: [
      { label: '1', jp: '飲んだ後すぐに自転車や車を運転すること。', en: 'Langsung menyetir mobil setelah minum.' },
      { label: '2', jp: '飲んだ後は車やバイクを運転しないこと。', en: 'Tidak menyetir mobil atau motor setelah minum obat.' },
      { label: '3', jp: 'ビールと一緒に2錠飲むこと。', en: 'Minum 2 tablet bersama bir.' },
      { label: '4', jp: '1回に6錠まとめて飲むこと。', en: 'Minum 6 tablet sekaligus dalam sekali minum.' },
    ],
    correctIndex: 1,
    explanation: 'Karena menyebabkan kantuk (眠くなる), dilarang menyetir mobil atau motor setelah minum obat ini.',
    takeaway: '錠 (じょう) = satuan tablet/pil obat; 眠い (ねむい) = mengantuk.'
  },
  {
    id: 'jft5_q45',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca undangan kursus memasak internasional di balai kota.',
    stemJp: '参加したい人は何を持っていかなければなりませんか。',
    passageTitle: '世界の料理教室 参加者募集！',
    passageJp: '一緒にインドネシアのナシゴレンを作りませんか。\n日時：10月14日（土）10:00〜13:00\n参加費：800円（材料費込み）\n持ち物：エプロン・三角巾（頭にかぶる布）・飲み物\n※スリッパはこちらで用意します。',
    passageEn: 'Ayo buat Nasi Goreng Indonesia! Sabtu 14 Okt 10.00–13.00. Biaya 800 yen (termasuk bahan). Bawaan: celemek, penutup kepala (kain segitiga), minuman. *Sandal dalam ruangan disiapkan panitia.',
    options: [
      { label: '1', jp: '料理の材料とスリッパ', en: 'Bahan masakan dan sandal' },
      { label: '2', jp: 'エプロン・三角巾・飲み物', en: 'Celemek, penutup kepala, dan minuman' },
      { label: '3', jp: 'フライパンとお皿', en: 'Penggorengan dan piring' },
      { label: '4', jp: '何も持っていく必要はない', en: 'Tidak perlu membawa apa pun' },
    ],
    correctIndex: 1,
    explanation: 'Pada bagian 持ち物 tertulis peserta harus membawa celemek, penutup kepala, dan minuman; bahan sudah termasuk biaya dan sandal disediakan.',
    takeaway: '〜込み (〜こみ) = sudah termasuk; 用意する (よういする) = menyiapkan.'
  },
  {
    id: 'jft5_q46',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca email penawaran magang/kursus pelatihan keterampilan kerja.',
    stemJp: 'パソコンが借りられない場合はどうなっていますか。',
    passageTitle: '無料パソコン講座のご案内',
    passageJp: '仕事に役立つエクセルの基本を学びます。\n定員：先着15名（定員になり次第しめきります）\n場所：国際交流センター 2階\n※会場のパソコンは10台まで無料でお貸しできます。自分のノートパソコンを持参できる方はお持ちください。',
    passageEn: 'Kursus PC Gratis (Excel Dasar). Kuota: 15 orang pendaftar pertama. Lokasi: Pusat Pertukaran Internasional Lt. 2. *PC tempat acara bisa dipinjamkan gratis hingga 10 unit. Bagi yang bisa membawa laptop sendiri harap dibawa.',
    options: [
      { label: '1', jp: 'エクセルは使わないで手書きで学ぶ。', en: 'Belajar tulis tangan tanpa memakai Excel.' },
      { label: '2', jp: '会場で全員必ずパソコンを買わされる。', en: 'Semua peserta wajib membeli PC di lokasi.' },
      { label: '3', jp: '15人全員に無料のパソコンをプレゼントする。', en: 'Semua 15 peserta diberi hadiah PC gratis.' },
      { label: '4', jp: '自分のノートパソコンがあれば持っていく。', en: 'Jika punya laptop sendiri, membawanya ke lokasi.' },
    ],
    correctIndex: 3,
    explanation: 'PC pinjaman hanya 10 unit untuk kuota 15 orang, sehingga yang punya laptop diminta membawa sendiri (持参できる方はお持ちください).',
    takeaway: '先着 (せんちゃく) = siapa cepat dia dapat; 定員 (ていいん) = batas kuota peserta.'
  },
  {
    id: 'jft5_q47',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca pengumuman di papan informasi asrama mengenai penggunaan mesin cuci bersama.',
    stemJp: '夜10時以降、してはいけないことは何ですか。',
    passageTitle: '寮のルールについて（お願い）',
    passageJp: 'いつも寮をきれいに使っていただきありがとうございます。\n最近、夜遅くに洗濯機を使う音で眠れないという相談がありました。\nみんなが気持ちよく生活できるよう、洗濯機と乾燥機の使用は夜10時までにしてください。\nまた、取り出した洗濯物はすぐに部屋へ持って帰ってください。',
    passageEn: 'Terima kasih selalu menjaga kebersihan asrama. Akhir-akhir ini ada keluhan sulit tidur karena suara mesin cuci larut malam. Agar semua nyaman, gunakan mesin cuci dan pengering maksimal pukul 22.00. Segera bawa kembali cucian ke kamar setelah selesai.',
    options: [
      { label: '1', jp: '洗濯機や乾燥機を回すこと。', en: 'Menyalakan mesin cuci atau mesin pengering.' },
      { label: '2', jp: '洗濯物を自分の部屋へ持って帰ること。', en: 'Membawa cucian kembali ke kamar sendiri.' },
      { label: '3', jp: '部屋の中で静かに本を読むこと。', en: 'Membaca buku dengan tenang di dalam kamar.' },
      { label: '4', jp: '昼間に洗濯をすること。', en: 'Mencuci pakaian pada siang hari.' },
    ],
    correctIndex: 0,
    explanation: 'Penggunaan mesin cuci dan pengering (洗濯機と乾燥機) dibatasi maksimal sampai pukul 22.00 (夜10時まで).',
    takeaway: '〜以降 (いこう) = setelah waktu tersebut (sejak dan seterusnya).'
  },
  {
    id: 'jft5_q48',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca formulir pendaftaran pengiriman barang pindahan/paket.',
    stemJp: '壊れやすいお皿を送るとき、どの欄に丸をつけますか。',
    passageTitle: '宅配便 伝票の書き方',
    passageJp: '品名：できるだけ具体的に書いてください（例：洋服・本・お菓子）。\n希望時間帯：午前中／14〜16時／16〜18時／18〜20時\n取扱注意マーク：\n・ワレモノ（ガラスや陶器など壊れやすいもの）\n・水濡れ厳禁（濡れてはいけないもの）\n・天地無用（上下逆さまにしてはいけないもの）',
    passageEn: 'Nama barang: tulis spesifik (baju, buku, kue). Jam tiba: pagi / 14-16 / 16-18 / 18-20. Stiker perhatian: Waremono (barang pecah belah), Mizunure Genkin (dilarang kena air), Tenchi Muyo (jangan dibalik atas-bawah).',
    options: [
      { label: '1', jp: 'ワレモノ', en: 'Barang mudah pecah (Waremono)' },
      { label: '2', jp: '水濡れ厳禁', en: 'Dilarang basah (Mizunure Genkin)' },
      { label: '3', jp: '午前中', en: 'Waktu pengiriman pagi hari' },
      { label: '4', jp: 'お菓子', en: 'Kategori kue/camilan' },
    ],
    correctIndex: 0,
    explanation: 'Piring keramik atau kaca yang mudah pecah termasuk kategori ワレモノ (ガラスや陶器など壊れやすいもの).',
    takeaway: 'Tiga istilah wajib kurir Jepang: ワレモノ (pecah belah), 天地無用 (jangan dibalik), 厳禁 (dilarang keras).'
  },
  {
    id: 'jft5_q49',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca cerita pendek tentang kebiasaan baru seorang pekerja magang di Jepang.',
    stemJp: '筆者が日本に来てから新しく始めたことは何ですか。',
    passageTitle: '自転車と朝の散歩',
    passageJp: 'インドネシアにいたときは、暑くてあまり歩かなかったので、ほとんどバイクで移動していました。でも日本に来てからは、駅まで毎日15分歩いたり、休みの日に自転車で川沿いを走ったりするようになりました。季節によって木の色や花が変わるのを見るのが楽しくて、体も前より元気になった気がします。',
    passageEn: 'Saat di Indonesia, karena panas saya jarang jalan kaki dan hampir selalu naik motor. Namun setelah datang ke Jepang, saya jadi berjalan kaki 15 menit tiap hari ke stasiun dan bersepeda di tepi sungai saat hari libur. Melihat warna pohon dan bunga berubah sesuai musim terasa menyenangkan, dan badan saya terasa lebih sehat dari sebelumnya.',
    options: [
      { label: '1', jp: '日本でも毎日バイクで会社へ通っている。', en: 'Di Jepang pun setiap hari pergi kerja naik motor.' },
      { label: '2', jp: '日本は暑すぎるので外に出なくなった。', en: 'Karena Jepang terlalu panas jadi tidak keluar rumah.' },
      { label: '3', jp: '駅まで歩いたり、休日に自転車で走ったりしている。', en: 'Berjalan kaki ke stasiun dan bersepeda saat hari libur.' },
      { label: '4', jp: '花や木を見るのが嫌いになった。', en: 'Menjadi tidak suka melihat bunga dan pohon.' },
    ],
    correctIndex: 2,
    explanation: 'Penulis membandingkan kebiasaannya dulu (naik motor di Indonesia) dengan kebiasaan barunya di Jepang: berjalan 15 menit ke stasiun dan bersepeda di tepi sungai saat libur.',
    takeaway: 'Pola 「〜ようになりました」 selalu menunjukkan perubahan kebiasaan atau kemampuan baru.'
  },
  {
    id: 'jft5_q50',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Cari informasi pada papan petunjuk peron stasiun berikut untuk menjawab pertanyaan.',
    passageTitle: 'さくら駅 電車のりばのご案内',
    passageJp: '・1番線：各駅停車（東京行き） 9:05 / 9:20\n・2番線：快速（東京行き・所要20分） 9:10 / 9:30\n・3番線：特急（大阪行き・特急券が必要） 9:15\n・4番線：各駅停車（横浜行き） 9:12',
    passageEn: 'Peron Stasiun Sakura: Peron 1 Lokal (tujuan Tokyo) 09:05 / 09:20 | Peron 2 Rapid (tujuan Tokyo, 20 menit) 09:10 / 09:30 | Peron 3 Limited Express (tujuan Osaka, perlu tiket ekspres) 09:15 | Peron 4 Lokal (tujuan Yokohama) 09:12.',
    stemJp: '質問：今9時08分です。一番早く東京へ行きたい人は、何番線の電車に乗ればいいですか。',
    options: [
      { label: '1', jp: '2番線（9時10分の快速）', en: 'Peron 2 (Rapid pukul 09.10)' },
      { label: '2', jp: '1番線（9時05分の各駅停車）', en: 'Peron 1 (Lokal pukul 09.05)' },
      { label: '3', jp: '3番線（9時15分の特急）', en: 'Peron 3 (Ekspres pukul 09.15)' },
      { label: '4', jp: '4番線（9時12分の各駅停車）', en: 'Peron 4 (Lokal pukul 09.12)' },
    ],
    correctIndex: 0,
    explanation: 'Sekarang pukul 09.08 sehingga kereta 09.05 sudah lewat. Tujuan Tokyo berikutnya yang tercepat adalah Rapid pukul 09.10 di Peron 2 (2番線).',
    takeaway: 'Saat membaca jadwal kereta (時刻表), periksa jam saat ini, arah tujuan (〜行き), dan jenis keretanya.'
  },
];
