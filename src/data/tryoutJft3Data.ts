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
    stemJp: '質問：男の人は自分の何をロッカーに入れますか。',
    audioDialogue: [
      { speaker: 'Narration', jp: '工場の更衣室で、先輩と新しい社員が話しています。男の人は自分の何をロッカーに入れますか。', en: 'Di ruang ganti pabrik, senior dan karyawan baru berbicara. Benda milik pria apa yang harus dimasukkan ke loker?' },
      { speaker: 'A', jp: '工場の中に入る前に、まずここで白い作業服に着替えて、安全靴をはいてください。ヘルメットも忘れないでね。', en: 'Sebelum masuk pabrik, pertama ganti ke baju kerja putih di sini dan pakai sepatu safety. Jangan lupa helm juga ya.' },
      { speaker: 'B', jp: 'はい、わかりました。作業マニュアルやポケットのメモ帳は持って入ってもいいですか。', en: 'Baik, mengerti. Apakah manual kerja dan buku catatan saku boleh dibawa masuk?' },
      { speaker: 'A', jp: 'ええ、メモ帳は大丈夫です。でも、スマホや時計、指輪などは機械に落ちると危ないので、工場の中は持ち込み禁止です。', en: 'Ya, buku catatan tidak masalah. Tapi ponsel, jam tangan, cincin, dll. berbahaya jika jatuh ke mesin, jadi dilarang dibawa masuk pabrik.' },
      { speaker: 'B', jp: 'そうですか。では、スマホと時計は全部このロッカーに入れて、鍵をかけておきます。', en: 'Begitu ya. Kalau begitu ponsel dan jam tangan saya masukkan semua ke loker ini dan dikunci.' },
      { speaker: 'Narration', jp: '質問です。男の人は自分の何をロッカーに入れますか。', en: 'Pertanyaan: Benda apa yang pria itu masukkan ke loker?' }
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
      { speaker: 'Narration', jp: '会社の廊下で、男の人と林さんが話しています。林さんはどうして三階へ行きますか。', en: 'Di lorong kantor, seorang pria dan Hayashi berbicara. Mengapa Hayashi pergi ke lantai 3?' },
      { speaker: 'A', jp: 'あれ、林さん。もう昼ごはんは食べ終わりましたか。これからどちらへ行くんですか。', en: 'Lho, Hayashi. Sudah selesai makan siang? Mau pergi ke mana sekarang?' },
      { speaker: 'B', jp: 'ええ、食堂で食べてきました。これから三階の会議室へ行ってきます。', en: 'Ya, baru selesai makan di kantin. Sekarang saya mau ke ruang rapat lantai 3.' },
      { speaker: 'A', jp: '三階ですか。三階のコピー機が故障したんですか。', en: 'Lantai 3 ya? Mesin fotokopi lantai 3 rusak?' },
      { speaker: 'B', jp: 'いいえ、コピー機は直りましたよ。午後から大事なお客さんが来るので、今のうちに机を並べて資料を置いておかなければならないんです。', en: 'Bukan, mesin fotokopinya sudah beres. Karena siang nanti ada tamu penting datang, selagi sempat saya harus menata meja dan menaruh berkas.' },
      { speaker: 'Narration', jp: '質問です。女の人はどうして三階へ行きますか。', en: 'Pertanyaan: Mengapa wanita itu pergi ke lantai 3?' }
    ],
    options: [
      { label: '1', jp: '昼ごはんを食べるため', en: 'Untuk makan siang' },
      { label: '2', jp: '午後の会議の準備をするため', en: 'Untuk mempersiapkan rapat siang nanti' },
      { label: '3', jp: 'コピー機を修理するため', en: 'Untuk memperbaiki mesin fotokopi' },
      { label: '4', jp: '帰りの挨拶をするため', en: 'Untuk pamitan pulang' },
    ],
    correctIndex: 1,
    explanation: 'Ia pergi ke lantai 3 untuk menata meja dan menyiapkan materi bagi tamu rapat siang nanti.',
    takeaway: 'Kenali kata ため (untuk/demi tujuan) dalam pertanyaan alasan.'
  },
  {
    id: 'jft3_q29',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan telepon antara pasien dan klinik. Jam berapa pasien mendapat janji temu?',
    stemJp: '質問：男の人は何時に病院へ行きますか。',
    audioDialogue: [
      { speaker: 'Narration', jp: '男の人が病院へ電話して予約しています。男の人は何時に病院へ行きますか。', en: 'Seorang pria menelepon klinik untuk membuat janji. Pukul berapa pria itu pergi ke klinik?' },
      { speaker: 'A', jp: 'はい、お電話ありがとうございます。さくら内科クリニックでございます。', en: 'Ya, terima kasih telah menelepon. Klinik Penyakit Dalam Sakura.' },
      { speaker: 'B', jp: 'すみません、明日の午後に診察を予約したいんですが、午後三時は空いていますか。', en: 'Permisi, saya ingin buat janji periksa besok siang, apakah pukul 3 sore kosong?' },
      { speaker: 'A', jp: '少々お待ちください。申し訳ありません、明日の三時と四時はすでに予約がいっぱいです。', en: 'Mohon tunggu sebentar. Mohon maaf, besok jam 3 dan jam 4 sudah penuh.' },
      { speaker: 'A', jp: '四時半か五時なら空いておりますが、いかがですか。', en: 'Kalau jam 4.30 atau jam 5 kosong, bagaimana?' },
      { speaker: 'B', jp: '五時は少し遅いので、四時半でお願いします。', en: 'Jam 5 agak kesorean, jadi jam 4.30 saja.' },
      { speaker: 'Narration', jp: '質問です。男の人は何時に病院へ行きますか。', en: 'Pertanyaan: Pukul berapa pria itu pergi ke klinik?' }
    ],
    visualOnlyOptions: true,
    options: [
      { label: '1', jp: '午後 4:30', en: '16.30 sore', visual: 'opt-clock-430' },
      { label: '2', jp: '午後 4:00', en: '16.00 sore', visual: 'opt-clock-400' },
      { label: '3', jp: '午後 3:00', en: '15.00 sore', visual: 'opt-clock-300' },
      { label: '4', jp: '午後 5:00', en: '17.00 sore', visual: 'opt-clock-500' },
    ],
    correctIndex: 0,
    explanation: 'Jam 15.00 dan 16.00 sudah penuh (いっぱいです), dan jam 17.00 terlalu sore, sehingga pasien memilih jam 16.30 (四時半).',
    takeaway: '「いっぱいです」 pada reservasi berarti "sudah penuh / tidak ada slot".'
  },
  {
    id: 'jft3_q30',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan pengumuman perusahaan tentang pesta penyambutan. Di mana acaranya diadakan?',
    stemJp: '質問：歓迎会はどこで開かれますか。',
    audioDialogue: [
      { speaker: 'Narration', jp: '会社で、総務の人が歓迎会について話しています。歓迎会はどこで開かれますか。', en: 'Di kantor, petugas bagian umum mengumumkan tentang pesta penyambutan. Di mana pesta diadakan?' },
      { speaker: 'A', jp: 'みなさんにお知らせがあります。来週の金曜日に予定していた新入社員の歓迎会についてです。', en: 'Ada pengumuman untuk semua. Mengenai pesta penyambutan karyawan baru Jumat depan.' },
      { speaker: 'A', jp: '参加する人数が思ったより増えたため、お店を変更することになりました。', en: 'Karena jumlah peserta bertambah lebih banyak dari perkiraan, restorannya diganti.' },
      { speaker: 'A', jp: '昨日まで予定していた駅前の居酒屋ではなく、会社から歩いて五分のイタリアンレストラン「ベラ」で行います。時間は変わらず午後七時からです。', en: 'Bukan di izakaya depan stasiun seperti rencana kemarin, melainkan di restoran Italia "Bella", 5 menit jalan kaki dari kantor. Waktunya tetap pukul 19.00.' },
      { speaker: 'Narration', jp: '質問です。歓迎会はどこで開かれますか。', en: 'Pertanyaan: Di mana pesta penyambutan diadakan?' }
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
      { speaker: 'Narration', jp: '駅の改札で、女の人と男の人（同僚）が話しています。女の人はどうして改札を通れませんでしたか。', en: 'Di gerbang tiket stasiun, wanita dan rekan prianya berbicara. Mengapa wanita itu tidak bisa melewati gerbang tiket?' },
      { speaker: 'A', jp: 'あれ？赤いランプがついて、ピッと音がしてドアが閉まっちゃった！', en: 'Lho? Lampu merah menyala, bunyi bip, dan pintunya tertutup!' },
      { speaker: 'B', jp: 'あ、カードのエラーですね。カードを家に忘れたんですか。それとも、降りる駅を間違えましたか。', en: 'Oh, error kartu ya. Kartunya tertinggal di rumah? Atau salah stasiun turun?' },
      { speaker: 'A', jp: 'いいえ、カードは持っていますし、降りる駅もここです。ちょっと画面を見てみますね…あ、残高が80円しかありません！', en: 'Tidak, kartunya kubawa dan stasiun turunnya memang di sini. Coba kulihat layarnya... oh, saldonya tinggal 80 yen!' },
      { speaker: 'B', jp: 'お金が足りなかったんですね。隣の精算機でチャージしてきてください。改札の近くで待っていますから。', en: 'Uangnya kurang ya. Silakan isi ulang di mesin penyesuaian tarif di sebelah. Saya tunggu dekat gerbang.' },
      { speaker: 'Narration', jp: '質問です。女の人はどうして改札を通れませんでしたか。', en: 'Pertanyaan: Mengapa wanita itu tidak bisa melewati gerbang tiket?' }
    ],
    options: [
      { label: '1', jp: '電車が運休していたから', en: 'Karena kereta berhenti beroperasi' },
      { label: '2', jp: 'ICカードの残高（お金）が足りなかったから', en: 'Karena saldo kartu IC tidak cukup' },
      { label: '3', jp: 'カードを家に忘れたから', en: 'Karena kartu tertinggal di rumah' },
      { label: '4', jp: '降りる駅を間違えたから', en: 'Karena salah stasiun turun' },
    ],
    correctIndex: 1,
    explanation: 'Saldo kartu IC hanya tersisa 80 yen sehingga tidak cukup untuk melewati gerbang tiket.',
    takeaway: '足りない (たりない) berarti "tidak cukup / kurang".'
  },
  {
    id: 'jft3_q32',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan di kantor tentang pengiriman dokumen. Kapan dokumen itu akan tiba?',
    stemJp: '質問：書類はいつ相手に届きますか。',
    audioDialogue: [
      { speaker: 'Narration', jp: '事務所で、男の人と佐藤さんが話しています。書類はいつ相手に届きますか。', en: 'Di kantor, pria dan Sato berbicara. Kapan dokumen tiba di tujuan?' },
      { speaker: 'A', jp: '佐藤さん、東京の本社へ送る大事な書類、もう郵便局から出しましたか。', en: 'Sato, dokumen penting untuk kantor pusat Tokyo sudah dikirim dari kantor pos?' },
      { speaker: 'B', jp: 'はい、今朝一番に出してきました。普通郵便だとあさっての午後になると言われたので、速達で送りました。', en: 'Ya, tadi pagi-pagi sekali sudah saya kirim. Katanya kalau pos biasa lusa siang baru sampai, jadi saya kirim pakai kilat.' },
      { speaker: 'A', jp: '速達ですか。じゃあ、今日の夕方にはもう着きますか。', en: 'Pos kilat ya. Berarti sore ini sudah sampai?' },
      { speaker: 'B', jp: 'いえ、今日中は無理で、郵便局の人が「明日の午前中には必ず届きますよ」と言っていました。', en: 'Tidak, hari ini belum bisa; petugas pos bilang "besok pagi pasti sampai".' },
      { speaker: 'Narration', jp: '質問です。書類はいつ相手に届きますか。', en: 'Pertanyaan: Kapan dokumen tiba di pihak penerima?' }
    ],
    options: [
      { label: '1', jp: '今日の夕方', en: 'Sore ini' },
      { label: '2', jp: 'あさっての午後', en: 'Lusa siang' },
      { label: '3', jp: '明日の午前中', en: 'Besok pagi/sebelum siang' },
      { label: '4', jp: '来週の月曜日', en: 'Senin depan' },
    ],
    correctIndex: 2,
    explanation: 'Dengan pengiriman kilat (速達), petugas pos mengatakan dokumen akan tiba besok pagi (明日の午前中).',
    takeaway: '午前中 (ごぜんちゅう) = sepanjang pagi hingga pukul 12 siang.'
  },
  {
    id: 'jft3_q33',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan dua tetangga tentang angin topan. Apa yang perlu mereka lakukan sebelum topan datang?',
    stemJp: '質問：二人は台風の前に何をしますか。',
    audioDialogue: [
      { speaker: 'Narration', jp: 'アパートの廊下で、二人の住人が話しています。二人は台風の前に何をしますか。', en: 'Di koridor apartemen, dua penghuni berbicara. Apa yang mereka lakukan sebelum topan datang?' },
      { speaker: 'A', jp: '今夜、かなり強い台風がこちらへ来るそうですね。風が強くなりそうです。', en: 'Malam ini katanya akan datang topan yang cukup kuat ke sini. Anginnya sepertinya akan kencang.' },
      { speaker: 'B', jp: 'ええ、さっきニュースで見ました。風で物が飛んで窓ガラスが割れると危ないですよね。', en: 'Ya, tadi saya lihat di berita. Kalau barang terbang tertiup angin dan memecahkan kaca jendela berbahaya ya.' },
      { speaker: 'A', jp: 'そうですね。帰ったらすぐ、ベランダに出している植木鉢や洗濯物を部屋の中に入れたほうがいいですよね。', en: 'Benar. Setelah pulang sebaiknya langsung masukkan pot tanaman dan jemuran di balkon ke dalam kamar.' },
      { speaker: 'B', jp: 'はい、そうしましょう。あと、夜に停電するかもしれないので、今のうちにスマホのバッテリーもしっかり充電しておきましょうね。', en: 'Ya, ayo lakukan itu. Lalu karena malam bisa saja mati lampu, selagi sekarang ayo isi penuh daya baterai ponsel juga.' },
      { speaker: 'Narration', jp: '質問です。二人は台風の前に何をしますか。', en: 'Pertanyaan: Apa yang dilakukan mereka berdua sebelum topan datang?' }
    ],
    options: [
      { label: '1', jp: '窓を開けたまま寝る', en: 'Tidur dengan jendela terbuka' },
      { label: '2', jp: 'ベランダの物をしまい、スマホを充電しておく', en: 'Memasukkan barang balkon dan mengisi daya ponsel' },
      { label: '3', jp: '外へ洗濯物を干しに行く', en: 'Menjemur cucian di luar' },
      { label: '4', jp: '車で遠くへ遊びに行く', en: 'Pergi jalan-jalan jauh naik mobil' },
    ],
    correctIndex: 1,
    explanation: 'Mereka sepakat memasukkan pot/jemuran di balkon ke dalam ruangan dan mengisi daya baterai ponsel untuk antisipasi mati lampu.',
    takeaway: '充電する (じゅうでんする) = mengisi daya baterai.'
  },
  {
    id: 'jft3_q34',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan tentang kelas bahasa Jepang. Berapa biaya yang dibayar peserta baru?',
    stemJp: '質問：男の人は全部でいくら払いますか。',
    audioDialogue: [
      { speaker: 'Narration', jp: '市民センターの受付で、男の人と係の人が話しています。男の人は全部でいくら払いますか。', en: 'Di resepsionis balai warga, seorang pria dan petugas berbicara. Berapa total yang dibayar pria tersebut?' },
      { speaker: 'A', jp: 'すみません、来週からこちらの市役所の日本語教室に参加したいんですが、お金はいくらかかりますか。', en: 'Permisi, mulai minggu depan saya ingin ikut kelas bahasa Jepang di sini, berapa biayanya?' },
      { speaker: 'B', jp: 'ようこそ！ボランティアの先生が教えていますので、毎回の授業料は無料ですよ。', en: 'Selamat datang! Karena diajar oleh guru relawan, biaya kelas tiap pertemuan gratis kok.' },
      { speaker: 'A', jp: 'えっ、全部タダなんですか。', en: 'Wah, semuanya gratis?' },
      { speaker: 'B', jp: 'ただ、使う教科書がありますので、最初の日にテキスト代として500円だけお支払いいただきます。そのあとはお金はかかりません。', en: 'Hanya saja ada buku pelajaran yang dipakai, jadi pada hari pertama Anda membayar 500 yen saja untuk biaya buku teks. Setelah itu tidak ada biaya lagi.' },
      { speaker: 'A', jp: '500円ですね。安くて助かります！', en: '500 yen ya. Murah dan sangat membantu!' },
      { speaker: 'Narration', jp: '質問です。男の人は全部でいくら払いますか。', en: 'Pertanyaan: Berapa total yang dibayar pria tersebut?' }
    ],
    options: [
      { label: '1', jp: '500円', en: '500 yen' },
      { label: '2', jp: '無料（0円）', en: 'Gratis (0 yen)' },
      { label: '3', jp: '1,000円', en: '1.000 yen' },
      { label: '4', jp: '2,000円', en: '2.000 yen' },
    ],
    correctIndex: 0,
    explanation: 'Biaya pelajaran gratis, namun pada hari pertama membayar 500 yen untuk buku teks (テキスト代).',
    takeaway: '授業料 (じゅぎょうりょう) = biaya pelajaran/kursus.'
  },
  {
    id: 'jft3_q35',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan instruksi di dapur restoran. Bagaimana cara membereskan gelas yang sudah dicuci?',
    stemJp: '質問：洗ったコップはどうしますか。',
    audioDialogue: [
      { speaker: 'Narration', jp: 'レストランのキッチンで、店員と店長が話しています。洗ったコップはどうしますか。', en: 'Di dapur restoran, pelayan dan manajer berbicara. Bagaimana perlakuan untuk gelas yang sudah dicuci?' },
      { speaker: 'A', jp: '店長、今、コップを全部洗い終わりました。ぬれたままですが、お客さんのテーブルに並べていいですか。', en: 'Pak Manajer, semua gelas sudah selesai dicuci. Masih basah sih, boleh langsung ditata di meja pelanggan?' },
      { speaker: 'B', jp: 'いいえ、ぬれたまま並べるとテーブルが水だらけになってしまいますよ。', en: 'Jangan, kalau ditata dalam keadaan basah, mejanya nanti penuh air.' },
      { speaker: 'A', jp: 'すみません。じゃあ、よくふいてから一番上の棚に置きますか。', en: 'Maaf. Kalau begitu setelah dilap bersih saya taruh di rak paling atas?' },
      { speaker: 'B', jp: '上の棚はお皿を置く場所なので、清潔な白いタオルでよくふいてから、一番下の棚にしまってください。', en: 'Rak atas tempat meletakkan piring, jadi lap bersih dengan handuk putih lalu simpan di rak paling bawah.' },
      { speaker: 'Narration', jp: '質問です。洗ったコップはどうしますか。', en: 'Pertanyaan: Apa yang dilakukan terhadap gelas yang sudah dicuci?' }
    ],
    visualOnlyOptions: true,
    options: [
      { label: '1', jp: 'タオルでふいてから、一番下の棚にしまう', en: 'Dilap dengan handuk lalu disimpan di rak paling bawah', visual: 'opt-cup-shelf-bottom' },
      { label: '2', jp: 'ぬれたままテーブルに並べる', en: 'Ditata di meja dalam keadaan basah', visual: 'opt-cup-table' },
      { label: '3', jp: '一番上の棚に置く', en: 'Diletakkan di rak paling atas', visual: 'opt-cup-shelf-top' },
      { label: '4', jp: '冷蔵庫の中に入れる', en: 'Dimasukkan ke dalam kulkas', visual: 'opt-cup-fridge' },
    ],
    correctIndex: 0,
    explanation: 'Gelas harus dilap kering dulu (タオルでふいてから) lalu disimpan di rak paling bawah (一番下の棚), bukan rak paling atas.',
    takeaway: 'Pola 「〜てから」 menandai urutan tindakan wajib.'
  },
  {
    id: 'jft3_q36',
    section: 'Listening Comprehension',
    questionType: 'listening-qa',
    promptInstruction: 'Dengarkan percakapan tentang kartu residen. Mengapa laki-laki itu harus pergi ke kantor imigrasi?',
    stemJp: '質問：男の人は来月、何のために入管へ行きますか。',
    audioDialogue: [
      { speaker: 'Narration', jp: '会社で、女の人と男の人が来月の予定について話しています。男の人は来月、何のために入管へ行きますか。', en: 'Di kantor, wanita dan pria membicarakan jadwal bulan depan. Untuk apa pria itu pergi ke imigrasi bulan depan?' },
      { speaker: 'A', jp: '来月は仕事がかなり忙しくなりそうですね。残業も増えるかもしれません。', en: 'Bulan depan pekerjaan sepertinya akan cukup sibuk ya. Lembur juga mungkin bertambah.' },
      { speaker: 'B', jp: 'そうですね。でも来月の十日だけは、ちょっと有給休暇（ゆうきゅうきゅうか）を取って、入管へ行かなければならないんです。', en: 'Benar juga. Tapi khusus tanggal 10 bulan depan saya harus ambil cuti sebentar untuk pergi ke kantor imigrasi.' },
      { speaker: 'A', jp: 'えっ、引っ越しをするんですか。それともパスポートをなくしたんですか。', en: 'Eh, mau pindah rumah? Atau paspornya hilang?' },
      { speaker: 'B', jp: 'いいえ、私の在留カードの有効期限がもうすぐ切れるので、更新の手続きをしに行きます。午前中で終わると思います。', en: 'Tidak, masa berlaku kartu izin tinggal saya hampir habis, jadi saya mau mengurus perpanjangannya. Sepertinya selesai sebelum siang.' },
      { speaker: 'Narration', jp: '質問です。男の人は来月、何のために入管へ行きますか。', en: 'Pertanyaan: Bulan depan pria itu pergi ke imigrasi untuk apa?' }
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
    promptInstruction: 'Dengarkan percakapan di toko pakaian. Apa yang ingin dibeli perempuan itu?',
    stemJp: '質問：女の人はどんな服を探していますか。',
    audioDialogue: [
      { speaker: 'Narration', jp: '洋服の店で、店員と女の人が話しています。女の人はどんな服を探していますか。', en: 'Di toko pakaian, pelayan dan wanita berbicara. Baju seperti apa yang dicari wanita itu?' },
      { speaker: 'A', jp: 'いらっしゃいませ。何かお探しですか。よろしければお手伝いいたしますよ。', en: 'Selamat datang. Ada yang sedang dicari? Kalau mau bisa saya bantu.' },
      { speaker: 'B', jp: 'ありがとうございます。来週、大学の友達の結婚式に呼ばれているんです。', en: 'Terima kasih. Minggu depan saya diundang ke pernikahan teman kuliah.' },
      { speaker: 'A', jp: 'それはおめでたいですね！白いシャツや黒いコートなどはいかがですか。', en: 'Wah, selamat ya! Bagaimana dengan kemeja putih atau mantel hitam?' },
      { speaker: 'B', jp: 'えっと、普段の仕事用ではなくて、パーティーに着られるきれいな青いワンピースを探しているんです。', en: 'Hmm, bukan untuk kerja sehari-hari, saya mencari gaun biru yang rapi yang bisa dipakai ke pesta.' },
      { speaker: 'A', jp: 'かしこまりました。青いワンピースでしたら、奥の棚にいくつかございます。こちらへどうぞ。', en: 'Baik. Kalau gaun biru ada beberapa di rak sebelah dalam. Silakan lewat sini.' },
      { speaker: 'Narration', jp: '質問です。女の人はどんな服を探していますか。', en: 'Pertanyaan: Baju seperti apa yang sedang dicari wanita itu?' }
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
    promptInstruction: 'Dengarkan pesan mesin penjawab toko. Kapan toko buka seperti biasa?',
    stemJp: '質問：このお店はいつ開いていますか。',
    audioDialogue: [
      { speaker: 'Narration', jp: '居酒屋の留守番電話のメッセージを聞いています。このお店はいつ開いていますか。', en: 'Anda mendengarkan pesan mesin penjawab izakaya. Kapan toko ini buka?' },
      { speaker: 'A', jp: 'お電話ありがとうございます。さくら駅前、居酒屋「たぬき」でございます。', en: 'Terima kasih telah menelepon. Ini Izakaya Tanuki di depan Stasiun Sakura.' },
      { speaker: 'A', jp: 'ただいま営業時間外のため、電話に出ることができません。当店の営業時間は夕方五時から夜十一時までとなっております。', en: 'Saat ini di luar jam operasional sehingga tidak dapat mengangkat telepon. Jam buka kami adalah pukul 5 sore sampai pukul 11 malam.' },
      { speaker: 'A', jp: 'なお、毎週月曜日は定休日でお休みいただいております。火曜日から日曜日まで元気に営業しておりますので、またのお電話をお待ちしております。', en: 'Perhatian, setiap hari Senin kami libur rutin. Dari Selasa sampai Minggu kami buka seperti biasa, kami tunggu telepon Anda kembali.' },
      { speaker: 'Narration', jp: '質問です。このお店はいつ開いていますか。', en: 'Pertanyaan: Kapan toko ini buka?' }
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
    passageTitle: '引継ぎ（ひきつぎ）メモ（夜勤の方へ）',
    passageJp: '夜勤（やきん）の佐藤さんへ\n今日もよろしくお願いいたします。\n・Aラインの機械は先ほど点検が終わりましたので、そのまま動かして大丈夫です。\n・東倉庫の電気が一つ切れていて暗いです。危ないので自分では交換せず、明日、管理人さんに直してもらいます。\n・明日の朝7時に大阪から大きな荷物が届く予定です。受け取ったら、東側のドアの前に置いておいてください。\n※ 何かあれば、私の携帯まで電話してください。 昼勤・高橋',
    passageEn: 'Untuk Sato (shift malam), mohon kerja samanya malam ini. Mesin jalur A baru saja selesai diperiksa, jadi aman dijalankan seperti biasa. Satu lampu gudang timur mati dan gelap; berbahaya jadi jangan ganti sendiri, besok biar diperbaiki petugas gedung. Besok jam 7 pagi ada paket besar dari Osaka; setelah diterima, taruh di depan pintu sisi timur. *Jika ada apa-apa hubungi ponsel saya. Shift siang — Takahashi.',
    stemJp: '質問：夜勤の佐藤さんがやらなければならないことは何ですか。',
    options: [
      { label: '1', jp: '自分で倉庫の電気を今すぐ交換する。', en: 'Mengganti sendiri lampu gudang sekarang juga.' },
      { label: '2', jp: '朝7時に届いた荷物を東側のドアの前に置く。', en: 'Menaruh paket yang tiba jam 7 pagi di depan pintu sisi timur.' },
      { label: '3', jp: 'Aラインの機械を止める。', en: 'Menghentikan mesin jalur A.' },
      { label: '4', jp: '管理人さんに電話をかける。', en: 'Menelepon petugas gedung.' },
    ],
    correctIndex: 1,
    explanation: 'Sato diminta menerima paket jam 7 pagi dan menaruhnya di depan pintu timur (東側のドアの前). Penggantian lampu dilakukan petugas gedung besok.',
    takeaway: 'Dalam memo serah terima kerja, pisahkan info kondisi (sudah beres) dan tugas untuk shift berikutnya.'
  },
  {
    id: 'jft3_q40',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca jadwal acara perusahaan berikut dan jawab pertanyaannya.',
    passageTitle: '外国人社員向け 交通安全教室のお知らせ',
    passageJp: '最近、駅周辺で自転車による事故（じこ）が増えています。日本の交通ルールを楽しく学ぶ教室を開きますので、ぜひご参加ください。\n・日時：7月12日（水）16:00〜17:00（仕事の時間内ですので参加費は無料です）\n・場所：本社2階 第1会議室\n・対象：自転車で通勤している社員（それ以外の人も参加OKです！）\n・持ち物：筆記用具、社員証\n※ 参加した人には、夜道に便利な自転車のライトをプレゼントします！',
    passageEn: 'Kelas Keselamatan Lalu Lintas untuk Karyawan Asing: Belakangan kecelakaan sepeda di sekitar stasiun meningkat. Kami adakan kelas aturan lalu lintas Jepang. Waktu: Rabu 12 Juli 16.00–17.00 (di jam kerja & gratis). Tempat: Ruang Rapat 1 Lt. 2 Kantor Pusat. Sasaran: Karyawan pengguna sepeda (karyawan lain juga boleh ikut!). Bawaan: alat tulis, kartu ID karyawan. *Peserta mendapat hadiah lampu sepeda!',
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
    passageTitle: 'さくらマンション 駐輪場（ちゅうりんじょう）の利用ルール',
    passageJp: 'いつも駐輪場をきれいに使っていただき、ありがとうございます。\n・このマンションに自転車を止めたい方は、必ず管理事務所で「駐輪シール（1枚500円・1年間有効）」を買って、自転車の後ろの見やすい場所に貼ってください。\n・シールが貼っていない自転車は、注意の紙を貼ったあと、一週間後に撤去（てっきょ＝別の場所へ運ぶこと）します。\n・なお、引っ越しや買い替えで不要になったときは、管理事務所に連絡してください。',
    passageEn: 'Aturan Parkir Sepeda Apartemen Sakura: Yang ingin memarkir sepeda di sini wajib membeli "stiker parkir" (500 yen/lembar, berlaku 1 tahun) di kantor pengelola dan menempelkannya di tempat yang mudah terlihat di bagian belakang sepeda. Sepeda tanpa stiker akan ditempeli kertas peringatan lalu dipindahkan setelah 1 minggu. Jika pindah atau ganti sepeda, hubungi kantor pengelola.',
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
    passageTitle: 'メール：アルバイト面接の日時について',
    passageJp: '差出人：カフェ「さくら」田中 <tanaka@cafe-sakura.jp>\n件名：アルバイト面接のご案内\n\nラニ様\nこのたびはカフェ「さくら」のアルバイトにご応募いただき、ありがとうございます。店長の田中です。\n下記の通り面接を行いたいと思いますので、5分前までにお店へお越しください。\n・日時：8月3日（木）午後2:00〜2:30\n・持ち物：履歴書（写真付き）、筆記用具（ペンなど）、在留カード\n※ もしご都合が悪い場合は、前日の夕方6時までにこのメールへご返信ください。',
    passageEn: 'Dari: Tanaka (Cafe Sakura). Subjek: Info Wawancara Kerja Paruh Waktu. Kepada Rani: Terima kasih telah melamar kerja paruh waktu di Cafe Sakura. Wawancara akan diadakan pada Kamis 3 Agustus pukul 14.00–14.30 (harap datang 5 menit sebelumnya). Bawaan: CV berfoto, alat tulis, dan Kartu Izin Tinggal. *Jika waktu tersebut tidak cocok, balas email ini paling lambat pukul 18.00 sehari sebelumnya.',
    stemJp: '質問：ラニさんが8月3日の午後2時に行けないとき、どうしますか。',
    options: [
      { label: '1', jp: '履歴書だけ郵便で送る。', en: 'Mengirim CV saja lewat pos.' },
      { label: '2', jp: '8月3日の午後3時に店へ行く。', en: 'Pergi ke toko pada 3 Agustus jam 3 sore.' },
      { label: '3', jp: '連絡しないで休む。', en: 'Tidak masuk tanpa memberi kabar.' },
      { label: '4', jp: '8月2日までにメールで連絡する。', en: 'Menghubungi lewat email paling lambat tanggal 2 Agustus.' },
    ],
    correctIndex: 3,
    explanation: 'Jika berhalangan, pelamar diminta membalas email paling lambat sehari sebelumnya (前日 = 2 Agustus).',
    takeaway: '前日 (ぜんじつ) = sehari sebelumnya; 当日 (とうじつ) = pada hari-H; 翌日 (よくじつ) = keesokan harinya.'
  },
  {
    id: 'jft3_q43',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca informasi tarif kereta bandara berikut dan jawab pertanyaannya.',
    passageTitle: '空港アクセス電車のご案内（東京駅 ↔ 空港第1ビル）',
    passageJp: '目的地までの予算や時間に合わせてお選びください。\n【特急スカイ号】\n・所要時間：35分（途中、大きな駅に1回だけ止まります）\n・料金：乗車券 1,200円 ＋ 特急券 800円（全席指定ですので座れます）\n【快速エアポート】\n・所要時間：55分（各駅より速く空港に着きます）\n・料金：乗車券 1,200円のみ（特急券は不要ですが、自由席です）\n※ 交通系ICカードは乗車券としてそのままお使いいただけます。',
    passageEn: 'Info Kereta Bandara (Stasiun Tokyo ↔ Bandara Terminal 1): [Limited Express Sky]: Waktu tempuh 35 menit (hanya berhenti 1x di stasiun besar). Tarif: Tiket dasar 1.200 yen + Tiket ekspres 800 yen (semua kursi reservasi). [Rapid Airport]: Waktu tempuh 55 menit. Tarif: Hanya tiket dasar 1.200 yen (tidak perlu tiket ekspres, kursi bebas). *Kartu IC transportasi bisa langsung dipakai sebagai tiket dasar.',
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
    passageJp: '地域の住民のみなさまへ\n道路の下の水道管を緊急修理するため、本日午後1時から午後5時まで水道から水が出なくなります（トイレも流せません）。\n飲み水や生活用水が必要な方は、市役所から来た給水車（きゅうすいしゃ）が午後2時にさくら公園の入り口に来ますので、水を入れるためのペットボトルやバケツ、ポリタンクなどを持ってきてください。\n一人5リットルまで無料でお渡しします。係員の指示にしたがって並んでください。',
    passageEn: 'Pemberitahuan Mati Air Darurat: Karena perbaikan darurat pipa air di bawah jalan, hari ini pukul 13.00–17.00 air keran tidak akan mengalir (toilet juga tidak bisa disiram). Yang butuh air minum atau air bersih, mobil tangki air dari balai kota tiba pukul 14.00 di pintu masuk Taman Sakura; bawalah botol PET, ember, atau jeriken untuk menampung air. Diberikan gratis maksimal 5 liter per orang.',
    stemJp: '質問：お水をもらいに行くとき、何を持っていかなければなりませんか。',
    options: [
      { label: '1', jp: '市役所の申請書', en: 'Formulir permohonan balai kota' },
      { label: '2', jp: '一人500円のお金', en: 'Uang 500 yen per orang' },
      { label: '3', jp: '水を入れるペットボトルやバケツ', en: 'Botol PET atau ember untuk menampung air' },
      { label: '4', jp: '修理の道具', en: 'Peralatan perbaikan pipa' },
    ],
    correctIndex: 2,
    explanation: 'Warga diminta membawa wadah penampung air sendiri seperti botol PET atau ember (ペットボトルやバケツ).',
    takeaway: '断水 (だんすい) = air mati; 停電 (ていでん) = listrik padam.'
  },
  {
    id: 'jft3_q45',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca papan ketentuan penukaran kupon toko berikut dan jawab pertanyaannya.',
    passageTitle: '「ABCシューズ」500円割引クーポンの使い方',
    passageJp: 'いつもご来店ありがとうございます。このクーポンで500円引きになります！\n・有効期限：9月30日（木）の閉店時間まで\n・1回のお買い物につき、2,000円（税込）以上で1枚使えます。\n・他の割引券やサービス券と一緒に使うことはできません。\n※ セール品や修理代には使えません。\n※ ネットショップでは使えませんので、必ず店頭のレジで店員にお渡しください。',
    passageEn: 'Cara Pakai Kupon Diskon 500 Yen ABC Shoes: Berlaku s/d Kamis 30 September jam tutup toko. Dapat dipakai 1 lembar untuk satu kali belanja minimal 2.000 yen (termasuk pajak). Tidak dapat digabung dengan kupon diskon lain. *Tidak berlaku untuk barang promo maupun ongkos perbaikan. *Tidak berlaku di toko online, serahkan langsung ke kasir di toko fisik.',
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
    passageTitle: '来週の日本語テストと追試について',
    passageJp: 'Bクラスのみなさんへ\n\n来週の火曜日（14日）の1時間目に、漢字と文法の小テストをします。\nテストの範囲は、テキストの第5課から第8課までです。よく復習しておいてください。\nテスト中、辞書（じしょ）やスマホを見てはいけませんが、鉛筆と消しゴムは机の上に出していいです。\nもし当日、病気や急用でテストを受けられない場合は、木曜日の放課後に別の部屋（203教室）で受けられます。必ず前日までに私に連絡してください。 山田',
    passageEn: 'Untuk teman-teman Kelas B: Selasa depan (tgl 14) jam pertama akan ada kuis kanji dan tata bahasa. Cakupan tes dari Bab 5 sampai Bab 8 buku teks, jadi pelajari ulang baik-baik. Selama tes dilarang melihat kamus atau ponsel, tetapi pensil dan penghapus boleh dikeluarkan di meja. Jika pada hari-H berhalangan karena sakit atau urusan mendadak, tes susulan bisa diikuti hari Kamis sepulang sekolah di ruang lain (Ruang 203). Wajib kabari saya paling lambat sehari sebelumnya. Yamada.',
    stemJp: '質問：テストの日に風邪で休んでしまったら、どうなりますか。',
    options: [
      { label: '1', jp: '第1課から第4課だけ勉強すればいい。', en: 'Cukup belajar Bab 1 sampai Bab 4.' },
      { label: '2', jp: 'もうテストを受けることができない。', en: 'Tidak bisa mengikuti tes lagi.' },
      { label: '3', jp: 'スマホを見ながら家でテストを受ける。', en: 'Mengerjakan tes di rumah sambil melihat ponsel.' },
      { label: '4', jp: '木曜日に別の部屋でテストを受けられる。', en: 'Bisa mengikuti tes susulan di ruangan lain pada hari Kamis.' },
    ],
    correctIndex: 3,
    explanation: 'Jika berhalangan saat hari tes karena sakit, siswa bisa mengikuti tes susulan pada hari Kamis (木曜日) di ruangan lain (203教室).',
    takeaway: '範囲 (はんい) berarti cakupan materi ujian.'
  },
  {
    id: 'jft3_q47',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Baca kartu panduan pengiriman ulang kurir berikut dan jawab pertanyaannya.',
    passageTitle: '不在票：再配達（さいはいたつ）のお申し込み方法',
    passageJp: 'ご不在でしたので、お荷物を持ち帰りました。もう一度お届けしますので、ご希望の時間帯を選んでお申し込みください。\n① 午前中（8:00〜12:00） ／ ② 14:00〜16:00 ／ ③ 16:00〜18:00 ／ ④ 19:00〜21:00\n【受付方法】スマートフォン（QRコード）または自動電話受付（0120-00-2222）\n※ 当日の再配達を希望される場合は、夕方5時（17:00）までにお申し込みください。5時を過ぎると翌日になります。\n※ 保管期限（7日間）を過ぎると、荷物はお送り主へ戻りますのでご注意ください。',
    passageEn: 'Slip Pemberitahuan Kurir: Anda tidak di rumah sehingga paket kami bawa kembali. Pilih jam pengiriman ulang: (1) Pagi 08–12, (2) 14–16, (3) 16–18, (4) 19–21. Cara daftar: Smartphone (QR code) atau telepon otomatis. *Jika ingin pengiriman ulang di hari yang sama, ajukan paling lambat pukul 5 sore (17.00); lewat jam 5 dikirim besok. *Jika lewat batas simpan (7 hari), paket dikembalikan ke pengirim.',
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
    passageTitle: 'さくら駅 コインロッカーのご利用案内',
    passageJp: 'お荷物を一時的にお預けいただけます（利用時間：始発〜終電まで）。\n・料金（1日につき）：小 400円 / 中 500円 / 大 700円（深夜0時を過ぎると次の日の料金が加算されます）\n・お支払い方法：現金（100円玉のみ）または交通系ICカード（Suica・PASMOなど）\n※ 鍵をなくした場合は、鍵の交換代として3,000円かかります。\n※ 安全のため、荷物は最大3日間まで預けられます。4日以上経つと係員が回収します。',
    passageEn: 'Panduan Loker Koin Stasiun Sakura (jam buka: kereta pertama s/d terakhir): Tarif per hari: Kecil 400 yen / Sedang 500 yen / Besar 700 yen (lewat tengah malam 00.00 dihitung hari berikutnya). Pembayaran: Tunai (hanya koin 100 yen) atau kartu IC transportasi. *Jika menghilangkan kunci, biaya ganti kunci 3.000 yen. *Maksimal penitipan 3 hari.',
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
    promptInstruction: 'Baca papan informasi kafe berikut dan jawab pertanyaannya.',
    passageTitle: 'カフェ「ひまわり」フリーWi-Fi・電源のご案内',
    passageJp: 'ご来店ありがとうございます。店内で無料のWi-Fiをご利用いただけます（パスワードはレシートの下に書いてあります）。\n・1回の接続時間：60分まで（切れたら何回でも再接続できます）\n・コンセント（電源）のある席：窓側のカウンター席のみ（全8席）。真ん中のテーブル席と外のテラス席にはありません。\n※ パソコン作業はOKですが、オンライン会議や大きな声での通話は、他の客様のご迷惑になりますのでご遠慮ください。',
    passageEn: 'Selamat datang di Cafe Himawari! Wi-Fi gratis tersedia (kata sandi tertera di bagian bawah struk). Durasi 1 kali koneksi: maks 60 menit (bisa sambung ulang berapa kali pun). Kursi dengan stopkontak: hanya kursi konter sisi jendela (8 kursi); tidak ada di meja tengah maupun teras luar. *Kerja pakai laptop boleh, namun hindari rapat online atau telepon suara keras karena mengganggu pelanggan lain.',
    stemJp: '質問：このカフェでパソコンの充電（コンセント）を使いながら勉強したいとき、どこに座ればいいですか。',
    options: [
      { label: '1', jp: 'どの席でもコンセントがある', en: 'Semua kursi ada colokan' },
      { label: '2', jp: '店の真ん中のテーブル席', en: 'Meja di tengah ruangan' },
      { label: '3', jp: '窓側のカウンター席', en: 'Kursi konter di sisi jendela' },
      { label: '4', jp: '外のテラス席', en: 'Kursi teras di luar' },
    ],
    correctIndex: 2,
    explanation: 'Colokan listrik (コンセント) hanya tersedia di kursi konter sisi jendela (窓側のカウンター席のみ).',
    takeaway: 'コンセント di Jepang berarti stopkontak listrik (bukan consent).'
  },
  {
    id: 'jft3_q50',
    section: 'Reading Comprehension',
    questionType: 'reading-passage',
    promptInstruction: 'Cari informasi pada jadwal pemeriksaan kesehatan berikut untuk menjawab pertanyaan.',
    passageTitle: '定期健康診断（けんこうしんだん）のお知らせ',
    passageJp: '社員のみなさまへ：年に一度の健康診断を行います。部署（ぶしょ）によって日が違いますのでご注意ください。\n・製造部（せいぞうぶ）：9月10日（火）9:00〜11:30\n・営業部（えいぎょうぶ）：9月11日（水）9:00〜11:30\n場所：会社3階 大会議室（当日は動きやすいTシャツなどを着てください）\n※ 正しい検査結果が出ないため、前日の夜9時以降は、水以外の飲み物（コーヒー・牛乳・お酒）や食べ物を一切とらないでください。\n※ 当日の朝、おしっこの検査がありますのでご注意ください。',
    passageEn: 'Jadwal Medical Checkup Tahunan (beda departemen beda tanggal): Bag. Produksi Sel 10 Sept 09.00–11.30 | Bag. Penjualan Rab 11 Sept 09.00–11.30 di Ruang Rapat Besar Lt. 3. *Agar hasil akurat, setelah jam 9 malam sebelumnya jangan makan atau minum apa pun selain air putih (dilarang kopi, susu, alkohol). *Pagi hari-H ada tes urin.',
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
