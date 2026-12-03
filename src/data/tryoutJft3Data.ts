import { TryoutQuestion } from '../types/study';

export const TRYOUT_JFT3_QUESTIONS: TryoutQuestion[] = [
  // =========================================================================
  // BAGIAN 1: HURUF DAN KOSAKATA (MOJI / GOI) — 13 SOAL
  // =========================================================================
  {
    id: 'jft3_q01',
    section: 'Script & Vocabulary',
    questionType: 'kanji-reading',
    promptInstruction: 'Bagaimana cara membaca kata kanji yang diberi tanda 【 】?',
    stemJp: '引っ越しをしたら、市役所で【住所変更】の手続きをします。',
    highlightTerm: '住所変更',
    options: [
      { label: '1', jp: 'じゅうしょうへんこう' },
      { label: '2', jp: 'じゅしょへんこ' },
      { label: '3', jp: 'ちゅうしょへんこう' },
      { label: '4', jp: 'じゅうしょへんこう' },
    ],
    correctIndex: 3,
    explanation: '住所変更 dibaca じゅうしょへんこう (perubahan alamat tinggal).',
    takeaway: 'Perhatikan bunyi panjang pada じゅう dan pendek pada しょ.'
  },
  {
    id: 'jft3_q02',
    section: 'Script & Vocabulary',
    questionType: 'kanji-reading',
    promptInstruction: 'Bagaimana cara membaca kata kanji yang diberi tanda 【 】?',
    stemJp: 'ビザの【有効期限】が切れる前に更新してください。',
    highlightTerm: '有効期限',
    options: [
      { label: '1', jp: 'ゆうこうきげん' },
      { label: '2', jp: 'ゆこうきげん' },
      { label: '3', jp: 'ゆうききげん' },
      { label: '4', jp: 'ようこうきげん' },
    ],
    correctIndex: 0,
    explanation: '有効期限 dibaca ゆうこうきげん (masa berlaku dokumen/kartu).',
    takeaway: '有効期限 = masa berlaku kartu/visa; 賞味期限 = baik sebelum (makanan).'
  },
  {
    id: 'jft3_q03',
    section: 'Script & Vocabulary',
    questionType: 'kanji-reading',
    promptInstruction: 'Pilih kanji yang tepat untuk kata hiragana dalam 【 】.',
    stemJp: '仕事が終わったら、すぐ店長に【ほうこく】してください。',
    highlightTerm: 'ほうこく',
    options: [
      { label: '1', jp: '報告' },
      { label: '2', jp: '相談' },
      { label: '3', jp: '連絡' },
      { label: '4', jp: '紹介' },
    ],
    correctIndex: 0,
    explanation: '報告 (ほうこく) = melapor; 相談 (そうだん) = berkonsultasi; 連絡 (れんらく) = menghubungi.',
    takeaway: 'Kuasai tiga kanji inti dunia kerja Jepang: 報告・連絡・相談.'
  },
  {
    id: 'jft3_q04',
    section: 'Script & Vocabulary',
    questionType: 'kanji-reading',
    promptInstruction: 'Bagaimana cara membaca kata kanji yang diberi tanda 【 】?',
    stemJp: '契約書に名前を書いて、【印鑑】を押してください。',
    highlightTerm: '印鑑',
    options: [
      { label: '1', jp: 'いんがん' },
      { label: '2', jp: 'いんかん' },
      { label: '3', jp: 'しんかん' },
      { label: '4', jp: 'はんかん' },
    ],
    correctIndex: 1,
    explanation: '印鑑 dibaca いんかん (stempel nama pribadi di Jepang).',
    takeaway: 'Kata kerja yang berpasangan dengan 印鑑 adalah 押します (おします = mengecap).'
  },
  {
    id: 'jft3_q05',
    section: 'Script & Vocabulary',
    questionType: 'context-vocab',
    promptInstruction: 'Pilih kata yang paling tepat untuk mengisi bagian (　　　).',
    stemJp: '毎朝、工場を動かす前に機械を（　　　）します。',
    stemReading: 'まいあさ、こうじょうを うごかす まえに きかいを（　　　）します。',
    options: [
      { label: '1', jp: '点検', reading: 'てんけん', en: 'memeriksa/inspeksi' },
      { label: '2', jp: '応募', reading: 'おうぼ', en: 'melamar' },
      { label: '3', jp: '欠勤', reading: 'けっきん', en: 'absen' },
      { label: '4', jp: '返品', reading: 'へんぴん', en: 'retur barang' },
    ],
    correctIndex: 0,
    explanation: '点検する (てんけんする) berarti mengecek/menginspeksi kondisi mesin sebelum dioperasikan.',
    takeaway: '安全点検 (あんぜんてんけん) = inspeksi keselamatan rutin.'
  },
  {
    id: 'jft3_q06',
    section: 'Script & Vocabulary',
    questionType: 'context-vocab',
    promptInstruction: 'Pilih kata yang paling tepat untuk mengisi bagian (　　　).',
    stemJp: '大雪のため、今日の電車はすべて（　　　）になりました。',
    stemReading: 'おおゆきの ため、きょうの でんしゃは すべて（　　　）に なりました。',
    options: [
      { label: '1', jp: '半額', reading: 'はんがく', en: 'setengah harga' },
      { label: '2', jp: '定休', reading: 'ていきゅう', en: 'libur rutin toko' },
      { label: '3', jp: '運休', reading: 'うんきゅう', en: 'berhenti beroperasi' },
      { label: '4', jp: '特売', reading: 'とくばい', en: 'obral khusus' },
    ],
    correctIndex: 2,
    explanation: '運休 (うんきゅう) menyatakan kereta atau bus berhenti beroperasi karena cuaca buruk/gangguan.',
    takeaway: 'Bedakan 遅延 (terlambat) dengan 運休 (operasional dihentikan sementara).'
  },
  {
    id: 'jft3_q07',
    section: 'Script & Vocabulary',
    questionType: 'context-vocab',
    promptInstruction: 'Pilih kata yang paling tepat untuk mengisi bagian (　　　).',
    stemJp: '一万円札を千円札十枚に（　　　）していただけますか。',
    stemReading: 'いちまんえんさつを せんえんさつ じゅうまいに（　　　）して いただけますか。',
    options: [
      { label: '1', jp: '引出', reading: 'ひきだし', en: 'penarikan' },
      { label: '2', jp: '振込', reading: 'ふりこみ', en: 'transfer bank' },
      { label: '3', jp: '両替', reading: 'りょうがえ', en: 'menukar/memecah uang' },
      { label: '4', jp: '注文', reading: 'ちゅうもん', en: 'pesanan' },
    ],
    correctIndex: 2,
    explanation: '両替 (りょうがえ) digunakan baik untuk menukar valas maupun memecah uang kertas besar ke pecahan kecil.',
    takeaway: 'Counter lembaran uang kertas adalah 〜枚 (-mai).'
  },
  {
    id: 'jft3_q08',
    section: 'Script & Vocabulary',
    questionType: 'sign-notice',
    promptInstruction: 'Perhatikan tanda di area wisata ini. Apa artinya?',
    stemJp: 'お寺の入り口に下の表示があります。',
    visual: 'sign-no-photo',
    noticeBox: {
      title: '建物内 撮影禁止',
      lines: ['カメラ・スマホでの写真や動画はご遠慮ください。']
    },
    options: [
      { label: '1', jp: '靴を履いたまま入ってください。', en: 'Silakan masuk tetap memakai sepatu.' },
      { label: '2', jp: 'スマホの電源を切ってはいけません。', en: 'Tidak boleh mematikan ponsel.' },
      { label: '3', jp: 'お金を払えば写真を撮ってもいいです。', en: 'Boleh berfoto asal membayar.' },
      { label: '4', jp: '建物の中で写真や動画を撮ってはいけません。', en: 'Dilarang mengambil foto atau video di dalam bangunan.' },
    ],
    correctIndex: 3,
    explanation: '撮影禁止 (さつえいきんし) berarti dilarang memotret atau merekam video; ご遠慮ください adalah bentuk sopan dari "harap tidak melakukan".',
    takeaway: '「〜はご遠慮ください」 (ごえんりょください) secara halus berarti "dilarang/mohon hindari".'
  },
  {
    id: 'jft3_q09',
    section: 'Script & Vocabulary',
    questionType: 'sign-notice',
    promptInstruction: 'Perhatikan stiker pada kemasan makanan di supermarket. Apa artinya?',
    stemJp: 'お肉のパックにこのシールが貼ってあります。',
    visual: 'sign-keep-cold',
    noticeBox: {
      title: '要冷蔵（10℃以下）',
      lines: ['消費期限：5月12日']
    },
    options: [
      { label: '1', jp: '5月12日を過ぎても生で食べられる。', en: 'Boleh dimakan mentah meski lewat 12 Mei.' },
      { label: '2', jp: '台所のテーブルの上に置いておいても大丈夫だ。', en: 'Aman dibiarkan di atas meja dapur.' },
      { label: '3', jp: '冷蔵庫に入れて保存し、5月12日までに食べる。', en: 'Simpan di kulkas dan makan paling lambat 12 Mei.' },
      { label: '4', jp: '電子レンジで10分温めなければならない。', en: 'Harus dipanaskan 10 menit di microwave.' },
    ],
    correctIndex: 2,
    explanation: '要冷蔵 (ようれいぞう) artinya wajib disimpan di kulkas (di bawah 10°C), dan 消費期限 adalah batas akhir aman konsumsi.',
    takeaway: '要冷蔵 (kulkas) vs 要冷凍 (freezer).'
  },
  {
    id: 'jft3_q10',
    section: 'Script & Vocabulary',
    questionType: 'context-vocab',
    promptInstruction: 'Pilih arti yang paling tepat untuk kata yang diberi tanda 【 】.',
    stemJp: '夕方六時からお弁当が【半額】になります。',
    stemReading: 'ゆうがた ろくじから おべんとうが（はんがく）に なります。',
    highlightTerm: '半額',
    options: [
      { label: '1', jp: 'いつもの二倍の値段になること', en: 'Menjadi dua kali harga biasanya' },
      { label: '2', jp: 'いつもの半分の値段になること', en: 'Menjadi setengah dari harga biasanya' },
      { label: '3', jp: 'お金を払わなくてもいいこと', en: 'Tidak perlu membayar uang' },
      { label: '4', jp: 'お店がもうすぐ閉まること', en: 'Toko akan segera tutup' },
    ],
    correctIndex: 1,
    explanation: '半額 (はんがく) artinya setengah harga (diskon 50%). Biasa ditempel di bento atau lauk supermarket pada sore/malam hari.',
    takeaway: '半額 (50% off) berbeda dengan 2割引 (diskon 20%).'
  },
  {
    id: 'jft3_q11',
    section: 'Script & Vocabulary',
    questionType: 'context-vocab',
    promptInstruction: 'Pilih kata yang paling tepat untuk mengisi bagian (　　　).',
    stemJp: '機械が変な音を立てているので、すぐ責任者に（　　　）しましょう。',
    stemReading: 'きかいが へんな おとを たてているので、すぐ せきにんしゃに（　　　）しましょう。',
    options: [
      { label: '1', jp: '引っ越し', reading: 'ひっこし', en: 'pindah rumah' },
      { label: '2', jp: '散歩', reading: 'さんぽ', en: 'berjalan santai' },
      { label: '3', jp: '卒業', reading: 'そつぎょう', en: 'lulus' },
      { label: '4', jp: '連絡', reading: 'れんらく', en: 'menghubungi' },
    ],
    correctIndex: 3,
    explanation: '連絡する (れんらくする) berarti segera menghubungi penanggung jawab saat ada kejanggalan mesin.',
    takeaway: 'Tiga prinsip kerja di Jepang: 報告 (lapor), 連絡 (hubungi), 相談 (konsultasi).'
  },
  {
    id: 'jft3_q12',
    section: 'Script & Vocabulary',
    questionType: 'context-vocab',
    promptInstruction: 'Pilih kata kanji yang paling tepat untuk mengisi bagian (　　　).',
    stemJp: '重い荷物を運ぶときは、この（　　　）を使ってください。',
    stemReading: 'おもい にもつを はこぶ ときは、この（　　　）を つかって ください。',
    options: [
      { label: '1', jp: '電車', en: 'kereta api' },
      { label: '2', jp: '台車', en: 'troli / kereta dorong barang' },
      { label: '3', jp: '自転車', en: 'sepeda' },
      { label: '4', jp: '駐車場', en: 'tempat parkir mobil' },
    ],
    correctIndex: 1,
    explanation: '台車 (だいしゃ) adalah troli datar beroda yang digunakan di gudang atau pabrik untuk memindahkan barang berat.',
    takeaway: 'Bedakan kanji kendaraan & alat angkut: 台車 (troli), 電車 (kereta), 自転車 (sepeda).'
  },
  {
    id: 'jft3_q13',
    section: 'Script & Vocabulary',
    questionType: 'sign-notice',
    promptInstruction: 'Perhatikan pemberitahuan di depan lift berikut. Apa artinya?',
    stemJp: 'ビルのエレベーターの前にこの案内が貼ってあります。',
    noticeBox: {
      title: '点検のため 運転休止',
      lines: ['本日 13:00〜14:00 はエレベーターが使えません。']
    },
    options: [
      { label: '1', jp: 'このエレベーターは一日中壊れている。', en: 'Lift ini rusak sepanjang hari.' },
      { label: '2', jp: '午後1時から2時までだけエレベーターが動く。', en: 'Lift hanya beroperasi pukul 13.00–14.00.' },
      { label: '3', jp: '午後1時から2時までエレベーターに乗ることができない。', en: 'Pukul 13.00–14.00 tidak bisa naik lift.' },
      { label: '4', jp: '階段を使ってはいけない。', en: 'Dilarang menggunakan tangga.' },
    ],
    correctIndex: 2,
    explanation: '運転休止 (うんてんきゅうし) berarti operasi dihentikan sementara karena inspeksi (点検) selama pukul 13.00–14.00.',
    takeaway: '休止 (きゅうし) = dihentikan sementara; 工事中 (こうじちゅう) = sedang perbaikan.'
  },

  // =========================================================================
  // BAGIAN 2: PERCAKAPAN DAN EKSPRESI (KAIWA / HYOGEN) — 13 SOAL
  // =========================================================================
  {
    id: 'jft3_q14',
    section: 'Conversation & Expression',
    questionType: 'context-vocab',
    promptInstruction: 'Pilih bentuk kata kerja yang paling tepat untuk mengisi percakapan berikut.',
    stemJp: '（職場で）\n同僚：「もう掃除が終わりましたか。」\nあなた：「はい、終わったので、今日は残業（　　　）。」',
    stemReading: 'あなた：「はい、おわったので、きょうは ざんぎょう（　　　）。」',
    options: [
      { label: '1', jp: 'したことがあります', en: 'pernah melakukan' },
      { label: '2', jp: 'してはいけません', en: 'tidak boleh melakukan' },
      { label: '3', jp: 'しなければなりません', en: 'harus melakukan' },
      { label: '4', jp: 'しなくてもいいです', en: 'tidak perlu melakukan' },
    ],
    correctIndex: 3,
    explanation: 'Karena pekerjaan beres-beres sudah selesai, tidak perlu lembur: 残業しなくてもいいです.',
    takeaway: '〜なくてもいいです menyatakan ketidakwajiban ("tidak usah / tidak apa-apa tidak...").'
  },
  {
    id: 'jft3_q15',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih kalimat yang tepat saat melapor kepada atasan.',
    stemJp: '（職場で）\nあなた：「課長、先ほど頼まれた資料のコピーが（　　　）。」\n課長：「ありがとう。机の上に置いておいて。」',
    options: [
      { label: '1', jp: '忘れました', en: 'Saya lupa' },
      { label: '2', jp: '始めませんでした', en: 'Tidak memulai' },
      { label: '3', jp: 'してはいけません', en: 'Tidak boleh dilakukan' },
      { label: '4', jp: '終わりました', en: 'Sudah selesai' },
    ],
    correctIndex: 3,
    explanation: 'Melaporkan penyelesaian tugas kepada atasan memakai 「〜が終わりました」 atau 「〜ができました」.',
    takeaway: 'Selalu lapor singkat segera setelah tugas selesai (報告).'
  },
  {
    id: 'jft3_q16',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih respons yang paling tepat saat kurang paham instruksi kerja.',
    stemJp: '（工場で）\n先輩：「まずこのボタンを二回押してから、緑のレバーを引いてね。」\nあなた：「すみません、（　　　）。もう一度教えていただけますか。」',
    options: [
      { label: '1', jp: '教えないでください', en: 'Jangan beri tahu' },
      { label: '2', jp: 'よくわかりました', en: 'Saya sudah mengerti betul' },
      { label: '3', jp: 'よくわかりませんでした', en: 'Saya kurang begitu mengerti' },
      { label: '4', jp: '自分で決めます', en: 'Saya putuskan sendiri' },
    ],
    correctIndex: 2,
    explanation: 'Jika belum paham instruksi mesin, sampaikan dengan jujur dan sopan lalu minta penjelasan ulang.',
    takeaway: 'Di pabrik Jepang, bertanya ulang lebih dihargai daripada menebak-nebak dan membuat kesalahan.'
  },
  {
    id: 'jft3_q17',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih ungkapan yang tepat saat menelepon tempat kerja karena kereta berhenti.',
    stemJp: '（電話で）\nあなた：「おはようございます。すみません、電車が止まっていて、少し（　　　）。」\n店長：「わかりました。気をつけて来てください。」',
    options: [
      { label: '1', jp: 'もう帰りました', en: 'Sudah pulang' },
      { label: '2', jp: '早く着きそうです', en: 'Sepertinya tiba lebih cepat' },
      { label: '3', jp: '休みたくなりました', en: 'Jadi ingin libur' },
      { label: '4', jp: '遅れそうなんです', en: 'Sepertinya saya akan terlambat' },
    ],
    correctIndex: 3,
    explanation: 'Melaporkan potensi keterlambatan secara sopan memakai akar ます + そうです + なんです (遅れそうなんです).',
    takeaway: '〜そうなんです menggambarkan perkiraan berdasarkan situasi nyata.'
  },
  {
    id: 'jft3_q18',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih kalimat yang tepat saat menukar barang di toko.',
    stemJp: '（靴屋で）\nあなた：「すみません、昨日ここで買った靴なんですが、サイズが小さいので、（　　　）。」\n店員：「はい、レシートはお持ちですか。」',
    options: [
      { label: '1', jp: 'もっと小さいのをください', en: 'Minta yang lebih kecil' },
      { label: '2', jp: '大きいサイズに交換していただけますか', en: 'Bisakah ditukar ke ukuran yang lebih besar?' },
      { label: '3', jp: '靴を修理しないでください', en: 'Jangan perbaiki sepatunya' },
      { label: '4', jp: 'これを捨ててもいいですか', en: 'Boleh saya buang ini?' },
    ],
    correctIndex: 1,
    explanation: 'Meminta penukaran ukuran produk secara sopan menggunakan 「〜に交換していただけますか」.',
    takeaway: 'Staf toko di Jepang selalu menanyakan struk (レシート) saat proses 交換 atau 返品.'
  },
  {
    id: 'jft3_q19',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih respons yang tepat di loket kantor pos.',
    stemJp: '（郵便局で）\nあなた：「すみません、この荷物をインドネシアまで（　　　）。」\n局員：「船便と航空便がありますが、どちらになさいますか。」',
    options: [
      { label: '1', jp: '持って帰りたいです', en: 'Ingin bawa pulang' },
      { label: '2', jp: '受け取りました', en: 'Sudah saya terima' },
      { label: '3', jp: '送りたいんですが', en: 'Saya ingin mengirim (paket ini)...' },
      { label: '4', jp: '壊してしまいました', en: 'Terlanjur saya rusak' },
    ],
    correctIndex: 2,
    explanation: 'Menyatakan niat mengirim paket di kantor pos: 送りたいんですが (おくりたいんですが).',
    takeaway: '航空便 (こうくうびん = pos udara/cepat) vs 船便 (ふなびん = pos laut/hemat).'
  },
  {
    id: 'jft3_q20',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih kalimat yang tepat saat menerima pujian atas pekerjaan.',
    stemJp: '（職場で）\n部長：「アディさん、最近日本語がすごく上手になりましたね。」\nあなた：「（　　　）。」',
    options: [
      { label: '1', jp: 'どういたしまして', en: 'Sama-sama' },
      { label: '2', jp: 'はい、私はとても上手です', en: 'Ya, saya memang sangat pintar' },
      { label: '3', jp: 'いいえ、下手だからやめます', en: 'Tidak, karena buruk saya berhenti' },
      { label: '4', jp: 'いいえ、まだまだです。もっと頑張ります', en: 'Tidak, saya masih jauh dari cukup. Akan berusaha lebih giat' },
    ],
    correctIndex: 3,
    explanation: 'Dalam budaya Jepang, pujian atas kemampuan dibalas dengan kerendahan hati seperti 「いいえ、まだまだです」.',
    takeaway: '「まだまだです」 ("masih harus banyak belajar") adalah respons paling alami terhadap pujian.'
  },
  {
    id: 'jft3_q21',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih respons yang tepat saat rekan menanyakan kondisi setelah sakit.',
    stemJp: '（職場で）\n同僚：「昨日は大変でしたね。熱はもう下がりましたか。」\nあなた：「はい、おかげさまで（　　　）。ご心配をおかけしました。」',
    options: [
      { label: '1', jp: 'すっかり良くなりました', en: 'Sudah sembuh sepenuhnya' },
      { label: '2', jp: 'もっと高くなりました', en: 'Menjadi semakin tinggi' },
      { label: '3', jp: '悪くなってしまいました', en: 'Terlanjur memburuk' },
      { label: '4', jp: 'まだ病院に行っていません', en: 'Belum ke rumah sakit' },
    ],
    correctIndex: 0,
    explanation: '「おかげさまで」(berkat doa/perhatian Anda) selalu diikuti kabar baik, seperti 「すっかり良くなりました」.',
    takeaway: 'Tambahkan 「ご心配をおかけしました」 (maaf sudah membuat khawatir) setelah kembali masuk kerja.'
  },
  {
    id: 'jft3_q22',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih pertanyaan yang tepat saat menanyakan lokasi toilet di mal.',
    stemJp: '（デパートで）\nあなた：「すみません、お手洗いは（　　　）。」\n店員：「あちらの階段の右側にございます。」',
    options: [
      { label: '1', jp: 'どちらですか', en: 'Di sebelah mana ya?' },
      { label: '2', jp: '何時ですか', en: 'Jam berapa?' },
      { label: '3', jp: 'いくつですか', en: 'Berapa banyak?' },
      { label: '4', jp: 'どうなさいましたか', en: 'Ada keluhan apa?' },
    ],
    correctIndex: 0,
    explanation: '「どちらですか」 adalah bentuk lebih sopan dari 「どこですか」 untuk menanyakan arah/lokasi.',
    takeaway: 'お手洗い (おてあらい) adalah sebutan sopan untuk toilet di tempat umum.'
  },
  {
    id: 'jft3_q23',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih kalimat yang tepat saat menerima panggilan darurat atau minta tolong.',
    stemJp: '（街で、お年寄りが道を迷っている）\nあなた：「すみません、何か（　　　）。」\nお年寄り：「ああ、ありがとう。駅へ行きたいんですが…。」',
    options: [
      { label: '1', jp: 'お急ぎですか', en: 'Apakah sedang terburu-buru?' },
      { label: '2', jp: 'お困りですか', en: 'Apakah ada yang sedang Anda bingungkan/kesulitan?' },
      { label: '3', jp: 'お元気ですか', en: 'Apakah sehat?' },
      { label: '4', jp: 'お名前は何ですか', en: 'Siapa nama Anda?' },
    ],
    correctIndex: 1,
    explanation: 'Menawarkan bantuan kepada orang yang tampak kebingungan: 「何かお困りですか」(Apakah ada kesulitan?).',
    takeaway: 'Ungkapan ini sangat berguna dalam situasi sosial sehari-hari di Jepang.'
  },
  {
    id: 'jft3_q24',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih kalimat yang tepat saat menanyakan jadwal pergantian shift.',
    stemJp: '（コンビニのバイトで）\nあなた：「店長、今日の午後は何時に佐藤さんと（　　　）。」\n店長：「三時に交代してください。」',
    options: [
      { label: '1', jp: '交代したことがありますか', en: 'Apakah pernah berganti shift?' },
      { label: '2', jp: '交代してはいけませんか', en: 'Tidakkah dilarang berganti shift?' },
      { label: '3', jp: '交代すればいいですか', en: 'Sebaiknya berganti shift jam berapa?' },
      { label: '4', jp: '交代しにくいですか', en: 'Apakah sulit berganti shift?' },
    ],
    correctIndex: 2,
    explanation: 'Meminta instruksi waktu pergantian shift memakai 〜ばいいですか (何時に交代すればいいですか).',
    takeaway: 'Kombinasi kosakata 交代 + pola tanya instruksi 〜ばいいですか.'
  },
  {
    id: 'jft3_q25',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih ungkapan yang tepat saat memberi oleh-oleh kepada rekan kerja.',
    stemJp: '（旅行のあと、会社で）\nあなた：「これ、京都のお土産です。（　　　）、みなさんでどうぞ。」\n同僚：「わあ、ありがとうございます！」',
    options: [
      { label: '1', jp: 'お先に失礼します', en: 'Permisi pulang duluan' },
      { label: '2', jp: 'よろしければ', en: 'Jika berkenan / kalau suka' },
      { label: '3', jp: 'ごちそうさまでした', en: 'Terima kasih atas makanannya' },
      { label: '4', jp: 'お邪魔しました', en: 'Permisi sudah bertamu' },
    ],
    correctIndex: 1,
    explanation: 'Saat membagikan oleh-oleh (お土産) di kantor Jepang, gunakan frasa sopan 「よろしければ、どうぞ」.',
    takeaway: 'Membagikan お土産 setelah perjalanan jauh adalah kebiasaan ramah di kantor Jepang.'
  },
  {
    id: 'jft3_q26',
    section: 'Conversation & Expression',
    questionType: 'dialogue-response',
    promptInstruction: 'Pilih kalimat yang tepat saat menerima telepon yang salah sambung.',
    stemJp: '（電話で）\n相手：「もしもし、鈴木さんのお宅でしょうか。」\nあなた：「いいえ、こちらは山本ですが、（　　　）。」',
    options: [
      { label: '1', jp: 'お間違いではないでしょうか', en: 'Sepertinya Anda salah sambung' },
      { label: '2', jp: '少々お待ちください', en: 'Tunggu sebentar' },
      { label: '3', jp: '今、席を外しております', en: 'Sedang tidak di meja' },
      { label: '4', jp: 'またお電話します', en: 'Saya akan telepon lagi' },
    ],
    correctIndex: 0,
    explanation: 'Memberitahu penelepon bahwa mereka salah nomor secara sopan: 「お間違いではないでしょうか」.',
    takeaway: '間違える (まちがえる) = membuat kesalahan / salah sambung.'
  },

  // =========================================================================
  // BAGIAN 3: MENDENGARKAN (CHOUKAI) — 12 SOAL
  // =========================================================================
  {
    id: 'jft3_q27',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan tentang aturan ruang ganti. Benda apa yang harus dimasukkan ke dalam loker?',
    stemJp: '質問：男の人はまず自分の何をロッカーに入れますか。',
    audioDialogue: [
      { speaker: 'A', jp: '工場に入る前に、ここで作業服に着替えてください。', en: 'Sebelum masuk pabrik, silakan ganti baju kerja di sini.' },
      { speaker: 'B', jp: 'スマホや時計は持って入ってもいいですか。', en: 'Apakah boleh membawa masuk ponsel atau jam tangan?' },
      { speaker: 'A', jp: 'いいえ、工場の中は持ち込み禁止です。全部ロッカーに入れて鍵をかけてくださいね。', en: 'Tidak, dilarang membawa masuk ke dalam pabrik. Masukkan semuanya ke loker dan kunci ya.' }
    ],
    options: [
      { label: '1', jp: '作業服', en: 'Baju kerja' },
      { label: '2', jp: '安全靴とヘルメット', en: 'Sepatu safety dan helm' },
      { label: '3', jp: 'スマホや時計', en: 'Ponsel dan jam tangan' },
      { label: '4', jp: '作業マニュアル', en: 'Manual kerja' },
    ],
    correctIndex: 2,
    explanation: 'Ponsel dan jam tangan dilarang dibawa masuk pabrik (持ち込み禁止), sehingga semuanya harus disimpan di loker.',
    takeaway: '持ち込み禁止 (もちこみきんし) = dilarang membawa masuk.'
  },
  {
    id: 'jft3_q28',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan antara dua karyawan. Mengapa perempuan itu pergi ke lantai 3?',
    stemJp: '質問：女の人はどうして三階へ行きますか。',
    audioDialogue: [
      { speaker: 'A', jp: '林さん、これからどちらへ行くんですか。', en: 'Hayashi-san, mau pergi ke mana sekarang?' },
      { speaker: 'B', jp: '三階の会議室へ行ってきます。午後からのお客さんのために、机を並べて資料を置いておかなければならないんです。', en: 'Saya mau ke ruang rapat lantai 3. Untuk tamu siang nanti, saya harus menata meja dan menaruh berkas.' }
    ],
    options: [
      { label: '1', jp: '昼ごはんを食べるため', en: 'Untuk makan siang' },
      { label: '2', jp: '午後の会議の準備をするため', en: 'Untuk mempersiapkan rapat siang nanti' },
      { label: '3', jp: 'コピー機を修理するため', en: 'Untuk memperbaiki mesin fotokopi' },
      { label: '4', jp: '帰りの挨拶をするため', en: 'Untuk pamitan pulang' },
    ],
    correctIndex: 1,
    explanation: 'Ia pergi ke lantai 3 untuk menata meja dan menyiapkan materi bagi tamu siang nanti.',
    takeaway: 'Kenali kata ため (untuk/demi tujuan) dalam pertanyaan alasan.'
  },
  {
    id: 'jft3_q29',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan telepon antara pasien dan klinik. Jam berapa pasien mendapat janji temu?',
    stemJp: '質問：男の人は何時に病院へ行きますか。',
    audioDialogue: [
      { speaker: 'A', jp: 'はい、さくら内科です。', en: 'Halo, Klinik Sakura.' },
      { speaker: 'B', jp: 'すみません、明日の午後に予約したいんですが、三時は空いていますか。', en: 'Permisi, saya ingin buat janji besok siang, apakah jam 3 kosong?' },
      { speaker: 'A', jp: '申し訳ありません、三時はいっぱいです。四時半なら空いておりますが、いかがですか。', en: 'Mohon maaf, jam 3 sudah penuh. Kalau jam 4.30 kosong, bagaimana?' },
      { speaker: 'B', jp: 'じゃあ、四時半でお願いします。', en: 'Kalau begitu, jam 4.30 saja.' }
    ],
    visualOnlyOptions: true,
    options: [
      { label: '1', jp: '午後 4:30', en: '16.30 sore', visual: 'opt-clock-430' },
      { label: '2', jp: '午後 4:00', en: '16.00 sore', visual: 'opt-clock-400' },
      { label: '3', jp: '午後 3:00', en: '15.00 sore', visual: 'opt-clock-300' },
      { label: '4', jp: '午後 5:00', en: '17.00 sore', visual: 'opt-clock-500' },
    ],
    correctIndex: 0,
    explanation: 'Jam 15.00 sudah penuh (いっぱいです), sehingga pasien memilih jam 16.30 (四時半).',
    takeaway: '「いっぱいです」 pada reservasi berarti "sudah penuh / tidak ada slot".'
  },
  {
    id: 'jft3_q30',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan pengumuman perusahaan tentang pesta penyambutan. Di mana acaranya diadakan?',
    stemJp: '質問：歓迎会はどこで開かれますか。',
    audioDialogue: [
      { speaker: 'Narration', jp: '来週の金曜日に予定していた歓迎会ですが、人数が増えたため、場所が変更になりました。駅前の居酒屋ではなく、会社から歩いて五分のイタリアンレストラン「ベラ」で行います。時間は変わらず午後七時からです。', en: 'Untuk pesta penyambutan Jumat depan, karena jumlah peserta bertambah, lokasinya berubah. Bukan di izakaya depan stasiun, melainkan di restoran Italia "Bella", 5 menit jalan kaki dari kantor. Waktunya tetap pukul 19.00.' }
    ],
    options: [
      { label: '1', jp: '駅前の居酒屋', en: 'Izakaya depan stasiun' },
      { label: '2', jp: '会社の休憩室', en: 'Ruang istirahat kantor' },
      { label: '3', jp: 'イタリアンレストラン「ベラ」', en: 'Restoran Italia "Bella"' },
      { label: '4', jp: '駅の中のカフェ', en: 'Kafe di dalam stasiun' },
    ],
    correctIndex: 2,
    explanation: 'Lokasi berubah dari izakaya depan stasiun menjadi restoran Italia "Bella" karena peserta bertambah.',
    takeaway: 'Dengarkan kata 変更 (へんこう = perubahan) dan pola 「Aではなく、Bで」 ("bukan di A, melainkan di B").'
  },
  {
    id: 'jft3_q31',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan di stasiun. Mengapa perempuan itu tidak bisa melewati gerbang tiket?',
    stemJp: '質問：女の人はどうして改札を通れませんでしたか。',
    audioDialogue: [
      { speaker: 'A', jp: 'あれ、赤いランプがついて、ドアが閉まっちゃった！', en: 'Lho, lampu merah menyala dan pintunya menutup!' },
      { speaker: 'B', jp: 'あ、ICカードのお金が足りなかったんじゃないですか。さっき切符売り場でチャージしましたか。', en: 'Oh, jangan-jangan saldo kartu IC-nya kurang? Tadi sudah isi saldo di mesin tiket?' },
      { speaker: 'A', jp: 'あっ、忘れていました！すぐチャージしてきます。', en: 'Oh, saya lupa! Saya isi saldo sekarang.' }
    ],
    options: [
      { label: '1', jp: '電車が運休していたから', en: 'Karena kereta berhenti beroperasi' },
      { label: '2', jp: 'ICカードの残高（お金）が足りなかったから', en: 'Karena saldo kartu IC tidak cukup' },
      { label: '3', jp: 'カードを家に忘れたから', en: 'Karena kartu tertinggal di rumah' },
      { label: '4', jp: '降りる駅を間違えたから', en: 'Karena salah stasiun turun' },
    ],
    correctIndex: 1,
    explanation: 'Saldo kartu IC kurang karena ia lupa mengisi ulang (チャージ) sebelum masuk gerbang.',
    takeaway: '足りない (たりない) berarti "tidak cukup / kurang".'
  },
  {
    id: 'jft3_q32',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan di kantor tentang pengiriman dokumen. Kapan dokumen itu akan tiba?',
    stemJp: '質問：書類はいつ相手に届きますか。',
    audioDialogue: [
      { speaker: 'A', jp: '佐藤さん、東京の本社へ送る書類はもう出しましたか。', en: 'Sato, apakah dokumen yang dikirim ke kantor pusat Tokyo sudah dikirim?' },
      { speaker: 'B', jp: 'はい、さっき速達で送りました。郵便局の人が「明日の午前中には届きますよ」と言っていました。', en: 'Ya, baru saja saya kirim lewat pos kilat. Petugas pos bilang akan sampai besok pagi.' }
    ],
    options: [
      { label: '1', jp: '今日の夕方', en: 'Sore ini' },
      { label: '2', jp: 'あさっての午後', en: 'Lusa siang' },
      { label: '3', jp: '明日の午前中', en: 'Besok pagi/sebelum siang' },
      { label: '4', jp: '来週の月曜日', en: 'Senin depan' },
    ],
    correctIndex: 2,
    explanation: 'Petugas pos menyampaikan paket kilat akan tiba besok pagi (明日の午前中).',
    takeaway: '午前中 (ごぜんちゅう) = sepanjang pagi hingga pukul 12 siang.'
  },
  {
    id: 'jft3_q33',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan dua tetangga tentang banjir/hujan deras. Apa yang perlu mereka lakukan?',
    stemJp: '質問：二人は台風の前に何をしますか。',
    audioDialogue: [
      { speaker: 'A', jp: '今夜、強い台風が来るそうですね。', en: 'Katanya malam ini akan datang topan kuat ya.' },
      { speaker: 'B', jp: 'ええ。風で飛ぶと危ないので、ベランダの植木鉢や洗濯物を部屋の中に入れたほうがいいですよ。あと、停電に備えてスマホを充電しておきましょう。', en: 'Ya. Karena berbahaya jika terbang tertiup angin, sebaiknya masukkan pot tanaman dan jemuran di balkon ke dalam kamar. Lalu, siapkan baterai ponsel dengan mengisi daya untuk jaga-jaga mati lampu.' }
    ],
    options: [
      { label: '1', jp: '窓を開けたまま寝る', en: 'Tidur dengan jendela terbuka' },
      { label: '2', jp: 'ベランダの物をしまい、スマホを充電しておく', en: 'Memasukkan barang balkon dan mengisi daya ponsel' },
      { label: '3', jp: '外へ洗濯物を干しに行く', en: 'Menjemur cucian di luar' },
      { label: '4', jp: '車で遠くへ遊びに行く', en: 'Pergi jalan-jalan jauh naik mobil' },
    ],
    correctIndex: 1,
    explanation: 'Mereka memasukkan pot/jemuran balkon ke dalam dan mengisi daya ponsel untuk persiapan mati lampu (停電).',
    takeaway: '充電する (じゅうでんする) = mengisi daya baterai.'
  },
  {
    id: 'jft3_q34',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan tentang kelas bahasa Jepang. Berapa biaya pendaftaran yang dibayar peserta baru?',
    stemJp: '質問：男の人は全部でいくら払いますか。',
    audioDialogue: [
      { speaker: 'A', jp: '市役所の日本語教室に参加したいんですが、お金はかかりますか。', en: 'Saya ingin ikut kelas bahasa Jepang di balai kota, apakah ada biayanya?' },
      { speaker: 'B', jp: '授業料は無料ですよ。ただ、最初の日にテキスト代として500円だけ払います。', en: 'Biaya kelasnya gratis kok. Hanya saja pada hari pertama bayar 500 yen untuk biaya buku teks.' }
    ],
    options: [
      { label: '1', jp: '500円', en: '500 yen' },
      { label: '2', jp: '無料（0円）', en: 'Gratis (0 yen)' },
      { label: '3', jp: '1,000円', en: '1.000 yen' },
      { label: '4', jp: '2,000円', en: '2.000 yen' },
    ],
    correctIndex: 0,
    explanation: 'Kelas gratis, tetapi di hari pertama membayar 500 yen untuk buku teks.',
    takeaway: '授業料 (じゅぎょうりょう) = biaya pelajaran/kursus.'
  },
  {
    id: 'jft3_q35',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan instruksi di dapur restoran. Di mana gelas yang sudah dicuci diletakkan?',
    stemJp: '質問：洗ったコップはどこに置きますか。',
    audioDialogue: [
      { speaker: 'A', jp: 'この洗ったコップ、そのままテーブルに並べていいですか。', en: 'Gelas yang sudah dicuci ini boleh langsung ditata di meja?' },
      { speaker: 'B', jp: 'いいえ、まだぬれているから、清潔なタオルでよくふいてから、一番下の棚にしまってください。', en: 'Jangan, karena masih basah, lap dulu dengan handuk bersih lalu simpan di rak paling bawah.' }
    ],
    visualOnlyOptions: true,
    options: [
      { label: '1', jp: 'タオルでふいてから、一番下の棚にしまう', en: 'Dilap dengan handuk lalu disimpan di rak paling bawah', visual: 'opt-cup-shelf-bottom' },
      { label: '2', jp: 'ぬれたままテーブルに並べる', en: 'Ditata di meja dalam keadaan basah', visual: 'opt-cup-table' },
      { label: '3', jp: '一番上の棚に置く', en: 'Diletakkan di rak paling atas', visual: 'opt-cup-shelf-top' },
      { label: '4', jp: '冷蔵庫の中に入れる', en: 'Dimasukkan ke dalam kulkas', visual: 'opt-cup-fridge' },
    ],
    correctIndex: 0,
    explanation: 'Gelas harus dilap kering dulu (ふいてから) lalu disimpan di rak paling bawah (一番下の棚).',
    takeaway: 'Pola 「〜てから」 menandai urutan tindakan wajib.'
  },
  {
    id: 'jft3_q36',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan tentang kartu residen. Mengapa laki-laki itu harus pergi ke kantor imigrasi?',
    stemJp: '質問：男の人は来月、何のために事務所へ行きますか。',
    audioDialogue: [
      { speaker: 'A', jp: '来月、仕事が忙しくなりそうですね。', en: 'Bulan depan pekerjaan sepertinya akan sibuk ya.' },
      { speaker: 'B', jp: 'そうですね。でも来月の十日はちょっと休みを取って、入管（にゅうかん）へ行かなければならないんです。在留カードの有効期限がもうすぐ切れるので、更新の手続きをします。', en: 'Benar juga. Tapi tanggal 10 bulan depan saya harus ambil cuti sebentar untuk ke kantor imigrasi. Masa berlaku kartu residen saya hampir habis, jadi mau mengurus perpanjangan.' }
    ],
    options: [
      { label: '1', jp: '銀行口座を作るため', en: 'Untuk membuat rekening bank' },
      { label: '2', jp: '健康診断を受けるため', en: 'Untuk menjalani pemeriksaan kesehatan' },
      { label: '3', jp: '新しい家を探すため', en: 'Untuk mencari rumah baru' },
      { label: '4', jp: '在留カードを更新するため', en: 'Untuk memperpanjang kartu izin tinggal' },
    ],
    correctIndex: 3,
    explanation: 'Ia pergi ke imigrasi (入管) untuk memperpanjang masa berlaku kartu izin tinggal (在留カードの更新).',
    takeaway: '入管 (にゅうかん) adalah singkatan umum untuk Kantor Imigrasi (出入国在留管理局).'
  },
  {
    id: 'jft3_q37',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan di pintu toko pakaian. Apa yang ingin dibeli perempuan itu?',
    stemJp: '質問：女の人はどんな服を探していますか。',
    audioDialogue: [
      { speaker: 'A', jp: 'いらっしゃいませ。何かお探しですか。', en: 'Selamat datang. Ada yang sedang dicari?' },
      { speaker: 'B', jp: 'えっと、来週友達の結婚式があるので、きれいな青いワンピースを探しています。', en: 'Hmm, minggu depan ada pernikahan teman, jadi saya mencari gaun biru yang rapi.' },
      { speaker: 'A', jp: 'かしこまりました。こちらへどうぞ。', en: 'Baik. Silakan lewat sini.' }
    ],
    visualOnlyOptions: true,
    options: [
      { label: '1', jp: '運動用の靴', en: 'Sepatu olahraga', visual: 'opt-cloth-shoes' },
      { label: '2', jp: '白いシャツとズボン', en: 'Kemeja putih dan celana panjang', visual: 'opt-cloth-shirt-pants' },
      { label: '3', jp: '黒いコート', en: 'Mantel hitam', visual: 'opt-cloth-coat' },
      { label: '4', jp: '青いワンピース', en: 'Gaun biru', visual: 'opt-cloth-blue-dress' },
    ],
    correctIndex: 3,
    explanation: 'Ia mencari gaun biru (青いワンピース) untuk acara pernikahan teman minggu depan.',
    takeaway: '結婚式 (けっこんしき) = upacara pernikahan.'
  },
  {
    id: 'jft3_q38',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan pesan mesin penjawab toko. Hari apa toko buka seperti biasa?',
    stemJp: '質問：このお店はいつ開いていますか。',
    audioDialogue: [
      { speaker: 'Narration', jp: 'お電話ありがとうございます。居酒屋「たぬき」です。営業時間は夕方5時から夜11時までです。なお、毎週月曜日は定休日となっております。またのお電話をお待ちしております。', en: 'Terima kasih telah menelepon Izakaya Tanuki. Jam buka dari pukul 17.00 sore hingga 23.00 malam. Setiap hari Senin tutup rutin. Kami tunggu telepon Anda kembali.' }
    ],
    options: [
      { label: '1', jp: '土曜日と日曜日だけ', en: 'Hanya hari Sabtu dan Minggu' },
      { label: '2', jp: '月曜日だけ、夕方5時から夜11時まで', en: 'Hanya hari Senin, pukul 17.00–23.00' },
      { label: '3', jp: '毎日朝9時から夜11時まで', en: 'Setiap hari pukul 09.00–23.00' },
      { label: '4', jp: '月曜日以外の毎日、夕方5時から夜11時まで', en: 'Setiap hari kecuali Senin, pukul 17.00–23.00' },
    ],
    correctIndex: 3,
    explanation: 'Buka pukul 17.00–23.00 dan libur rutin hanya hari Senin (毎週月曜日は定休日).',
    takeaway: 'Perhatikan perbedaan jam buka (営業時間) dan hari libur rutin (定休日).'
  },

  // =========================================================================
  // BAGIAN 4: MEMBACA (DOKKAI) — 12 SOAL
  // =========================================================================
  {
    id: 'jft3_q39',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca memo serah terima shift berikut dan jawab pertanyaannya.',
    passageTitle: '引継ぎ（ひきつぎ）メモ',
    passageJp: '夜勤（やきん）の佐藤さんへ\n\n・Aラインの機械は点検が終わったので、そのまま動かして大丈夫です。\n・倉庫の電気が一つ切れています。危ないので、明日管理人さんに交換してもらいます。\n・明日の朝7時に大きな荷物が届く予定ですので、受け取ったら東側のドアの前に置いておいてください。\n\n昼勤・高橋',
    passageEn: 'Untuk Sato (shift malam): Mesin jalur A sudah selesai diperiksa, jadi aman dijalankan seperti biasa. Satu lampu gudang mati; besok akan diganti petugas gedung. Besok jam 7 pagi ada paket besar datang, setelah diterima taruh di depan pintu sisi timur.',
    stemJp: '質問：夜勤の佐藤さんがやらなければならないことは何ですか。',
    options: [
      { label: '1', jp: '自分で倉庫の電気を今すぐ交換する。', en: 'Mengganti sendiri lampu gudang sekarang juga.' },
      { label: '2', jp: '朝7時に届いた荷物を東側のドアの前に置く。', en: 'Menaruh paket yang tiba jam 7 pagi di depan pintu sisi timur.' },
      { label: '3', jp: 'Aラインの機械を止める。', en: 'Menghentikan mesin jalur A.' },
      { label: '4', jp: '管理人さんに電話をかける。', en: 'Menelepon petugas gedung.' },
    ],
    correctIndex: 1,
    explanation: 'Sato diminta menerima paket jam 7 pagi dan menaruhnya di depan pintu timur (東側のドアの前). Penggantian lampu akan dilakukan esok hari.',
    takeaway: 'Dalam memo serah terima kerja, pisahkan info kondisi (sudah beres) dan tugas untuk shift berikutnya.'
  },
  {
    id: 'jft3_q40',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca jadwal acara perusahaan berikut dan jawab pertanyaannya.',
    passageTitle: '外国人社員向け 交通安全教室',
    passageJp: '自転車での事故（じこ）が増えていますので、交通ルールを学ぶ教室を開きます。\n・日時：7月12日（水）16:00〜17:00\n・場所：本社2階 第1会議室\n・対象：自転車で通勤している社員（それ以外の人も参加OK）\n※ 参加した人には、自転車のライトをプレゼントします！',
    passageEn: 'Kelas Keselamatan Lalu Lintas untuk Karyawan Asing: Karena kecelakaan sepeda meningkat, diadakan kelas aturan lalu lintas. Waktu: Rabu 12 Juli 16.00–17.00. Tempat: Ruang Rapat 1 Lt. 2 Kantor Pusat. Sasaran: Karyawan yang pulang-pergi naik sepeda (yang lain juga boleh ikut). *Peserta mendapat hadiah lampu sepeda!',
    stemJp: '質問：この教室の説明と合っているものはどれですか。',
    options: [
      { label: '1', jp: '参加するにはお金を払わなければならない。', en: 'Harus membayar biaya untuk ikut.' },
      { label: '2', jp: '自転車で通勤していない人でも参加できる。', en: 'Orang yang tidak naik sepeda ke kantor pun boleh ikut.' },
      { label: '3', jp: '自転車をもらうことができる。', en: 'Bisa mendapatkan hadiah sepeda utuh.' },
      { label: '4', jp: '工場の1階で行われる。', en: 'Diadakan di lantai 1 pabrik.' },
    ],
    correctIndex: 1,
    explanation: 'Tertulis 「それ以外の人も参加OK」 (orang selain pengguna sepeda pun boleh ikut). Hadiahnya adalah lampu sepeda (ライト), bukan sepeda.',
    takeaway: 'Hati-hati pada jebakan kata benda parsial: 自転車のライト (lampu sepeda) ≠ 自転車 (sepeda).'
  },
  {
    id: 'jft3_q41',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca aturan parkir sepeda apartemen berikut dan jawab pertanyaannya.',
    passageTitle: '駐輪場（ちゅうりんじょう）の利用ルール',
    passageJp: 'このマンションに自転車を止めたい方は、必ず管理事務所で「駐輪シール（1枚500円）」を買って、自転車の後ろに貼ってください。\nシールが貼っていない自転車は、一週間後に撤去（てっきょ＝別の場所へ運ぶこと）します。\nなお、引っ越すときは管理事務所に連絡してください。',
    passageEn: 'Bagi yang ingin memarkir sepeda di apartemen ini, wajib membeli "stiker parkir" (500 yen/lembar) di kantor pengelola dan menempelkannya di bagian belakang sepeda. Sepeda tanpa stiker akan dipindahkan setelah 1 minggu.',
    stemJp: '質問：自転車を止めたい人は、まずどうしなければなりませんか。',
    options: [
      { label: '1', jp: '管理事務所の中に自転車を入れる。', en: 'Memasukkan sepeda ke dalam kantor pengelola.' },
      { label: '2', jp: 'シールを買わずに一週間だけ止める。', en: 'Parkir seminggu saja tanpa membeli stiker.' },
      { label: '3', jp: '管理事務所で500円のシールを買って自転車に貼る。', en: 'Membeli stiker 500 yen di kantor pengelola dan menempelkannya di sepeda.' },
      { label: '4', jp: '無料でシールをもらう。', en: 'Mendapat stiker secara gratis.' },
    ],
    correctIndex: 2,
    explanation: 'Penghuni wajib membeli stiker seharga 500 yen di kantor pengelola dan menempelkannya di bagian belakang sepeda.',
    takeaway: 'Soal Dokkai sering menjelaskan istilah sulit dengan tanda sama dengan (例: 撤去＝別の場所へ運ぶ).'
  },
  {
    id: 'jft3_q42',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca email penjadwalan wawancara kerja berikut dan jawab pertanyaannya.',
    passageTitle: 'メール：面接の日時について',
    passageJp: 'ラニ様\n\nこのたびはアルバイトにご応募いただき、ありがとうございます。カフェ「さくら」店長の田中です。\n下記の通り面接を行いたいと思います。\n・日時：8月3日（木）午後2:00\n・持ち物：履歴書（写真付き）、筆記用具（ペンなど）\n※ もし都合が悪い場合は、前日までにこのメールに返信してください。',
    passageEn: 'Kepada Rani: Terima kasih telah melamar kerja paruh waktu. Saya Tanaka, manajer Cafe Sakura. Wawancara akan diadakan pada: Kamis 3 Agustus pukul 14.00. Bawaan: CV (dengan foto), alat tulis. *Jika waktu tersebut tidak cocok, balas email ini paling lambat sehari sebelumnya.',
    stemJp: '質問：ラニさんが8月3日の午後2時に行けないとき、どうしますか。',
    options: [
      { label: '1', jp: '履歴書だけ郵便で送る。', en: 'Mengirim CV saja lewat pos.' },
      { label: '2', jp: '8月3日の午後3時に店へ行く。', en: 'Pergi ke toko pada 3 Agustus jam 3 sore.' },
      { label: '3', jp: '連絡しないで休む。', en: 'Tidak masuk tanpa memberi kabar.' },
      { label: '4', jp: '8月2日までにメールで連絡する。', en: 'Menghubungi lewat email paling lambat tanggal 2 Agustus.' },
    ],
    correctIndex: 3,
    explanation: 'Jika berhalangan, pelamar diminta membalas email paling lambat sehari sebelumnya (前日まで = 2 Agustus).',
    takeaway: '前日 (ぜんじつ) = sehari sebelumnya; 当日 (とうじつ) = pada hari-H; 翌日 (よくじつ) = keesokan harinya.'
  },
  {
    id: 'jft3_q43',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca informasi tarif kereta bandara berikut dan jawab pertanyaannya.',
    passageTitle: '空港アクセス電車のご案内',
    passageJp: '【特急スカイ号】\n・所要時間：35分\n・料金：乗車券 1,200円 ＋ 特急券 800円（全席指定）\n\n【快速エアポート】\n・所要時間：55分\n・料金：乗車券 1,200円のみ（特急券は不要です）',
    passageEn: 'Limited Express Sky: Waktu tempuh 35 menit. Biaya: Tiket dasar 1.200 yen + Tiket ekspres 800 yen (semua kursi reservasi). Rapid Airport: Waktu tempuh 55 menit. Biaya: Hanya tiket dasar 1.200 yen (tidak perlu tiket ekspres).',
    stemJp: '質問：できるだけ安い料金で空港へ行きたいです。何に乗ればいいですか。また、いくらかかりますか。',
    options: [
      { label: '1', jp: '特急スカイ号に乗って、2,000円払う。', en: 'Naik Limited Express Sky dan membayar 2.000 yen.' },
      { label: '2', jp: '快速エアポートに乗って、1,200円払う。', en: 'Naik Rapid Airport dan membayar 1.200 yen.' },
      { label: '3', jp: '特急スカイ号に乗って、800円だけ払う。', en: 'Naik Limited Express Sky dan membayar 800 yen saja.' },
      { label: '4', jp: '快速エアポートに乗って、2,000円払う。', en: 'Naik Rapid Airport dan membayar 2.000 yen.' },
    ],
    correctIndex: 1,
    explanation: 'Untuk tarif termurah, naik 快速エアポート karena hanya membayar tiket dasar 1.200 yen tanpa biaya tambahan 特急券 800 yen.',
    takeaway: 'Jangan lupa menjumlahkan 乗車券 + 特急券 saat membandingkan harga kereta ekspres Jepang.'
  },
  {
    id: 'jft3_q44',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca pengumuman pembagian air minum saat darurat berikut dan jawab pertanyaannya.',
    passageTitle: '断水（だんすい）による給水のお知らせ',
    passageJp: '水道管の修理のため、本日午後1時から午後5時まで水が出なくなります。\nお水が必要な方は、市役所から来た給水車（きゅうすいしゃ）が午後2時に公園の入り口に来ますので、ペットボトルやバケツなどを持ってきてください。一人5リットルまで無料でお渡しします。',
    passageEn: 'Karena perbaikan pipa air, hari ini pukul 13.00–17.00 air tidak akan mengalir. Bagi yang membutuhkan air, mobil tangki air dari balai kota datang pukul 14.00 di pintu masuk taman; harap bawa botol PET atau ember. Diberikan gratis maksimal 5 liter per orang.',
    stemJp: '質問：お水をもらいに行くとき、何を持っていかなければなりませんか。',
    options: [
      { label: '1', jp: '市役所の申請書', en: 'Formulir permohonan balai kota' },
      { label: '2', jp: '一人500円のお金', en: 'Uang 500 yen per orang' },
      { label: '3', jp: '水を入れるペットボトルやバケツ', en: 'Botol PET atau ember untuk menampung air' },
      { label: '4', jp: '修理の道具', en: 'Peralatan perbaikan pipa' },
    ],
    correctIndex: 2,
    explanation: 'Warga diminta membawa wadah sendiri seperti botol PET atau ember (ペットボトルやバケツ).',
    takeaway: '断水 (だんすい) = air mati; 停電 (ていでん) = listrik padam.'
  },
  {
    id: 'jft3_q45',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca papan ketentuan penukaran kupon toko berikut dan jawab pertanyaannya.',
    passageTitle: '500円割引クーポンの使い方',
    passageJp: '・有効期限：9月30日まで\n・2,000円（税込）以上のお買い物で1枚使えます。\n・1回のお会計につき1枚のみ利用可能です。\n※ ネットショップでは使えません。店頭レジでお渡しください。',
    passageEn: 'Masa berlaku: s/d 30 September. Dapat dipakai 1 lembar untuk belanja minimal 2.000 yen (termasuk pajak). Hanya 1 lembar per transaksi kasir. *Tidak berlaku di toko online. Serahkan langsung di kasir toko.',
    stemJp: '質問：このクーポンが使えるのはどんなときですか。',
    options: [
      { label: '1', jp: '9月20日に店で2,500円の靴を買うとき', en: 'Saat membeli sepatu 2.500 yen di toko pada 20 September' },
      { label: '2', jp: '9月20日にネットで2,500円の靴を買うとき', en: 'Saat membeli sepatu 2.500 yen secara online pada 20 September' },
      { label: '3', jp: '9月20日に店で1,500円のTシャツを買うとき', en: 'Saat membeli kaus 1.500 yen di toko pada 20 September' },
      { label: '4', jp: '10月5日に店で3,000円のバッグを買うとき', en: 'Saat membeli tas 3.000 yen di toko pada 5 Oktober' },
    ],
    correctIndex: 0,
    explanation: 'Syarat lengkap terpenuhi pada pilihan 「9月20日に店で2,500円の靴を買うとき」: sebelum 30 Sept, belanja langsung di toko (店頭), dan total minimal 2.000 yen.',
    takeaway: 'Cek seluruh 3 syarat sekaligus: tanggal berlaku, nominal minimum, dan lokasi (toko vs online).'
  },
  {
    id: 'jft3_q46',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca pesan dari guru kelas Jepang berikut dan jawab pertanyaannya.',
    passageTitle: '来週の日本語テストについて',
    passageJp: 'クラスのみなさんへ\n\n来週の火曜日（14日）に漢字と文法の小テストをします。\nテストの範囲はテキストの第5課から第8課までです。\n辞書（じしょ）やスマホを見てはいけませんが、鉛筆と消しゴムは机の上に出していいです。\nもし病気などでテストを受けられない場合は、木曜日に別の部屋で受けられます。',
    passageEn: 'Untuk teman-teman kelas: Selasa depan (tgl 14) akan ada kuis kanji dan tata bahasa. Cakupan tes dari Bab 5 sampai Bab 8 buku teks. Dilarang melihat kamus atau ponsel, tetapi pensil dan penghapus boleh dikeluarkan di atas meja. Jika tidak bisa ikut karena sakit, bisa ikut susulan hari Kamis di ruangan lain.',
    stemJp: '質問：テストの日に風邪で休んでしまったら、どうなりますか。',
    options: [
      { label: '1', jp: '第1課から第4課だけ勉強すればいい。', en: 'Cukup belajar Bab 1 sampai Bab 4.' },
      { label: '2', jp: 'もうテストを受けることができない。', en: 'Tidak bisa mengikuti tes lagi.' },
      { label: '3', jp: 'スマホを見ながら家でテストを受ける。', en: 'Mengerjakan tes di rumah sambil melihat ponsel.' },
      { label: '4', jp: '木曜日に別の部屋でテストを受けられる。', en: 'Bisa mengikuti tes susulan di ruangan lain pada hari Kamis.' },
    ],
    correctIndex: 3,
    explanation: 'Jika berhalangan saat hari tes karena sakit, siswa bisa mengikuti tes susulan pada hari Kamis (木曜日) di ruangan lain.',
    takeaway: '範囲 (はんい) berarti cakupan materi ujian.'
  },
  {
    id: 'jft3_q47',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca kartu panduan pengiriman ulang kurir berikut dan jawab pertanyaannya.',
    passageTitle: '再配達（さいはいたつ）のお申し込み方法',
    passageJp: 'お荷物をもう一度お届けします。次の時間帯から選んでください。\n① 午前中（8:00〜12:00）\n② 14:00〜16:00\n③ 16:00〜18:00\n④ 19:00〜21:00\n※ 当日の再配達を希望される場合は、夕方5時までにお申し込みください。\n※ 保管期限（7日間）を過ぎると、荷物はお送り主へ戻ります。',
    passageEn: 'Kami akan mengirim ulang paket Anda. Pilih rentang waktu: (1) Pagi 08–12, (2) 14–16, (3) 16–18, (4) 19–21. *Jika ingin pengiriman ulang di hari yang sama, ajukan paling lambat pukul 17.00 sore. *Jika melewati batas penyimpanan (7 hari), paket dikembalikan ke pengirim.',
    stemJp: '質問：今日の夜（19:00〜21:00）に荷物を届けてほしいとき、何時までに申し込まなければなりませんか。',
    options: [
      { label: '1', jp: '今日の夕方5時まで', en: 'Paling lambat jam 5 sore hari ini' },
      { label: '2', jp: '今日の夜9時まで', en: 'Paling lambat jam 9 malam hari ini' },
      { label: '3', jp: '7日後まで', en: 'Sampai 7 hari kemudian' },
      { label: '4', jp: '今日の正午（12時）まで', en: 'Sampai jam 12 siang hari ini' },
    ],
    correctIndex: 0,
    explanation: 'Untuk pengiriman ulang di hari yang sama (当日の再配達), permohonan harus masuk paling lambat pukul 17.00 (夕方5時まで).',
    takeaway: '保管期限 (ほかんきげん) = batas waktu penyimpanan paket di kantor kurir.'
  },
  {
    id: 'jft3_q48',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca papan informasi loker koin di stasiun berikut dan jawab pertanyaannya.',
    passageTitle: 'コインロッカーのご利用案内',
    passageJp: '・料金（1日につき）：小 400円 / 中 500円 / 大 700円\n・お支払い方法：現金または交通系ICカード\n※ 鍵をなくした場合は、鍵の交換代として3,000円かかります。\n※ 荷物は最大3日間まで預けられます。',
    passageEn: 'Tarif per hari: Kecil 400 yen / Sedang 500 yen / Besar 700 yen. Pembayaran: Tunai atau kartu IC transportasi. *Jika menghilangkan kunci, dikenakan biaya ganti kunci 3.000 yen. *Barang dapat dititipkan maksimal 3 hari.',
    stemJp: '質問：中サイズのロッカーを2日間使って、ICカードで払います。いくらかかりますか。',
    options: [
      { label: '1', jp: '1,400円', en: '1.400 yen' },
      { label: '2', jp: '500円', en: '500 yen' },
      { label: '3', jp: '800円', en: '800 yen' },
      { label: '4', jp: '1,000円', en: '1.000 yen' },
    ],
    correctIndex: 3,
    explanation: 'Ukuran sedang 500 yen per hari (1日につき), sehingga untuk 2 hari totalnya 1.000 yen.',
    takeaway: 'Perhatikan keterangan 「1日につき」 (per hari) pada tarif sewa.'
  },
  {
    id: 'jft3_q49',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca papan informasi ruang kerja bersama/kafe berikut dan jawab pertanyaannya.',
    passageTitle: 'カフェ「ひまわり」フリーWi-Fiのご案内',
    passageJp: '店内では無料のWi-Fiをご利用いただけます。\n・1回の接続時間：60分まで（何回でも再接続できます）\n・コンセントのある席：窓側のカウンター席のみ（8席）\n※ オンライン会議や大きな声での通話は、他の客様のご迷惑になりますのでご遠慮ください。',
    passageEn: 'Wi-Fi gratis tersedia di dalam toko. Durasi 1 kali koneksi: maksimal 60 menit (bisa sambung ulang berapa kali pun). Kursi dengan colokan listrik: hanya kursi konter dekat jendela (8 kursi). *Mohon hindari rapat online atau telepon dengan suara keras karena mengganggu tamu lain.',
    stemJp: '質問：このカフェでパソコンの充電（コンセント）を使いながら勉強したいとき、どこに座ればいいですか。',
    options: [
      { label: '1', jp: 'どの席でもコンセントがある', en: 'Semua kursi ada colokan' },
      { label: '2', jp: '店の真ん中のテーブル席', en: 'Meja di tengah ruangan' },
      { label: '3', jp: '窓側のカウンター席', en: 'Kursi konter di sisi jendela' },
      { label: '4', jp: '外のテラス席', en: 'Kursi teras di luar' },
    ],
    correctIndex: 2,
    explanation: 'Colokan listrik (コンセント) hanya tersedia di kursi konter dekat jendela (窓側のカウンター席のみ).',
    takeaway: 'コンセント di Jepang berarti stopkontak listrik (bukan consent).'
  },
  {
    id: 'jft3_q50',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Cari informasi pada jadwal pemeriksaan kesehatan berikut untuk menjawab pertanyaan.',
    passageTitle: '定期健康診断（けんこうしんだん）のお知らせ',
    passageJp: '・製造部（せいぞうぶ）：9月10日（火）9:00〜11:30\n・営業部（えいぎょうぶ）：9月11日（水）9:00〜11:30\n場所：会社3階 会議室\n※ 前日の夜9時以降は、水以外の飲み物や食べ物をとらないでください。\n※ 当日は、おしっこの検査がありますので朝トイレに気をつけてください。',
    passageEn: 'Jadwal Medical Checkup: Bag. Produksi Sel 10 Sept 09.00–11.30 | Bag. Penjualan Rab 11 Sept 09.00–11.30 di Ruang Rapat Lt. 3. *Setelah jam 9 malam sebelumnya, jangan makan/minum selain air putih.',
    stemJp: '質問：製造部の社員が健康診断を受けるとき、前の日の夜10時にしてもいいことは何ですか。',
    options: [
      { label: '1', jp: '水を飲むこと', en: 'Minum air putih' },
      { label: '2', jp: '晩ごはんを食べること', en: 'Makan malam' },
      { label: '3', jp: '甘いコーヒーを飲むこと', en: 'Minum kopi manis' },
      { label: '4', jp: 'りんごを少し食べること', en: 'Makan sedikit apel' },
    ],
    correctIndex: 0,
    explanation: 'Setelah pukul 21.00 sehari sebelumnya (夜9時以降), dilarang mengonsumsi makanan atau minuman selain air putih (水以外). Jadi minum air putih diperbolehkan.',
    takeaway: 'Perhatikan pola pengecualian 「A以外」(selain A) pada aturan medis.'
  }
];
