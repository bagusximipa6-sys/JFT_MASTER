import { GrammarItem } from '../types/study';

export const GRAMMAR_EXTRA: GrammarItem[] = [
  {
    id: 'g_15',
    pattern: '〜は / 〜が (あります・います)',
    title: 'Topik vs Subjek & Keberadaan (Ada)',
    category: 'Particles & Basics',
    level: 'A1',
    formation: 'Topik + は / Subjek + が + あります (benda mati) atau います (makhluk hidup)',
    explanation: 'は menandai topik utama kalimat ("Adapun X..."), sedangkan が menandai informasi baru, kemampuan, kesukaan, atau keberadaan dengan あります (benda/tempat) dan います (orang/hewan).',
    contextNote: 'Jangan memakai います untuk tumbuhan, mobil, atau ruangan, dan jangan memakai あります untuk anggota keluarga atau hewan peliharaan (kecuali jadwal acara seperti 会議があります).',
    examples: [
      {
        jp: '駅の前に大きい銀行があります。',
        reading: 'えきの まえに おおきい ぎんこうが あります。',
        en: 'Di depan stasiun ada bank besar.',
        scenario: 'Memberi petunjuk arah'
      },
      {
        jp: '事務所の中に田中さんがいますか。',
        reading: 'じむしょの なかに たなかさんが いますか。',
        en: 'Apakah Pak Tanaka ada di dalam kantor?',
        scenario: 'Pengecekan di tempat kerja'
      }
    ],
    exercises: [
      {
        id: 'ge_15a',
        grammarId: 'g_15',
        promptBefore: '受付のところに店員',
        promptAfter: 'いますよ。',
        promptReading: 'うけつけの ところに てんいん [ ___ ] いますよ。',
        promptEn: 'Ada petugas toko di bagian resepsionis, lho.',
        options: ['が', 'を', 'で', 'へ'],
        correctIndex: 0,
        explanation: 'Kata kerja keberadaan (います / あります) menandai orang atau benda yang ada dengan partikel が.'
      },
      {
        id: 'ge_15b',
        grammarId: 'g_15',
        promptBefore: '部屋の中に冷蔵庫とエアコンが',
        promptAfter: '。',
        promptReading: 'へやの なかに れいぞうこと エアコンが [ ___ ]。',
        promptEn: 'Di dalam kamar ada kulkas dan AC.',
        options: ['あります', 'います', 'します', 'なります'],
        correctIndex: 0,
        explanation: 'Peralatan elektronik atau benda mati (kulkas, AC) selalu memakai あります.'
      }
    ]
  },
  {
    id: 'g_16',
    pattern: '〜を / 〜で / 〜に / 〜へ',
    title: 'Objek Tindakan, Tempat Aktivitas & Partikel Tujuan',
    category: 'Particles & Basics',
    level: 'A1',
    formation: 'Objek + を / Tempat Aksi atau Alat + で / Waktu Spesifik atau Tujuan + に・へ',
    explanation: 'Membedakan tempat terjadinya aktivitas (で), alat/bahasa yang digunakan (で), objek yang dikenai tindakan (を), serta tujuan atau titik waktu spesifik (に / へ).',
    contextNote: 'Jebakan klasik JFT: keberadaan diam memakai に (部屋にいます = ada di kamar), sedangkan aktivitas/acara memakai で (食堂で食べます = makan di kantin).',
    examples: [
      {
        jp: '毎朝、バスで工場へ通っています。',
        reading: 'まいあさ、バスで こうじょうへ かよっています。',
        en: 'Setiap pagi saya berangkat ke pabrik naik bus.',
        scenario: 'Perjalanan kerja'
      },
      {
        jp: '休憩室でお弁当を食べました。',
        reading: 'きゅうけいしつで おべんとうを たべました。',
        en: 'Saya makan bekal di ruang istirahat.',
        scenario: 'Istirahat siang'
      }
    ],
    exercises: [
      {
        id: 'ge_16a',
        grammarId: 'g_16',
        promptBefore: '日本語の教室',
        promptAfter: '漢字のテストを受けました。',
        promptReading: 'にほんごの きょうしつ [ ___ ] かんじの テストを うけました。',
        promptEn: 'Saya mengikuti ujian kanji di kelas bahasa Jepang.',
        options: ['で', 'に', 'へ', 'を'],
        correctIndex: 0,
        explanation: 'Mengikuti ujian adalah aktivitas aktif di suatu tempat, jadi tempatnya memakai で.'
      },
      {
        id: 'ge_16b',
        grammarId: 'g_16',
        promptBefore: '来週の月曜日',
        promptAfter: '新しい人が来ます。',
        promptReading: 'らいしゅうの げつようび [ ___ ] あたらしい ひとが きます。',
        promptEn: 'Hari Senin minggu depan akan datang orang baru.',
        options: ['に', 'で', 'を', 'から'],
        correctIndex: 0,
        explanation: 'Nama hari dan waktu spesifik memakai に (sedangkan 今日・明日・来週 saja tidak memakai に).'
      }
    ]
  },
  {
    id: 'g_17',
    pattern: '〜から〜まで / 〜までに',
    title: 'Rentang Durasi vs Tenggat Waktu (Dari–Sampai vs Paling Lambat)',
    category: 'Particles & Basics',
    level: 'A1',
    formation: 'Awal + から + Akhir + まで (berkelanjutan) / Batas Waktu + までに (selesai sebelum)',
    explanation: 'から〜まで menjelaskan rentang waktu atau jarak yang terus berlangsung ("dari A sampai B"), sedangkan までに menetapkan tenggat batas akhir agar tindakan selesai ("paling lambat B").',
    contextNote: 'Sangat sering diujikan di memo kerja & bacaan JFT! "Kumpulkan paling lambat pukul 5" HARUS 五時までに出す (bukan まで).',
    examples: [
      {
        jp: 'この銀行は午前九時から午後三時まで開いています。',
        reading: 'この ぎんこうは ごぜん くじから ごご さんじまで あいています。',
        en: 'Bank ini buka dari pukul 9 pagi sampai pukul 3 sore.',
        scenario: 'Papan jam operasional'
      },
      {
        jp: 'レポートは来週の水曜日までに提出してください。',
        reading: 'レポートは らいしゅうの すいようびまでに ていしゅつして ください。',
        en: 'Harap kumpulkan laporan paling lambat hari Rabu minggu depan.',
        scenario: 'Instruksi tenggat waktu'
      }
    ],
    exercises: [
      {
        id: 'ge_17a',
        grammarId: 'g_17',
        promptBefore: '燃えるゴミは朝八時',
        promptAfter: '出してください。',
        promptReading: 'もえるゴミは あさ はちじ [ ___ ] だして ください。',
        promptEn: 'Harap keluarkan sampah yang bisa dibakar paling lambat pukul 8 pagi.',
        options: ['までに', 'まで', 'から', 'ごろ'],
        correctIndex: 0,
        explanation: 'Membuang sampah adalah tindakan satu kali dengan batas waktu, jadi memakai までに ("paling lambat pukul 8").'
      },
      {
        id: 'ge_17b',
        grammarId: 'g_17',
        promptBefore: '昼休みは十二時',
        promptAfter: '一時までです。',
        promptReading: 'ひるやすみは じゅうにじ [ ___ ] いちじまでです。',
        promptEn: 'Istirahat siang dari pukul 12 sampai pukul 1.',
        options: ['から', 'まで', 'までに', 'より'],
        correctIndex: 0,
        explanation: 'Titik awal berpasangan dengan まで menggunakan から (12時から1時まで).'
      }
    ]
  },
  {
    id: 'g_18',
    pattern: '〜ています',
    title: 'Sedang Berlangsung, Kebiasaan, atau Keadaan',
    category: 'Time & Sequence',
    level: 'A1',
    formation: 'Kata Kerja bentuk-て + います (negatif: 〜ていません)',
    explanation: 'Mencakup tiga fungsi penting A1–A2: (1) tindakan yang sedang berlangsung ("sedang makan"), (2) kebiasaan atau pekerjaan ("bekerja di..."), dan (3) keadaan yang berlanjut ("sudah menikah", "tinggal di", "tahu").',
    contextNote: 'Ingat bahwa 住む (tinggal), 働く (bekerja), 持つ (punya), 知る (tahu), 結婚する (menikah), serta 着る/はく/かける (sedang mengenakan) WAJIB memakai 〜ています untuk keadaan saat ini.',
    examples: [
      {
        jp: '今、東京の食品工場で働いています。',
        reading: 'いま、とうきょうの しょくひん こうじょうで はたらいています。',
        en: 'Saat ini saya bekerja di pabrik makanan di Tokyo.',
        scenario: 'Perkenalan diri'
      },
      {
        jp: '店長は今、電話で話しています。',
        reading: 'てんちょうは いま、でんわで はなしています。',
        en: 'Manajer toko sekarang sedang berbicara di telepon.',
        scenario: 'Status di tempat kerja'
      }
    ],
    exercises: [
      {
        id: 'ge_18a',
        grammarId: 'g_18',
        promptBefore: '私は青い作業服を',
        promptAfter: '。',
        promptReading: 'わたしは あおい さぎょうふくを [ ___ ]。',
        promptEn: 'Saya sedang mengenakan seragam kerja berwarna biru.',
        options: ['着ています', '着ます', '着ました', '着たいです'],
        correctIndex: 0,
        explanation: 'Menjelaskan pakaian yang sedang dipakai sekarang menggunakan bentuk-て + います: 着ています.'
      },
      {
        id: 'ge_18b',
        grammarId: 'g_18',
        promptBefore: '田中さんの電話番号を',
        promptAfter: 'か。— いいえ、知りません。',
        promptReading: 'たなかさんの でんわばんごうを [ ___ ] か。— いいえ、しりません。',
        promptEn: 'Apakah Anda tahu nomor telepon Pak Tanaka? — Tidak, saya tidak tahu.',
        options: ['知っています', '知ります', '知りました', '知っていました'],
        correctIndex: 0,
        explanation: 'Menanyakan "Apakah tahu?" memakai 知っていますか (sedangkan jawaban negatif memakai 知りません).'
      }
    ]
  },
  {
    id: 'g_19',
    pattern: '〜たいです / 〜てほしいです',
    title: 'Keinginan Pribadi vs Berharap Orang Lain Melakukan',
    category: 'Requests & Offers',
    level: 'A1',
    formation: 'Kata Kerja akar-ます + たいです (keinginan sendiri) / Kata Kerja bentuk-て + ほしいです (harapan ke orang lain)',
    explanation: 'Gunakan 〜たいです untuk menyatakan apa yang INGIN Anda lakukan (berkonjugasi seperti Kata Sifat-い: 〜たくないです, 〜たかったです). Gunakan 〜てほしいです saat berharap orang lain melakukan sesuatu.',
    contextNote: 'Jangan langsung memakai 〜たいです untuk keinginan orang ketiga; gunakan 〜たがっています atau 〜たいと言っていました.',
    examples: [
      {
        jp: '休みの日に京都へ旅行に行きたいです。',
        reading: 'やすみの ひに きょうとへ りょこうに いきたいです。',
        en: 'Pada hari libur saya ingin pergi berwisata ke Kyoto.',
        scenario: 'Berbagi rencana akhir pekan'
      },
      {
        jp: '遅れるときは、必ず電話で連絡してほしいです。',
        reading: 'おくれる ときは、かならず でんわで れんらくして ほしいです。',
        en: 'Saat akan terlambat, saya ingin kamu pasti menghubungi lewat telepon.',
        scenario: 'Arahan atasan'
      }
    ],
    exercises: [
      {
        id: 'ge_19a',
        grammarId: 'g_19',
        promptBefore: '疲れたので、今日は早く家に',
        promptAfter: '。',
        promptReading: 'つかれたので、きょうは はやく いえに [ ___ ]。',
        promptEn: 'Karena lelah, hari ini saya ingin cepat pulang ke rumah.',
        options: ['帰りたいです', '帰るたいです', '帰ってたいです', '帰してほしいです'],
        correctIndex: 0,
        explanation: '帰ります -> akar-ます 帰り + たいです = 帰りたいです ("ingin pulang").'
      },
      {
        id: 'ge_19b',
        grammarId: 'g_19',
        promptBefore: '日本の温泉に一度',
        promptAfter: 'と思っています。',
        promptReading: 'にほんの おんせんに いちど [ ___ ] と おもっています。',
        promptEn: 'Saya berpikir ingin sekali mencoba berendam di pemandian air panas Jepang.',
        options: ['入ってみたい', '入ってみるたい', '入りほしい', '入ってほしい'],
        correctIndex: 0,
        explanation: 'Gabungkan 〜てみる (mencoba) + たい -> 入ってみたい ("ingin mencoba masuk").'
      }
    ]
  },
  {
    id: 'g_20',
    pattern: '〜てください / 〜ないでください',
    title: 'Permintaan Sopan & Larangan Halus (Tolong / Tolong jangan)',
    category: 'Requests & Offers',
    level: 'A1',
    formation: 'Kata Kerja bentuk-て + ください ("Tolong lakukan") / Kata Kerja bentuk-ない + でください ("Tolong jangan")',
    explanation: 'Cara sopan standar untuk meminta seseorang melakukan atau tidak melakukan suatu tindakan pada rambu, petunjuk, dan percakapan sehari-hari.',
    contextNote: 'Perhatikan bahwa 〜ないでください terdengar lebih halus daripada 〜てはいけません untuk imbauan ramah atau peringatan keselamatan di poster.',
    examples: [
      {
        jp: 'この紙に名前と電話番号を書いてください。',
        reading: 'この かみに なまえと でんわばんごうを かいて ください。',
        en: 'Tolong tulis nama dan nomor telepon Anda di kertas ini.',
        scenario: 'Mengisi formulir'
      },
      {
        jp: '機械が動いている間は、絶対に触らないでください。',
        reading: 'きかいが うごいている あいだは、ぜったいに さわらないで ください。',
        en: 'Selama mesin sedang beroperasi, tolong jangan disentuh sama sekali.',
        scenario: 'Pengarahan keselamatan pabrik'
      }
    ],
    exercises: [
      {
        id: 'ge_20a',
        grammarId: 'g_20',
        promptBefore: 'まだ熱いので、すぐ',
        promptAfter: '。少し冷ましてから飲んでください。',
        promptReading: 'まだ あついので、すぐ [ ___ ]。すこし さましてから のんで ください。',
        promptEn: 'Karena masih panas, tolong jangan langsung diminum. Minumlah setelah agak dingin.',
        options: ['飲まないでください', '飲まなくていいです', '飲んでください', '飲むないでください'],
        correctIndex: 0,
        explanation: 'Permintaan larangan sopan memakai bentuk-ない (飲まない) + でください.'
      },
      {
        id: 'ge_20b',
        grammarId: 'g_20',
        promptBefore: 'すみません、この漢字の読み方を',
        promptAfter: '。',
        promptReading: 'すみません、この かんじの よみかたを [ ___ ]。',
        promptEn: 'Permisi, tolong ajari saya cara membaca kanji ini.',
        options: ['教えてください', '教えないでください', '教えておきます', '教えたことがあります'],
        correctIndex: 0,
        explanation: '教える (Kelompok 2) -> bentuk-て 教えて + ください.'
      }
    ]
  },
  {
    id: 'g_21',
    pattern: '〜ましょう / 〜ませんか',
    title: 'Ajakan & Tawaran Bantuan (Ayo... / Maukah...?)',
    category: 'Requests & Offers',
    level: 'A1',
    formation: 'Kata Kerja akar-ます + ましょう(か) / Kata Kerja akar-ます + ませんか',
    explanation: '〜ませんか mengajak dengan sopan ("Maukah Anda...?"). 〜ましょう berarti "Ayo lakukan X", dan 〜ましょうか menawarkan bantuan ("Mau saya bantu...?") atau mengusulkan ide.',
    contextNote: 'Saat menolak ajakan 〜ませんか dalam bahasa Jepang, hindari menjawab 「いいえ」 secara langsung; katakan 「すみません、その日はちょっと用事があって…」.',
    examples: [
      {
        jp: '週末、一緒に晩ご飯を食べに行きませんか。',
        reading: 'しゅうまつ、いっしょに ばんごはんを たべに いきませんか。',
        en: 'Akhir pekan ini, maukah pergi makan malam bersama?',
        scenario: 'Mengajak rekan kerja'
      },
      {
        jp: '荷物が重そうですね。私が持ちましょうか。',
        reading: 'にもつが おもそうですね。わたしが もちましょうか。',
        en: 'Barang bawaannya kelihatan berat, ya. Mau saya bawakan?',
        scenario: 'Menawarkan bantuan'
      }
    ],
    exercises: [
      {
        id: 'ge_21a',
        grammarId: 'g_21',
        promptBefore: 'A「駅まで道が分かりませんか。地図を',
        promptAfter: '。」 B「ありがとうございます。」',
        promptReading: 'A「えきまで みちが わかりませんか。ちずを [ ___ ]。」 B「ありがとう ございます。」',
        promptEn: 'A: "Belum tahu jalan ke stasiun? Mau saya gambarkan petanya?" B: "Terima kasih."',
        options: ['書きましょうか', '書きませんか', '書かないでください', '書きたいですか'],
        correctIndex: 0,
        explanation: 'Menawarkan diri melakukan sesuatu untuk orang lain memakai 〜ましょうか ("Mau saya...?").'
      },
      {
        id: 'ge_21b',
        grammarId: 'g_21',
        promptBefore: '十二時になりましたね。そろそろ昼ご飯を',
        promptAfter: '。',
        promptReading: 'じゅうにじに なりましたね。そろそろ ひるごはんを [ ___ ]。',
        promptEn: 'Sudah pukul 12, ya. Ayo kita segera makan siang.',
        options: ['食べましょう', '食べませんでした', '食べてはいけません', '食べなくてもいいです'],
        correctIndex: 0,
        explanation: 'Mengusulkan tindakan bersama saat itu juga memakai 〜ましょう ("Ayo makan").'
      }
    ]
  },
  {
    id: 'g_22',
    pattern: '〜ことができます / 可能形',
    title: 'Kemampuan & Kemungkinan (Bisa / Dapat)',
    category: 'Experience & Ability',
    level: 'A1',
    formation: 'Kata Kerja bentuk kamus + ことができます (atau Bentuk Potensial: 〜られる / 〜える / できる)',
    explanation: 'Menyatakan kemampuan pribadi ("Saya bisa berbahasa Jepang") atau kemungkinan berdasarkan situasi ("Di sini bisa membayar dengan kartu").',
    contextNote: 'Ingat bahwa bentuk potensial memakai partikel が (bukan を) untuk objeknya: 日本語が話せます / 漢字を読むことができます.',
    examples: [
      {
        jp: 'この自動販売機はクレジットカードを使うことができます。',
        reading: 'この じどうはんばいきは クレジットカードを つかう ことが できます。',
        en: 'Anda bisa menggunakan kartu kredit di mesin penjual otomatis ini.',
        scenario: 'Menggunakan fasilitas'
      },
      {
        jp: '私は車の運転ができますが、日本の免許はまだ持っていません。',
        reading: 'わたしは くるまの うんてんが できますが、にほんの めんきょは まだ もっていません。',
        en: 'Saya bisa menyetir mobil, tetapi belum memiliki SIM Jepang.',
        scenario: 'Wawancara kerja'
      }
    ],
    exercises: [
      {
        id: 'ge_22a',
        grammarId: 'g_22',
        promptBefore: 'コンビニのコピー機で住民票を',
        promptAfter: '。',
        promptReading: 'コンビニの コピーきで じゅうみんひょうを [ ___ ]。',
        promptEn: 'Anda bisa mencetak surat keterangan domisili di mesin fotokopi minimarket.',
        options: ['印刷することができます', '印刷したことがあります', '印刷してしまいます', '印刷してみます'],
        correctIndex: 0,
        explanation: 'Bentuk kamus (印刷する) + ことができます menyatakan kemungkinan/kemampuan.'
      },
      {
        id: 'ge_22b',
        grammarId: 'g_22',
        promptBefore: 'ひらがなとカタカナは全部',
        promptAfter: '。',
        promptReading: 'ひらがなと カタカナは ぜんぶ [ ___ ]。',
        promptEn: 'Saya bisa membaca seluruh huruf hiragana dan katakana.',
        options: ['読めます', '読みます', '読まれます', '読ませます'],
        correctIndex: 0,
        explanation: 'Bentuk potensial dari 読む (Kelompok 1) mengubah -mu menjadi -me + ます -> 読めます ("bisa membaca").'
      }
    ]
  },
  {
    id: 'g_23',
    pattern: '〜てから / 〜前に',
    title: 'Urutan Kejadian (Setelah A, lalu B / Sebelum B, lakukan A)',
    category: 'Time & Sequence',
    level: 'A1',
    formation: 'KK1 bentuk-て + から、KK2 / KK2 bentuk kamus (atau Kata Benda + の) + 前に、KK1',
    explanation: 'Menentukan urutan jelas antara dua peristiwa. 〜てから berarti "setelah menyelesaikan A, lakukan B". 〜前に berarti "sebelum melakukan B, lakukan A".',
    contextNote: 'Hati-hati! 前に SELALU menempel pada bentuk KAMUS walaupun seluruh kalimatnya berbentuk lampau: 寝る前に歯を磨きました ("Sebelum tidur, saya menggosok gigi").',
    examples: [
      {
        jp: '工場に入る前に、必ず手を洗って消毒します。',
        reading: 'こうじょうに はいる まえに、かならず てを あらって しょうどくします。',
        en: 'Sebelum masuk pabrik, kami selalu mencuci dan mensterilkan tangan.',
        scenario: 'Aturan kebersihan'
      },
      {
        jp: '薬を飲んでから、少し休んだほうがいいですよ。',
        reading: 'くすりを のんでから、すこし やすんだ ほうが いいですよ。',
        en: 'Setelah minum obat, sebaiknya Anda beristirahat sebentar.',
        scenario: 'Saran kesehatan'
      }
    ],
    exercises: [
      {
        id: 'ge_23a',
        grammarId: 'g_23',
        promptBefore: '昨日、家へ',
        promptAfter: '、すぐ晩ご飯を作りました。',
        promptReading: 'きのう、いえへ [ ___ ]、すぐ ばんごはんを つくりました。',
        promptEn: 'Kemarin, setelah pulang ke rumah, saya langsung memasak makan malam.',
        options: ['帰ってから', '帰る前に', '帰りながら', '帰ったのに'],
        correctIndex: 0,
        explanation: 'Pulang ke rumah terjadi lebih dulu, lalu memasak: bentuk-て + から = 帰ってから.'
      },
      {
        id: 'ge_23b',
        grammarId: 'g_23',
        promptBefore: '日本へ',
        promptAfter: '、六か月間日本語を勉強しました。',
        promptReading: 'にほんへ [ ___ ]、ろっかげつかん にほんごを べんきょうしました。',
        promptEn: 'Sebelum datang ke Jepang, saya belajar bahasa Jepang selama enam bulan.',
        options: ['来る前に', '来た前に', '来てから', '来て前に'],
        correctIndex: 0,
        explanation: '〜前に selalu mengikuti bentuk kamus biasa (来る), tidak pernah bentuk lampau!'
      }
    ]
  },
  {
    id: 'g_24',
    pattern: '〜とき',
    title: 'Saat / Ketika (Perbedaan KK Kini vs Lampau)',
    category: 'Time & Sequence',
    level: 'A2',
    formation: 'KK bentuk biasa / KS-い / KS-な + な / Kata Benda + の + とき',
    explanation: 'Menghubungkan klausa waktu ("ketika..."). Pada kata kerja: bentuk kamus + とき berarti SEBELUM atau DALAM PERJALANAN menuju aksi; bentuk-た + とき berarti SETELAH tiba/selesai.',
    contextNote: 'Pembedaan klasik JFT: 「日本へ来るとき、飛行機の中で寝ました」 (saat dalam penerbangan menuju Jepang) vs 「日本へ来たとき、空港で写真を撮りました」 (setelah tiba di Jepang).',
    examples: [
      {
        jp: '部屋を出るとき、電気とエアコンを消してください。',
        reading: 'へやを でるとき、でんきと エアコンを けして ください。',
        en: 'Saat hendak keluar kamar, tolong matikan lampu dan AC.',
        scenario: 'Aturan hemat energi'
      },
      {
        jp: '国へ帰ったとき、友達に会うつもりです。',
        reading: 'くにへ かえった とき、ともだちに あう つもりです。',
        en: 'Ketika sudah pulang ke negara asal, saya berencana menemui teman-teman.',
        scenario: 'Rencana liburan mendatang'
      }
    ],
    exercises: [
      {
        id: 'ge_24a',
        grammarId: 'g_24',
        promptBefore: '暇',
        promptAfter: '、よく音楽を聞いたり、ゲームをしたりします。',
        promptReading: 'ひま [ ___ ]、よく おんがくを きいたり、ゲームを したりします。',
        promptEn: 'Saat senggang, saya sering mendengarkan musik, bermain gim, dan sebagainya.',
        options: ['なとき', 'のとき', 'とき', 'だとき'],
        correctIndex: 0,
        explanation: '暇 adalah Kata Sifat-な, sehingga membutuhkan な sebelum とき: 暇なとき.'
      },
      {
        id: 'ge_24b',
        grammarId: 'g_24',
        promptBefore: '道が',
        promptAfter: '、交番の警察官に聞いてみましょう。',
        promptReading: 'みちが [ ___ ]、こうばんの けいさつかんに きいてみましょう。',
        promptEn: 'Ketika tidak tahu jalan, mari coba tanya kepada petugas di pos polisi.',
        options: ['わからないとき', 'わかってとき', 'わからなかったのとき', 'わからないなとき'],
        correctIndex: 0,
        explanation: 'Kata kerja bentuk biasa negatif (わからない) langsung menempel pada とき.'
      }
    ]
  },
  {
    id: 'g_25',
    pattern: '〜たら / 〜と',
    title: 'Pengandaian & Syarat (Kalau / Jika X terjadi)',
    category: 'Reasons & Conditions',
    level: 'A2',
    formation: 'Kata Kerja bentuk-た + ら (〜たら) / Kata Kerja bentuk kamus + と',
    explanation: '〜たら menyatakan "jika/setelah X terpenuhi, maka Y" (bisa diikuti perintah, permintaan, atau ajakan!). 〜と menyatakan hasil otomatis/alami atau petunjuk rute ("belok kanan nanti akan terlihat...").',
    contextNote: 'Aturan penting: JANGAN PERNAH mengikuti 〜と dengan permintaan/perintah seperti 〜てください atau 〜ましょう! Untuk arah + permintaan, gunakan 〜たら.',
    examples: [
      {
        jp: '駅に着いたら、電話をかけてください。',
        reading: 'えきに ついたら、でんわを かけて ください。',
        en: 'Kalau sudah sampai di stasiun, tolong telepon saya.',
        scenario: 'Janji bertemu'
      },
      {
        jp: 'このボタンを押すと、お釣りが出ます。',
        reading: 'この ボタンを おすと、おつりが でます。',
        en: 'Kalau menekan tombol ini, uang kembaliannya akan keluar.',
        scenario: 'Memakai mesin tiket'
      }
    ],
    exercises: [
      {
        id: 'ge_25a',
        grammarId: 'g_25',
        promptBefore: '仕事が',
        promptAfter: '、一緒にスーパーへ行きませんか。',
        promptReading: 'しごとが [ ___ ]、いっしょに スーパーへ いきませんか。',
        promptEn: 'Setelah pekerjaan selesai, maukah pergi ke supermarket bersama?',
        options: ['終わったら', '終わると', '終わるなら', '終わったり'],
        correctIndex: 0,
        explanation: 'Karena klausa kedua berupa ajakan (〜ませんか), gunakan 〜たら (終わったら), bukan 〜と.'
      },
      {
        id: 'ge_25b',
        grammarId: 'g_25',
        promptBefore: '春に',
        promptAfter: '、日本のあちこちで桜が咲きます。',
        promptReading: 'はるに [ ___ ]、にほんの あちこちで さくらが さきます。',
        promptEn: 'Ketika musim semi tiba, bunga sakura bermekaran di berbagai tempat di Jepang.',
        options: ['なると', 'なっては', 'なっても', 'なるのに'],
        correctIndex: 0,
        explanation: 'Peristiwa alam yang pasti terjadi memakai bentuk kamus + と (春になると).'
      }
    ]
  },
  {
    id: 'g_26',
    pattern: '〜のに / 〜ても',
    title: 'Pertentangan & Konsesi (Padahal vs Walaupun/Meskipun)',
    category: 'Reasons & Conditions',
    level: 'A2',
    formation: 'Bentuk biasa + のに (Kata Benda/KS-な memakai な + のに) / bentuk-て + も',
    explanation: '〜のに menyatakan pertentangan fakta yang tak terduga ("Padahal sudah belajar, malah tidak lulus"). 〜ても berarti "meskipun / biarpun" untuk kondisi umum atau pengandaian ("Walaupun hujan, saya tetap pergi").',
    contextNote: 'Gunakan 〜のに saat hal pertama SUDAH terjadi dan hasilnya mengecewakan/mengejutkan; gunakan 〜ても untuk arti "meskipun / sekalipun".',
    examples: [
      {
        jp: '目覚まし時計をかけたのに、起きれませんでした。',
        reading: 'めざましどけいを かけたのに、おきれませんでした。',
        en: 'Padahal sudah memasang jam weker, saya tetap tidak bisa bangun.',
        scenario: 'Terlambat bangun'
      },
      {
        jp: '雨が降っても、明日のイベントは中止になりません。',
        reading: 'あめが ふっても、あしたの イベントは ちゅうしに なりません。',
        en: 'Meskipun hujan turun, acara besok tidak akan dibatalkan.',
        scenario: 'Pengumuman acara'
      }
    ],
    exercises: [
      {
        id: 'ge_26a',
        grammarId: 'g_26',
        promptBefore: '高い薬を飲んだ',
        promptAfter: '、まだ熱が下がりません。',
        promptReading: 'たかい くすりを のんだ [ ___ ]、まだ ねつが さがりません。',
        promptEn: 'Padahal sudah minum obat mahal, demamnya masih belum turun.',
        options: ['のに', 'ので', 'から', 'ながら'],
        correctIndex: 0,
        explanation: 'Pertentangan tak terduga antara minum obat dan demam yang belum turun memakai 〜のに.'
      },
      {
        id: 'ge_26b',
        grammarId: 'g_26',
        promptBefore: '日曜日',
        promptAfter: '、このスーパーは普通に開いています。',
        promptReading: 'にちようび [ ___ ]、この スーパーは ふつうに あいています。',
        promptEn: 'Meskipun hari Minggu, supermarket ini buka seperti biasa.',
        options: ['でも', 'のに', 'ので', 'なら'],
        correctIndex: 0,
        explanation: 'Kata benda dan kata sifat-な memakai でも ("meskipun hari Minggu") untuk pola 〜ても.'
      }
    ]
  },
  {
    id: 'g_27',
    pattern: '〜より〜のほうが / 一番',
    title: 'Perbandingan & Paling (Lebih... daripada / Yang paling)',
    category: 'Comparison & Nuance',
    level: 'A1',
    formation: 'B より A のほうが + KS / Kelompok の中で + X が一番 + KS',
    explanation: 'Membandingkan dua hal ("A lebih ~ daripada B") atau menentukan pilihan teratas dalam suatu kelompok ("Di antara X, Y yang paling ~").',
    contextNote: 'Saat bertanya memilih antara dua hal, gunakan 「AとBと、どちらが〜ですか」 dan jawab 「Aのほうが〜です」.',
    examples: [
      {
        jp: 'バスより電車のほうが時間が正確で速いです。',
        reading: 'バスより でんしゃの ほうが じかんが せいかくで はやいです。',
        en: 'Dibandingkan bus, kereta lebih tepat waktu dan lebih cepat.',
        scenario: 'Membandingkan transportasi'
      },
      {
        jp: '一年の中で、秋が一番過ごしやすいと思います。',
        reading: 'いちねんの なかで、あきが いちばん すごしやすいと おもいます。',
        en: 'Dalam satu tahun, menurut saya musim gugur paling nyaman untuk dilalui.',
        scenario: 'Membicarakan cuaca'
      }
    ],
    exercises: [
      {
        id: 'ge_27a',
        grammarId: 'g_27',
        promptBefore: '電車とバスと、',
        promptAfter: 'が早いですか。— 電車のほうが早いです。',
        promptReading: 'でんしゃと バスと、[ ___ ] が はやいですか。— でんしゃの ほうが はやいです。',
        promptEn: 'Antara kereta dan bus, mana yang lebih cepat? — Kereta lebih cepat.',
        options: ['どちら', 'どれ', 'どこ', 'だれ'],
        correctIndex: 0,
        explanation: 'Membandingkan dua pilihan memakai どちら ("yang mana dari keduanya"); tiga atau lebih memakai どれ / どれが一番.'
      },
      {
        id: 'ge_27b',
        grammarId: 'g_27',
        promptBefore: '東京は私の国',
        promptAfter: '冬が寒いです。',
        promptReading: 'とうきょうは わたしの くに [ ___ ] ふゆが さむいです。',
        promptEn: 'Di Tokyo, musim dinginnya lebih dingin daripada di negara saya.',
        options: ['より', 'ほど', 'まで', 'から'],
        correctIndex: 0,
        explanation: 'Tandai pembandingnya dengan より ("daripada negara saya").'
      }
    ]
  },
  {
    id: 'g_28',
    pattern: '〜と思います / 〜でしょうか',
    title: 'Menyatakan Pendapat & Bertanya dengan Sangat Sopan',
    category: 'Comparison & Nuance',
    level: 'A2',
    formation: 'Bentuk biasa + と思います / Bentuk biasa (atau akar KB/KS-な) + でしょうか',
    explanation: '〜と思います memperhalus penilaian pribadi ("Menurut saya..."). 〜でしょうか menanyakan sesuatu dengan sangat sopan dan hati-hati ("Kira-kira apakah...?").',
    contextNote: 'Ingat bahwa Kata Benda/KS-な memakai だ sebelum と思います (misal: 明日は雨だと思います), sedangkan だ dihilangkan sebelum でしょうか (明日も雨でしょうか).',
    examples: [
      {
        jp: 'この説明書はとても分かりやすいと思います。',
        reading: 'この せつめいしょは とても わかりやすいと おもいます。',
        en: 'Menurut saya buku panduan ini sangat mudah dipahami.',
        scenario: 'Memberi tanggapan'
      },
      {
        jp: 'すみません、このバスは市役所に行きますでしょうか。',
        reading: 'すみません、この バスは しやくしょに いきますでしょうか。',
        en: 'Permisi, apakah bus ini pergi ke Balai Kota, ya?',
        scenario: 'Bertanya kepada orang asing dengan sopan'
      }
    ],
    exercises: [
      {
        id: 'ge_28a',
        grammarId: 'g_28',
        promptBefore: '日本の夏は私の国より少し',
        promptAfter: 'と思います。',
        promptReading: 'にほんの なつは わたしの くに より すこし [ ___ ] と おもいます。',
        promptEn: 'Menurut saya musim panas di Jepang sedikit lebih panas daripada di negara saya.',
        options: ['暑い', '暑いです', '暑かっただ', '暑く'],
        correctIndex: 0,
        explanation: 'Selalu gunakan BENTUK BIASA sebelum と思います (KS-い tetap 暑い, jangan 暑いですと思います!).'
      },
      {
        id: 'ge_28b',
        grammarId: 'g_28',
        promptBefore: '駅の近くは家賃が',
        promptAfter: 'と思います。',
        promptReading: 'えきの ちかくは やちんが [ ___ ] と おもいます。',
        promptEn: 'Menurut saya uang sewa di dekat stasiun kemungkinan mahal.',
        options: ['高いだろう', '高いだ', '高いく', '高いで'],
        correctIndex: 0,
        explanation: 'Baik 高い maupun 高いだろう (kemungkinan mahal) merupakan bentuk biasa yang tepat sebelum と思います.'
      }
    ]
  },
  {
    id: 'g_29',
    pattern: '〜てあげます / 〜てもらいます / 〜てくれます',
    title: 'Memberi & Menerima Bantuan (Sudut Pandang Pelaku)',
    category: 'Requests & Offers',
    level: 'A2',
    formation: 'KK bentuk-て + あげます (Saya memberi) / もらいます (Saya menerima) / くれます (Orang memberi ke saya)',
    explanation: 'Menunjukkan siapa yang memberi bantuan kepada siapa. 〜てもらいます berarti "Saya dibantu/diajari oleh X". 〜てくれます berarti "X dengan baik hati membantu saya".',
    contextNote: 'Jebakan Kaiwa JFT yang sangat sering keluar! Jangan memakai 〜てあげます langsung kepada atasan/orang asing ("Biar saya bantu" -> pakai 〜ましょうか). Saat berterima kasih atas bantuan, pakai 〜てくれてありがとう!',
    examples: [
      {
        jp: '道に迷ったとき、近所の人が駅まで案内してくれました。',
        reading: 'みちに まよった とき、きんじょの ひとが えきまで あんないして くれました。',
        en: 'Saat tersesat, tetangga dengan baik hati mengantar saya sampai stasiun.',
        scenario: 'Menceritakan pengalaman dibantu'
      },
      {
        jp: '分からない漢字を先輩に教えてもらいました。',
        reading: 'わからない かんじを せんぱいに おしえて もらいました。',
        en: 'Saya diajari kanji yang tidak saya mengerti oleh senior.',
        scenario: 'Belajar di tempat kerja'
      }
    ],
    exercises: [
      {
        id: 'ge_29a',
        grammarId: 'g_29',
        promptBefore: '店長が私に新しい作業服を',
        promptAfter: '。',
        promptReading: 'てんちょうが わたしに あたらしい さぎょうふくを [ ___ ]。',
        promptEn: 'Manajer toko memberi saya seragam kerja baru.',
        options: ['くれました', 'あげました', 'もらいました', 'さしあげました'],
        correctIndex: 0,
        explanation: 'Jika orang lain memberi sesuatu KEPADA Anda (私に), selalu gunakan くれます/くれました!'
      },
      {
        id: 'ge_29b',
        grammarId: 'g_29',
        promptBefore: '引っ越しの日、友達に荷物を',
        promptAfter: '。',
        promptReading: 'ひっこしの ひ、ともだちに にもつを [ ___ ]。',
        promptEn: 'Pada hari pindahan, saya dibantu teman membawakan barang-barang.',
        options: ['運んでもらいました', '運んであげました', '運んでくれました', '運びました'],
        correctIndex: 0,
        explanation: 'Jika pembicara menjadi subjek yang menerima bantuan DARI 友達に, gunakan 〜てもらいました.'
      }
    ]
  },
  {
    id: 'g_30',
    pattern: '〜そうです (Kabar Angin) / 〜そうです (Kelihatannya)',
    title: 'Kabar/Sumber Info ("Katanya...") vs Penampakan ("Kelihatannya...")',
    category: 'Comparison & Nuance',
    level: 'A2',
    formation: 'Bentuk biasa + そうです (Kabar) / Akar-ます KK atau Akar KS + そうです (Kelihatannya)',
    explanation: 'Dua pola JFT yang sangat sering muncul dengan akhiran sama 〜そうです! (1) Mengikuti kalimat BIASA penuh (sering dengan 〜によると): "katanya / menurut X". (2) Mengikuti AKAR kata (降りそう, 美味しそう): "kelihatannya akan / tampak enak".',
    contextNote: 'Ingat pengecualian akar kata sifat: いい (baik) menjadi よさそう (tampak baik), dan ない menjadi なさそう (tampaknya tidak ada)!',
    examples: [
      {
        jp: '天気予報によると、明日は午後から雨が降るそうです。',
        reading: 'てんきよほうに よると、あしたは ごごから あめが ふるそうです。',
        en: 'Menurut prakiraan cuaca, katanya besok akan hujan mulai siang hari.',
        scenario: 'Info prakiraan cuaca'
      },
      {
        jp: '雲が黒くなってきました。今にも雨が降りそうですね。',
        reading: 'くもが くろく なってきました。いまにも あめが ふりそうですね。',
        en: 'Awannya mulai menghitam. Kelihatannya sebentar lagi akan turun hujan, ya.',
        scenario: 'Pengamatan langsung'
      }
    ],
    exercises: [
      {
        id: 'ge_30a',
        grammarId: 'g_30',
        promptBefore: 'ニュースに',
        promptAfter: '、来月から電気代が上がるそうです。',
        promptReading: 'ニュースに [ ___ ]、らいげつから でんきだいが あがるそうです。',
        promptEn: 'Menurut berita, katanya tarif listrik akan naik mulai bulan depan.',
        options: ['よると', 'すると', 'なって', 'ついて'],
        correctIndex: 0,
        explanation: '〜によると memperkenalkan sumber informasi untuk pola kabar 〜そうです.'
      },
      {
        id: 'ge_30b',
        grammarId: 'g_30',
        promptBefore: 'その箱は大きくて、とても',
        promptAfter: 'ですね。手伝いましょうか。',
        promptReading: 'その はこは おおきくて、とても [ ___ ] ですね。てつだいましょうか。',
        promptEn: 'Kotak itu besar dan kelihatannya sangat berat, ya. Mau saya bantu?',
        options: ['重そう', '重いそう', '重くそう', '重かったそう'],
        correctIndex: 0,
        explanation: '〜そう untuk penampakan menempel pada akar kata sifat (buang い dari 重い -> 重そう).'
      }
    ]
  }
];
