import { GrammarItem } from '../types/study';
import { GRAMMAR_CHUUKYUU_SKM } from './grammarChuukyuuSkm';
import { GRAMMAR_EXTRA } from './grammarExtra';
import { GRAMMAR_MINNA_EXTRA } from './grammarMinna2';

const GRAMMAR_BASE: GrammarItem[] = [
  {
    id: 'g_01',
    pattern: '〜てはいけません',
    title: 'Larangan (Tidak boleh / Dilarang)',
    category: 'Permission & Rules',
    formation: 'Kata Kerja bentuk-て + はいけません (kasual: 〜ちゃだめ)',
    explanation: 'Menyatakan larangan tegas atau aturan di tempat kerja, ruang publik, maupun papan pengumuman apartemen.',
    contextNote: 'Sering dipakai pada rambu atau oleh atasan saat menjelaskan aturan keselamatan. Saat berbicara sopan kepada pelanggan atau atasan, gunakan ungkapan yang lebih halus seperti 〜ないほうがいいです atau ご遠慮ください.',
    examples: [
      {
        jp: 'この工場の中では、写真を撮ってはいけません。',
        reading: 'この こうじょうの なかでは、しゃしんを とっては いけません。',
        en: 'Di dalam pabrik ini, Anda tidak boleh mengambil foto.',
        scenario: 'Orientasi tempat kerja'
      },
      {
        jp: '図書館の中で大きな声で話してはいけません。',
        reading: 'としょかんの なかで おおきな こえで はなしては いけません。',
        en: 'Tidak boleh berbicara dengan suara keras di dalam perpustakaan.',
        scenario: 'Aturan fasilitas umum'
      }
    ],
    exercises: [
      {
        id: 'ge_01a',
        grammarId: 'g_01',
        promptBefore: 'ここは危ないので、許可なく中へ',
        promptAfter: '。',
        promptReading: 'ここは あぶないので、きょかなく なかへ [ ___ ]。',
        promptEn: 'Karena di sini berbahaya, Anda tidak boleh masuk tanpa izin.',
        options: ['入ってはいけません', '入らなくてもいいです', '入ってもいいです', '入ったことがあります'],
        correctIndex: 0,
        explanation: 'Gunakan bentuk-て + はいけません (入ってはいけません) untuk menyatakan larangan ("tidak boleh masuk").'
      },
      {
        id: 'ge_01b',
        grammarId: 'g_01',
        promptBefore: 'この薬を飲んだあとで、車を',
        promptAfter: '。',
        promptReading: 'この くすりを のんだ あとで、くるまを [ ___ ]。',
        promptEn: 'Setelah minum obat ini, Anda tidak boleh menyetir mobil.',
        options: ['運転してはいけません', '運転しなければなりません', '運転してみます', '運転できます'],
        correctIndex: 0,
        explanation: '運転する (menyetir) menjadi 運転して + はいけません untuk larangan keselamatan medis.'
      }
    ]
  },
  {
    id: 'g_02',
    pattern: '〜なければなりません',
    title: 'Kewajiban (Harus / Wajib)',
    category: 'Permission & Rules',
    formation: 'Kata Kerja akar bentuk-ない + なければなりません (atau 〜ないといけません)',
    explanation: 'Menyatakan kewajiban, tugas, atau prosedur yang wajib dilakukan dan tidak boleh dilewatkan.',
    contextNote: 'Dalam percakapan sehari-hari di tempat kerja atau rumah, bentuk 〜ないといけません atau 〜なくちゃ sangat sering dipakai, sedangkan 〜なければなりません muncul dalam instruksi tertulis dan tutur sopan.',
    examples: [
      {
        jp: '金曜日までにこの書類を出さなければなりません。',
        reading: 'きんようびまでに この しょるいを ださなければ なりません。',
        en: 'Saya harus menyerahkan dokumen ini paling lambat hari Jumat.',
        scenario: 'Tenggat waktu kantor'
      },
      {
        jp: '仕事が終わったら、機械の電源を切らなければなりません。',
        reading: 'しごとが おわったら、きかいの でんげんを きらなければ なりません。',
        en: 'Setelah pekerjaan selesai, Anda harus mematikan daya mesin.',
        scenario: 'Prosedur tutup pabrik'
      }
    ],
    exercises: [
      {
        id: 'ge_02a',
        grammarId: 'g_02',
        promptBefore: '明日は朝七時の新幹線に乗るので、早く',
        promptAfter: '。',
        promptReading: 'あしたは あさ しちじの しんかんせんに のるので、はやく [ ___ ]。',
        promptEn: 'Karena besok naik Shinkansen pukul 7 pagi, saya harus bangun lebih awal.',
        options: ['起きなければなりません', '起きてもいいです', '起きてはいけません', '起きることがあります'],
        correctIndex: 0,
        explanation: '起きる (Kelompok 2) membuang る -> 起き + なければなりません = "harus bangun".'
      },
      {
        id: 'ge_02b',
        grammarId: 'g_02',
        promptBefore: '病院へ行くとき、保険証を',
        promptAfter: '。',
        promptReading: 'びょういんへ いくとき、ほけんしょうを [ ___ ]。',
        promptEn: 'Saat pergi ke rumah sakit, Anda harus membawa kartu asuransi kesehatan.',
        options: ['持っていかなければなりません', '持っていってもいいです', '持っていかなくてもいいです', '持っていきました'],
        correctIndex: 0,
        explanation: '持っていく (membawa pergi) -> bentuk-ない 持っていかない -> 持っていか + なければなりません.'
      }
    ]
  },
  {
    id: 'g_03',
    pattern: '〜なくてもいいです',
    title: 'Tidak Wajib (Tidak perlu / Tidak harus)',
    category: 'Permission & Rules',
    formation: 'Kata Kerja akar bentuk-ない + くてもいいです / Kata Sifat-い (〜くなくてもいいです)',
    explanation: 'Menunjukkan bahwa suatu tindakan tidak diperlukan atau bersifat opsional.',
    contextNote: 'Hati-hati! Pembelajar sering tertukar antara 〜てはいけません (TIDAK BOLEH) dan 〜なくてもいいです (TIDAK HARUS). Dalam dialog JFT, atasan sering berkata 「明日は来なくてもいいですよ」 ("Besok tidak perlu datang").',
    examples: [
      {
        jp: '明日は休みですから、早く起きなくてもいいです。',
        reading: 'あしたは やすみですから、はやく おきなくても いいです。',
        en: 'Karena besok libur, Anda tidak harus bangun pagi.',
        scenario: 'Jadwal harian'
      },
      {
        jp: '名前だけで、住所は書かなくてもいいですよ。',
        reading: 'なまえだけで、じゅうしょは かかなくても いいですよ。',
        en: 'Cukup nama saja; alamatnya tidak perlu ditulis.',
        scenario: 'Meja resepsionis'
      }
    ],
    exercises: [
      {
        id: 'ge_03a',
        grammarId: 'g_03',
        promptBefore: '今日は雨がやみましたから、傘を',
        promptAfter: '。',
        promptReading: 'きょうは あめが やみましたから、かさを [ ___ ]。',
        promptEn: 'Karena hari ini hujannya sudah berhenti, Anda tidak perlu membawa payung.',
        options: ['持っていかなくてもいいです', '持っていかなければなりません', '持っていってはいけません', '持っていってしまいます'],
        correctIndex: 0,
        explanation: 'Karena hujan sudah reda, membawa payung tidak diperlukan: 持っていかなくてもいいです.'
      },
      {
        id: 'ge_03b',
        grammarId: 'g_03',
        promptBefore: 'もう掃除が終わったので、今日は残業',
        promptAfter: '。',
        promptReading: 'もう そうじが おわったので、きょうは ざんぎょう [ ___ ]。',
        promptEn: 'Karena bersih-bersih sudah selesai, hari ini tidak perlu lembur.',
        options: ['しなくてもいいです', 'してはいけません', 'しなければなりません', 'したことがあります'],
        correctIndex: 0,
        explanation: '残業する -> 残業しない -> 残業しなくてもいいです ("tidak perlu lembur").'
      }
    ]
  },
  {
    id: 'g_04',
    pattern: '〜てもいいですか',
    title: 'Meminta Izin (Bolehkah saya...?)',
    category: 'Permission & Rules',
    formation: 'Kata Kerja bentuk-て + もいいですか',
    explanation: 'Cara sopan untuk meminta izin kepada rekan kerja, penjaga toko, atau tuan rumah.',
    contextNote: 'Untuk menolak izin dengan sopan tanpa terdengar kasar, penutur bahasa Jepang jarang berkata 「いいえ、だめです」. Biasanya mereka berkata 「すみません、ちょっと…」 atau 「ここは撮影禁止なんです」.',
    examples: [
      {
        jp: 'すみません、このカタログをもらってもいいですか。',
        reading: 'すみません、この カタログを もらっても いいですか。',
        en: 'Permisi, bolehkah saya mengambil katalog ini?',
        scenario: 'Toko atau pameran'
      },
      {
        jp: '体調が悪いので、今日は早退してもいいですか。',
        reading: 'たいちょうが わるいので、きょうは そうたいしても いいですか。',
        en: 'Karena kondisi badan saya kurang sehat, bolehkah saya pulang lebih awal hari ini?',
        scenario: 'Berbicara dengan atasan'
      }
    ],
    exercises: [
      {
        id: 'ge_04a',
        grammarId: 'g_04',
        promptBefore: 'すみません、ここに荷物を',
        promptAfter: '。',
        promptReading: 'すみません、ここに にもつを [ ___ ]。',
        promptEn: 'Permisi, bolehkah saya meletakkan barang bawaan di sini?',
        options: ['置いてもいいですか', '置いてはいけませんか', '置かなくてもいいですか', '置いたことがありますか'],
        correctIndex: 0,
        explanation: '置く (Kelompok 1) -> bentuk-て 置いて + もいいですか ("Bolehkah meletakkan...?").'
      },
      {
        id: 'ge_04b',
        grammarId: 'g_04',
        promptBefore: '寒いので、窓を',
        promptAfter: '。',
        promptReading: 'さむいので、まどを [ ___ ]。',
        promptEn: 'Karena dingin, bolehkah saya menutup jendelanya?',
        options: ['閉めてもいいですか', '閉めなければなりませんか', '閉めないでください', '閉めておきます'],
        correctIndex: 0,
        explanation: '閉める (Kelompok 2) -> 閉めて + もいいですか digunakan untuk meminta izin dengan sopan.'
      }
    ]
  },
  {
    id: 'g_05',
    pattern: '〜たことがあります',
    title: 'Pengalaman Lampau (Pernah melakukan)',
    category: 'Experience & Ability',
    formation: 'Kata Kerja bentuk-た + ことがあります',
    explanation: 'Menjelaskan apakah Anda pernah mengalami sesuatu setidaknya sekali seumur hidup.',
    contextNote: 'Jangan gunakan 〜たことがあります untuk tindakan spesifik yang baru saja terjadi seperti "tadi saya makan siang". Gunakan untuk pengalaman hidup (一度、何回か、一度も〜ない).',
    examples: [
      {
        jp: '北海道へ行ったことがありますか。— はい、一度だけあります。',
        reading: 'ほっかいどうへ いった ことが ありますか。— はい、いちどだけ あります。',
        en: 'Apakah Anda pernah pergi ke Hokkaido? — Ya, hanya sekali.',
        scenario: 'Obrolan ringan dengan rekan kerja'
      },
      {
        jp: 'この機械は使ったことがないので、使い方を教えてください。',
        reading: 'この きかいは つかった ことが ないので、つかいかたを おしえて ください。',
        en: 'Karena saya belum pernah memakai mesin ini, tolong ajari cara pakainya.',
        scenario: 'Pelatihan kerja'
      }
    ],
    exercises: [
      {
        id: 'ge_05a',
        grammarId: 'g_05',
        promptBefore: '日本の温泉に',
        promptAfter: '。とても気持ちよかったです。',
        promptReading: 'にほんの おんせんに [ ___ ]。とても きもちよかったです。',
        promptEn: 'Saya pernah berendam di pemandian air panas Jepang. Rasanya sangat nyaman.',
        options: ['入ったことがあります', '入ることがあります', '入っています', '入ろうと思います'],
        correctIndex: 0,
        explanation: 'Pengalaman lampau memakai bentuk-た (入った) + ことがあります. (Bentuk kamus + ことがあります berarti "kadang-kadang terjadi").'
      },
      {
        id: 'ge_05b',
        grammarId: 'g_05',
        promptBefore: '納豆は一度も',
        promptAfter: '。',
        promptReading: 'なっとうは いちども [ ___ ]。',
        promptEn: 'Saya belum pernah makan natto sekali pun.',
        options: ['食べたことがありません', '食べることはありません', '食べていません', '食べたくありません'],
        correctIndex: 0,
        explanation: '一度も + bentuk-た + ことがありません berarti "belum pernah melakukan ~ sekali pun".'
      }
    ]
  },
  {
    id: 'g_06',
    pattern: '〜たり〜たりします',
    title: 'Menyebutkan Contoh Kegiatan (Melakukan seperti A dan B)',
    category: 'Time & Sequence',
    formation: 'Kata Kerja bentuk-た + り、Kata Kerja bentuk-た + りします',
    explanation: 'Menyebutkan dua atau lebih contoh aktivitas tanpa menyiratkan daftar lengkap maupun urutan waktu yang kaku.',
    contextNote: 'Ingat untuk selalu mengkonjugasikan します di akhir kalimat sesuai kala waktu (しました untuk lampau, しています untuk kebiasaan, したいです untuk keinginan).',
    examples: [
      {
        jp: '休みの日は、部屋を掃除したり、買い物に行ったりします。',
        reading: 'やすみの ひは、へやを そうじしたり、かいものに いったり します。',
        en: 'Pada hari libur, saya melakukan hal seperti bersih-bersih kamar dan pergi berbelanja.',
        scenario: 'Bercerita tentang akhir pekan'
      },
      {
        jp: '旅行では、写真を撮ったり、おいしいものを食べたりしました。',
        reading: 'りょこうでは、しゃしんを とったり、おいしい ものを たべたり しました。',
        en: 'Saat berwisata, saya berfoto-foto, makan makanan enak, dan lain-lain.',
        scenario: 'Berbagi cerita liburan'
      }
    ],
    exercises: [
      {
        id: 'ge_06a',
        grammarId: 'g_06',
        promptBefore: '昨日は家で映画を見たり、日本語を',
        promptAfter: '。',
        promptReading: 'きのうは いえで えいがを みたり、にほんごを [ ___ ]。',
        promptEn: 'Kemarin di rumah saya menonton film, belajar bahasa Jepang, dan lain-lain.',
        options: ['勉強したりしました', '勉強してしました', '勉強するとしました', '勉強しながらしました'],
        correctIndex: 0,
        explanation: 'Pasangkan bentuk-た + り pada kedua kata kerja, lalu letakkan bentuk lampau pada kata kerja akhir: 勉強したりしました.'
      },
      {
        id: 'ge_06b',
        grammarId: 'g_06',
        promptBefore: '日本の生活は忙しいですが、休みの日に友達と料理を',
        promptAfter: '、楽しく過ごしています。',
        promptReading: 'にほんの せいかつは いそがしいですが、やすみの ひに ともだちと りょうりを [ ___ ]、たのしく すごしています。',
        promptEn: 'Hidup di Jepang sibuk, tetapi di hari libur saya memasak bersama teman dan lain-lain, lalu menikmati waktu dengan senang.',
        options: ['作ったりして', '作ってして', '作るたりして', '作られたりして'],
        correctIndex: 0,
        explanation: '作る (Kelompok 1) -> bentuk-た 作った + り + して tersambung wajar dengan klausa berikutnya.'
      }
    ]
  },
  {
    id: 'g_07',
    pattern: '〜ので / 〜から',
    title: 'Alasan & Sebab (Karena / Sebab)',
    category: 'Reasons & Conditions',
    formation: 'Bentuk biasa + ので (Kata Benda/KS-な memakai な + ので) / Sopan atau Biasa + から',
    explanation: 'Menghubungkan sebab atau alasan dengan akibatnya. 〜ので terdengar lebih lembut, objektif, dan lebih sopan dibandingkan 〜から.',
    contextNote: 'Saat menyampaikan alasan, meminta izin, atau memohon bantuan di tempat kerja maupun toko, utamakan 〜ので daripada 〜から agar terdengar sopan dan tidak memaksa.',
    examples: [
      {
        jp: '用事があるので、今日は五時に帰ってもいいですか。',
        reading: 'ようじが あるので、きょうは ごじに かえっても いいですか。',
        en: 'Karena ada keperluan, bolehkah saya pulang pukul 5 hari ini?',
        scenario: 'Meminta izin atasan dengan sopan'
      },
      {
        jp: 'ここは静かなので、勉強しやすいです。',
        reading: 'ここは しずかなので、べんきょうしやすいです。',
        en: 'Karena di sini tenang, mudah untuk belajar.',
        scenario: 'Menggambarkan tempat belajar'
      }
    ],
    exercises: [
      {
        id: 'ge_07a',
        grammarId: 'g_07',
        promptBefore: '雨が強く降っている',
        promptAfter: '、自転車ではなくバスで行きましょう。',
        promptReading: 'あめが つよく ふっている [ ___ ]、じてんしゃではなく バスで いきましょう。',
        promptEn: 'Karena hujan turun deras, mari pergi naik bus saja daripada sepeda.',
        options: ['ので', 'のに', 'ながら', 'たり'],
        correctIndex: 0,
        explanation: '〜ので menyatakan sebab/alasan ("karena sedang turun hujan deras"). 〜のに berarti "padahal".'
      },
      {
        id: 'ge_07b',
        grammarId: 'g_07',
        promptBefore: '明日は大事な会議が',
        promptAfter: '、早めに準備しておきます。',
        promptReading: 'あしたは だいじな かいぎが [ ___ ]、はやめに じゅんびして おきます。',
        promptEn: 'Karena besok ada rapat penting, saya akan mempersiapkannya lebih awal.',
        options: ['あるので', 'あるのに', 'あったので', 'ありながら'],
        correctIndex: 0,
        explanation: 'Alasan untuk masa sekarang/mendatang memakai bentuk biasa kini ある + ので.'
      }
    ]
  },
  {
    id: 'g_08',
    pattern: '〜てみます',
    title: 'Mencoba Melakukan Sesuatu (Mencoba)',
    category: 'Requests & Offers',
    formation: 'Kata Kerja bentuk-て + みます',
    explanation: 'Menyatakan mencoba melakukan suatu tindakan untuk mengetahui bagaimana rasanya atau apa yang terjadi.',
    contextNote: 'Sangat berguna saat mencoba pakaian di toko, mencicipi masakan Jepang, atau mencoba alat/cara kerja baru.',
    examples: [
      {
        jp: 'このジャケット、ちょっと着てみてもいいですか。',
        reading: 'この ジャケット、ちょっと きてみても いいですか。',
        en: 'Bolehkah saya mencoba memakai jaket ini sebentar?',
        scenario: 'Toko pakaian'
      },
      {
        jp: 'わからないときは、もう一度説明書を読んでみます。',
        reading: 'わからない ときは、もう いちど せつめいしょを よんでみます。',
        en: 'Saat tidak mengerti, saya mencoba membaca buku panduannya sekali lagi.',
        scenario: 'Mengatasi kendala kerja'
      }
    ],
    exercises: [
      {
        id: 'ge_08a',
        grammarId: 'g_08',
        promptBefore: '日本の料理を自分で',
        promptAfter: 'たいです。',
        promptReading: 'にほんの りょうりを じぶんで [ ___ ] たいです。',
        promptEn: 'Saya ingin mencoba memasak masakan Jepang sendiri.',
        options: ['作ってみ', '作っておき', '作ってしまい', '作られ'],
        correctIndex: 0,
        explanation: '作る -> bentuk-て 作って + みます -> bentuk-たい 作ってみたい ("ingin mencoba membuat").'
      },
      {
        id: 'ge_08b',
        grammarId: 'g_08',
        promptBefore: '駅前に新しいカフェができたので、今度',
        promptAfter: '。',
        promptReading: 'えきまえに あたらしい カフェが できたので、こんど [ ___ ]。',
        promptEn: 'Karena ada kafe baru di depan stasiun, lain kali saya akan coba pergi ke sana.',
        options: ['行ってみます', '行ってしまいます', '行ってきます', '行っておきます'],
        correctIndex: 0,
        explanation: '行く -> bentuk-て 行って + みます ("akan mencoba pergi").'
      }
    ]
  },
  {
    id: 'g_09',
    pattern: '〜てしまいます',
    title: 'Selesai Tuntas atau Penyesalan (Sudah selesai / Tidak sengaja)',
    category: 'Comparison & Nuance',
    formation: 'Kata Kerja bentuk-て + しまいます (kasual: 〜ちゃう / 〜じゃう)',
    explanation: 'Memiliki dua makna utama di level A2: (1) menyelesaikan sesuatu sampai tuntas, atau (2) melakukan sesuatu yang disesalkan / tidak disengaja.',
    contextNote: 'Dalam situasi kerja atau naik kereta, 「乗り過ごしてしまいました」 (terlewat stasiun tujuan) atau 「忘れてしまいました」 (kelupaan) menunjukkan rasa menyesal yang sopan.',
    examples: [
      {
        jp: 'すみません、財布を家に忘れてしまいました。',
        reading: 'すみません、さいふを いえに わすれてしまいました。',
        en: 'Maaf, dompet saya tertinggal di rumah.',
        scenario: 'Kesalahan yang disesalkan'
      },
      {
        jp: '今日の仕事は五時までに全部終わらせてしまいます。',
        reading: 'きょうの しごとは ごじまでに ぜんぶ おわらせてしまいます。',
        en: 'Pekerjaan hari ini akan saya selesaikan semua sebelum pukul 5.',
        scenario: 'Menyelesaikan tugas'
      }
    ],
    exercises: [
      {
        id: 'ge_09a',
        grammarId: 'g_09',
        promptBefore: '電車の中で寝てしまい、降りる駅を',
        promptAfter: '。',
        promptReading: 'でんしゃの なかで ねてしまい、おりる えきを [ ___ ]。',
        promptEn: 'Saya ketiduran di kereta dan tidak sengaja melewati stasiun turun saya.',
        options: ['乗り過ごしてしまいました', '乗り過ごしてみました', '乗り過ごしておきました', '乗り過ごすことにしました'],
        correctIndex: 0,
        explanation: '〜てしまいました menyatakan kejadian yang tidak disengaja atau disesalkan.'
      },
      {
        id: 'ge_09b',
        grammarId: 'g_09',
        promptBefore: 'コップを落として、',
        promptAfter: '。すみません！',
        promptReading: 'コップを おとして、[ ___ ]。すみません！',
        promptEn: 'Saya menjatuhkan gelasnya lalu pecah! Maaf!',
        options: ['割ってしまいました', '割ってみました', '割っておきました', '割らなければなりません'],
        correctIndex: 0,
        explanation: '割る (memecahkan) -> 割ってしまいました menyatakan penyesalan atas kejadian tidak disengaja.'
      }
    ]
  },
  {
    id: 'g_10',
    pattern: '〜ほうがいいです',
    title: 'Saran & Anjuran (Sebaiknya)',
    category: 'Requests & Offers',
    formation: 'Kata Kerja bentuk-た (positif) atau bentuk-ない (negatif) + ほうがいいです',
    explanation: 'Memberikan nasihat atau menyarankan tindakan yang lebih baik.',
    contextNote: 'Perhatikan bahwa saran positif memakai bentuk LAMPAU た (病院へ行ったほうがいいです), sedangkan saran negatif memakai bentuk ない (無理をしないほうがいいです). Memakai bentuk kamus + ほうがいい terdengar kurang alami.',
    examples: [
      {
        jp: '熱があるなら、今日はゆっくり休んだほうがいいですよ。',
        reading: 'ねつが あるなら、きょうは ゆっくり やすんだ ほうが いいですよ。',
        en: 'Kalau demam, hari ini sebaiknya beristirahat dengan tenang.',
        scenario: 'Perhatian kepada rekan yang sakit'
      },
      {
        jp: '夜遅いので、一人で歩かないほうがいいです。',
        reading: 'よる おそいので、ひとりで あるかない ほうが いいです。',
        en: 'Karena sudah larut malam, sebaiknya tidak berjalan sendirian.',
        scenario: 'Saran keselamatan'
      }
    ],
    exercises: [
      {
        id: 'ge_10a',
        grammarId: 'g_10',
        promptBefore: '道が混んでいるので、電車で',
        promptAfter: '。',
        promptReading: 'みちが こんでいるので、でんしゃで [ ___ ]。',
        promptEn: 'Karena jalanan macet, sebaiknya pergi naik kereta saja.',
        options: ['行ったほうがいいです', '行くほうがいいです', '行ってほうがいいです', '行かないほうがいいです'],
        correctIndex: 0,
        explanation: 'Saran positif selalu memakai bentuk-た: 行ったほうがいいです.'
      },
      {
        id: 'ge_10b',
        grammarId: 'g_10',
        promptBefore: '賞味期限が切れているので、これは',
        promptAfter: '。',
        promptReading: 'しょうみきげんが きれているので、これは [ ___ ]。',
        promptEn: 'Karena sudah lewat tanggal baik dikonsumsi, sebaiknya ini tidak dimakan.',
        options: ['食べないほうがいいです', '食べなかったほうがいいです', '食べたほうがいいです', '食べてもいいです'],
        correctIndex: 0,
        explanation: 'Saran negatif memakai bentuk biasa negatif ない: 食べないほうがいいです.'
      }
    ]
  },
  {
    id: 'g_11',
    pattern: '〜ておきます',
    title: 'Persiapan Sebelumnya (Melakukan terlebih dahulu)',
    category: 'Time & Sequence',
    formation: 'Kata Kerja bentuk-て + おきます (kasual: 〜とく)',
    explanation: 'Menjelaskan tindakan yang dilakukan lebih awal sebagai persiapan, atau membiarkan sesuatu tetap dalam keadaan tertentu.',
    contextNote: 'Di tempat kerja, 「準備しておきます」 (saya siapkan dulu) atau 「メモしておきます」 (saya catat dulu untuk nanti) menunjukkan sikap sigap dan penuh perhatian.',
    examples: [
      {
        jp: '会議の前に、資料をコピーしておきました。',
        reading: 'かいぎの まえに、しりょうを コピーして おきました。',
        en: 'Sebelum rapat, saya sudah memfotokopi bahannya terlebih dahulu.',
        scenario: 'Persiapan kantor'
      },
      {
        jp: '次の人が使うので、道具はここに出しておいてください。',
        reading: 'つぎの ひとが つかうので、どうぐは ここに だして おいて ください。',
        en: 'Karena orang berikutnya akan memakainya, tolong biarkan alatnya tetap di sini.',
        scenario: 'Ruang kerja bersama'
      }
    ],
    exercises: [
      {
        id: 'ge_11a',
        grammarId: 'g_11',
        promptBefore: 'お客さんが来る前に、部屋をきれいに',
        promptAfter: '。',
        promptReading: 'おきゃくさんが くる まえに、へやを きれいに [ ___ ]。',
        promptEn: 'Sebelum tamu datang, saya akan membersihkan ruangan terlebih dahulu.',
        options: ['掃除しておきます', '掃除してしまいます', '掃除してみます', '掃除しにくいです'],
        correctIndex: 0,
        explanation: 'Melakukan sesuatu sebagai persiapan acara mendatang memakai bentuk-て + おきます.'
      },
      {
        id: 'ge_11b',
        grammarId: 'g_11',
        promptBefore: '忘れないように、スマホに予定を',
        promptAfter: '。',
        promptReading: 'わすれない ように、スマホに よていを [ ___ ]。',
        promptEn: 'Agar tidak lupa, saya catat dulu jadwalnya di ponsel.',
        options: ['メモしておきます', 'メモしてしまいます', 'メモしたことがあります', 'メモするはずです'],
        correctIndex: 0,
        explanation: 'Mencatat sesuatu untuk keperluan nanti memakai 〜ておきます.'
      }
    ]
  },
  {
    id: 'g_12',
    pattern: '〜ながら',
    title: 'Dua Tindakan Bersamaan (Sambil melakukan A, melakukan B)',
    category: 'Time & Sequence',
    formation: 'Kata Kerja akar-ます + ながら + Kata Kerja Utama',
    explanation: 'Menunjukkan satu orang yang sama melakukan dua aktivitas sekaligus pada waktu bersamaan. Kata kerja kedua adalah kegiatan utamanya.',
    contextNote: 'Perhatikan bahwa kedua kata kerja harus memiliki subjek yang SAMA! Jika dua orang berbeda melakukan hal bersamaan, gunakan 〜間に (あいだに).',
    examples: [
      {
        jp: '音楽を聞きながら、料理をするのが好きです。',
        reading: 'おんがくを ききながら、りょうりを するのが すきです。',
        en: 'Saya suka memasak sambil mendengarkan musik.',
        scenario: 'Rutinitas harian'
      },
      {
        jp: 'アルバイトをしながら、日本語学校に通っています。',
        reading: 'アルバイトを しながら、にほんご がっこうに かよっています。',
        en: 'Saya bersekolah di sekolah bahasa Jepang sambil bekerja paruh waktu.',
        scenario: 'Kehidupan pelajar di Jepang'
      }
    ],
    exercises: [
      {
        id: 'ge_12a',
        grammarId: 'g_12',
        promptBefore: '歩き',
        promptAfter: 'スマホを見るのは危ないですよ。',
        promptReading: 'あるき [ ___ ] スマホを みるのは あぶないですよ。',
        promptEn: 'Melihat ponsel sambil berjalan itu berbahaya, lho.',
        options: ['ながら', 'てから', 'まえに', 'ので'],
        correctIndex: 0,
        explanation: 'Kata kerja akar-ます (歩き) + ながら = "sambil berjalan".'
      },
      {
        id: 'ge_12b',
        grammarId: 'g_12',
        promptBefore: '友達と',
        promptAfter: '、昼ご飯を食べました。',
        promptReading: 'ともだちと [ ___ ]、ひるごはんを たべました。',
        promptEn: 'Saya makan siang sambil mengobrol dengan teman.',
        options: ['話しながら', '話してながら', '話すながら', '話したながら'],
        correctIndex: 0,
        explanation: '話します -> akar 話し + ながら = 話しながら.'
      }
    ]
  },
  {
    id: 'g_13',
    pattern: '〜と言っていました',
    title: 'Menyampaikan Ucapan Orang Lain (Katanya / Mengatakan bahwa...)',
    category: 'Comparison & Nuance',
    formation: 'Bentuk Biasa / Kutipan + と言っていました',
    explanation: 'Menyampaikan kembali apa yang dikatakan oleh pihak ketiga (atasan, rekan kerja, dokter, teman).',
    contextNote: 'Sangat penting dalam komunikasi tempat kerja! Gunakan 〜と言っていました untuk meneruskan pesan seseorang kepada orang ketiga.',
    examples: [
      {
        jp: '店長は「明日は九時に来てほしい」と言っていました。',
        reading: 'てんちょうは 「あしたは くじに きてほしい」と いっていました。',
        en: 'Manajer toko berkata, "Saya ingin kamu datang pukul 9 besok."',
        scenario: 'Meneruskan pesan shift'
      },
      {
        jp: 'アリさんは風邪で今日は休むと言っていました。',
        reading: 'アリさんは かぜで きょうは やすむと いっていました。',
        en: 'Ali bilang hari ini izin libur karena masuk angin.',
        scenario: 'Apel pagi tim'
      }
    ],
    exercises: [
      {
        id: 'ge_13a',
        grammarId: 'g_13',
        promptBefore: 'リナさんは、少し遅れる',
        promptAfter: '。',
        promptReading: 'リナさんは、すこし おくれる [ ___ ]。',
        promptEn: 'Rina mengatakan bahwa ia akan sedikit terlambat.',
        options: ['と言っていました', 'と思っています', 'と聞こえました', 'と話しました'],
        correctIndex: 0,
        explanation: 'Melaporkan ucapan orang lain memakai bentuk biasa + と言っていました.'
      },
      {
        id: 'ge_13b',
        grammarId: 'g_13',
        promptBefore: 'お医者さんは、二、三日安静にしたほうがいい',
        promptAfter: '。',
        promptReading: 'おいしゃさんは、に、さんにち あんせいに した ほうが いい [ ___ ]。',
        promptEn: 'Dokter mengatakan sebaiknya beristirahat tenang selama dua atau tiga hari.',
        options: ['と言っていました', 'と言いますか', 'と聞いていました', 'と思いました'],
        correctIndex: 0,
        explanation: 'Mengutip saran dokter untuk disampaikan kepada orang lain memakai 〜と言っていました.'
      }
    ]
  },
  {
    id: 'g_14',
    pattern: '〜やすい / 〜にくい',
    title: 'Mudah atau Sulit Dilakukan (Mudah untuk / Sulit untuk)',
    category: 'Comparison & Nuance',
    formation: 'Kata Kerja akar-ます + やすい / にくい (berkonjugasi seperti Kata Sifat-い)',
    explanation: 'Menjelaskan apakah suatu benda atau tindakan secara alami mudah atau sulit dipakai, dibaca, dimakan, atau dilakukan.',
    contextNote: 'Jangan tertukar dengan 簡単 (sederhana) atau 難しい (sulit secara materi). 〜やすい / 〜にくい berfokus pada kemudahan praktis atau fisik, seperti 字が読みやすい (tulisan mudah dibaca).',
    examples: [
      {
        jp: 'この説明書は写真が多いので、とてもわかりやすいです。',
        reading: 'この せつめいしょは しゃしんが おおいので、とても わかりやすいです。',
        en: 'Karena buku panduan ini banyak fotonya, sangat mudah dipahami.',
        scenario: 'Meninjau materi kerja'
      },
      {
        jp: '雨の日は道がすべりにくい靴をはいたほうがいいです。',
        reading: 'あめの ひは みちが すべりにくい くつを はいた ほうが いいです。',
        en: 'Pada hari hujan, sebaiknya memakai sepatu yang tidak mudah terpeleset.',
        scenario: 'Sepatu keselamatan'
      }
    ],
    exercises: [
      {
        id: 'ge_14a',
        grammarId: 'g_14',
        promptBefore: 'このペンはとても細くて',
        promptAfter: 'ですね。',
        promptReading: 'この ペンは とても ほそくて [ ___ ] ですね。',
        promptEn: 'Pulpen ini sangat ramping dan mudah dipakai menulis, ya.',
        options: ['書きやすい', '書くやすい', '書いてやすい', '書いたやすい'],
        correctIndex: 0,
        explanation: '書きます -> akar-ます 書き + やすい = 書きやすい ("mudah dipakai menulis").'
      },
      {
        id: 'ge_14b',
        grammarId: 'g_14',
        promptBefore: '漢字が多くて、この書類は少し',
        promptAfter: 'です。',
        promptReading: 'かんじが おおくて、この しょるいは すこし [ ___ ] です。',
        promptEn: 'Karena kanjinya banyak, dokumen ini agak sulit dibaca.',
        options: ['読みにくい', '読むにくい', '読んでにくい', '読みない'],
        correctIndex: 0,
        explanation: '読みます -> akar-ます 読み + にくい = 読みにくい ("sulit dibaca").'
      }
    ]
  }
];

const MINNA_CHAPTER_BY_ID: Record<string, number> = {
  g_17: 4,
  g_16: 5,
  g_21: 6,
  g_15: 10,
  g_27: 12,
  g_19: 13,
  g_20: 14,
  g_18: 14,
  g_04: 15,
  g_01: 15,
  g_02: 17,
  g_03: 17,
  g_22: 18,
  g_23: 18,
  g_05: 19,
  g_06: 19,
  g_28: 21,
  g_13: 21,
  g_24: 23,
  g_29: 24,
  g_25: 25,
  g_26: 25,
  g_34: 26,
  g_12: 28,
  g_09: 29,
  g_35: 30,
  g_11: 30,
  g_31: 31,
  g_10: 32,
  g_33: 32,
  g_38: 35,
  g_32: 36,
  g_39: 37,
  g_07: 39,
  g_37: 40,
  g_08: 40,
  g_30: 43,
  g_36: 44,
  g_14: 44,
  g_40: 49,
};

function enrichWithMinnaMeta(item: GrammarItem): GrammarItem {
  if (item.curriculum === 'chuukyuu-skm') {
    return {
      ...item,
      curriculum: 'chuukyuu-skm',
      level: item.level ?? 'N3',
    };
  }
  const chapter = item.minnaChapter ?? MINNA_CHAPTER_BY_ID[item.id] ?? 25;
  const book: 1 | 2 = item.minnaBook ?? (chapter <= 25 ? 1 : 2);
  const level: 'A1' | 'A2' | 'N3' = item.level ?? (chapter <= 25 ? 'A1' : 'A2');
  return {
    ...item,
    curriculum: 'minna',
    minnaChapter: chapter,
    minnaBook: book,
    level,
  };
}

export const GRAMMAR_DATA: GrammarItem[] = [
  ...GRAMMAR_BASE,
  ...GRAMMAR_EXTRA,
  ...GRAMMAR_MINNA_EXTRA,
  ...GRAMMAR_CHUUKYUU_SKM,
]
  .map(enrichWithMinnaMeta)
  .sort((a, b) => {
    const currA = a.curriculum === 'chuukyuu-skm' ? 1 : 0;
    const currB = b.curriculum === 'chuukyuu-skm' ? 1 : 0;
    if (currA !== currB) return currA - currB;
    if (currA === 0) {
      return (a.minnaChapter ?? 99) - (b.minnaChapter ?? 99);
    }
    const chA = a.chuukyuuChapter ?? 99;
    const chB = b.chuukyuuChapter ?? 99;
    if (chA !== chB) return chA - chB;
    return (a.sharedWithSkm === false ? 1 : 0) - (b.sharedWithSkm === false ? 1 : 0);
  });

