import { TryoutQuestion } from '../types/study';

export const TRYOUT_JFT4_QUESTIONS: TryoutQuestion[] = [
  // =========================================================================
  // BAGIAN 1: HURUF DAN KOSAKATA (MOJI / GOI) — 13 SOAL
  // =========================================================================
  {
    id: 'jft4_q01',
    section: 'Script & Vocabulary',
    questionType: 'kanji-reading',
    promptInstruction: 'Bagaimana cara membaca kata kanji yang diberi tanda 【 】?',
    stemJp: '今月の【二十日】に市役所で手続きをします。',
    highlightTerm: '二十日',
    options: [
      { label: '1', jp: 'とおか' },
      { label: '2', jp: 'にじゅうにち' },
      { label: '3', jp: 'ふつか' },
      { label: '4', jp: 'はつか' },
    ],
    correctIndex: 3,
    explanation: 'Tanggal 20 setiap bulan memiliki bacaan khusus yaitu はつか (hatsuka).',
    takeaway: 'Hafalkan tanggal bacaan khusus: 1日(ついたち), 4日(よっか), 8日(ようか), 10日(とおか), 20日(はつか).'
  },
  {
    id: 'jft4_q02',
    section: 'Script & Vocabulary',
    questionType: 'kanji-reading',
    promptInstruction: 'Bagaimana cara membaca kata kanji yang diberi tanda 【 】?',
    stemJp: 'この町の【人口】は毎年増えています。',
    highlightTerm: '人口',
    options: [
      { label: '1', jp: 'じんこう' },
      { label: '2', jp: 'ひとぐち' },
      { label: '3', jp: 'にんこう' },
      { label: '4', jp: 'じんぐち' },
    ],
    correctIndex: 0,
    explanation: '人口 dibaca じんこう yang berarti jumlah penduduk / populasi.',
    takeaway: 'Bedakan 入口 (いりぐち = pintu masuk) dengan 人口 (じんこう = populasi).'
  },
  {
    id: 'jft4_q03',
    section: 'Script & Vocabulary',
    questionType: 'kanji-reading',
    promptInstruction: 'Pilih kanji yang tepat untuk kata hiragana dalam 【 】.',
    stemJp: '病院のとなりに【やっきょく】があります。',
    highlightTerm: 'やっきょく',
    options: [
      { label: '1', jp: '図書館' },
      { label: '2', jp: '郵便局' },
      { label: '3', jp: '薬局' },
      { label: '4', jp: '市役所' },
    ],
    correctIndex: 2,
    explanation: '薬局 (やっきょく) berarti apotek; 郵便局 adalah kantor pos.',
    takeaway: 'Kanji 薬 (くすり = obat) + 局 (きょく = kantor/biro) = apotek.'
  },
  {
    id: 'jft4_q04',
    section: 'Script & Vocabulary',
    questionType: 'kanji-reading',
    promptInstruction: 'Bagaimana cara membaca kata kanji yang diberi tanda 【 】?',
    stemJp: 'この列車は【特急】ですから、小さい駅には止まりません。',
    highlightTerm: '特急',
    options: [
      { label: '1', jp: 'きゅうこう' },
      { label: '2', jp: 'とくきゅう' },
      { label: '3', jp: 'とっく' },
      { label: '4', jp: 'とっきゅう' },
    ],
    correctIndex: 3,
    explanation: '特急 dibaca とっきゅう (kereta ekspres terbatas yang hanya berhenti di stasiun besar).',
    takeaway: 'Jenis kereta di Jepang: 各駅停車 (lokal) → 快速 (rapid) → 急行 (express) → 特急 (limited express).'
  },
  {
    id: 'jft4_q05',
    section: 'Script & Vocabulary',
    questionType: 'context-vocab',
    promptInstruction: 'Pilih kata yang paling tepat untuk mengisi bagian (　　　).',
    stemJp: '銀行の窓口で番号札を取って、名前が（　　　）まで待ちます。',
    stemReading: 'ぎんこうの まどぐちで ばんごうふだを とって、なまえが（　　　）まで まちます。',
    options: [
      { label: '1', jp: '壊れる', reading: 'こわれる', en: 'rusak' },
      { label: '2', jp: '呼ばれる', reading: 'よばれる', en: 'dipanggil' },
      { label: '3', jp: '慣れる', reading: 'なれる', en: 'terbiasa' },
      { label: '4', jp: '遅れる', reading: 'おくれる', en: 'terlambat' },
    ],
    correctIndex: 1,
    explanation: '呼ばれる (bentuk pasif dari 呼ぶ = memanggil) berarti "nama Anda dipanggil".',
    takeaway: 'Di klinik dan bank Jepang, sering terdengar 「お名前が呼ばれるまでお待ちください」.'
  },
  {
    id: 'jft4_q06',
    section: 'Script & Vocabulary',
    questionType: 'context-vocab',
    promptInstruction: 'Pilih kata yang paling tepat untuk mengisi bagian (　　　).',
    stemJp: '図書館で本を借りましたから、二週間以内に（　　　）なければなりません。',
    stemReading: 'としょかんで ほんを かりましたから、にしゅうかん いないに（　　　）なければ なりません。',
    options: [
      { label: '1', jp: '貸さ', reading: 'かさ', en: 'meminjamkan' },
      { label: '2', jp: '帰ら', reading: 'かえら', en: 'pulang' },
      { label: '3', jp: '返さ', reading: 'かえさ', en: 'mengembalikan' },
      { label: '4', jp: '払わ', reading: 'はらわ', en: 'membayar' },
    ],
    correctIndex: 2,
    explanation: 'Mengembalikan barang pinjaman menggunakan 返す (かえす) → 返さなければなりません.',
    takeaway: 'Jangan tertukar: 帰る (pulang ke rumah) vs 返す (mengembalikan barang).'
  },
  {
    id: 'jft4_q07',
    section: 'Script & Vocabulary',
    questionType: 'context-vocab',
    promptInstruction: 'Pilih kata yang paling tepat untuk mengisi bagian (　　　).',
    stemJp: 'アパートの部屋の中が暑いので、窓を開けて（　　　）をしましょう。',
    stemReading: 'アパートの へやの なかが あついので、まどを あけて（　　　）を しましょう。',
    options: [
      { label: '1', jp: '分別', reading: 'ぶんべつ', en: 'pemilahan sampah' },
      { label: '2', jp: '換気', reading: 'かんき', en: 'ventilasi / pertukaran udara' },
      { label: '3', jp: '貯金', reading: 'ちょきん', en: 'menabung' },
      { label: '4', jp: '出席', reading: 'しゅっせき', en: 'kehadiran' },
    ],
    correctIndex: 1,
    explanation: '換気 (かんき) berarti membuka jendela atau menyalakan kipas untuk mengganti udara ruangan.',
    takeaway: 'Pasangan umum di fasilitas Jepang: 窓を開けて換気する.'
  },
  {
    id: 'jft4_q08',
    section: 'Script & Vocabulary',
    questionType: 'sign-notice',
    promptInstruction: 'Perhatikan tanda di stasiun kereta ini. Apa artinya?',
    stemJp: '駅のホームの階段にこの表示があります。',
    visual: 'sign-no-rush',
    noticeBox: {
      title: '駆け込み乗車はおやめください',
      lines: ['ドアが閉まる直前に走って乗ると大変危険です。']
    },
    options: [
      { label: '1', jp: '電車に走って急いで乗ってはいけません。', en: 'Jangan berlari terburu-buru masuk saat pintu kereta hampir tertutup.' },
      { label: '2', jp: 'ホームでは一番前の車両に乗ってください。', en: 'Silakan naik gerbong paling depan di peron.' },
      { label: '3', jp: '階段を使って降りてはいけません。', en: 'Dilarang turun menggunakan tangga.' },
      { label: '4', jp: '次の電車は十分後に到着します。', en: 'Kereta berikutnya tiba 10 menit lagi.' },
    ],
    correctIndex: 0,
    explanation: '駆け込み乗車 (かけこみじょうしゃ) berarti berlari menerobos pintu kereta yang hampir menutup.',
    takeaway: '「〜はおやめください」 adalah larangan sopan resmi di fasilitas transportasi Jepang.'
  },
  {
    id: 'jft4_q09',
    section: 'Script & Vocabulary',
    questionType: 'sign-notice',
    promptInstruction: 'Perhatikan papan informasi di halte bus ini. Kapan bus ini berangkat?',
    stemJp: '駅前のバス停に下の案内が出ています。',
    visual: 'sign-bus-schedule',
    noticeBox: {
      title: '市役所行き バス時刻表',
      lines: ['平日：8:10 / 8:40 / 9:10', '土日祝：運休（バスは出ません）']
    },
    options: [
      { label: '1', jp: '市役所は毎日夜9時まで開いています。', en: 'Balai kota buka setiap hari sampai pukul 21.00.' },
      { label: '2', jp: '平日は9時10分が最初のバスです。', en: 'Pada hari kerja bus pertama adalah pukul 09.10.' },
      { label: '3', jp: '祝日も朝8時10分にバスが出ます。', en: 'Pada hari libur nasional bus tetap berangkat pukul 08.10.' },
      { label: '4', jp: '土曜日と日曜日、祝日はこのバスに乗れません。', en: 'Pada hari Sabtu, Minggu, dan hari libur nasional bus ini tidak beroperasi.' },
    ],
    correctIndex: 3,
    explanation: '土日祝：運休 artinya hari Sabtu (土), Minggu (日), dan hari libur nasional (祝) bus tidak berjalan.',
    takeaway: 'Singkatan kalender jadwal Jepang: 平日 (Senin–Jumat), 土 (Sabtu), 日 (Minggu), 祝 (Libur nasional).'
  },
  {
    id: 'jft4_q10',
    section: 'Script & Vocabulary',
    questionType: 'sign-notice',
    promptInstruction: 'Perhatikan tanda di area parkir apartemen ini. Apa aturannya?',
    stemJp: 'マンションの自転車置き場に貼ってある紙です。',
    visual: 'sign-bicycle-park',
    noticeBox: {
      title: '駐輪場のご案内',
      lines: ['登録シールがない自転車は撤去します。', '管理室で無料シールをもらってください。']
    },
    options: [
      { label: '1', jp: 'バイクもここへ止めることができる。', en: 'Sepeda motor juga boleh diparkir di sini.' },
      { label: '2', jp: '自転車を止めるために毎月お金を払う必要がある。', en: 'Perlu membayar uang bulanan untuk memarkir sepeda.' },
      { label: '3', jp: 'マンションの人は駐輪場を使ってはいけない。', en: 'Penghuni apartemen dilarang memakai tempat parkir sepeda.' },
      { label: '4', jp: '自転車に貼る登録シールを管理室でもらわなければならない。', en: 'Harus mengambil stiker registrasi sepeda (gratis) di ruang pengelola.' },
    ],
    correctIndex: 3,
    explanation: 'Sepeda tanpa stiker registrasi (登録シール) akan disingkirkan (撤去), sehingga penghuni harus mengambil stiker gratis di ruang pengelola (管理室).',
    takeaway: 'Di apartemen Jepang, sepeda wajib menempel stiker registrasi penghuni.'
  },
  {
    id: 'jft4_q11',
    section: 'Script & Vocabulary',
    questionType: 'sign-notice',
    promptInstruction: 'Perhatikan rambu lalu lintas / fasilitas umum ini. Apa maksudnya?',
    stemJp: '病院の待合室にこの表示があります。',
    visual: 'sign-priority-seat',
    noticeBox: {
      title: '優先席',
      lines: ['お年寄り・体の不自由な方・妊婦さんにお譲りください。']
    },
    options: [
      { label: '1', jp: 'ここは病院のスタッフ専用の席です。', en: 'Ini kursi khusus staf rumah sakit.' },
      { label: '2', jp: '元気な若い人は、必要な人に席を譲ってください。', en: 'Orang muda yang sehat harap memberikan kursi kepada yang membutuhkan.' },
      { label: '3', jp: 'この席では飲み物を飲まなければなりません。', en: 'Di kursi ini harus minum.' },
      { label: '4', jp: '予約した人しか座れません。', en: 'Hanya orang yang memesan yang boleh duduk.' },
    ],
    correctIndex: 1,
    explanation: '優先席 (ゆうせんせき) adalah kursi prioritas untuk lansia (お年寄り), penyandang disabilitas, dan ibu hamil (妊婦さん).',
    takeaway: '優先席 selalu muncul di kereta, bus, dan ruang tunggu klinik di Jepang.'
  },
  {
    id: 'jft4_q12',
    section: 'Script & Vocabulary',
    questionType: 'context-vocab',
    promptInstruction: 'Pilih arti yang paling tepat untuk kata yang diberi tanda 【 】.',
    stemJp: '駅前のコンビニは【年中無休】で営業しています。',
    stemReading: 'えきまえの コンビニは（ねんじゅうむきゅう）で えいぎょうして います。',
    highlightTerm: '年中無休',
    options: [
      { label: '1', jp: '昼間だけ開いていること', en: 'Hanya buka pada siang hari' },
      { label: '2', jp: '日曜日だけ休むこと', en: 'Libur hanya pada hari Minggu' },
      { label: '3', jp: '一年中ずっと休みがないこと', en: 'Buka sepanjang tahun tanpa hari libur' },
      { label: '4', jp: 'お正月は必ず閉まっていること', en: 'Pasti tutup saat Tahun Baru' },
    ],
    correctIndex: 2,
    explanation: '年中無休 (ねんじゅうむきゅう) berarti buka setiap hari sepanjang tahun tanpa hari libur.',
    takeaway: '年中無休 (buka terus tiap hari) ↔ 定休日 (hari libur rutin).'
  },
  {
    id: 'jft4_q13',
    section: 'Script & Vocabulary',
    questionType: 'context-vocab',
    promptInstruction: 'Pilih kata kanji yang paling tepat untuk mengisi bagian (　　　).',
    stemJp: '病院へ行くときは、受付に（　　　）を見せてください。',
    stemReading: 'びょういんへ いくときは、うけつけに（　　　）を みせて ください。',
    options: [
      { label: '1', jp: '保険証', en: 'kartu asuransi kesehatan' },
      { label: '2', jp: '電話番号', en: 'nomor telepon' },
      { label: '3', jp: '自己紹介', en: 'perkenalan diri' },
      { label: '4', jp: '洗濯物', en: 'cucian pakaian' },
    ],
    correctIndex: 0,
    explanation: '保険証 (ほけんしょう) adalah kartu asuransi kesehatan yang wajib ditunjukkan di resepsionis klinik/rumah sakit.',
    takeaway: 'Kenali istilah dokumen penting di Jepang: 保険証 (asuransi), 在留カード (kartu izin tinggal), 住民票 (domisili).'
  },

  // =========================================================================
  // BAGIAN 2: PERCAKAPAN DAN EKSPRESI (KAIWA / HYOGEN) — 13 SOAL
  // =========================================================================
  {
    id: 'jft4_q14',
    section: 'Conversation & Expression',
    questionType: 'context-vocab',
    promptInstruction: 'Pilih bentuk kata kerja yang paling tepat untuk melengkapi percakapan berikut.',
    stemJp: '（休憩室で）\n同僚：「日本へ（　　　）前に、どのぐらい日本語を勉強しましたか。」\nあなた：「国で半年勉強しました。」',
    stemReading: 'どうりょう：「にほんへ（　　　）まえに、どのぐらい にほんごを べんきょうしましたか。」',
    options: [
      { label: '1', jp: '来て', en: 'bentuk て (salah)' },
      { label: '2', jp: '来た', en: 'bentuk lampau (salah)' },
      { label: '3', jp: '来る', en: 'datang (bentuk kamus + 前に)' },
      { label: '4', jp: '来ない', en: 'bentuk negatif (salah)' },
    ],
    correctIndex: 2,
    explanation: 'Pola 「〜前に」 (sebelum melakukan...) SELALU memakai bentuk kamus (来る前に), meskipun kalimat utamanya berbentuk lampau!',
    takeaway: 'Aturan emas: Bentuk Kamus + 前に vs Bentuk て + から.'
  },
  {
    id: 'jft4_q15',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih respons yang paling tepat di loket balai kota (市役所).',
    stemJp: '住民票がほしいです。窓口の人に何と言いますか。',
    options: [
      { label: '1', jp: 'すみません、住民票を取りたいんですが。', en: 'Permisi, saya ingin mengurus/mengambil surat keterangan domisili.' },
      { label: '2', jp: 'すみません、住民票をあげたいんですが。', en: 'Permisi, saya ingin memberikan surat domisili.' },
      { label: '3', jp: 'すみません、住民票が壊れました。', en: 'Permisi, surat domisili saya rusak.' },
      { label: '4', jp: 'すみません、住民票に間に合いません。', en: 'Permisi, saya tidak sempat ke surat domisili.' },
    ],
    correctIndex: 0,
    explanation: 'Untuk mengambil/mengurus dokumen resmi seperti 住民票 (じゅうみんひょう), gunakan ungkapan 「〜を取りたいんですが」.',
    takeaway: '住民票 (surat domisili) bisa diambil di 市役所 atau mesin fotokopi konbini dengan kartu My Number.'
  },
  {
    id: 'jft4_q16',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih respons yang paling wajar dalam percakapan di klinik gigi.',
    stemJp: '受付：「今日はどうなさいましたか。」\nあなた：「（　　　）」',
    options: [
      { label: '1', jp: '三時半に予約を取ってください。', en: 'Tolong buat janji pukul 3.30.' },
      { label: '2', jp: 'はい、毎週日曜日に磨いています。', en: 'Ya, saya menyikatnya setiap Minggu.' },
      { label: '3', jp: 'いいえ、保険証を忘れてしまいました。', en: 'Tidak, saya lupa kartu asuransi.' },
      { label: '4', jp: '昨日から奥歯がとても痛いんです。', en: 'Sejak kemarin gigi geraham saya sangat sakit.' },
    ],
    correctIndex: 3,
    explanation: '「どうなさいましたか」 adalah bentuk hormat dari "Ada keluhan apa?", sehingga dijawab dengan gejala yang dirasakan.',
    takeaway: 'Gunakan 「〜んです」 saat menjelaskan keluhan atau alasan secara alami kepada dokter/resepsionis.'
  },
  {
    id: 'jft4_q17',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih balasan yang sopan untuk tetangga yang baru pindah.',
    stemJp: '新しい隣人：「隣の302号室に引っ越してきた鈴木です。これからよろしくお願いします。」\nあなた：「（　　　）」',
    options: [
      { label: '1', jp: 'お疲れ様でした。明日は休みですか。', en: 'Terima kasih kerja kerasnya. Besok libur?' },
      { label: '2', jp: 'こちらこそ、よろしくお願いします。何か分からないことがあったら言ってくださいね。', en: 'Sama-sama, mohon kerja samanya. Kalau ada yang tidak tahu, bilang saja ya.' },
      { label: '3', jp: 'お先に失礼します。気をつけて。', en: 'Saya permisi duluan. Hati-hati.' },
      { label: '4', jp: 'どういたしまして。また今度お願いします。', en: 'Sama-sama. Mohon bantuannya lain kali.' },
    ],
    correctIndex: 1,
    explanation: 'Balasan standar ketika tetangga baru menyapa "よろしくおねがいします" adalah "こちらこそ、よろしくお願いします".',
    takeaway: 'Di Jepang, tetangga baru sering memberi salam sambil membawa handuk kecil atau sabun.'
  },
  {
    id: 'jft4_q18',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih respons yang tepat saat bertanya rute di jalan.',
    stemJp: 'あなた：「すみません、郵便局へ行きたいんですが、この道で合っていますか。」\n通行人：「いいえ、この道じゃなくて、（　　　）。」',
    options: [
      { label: '1', jp: '郵便局は五時に閉まってしまいましたよ', en: 'Kantor posnya sudah tutup pukul lima.' },
      { label: '2', jp: '一つ前の信号を右に曲がったところですよ', en: 'Belok kanan di lampu merah sebelumnya.' },
      { label: '3', jp: '切手を三枚買っておきましたよ', en: 'Saya sudah membeli tiga prangko sebelumnya.' },
      { label: '4', jp: '自転車はとても便利だと思いますよ', en: 'Menurut saya sepeda sangat praktis.' },
    ],
    correctIndex: 1,
    explanation: 'Setelah mengatakan 「この道じゃなくて」(bukan jalan ini), penunjuk jalan akan memberi arah belokan yang benar.',
    takeaway: '「この道で合っていますか」 = Apakah jalan ini sudah benar?'
  },
  {
    id: 'jft4_q19',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih respons yang paling tepat di loket bank.',
    stemJp: '銀行員：「キャッシュカードをお作りになるには、在留カードと印鑑が必要です。」\nあなた：「（　　　）」',
    options: [
      { label: '1', jp: 'すみません、印鑑は家に置いてきたので、また明日来ます。', en: 'Maaf, stempelnya tertinggal di rumah, jadi saya datang lagi besok.' },
      { label: '2', jp: 'はい、昨日スーパーで印鑑を買ってあげました。', en: 'Ya, kemarin saya membelikan stempel di supermarket.' },
      { label: '3', jp: 'いいえ、口座を作らなくてもいいと思います。', en: 'Tidak, menurut saya tidak perlu buat rekening.' },
      { label: '4', jp: '分かりました。今すぐ振り込んできます。', en: 'Baik. Saya pergi transfer sekarang.' },
    ],
    correctIndex: 0,
    explanation: 'Jika syarat tidak lengkap (lupa bawa stempel 印鑑), respons paling alami adalah mengatakan akan datang lagi besok.',
    takeaway: 'Banyak bank di Jepang kini mulai fleksibel memakai tanda tangan, tetapi 印鑑 tetap sering ditanyakan.'
  },
  {
    id: 'jft4_q20',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih respons yang tepat untuk menolak ajakan secara halus.',
    stemJp: '同僚：「今度の土曜日、みんなでお花見に行かない？」\nあなた：「行きたいけど、（　　　）。」',
    options: [
      { label: '1', jp: 'お花見は桜がとてもきれいですね', en: 'Hanami bunganya indah sekali ya.' },
      { label: '2', jp: 'その日はちょっと国から友達が来るんだ', en: 'Hari itu kebetulan teman dari negara saya datang.' },
      { label: '3', jp: '土曜日に行かなければなりません', en: 'Saya harus pergi pada hari Sabtu.' },
      { label: '4', jp: 'いいえ、桜は嫌いだから行きません', en: 'Tidak, saya benci sakura jadi tidak ikut.' },
    ],
    correctIndex: 1,
    explanation: 'Dalam bahasa Jepang, penolakan halus sesama teman menggunakan alasan dengan 「〜んだ / ちょっと…」 tanpa mengatakan "tidak" secara kasar.',
    takeaway: 'Gunakan 「行きたいけど、その日はちょっと…」 untuk menolak undangan dengan tetap menjaga perasaan teman.'
  },
  {
    id: 'jft4_q21',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih ungkapan yang tepat saat menumpang lewat di tempat sempit.',
    stemJp: '電車が混んでいて、ドアの近くへ行きたいです。前の人に何と言いますか。',
    options: [
      { label: '1', jp: 'すみません、次の駅で降りますので、通してください。', en: 'Permisi, saya turun di stasiun berikutnya, mohon beri jalan.' },
      { label: '2', jp: 'すみません、次の駅に座ってもいいですか。', en: 'Permisi, bolehkah saya duduk di stasiun berikutnya?' },
      { label: '3', jp: 'すみません、電車が遅れてしまいました。', en: 'Maaf, keretanya terlambat.' },
      { label: '4', jp: 'すみません、ドアを開けてあげましょうか。', en: 'Permisi, mau saya bukakan pintunya?' },
    ],
    correctIndex: 0,
    explanation: 'Di kereta padat Jepang, katakan 「すみません、降ります」(Permisi, saya mau turun) atau 「通してください」(Mohon beri jalan).',
    takeaway: 'Ungkapan singkat 「降ります、すみません」 sangat efektif saat menerobos kerumunan di pintu kereta.'
  },
  {
    id: 'jft4_q22',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih respons yang paling tepat ketika mendapat pujian dari atasan.',
    stemJp: '先輩：「アリスさん、作業がとても速くて丁寧ですね！」\nあなた：「（　　　）」',
    options: [
      { label: '1', jp: 'すみません、もっと遅くします。', en: 'Maaf, akan saya perlambat lagi.' },
      { label: '2', jp: 'はい、私は本当に上手だと思います。', en: 'Ya, saya rasa saya memang sangat hebat.' },
      { label: '3', jp: 'いいえ、まだまだです。先輩が教えてくださったおかげです。', en: 'Belum seberapa kok. Ini berkat senior yang sudah mengajari saya.' },
      { label: '4', jp: 'いいえ、とても大変でしたから嫌いです。', en: 'Tidak, karena sangat berat jadi saya benci.' },
    ],
    correctIndex: 2,
    explanation: 'Budaya Jepang merendah dengan sopan saat dipuji: 「いいえ、まだまだです」 lalu berterima kasih atas bimbingan senior.',
    takeaway: 'Jangan menjawab pujian dengan sombong 「はい、上手です」; balas dengan 「ありがとうございます / まだまだです」.'
  },
  {
    id: 'jft4_q23',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih respons yang tepat saat memesan paket kurir (宅配便).',
    stemJp: '店員：「お荷物を今日中にお送りしますか。到着ご希望の時間はありますか。」\nあなた：「（　　　）」',
    options: [
      { label: '1', jp: 'すみません、切手を十枚ください。', en: 'Permisi, minta sepuluh prangko.' },
      { label: '2', jp: 'いいえ、昨日届けておきました。', en: 'Tidak, sudah saya kirim kemarin.' },
      { label: '3', jp: 'はい、私の住所を忘れました。', en: 'Ya, saya lupa alamat saya.' },
      { label: '4', jp: 'はい、明日の午前中にお願いできますか。', en: 'Ya, bisa minta dikirim besok pagi?' },
    ],
    correctIndex: 3,
    explanation: 'Jasa kurir Jepang (Yamato/Sagawa) memungkinkan pelanggan memilih slot waktu pengiriman seperti 午前中 (pagi hari).',
    takeaway: 'Slot waktu pengiriman paket Jepang: 午前中, 14–16時, 16–18時, 18–20時, 19–21時.'
  },
  {
    id: 'jft4_q24',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih ungkapan yang tepat saat meminta izin memakai toilet di restoran.',
    stemJp: 'レストランでお手洗いの場所が分かりません。店員にどう聞きますか。',
    options: [
      { label: '1', jp: 'すみません、お手洗いはどちらでしょうか。', en: 'Permisi, di sebelah mana toiletnya ya?' },
      { label: '2', jp: 'すみません、ここで手を洗ってはいけませんか。', en: 'Permisi, tidak boleh cuci tangan di sini?' },
      { label: '3', jp: 'すみません、お水を一杯いただけますか。', en: 'Permisi, boleh minta segelas air?' },
      { label: '4', jp: 'すみません、お会計をお願いします。', en: 'Permisi, minta tagihannya.' },
    ],
    correctIndex: 0,
    explanation: '「どちらでしょうか」 lebih sopan daripada 「どこですか」 saat bertanya kepada staf restoran atau toko.',
    takeaway: 'どちら = versi lebih halus/sopan untuk menanyakan arah atau lokasi.'
  },
  {
    id: 'jft4_q25',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih respons yang tepat saat barang yang dicari habis di toko.',
    stemJp: '店員：「申し訳ございません。Lサイズはただいま品切れとなっております。」\nあなた：「（　　　）」',
    options: [
      { label: '1', jp: 'わかりました。すぐ持って帰ります。', en: 'Baik. Langsung saya bawa pulang.' },
      { label: '2', jp: 'そうですか。では、Lサイズを二つください。', en: 'Begitu ya. Kalau begitu minta dua ukuran L.' },
      { label: '3', jp: 'いいえ、私はこの店が大好きです。', en: 'Tidak, saya sangat suka toko ini.' },
      { label: '4', jp: 'そうですか。では、Mサイズを試着してみてもいいですか。', en: 'Begitu ya. Kalau begitu, boleh saya coba ukuran M?' },
    ],
    correctIndex: 3,
    explanation: '品切れ (しなぎれ) = stok habis. Respons wajar adalah menanyakan ukuran lain atau mencoba (試着する) ukuran M.',
    takeaway: 'Kuasai istilah toko pakaian: 品切れ (habis), 試着室 (ruang pas).'
  },
  {
    id: 'jft4_q26',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih balasan yang tepat saat menelpon karena akan terlambat.',
    stemJp: '電車が事故で止まっています。店長に電話で何と言いますか。',
    options: [
      { label: '1', jp: 'すみません、昨日十五分遅れてしまいました。', en: 'Maaf, kemarin saya terlambat 15 menit.' },
      { label: '2', jp: 'おはようございます。今日も電車が速くて便利ですね。', en: 'Selamat pagi. Hari ini pun kereta cepat dan praktis ya.' },
      { label: '3', jp: 'すみません、事故で電車が止まっていて、十五分ほど遅れそうです。', en: 'Maaf, kereta berhenti karena kecelakaan, sepertinya saya terlambat sekitar 15 menit.' },
      { label: '4', jp: '大丈夫です、自転車は駐輪場に止めました。', en: 'Tidak apa-apa, sepeda sudah saya parkir di tempat sepeda.' },
    ],
    correctIndex: 2,
    explanation: 'Saat terlambat, wajib sebutkan alasan (電車が止まっている) dan perkiraan waktu keterlambatan (15分ほど遅れそうです).',
    takeaway: 'Pola 「〜ほど遅れそうです」 = kira-kira akan terlambat selama ~.'
  },

  // =========================================================================
  // BAGIAN 3: MENDENGARKAN (CHOUKAI) — 12 SOAL
  // =========================================================================
  {
    id: 'jft4_q27',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan antara dua rekan kerja. Di mana mereka akan makan siang?',
    stemJp: '二人はどこで昼ご飯を食べますか。',
    audioDialogue: [
      { speaker: 'A', jp: 'もう十二時ですね。会社の食堂へ行きませんか。', en: 'Sudah jam 12 ya. Mau ke kantin kantor?' },
      { speaker: 'B', jp: '今日は水曜日だから、食堂が混んでいそうですよ。', en: 'Hari ini Rabu, sepertinya kantinnya penuh lho.' },
      { speaker: 'A', jp: 'じゃあ、駅前の新しいカレー屋さんはどうですか。', en: 'Kalau begitu, bagaimana kalau restoran kari baru di depan stasiun?' },
      { speaker: 'B', jp: 'あ、いいですね。まだ行ったことがないので、そこに行きましょう！', en: 'Oh, bagus itu. Saya belum pernah ke sana, ayo ke sana!' },
    ],
    options: [
      { label: '1', jp: '会議室の中', en: 'Di dalam ruang rapat' },
      { label: '2', jp: '会社の食堂', en: 'Kantin perusahaan' },
      { label: '3', jp: 'コンビニの前', en: 'Depan minimarket' },
      { label: '4', jp: '駅前のカレー屋さん', en: 'Restoran kari di depan stasiun' },
    ],
    correctIndex: 3,
    explanation: 'Kantin diperkirakan penuh, lalu A mengusulkan restoran kari baru di depan stasiun dan B setuju.',
    takeaway: 'Perhatikan perubahan keputusan di paruh akhir dialog.'
  },
  {
    id: 'jft4_q28',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan pengumuman di bus. Berapa ongkos untuk turun di pemberhentian berikutnya?',
    stemJp: '整理券の番号が3番の人は、いくら払いますか。',
    audioDialogue: [
      { speaker: 'Narration', jp: '次は、桜町、桜町でございます。お降りの方はボタンを押してお知らせください。', en: 'Berikutnya, Sakuramachi. Bagi yang turun harap tekan tombol.' },
      { speaker: 'Narration', jp: '運賃は前の画面でお確かめください。整理券1番の方は300円、2番の方は250円、3番の方は200円です。', en: 'Cek tarif di layar depan. Tiket nomor 1: 300 yen, nomor 2: 250 yen, nomor 3: 200 yen.' },
    ],
    options: [
      { label: '1', jp: '200円', en: '200 yen' },
      { label: '2', jp: '250円', en: '250 yen' },
      { label: '3', jp: '300円', en: '300 yen' },
      { label: '4', jp: '150円', en: '150 yen' },
    ],
    correctIndex: 0,
    explanation: 'Pengumuman menyebut dengan jelas: 「3番の方は200円です」.',
    takeaway: 'Pada bus lokal Jepang, tarif bergantung pada nomor karcis kertas (整理券) yang diambil saat naik.'
  },
  {
    id: 'jft4_q29',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan antara dokter dan pasien. Kapan pasien harus minum obat ini?',
    stemJp: '男の人はいつこの薬を飲みますか。',
    audioDialogue: [
      { speaker: 'A', jp: 'この白い薬は熱を下げる薬です。熱があるときだけ飲んでください。', en: 'Obat putih ini untuk menurunkan demam. Minum hanya saat demam.' },
      { speaker: 'B', jp: '分かりました。朝ご飯のあと、毎日飲まなくてもいいですか。', en: 'Mengerti. Tidak harus diminum tiap pagi setelah sarapan?' },
      { speaker: 'A', jp: 'はい、毎日ではなく、38度以上の熱が出たときに飲んでください。', en: 'Ya, bukan setiap hari, minumlah saat demam 38 derajat ke atas.' },
    ],
    options: [
      { label: '1', jp: '一日三回、食前', en: 'Tiga kali sehari sebelum makan' },
      { label: '2', jp: '毎日、朝ご飯のあと', en: 'Setiap hari setelah sarapan' },
      { label: '3', jp: '毎晩、寝る前', en: 'Setiap malam sebelum tidur' },
      { label: '4', jp: '38度以上の熱が出たとき', en: 'Saat demam 38 derajat atau lebih' },
    ],
    correctIndex: 3,
    explanation: 'Dokter menjelaskan obat hanya diminum saat demam 38°C ke atas, bukan setiap hari.',
    takeaway: 'Dengarkan kondisi pengecualian seperti 「〜ときだけ」(hanya saat...) dan 「毎日ではなく」.'
  },
  {
    id: 'jft4_q30',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan tentang jadwal libur. Hari apa wanita itu libur?',
    stemJp: '女の人は今週、何曜日が休みですか。',
    audioDialogue: [
      { speaker: 'A', jp: 'リンさん、今週のお休みは水曜日でしたよね。', en: 'Lin, liburmu minggu ini hari Rabu kan?' },
      { speaker: 'B', jp: 'あ、すみません。昨日店長に頼まれて、木曜日に代わってもらいました。', en: 'Eh maaf. Kemarin diminta manajer, jadi ditukar ke hari Kamis.' },
      { speaker: 'A', jp: 'そうなんですね。じゃあ水曜日は出勤ですね。', en: 'Oh begitu. Berarti hari Rabu masuk kerja ya.' },
      { speaker: 'B', jp: 'はい、そうです。木曜日はゆっくり休みます。', en: 'Ya betul. Hari Kamis saya istirahat santai.' },
    ],
    options: [
      { label: '1', jp: '火曜日', en: 'Hari Selasa' },
      { label: '2', jp: '水曜日', en: 'Hari Rabu' },
      { label: '3', jp: '木曜日', en: 'Hari Kamis' },
      { label: '4', jp: '金曜日', en: 'Hari Jumat' },
    ],
    correctIndex: 2,
    explanation: 'Awalnya Rabu, tetapi ditukar menjadi hari Kamis (木曜日に代わった).',
    takeaway: 'Perubahan jadwal (代わる・変更する) sangat sering muncul di soal Choukai.'
  },
  {
    id: 'jft4_q31',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan di rumah dan perhatikan denah ruang tamu. Di mana kacamata pria itu ditemukan?',
    stemJp: '男の人の眼鏡はどこにありましたか。',
    visual: 'map-living-room',
    audioDialogue: [
      { speaker: 'A', jp: 'あれ、僕の眼鏡を見なかった？テーブルの上に置いたはずなんだけど。', en: 'Eh, lihat kacamataku? Harusnya kutaruh di atas meja.' },
      { speaker: 'B', jp: 'テーブルにはないよ。あ、さっきソファの横のカバンの中に落ちてなかった？', en: 'Di meja nggak ada. Eh, bukannya tadi jatuh di dalam tas sebelah sofa?' },
      { speaker: 'A', jp: 'ちょっと見てみるね…あ、カバンじゃなくて、テレビの前にあったよ！', en: 'Coba kucek... oh, bukan di tas, ternyata ada di depan TV!' },
    ],
    options: [
      { label: '1', jp: 'テーブルの上', en: 'Di atas meja' },
      { label: '2', jp: 'テレビの前', en: 'Di depan TV' },
      { label: '3', jp: 'カバンの中', en: 'Di dalam tas' },
      { label: '4', jp: 'ソファの下', en: 'Di bawah sofa' },
    ],
    correctIndex: 1,
    explanation: 'Setelah memeriksa tas, pria itu menemukan kacamatanya di depan TV (テレビの前にあった).',
    takeaway: 'Abaikan tebakan awal yang salah (テーブル・カバン) dan tangkap lokasi akhirnya.'
  },
  {
    id: 'jft4_q32',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan pengumuman di supermarket. Apa yang sedang diskon hari ini?',
    stemJp: '今日、半額になるものは何ですか。',
    audioDialogue: [
      { speaker: 'Narration', jp: '本日夕方5時からのタイムサービスのお知らせです。', en: 'Pengumuman promo waktu mulai jam 5 sore hari ini.' },
      { speaker: 'Narration', jp: 'お肉とお魚は2割引ですが、入り口近くのお弁当はすべて半額になります。どうぞご利用ください。', en: 'Daging dan ikan diskon 20%, sedangkan semua bento di dekat pintu masuk diskon setengah harga!' },
    ],
    options: [
      { label: '1', jp: 'お肉と野菜', en: 'Daging dan sayur' },
      { label: '2', jp: 'お弁当', en: 'Bento (nasi kotak)' },
      { label: '3', jp: 'お魚', en: 'Ikan' },
      { label: '4', jp: '果物', en: 'Buah-buahan' },
    ],
    correctIndex: 1,
    explanation: 'Daging dan ikan diskon 20% (2割引), sementara semua お弁当 diskon 50% (半額).',
    takeaway: 'Bedakan 2割引 (diskon 20%) dan 半額 (diskon 50%).'
  },
  {
    id: 'jft4_q33',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan di kantor pos. Berapa biaya pengirimannya?',
    stemJp: '女の人はどうやって荷物を送りますか。',
    audioDialogue: [
      { speaker: 'A', jp: 'すみません、この荷物をインドネシアへ送りたいんですが。', en: 'Permisi, saya ingin kirim paket ini ke Indonesia.' },
      { speaker: 'B', jp: '航空便ですと3日ぐらいで着きますが、4,500円かかります。船便なら1,800円ですが、1か月かかります。', en: 'Kalau pos udara sampai sekitar 3 hari, biayanya 4.500 yen. Pos laut 1.800 yen tapi butuh 1 bulan.' },
      { speaker: 'A', jp: '急いでいないので、安いほうでお願いします。', en: 'Karena tidak terburu-buru, minta yang murah saja.' },
    ],
    options: [
      { label: '1', jp: '今日送らないで持ち帰る', en: 'Tidak jadi kirim dan dibawa pulang' },
      { label: '2', jp: '航空便で送る（4,500円）', en: 'Mengirim lewat pos udara (4.500 yen)' },
      { label: '3', jp: '船便で送る（1,800円）', en: 'Mengirim lewat pos laut (1.800 yen)' },
      { label: '4', jp: '明日また出しに来る', en: 'Datang lagi besok' },
    ],
    correctIndex: 2,
    explanation: 'Karena tidak terburu-buru (急いでいない), ia memilih opsi yang lebih murah yaitu pos laut (船便, 1.800 yen).',
    takeaway: '航空便 (こうくうびん = pos udara) vs 船便 (ふなびん = pos laut).'
  },
  {
    id: 'jft4_q34',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan tentang cuaca besok. Apa yang sebaiknya dibawa?',
    stemJp: '男の人は明日、何を持っていきますか。',
    audioDialogue: [
      { speaker: 'A', jp: '明日の天気予報を見ましたか。午後から雨が降るそうですよ。', en: 'Sudah lihat prakiraan cuaca besok? Katanya mulai siang akan hujan.' },
      { speaker: 'B', jp: 'そうですか。朝は晴れていると言っていましたけど。', en: 'Oh ya? Padahal katanya pagi hari cerah.' },
      { speaker: 'A', jp: 'ええ、ですからカバンに入る小さい折り畳み傘を持っていったほうがいいですよ。', en: 'Ya, makanya sebaiknya bawa payung lipat kecil yang muat di tas.' },
      { speaker: 'B', jp: 'わかりました、そうします。', en: 'Baik, saya akan lakukan itu.' },
    ],
    options: [
      { label: '1', jp: '小さい折り畳み傘', en: 'Payung lipat kecil', visual: 'opt-folding-umbrella' },
      { label: '2', jp: '厚いコートと帽子', en: 'Mantel tebal dan topi', visual: 'opt-heavy-coat' },
      { label: '3', jp: '長い雨靴', en: 'Sepatu bot hujan panjang', visual: 'opt-rain-boots' },
      { label: '4', jp: 'サングラス', en: 'Kacamata hitam', visual: 'opt-sunglasses' },
    ],
    correctIndex: 0,
    explanation: 'Karena pagi cerah tapi siang hujan, disarankan membawa payung lipat kecil (小さい折り畳み傘).',
    takeaway: '折り畳み傘 (おりたたみがさ) = payung lipat.'
  },
  {
    id: 'jft4_q35',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan dialog di pabrik. Apa yang harus dilakukan pertama kali?',
    stemJp: '男の人はまず何をしなければなりませんか。',
    audioDialogue: [
      { speaker: 'A', jp: '新しく来たブディさん、おはようございます。作業を始める前に、まずロッカーで作業服に着替えてください。', en: 'Selamat pagi Budi. Sebelum mulai kerja, pertama ganti ke seragam kerja di loker.' },
      { speaker: 'B', jp: 'はい、着替えたらすぐ工場に入ってもいいですか。', en: 'Baik, setelah ganti boleh langsung masuk pabrik?' },
      { speaker: 'A', jp: 'いいえ、その前に手洗いと消毒をして、ヘルメットをかぶってから入ってください。', en: 'Tidak, sebelumnya cuci tangan & sanitasi, lalu pakai helm baru masuk.' },
    ],
    options: [
      { label: '1', jp: '機械の電源を入れる', en: 'Menyalakan daya mesin' },
      { label: '2', jp: 'すぐ工場の中に入る', en: 'Langsung masuk ke dalam pabrik' },
      { label: '3', jp: 'ロッカーで作業服に着替える', en: 'Berganti seragam kerja di loker' },
      { label: '4', jp: '休憩室でお茶を飲む', en: 'Minum teh di ruang istirahat' },
    ],
    correctIndex: 2,
    explanation: 'Langkah pertama (まず) adalah berganti seragam kerja di loker (作業服に着替える).',
    takeaway: 'Perhatikan urutan kata: まず (pertama) → 〜てから (setelah...) → その前に (sebelum itu).'
  },
  {
    id: 'jft4_q36',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan telepon di restoran. Jam berapa reservasi diubah?',
    stemJp: '予約の時間は何時に変わりましたか。',
    audioDialogue: [
      { speaker: 'A', jp: 'はい、さくらレストランでございます。', en: 'Ya, dengan Restoran Sakura.' },
      { speaker: 'B', jp: '今日の午後6時に4名で予約していた田中ですが、少し遅れて6時半になりそうです。', en: 'Saya Tanaka yang reservasi 4 orang jam 6 sore hari ini, sepertinya agak telat jadi jam 6.30.' },
      { speaker: 'A', jp: 'かしこまりました。6時半、4名様でお待ちしております。', en: 'Baik, kami tunggu pukul 6.30 untuk 4 orang.' },
    ],
    options: [
      { label: '1', jp: '午後6時30分', en: 'Pukul 18.30' },
      { label: '2', jp: '午後6時00分', en: 'Pukul 18.00' },
      { label: '3', jp: '午後7時00分', en: 'Pukul 19.00' },
      { label: '4', jp: '午後5時30分', en: 'Pukul 17.30' },
    ],
    correctIndex: 0,
    explanation: 'Penelepon mengubah waktu reservasi dari pukul 6:00 menjadi 6:30 sore.',
    takeaway: 'Waspadai kata 予約の変更 (perubahan reservasi) pada jam dan jumlah orang.'
  },
  {
    id: 'jft4_q37',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan tentang aturan sampah di apartemen. Kapan botol plastik dibuang?',
    stemJp: 'ペットボトルは何曜日に出しますか。',
    audioDialogue: [
      { speaker: 'A', jp: 'すみません、このアパートではペットボトルはいつ出せばいいですか。', en: 'Permisi, di apartemen ini kapan harus membuang botol PET?' },
      { speaker: 'B', jp: '燃えるゴミは火曜日と金曜日ですが、ペットボトルと缶は毎週木曜日の朝に出してください。', en: 'Sampah bakar Selasa & Jumat, tapi botol PET dan kaleng buang setiap Kamis pagi.' },
      { speaker: 'A', jp: '分かりました。キャップとラベルは外したほうがいいですか。', en: 'Mengerti. Tutup dan labelnya sebaiknya dilepas?' },
      { speaker: 'B', jp: 'はい、水で軽く洗ってから外して出してくださいね。', en: 'Ya, bilas ringan pakai air lalu lepas sebelum dibuang ya.' },
    ],
    options: [
      { label: '1', jp: '火曜日と金曜日', en: 'Selasa dan Jumat' },
      { label: '2', jp: '毎週木曜日', en: 'Setiap hari Kamis' },
      { label: '3', jp: '毎週月曜日', en: 'Setiap hari Senin' },
      { label: '4', jp: '日曜日だけ', en: 'Hanya hari Minggu' },
    ],
    correctIndex: 1,
    explanation: 'Botol PET dan kaleng (ペットボトルと缶) dibuang setiap Kamis pagi.',
    takeaway: 'Aturan standar daur ulang di Jepang: lepas tutup (キャップ) & label (ラベル), lalu bilas.'
  },
  {
    id: 'jft4_q38',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan pengumuman di pusat perbelanjaan. Apa yang ditemukan oleh staf?',
    stemJp: 'サービスカウンターで預かっている落とし物は何ですか。',
    audioDialogue: [
      { speaker: 'Narration', jp: 'お客様にお知らせいたします。先ほど2階のお手洗いの近くで、黒い財布の落とし物がございました。', en: 'Pemberitahuan kepada pengunjung. Tadi dekat toilet lantai 2 ditemukan dompet hitam yang terjatuh.' },
      { speaker: 'Narration', jp: 'お心当たりの方は、1階のサービスカウンターまでお越しください。', en: 'Bagi yang merasa memiliki, silakan datang ke konter layanan lantai 1.' },
    ],
    options: [
      { label: '1', jp: 'スマートフォン', en: 'Smartphone', visual: 'opt-smartphone' },
      { label: '2', jp: '白い傘', en: 'Payung putih', visual: 'opt-white-umbrella' },
      { label: '3', jp: '青いマフラー', en: 'Syal biru', visual: 'opt-blue-scarf' },
      { label: '4', jp: '黒い財布', en: 'Dompet hitam', visual: 'opt-black-wallet' },
    ],
    correctIndex: 3,
    explanation: 'Staf mengumumkan barang hilang berupa dompet hitam (黒い財布) di dekat toilet lantai 2.',
    takeaway: '落とし物 (おとしもの) = barang hilang/terjatuh; お心当たりの方 = bagi yang merasa memiliki.'
  },

  // =========================================================================
  // BAGIAN 4: MEMBACA (DOKKAI) — 12 SOAL
  // =========================================================================
  {
    id: 'jft4_q39',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca pengumuman klinik berikut dan jawab pertanyaannya.',
    stemJp: '土曜日の午後にこの病院へ行くことができますか。',
    passageTitle: 'さくら内科クリニック 診療時間のご案内',
    passageJp: '午前：9:00〜12:30（月〜土）\n午後：14:30〜18:00（月・火・木・金）\n休診日：水曜午後・土曜午後・日曜・祝日\n※初めての方は、受付終了の30分前までにお越しください。',
    passageEn: 'Pagi: 09.00–12.30 (Senin–Sabtu). Sore: 14.30–18.00 (Senin, Selasa, Kamis, Jumat). Tutup: Rabu sore, Sabtu sore, Minggu, Libur Nasional. Pasien baru harap datang 30 menit sebelum pendaftaran tutup.',
    options: [
      { label: '1', jp: '土曜日だけ一日中休みです。', en: 'Hanya Sabtu yang libur seharian.' },
      { label: '2', jp: 'はい、午後6時まで開いています。', en: 'Ya, buka sampai pukul 18.00.' },
      { label: '3', jp: 'はい、水曜日の午後も行けます。', en: 'Ya, Rabu sore juga bisa.' },
      { label: '4', jp: 'いいえ、土曜日の午後は休診なので行けません。', en: 'Tidak bisa, karena Sabtu sore klinik tutup.' },
    ],
    correctIndex: 3,
    explanation: 'Jadwal 休診日 (hari tutup) mencantumkan 土曜午後 (Sabtu sore), jadi tidak buka pada Sabtu sore.',
    takeaway: 'Periksa baris 休診日 (きゅうしんび) dengan teliti pada papan jadwal klinik.'
  },
  {
    id: 'jft4_q40',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca memo aturan dari klinik yang sama. Pasien baru paling lambat harus datang pukul berapa di pagi hari?',
    stemJp: '初めてこの病院へ行く人は、午前中は何時までに受付に行かなければなりませんか。',
    passageTitle: 'さくら内科クリニック 診療時間のご案内',
    passageJp: '午前：9:00〜12:30（月〜土）\n午後：14:30〜18:00（月・火・木・金）\n※初めての方は、受付終了の30分前までにお越しください。',
    passageEn: 'Pagi: 09.00–12.30. Pasien pertama kali harap datang maksimal 30 menit sebelum waktu berakhirnya pendaftaran.',
    options: [
      { label: '1', jp: '12時00分まで', en: 'Maksimal pukul 12.00' },
      { label: '2', jp: '12時30分まで', en: 'Maksimal pukul 12.30' },
      { label: '3', jp: '9時30分まで', en: 'Maksimal pukul 09.30' },
      { label: '4', jp: '14時00分まで', en: 'Maksimal pukul 14.00' },
    ],
    correctIndex: 0,
    explanation: 'Pendaftaran pagi berakhir 12:30, dan pasien baru harus datang 30 menit sebelumnya yaitu 12:00.',
    takeaway: 'Selalu hitung selisih waktu catatan kaki 「※〜分前まで」!'
  },
  {
    id: 'jft4_q41',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca selebaran kelas bahasa Jepang gratis di balai warga. Siapa yang bisa ikut?',
    stemJp: 'この日本語教室について正しいものはどれですか。',
    passageTitle: '市民センター にほんご教室のお知らせ',
    passageJp: '毎週木曜日 19:00〜20:30（市民センター 3階 会議室）\n参加費：無料（テキスト代だけ500円かかります）\n申し込み：不要。直接会場へお越しください。\n対象：この市に住んでいる、または働いている外国人',
    passageEn: 'Setiap Kamis 19.00–20.30 di Balai Warga Lt. 3. Biaya ikut: Gratis (hanya biaya buku 500 yen). Pendaftaran: Tidak perlu, datang langsung. Peserta: Warga asing yang tinggal atau bekerja di kota ini.',
    options: [
      { label: '1', jp: '参加費もテキスト代も全部無料だ。', en: 'Biaya ikut dan biaya buku semuanya gratis.' },
      { label: '2', jp: '予約をしなくても、木曜日の夜に直接行って参加できる。', en: 'Tanpa reservasi pun bisa datang langsung ikut pada Kamis malam.' },
      { label: '3', jp: '事前に電話で申し込まなければならない。', en: 'Harus mendaftar lewat telepon terlebih dahulu.' },
      { label: '4', jp: '木曜日の朝9時に始まる。', en: 'Dimulai pukul 9 pagi hari Kamis.' },
    ],
    correctIndex: 1,
    explanation: '申し込み：不要 (tidak perlu mendaftar), 直接会場へ (datang langsung ke tempat). Biaya buku tetap ada 500 yen.',
    takeaway: '不要 (ふよう) berarti "tidak perlu / tidak wajib" — kebalikan dari 必要 (perlu).'
  },
  {
    id: 'jft4_q42',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca pesan singkat dari rekan kerja di LINE/chat.',
    stemJp: '佐藤さんはなぜメッセージを送りましたか。',
    passageTitle: 'チャットメッセージ（佐藤より）',
    passageJp: 'お疲れ様です。今日の午後、急に大阪へ出張することになりました。\n申し訳ありませんが、16時からの会議の資料を代わりに配っていただけませんか。\n資料は私の机の上に置いてあります。よろしくお願いします。',
    passageEn: 'Selamat bekerja. Siang ini mendadak saya harus dinas ke Osaka. Maaf merepotkan, bisakah tolong bagikan materi rapat pukul 16.00 sebagai pengganti saya? Materinya ada di atas meja saya.',
    options: [
      { label: '1', jp: '会議の資料を代わりに配ってほしいと頼むため。', en: 'Untuk meminta tolong membagikan materi rapat menggantikan dirinya.' },
      { label: '2', jp: '16時の会議が中止になったことを知らせるため。', en: 'Untuk memberi tahu bahwa rapat pukul 16.00 dibatalkan.' },
      { label: '3', jp: '一緒に大阪へ出張に行こうと誘うため。', en: 'Untuk mengajak pergi dinas ke Osaka bersama.' },
      { label: '4', jp: '机の上のパソコンを修理してもらうため。', en: 'Untuk meminta memperbaiki PC di atas meja.' },
    ],
    correctIndex: 0,
    explanation: 'Sato mendadak dinas dan meminta 「代わりに配っていただけませんか」(bisakah tolong bagikan sebagai pengganti saya?).',
    takeaway: '代わりに (かわりに) = sebagai gantinya / menggantikan.'
  },
  {
    id: 'jft4_q43',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca pengumuman pemadaman listrik sementara di gedung apartemen.',
    stemJp: 'この日の午前10時に使えないものは何ですか。',
    passageTitle: '電気点検による停電のお知らせ',
    passageJp: '日時：6月18日（日）午前9:30〜午前11:30\n上記の時間、マンション全体の電気の点検を行います。\n点検中は、エレベーター・エアコン・冷蔵庫・水道（お湯）が使えません。\n※トイレとガスコンロは使えますが、換気扇は止まります。',
    passageEn: 'Minggu, 18 Juni pukul 09.30–11.30 dilakukan inspeksi listrik gedung. Selama inspeksi, lift, AC, kulkas, dan pompa air tidak bisa dipakai. Toilet & kompor gas bisa dipakai, namun kipas penyedot berhenti.',
    options: [
      { label: '1', jp: 'トイレとガスコンロ', en: 'Toilet dan kompor gas' },
      { label: '2', jp: 'エレベーターとエアコン', en: 'Lift dan AC' },
      { label: '3', jp: 'ガスコンロだけ', en: 'Hanya kompor gas' },
      { label: '4', jp: '一日中すべての電気', en: 'Semua listrik sepanjang hari' },
    ],
    correctIndex: 1,
    explanation: 'Pada jam 10:00 (masuk rentang 9:30–11:30), lift, AC, kulkas, dan air panas tidak dapat dipakai.',
    takeaway: '停電 (ていでん) = mati listrik; 断水 (だんすい) = mati air.'
  },
  {
    id: 'jft4_q44',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca label resep makanan di menu kantin.',
    stemJp: '豚肉を食べられない人が食べても大丈夫なメニューはどれですか。',
    passageTitle: '社員食堂 本日のランチメニュー',
    passageJp: 'Aセット：とんかつ定食（豚肉使用・650円）\nBセット：からあげ弁当（鶏肉使用・600円）\nCセット：チャーシュー麺（豚肉・卵使用・680円）\nDセット：カレーライス（牛肉・豚肉使用・550円）',
    passageEn: 'Menu Hari Ini: Set A Tonkatsu (mengandung babi). Set B Karaage (mengandung ayam). Set C Chashu-men (mengandung babi & telur). Set D Nasi Kari (mengandung sapi & babi).',
    options: [
      { label: '1', jp: 'Bセット（からあげ弁当）', en: 'Set B (Karaage bento)' },
      { label: '2', jp: 'Aセット（とんかつ定食）', en: 'Set A (Tonkatsu)' },
      { label: '3', jp: 'Cセット（チャーシュー麺）', en: 'Set C (Chashu-men)' },
      { label: '4', jp: 'Dセット（カレーライス）', en: 'Set D (Nasi kari)' },
    ],
    correctIndex: 0,
    explanation: 'Hanya Bセット yang hanya memakai ayam (鶏肉使用), sedangkan A, C, dan D mengandung daging babi (豚肉).',
    takeaway: 'Wajib hafal kanji bahan makanan: 豚肉 (babi), 牛肉 (sapi), 鶏肉 (ayam), 魚 (ikan), 卵 (telur).'
  },
  {
    id: 'jft4_q45',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca aturan taman kota berikut.',
    stemJp: 'この公園の中でしてもいいことは何ですか。',
    passageTitle: 'みどり公園のご利用ルール',
    passageJp: '・ペットは必ずリードをつけて散歩してください。\n・自転車の乗り入れや、花火・バーベキューは禁止です。\n・ゴミは公園のゴミ箱に捨てず、各自でお持ち帰りください。\n・ベンチでの飲食は自由ですが、お酒はご遠慮ください。',
    passageEn: 'Hewan peliharaan wajib memakai tali (leash). Sepeda, kembang api, dan BBQ dilarang. Jangan buang sampah di taman, bawa pulang masing-masing. Makan/minum di bangku bebas, tapi mohon hindari alkohol.',
    options: [
      { label: '1', jp: '公園の中で自転車に乗ること。', en: 'Bersepeda di dalam taman.' },
      { label: '2', jp: 'ゴミを公園のごみ箱に捨てること。', en: 'Membuang sampah di tong sampah taman.' },
      { label: '3', jp: 'ベンチに座ってお弁当やお茶を飲むこと。', en: 'Duduk di bangku taman sambil makan bento dan minum teh.' },
      { label: '4', jp: '友達とビールを飲みながらバーベキューをすること。', en: 'Minum bir dan BBQ bersama teman.' },
    ],
    correctIndex: 2,
    explanation: 'Makan dan minum non-alkohol di bangku taman diperbolehkan (ベンチでの飲食は自由).',
    takeaway: '持ち帰る (もちかえる) = membawa pulang.'
  },
  {
    id: 'jft4_q46',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca surat pemberitahuan hasil pemeriksaan kesehatan (健康診断).',
    stemJp: 'この手紙を受け取った人は、これからどうしますか。',
    passageTitle: '健康診断の結果について',
    passageJp: '先月の健康診断の結果をお送りします。\n検査の結果、特に大きな問題はありませんでしたが、少し血圧が高めです。\n毎日塩分の多い食事を控え、軽い運動を続けることをおすすめします。\n今のところ病院へ行く必要はありません。',
    passageEn: 'Berikut hasil medical check-up bulan lalu. Tidak ada masalah besar, hanya tekanan darah agak tinggi. Disarankan mengurangi makanan asin dan lanjut olahraga ringan. Saat ini tidak perlu ke rumah sakit.',
    options: [
      { label: '1', jp: '運動は一切やめてベッドで寝ている。', en: 'Berhenti olahraga sama sekali dan tidur di ranjang.' },
      { label: '2', jp: 'すぐに大きい病院に入院しなければならない。', en: 'Harus segera rawat inap di rumah sakit besar.' },
      { label: '3', jp: '来週もう一度同じ検査を受け直す。', en: 'Mengulang tes yang sama minggu depan.' },
      { label: '4', jp: 'しょっぱい食べ物を減らして、軽い運動をする。', en: 'Mengurangi makanan asin dan melakukan olahraga ringan.' },
    ],
    correctIndex: 3,
    explanation: '塩分の多い食事を控え (mengurangi makanan berkadar garam tinggi) dan disarankan olahraga ringan; tidak perlu ke RS.',
    takeaway: '健康診断 (けんこうしんだん) adalah cek kesehatan tahunan wajib bagi pekerja di Jepang.'
  },
  {
    id: 'jft4_q47',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca catatan pengiriman barang yang gagal (不在連絡票).',
    stemJp: '再配達を頼むとき、当日中に届けてもらうにはどうしますか。',
    passageTitle: 'ご不在連絡票（さくら宅配便）',
    passageJp: 'お荷物をお届けしましたが、ご不在でしたので持ち帰りました。\n再配達をご希望の方は、QRコードまたはお電話でご連絡ください。\n※当日の再配達は17:00受付分までとなります。\n17:00以降の申し込みは翌日のお届けになります。',
    passageEn: 'Paket gagal dikirim karena Anda tidak di tempat. Ajukan pengiriman ulang lewat QR code atau telepon. Pengiriman ulang hari yang sama hanya untuk permohonan maksimal pukul 17.00. Setelah 17.00 dikirim keesokan harinya.',
    options: [
      { label: '1', jp: '何もしなくても明日自動で届く。', en: 'Tanpa melakukan apa pun besok otomatis dikirim.' },
      { label: '2', jp: '午後6時に申し込んでも今日届く。', en: 'Mendaftar pukul 18.00 pun tetap sampai hari ini.' },
      { label: '3', jp: '午後5時までに電話かQRコードで申し込む。', en: 'Mendaftar lewat telepon atau QR code paling lambat pukul 17.00.' },
      { label: '4', jp: '郵便局へ直接歩いて取りに行くしかない。', en: 'Hanya bisa diambil langsung dengan berjalan ke kantor pos.' },
    ],
    correctIndex: 2,
    explanation: 'Teks tertulis batas permohonan untuk pengiriman hari yang sama adalah 17:00 (pukul 5 sore).',
    takeaway: '不在連絡票 (ふざいれんらくひょう) = slip pemberitahuan kurir saat penerima tidak di rumah.'
  },
  {
    id: 'jft4_q48',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca email undangan pesta penyambutan pegawai baru.',
    stemJp: '参加したい人は、金曜日までに何をしますか。',
    passageTitle: '新入社員 歓迎会のお知らせ',
    passageJp: '新しく入った3名の方の歓迎会を開きます。\n日時：5月26日（金）18:30〜20:30\n場所：駅前の居酒屋「さくら」\n会費：3,000円（当日集めます）\n出欠を5月19日（金）までに総務部の高橋へメールでお知らせください。',
    passageEn: 'Pesta penyambutan 3 pegawai baru: Jumat 26 Mei 18.30–20.30 di Izakaya Sakura depan stasiun. Iuran 3.000 yen (dikumpulkan hari-H). Konfirmasi kehadiran via email ke Takahashi (Bag. Umum) paling lambat Jumat 19 Mei.',
    options: [
      { label: '1', jp: '5月19日までに3,000円を振り込む。', en: 'Mentransfer 3.000 yen paling lambat 19 Mei.' },
      { label: '2', jp: '高橋さんに参加するかどうかメールで連絡する。', en: 'Menghubungi Takahashi lewat email apakah ikut atau tidak.' },
      { label: '3', jp: '居酒屋「さくら」に直接電話して予約する。', en: 'Menelepon langsung Izakaya Sakura untuk memesan.' },
      { label: '4', jp: '参加できない場合は連絡しなくてよい。', en: 'Jika tidak bisa ikut tidak perlu menghubungi.' },
    ],
    correctIndex: 1,
    explanation: 'Iuran dikumpulkan hari-H (当日), sedangkan hingga 19 Mei wajib melaporkan kehadiran/ketidakhadiran (出欠) ke Takahashi via email.',
    takeaway: '出欠 (しゅっけつ) = kehadiran maupun ketidakhadiran (harus konfirmasi keduanya!).'
  },
  {
    id: 'jft4_q49',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca cerita singkat tentang pengalaman kerja paruh waktu di Jepang.',
    stemJp: '筆者が今、日本語の勉強について一番感じていることは何ですか。',
    passageTitle: 'コンビニのアルバイト',
    passageJp: '私は先月から駅前のコンビニでアルバイトを始めました。最初はレジの操作や「温めますか」「袋はいりますか」などの言葉が早くて聞き取れませんでした。でも、毎日先輩のまねをして声に出して練習しているうちに、だんだん自然に話せるようになりました。今では常連のお客さんと天気の話をするのが楽しみです。',
    passageEn: 'Bulan lalu saya mulai kerja paruh waktu di konbini depan stasiun. Awalnya cara pakai kasir dan ucapan seperti "mau dihangatkan?" terasa cepat dan sulit didengar. Namun setelah setiap hari meniru senior dan berlatih mengucapkannya, lama-lama saya bisa bicara alami. Sekarang saya senang mengobrol soal cuaca dengan pelanggan tetap.',
    options: [
      { label: '1', jp: '先輩が優しくないので仕事がつらい。', en: 'Karena senior tidak ramah, pekerjaannya terasa berat.' },
      { label: '2', jp: 'レジの操作が難しすぎるので、来月辞めるつもりだ。', en: 'Karena kasirnya terlalu sulit, bulan depan berencana berhenti.' },
      { label: '3', jp: 'お客さんとは今でもまったく話せない。', en: 'Sampai sekarang masih sama sekali tidak bisa bicara dengan pelanggan.' },
      { label: '4', jp: '毎日声に出して練習したことで、自然に話せるようになって楽しい。', en: 'Dengan berlatih bersuara tiap hari, kini bisa bicara alami dan merasa senang.' },
    ],
    correctIndex: 3,
    explanation: 'Penulis menceritakan kemajuan dari awalnya kesulitan menjadi mampu berbicara alami dan menikmati obrolan dengan pelanggan tetap (常連のお客さん).',
    takeaway: 'Pola 「〜うちに」(seiring melakukan...) dan 「〜ようになりました」(menjadi bisa...) sering muncul di bacaan reflektif Dokkai.'
  },
  {
    id: 'jft4_q50',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Cari informasi pada panduan membuang sampah berukuran besar berikut.',
    passageTitle: '粗大ゴミ（そだいごみ）の出し方（テーブル・いす・自転車など）',
    passageJp: '1. まず「粗大ゴミ受付センター」へ電話（0120-530-111）で申し込む。\n2. コンビニで「ゴミ処理券（500円）」を買う。\n3. 券に名前と受付番号を書いて、ゴミに貼る。\n4. 決まった日の朝8時までに、玄関の前に出す。',
    passageEn: 'Cara buang sampah besar: 1. Daftar lewat telepon ke Pusat Sampah Besar. 2. Beli stiker retribusi (500 yen) di konbini. 3. Tulis nama & nomor registrasi di stiker dan tempel di barang. 4. Taruh depan pintu paling lambat jam 8 pagi pada hari yang ditentukan.',
    stemJp: '質問：古い自転車を捨てたいとき、コンビニで何を買いますか。',
    options: [
      { label: '1', jp: '大きいゴミ袋', en: 'Kantong sampah besar' },
      { label: '2', jp: '新しい自転車', en: 'Sepeda baru' },
      { label: '3', jp: '500円のゴミ処理券', en: 'Stiker retribusi sampah 500 yen' },
      { label: '4', jp: '切手と封筒', en: 'Prangko dan amplop' },
    ],
    correctIndex: 2,
    explanation: 'Langkah ke-2 menyatakan wajib membeli stiker retribusi 「ゴミ処理券（500円）」 di minimarket (コンビニ) lalu menempelkannya.',
    takeaway: '粗大ゴミ (そだいごみ) = sampah berukuran besar (meja, kursi, sepeda, kasur) yang tidak boleh dibuang di hari sampah biasa.'
  },
];
