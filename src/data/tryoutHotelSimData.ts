import { QuestionVisualId, TryoutQuestion } from '../types/study';

function q(
  id: string,
  hotelPart: 'gakka' | 'jitsugi',
  topicLabel: string,
  promptInstruction: string,
  stemJp: string,
  stemReading: string,
  options: [string, string, string][],
  correctIndex: number,
  explanation: string,
  takeaway: string,
  extra?: {
    section?: TryoutQuestion['section'];
    visual?: QuestionVisualId;
    passageTitle?: string;
    passageJp?: string;
    passageEn?: string;
  }
): TryoutQuestion {
  return {
    id,
    section: extra?.section ?? 'Conversation & Expression',
    hotelPart,
    topicLabel,
    questionType: extra?.passageJp ? 'reading-passage' : 'grammar-pattern',
    promptInstruction,
    stemJp,
    stemReading,
    visual: extra?.visual,
    passageTitle: extra?.passageTitle,
    passageJp: extra?.passageJp,
    passageEn: extra?.passageEn,
    options: options.map(([jp, reading, en], idx) => ({
      label: String(idx + 1),
      jp,
      reading,
      en,
    })),
    correctIndex,
    explanation,
    takeaway,
  };
}

// ============================================================================
// SIMULASI UJIAN SSW PERHOTELAN 1 — 特定技能1号評価試験（宿泊分野）
// Format Resmi Prometric: 36 Soal | 60 Menit | 3 Pilihan (1・2・3)
//   - 学科試験 (Gakka / Teori): 30 Soal (hotel-sim1-01 .. hotel-sim1-30)
//   - 実技試験 (Jitsugi / Praktik & Visual): 6 Soal (hotel-sim1-31 .. hotel-sim1-36)
//   - Syarat Lulus Resmi: >= 65% pada 学科 (>=20/30) DAN >= 65% pada 実技 (>=4/6)
// ============================================================================
export const TRYOUT_HOTEL_SIM1_QUESTIONS: TryoutQuestion[] = [
  // ==========================================
  // 学科試験 (TEORI) — 30 SOAL (3 OPSI)
  // Proporsi: Front Office (6), Planning (4), CS (7), Restaurant (7), Safety (6)
  // ==========================================

  // --- FRONT OFFICE (6 soal) ---
  q(
    'hotel-sim1-01',
    'gakka',
    'Front Office · Reservasi',
    'Pilih istilah yang tepat untuk kondisi kamar yang semuanya sudah penuh (tidak ada kamar kosong).',
    'ご希望のお日にちに お部屋が ひとつも 空いていない 状態を 何と 言いますか。',
    'ごきぼうの おひにちに おへやが ひとつも あいていない じょうたいを なんと いいますか。',
    [
      ['空室', 'くうしつ', 'Kamar kosong tersedia'],
      ['満室', 'まんしつ', 'Kamar penuh (full booked)'],
      ['連泊', 'れんぱく', 'Menginap berurutan'],
    ],
    1,
    'Dalam manajemen reservasi, 満室 (まんしつ) berarti seluruh kamar sudah penuh sehingga tidak bisa menerima pemesanan kamar baru.',
    '空室 = kamar kosong; 満室 = kamar penuh.'
  ),
  q(
    'hotel-sim1-02',
    'gakka',
    'Front Office · Informasi Pemesanan',
    'Pilih tujuan utama menanyakan 6 data pemesan (tanggal, nama, kontak, jumlah tamu, transportasi, alergi makanan).',
    '予約時に 宿泊日・氏名・連絡先・人数・交通手段・アレルギーを 聞く 主な 目的は どれですか。',
    'よやくじに しゅくはくび・しめい・れんらくさき・にんずう・こうつうしゅだん・あれるぎーを きく おもな もくてきは どれですか。',
    [
      ['ノーショーを防ぎ、最高のおもてなしの準備をするため', 'のーしょーを ふせぎ、さいこうの おもてなしの じゅんびを するため', 'Mencegah no-show dan menyiapkan pelayanan terbaik'],
      ['宿泊客の パスポート番号を 広告に 使うため', 'しゅくはくきゃくの ぱすぽーとばんごうを こうこくに つかうため', 'Untuk memakai nomor paspor tamu di iklan'],
      ['レストランの テーブルを 毎日 減らすため', 'れすとらんの てーぶるを まいにち へらすため', 'Untuk mengurangi meja restoran setiap hari'],
    ],
    0,
    'Sesuai Bab 1 (P.8), konfirmasi 6 poin data pemesanan bertujuan mencegah pembatalan sepihak tanpa kabar (ノーショー防止) sekaligus menyiapkan pelayanan terbaik.',
    '6 data reservasi = cegah ノーショー + siapkan layanan terbaik.'
  ),
  q(
    'hotel-sim1-03',
    'gakka',
    'Front Office · Check-in WNA',
    'Pilih prosedur wajib menurut hukum Jepang saat tamu asing (bukan warga negara Jepang) melakukan check-in.',
    '外国人のお客様が 日本の 宿泊施設に 泊まる とき、日本の 法律で 定められている ことは どれですか。',
    'がいこくじんの おきゃくさまが にほんの しゅくはくしせつに とまる とき、にほんの ほうりつで さだめられている ことは どれですか。',
    [
      ['必ず パスポートの コピーを とって 保管すること', 'かならず ぱすぽーとの こぴーを とって ほかんすること', 'Wajib mengambil dan menyimpan salinan paspor'],
      ['必ず チップを 先に もらうこと', 'かならず ちっぷを さきに もらうこと', 'Wajib meminta uang tip di awal'],
      ['部屋番号を ほかの ゲストに 教えること', 'へやばんごうを ほかの げすとに おしえること', 'Memberitahukan nomor kamar ke tamu lain'],
    ],
    0,
    'Sesuai Bab 1 (P.11), hukum Jepang mewajibkan pihak hotel mengambil dan menyimpan fotokopi paspor tamu warga negara asing yang menginap.',
    'Tamu WNA menginap di Jepang → wajib fotokopi & simpan paspor.'
  ),
  q(
    'hotel-sim1-04',
    'gakka',
    'Front Office · Masuk Kamar Tamu',
    'Pilih aturan yang benar saat staf harus masuk ke kamar tamu untuk mengantar amenitas atau room service.',
    '業務で お客様が 滞在している 客室に 入る ときの 正しい ルールは どれですか。',
    'ぎょうむで おきゃくさまが たいざいしている きゃくしつに はいる ときの ただしい るーるは どれですか。',
    [
      ['留守だと 思ったら ノックせずに すぐ 入る', 'るすだと おもったら のっくせずに すぐ はいる', 'Langsung masuk tanpa mengetuk jika merasa kamar kosong'],
      ['ドアを ノックするか 呼び鈴を 鳴らし、お客様の 許可を もらってから 入る', 'どあを のっくするか よびりんを ならし、おきゃくさまの きょかを もらってから はいる', 'Mengetuk/membunyikan bel lalu masuk setelah mendapat izin tamu'],
      ['部屋の前で 大きな 声で 電話してから 入る', 'へやの まえで おおきな こえで でんわしてから はいる', 'Menelepon keras-keras di depan pintu sebelum masuk'],
    ],
    1,
    'Sesuai Bab 1 (P.15), staf wajib mengetuk pintu atau membunyikan bel dan menunggu izin tamu (「入ってください」) sebelum masuk.',
    'Ketuk/bel → tunggu izin tamu → baru masuk kamar.'
  ),
  q(
    'hotel-sim1-05',
    'gakka',
    'Front Office · Divisi Hotel',
    'Pilih nama tugas staf di hotel/ryokan yang bertugas menyambut tamu di pintu masuk depan dan mengarahkan ke front office.',
    '玄関などに 立ち、お客様を 出迎えて 最初に フロントへ ご案内する 業務は 何ですか。',
    'げんかんなどに たち、おきゃくさまを でむかえて さいしょに ふろんとへ ごあんないする ぎょうむは なんですか。',
    [
      ['ハウスキーパー業務', 'はうすきーぱーぎょうむ', 'Tugas Housekeeping'],
      ['ドアマン業務', 'どあまんぎょうむ', 'Tugas Doorman'],
      ['仲居業務', 'なかいぎょうむ', 'Tugas Nakai (di ryokan)'],
    ],
    1,
    'Sesuai Bab 1 (P.14), ドアマン berdiri di pintu masuk menyambut/melepas tamu dan mengarahkan mereka ke Front Office saat kedatangan.',
    'ドアマン = sambut di pintu masuk & arahkan ke Front Office.'
  ),
  q(
    'hotel-sim1-06',
    'gakka',
    'Front Office · Check-out & Akunting',
    'Pilih penjelasan yang tepat mengenai budaya pembayaran & biaya pelayanan (service charge) di akomodasi Jepang.',
    '日本の 宿泊施設の 会計（キャッシャー）について 正しい 説明は どれですか。',
    'にほんの しゅくはくしせつの かいけい（きゃっしゃー）について ただしい せつめいは どれですか。',
    [
      ['日本では チップの 文化は ないが、サービス料を 含んだり 別に 請求したりする 場合がある', 'にほんでは ちっぷの ぶんかは ないが、さーびすりょうを ふくんだり べつに せいきゅうしたりする ばあいがある', 'Jepang tidak punya budaya tip, namun ada fasilitas yang memasukkan/menagih biaya layanan terpisah'],
      ['日本では すべての 宿泊客から 現金で チップを 受け取らなければ いけない', 'にほんでは すべての しゅくはくきゃくから げんきんで ちっぷを うけとらなければ いけない', 'Di Jepang wajib menerima uang tip tunai dari semua tamu'],
      ['支払い後に 領収書を 発行することは 禁止されている', 'しはらいごに りょうしゅうしょを はっこうすることは きんしされている', 'Dilarang menerbitkan kuitansi setelah pembayaran'],
    ],
    0,
    'Sesuai Bab 1 (P.17), Jepang tidak mengenal kebiasaan memberi tip, namun hotel dapat memungut サービス料 baik termasuk di tarif maupun terpisah.',
    'Tidak ada budaya tip; biaya layanan (サービス料) dapat termasuk atau terpisah.'
  ),

  // --- PLANNING & PROMOTION (4 soal) ---
  q(
    'hotel-sim1-07',
    'gakka',
    'Planning · Jenis Paket Kamar',
    'Pilih penjelasan yang benar mengenai paket menginap 「B&B（ベッド＆ブレックファースト）」.',
    '「ベッド＆ブレックファースト（B&B）」という 宿泊プランは どの ような プランですか。',
    '「べっど あんど ぶれっくふぁーすと（B&B）」という しゅくはくぷらんは どの ような ぷらんですか。',
    [
      ['宿泊料金に 夕食と 朝食が 含まれている プラン', 'しゅくはくりょうきんに ゆうしょくと ちょうしょくが ふくまれている ぷらん', 'Paket menginap dengan makan malam dan sarapan'],
      ['宿泊料金に 朝食のみが 含まれている プラン', 'しゅくはくりょうきんに ちょうしょくのみが ふくまれている ぷらん', 'Paket menginap yang hanya mencakup sarapan'],
      ['すべての 食事・飲料・アクティビティが 含まれている プラン', 'すべての しょくじ・いんりょう・あくてぃびてぃが ふくまれている ぷらん', 'Paket semua makan, minuman, dan aktivitas'],
    ],
    1,
    'B&B (Bed & Breakfast) hanya mencakup kamar dan sarapan pagi (terutama di hotel), sedangkan 1泊2食 mencakup makan malam + sarapan.',
    'B&B = kamar + sarapan saja; 1泊2食 = makan malam + sarapan.'
  ),
  q(
    'hotel-sim1-08',
    'gakka',
    'Planning · Istilah Pemasaran',
    'Pilih arti istilah 「ダイレクトブッキング (Direct Booking)」 dan keuntungannya bagi hotel.',
    '旅行会社や OTAを 通さずに お客様と 直接 予約・契約する ことを 何と 言いますか。',
    'りょこうがいしゃや OTAを とおさずに おきゃくさまと ちょくせつ よやく・けいやくする ことを なんと いいますか。',
    [
      ['ダイレクトブッキング', 'だいれくとぶっきんぐ', 'Direct Booking'],
      ['ウォークイン', 'うぉーくいん', 'Walk-in'],
      ['オーバーブッキング', 'おーばーぶっきんぐ', 'Overbooking'],
    ],
    0,
    'Direct Booking (ダイレクトブッキング) adalah reservasi langsung tanpa agen/OTA sehingga menekan beban komisi (手数料負担).',
    'Direct Booking = pesan langsung tanpa OTA, hemat biaya komisi.'
  ),
  q(
    'hotel-sim1-09',
    'gakka',
    'Planning · Indikator Kinerja',
    'Pilih rumus untuk menghitung OCC（客室稼働率 / Tingkat Hunian Kamar）.',
    '宿泊施設の 「稼働率（OCC）」を 計算する 正しい 式は どれですか。',
    'しゅくはくしせつの 「かどうりつ（OCC）」を けいさんする ただしい しきは どれですか。',
    [
      ['予約室数 ÷ 総室数 × 100', 'よやくしつすう ÷ そうしつすう × 100', 'Jumlah kamar terjual/dipesan ÷ total kamar × 100'],
      ['総室数 ÷ 予約室数 × 100', 'そうしつすう ÷ よやくしつすう × 100', 'Total kamar ÷ jumlah kamar dipesan × 100'],
      ['食材費 ÷ 売上高 × 100', 'しょくざいひ ÷ うりあげだか × 100', 'Biaya bahan makanan ÷ penjualan × 100'],
    ],
    0,
    'Sesuai Bab 2 (P.22), tingkat hunian OCC dihitung dengan membagi kamar yang terjual/terisi dengan total kamar tersedia × 100%.',
    'OCC = 予約室数 ÷ 総室数 × 100.'
  ),
  q(
    'hotel-sim1-10',
    'gakka',
    'Promotion · Website & SNS',
    'Pilih langkah yang paling tepat dalam mengelola akun SNS resmi fasilitas penginapan.',
    '宿泊施設の SNSの 運用方法として 適切な ものは どれですか。',
    'しゅくはくしせつの SNSの うんようほうほうとして てきせつな ものは どれですか。',
    [
      ['お客様からの 質問や コメントには すぐに 返信し、コミュニケーションを 活性化する', 'おきゃくさまからの しつもんや こめんとに は すぐに へんしんし、こみゅにけーしょんを かっせいかする', 'Segera membalas pertanyaan & komentar tamu untuk mengaktifkan komunikasi'],
      ['他人の 顧客データを 許可なく そのまま 公開する', 'たにんの こきゃくでーたを きょかなく そのまま こうかいする', 'Membagikan data pribadi tamu secara terbuka tanpa izin'],
      ['年に 1回だけ 投稿して あとは 何もしない', 'ねんに 1かいだけ とうこうして あとは なにもしない', 'Hanya memposting 1 kali setahun'],
    ],
    0,
    'Sesuai Bab 2 (P.25), kunci SNS adalah konsisten posting, membalas komentar/pertanyaan dengan cepat, berkolaborasi dengan komunitas lokal, dan menganalisis hasilnya.',
    'SNS hotel: balas cepat komentar/pertanyaan & posting berkala.'
  ),

  // --- CUSTOMER SERVICE (7 soal) ---
  q(
    'hotel-sim1-11',
    'gakka',
    'Customer Service · Salam Sesama Staf',
    'Pilih ucapan yang tepat kepada rekan kerja ketika Anda pulang kerja lebih dahulu.',
    '自分が 仕事を 終えて 退勤する ときに、まだ 残っている 従業員に 言う あいさつは どれですか。',
    'じぶんが しごとを おえて たいきんする ときに、まだ のこっている じゅうぎょういんに いう あいさつは どれですか。',
    [
      ['お先に 失礼します', 'おさきに しつれいします', 'Permisi, saya pulang duluan'],
      ['いらっしゃいませ', 'いらっしゃいませ', 'Selamat datang'],
      ['お疲れさまでした', 'おつかれさまでした', 'Terima kasih atas kerja kerasnya (untuk yang pulang)'],
    ],
    0,
    'Sesuai Bab 3 (P.29): yang pulang mengucapkan 「お先に失礼します」, sedangkan yang tetap bekerja kepada orang yang pulang mengucapkan 「お疲れさまでした」.',
    'Yang pulang: お先に失礼します; yang melepas: お疲れさまでした.'
  ),
  q(
    'hotel-sim1-12',
    'gakka',
    'Customer Service · Ekspresi Meminta Maaf',
    'Pilih ungkapan yang tepat saat telah membuat tamu menunggu tanpa disengaja.',
    'お客様を 何らかの 理由で お待たせして しまった ときに 使う あいさつは どれですか。',
    'おきゃくさまを なんらかの りゆうで おまたせして しまった ときに つかう あいさつは どれですか。',
    [
      ['お待たせいたしました', 'おまたせいたしました', 'Maaf telah membuat Anda menunggu'],
      ['少々 お待ちください', 'しょうしょう おまちください', 'Mohon tunggu sebentar (baru akan menunggu)'],
      ['失礼します', 'しつれいします', 'Permisi'],
    ],
    0,
    'Setelah tamu selesai menunggu, ucapkan 「お待たせいたしました」; saat akan meminta tamu menunggu sebentar, gunakan 「少々お待ちください（ませ）」.',
    'Sudah terlanjur menunggu = お待たせいたしました; akan menunggu = 少々お待ちください.'
  ),
  q(
    'hotel-sim1-13',
    'gakka',
    'Customer Service · Postur Dasar',
    'Pilih posisi tangan yang benar saat berdiri dengan postur dasar melayani tamu.',
    '接客の 基本姿勢で 手を 前で 重ねる ときの 正しい 位置と 重ね方は どれですか。',
    'せっきゃくの きほんしせいで てを まえで かさねる ときの ただしい いちと かさねかたは どれですか。',
    [
      ['胸より 上の 位置で 左手を 下にして 強く 握る', 'むねより うえの いちで ひだりてを したにして つよく にぎる', 'Di atas dada, tangan kiri di bawah dan mengepal kuat'],
      ['腹より やや 下の 位置で 右手を 下にして 軽く 重ねる', 'はらより やや したの いちで みぎてを したにして かるく かさねる', 'Sedikit di bawah perut, tangan kanan di bawah ditumpuk ringan'],
      ['腰の 後ろで 両手を 組む', 'こしの うしろで りょうてを くむ', 'Menyilangkan tangan di belakang pinggang'],
    ],
    1,
    'Sesuai Bab 3 (P.30), bahu rileks, letakkan tangan sedikit di bawah perut dengan tangan kanan di bawah dan tangan kiri di atas secara ringan (pria boleh lurus alami di samping).',
    'Di bawah perut, tangan kanan di bawah ditumpuk ringan.'
  ),
  q(
    'hotel-sim1-14',
    'gakka',
    'Customer Service · Tiga Jenis Keigo',
    'Pilih penjelasan yang benar mengenai 「謙譲語（けんじょうご）」.',
    '日本語の 敬語の うち、「謙譲語」とは どのような 言葉遣いですか。',
    'にほんごの けいごの うち、「けんじょうご」とは どのような ことばづかいですか。',
    [
      ['自分が へりくだることで 相手を 立て、敬意を 表す', 'じぶんが へりくだることで あいてを たて、けいいを あらわす', 'Merendahkan diri/tindakan sendiri untuk menghormati lawan bicara'],
      ['目上の 人を そのまま 友達のように 呼ぶ', 'めうえの ひとを そのまま ともだちのように よぶ', 'Memanggil atasan seperti teman akrab'],
      ['語尾に 「です・ます」だけを つける', 'ごびに 「です・ます」だけを つける', 'Hanya menempelkan desu/masu di akhir kalimat'],
    ],
    0,
    'Sesuai Bab 3 (P.32): 尊敬語 memuliakan lawan bicara, 謙譲語 merendahkan tindakan diri sendiri, dan 丁寧語 memakai です/ます/お・ご.',
    '謙譲語 = merendahkan tindakan diri sendiri.'
  ),
  q(
    'hotel-sim1-15',
    'gakka',
    'Customer Service · Memandu Tamu',
    'Pilih posisi berjalan yang benar ketika memandu tamu di koridor penginapan.',
    '宿泊施設内で お客様を ご案内する 際の 正しい 歩き方は どれですか。',
    'しゅくはくしせつないで おきゃくさまを ごあんないする さいの ただしい あるきかたは どれですか。',
    [
      ['お客様の 2〜3歩 左前方を、お客様の 歩調に 合わせて 歩く', 'おきゃくさまの 2〜3ぽ ひだりぜんぽうを、おきゃくさまの ほちょうに あわせて あるく', 'Berjalan 2–3 langkah di kiri depan sesuai kecepatan langkah tamu'],
      ['お客様の 5歩 うしろから 早足で ついていく', 'おきゃくさまの 5ほ うしろから はやあしで ついていく', 'Berjalan cepat 5 langkah di belakang tamu'],
      ['お客様と 肩を 並べて 腕を 組んで 歩く', 'おきゃくさまと かたを ならべて うでを くんで あるく', 'Berjalan sejajar bahu sambil bergandengan'],
    ],
    0,
    'Sesuai Bab 3 (P.33), berjalanlah 2–3 langkah di kiri depan tamu sambil menyesuaikan ritme langkahnya.',
    'Pandu tamu = 2–3 langkah kiri depan + sesuaikan kecepatan langkah.'
  ),
  q(
    'hotel-sim1-16',
    'gakka',
    'Customer Service · Tamu Kursi Roda',
    'Pilih sikap yang benar saat berkomunikasi dengan tamu yang memakai kursi roda.',
    '車いすの お客様と コミュニケーションを とる ときに 大切な ことは どれですか。',
    'くるまいすの おきゃくさまと こみゅにけーしょんを とる ときに たいせつな ことは どれですか。',
    [
      ['立ったまま 高い 位置から 見下ろして 話す', 'たったまま たかい いちから みおろして はなす', 'Tetap berdiri dan berbicara menunduk dari atas'],
      ['しゃがむなどして お客様と 目の 高さを 合わせて 対応する', 'しゃがむなどして おきゃくさまと めの たかさを あわせて たいおうする', 'Berjongkok/menunduk agar ketinggian mata sejajar dengan tamu'],
      ['後ろから 声を かけずに 急に 車いすを 押す', 'うしろから こえを かけずに きゅうに くるまいすを おす', 'Langsung mendorong kursi roda dari belakang tanpa berbicara'],
    ],
    1,
    'Sesuai Bab 3 (P.33), sejajarkan ketinggian mata Anda dengan tamu pengguna kursi roda agar tamu merasa nyaman dan setara.',
    'Tamu kursi roda → sejajarkan ketinggian mata.'
  ),
  q(
    'hotel-sim1-17',
    'gakka',
    'Customer Service · Penanganan Telepon & Komplain',
    'Pilih urutan 3 langkah baku saat menangani keluhan (クレーム) dari tamu.',
    'お客様から クレーム（苦情）を 受けた ときの 基本的な 3つの ポイントは どれですか。',
    'おきゃくさまから くれーむ（くじょう）を うけた ときの きほんてきな 3つの ぽいんとは どれですか。',
    [
      ['まず お詫びする → 原因を 丁寧に 確認する → 責任者に 報告する', 'まず おわびする → げんいんを ていねいに かくにんする → せきにんしゃに ほうこくする', 'Minta maaf dahulu → konfirmasi penyebab → lapor penanggung jawab'],
      ['責任者に 相談せず 自分で 割引を 決める → 電話を 切る', 'せきにんしゃに そうだんせず じぶんで わりびきを きめる → でんわを きる', 'Putuskan diskon sendiri tanpa lapor atasan'],
      ['ホテルの ルールを 説明して お客様の せいに する', 'ほてるの るーるを せつめいして おきゃくさまの せいに する', 'Menjelaskan aturan hotel dan menyalahkan tamu'],
    ],
    0,
    'Sesuai Bab 3 (P.34), meski jelas kesalahan diri sendiri, jangan menyelesaikannya sendirian; minta maaf, gali penyebab, dan wajib lapor ke atasan/penanggung jawab.',
    'Komplain: ① お詫び ② 原因確認 ③ 責任者に報告.'
  ),

  // --- RESTAURANT SERVICE (7 soal) ---
  q(
    'hotel-sim1-18',
    'gakka',
    'Restaurant · Senyum & Kebersihan Diri',
    'Pilih aturan penampilan dan kebersihan diri staf restoran yang benar.',
    'レストランサービスの 服装・身だしなみについて 正しい ものは どれですか。',
    'れすとらんさーびすの ふくそう・みだしなみについて ただしい ものは どれですか。',
    [
      ['つめの 長さや 汚れに 気を 付け、強い 香水や 華美な 装飾品は 避ける', 'つめの ながさや よごれに きを つけ、つよい こうすいや かびな そうしょくひんは さける', 'Menjaga kuku pendek bersih dan menghindari parfum menyengat serta perhiasan mencolok'],
      ['食事の 香りを 消すために 強い 香水を つける', 'しょくじの かおりを けすために つよい こうすいを つける', 'Memakai parfum kuat untuk menutupi bau makanan'],
      ['おしゃれのため 派手な ネイルアートを つける', 'おしゃれのため はでな ねいるあーとを つける', 'Memakai nail art mencolok agar rapi'],
    ],
    0,
    'Sesuai Bab 4 (P.38), kuku dipotong pendek tanpa cat kuku mencolok, rambut diikat/hairnet, tidak memakai parfum kuat atau jam/aksesori mewah.',
    'Restoran: kuku pendek bersih, bebas parfum kuat & aksesori mewah.'
  ),
  q(
    'hotel-sim1-19',
    'gakka',
    'Restaurant · Arah Penyajian Barat',
    'Pilih arah penyajian makanan dan minuman gaya Barat (洋食) serta cara memegang gelas.',
    '洋食の 提供方法と グラスの 持ち方について 正しい ものは どれですか。',
    'ようしょくの ていきょうほうほうと ぐらすの もちかたについて ただしい ものは どれですか。',
    [
      ['料理は 左側・飲み物は 右側から 提供し、グラスは 半分より 下を 持つ', 'りょうりは ひだりがわ・のみものは みぎがわから ていきょうし、ぐらすは はんぶんより したを もつ', 'Makanan dari kiri, minuman dari kanan, pegang gelas di bawah separuh'],
      ['料理は 右側・飲み物は 左側から 提供し、グラスの フチを 持つ', 'りょうりは みぎがわ・のみものは ひだりがわから ていきょうし、ぐらすの ふちを もつ', 'Makanan dari kanan, minuman dari kiri, pegang bibir gelas'],
      ['親指を お皿の 中に 入れて しっかり 運ぶ', 'おやゆびを おさらの なかに いれて しっかり はこぶ', 'Memasukkan ibu jari ke dalam piring saat membawa'],
    ],
    0,
    'Sesuai Bab 4 (P.39), dalam masakan Barat makanan disajikan dari kiri, minuman dari kanan, dan gelas dipegang di bawah garis tengahnya.',
    'Barat: makanan dari KIRI, minuman dari KANAN, pegang gelas <1/2.'
  ),
  q(
    'hotel-sim1-20',
    'gakka',
    'Restaurant · Urutan Kaiseki Ryouri',
    'Pilih urutan penyajian pertama dan terakhir dari 9 tahap 懐石料理（かいせきりょうり）.',
    '旅館の 懐石料理（全9品）の 最初の 料理と 最後の 料理の 正しい 組み合わせは どれですか。',
    'りょかんの かいせきりょうり（ぜん9しな）の さいしょの りょうりと さいごの りょうりの ただしい くみあわせは どれですか。',
    [
      ['最初：お造り　／　最後：ご飯・香の物', 'さいしょ：おつくり ／ さいご：ごはん・こうのもの', 'Pertama: Sashimi / Terakhir: Nasi & acar'],
      ['最初：前菜　／　最後：水菓子', 'さいしょ：ぜんさい ／ さいご：みずがし', 'Pertama: Zensai (pembuka) / Terakhir: Mizugashi (buah/penutup)'],
      ['最初：椀盛　／　最後：揚げ物', 'さいしょ：わんもり ／ さいご：あげもの', 'Pertama: Sup kuah / Terakhir: Gorengan'],
    ],
    1,
    'Urutan 9 hidangan Kaiseki: ①前菜 → ②椀盛 → ③お造り → ④焼き物 → ⑤煮物 → ⑥揚物 → ⑦酢の物 → ⑧ごはん・香の物 → ⑨水菓子.',
    'Kaiseki dimulai dengan 前菜 (1) dan ditutup 水菓子 (9).'
  ),
  q(
    'hotel-sim1-21',
    'gakka',
    'Restaurant · Urutan Course Youshoku',
    'Pilih urutan lengkap 6 hidangan standar dalam paket kursus masakan Barat (洋食).',
    '洋食の コース料理の 基本的な 提供順序として 正しい ものは どれですか。',
    'ようしょくの こーすりょうりの きほんてきな ていきょうじゅんじょとして ただしい ものは どれですか。',
    [
      ['オードブル → スープ → 魚料理 → 肉料理 → デザート → コーヒー', 'おーどぶる → すーぷ → さかなりょうり → にくりょうり → でざーと → こーひー', 'Hors d’oeuvre → Sup → Ikan → Daging → Dessert → Kopi'],
      ['スープ → オードブル → 肉料理 → 魚料理 → コーヒー → デザート', 'すーぷ → おーどぶる → にくりょうり → さかなりょうり → こーひー → でざーと', 'Sup → Hors d’oeuvre → Daging → Ikan → Kopi → Dessert'],
      ['オードブル → 肉料理 → 魚料理 → スープ → デザート → コーヒー', 'おーどぶる → にくりょうり → さかなりょうり → すーぷ → でざーと → こーひー', 'Hors d’oeuvre → Daging → Ikan → Sup → Dessert → Kopi'],
    ],
    0,
    'Sesuai Bab 4 (P.41): urutan baku Youshoku adalah ①オードブル ②スープ ③魚料理 ④肉料理 ⑤デザート ⑥コーヒー.',
    'Course Barat: Pembuka → Sup → Ikan → Daging → Dessert → Kopi.'
  ),
  q(
    'hotel-sim1-22',
    'gakka',
    'Restaurant · Alergi Makanan',
    'Pilih risiko serius jika tamu alergi mengonsumsi makanan pemicu dan tindakan wajib staf.',
    '食物アレルギーについて 正しい 説明は どれですか。',
    'しょくもつあれるぎーについて ただしい せつめいは どれですか。',
    [
      ['少しだけなら 混ぜて 出しても 症状は 出ない', 'すこしだけなら まぜて だしても しょうじょうは でない', 'Jika hanya sedikit, gejala tidak akan muncul'],
      ['アナフィラキシーショックを起こし、死にいたる場合もあるため 必ず事前確認し調理場と共有する', 'あなふぃらきしーしょっくをおこし、しにいたるばあいもあるため かならずじぜんかくにんしちょうりばときょうゆうする', 'Dapat memicu syok anafilaksis yang mematikan sehingga wajib dikonfirmasi & dibagi ke dapur'],
      ['メニューに 書いていない 調味料の アレルゲンは 確認しなくてよい', 'めにゅーに かいていない ちょうみりょうの あれるげんは かくにんしなくてよい', 'Bumbu yang tidak tertulis di menu tidak perlu dicek'],
    ],
    1,
    'Sesuai Bab 4 (P.42), alergi dapat berujung syok anafilaksis fatal; staf wajib menanyakan sejak reservasi/kedatangan dan melapor akurat ke dapur.',
    'Alergi bisa fatal (アナフィラキシーショック) → wajib cek & lapor ke dapur.'
  ),
  q(
    'hotel-sim1-23',
    'gakka',
    'Restaurant · Sanitasi Sebelum Buka & Tutup',
    'Pilih yang termasuk langkah kebersihan wajib saat bekerja menangani makanan dan piring restoran.',
    'レストランの 安全衛生管理として 正しい 行動は どれですか。',
    'れすとらんの あんぜんえいせいかんりとして ただしい こうどうは どれですか。',
    [
      ['食品を あつかう 前後や トイレ後に 手洗いと アルコール消毒を 行い、生の肉・魚は 分けて 保存する', 'しょくひんを あつかう ぜんごや といれごに てあらいと あるこーるしょうどくを おこない、なまのにく・さかなは わけて ほぞんする', 'Cuci tangan + alkohol sebelum/sesudah pegang makanan/toilet, pisahkan daging & ikan mentah'],
      ['肉と 魚の ドリップが 出るように 室温で 解凍する', 'にくと さかなの どりっぷが でるように しつおんで かいとうする', 'Mencairkan daging/ikan di suhu ruang agar berair'],
      ['閉店作業では カスターセットの 洗浄や 補充を しなくてよい', 'へいてんさぎょうでは かすたーせっとの せんじょうや ほじゅうを しなくてよい', 'Tidak perlu mencuci & mengisi ulang caster set saat tutup'],
    ],
    0,
    'Sesuai Bab 4 (P.42–43), wajib cuci tangan + sabun + alkohol secara rutin serta menyimpan daging dan ikan mentah terpisah dengan bahan pangan lain.',
    'Cuci tangan + alkohol; daging & ikan mentah disimpan terpisah.'
  ),
  q(
    'hotel-sim1-24',
    'gakka',
    'Restaurant · Istilah Khusus Restoran',
    'Pilih arti yang tepat dari istilah restoran 「カスターセット」.',
    'レストラン用語の 「カスターセット」とは 何ですか。',
    'れすとらんようごの 「かすたーせっと」とは なんですか。',
    [
      ['ナイフや フォークなどの 金属製食器', 'ないふや ふぉーくなどの きんぞくせいしょっき', 'Peralatan makan logam seperti pisau dan garpu (Silver)'],
      ['テーブル上の 調味料などの セット', 'てーぶるじょうの ちょうみりょうなどの せっと', 'Satu set bumbu penyedap (garam, merica, dll.) di atas meja'],
      ['コースの 最初に 出す 歓迎の 飲み物', 'こーすの さいしょに だす かんげいの のみもの', 'Minuman penyambutan di awal kursus (Welcome drink)'],
    ],
    1,
    'Sesuai daftar istilah Bab 4 (P.44): カスターセット = set bumbu di meja; シルバー = pisau & garpu; ウェルカムドリンク = minuman sambutan.',
    'カスターセット = set bumbu di atas meja makan.'
  ),

  // --- SAFETY & HYGIENE (6 soal) ---
  q(
    'hotel-sim1-25',
    'gakka',
    'Safety · Pencegahan Kebakaran',
    'Pilih alasan mengapa dilarang menaruh barang di sekitar pintu darurat (非常ドア).',
    '火災に 備える ため、非常ドアの 付近に 物を 置いては いけない 理由は どれですか。',
    'かさいに そなえる ため、ひじょうどあの ふきんに ものを おいては いけない りゆうは どれですか。',
    [
      ['火災の 際に 延焼を 食い止める 役割が あり、避難の 邪魔にも なるため', 'かさいの さいに えんしょうを くいとめる やくわりが あり、ひなんの じゃまにも なるため', 'Berfungsi menahan penyebaran api (延焼) dan agar tidak menghalangi jalur evakuasi'],
      ['ロビーの 見た目が 少し 狭く 見えるため', 'ろびーの みためが すこし せまく みえるため', 'Agar lobi tidak terlihat sempit saja'],
      ['掃除ロボットが 通りにくいため', 'そうじろぼっとが とおりにくいため', 'Karena mengganggu robot pembersih'],
    ],
    0,
    'Sesuai Bab 5 (P.48/60 SSW2), pintu darurat berfungsi mencegah perambatan api (延焼) dan menjaga kelancaran evakuasi sehingga area sekitarnya wajib bebas barang.',
    'Sekitar pintu darurat dilarang menaruh barang (tahan api & jalur evakuasi).'
  ),
  q(
    'hotel-sim1-26',
    'gakka',
    'Safety · Gempa & Kebakaran',
    'Pilih tindakan yang paling tepat saat terjadi gempa bumi atau kebakaran di hotel.',
    'ホテルで 地震や 火災が 発生した ときの お客様の 避難誘導として 正しい ものは どれですか。',
    'ほてるで じしんや かさいが はっせいした ときの おきゃくさまの ひなんゆうどうとして ただしい ものは どれですか。',
    [
      ['絶対に エレベーターを 使わず、非常階段などを 使って 安全な 場所へ 避難させる', 'ぜったいに えれべーたーを つかわず、ひじょうかいだんなどを つかって あんぜんな ばしょへ ひなんさせる', 'Jangan pernah memakai lift; gunakan tangga darurat ke tempat aman'],
      ['高い 階からは エレベーターに みんなを 乗せて 避難させる', 'たかい かいからは えれべーたーに みんなを のせて ひなんさせる', 'Mengajak tamu turun menggunakan lift'],
      ['部屋の ドアを 閉めて 中で そのまま 待ってもらう', 'へやの どあを しめて なかで そのまま まってもらう', 'Meminta semua tamu tetap diam di dalam kamar'],
    ],
    0,
    'Sesuai Bab 5 (P.48), saat gempa/kebakaran dilarang keras menggunakan lift; gunakan tangga darurat dan hubungi 119 jika ada kebakaran/korban luka.',
    'Gempa/kebakaran = JANGAN pakai lift, evakuasi lewat tangga darurat.'
  ),
  q(
    'hotel-sim1-27',
    'gakka',
    'Safety · Tamu Disabilitas Netra',
    'Pilih aturan pelayanan jika ada tamu tunanetra yang datang bersama anjing pemandu (盲導犬).',
    '目の 不自由な お客様が 盲導犬を 連れて 来館された ときの 対応として 正しい ものは どれですか。',
    'めの ふじゆうな おきゃくさまが もうどうけんを つれて らいかんされた ときの たいおうとして ただしい ものは どれですか。',
    [
      ['ペットと 同じなので 受け入れを 断る', 'ぺっとと おなじなので うけいれを ことわる', 'Menolak masuk karena dianggap sama dengan hewan peliharaan'],
      ['決して 盲導犬の 受け入れを 断っては いけない', 'けっして もうどうけんの うけいれを ことわっては いけない', 'Tidak boleh sekali-kali menolak anjing pemandu (wajib diterima)'],
      ['玄関の外に 盲導犬だけ 置いて 入ってもらう', 'げんかんのそとに もうどうけんだけ おいて はいってもらう', 'Meminta tamu meninggalkan anjing di luar pintu masuk'],
    ],
    1,
    'Sesuai Bab 5 (P.48), dilarang menolak anjing pemandu (盲導犬) bagi tamu penyandang tunanetra yang datang ke fasilitas penginapan.',
    'Jangan pernah menolak masuk 盲導犬 (anjing pemandu tunanetra).'
  ),
  q(
    'hotel-sim1-28',
    'gakka',
    'Hygiene · Kebersihan Fasilitas & Cuaca',
    'Pilih hal yang wajib diperhatikan dalam manajemen kebersihan gedung penginapan setiap hari.',
    '宿泊施設の 衛生管理として 毎日 行うべき 正しい ものは どれですか。',
    'しゅくはくしせつの えいせいかんりとして まいにち おこなうべき ただしい ものは どれですか。',
    [
      ['気温や 湿度に 注意して カビや 害虫を 防ぎ、汚れを 見つけたら すぐ 清掃する', 'きおんや しつどに ちゅういして かびや がいちゅうを ふせぎ、よごれを みつけたら すぐ せいそうする', 'Mengawasi suhu/kelembapan untuk mencegah jamur & hama serta langsung membersihkan kotoran'],
      ['バックヤードは お客様に 見えないので 清掃しなくてよい', 'ばっくやーどは おきゃくさまに みえないので せいそうしなくてよい', 'Area belakang tidak perlu dibersihkan karena tak terlihat tamu'],
      ['うがいや 手洗いは 冬場だけ 行う', 'うがいや てあらいは ふゆばだけ おこなう', 'Berkumur dan cuci tangan hanya saat musim dingin'],
    ],
    0,
    'Sesuai Bab 5 (P.49), perhatikan suhu/kelembapan harian, segera bersihkan kotoran yang ditemukan, dan jadikan cuci tangan & berkumur sebagai kebiasaan rutin.',
    'Pantau suhu/kelembapan harian + langsung bersihkan kotoran.'
  ),
  q(
    'hotel-sim1-29',
    'gakka',
    'Safety · Privasi Data Tamu',
    'Pilih tindakan yang benar terkait pengelolaan informasi pribadi tamu (nama, alamat, nomor telepon).',
    'お客様の 個人情報（氏名・住所など）の 取り扱いに ついて 正しい ものは どれですか。',
    'おきゃくさまの こじんじょうほう（しめい・じゅうしょなど）の とりあつかいに ついて ただしい ものは どれですか。',
    [
      ['外に 漏らしたり 自宅の パソコンへ コピーしたり しないよう 細心の 注意を 払う', 'そとに もらしたり じたくの ぱそこんへ こぴーしたり しないよう さいしんの ちゅういを はらう', 'Berhati-hati penuh agar data tidak bocor ke luar atau disalin ke komputer pribadi'],
      ['自分の スマートフォンで 宿帳を 撮影して 保存する', 'じぶんの すまーとふぉんで やどちょうを さつえいして ほぞんする', 'Memotret buku tamu dengan ponsel pribadi untuk disimpan'],
      ['宿泊後に 不要になった 個人情報は ゴミ箱へ そのまま 捨てる', 'しゅくはくごに ふようになった こじんじょうほうは ごみばこへ そのまま すてる', 'Membuang berkas data tamu utuh ke tempat sampah biasa'],
    ],
    0,
    'Sesuai Bab 5 (P.48/60), data tamu bersifat rahasia; tidak boleh bocor atau dibawa pulang (mis. disalin ke laptop untuk DM).',
    'Data pribadi tamu wajib dilindungi penuh dari kebocoran.'
  ),
  q(
    'hotel-sim1-30',
    'gakka',
    'Safety · Lingkungan & SDGs',
    'Pilih perilaku karyawan hotel yang mendukung program pelestarian lingkungan (SDGs).',
    '宿泊施設における 環境対応（SDGs）の 取り組みとして 適切な ものは どれですか。',
    'しゅくはくしせつにおける かんきょうたいおう（SDGs）の とりくみとして てきせつな ものは どれですか。',
    [
      ['節電・節水に 努め、紙の 無駄遣いを なくし、ゴミは 分別して 捨てる', 'せつでん・せっすいに つとめ、かみの むだづかいを なくし、ごみは ぶんべつして すてる', 'Hemat listrik/air, hindari pemborosan kertas, dan pilah sampah saat membuang'],
      ['使わない 部屋の エアコンと 照明を 24時間 つけたままにする', 'つかわない へやの えあこんと しょうめいを 24じかん つけたままにする', 'Membiarkan AC dan lampu kamar kosong menyala 24 jam'],
      ['すべての ゴミを 分別せず 1つの 袋に まとめる', 'すべての ごみを ぶんべつせず 1つの ふくろに まとめる', 'Mencampur seluruh jenis sampah tanpa pemilahan'],
    ],
    0,
    'Sesuai Bab 5 (P.51), hemat energi (節電・節水), kurangi pemborosan kertas, pilah sampah (分別), dan beri usulan daur ulang ke atasan.',
    'SDGs: hemat listrik/air + hemat kertas + pilah sampah.'
  ),

  // ==========================================
  // 実技試験 / 判断等試験 (PRAKTIK & VISUAL) — 6 SOAL (3 OPSI)
  // Semua 6 soal dilengkapi diagram situasi visual Prometric
  // ==========================================
  q(
    'hotel-sim1-31',
    'jitsugi',
    'Praktik · Check-in Front Office',
    'Perhatikan dokumen check-in berikut, lalu pilih prosedur penyerahan dokumen & kunci yang paling benar.',
    '外国人のお客様が チェックインに 来られました。図の 書類・ルームキーを 扱う ときの 正しい 対応は どれですか。',
    'がいこくじんの おきゃくさまが ちぇっくいんに こられました。ずの しょるい・るーむきーを あつかう ときの ただしい たいおうは どれですか。',
    [
      ['パスポートの コピーを とり、宿帳の 記入を お願いし、ルームキーは 相手から 見て 正面に 向けて 両手で 渡す', 'ぱすぽーとの こぴーを とり、やどちょうの きにゅうを おねがいし、るーむきーは あいてから みて しょうめんに むけて りょうてで わたす', 'Ambil salinan paspor, minta isi buku tamu (宿帳), lalu serahkan kunci menghadap tamu dengan dua tangan'],
      ['パスポートの コピーは 不要なので 宿帳だけ 書いてもらい、ルームキーは 片手で 渡す', 'ぱすぽーとの こぴーは ふようなので やどちょうだけ かいてもらい、るーむきーは かたてで わたす', 'Tidak perlu salinan paspor, serahkan kunci dengan satu tangan'],
      ['ルームキーを カウンターに 置いたまま 部屋の 番号を 大きな声で 読み上げる', 'るーむきーを かうんたーに おいたまま へやの ばんごうを おおきなこえで よみあげる', 'Meletakkan kunci di meja dan membacakan nomor kamar dengan suara lantang'],
    ],
    0,
    'Kombinasi standar Bab 1 & Bab 3: WNA wajib menyerahkan fotokopi paspor + mengisi registrasi (宿帳), lalu kunci diserahkan dua tangan menghadap tamu agar mudah diterima dan privasi nomor kamar terjaga.',
    'Check-in WNA: fotokopi paspor + isi 宿帳 + serahkan kunci 2 tangan menghadap tamu.',
    { visual: 'hotel-checkin-passport' }
  ),
  q(
    'hotel-sim1-32',
    'jitsugi',
    'Praktik · Sudut Ojigi',
    'Perhatikan diagram sudut membungkuk (A, B, C). Pilih sudut yang tepat saat menyampaikan permohonan maaf kepada tamu.',
    'お客様に 迷惑を かけて お詫び（謝罪）を する ときや お見送りの 際に 使う おじぎは、図の A〜C の うち どれですか。',
    'おきゃくさまに めいわくを かけて おわび（しゃざい）を する ときや おみおくりの さいに つかう おじぎは、ずの A〜C の うち どれですか。',
    [
      ['A（約15°：会釈）', 'A（やく15°：えしゃく）', 'Sudut A (sekitar 15° · Eshaku)'],
      ['B（約30°：普通礼・敬礼）', 'B（やく30°：ふつうれい・けいれい）', 'Sudut B (sekitar 30° · Keirei)'],
      ['C（約45°：最敬礼）', 'C（やく45°：さいけいれい）', 'Sudut C (sekitar 45° · Saikeirei)'],
    ],
    2,
    'Sesuai diagram Bab 3 (P.31): A (15° 会釈) untuk berpapasan di koridor/meja makan; B (30° 普通礼・敬礼) untuk menyambut; C (45° 最敬礼) untuk mengantar pulang dan meminta maaf (お詫び).',
    '45° (C · 最敬礼) = meminta maaf & melepas tamu pulang.' ,
    { visual: 'hotel-ojigi-angles' }
  ),
  q(
    'hotel-sim1-33',
    'jitsugi',
    'Praktik · Penataan Nampan Washoku',
    'Perhatikan gambar posisi A, B, C, D pada nampan 「一汁三菜」 dilihat dari sisi tamu. Di mana letak nasi (ご飯) dan sup (汁)?',
    '図の 和食（一汁三菜）の 配膳で、お客様から 見て 「ご飯」と 「汁」を 置く 正しい 位置の 組み合わせは どれですか。',
    'ずの わしょく（いちじゅうさんさい）の はいぜんで、おきゃくさまから みて 「ごはん」と 「しる」を おく ただしい いちの くみあわせは どれですか。',
    [
      ['ご飯：A（左手前） ／ 汁：B（右手前）', 'ごはん：A（ひだりてまえ） ／ しる：B（みぎてまえ）', 'Nasi di A (kiri depan) / Sup di B (kanan depan)'],
      ['ご飯：B（右手前） ／ 汁：A（左手前）', 'ごはん：B（みぎてまえ） ／ しる：A（ひだりてまえ）', 'Nasi di B (kanan depan) / Sup di A (kiri depan)'],
      ['ご飯：C（左奥） ／ 汁：D（右奥）', 'ごはん：C（ひだりおく） ／ しる：D（みぎおく）', 'Nasi di C (kiri belakang) / Sup di D (kanan belakang)'],
    ],
    0,
    'Sesuai tata letak baku 一汁三菜 Bab 4 (P.40): sisi kiri depan (A) untuk nasi, kanan depan (B) untuk sup miso, kiri belakang (C) untuk lauk pendamping (副菜), kanan belakang (D) untuk lauk utama (主菜).',
    '一汁三菜: Nasi kiri depan (A), Sup kanan depan (B), Lauk utama kanan belakang (D).',
    { visual: 'hotel-washoku-layout' }
  ),
  q(
    'hotel-sim1-34',
    'jitsugi',
    'Praktik · Posisi Cutlery Barat',
    'Perhatikan tiga diagram pisau & garpu (図①, 図②, 図③). Mana posisi yang benar saat tamu masih di tengah makan (belum selesai)?',
    'お客様が 洋食を 食べている 途中で 席を 立つ とき（食事中）、プレートの 上の ナイフと フォークの 置き方として 正しい ものは どれですか。',
    'おきゃくさまが ようしょくを たべている とちゅうで せきを たつ とき（しょくじちゅう）、ぷれーとの うえの ないふと ふぉーくの おきかたとして ただしい ものは どれですか。',
    [
      ['図①（プレートの 上に 「ハ」の字に 置く）', 'ず①（ぷれーとの うえに 「は」のじに おく）', 'Gambar ① (bentuk huruf 八 / V terbalik di atas piring)'],
      ['図②（揃えて 右下に 置く）', 'ず②（そろえて みぎしたに おく）', 'Gambar ② (dirapatkan sejajar ke arah kanan bawah)'],
      ['図③（テーブルクロスの 上に 直接 左右に 置く）', 'ず③（てーぶるくろすの うえに ちょくせつ さゆうに おく）', 'Gambar ③ (diletakkan langsung di kanan-kiri luar piring)'],
    ],
    0,
    'Sesuai Bab 4 (P.41): saat masih makan (食事中), pisau dan garpu diletakkan membentuk huruf 八 (図①); setelah selesai makan (食事終了後), baru dirapatkan di kanan bawah (図②).',
    '図①「ハ」= sedang makan (jangan angkat piring); 図② sejajar kanan bawah = selesai makan.',
    { visual: 'hotel-youshoku-cutlery' }
  ),
  q(
    'hotel-sim1-35',
    'jitsugi',
    'Praktik · Penanganan Alergi & Halal di Restoran',
    'Perhatikan slip pesanan & komposisi berikut. Tamu B memiliki alergi gandum (小麦アレルギー). Bagaimana keputusan yang benar?',
    '図の 伝票を 見て ください。小麦アレルギーの お客様Bが 「特製天ぷらうどん」を 注文しました。正しい 対応は どれですか。',
    'ずの でんぴょうを みて ください。こむぎあれるぎーの おきゃくさまBが 「とくせいてんぷらうどん」を ちゅうもんしました。ただしい たいおうは どれですか。',
    [
      ['うどん・天ぷらの 衣・しょう油には 小麦が 含まれるため 提供できないことを 説明し、調理場と 相談して 別メニューを 案内する', 'うどん・てんぷらの ころも・しょうゆには こむぎが ふくまれるため ていきょうできないことを せつめいし、ちょうりばと そうだんして べつめにゅーを あんないする', 'Menjelaskan udon, tepung tempura, dan kecap asin mengandung gandum serta berkoordinasi dengan dapur untuk menu pengganti'],
      ['天ぷらの エビだけ 取り除けば 小麦は 入っていないので そのまま 出す', 'てんぷらの えびだけ とりのぞけば こむぎは はいっていないので そのまま だす', 'Mengeluarkan udangnya saja dan tetap menyajikan udon serta kecap asin'],
      ['少しの しょう油なら 問題ないため お客様に 確認せずに そのまま 提供する', 'すこしの しょうゆなら もんだいないため おきゃくさまに かくにんせずに そのまま ていきょうする', 'Langsung menyajikan tanpa memberitahu tamu karena kadarnya kecil'],
    ],
    0,
    'Sesuai Bab 4 (P.42), mie udon, adonan gorengan tempura, dan kecap asin (しょう油) mengandung gandum (小麦). Wajib menolak menyajikan hidangan tersebut dan berkoordinasi dengan dapur mencari menu aman.',
    'Udon + gorengan tempura + kecap asin mengandung gandum (小麦) → bahaya alergi!',
    { visual: 'hotel-allergen-halal' }
  ),
  q(
    'hotel-sim1-36',
    'jitsugi',
    'Praktik · Evakuasi Darurat Lantai 5',
    'Perhatikan denah evakuasi Lantai 5 saat gempa dan kebakaran terjadi di sisi kiri. Ke mana tamu di sisi tengah lorong harus diarahkan?',
    '5階で 地震と 火災が 発生しました。図の 中央に いる お客様を 安全に 避難させる 正しい ルートは どれですか。',
    '5かいで じしんと かさいが はっせいしました。ずの ちゅうおうに いる おきゃくさまを あんぜんに ひなんさせる ただしい るーとは どれですか。',
    [
      ['中央の EV（エレベーター）を 使って 1階へ すぐ 降りる', 'ちゅうおうの EV（えれべーたー）を つかって 1かいへ すぐ おりる', 'Menggunakan lift EV di tengah untuk turun cepat ke lantai 1'],
      ['火元に 近い 非常階段 A へ 全員を 走らせる', 'ひもとに ちかい ひじょうかいだん A へ ぜんいんを はしらせる', 'Mengajak tamu lari melewati tangga darurat A di dekat titik api'],
      ['火元から 離れた 非常階段 B（反対側の 避難経路）へ 誘導する', 'ひもとから はなれた ひじょうかいだん B（はんたいがわの ひなんけいろ）へ ゆうどうする', 'Mengarahkan tamu ke tangga darurat B di sisi berlawanan yang aman dari api'],
    ],
    2,
    'Sesuai Bab 5, jangan pernah memakai lift saat gempa/kebakaran dan manfaatkan konsep jalur evakuasi 2 arah (2方向避難) menjauhi sumber api menuju 非常階段 B.',
    'Hindari EV dan hindari sumber api → evakuasi lewat tangga darurat sisi aman (B).',
    { visual: 'hotel-emergency-evac' }
  ),
];

// ============================================================================
// SIMULASI UJIAN SSW PERHOTELAN 2 — 特定技能2号評価試験（宿泊分野）
// Format Resmi Prometric: 70 Soal | 60 Menit | 4 Pilihan (1・2・3・4)
//   - 学科試験 (Gakka / Teori): 50 Soal (hotel-sim2-01 .. hotel-sim2-50)
//   - 実技試験 (Jitsugi / Kasus & Visual): 20 Soal (hotel-sim2-51 .. hotel-sim2-70)
//   - Syarat Lulus Resmi: >= 65% pada 学科 (>=33/50) DAN >= 65% pada 実技 (>=13/20)
// ============================================================================
export const TRYOUT_HOTEL_SIM2_QUESTIONS: TryoutQuestion[] = [
  // ==========================================
  // 学科試験 (TEORI) — 50 SOAL (4 OPSI)
  // ==========================================

  // --- BAB 00: 旅館業法 (4 soal) ---
  q(
    'hotel-sim2-01',
    'gakka',
    'Bab 00 · 旅館業法 (Izin Usaha)',
    'Pilih pihak berwenang pemberi izin untuk menjalankan usaha akomodasi berdasarkan 旅館業法.',
    '日本で 宿泊業（旅館・ホテルなど）を 営む ためには、誰の 許可を 得る 必要が ありますか。',
    'にほんで しゅくはくぎょう（りょかん・ほてるなど）を いとなむ ためには、だれの きょかを える ひつようが ありますか。',
    [
      ['都道府県知事 または 保健所長', 'とどうふけんちじ または ほけんじょちょう', 'Gubernur Prefektur atau Kepala Dinas Kesehatan (Hokenjo)'],
      ['観光庁の 一般スタッフ', 'かんこうちょうの いっぱんすたっふ', 'Staf umum Badan Pariwisata'],
      ['地域の 観光協会会長', 'ちいきの かんこうきょうかいかいちょう', 'Ketua asosiasi wisata lokal'],
      ['近くの 警察署長のみ', 'ちかくの けいさつしょちょうのみ', 'Hanya kepala kantor polisi setempat'],
    ],
    0,
    'Sesuai Bab 00 SSW 2 (P.6), untuk mengoperasikan usaha penginapan wajib memperoleh izin resmi dari Gubernur Prefektur (都道府県知事) atau Kepala Hokenjo (保健所長).',
    'Izin usaha hotel Jepang = 都道府県知事 atau 保健所長.'
  ),
  q(
    'hotel-sim2-02',
    'gakka',
    'Bab 00 · 旅館業法 (Klasifikasi Usaha)',
    'Pilih arti yang tepat dari kategori 「簡易宿所営業」 dalam 旅館業法.',
    '旅館業法の 「営業の分類」のうち、「簡易宿所営業」に 当てはまる ものは どれですか。',
    'りょかんぎょうほうの 「えいぎょうのぶんるい」のうち、「かんいしゅくしょえいぎょう」に あてはまる ものは どれですか。',
    [
      ['主に 旅行者を 対象とし、個別の 客室を 提供する 営業', 'おもに りょこうしゃを たいしょうとし、こべつの きゃくしつを ていきょうする えいぎょう', 'Usaha utama penyedia kamar tamu untuk wisatawan (Ryokan/Hotel)'],
      ['宿泊料が 比較的 安価で、簡便な 設備を 提供する 営業', 'しゅくはくりょうが ひかくてき あんかで、かんべんな せつびを ていきょうする えいぎょう', 'Usaha penginapan berbiaya relatif murah dengan fasilitas sederhana'],
      ['長期間に わたり 宿泊者に 住居を 提供する 営業', 'ちょうきかんに わたり しゅくはくしゃに じゅうきょを ていきょうする えいぎょう', 'Usaha penyedia tempat tinggal jangka panjang (Geshuku)'],
      ['飛行機と 宿泊のみを セットで 売る 旅行代理店', 'ひこうきと しゅくはくのみを せっとで うる りょこうだいりてん', 'Agen perjalanan paket tiket pesawat'],
    ],
    1,
    'Tiga klasifikasi dalam 旅館業法: ①旅館・ホテル営業, ②簡易宿所営業 (tarif terjangkau & fasilitas sederhana seperti hostel/kapsul), ③下宿営業 (tinggal jangka panjang).',
    '簡易宿所営業 = biaya relatif terjangkau & fasilitas sederhana.'
  ),
  q(
    'hotel-sim2-03',
    'gakka',
    'Bab 00 · 旅館業法 (Sanksi & Pengawasan)',
    'Pilih pihak pengawas & bentuk sanksi jika akomodasi melanggar ketentuan 旅館業法.',
    '旅館業法に 違反した 場合に 科される 罰則・措置として 正しい ものは どれですか。',
    'りょかんぎょうほうに いはんした ばあいに かされる ばっそく・そちとして ただしい ものは どれですか。',
    [
      ['保健所等の 立入調査のうえ、是正指導・営業停止命令・許可取り消し・罰金などが 科される', 'ほけんじょとうの たちいりちょうさのうえ、ぜせいしどう・えいぎょうていしめいれい・きょかとりけし・ばっきんなどが かされる', 'Inspeksi Hokenjo, arahan koreksi, perintah tutup sementara, pencabutan izin, hingga denda'],
      ['口頭注意だけで 営業停止や 許可取り消しは 一切 ない', 'こうとうちゅういだけで えいぎょうていしや きょかとりけしは いっさい ない', 'Hanya teguran lisan tanpa ada pembekuan usaha atau pencabutan izin'],
      ['宿泊客の 全員に 代わりに 罰金を 払ってもらう', 'しゅくはくきゃくの ぜんいんに かわりに ばっきんを はらってもらう', 'Membebankan denda kepada tamu yang menginap'],
      ['ホテルの名前を 変えれば 許可なしでも 営業できる', 'ほてるの なまえを かえれば きょかなしでも えいぎょうできる', 'Boleh beroperasi tanpa izin asalkan mengganti nama hotel'],
    ],
    0,
    'Sesuai Bab 00 P.6 (poin 7 & 8), Hokenjo melakukan pemeriksaan berkala & inspeksi mendadak (立入調査); pelanggaran dikenai perintah perbaikan, penghentian operasi, pencabutan izin, dan denda.',
    'Pelanggaran 旅館業法 → sanksi administratif & pidana hingga pencabutan izin.'
  ),
  q(
    'hotel-sim2-04',
    'gakka',
    'Bab 00 · 旅館業法 (Daftar Tamu)',
    'Pilih tujuan keamanan & kesehatan publik dari kewajiban pembuatan dan penyimpanan 「宿泊者名簿」.',
    '日本の 宿泊施設が 宿泊者名簿（宿帳）を 作成・保存する 法律上の 重要な 役割は どれですか。',
    'にほんの しゅくはくしせつが しゅくはくしゃめいぼ（やどちょう）を さくせい・ほぞんする ほうりつじょうの じゅうような やくわりは どれですか。',
    [
      ['感染症の 感染経路の 特定・拡大防止や、テロ・犯罪などの 不法行為の 防止', 'かんせんしょうの かんせんけいろの とくてい・かくだいぼうしや、てろ・はんざいなどの ふほうこういの ぼうし', 'Pelacakan jalur penyakit menular serta pencegahan tindak terorisme dan kriminalitas'],
      ['他社ホテルへ 顧客リストを 売却して 利益を 得るため', 'たしゃほてるへ こきゃくりすとを ばいきゃくして りえきを えるため', 'Menjual data tamu ke hotel pesaing'],
      ['従業員の 個人SNSの フォロワーを 増やすため', 'じゅうぎょういんの こじんSNSの ふぉろわーを ふやすため', 'Menambah pengikut akun media sosial karyawan'],
      ['宿泊料金の チップを 計算するため', 'しゅくはくりょうきんの ちっぷを けいさんするため', 'Menghitung biaya tip'],
    ],
    0,
    'Sesuai Bab 01 (P.16 SSW 2), 宿泊者名簿 berisi nama, alamat, nomor telepon, dan pekerjaan guna melacak penyakit menular serta mencegah terorisme & tindak kejahatan.',
    '宿泊者名簿 = lacak penyakit menular + cegah terorisme/kriminalitas.'
  ),

  // --- BAB 01: FRONT OFFICE & MANAJEMEN (8 soal) ---
  q(
    'hotel-sim2-05',
    'gakka',
    'Front Office · Overbooking vs Double Booking',
    'Pilih definisi tepat perbedaan antara 「オーバーブッキング」 dan 「ダブルブッキング」.',
    '「オーバーブッキング」と 「ダブルブッキング」の 違いについて 正しい 説明は どれですか。',
    '「おーばーぶっきんぐ」と 「だぶるぶっきんぐ」の ちがいについて ただしい せつめいは どれですか。',
    [
      ['オーバーブッキングは キャンセル見込みで 総客室を 超える予約を 受ける戦略、ダブルブッキングは ミスで 同室に 複数予約が 入ること', 'おーばーぶっきんぐは きゃんせるみこみで そうきゃくしつを こえるよやくを うけるせんりゃく、だぶるぶっきんぐは みすで どうしつに ふくすうよやくが はいること', 'Overbooking adalah strategi mengantisipasi cancel/no-show, sedangkan Double Booking adalah error masuknya ganda pada 1 kamar'],
      ['オーバーブッキングは 館内利用の 別名で、ダブルブッキングは 連泊の こと', 'おーばーぶっきんぐは かんないりようの べつめいで、だぶるぶっきんぐは れんぱくの こと', 'Keduanya adalah istilah pemakaian fasilitas & menginap beruntun'],
      ['どちらが 起きても お客様へ 連絡せず 当日に 断るだけでよい', 'どちらが おきても おきゃくさまへ れんらくせず とうじつに ことわるだけでよい', 'Jika terjadi, tidak perlu menghubungi tamu sebelumnya'],
      ['ダブルブッキングが 起きたら 近隣ホテルの 手配は 禁止されている', 'だぶるぶっきんぐが おきたら きんりんほてるの てはいは きんしされている', 'Hotel dilarang mencarikan hotel pengganti di sekitar'],
    ],
    0,
    'Sesuai Bab 1 (P.10), Overbooking adalah strategi menerima reservasi di atas kapasitas total mengantisipasi cancel/no-show, sedangkan Double Booking terjadi akibat kesalahan sistem/input; jika tak tertangani, wajib menghubungi tamu lebih awal, meminta maaf, dan menyiapkan kamar pengganti di hotel sekitar.',
    'Overbooking = strategi; Double Booking = error. Bila tak terselesaikan, wajib minta maaf & siapkan hotel pengganti.'
  ),
  q(
    'hotel-sim2-06',
    'gakka',
    'Front Office · Telepon & Transfer Panggilan',
    'Pilih penanganan telepon yang benar ketika penanggung jawab (担当者) tidak ada di tempat dan Anda tidak bisa menanganinya sendiri.',
    '電話を 受けた際、担当者が 不在で 自分では 対応が 難しい 場合の 正しい 手順は どれですか。',
    'でんわを うけたさい、たんとうしゃが ふざいで じぶんでは たいおうが むずかしい ばあいの ただしい てじゅんは どれですか。',
    [
      ['謝罪し、不在理由と 対応できる 時間を 伝え、折り返し電話の 要否と 連絡先・要件を 簡潔に 確認する', 'しゃざいし、ふざいりゆうと たいおうできる じかんを つたえ、おりかえしでんわの ようひと れんらくさき・ようけんを かんけつに かくにんする', 'Minta maaf, sampaikan alasan absen & jam bisa dihubungi, tanyakan perlu telepon balik, serta catat kontak & keperluan'],
      ['担当者が 戻るまで 30分以上 保留にしたまま 待つ', 'たんとうしゃが もどるまで 30ぷんいじょう ほりゅうにしたまま まつ', 'Menahan panggilan hold lebih dari 30 menit tanpa penjelasan'],
      ['「いません」とだけ 言って 先に 受話器を 置く', '「いません」とだけ いって さきに じゅわきを おく', 'Berkata "tidak ada" lalu menutup telepon duluan'],
      ['推測で 料金や 契約内容を 勝手に 約束する', 'すいそくで りょうきんや けいやくないようを かってに やくそくする', 'Menjanjikan isi kontrak secara asal'],
    ],
    0,
    'Sesuai Bab 1 (P.11 SSW 2), minta maaf tidak bisa langsung menyambung, jelaskan alasan & jam ketersediaan PIC, konfirmasi perlu tidaknya callback, dan catat kontak + keperluan secara ringkas.',
    'PIC absen → minta maaf + info jam tersedia + tanya callback + catat kontak & keperluan.'
  ),
  q(
    'hotel-sim2-07',
    'gakka',
    'Front Office · Hold Telepon Terlalu Lama',
    'Pilih tindakan yang wajib dilakukan jika waktu hold (保留) telepon berlangsung agak lama.',
    'お客様からの 電話を 他の スタッフに 取り次ぐ 際、保留が 長く 続いて しまった ときは どうしますか。',
    'おきゃくさまからの でんわを ほかの すたっふに とりつぐ さい、ほりゅうが ながく つづいて しまった ときは どうしますか。',
    [
      ['一度 電話に 戻り、現在の 状況を お客様に お伝えする', 'いちど でんわに もどり、げんざいの じょうきょうを おきゃくさまに おつたえする', 'Kembali ke sambungan telepon sejenak untuk mengabarkan situasi kepada penelepon'],
      ['つながるまで 無音のまま ずっと 保留を 続ける', 'つながるまで むおんのまま ずっと ほりゅうを つづける', 'Membiarkan telepon terus dalam status hold tanpa kabar'],
      ['いったん こちらから 電話を 切る', 'いったん こちらから でんわを きる', 'Memutus sambungan sepihak'],
      ['保留ボタンを 押さずに 社内の 相談を そのまま 聞かせる', 'ほりゅうぼたんを おさずに しゃないの そうだんを そのまま きかせる', 'Membiarkan penelepon mendengar pembicaraan internal tanpa tombol hold'],
    ],
    0,
    'Sesuai Bab 1 (P.11 SSW 2), bila hold terlalu lama (保留が長く続く), wajib kembali sejenak ke telepon untuk memberi penjelasan kondisi terkini.',
    'Hold terlalu lama → kembali ke telepon & sampaikan status.'
  ),
  q(
    'hotel-sim2-08',
    'gakka',
    'Front Office · Up-selling & Walk-in',
    'Pilih pengertian istilah 「アップセル」 dan 「ウォークインゲスト」 saat proses check-in.',
    'チェックイン業務で 使う 「アップセル」と 「ウォークインゲスト」の 意味の 組み合わせで 正しいものは どれですか。',
    'ちぇっくいんぎょうむで つかう 「あっぷせる」と 「うぉーくいんげすと」の いみの くみあわせで ただしいものは どれですか。',
    [
      ['アップセル＝追加料金と同意のうえで上位客室へ変更販売 ／ ウォークイン＝予約なしで直接来館する客', 'あっぷせる＝ついかりょうきんとどういのうえでじょういきゃくしつへへんこうはんばい ／ うぉーくいん＝よやくなしでちょくせつらいかんするきゃく', 'Upsell = jual kelas kamar lebih tinggi dengan persetujuan biaya / Walk-in = tamu datang langsung tanpa reservasi'],
      ['アップセル＝無料キャンセル ／ ウォークイン＝長期滞在契約客', 'あっぷせる＝むりょうきゃんせる ／ うぉーくいん＝ちょうきたいざいけいやくきゃく', 'Upsell = pembatalan gratis / Walk-in = tamu kontrak jangka panjang'],
      ['アップセル＝部屋番号の公開 ／ ウォークイン＝団体ツアー客', 'あっぷせる＝へやばんごうのこうかい ／ うぉーくいん＝だんたいつあーきゃく', 'Upsell = umumkan nomor kamar / Walk-in = tamu rombongan'],
      ['アップセル＝館内利用の精算 ／ ウォークイン＝忘れ物', 'あっぷせる＝かんないりようのせいさん ／ うぉーくいん＝わすれもの', 'Upsell = penagihan in-house / Walk-in = barang tertinggal'],
    ],
    0,
    'Sesuai Bab 1 (P.16 SSW 2): Upsell dilakukan setelah menginformasikan biaya tambahan dan mendapat persetujuan tamu; Walk-in Guest adalah tamu tanpa reservasi sebelumnya.',
    'Upsell butuh info biaya + persetujuan; Walk-in = cek ketersediaan kamar bagi tamu tanpa reservasi.'
  ),
  q(
    'hotel-sim2-09',
    'gakka',
    'Front Office · Privasi Nomor Kamar',
    'Pilih tindakan tepat apabila pihak ketiga (bukan tamu bersangkutan) menanyakan nomor kamar tamu yang sedang menginap.',
    '滞在中のお客様 ご本人以外の 方から 「〇〇さんの 部屋番号を 教えてください」と 尋ねられた 場合、どう 対応しますか。',
    'たいざいちゅうのおきゃくさま ごほんにんいがいの かたから 「〇〇さんの へやばんごうを おしえてください」と たずねられた ばあい、どう たいおうしますか。',
    [
      ['必ず 滞在中の お客様ご本人に 確認し、了解を 得てから お伝えする', 'かならず たいざいちゅうの おきゃくさまごほんにんに かくにんし、りょうかいを えてから おつたえする', 'Wajib mengonfirmasi dan meminta persetujuan tamu bersangkutan terlebih dahulu'],
      ['友人だと 言われたら 本人に 確認せず すぐ 教える', 'ゆうじんだと いわれたら ほんにんに かくにんせず すぐ おしえる', 'Langsung memberitahu jika mengaku sebagai teman'],
      ['宿帳の コピーを そのまま 渡す', 'やどちょうの こぴーを そのまま わたす', 'Memberikan salinan buku tamu kepada penanya'],
      ['マスターキーを 貸して 一緒に 部屋へ 入らせる', 'ますたーきーを かして いっしょに へやへ はいらせる', 'Meminjamkan kunci utama kepada penanya'],
    ],
    0,
    'Sesuai Bab 1 (P.20 SSW 2), permintaan informasi nomor kamar dari pihak luar tidak boleh langsung diberikan tanpa konfirmasi dan persetujuan tamu yang menginap.',
    'Privasi tamu: konfirmasi & minta izin tamu sebelum memberi info nomor kamar.'
  ),
  q(
    'hotel-sim2-10',
    'gakka',
    'Front Office · Manajemen & KPI',
    'Pilih yang termasuk komponen BIAYA (費用) yang harus dikelola oleh manajer Front Office.',
    'フロント部門の マネジメントにおいて 把握すべき 主な 「費用」に 該当する ものは どれですか。',
    'ふろんとぶもんの まねじめんとに おいて はあくすべき おもな 「ひよう」に がいとうする ものは どれですか。',
    [
      ['人件費・消耗品費・客室の販売手数料（OTA手数料など）', 'じんけんひ・しょうもうひんひ・きゃくしつの はんばいてすうりょう（OTAてすうりょうなど）', 'Biaya tenaga kerja, perlengkapan habis pakai, dan komisi penjualan kamar'],
      ['ADR・RevPAR・OCC の 3つの 指標のみ', 'ADR・RevPAR・OCC の 3つの しひょうのみ', 'Hanya indikator ADR, RevPAR, dan OCC'],
      ['前菜・椀盛・お造りの 懐石コース順序', 'ぜんさい・わんもり・おつくりの かいせきこーすじゅんじょ', 'Urutan sajian masakan Kaiseki'],
      ['消防署の 119番 通報回数', 'しょうぼうしょの 119ばん つうほうかいすう', 'Jumlah panggilan 119'],
    ],
    0,
    'Sesuai Bab 1 bagian C (P.22 SSW 2), manajer Front Office menguasai KPI pendapatan (ADR, RevPAR, OCC) sekaligus mengontrol pos biaya seperti 人件費, 消耗品費, dan 販売手数料.',
    'Biaya Front Office: 人件費 + 消耗品費 + 販売手数料.'
  ),
  q(
    'hotel-sim2-11',
    'gakka',
    'Front Office · Barang Tertinggal (遺失物)',
    'Pilih prosedur standar terhadap barang tertinggal (忘れ物) apabila pemiliknya tidak ditemukan setelah masa penyimpanan tertentu.',
    'チェックアウト後に お客様の 忘れ物（遺失物）が 見つかり、一定期間 保管しても 持ち主が 見つからない 場合は どうしますか。',
    'ちぇっくあうとごに おきゃくさまの わすれもの（いしつぶつ）が みつかり、いっていきかん ほかんしても もちぬしが みつからない ばあいは どうしますか。',
    [
      ['一定期間 保管した後に、警察に 遺失物として 届ける', 'いっていきかん ほかんしたあとに、けいさつに いしつぶつとして とどける', 'Melaporkannya/menyerahkannya ke kantor polisi sebagai barang temuan (遺失物)'],
      ['見つけた 従業員が 自分の ものとして 持ち帰る', 'みつけた じゅうぎょういんが じぶんの ものとして もちかえる', 'Dibawa pulang oleh staf yang menemukannya'],
      ['当日の うちに すべて 廃棄物として 捨てる', 'とうじつの うちに すべて はいきぶつとして すてる', 'Langsung membuangnya pada hari yang sama'],
      ['フロントの テーブルに 並べて 他の ゲストに 自由に 取らせる', 'ふろんとの てーぶるに ならべて ほかの げすとに じゆうに とらせる', 'Membagikannya kepada tamu lain'],
    ],
    0,
    'Sesuai Bab 1 bagian D (P.22 SSW 2), barang tertinggal wajib disimpan dalam periode tertentu, dan bila pemilik tak ditemukan, diserahkan ke polisi sebagai 遺失物.',
    '遺失物: simpan selama masa ketentuan → jika tak ada pemilik, serahkan ke polisi.'
  ),
  q(
    'hotel-sim2-12',
    'gakka',
    'Front Office · Tugas Konsierge & Nakai',
    'Pilih divisi yang hanya ada di ryokan tradisional dan mengurus pendampingan menyeluruh tamu dari antar ke kamar hingga penyajian makan.',
    '旅館のみに ある 業務で、客室までの ご案内や お食事の 提供など お客様の お世話全般を 担当する 職種は どれですか。',
    'りょかんのみに ある ぎょうむで、きゃくしつまでの ごあんないや おしょくじの ていきょうなど おきゃくさまの おせわぜんぱんを たんとうする しょくしゅは どれですか。',
    [
      ['コンシェルジュ', 'こんしぇるじゅ', 'Concierge'],
      ['仲居（なかい）', 'なかい', 'Nakai'],
      ['ソムリエ', 'そむりえ', 'Sommelier'],
      ['ドアマン', 'どあまん', 'Doorman'],
    ],
    1,
    'Sesuai Bab 1 (P.19 SSW 2), 仲居業務 hanya ada di Ryokan dengan tugas melayani tamu secara menyeluruh; sedangkan コンシェルジュ memberi informasi wisata/pengaturan luar-dalam hotel.',
    '仲居 = khusus di Ryokan untuk layanan menyeluruh kamar & makanan.'
  ),

  // --- BAB 02: PLANNING & PROMOTION, 旅行業法, KPI & YIELD (9 soal) ---
  q(
    'hotel-sim2-13',
    'gakka',
    'Planning · 旅行業法 (UU Biro Perjalanan)',
    'Pilih syarat hukum ketika hotel ingin menjual paket gabungan menginap + transportasi (pesawat/kereta/bus) ke penginapan.',
    'ホテルの 宿泊と 交通手段（飛行機・電車・バスなど）を パッケージにして 販売する 場合、何の 登録が 必要ですか。',
    'ほてるの しゅくはくと こうつうしゅだん（ひこうき・でんしゃ・ばすなど）を ぱっけーじにして はんばいする ばあい、なんの とうろくが ひつようですか。',
    [
      ['旅行業法に基づく 旅行業の 登録（無登録での 販売は 違法）', 'りょこうぎょうほうにもとづく りょこうぎょうの とうろく（むとうろくでの はんばいは いほう）', 'Registrasi usaha biro perjalanan berdasarkan 旅行業法'],
      ['旅館業法の 簡易宿所許可だけで よい', 'りょかんぎょうほうの かんいしゅくしょきょかだけで よい', 'Cukup izin penginapan biasa'],
      ['保健所の 飲食営業許可だけで 販売できる', 'ほけんじょの いんしょくえいぎょうきょかだけで はんばいできる', 'Cukup izin restoran dari Hokenjo'],
      ['SNS アカウントを 作れば 誰でも 自由に 販売できる', 'SNS あかうんとを つくれば だれでも じゆうに はんばいできる', 'Boleh bebas asal punya akun media sosial'],
    ],
    0,
    'Sesuai Bab 2 (P.25 SSW 2), menjual paket kamar + transportasi (pesawat/kereta/bus) mewajibkan registrasi usaha perjalanan sesuai 旅行業法; menjualnya tanpa registrasi melanggar hukum.',
    'Paket Hotel + Transportasi = wajib registrasi 旅行業法.'
  ),
  q(
    'hotel-sim2-14',
    'gakka',
    'Planning · PMS & Booking Engine',
    'Pilih perbedaan fungsi antara 「PMS」 dan 「ブッキングエンジン」.',
    '宿泊施設の ITツールである 「PMS」と 「ブッキングエンジン」の 説明で 正しい ものは どれですか。',
    'しゅくはくしせつの ITつーるである 「PMS」と 「ぶっきんぐえんじん」の せつめいで ただしい ものは どれですか。',
    [
      ['PMSは 予約・フロント・客室・会計等を 一元管理する ソフト、ブッキングエンジンは 自社サイト上で オンライン予約を 受け付ける ツール', 'PMSは よやく・ふろんと・きゃくしつ・かいけいとうを いちげんかんりする そふと、ぶっきんぐえんじんは じしゃさいとじょうで おんらいんよやくを うけつける つーる', 'PMS = software manajemen operasional hotel; Booking Engine = mesin penerima reservasi online di website hotel'],
      ['どちらも 客室の 清掃ロボットの 名前である', 'どちらも きゃくしつの せいそうろぼっとの なまえである', 'Keduanya adalah nama robot pembersih'],
      ['OTAの 送客手数料を 8〜15% 増やすための 仕組みである', 'OTAの そうきゃくてすうりょうを 8〜15% ふやすための しぐみである', 'Alat untuk menaikkan komisi OTA menjadi 8–15%'],
      ['レストランの 調味料を 保管する 冷蔵庫である', 'れすとらんの ちょうみりょうを ほかんする れいぞうこである', 'Kulkas penyimpanan bumbu restoran'],
    ],
    0,
    'Sesuai Bab 2 (P.26 SSW 2), PMS mengelola operasional internal hotel (reservasi, front, kamar, tamu, kasir), sementara Booking Engine memungkinkan tamu memesan langsung lewat situs resmi.',
    'PMS = sistem manajemen hotel; Booking Engine = mesin reservasi web resmi.'
  ),
  q(
    'hotel-sim2-15',
    'gakka',
    'Planning · Komisi OTA',
    'Pilih kisaran umum biaya komisi pengiriman tamu (送客手数料) yang dibayar hotel kepada OTA.',
    'OTA（オンライン旅行代理店）を 通じて 送客された 場合、施設が 支払う 一般的な 手数料の 目安は 売上高の 約何％ですか。',
    'OTA（おんらいんりょこうだいりてん）を つうじて そうきゃくされた ばあい、しせつが しはらう いっぱんてきな てすうりょうの めやすは うりあげだかの やくなんぱーせんとですか。',
    [
      ['約 8% 〜 15%', 'やく 8% 〜 15%', 'Sekitar 8% – 15% dari penjualan'],
      ['約 0.1% 〜 0.5%', 'やく 0.1% 〜 0.5%', 'Sekitar 0,1% – 0,5%'],
      ['約 50% 〜 70%', 'やく 50% 〜 70%', 'Sekitar 50% – 70%'],
      ['完全無料で 手数料は 一切 かからない', 'かんぜんむりょうで てすうりょうは いっさい かからない', 'Gratis 0% tanpa komisi sama sekali'],
    ],
    0,
    'Sesuai Bab 2 (P.26 SSW 2), komisi 送客手数料 kepada OTA umumnya berkisar 8% hingga 15% dari nilai transaksi penjualan.',
    'Komisi OTA standar = sekitar 8%–15% dari omzet.'
  ),
  q(
    'hotel-sim2-16',
    'gakka',
    'Planning · Jumlah Paket di Website Resmi',
    'Pilih jumlah paket menginap yang paling efektif ditampilkan pada situs web resmi hotel menurut teks SSW 2.',
    '自社ウェブサイトに 宿泊プランを 掲載する際、もっとも 有効と されている プラン数は いくつですか。',
    'じしゃうぇぶさいとに しゅくはくぷらんを けいさいするさい、もっとも ゆうこうと されている ぷらんすうは いくつですか。',
    [
      ['6 〜 15 プラン', '6 〜 15 ぷらん', '6 sampai 15 paket'],
      ['1 〜 2 プランのみ', '1 〜 2 ぷらんのみ', 'Hanya 1 – 2 paket'],
      ['50 〜 100 プラン以上', '50 〜 100 ぷらんいじょう', '50 – 100 paket lebih'],
      ['プラン数は 全く 関係ない', 'ぷらんすうは まったく かんけいない', 'Tidak berpengaruh sama sekali'],
    ],
    0,
    'Sesuai Bab 2 halaman 30 buku SSW 2: jumlah paket yang paling efektif di situs web hotel adalah 6–15 paket (6〜15プラン).',
    'Jumlah paket paling efektif di web resmi = 6–15 paket.'
  ),
  q(
    'hotel-sim2-17',
    'gakka',
    'Planning · Rumus RevPAR & ADR',
    'Pilih rumus yang tepat untuk menghitung RevPAR.',
    '販売可能な 客室1室あたりの 収益を 表す 「RevPAR」の 正しい 計算式は どれですか。',
    'はんばいかのうな きゃくしつ1しつあたりの しゅうえきを あらわす 「RevPAR」の ただしい けいさんしきは どれですか。',
    [
      ['OCC（客室稼働率） × ADR（客室平均単価）', 'OCC（きゃくしつかどうりつ） × ADR（きゃくしつへいきんたんか）', 'OCC × ADR (atau Pendapatan kamar ÷ Total kamar tersedia)'],
      ['食材費 ＋ 人件費 ÷ 売上高', 'しょくざいひ ＋ じんけんひ ÷ うりあげだか', 'Bahan baku + tenaga kerja ÷ penjualan'],
      ['総室数 ÷ 宿泊人数 × 100', 'そうしつすう ÷ しゅくはくにんずう × 100', 'Total kamar ÷ jumlah tamu × 100'],
      ['ADR ÷ OCC × 100', 'ADR ÷ OCC × 100', 'ADR dibagi OCC'],
    ],
    0,
    'Sesuai Bab 2 (P.28 SSW 2), RevPAR = OCC × ADR. Baik tarif terlalu mahal (OCC jatuh) maupun tarif terlalu murah (ADR jatuh) tidak memaksimalkan RevPAR.',
    'RevPAR = OCC × ADR.'
  ),
  q(
    'hotel-sim2-18',
    'gakka',
    'Planning · Yield & Revenue Management',
    'Pilih pernyataan yang tepat tentang mengapa 「レベニューマネジメント」 dan 「イールドマネジメント」 dipakai di industri hotel.',
    'ホテル業界や 航空業界で レベニューマネジメント・イールドマネジメントが 活用される 理由は どれですか。',
    'ほてるぎょうかいや こうくうぎょうかいで れべにゅーまねじめんと・いーるどまねじめんとが かつようされる りゆうは どれですか。',
    [
      ['売れ残った 客室在庫を 翌日へ 繰り越せないため、過去データと 需要動向で 価格と 販売室数を 調整し 収益を 最大化するため', 'うれのこった きゃくしつざいこを よくじつへ くりこせないため、かこでーたと じゅようどうこうで かかくと はんばいしつすうを ちょうせいし しゅうえきを さいだいかするため', 'Karena stok kamar tak terjual tidak bisa dibawa ke hari berikutnya (在庫を繰り越せない) sehingga harga & kuota perlu dioptimalkan'],
      ['一度 売った 部屋を 倉庫に 保管して 翌月 もう一度 売るため', 'いちど うった へやを そうこに ほかんして よくげつ もういちど うるため', 'Karena kamar bisa disimpan di gudang'],
      ['オフシーズンも 常に 価格を 固定し 絶対に 変えないため', 'おふしーずんも つねに かかくを こていし ぜったいに かえないため', 'Untuk mengunci satu harga mati sepanjang tahun'],
      ['料理の 原価率を 60% 以上に 引き上げるため', 'りょうりの げんかりつを 60% いじょうに ひきあげるため', 'Untuk menaikkan biaya bahan makanan di atas 60%'],
    ],
    0,
    'Sesuai Bab 2 (P.28 SSW 2), kamar hotel bersifat perishable (tidak bisa disimpan/diakumulasi ke besok), sehingga data historis dan tren permintaan dipakai mengatur harga serta alokasi kamar agar pendapatan optimal.',
    'Stok kamar tidak bisa dibawa ke hari esok (在庫を繰り越せない) → Yield/Revenue Management.'
  ),
  q(
    'hotel-sim2-19',
    'gakka',
    'Promotion · Segmentasi & Targeting',
    'Pilih perbedaan urutan proses pemasaran antara Segmentasi (セグメンテーション) dan Targeting (ターゲティング).',
    'マーケティングにおける 「セグメンテーション」と 「ターゲティング」の 説明として 正しいものは どれですか。',
    'まーけてぃんぐにおける 「せぐめんてーしょん」と 「たーげてぃんぐ」の せつめいとして ただしいものは どれですか。',
    [
      ['セグメンテーションは 市場を 細分化すること、ターゲティングは 細分化された 中から 最も 利益を見込める 層を 選び 焦点を 当てること', 'せぐめんてーしょんは しじょうを さいぶんかすること、たーげてぃんぐは さいぶんかされた なかから もっとも りえきをみこめる そうを えらび しょうてんを あてること', 'Segmentasi membagi pasar berdasar kebutuhan; Targeting memilih segmen paling prospektif untuk digarap'],
      ['ターゲティングで 市場を 分けたあとに、セグメンテーションで プレスリリースを 書く', 'たーげてぃんぐで しじょうを わけたあとに、せぐめんてーしょんで ぷれすりりーすを かく', 'Targeting dilakukan sebelum Segmentasi'],
      ['どちらも 電話対応での クレーム処理手順を 指す', 'どちらも でんわたいおうでの くれーむしょりてじゅんを さす', 'Keduanya adalah langkah penanganan komplain'],
      ['セグメンテーションは 自社の 口コミを 削除すること', 'せぐめんてーしょんは じしゃの くちこみを さくじょすること', 'Menghapus ulasan tamu'],
    ],
    0,
    'Sesuai Bab 2 (P.32 SSW 2): Segmentasi membagi pasar ke kelompok kebutuhan sejenis, lalu Targeting memilih segmen terbaik untuk menjadi fokus pemasaran.',
    'Segmentasi (bagi pasar) → Targeting (pilih segmen unggulan).'
  ),
  q(
    'hotel-sim2-20',
    'gakka',
    'Promotion · Stakeholder & Press Release',
    'Pilih definisi tepat dari 「プレスリリース (Press Release)」 dan 「ステークホルダー (Stakeholder)」.',
    '広報業務の 「ステークホルダー」と 「プレスリリース」に ついて 正しい ものは どれですか。',
    'こうほうぎょうむの 「すてーくほるだー」と 「ぷれすりりーす」に ついて ただしい ものは どれですか。',
    [
      ['ステークホルダーは 旅行者・取引先・株主・従業員・地域住民などの 利害関係者、プレスリリースは メディア向けの 公式発表資料', 'すてーくほるだーは りょこうしゃ・とりひきさき・かぶぬし・じゅうぎょういん・ちいきじゅうみんなどの りがいかんけいしゃ、ぷれすりりーすは めでぃあむけの こうしきはっぴょうしりょう', 'Stakeholder = tamu, mitra, pemegang saham, staf, warga; Press Release = rilis resmi untuk media'],
      ['ステークホルダーは 宿泊税のみで、プレスリリースは 宿帳のこと', 'すてーくほるだーは しゅくはくぜいのみで、ぷれすりりーすは やどちょうのこと', 'Stakeholder = pajak hotel; Press Release = buku tamu'],
      ['プレスリリースは お客様個人の プライベート写真のこと', 'ぷれすりりーすは おきゃくさまこじんの ぷらいべーとしゃしんのこと', 'Foto pribadi tamu tanpa izin'],
      ['ステークホルダーには 自社の 従業員や 地域住民は 含まれない', 'すてーくほるだーには じしゃの じゅうぎょういんや ちいきじゅうみんは ふくまれない', 'Karyawan & warga lokal bukan stakeholder'],
    ],
    0,
    'Sesuai Bab 2 (P.29 & 32 SSW 2), pemangku kepentingan mencakup wisatawan, mitra bisnis, pemegang saham, staf, dan masyarakat lokal; Press Release adalah pernyataan resmi kepada media.',
    'Stakeholder = seluruh pihak terkait (termasuk staf & warga); Press Release = rilis resmi media.'
  ),
  q(
    'hotel-sim2-21',
    'gakka',
    'Promotion · SEO & Branding',
    'Pilih manfaat utama strategi 「ブランディング」 dan upaya 「SEO」 bagi hotel.',
    '宿泊施設の 「ブランディング」と 「SEO（検索エンジン最適化）」の 目的として 正しい ものは どれですか。',
    'しゅくはくしせつの 「ぶらんでぃんぐ」と 「SEO（けんさくえんじんさいてきか）」の もくてきとして ただしい ものは どれですか。',
    [
      ['ブランディングは 独自価値を伝え 価格競争からの 脱却を 可能にし、SEOは 検索結果の 表示順位を 向上させる', 'ぶらんでぃんぐは どくじかちをつたえ かかくきょうそうからの だっきゃくを かのうにし、SEOは けんさくけっかの ひょうじじゅんいを こうじょうさせる', 'Branding menaikkan citra unik agar lepas dari perang harga; SEO meningkatkan peringkat di mesin pencari'],
      ['どちらも 料理の 原価率を ゼロにする 技術である', 'どちらも りょうりの げんかりつを ぜろにする ぎじゅつである', 'Keduanya membuat biaya bahan makanan menjadi 0%'],
      ['SEOとは SNSの 投稿を 完全に ストップすること', 'SEOとは SNSの とうこうを かんぜんに すとっぷすること', 'Menghentikan semua publikasi online'],
      ['ブランディングを すると 口コミが すべて 消える', 'ぶらんでぃんぐを すると くちこみが すべて きえる', 'Menghapus ulasan tamu'],
    ],
    0,
    'Sesuai Bab 2 (P.30 & 32 SSW 2), Branding menonjolkan keunikan fasilitas untuk menghindari perang harga dan menambah repeater, sedangkan SEO mengoptimalkan peringkat di hasil pencarian.',
    'Branding = lepas dari perang harga; SEO = tingkatkan peringkat pencarian web.'
  ),

  // --- BAB 03: CUSTOMER SERVICE, KEPEMIMPINAN & KOMPLAIN (10 soal) ---
  q(
    'hotel-sim2-22',
    'gakka',
    'Customer Service · Pembinaan Bawahan',
    'Pilih prinsip pelayanan yang wajib dibimbing manajer kepada staf bawahannya agar kepuasan tamu meningkat.',
    '宿泊施設として お客様満足度を 高める ため、責任者が 部下に 指導すべき 接客の 心がけは どれですか。',
    'しゅくはくしせつとして おきゃくさままんぞくどを たかめる ため、せきにんしゃが ぶかに しどうすべき せっきゃくの こころがけは どれですか。',
    [
      ['常に お客様の ニーズを 考えた 対応を 心がけること', 'つねに おきゃくさまの にーずを かんがえた たいおうを こころがけること', 'Selalu mengutamakan dan memikirkan kebutuhan (ニーズ) pelanggan dalam pelayanan'],
      ['急な リクエストは 考える前に すぐ 断ること', 'きゅうな りくえすとは かんがえるまえに すぐ ことわること', 'Langsung menolak permintaan mendadak tanpa berpikir solusinya'],
      ['従業員同士では 敬語や さん付けを 絶対に使わないこと', 'じゅうぎょういんどうしでは けいごや さんづけを ぜったいにつかわないこと', 'Melarang panggilan -san antarstaf'],
      ['忙しいときは 挨拶を 省略して 黙って 作業すること', 'いそがしいときは あいさつを しょうりゃくして だまって さぎょうすること', 'Melewatkan salam saat jam sibuk'],
    ],
    0,
    'Sesuai Bab 3 (P.41 poin ⑮ SSW 2): bimbing bawahan untuk selalu memikirkan kebutuhan tamu (常にお客様のニーズを考えた対応を心がける) serta jangan langsung menolak permintaan mendadak.',
    'Prinsip pembinaan staf: 常にお客様のニーズを考えた対応.'
  ),
  q(
    'hotel-sim2-23',
    'gakka',
    'Customer Service · Laporan Bawahan (結果)',
    'Pilih hal PERTAMA yang harus diperiksa oleh atasan ketika menerima laporan pekerjaan dari bawahan.',
    '部下から 業務報告を 受ける際、責任者が 最初に 確認すべき 項目は 何ですか。',
    'ぶかから ぎょうむほうこくを うけるさい、せきにんしゃが さいしょに かくにんすべき こうもくは なんですか。',
    [
      ['「結果」を 最初に 確認し、その内容に 基づいて 原因を 調査・判断する', '「けっか」を さいしょに かくにんし、そのないように もとづいて げんいんを ちょうさ・はんだんする', 'Hasil akhir (結果) terlebih dahulu, lalu selidiki penyebab & buat keputusan berdasar hasil tersebut'],
      ['「個人の 感想」だけを 聞いて 原因調査は しない', '「こじんの かんそう」だけを きいて げんいんちょうさは しない', 'Hanya mendengarkan opini pribadi tanpa memeriksa penyebab'],
      ['「昨日の 残業時間」から 確認し 結果は 聞かない', '「きのうの ざんぎょうじかん」から かくにんし けっかは きかない', 'Menanyakan jam lembur kemarin dulu tanpa melihat hasil'],
      ['報告を 聞かずに 自分の 感覚だけで 叱る', 'ほうこくを きかずに じぶんの かんかくだけで しかる', 'Langsung memarahi tanpa mendengarkan laporan'],
    ],
    0,
    'Sesuai Bab 3 (P.42 poin ⑥ SSW 2), saat menerima laporan dari bawahan hal pertama yang dicek adalah 結果 (hasil), lalu menganalisis penyebab dan menetapkan keputusan.',
    'Laporan bawahan → cek 「結果」 (hasil) terlebih dahulu.'
  ),
  q(
    'hotel-sim2-24',
    'gakka',
    'Customer Service · Tamu Multikultural',
    'Pilih sikap penting dalam melayani tamu mancanegara dengan latar belakang budaya dan agama yang beragam.',
    '多国籍の お客様を 迎える 宿泊施設において、満足度を 高めるうえで 重要な 配慮は どれですか。',
    'たこくせきの おきゃくさまを むかえる しゅくはくしせつにおいて、まんぞくどを たかめるうえで じゅうような はいりょは どれですか。',
    [
      ['常に 文化的・宗教的違いへの 理解と 配慮を 心がけて 接する', 'つねに ぶんかてき・しゅうきょうてきちがいへの りかいと はいりょを こころがけて せっする', 'Senantiasa memahami dan memperhatikan perbedaan budaya serta agama tamu'],
      ['日本の 習慣だけを 強要して 宗教上の 事情を 無視する', 'にほんの しゅうかんだけを きょうようして しゅうきょうじょうの じじょうを むしする', 'Memaksakan satu kebiasaan dan mengabaikan pantangan agama'],
      ['外国語が 話せないときは 笑顔も 見せず 目を そらす', 'がいこくごが はなせないときは えがおも みせず めを そらす', 'Memalingkan wajah jika tidak bisa berbahasa asing'],
      ['同じ 国籍の ゲストを 一つの 部屋に 勝手に まとめる', 'おなじ こくせきの げすとを ひとつの へやに かってに まとめる', 'Menggabungkan tamu satu negara dalam kamar sama tanpa izin'],
    ],
    0,
    'Sesuai Bab 3 (P.41 poin ⑯ SSW 2), selalu perhatikan dan pahami perbedaan budaya maupun agama tamu multikultural demi kepuasan layanan.',
    'Tamu multikultural → 文化的・宗教的違いへの理解と配慮.'
  ),
  q(
    'hotel-sim2-25',
    'gakka',
    'Customer Service · Aksesibilitas & Bantuan',
    'Pilih pasangan bantuan disabilitas yang tepat saat melayani tamu di hotel atau restoran.',
    '障がいのある お客様への 具体的な 接客方法として 正しい 組み合わせは どれですか。',
    'しょうがいのある おきゃくさまへの ぐたいてきな せっきゃくほうほうとして ただしい くみあわせは どれですか。',
    [
      ['視覚障がい：正面から声かけ ／ 聴覚障がい：手話や筆談 ／ 杖の客：出入り口に近い席を案内', 'しかくしょうがい：しょうめんからこえかけ ／ ちょうかくしょうがい：しゅわやひつだん ／ つえのきゃく：でいりぐちにちかいせきをあんない', 'Tunanetra: sapa dari depan / Tunarungu: isyarat & tulisan / Pengguna tongkat: meja dekat pintu masuk'],
      ['視覚障がい：後ろから急に肩をつかむ ／ 聴覚障がい：大声で耳元で叫ぶ', 'しかくしょうがい：うしろからきゅうにかたをつかむ ／ ちょうかくしょうがい：おおごえでみみもとでさけぶ', 'Tunanetra: pegang bahu mendadak dari belakang / Tunarungu: teriak di telinga'],
      ['車いす：立って上から見下ろす ／ 盲導犬：屋外に待たせる', 'くるまいす：たってうえからみおろす ／ もうどうけん：おくがいにまたせる', 'Kursi roda: berbicara berdiri / Anjing pemandu: tunggu di luar'],
      ['聴覚障がい：筆談を断る ／ 杖の客：一番奥の階段席へ案内', 'ちょうかくしょうがい：ひつだんをことわる ／ つえのきゃく：いちばんおくのかいだんせきへあんない', 'Menolak komunikasi tulis dan memberi kursi paling jauh'],
    ],
    0,
    'Sesuai Bab 3 (P.40–41): tunanetra disapa dari depan (正面から); tunarungu memakai bahasa isyarat atau tulisan (筆談); tamu bertongkat ditawarkan meja dekat pintu keluar-masuk restoran.',
    'Tunanetra = dari depan; Tunarungu = 筆談/手話; Tongkat = dekat pintu.'
  ),
  q(
    'hotel-sim2-26',
    'gakka',
    'Customer Service · Tamu Terkunci di Luar Kamar',
    'Pilih prosedur tepat jika tamu melupakan kunci kamar di dalam dan tidak bisa masuk ke kamar.',
    '客室内に ルームキーを 忘れて 部屋に 入れない お客様に 対する 正しい 対応は どれですか。',
    'きゃくしつないに るーむきーを わすれて へやに はいれない おきゃくさまに たいする ただしい たいおうは どれですか。',
    [
      ['客室番号と お名前の 確認を して、部屋まで 同行して 鍵を 開ける', 'きゃくしつばんごうと おなまえの かくにんを して、へやまで どうこうして かぎを あける', 'Verifikasi nomor kamar dan nama tamu, lalu mendampingi sampai ke kamar untuk membukakan pintu'],
      ['確認せず スペアキーを そのまま 渡して 一人で 行かせる', 'かくにんせず すぺあきーを そのまま わたして ひとりで いかせる', 'Langsung menyerahkan kunci cadangan tanpa mengecek identitas'],
      ['名前を 聞かずに ドアを 開けたまま 放置する', 'なまえを きかずに どあを あけたまま ほうちする', 'Membuka pintu asal tanpa tanya nama'],
      ['新しい 部屋の 宿泊料を もう一回 請求する', 'あたらしい へやの しゅくはくりょうを もういっかい せいきゅうする', 'Menagih biaya kamar baru'],
    ],
    0,
    'Sesuai Bab 3 (P.41 poin ⑭ SSW 2), konfirmasikan nomor kamar dan nama tamu demi keamanan, lalu antar sampai depan kamar dan bukakan pintu.',
    'Tamu lupa kunci di dalam → cek nomor kamar + nama → antar & bukakan pintu.'
  ),
  q(
    'hotel-sim2-27',
    'gakka',
    'Customer Service · 6 Kasus Penanganan Komplain',
    'Pilih tindakan tepat apabila tamu melaporkan kehilangan dompet/barang berharga dan ada indikasi pencurian.',
    'お客様が 施設内で 財布などの 貴重品を 紛失し、盗難などの 事件性が ある 場合の 正しい 対応は どれですか。',
    'おきゃくさまが しせつないで さいふなどの きちょうひんを ふんしつし、とうなんなどの じけんせいが ある ばあいの ただしい たいおうは どれですか。',
    [
      ['まず 事情を 聞き 可能な限り 探したうえで、事件性が あれば 警察に 連絡する', 'まず じじょうを きき かのうなかぎり さがしたうえで、じけんせいが あれば けいさつに れんらくする', 'Dengarkan kronologi dan bantu cari semaksimal mungkin, lalu hubungi polisi bila ada indikasi kejahatan'],
      ['防犯カメラを 見せずに 館外での 紛失だと 決めつける', 'ぼうはんかめらを みせずに かんがいでの ふんしつだと きめつける', 'Menuduh hilang di luar hotel tanpa mendengarkan'],
      ['119番に 連絡して 消防車を 呼ぶ', '119ばんに れんらくして しょうぼうしゃを よぶ', 'Menghubungi 119 untuk memanggil pemadam kebakaran'],
      ['補償金を フロントスタッフの 自腹で 払う', 'ほしょうきんを ふろんとすたっふの じばらで はらう', 'Membayar ganti rugi dengan uang pribadi staf'],
    ],
    0,
    'Sesuai kasus ke-3 (P.42 SSW 2), tanyakan detail dan bantu mencari, lalu hubungi polisi (110) bila terindikasi tindak pencurian/kriminal.',
    'Dompet hilang & indikasi pencurian → dengar, bantu cari, lapor polisi (110).'
  ),
  q(
    'hotel-sim2-28',
    'gakka',
    'Customer Service · Keluhan Kebisingan & Perselisihan',
    'Pilih tindakan awal yang tepat saat menerima komplain kebisingan tengah malam atau pertikaian antartamu.',
    '夜中に 騒音の クレームを 受けた ときや お客様同士の トラブルが 生じた ときの 対応は どれですか。',
    'よなかに そうおんの くれーむを うけた ときや おきゃくさまどうしの とらぶるが しょうじた ときの たいおうは どれですか。',
    [
      ['騒音は 原因を 調査して 適切に 判断し、お客様同士の トラブルは 両方の 話を 冷静に 聞いて 判断する', 'そうおんは げんいんを ちょうさして てきせつに はんだんし、おきゃくさまどうしの とらぶるは りょうほうの はなしを れいせいに きいて はんだんする', 'Selidiki sumber bising terlebih dahulu; untuk konflik tamu, dengarkan kedua belah pihak dengan tenang'],
      ['片方の お客様の 意見だけを 聞いて もう一方を 叱る', 'かたほうの おきゃくさまの いけんだげを きいて もういっぽうを しかる', 'Hanya percaya pada satu pihak dan memarahi pihak lainnya'],
      ['夜中なので 朝まで 何も 調べずに 放置する', 'よなかなので あさまで なにも しらべずに ほうちする', 'Membiarkan hingga pagi karena sudah larut malam'],
      ['客室の 鍵を 外から ロックする', 'きゃくしつの かぎを そとから ろっくする', 'Mengunci kedua tamu di dalam kamar'],
    ],
    0,
    'Sesuai Bab 3 P.42 (poin ① & ② SSW 2): keluhan kebisingan ditelusuri penyebabnya; konflik antartamu wajib mendengarkan keterangan kedua belah pihak secara tenang.',
    'Bising = selidiki penyebab; konflik tamu = dengar kedua pihak dengan tenang.'
  ),
  q(
    'hotel-sim2-29',
    'gakka',
    'Customer Service · Umpan Balik Negatif',
    'Pilih langkah organisasi ketika tamu memberikan ulasan atau masukan buruk terhadap kamar, makanan, atau pemandian.',
    'お客様から 滞在（客室・食事・お風呂）について 悪い フィードバックを もらった 場合、部内で どう すべきですか。',
    'おきゃくさまから たいざい（きゃくしつ・しょくじ・おふろ）について わるい ふぃーどばっくを もらった ばあい、ぶないで どう すべきですか。',
    [
      ['必ず 部内で その内容を 共有して、改善策を 検討する', 'かならず ぶないで そのないようを きょうゆうして、かいぜんさくを けんとうする', 'Wajib membagikan isi masukan tersebut di internal divisi untuk membahas langkah perbaikan'],
      ['担当スタッフだけの 秘密にして 上司には 伝えない', 'たんとうすたっふだけの ひみつにして じょうしには つたえない', 'Menyimpannya sebagai rahasia agar tidak diketahui atasan'],
      ['悪い 口コミを 書かれないよう 記録を 捨てる', 'わるい くちこみを かかれないよう きろくを すてる', 'Membuang catatan keluhan agar tak terlihat'],
      ['お客様の 好みの 問題として 一切 改善しない', 'おきゃくさまの このみの もんだいとして いっさい かいぜんしない', 'Tidak melakukan perbaikan apa pun'],
    ],
    0,
    'Sesuai Bab 3 P.42 (poin ⑤ SSW 2), masukan negatif wajib dibagikan dalam tim (部内で共有) agar dirumuskan perbaikan berkelanjutan.',
    'Feedback buruk → wajib sharing tim + susun langkah perbaikan (改善策).'
  ),
  q(
    'hotel-sim2-30',
    'gakka',
    'Customer Service · Menolak Permintaan Mendadak',
    'Pilih sikap yang benar saat tamu meminta hal yang mendadak di luar paket standar.',
    'お客様から 急な リクエストを 受けた 際、接客スタッフが 取るべき 態度は どれですか。',
    'おきゃくさまから きゅうな りくえすとを うけた さい、せっきゃくすたっふが とるべき たいどは どれですか。',
    [
      ['すぐに 断るのではなく どうしたら 応えられるか 考え、判断できなければ 上司に 相談する', 'すぐに ことわるのではなく どうしたら こたえられるか かんがえ、はんだんできなければ じょうしに そうだんする', 'Jangan langsung menolak; pikirkan cara memenuhinya, atau konsultasikan kepada atasan jika tak bisa memutus'],
      ['ルールブックに ないので その場で すぐ 「無理です」と 断る', 'るーるぶっくに ないので そのばで すぐ 「むりです」と ことわる', 'Langsung menjawab "tidak mungkin" saat itu juga'],
      ['自分の 判断だけで 無料サービスを 無制限に 与える', 'じぶんの はんだんだけで むりょうさーびすを むせいげんに あたえる', 'Memberikan kompensasi gratis tak terbatas tanpa lapor'],
      ['聞こえない ふりをして その場から 離れる', 'きこえない ふりをして そのばから はなれる', 'Berpura-pura tidak mendengar dan pergi'],
    ],
    0,
    'Sesuai Bab 3 (P.39 SSW 2), hindari langsung menolak; upayakan mencari solusi terlebih dulu dan konsultasikan dengan atasan apabila di luar wewenang.',
    'Jangan langsung tolak → cari solusi / konsultasi atasan (上司に相談).'
  ),
  q(
    'hotel-sim2-31',
    'gakka',
    'Customer Service · Menunjukkan Arah di Peta',
    'Pilih gerakan tangan yang sopan saat menunjuk rute di peta untuk tamu.',
    '地図を 使って お客様に 道案内を する際の 手の 動かし方は どれですか。',
    'ちずを つかって おきゃくさまに みちあんないを するさいの ての うごかしかたは どれですか。',
    [
      ['手のひらを 上に 向け、4本の 指を そろえて ご案内する', 'てのひらを うえに むけ、4ほんの ゆびを そろえて ごあんないする', 'Telapak tangan menghadap ke atas dengan 4 jari dirapatkan'],
      ['人差し指 1本だけで 地図を 強く 突く', 'ひとさしゆび 1ぽんだけで ちずを つよく つく', 'Menunjuk langsung memakai satu jari telunjuk'],
      ['ペン先で お客様の 顔の前を 指す', 'ぺんさきで おきゃくさまの かおのまえを さす', 'Menunjuk ke arah wajah tamu menggunakan ujung pena'],
      ['手は 使わず あごを 動かして 方向を 示す', 'ては つかわず あごを うごかして ほうこうを しめす', 'Memberi isyarat arah menggunakan dagu'],
    ],
    0,
    'Sesuai Bab 3 (P.40 poin ⑥ SSW 2), menunjuk dengan telapak tangan terbuka menghadap ke atas dan empat jari dirapatkan dianggap sopan.',
    'Arahkan peta/ruangan: telapak menghadap ke atas, 4 jari dirapatkan.'
  ),

  // --- BAB 04: RESTAURANT SERVICE, SAKE/WINE, HALAL/VEGAN, F&B/FL% (10 soal) ---
  q(
    'hotel-sim2-32',
    'gakka',
    'Restaurant · Layanan Proaktif & Kehati-hatian',
    'Pilih tugas pengamatan proaktif staf restoran saat sedang melayani tamu di ruang makan.',
    'レストランでの 接客中に 求められる、状況に 応じた 動きとして 正しいものは どれですか。',
    'れすとらんでの せっきゃくちゅうに もとめられる、じょうきょうに おうじた うごきとして ただしいものは どれですか。',
    [
      ['食べ終わった お皿を下げる・水やワインを つぎ足す・フォークを 落としたら すぐ 新しいものを 用意する', 'たべおわった おさらをさげる・みずやわいんを つぎたす・ふぉーくを おとしたら すぐ あたらしいものを よういする', 'Angkat piring kosong, tambah air/anggur, dan segera ganti sendok/garpu yang terjatuh'],
      ['お客様から 大声で 呼ばれるまで キッチンの 奥に 隠れている', 'おきゃくさまから おおごえで よばれるまで きっちんの おくに かくれている', 'Bersembunyi di dapur sampai tamu berteriak memanggil'],
      ['落ちた フォークを ナプキンで 拭いて そのまま 戻す', 'おちた ふぉーくを なぷきんで ふいて そのまま もどす', 'Mengelap garpu yang jatuh ke lantai lalu mengembalikannya'],
      ['食べる 途中の お皿を 確認せず 勝手に 下げる', 'たべる とちゅうの おさらを かくにんせず かってに さげる', 'Langsung mengambil piring saat tamu belum selesai'],
    ],
    0,
    'Sesuai Bab 4 (P.45 SSW 2), staf harus peka terhadap perubahan kecil di meja tamu dan segera bertindak (angkat piring kosong, isi ulang minuman, ganti alat makan jatuh).',
    'Kepekaan staf restoran = antisipasi piring kosong, minuman, & alat makan jatuh.'
  ),
  q(
    'hotel-sim2-33',
    'gakka',
    'Restaurant · Nihonshu & Wine',
    'Pilih pasangan istilah cara minum Nihonshu (日本酒) dan ragam anggur (ワイン) yang tepat.',
    'レストランで 提供する 「日本酒」と 「ワイン」の 説明として 正しい ものは どれですか。',
    'れすとらんで ていきょうする 「にほんしゅ」と 「わいん」の せつめいとして ただしい ものは どれですか。',
    [
      ['日本酒は 冷酒・常温・燗酒の 飲み方があり、赤ワインには メルロー・カベルネ・ピノノワール、白には シャルドネ等が ある', 'にほんしゅは れいしゅ・じょうおん・かんざけの のみかたがあり、あかわぃんには めるろー・かべるね・ぴののわーる、しろには しゃるどねとうが ある', 'Nihonshu diminum dingin (冷酒), suhu ruang (常温), hangat (燗酒); anggur merah a.l. Merlot/Cabernet/Pinot Noir, putih a.l. Chardonnay'],
      ['シャルドネと リースリングは 赤ワインの 代表銘柄である', 'しゃるどねと りーすりんぐは あかわぃんの だいひょうめいがらである', 'Chardonnay dan Riesling adalah varietas anggur merah'],
      ['燗酒とは 氷を いっぱいに 入れて 凍らせて 飲む 日本酒である', 'かんざけとは こおりを いっぱいに いれて こおらせて のむ にほんしゅである', 'Kanzake adalah sake yang dibekukan dengan es batu'],
      ['日本酒の 主原料は ぶどうと 砂糖のみである', 'にほんしゅの しゅげんりょうは ぶどうと さとうのみである', 'Bahan utama Nihonshu hanya anggur dan gula'],
    ],
    0,
    'Sesuai Bab 4 (P.48 SSW 2): Nihonshu berbahan beras (酒米)・koji・air, disajikan dingin (冷酒), suhu ruang (常温), atau hangat (燗酒). Anggur putih: Chardonnay, Riesling, Sauvignon Blanc; merah: Merlot, Cabernet Sauvignon, Pinot Noir, Syrah.',
    'Sake: 冷酒・常温・燗酒; Anggur putih: Chardonnay/Riesling; Merah: Merlot/Cabernet/Pinot Noir.'
  ),
  q(
    'hotel-sim2-34',
    'gakka',
    'Restaurant · 地産地消 & Masakan Jepang',
    'Pilih pengertian istilah 「地産地消（ちさんちしょう）」 yang sering muncul pada tema Washoku.',
    '和食の メニュー構成で 重視される 「地産地消」とは どのような 意味ですか。',
    'わしょくの めにゅーこうせいで じゅうしされる 「ちさんちしょう」とは どのような いみですか。',
    [
      ['その地域で 生産された 農作物や 水産物を その地域の 食材として 中心に 使用すること', 'そのちいきで せいさんされた のうさくもつや すいさんぶつを そのちいきの しょくざいとして ちゅうしんに しようすること', 'Mengutamakan hasil pertanian & perikanan yang diproduksi di daerah itu sendiri sebagai bahan masakan'],
      ['すべて 外国から 冷凍輸入した 食材だけを 使うこと', 'すべて がいこくから れいとうゆにゅうした しょくざいだけを つかうこと', 'Hanya memakai bahan baku impor beku'],
      ['季節に 関係なく 毎日 同じ 揚げ物だけを 出すこと', 'きせつに かんけいなく まいにち おなじ あげものだけを だすこと', 'Menyajikan gorengan sama setiap hari tanpa memperhatikan musim'],
      ['地元のお客様には 料理を 提供しないこと', 'じもとのおきゃくさまには りょうりを ていきょうしないこと', 'Tidak melayani tamu penduduk lokal'],
    ],
    0,
    'Sesuai Bab 4 (P.49 SSW 2), 地産地消 berarti memanfaatkan hasil bumi dan laut daerah setempat bersama bahan musiman (旬の食材).',
    '地産地消 = konsumsi hasil pertanian/perikanan daerah setempat.'
  ),
  q(
    'hotel-sim2-35',
    'gakka',
    'Restaurant · Standar Makanan Halal',
    'Pilih ketentuan yang BENAR mengenai standar pangan Halal bagi tamu Muslim (ムスリム).',
    'イスラム教徒向けの 「ハラール食品」の 基準として 正しい ものは どれですか。',
    'いすらむきょうとむけの 「はらーるしょくひん」の きじゅんとして ただしい ものは どれですか。',
    [
      ['豚肉・豚由来成分と 飲料用アルコールが 未使用で、豚以外の 動物原料は ハラール認証が必要（卵・乳は除く）', 'ぶたにく・ぶたゆらいせいぶんと いんりょうようあるこーるが みしようで、ぶたいがいの どうぶつげんりょうは はらーるにんしょうがひつよう（たまご・にゅうはのぞく）', 'Tanpa babi/turunannya dan alkohol minuman; bahan hewani selain babi wajib bersertifikat Halal (kecuali telur & susu)'],
      ['料理の 香り付けに みりんや 日本酒なら 自由に使ってよい', 'りょうりの かおりづけに みりんや にほんしゅなら じゆうにつかってよい', 'Boleh memakai mirin dan sake untuk aroma masakan'],
      ['牛肉と 鶏肉は ハラール認証が なくても 問題ない', 'ぎゅうにくと とりにくは はらーるにんしょうが なくても もんだいない', 'Daging sapi dan ayam boleh tanpa sertifikat Halal'],
      ['豚肉の 脂で 炒めた 野菜なら ハラールになる', 'ぶたにくの あぶらで いためた やさいなら はらーるになる', 'Sayuran yang ditumis dengan minyak babi tetap Halal'],
    ],
    0,
    'Sesuai Bab 4 (P.52 SSW 2): ① bebas babi/turunan babi, ② bebas alkohol minuman (termasuk sake/mirin/alkohol umum), ③ bahan hewani non-babi wajib bersertifikat Halal (pengecualian: telur dan susu).',
    'Halal: bebas babi + bebas alkohol + daging non-babi bersertifikat Halal (kecuali telur & susu).'
  ),
  q(
    'hotel-sim2-36',
    'gakka',
    'Restaurant · Vegetarian vs Vegan',
    'Pilih perbedaan utama antara 「ベジタリアン」 dan 「ヴィーガン（完全菜食主義者）」.',
    '「ベジタリアン」と 「ヴィーガン（完全菜食主義者）」の 違いとして 正しい ものは どれですか。',
    '「べじたりあん」と 「ゔぃーがん（かんぜんさいしょくしゅぎしゃ）」の ちがいとして ただしい ものは どれですか。',
    [
      ['ヴィーガンは 肉・魚だけでなく 卵製品や 乳製品など 一切の 動物性食品を 口にしない', 'ゔぃーがんは にく・さかなだけでなく たまごせいひんや にゅうせいひんなど いっさいの どうぶつせいしょくひんを くちにしない', 'Vegan menghindari seluruh produk hewani termasuk telur dan produk olahan susu'],
      ['ヴィーガンは 魚介類だけは 毎日 たくさん 食べる', 'ゔぃーがんは ぎょかいるいだけは まいにち たくさん たべる', 'Vegan memakan ikan laut dalam jumlah banyak'],
      ['ベジタリアンは 肉料理を 中心に 食べる人である', 'べじたりあんは にくりょうりを ちゅうしんに たべるひとである', 'Vegetarian mengutamakan daging merah'],
      ['ヴィーガンと ベジタリアンは まったく 同じ 意味で 卵も 牛乳も 禁止', 'ゔぃーがんと べじたりあんは まったく おなじ いみで たまごも ぎゅうにゅうも きんし', 'Keduanya sama persis tanpa perbedaan'],
    ],
    0,
    'Sesuai Bab 4 (P.52 SSW 2), Vegan (完全菜食主義者) tidak mengonsumsi segala produk hewani sama sekali termasuk produk telur dan susu.',
    'Vegan = bebas 100% produk hewani (termasuk telur, susu, kaldu hewani).'
  ),
  q(
    'hotel-sim2-37',
    'gakka',
    'Restaurant · 8 Alergen Wajib (特定原材料8品目)',
    'Pilih daftar lengkap 8 bahan pangan pemicu alergi wajib (特定原材料8品目) menurut teks resmi SSW 2.',
    '日本の 食品表示で 定められている 「特定原材料 8品目」が すべて 正しく 含まれている ものは どれですか。',
    'にほんの しょくひんひょうじで さだめられている 「とくていげんざいりょう 8ひんもく」が すべて ただしく ふくまれている ものは どれですか。',
    [
      ['卵・牛乳・小麦・そば・落花生・えび・かに・くるみ', 'たまご・ぎゅうにゅう・こむぎ・そば・らっかせい・えび・かに・くるみ', 'Telur, susu, gandum, soba, kacang tanah, udang, kepiting, kenari (walnut)'],
      ['卵・牛乳・米・りんご・バナナ・鶏肉・豚肉・いか', 'たまご・ぎゅうにゅう・こめ・りんご・ばなな・とりにく・ぶたにく・いか', 'Telur, susu, beras, apel, pisang, ayam, babi, cumi'],
      ['小麦・大豆・ごま・鮭・さば・キウイ・桃・牛肉', 'こむぎ・だいず・ごま・さけ・さば・きうい・もも・ぎゅうにく', 'Gandum, kedelai, wijen, salmon, makarel, kiwi, persik, sapi'],
      ['卵・牛乳・小麦・大豆・トマト・ねぎ・にんにく・砂糖', 'たまご・ぎゅうにゅう・こむぎ・だいず・とまと・ねぎ・にんにく・さとう', 'Telur, susu, gandum, kedelai, tomat, bawang, gula'],
    ],
    0,
    'Sesuai Bab 4 (P.53 SSW 2), 特定原材料8品目 mencakup: 卵 (telur), 牛乳 (susu), 小麦 (gandum), そば (soba), 落花生 (kacang tanah), えび (udang), かに (kepiting), dan くるみ (kenari/walnut).',
    '8 Alergen Wajib: 卵・牛乳・小麦・そば・落花生・えび・かに・くるみ.'
  ),
  q(
    'hotel-sim2-38',
    'gakka',
    'Restaurant · Bahan Baku & Drip (肉・魚)',
    'Pilih alasan mengapa penanganan penyimpanan dan pencairan (解凍) daging & ikan harus menghindari 「ドリップ」.',
    '安全衛生管理において、生鮮の 肉や 魚から 「ドリップ（赤い液体）」が 出ないように 工夫する 理由は どれですか。',
    'あんぜんえいせいかんりに おいて、せいせんの にくや さかなから 「どりっぷ（あかいえきたい）」が でないように くふうする りゆうは どれですか。',
    [
      ['品質の 劣化や 細菌の 繁殖（食中毒）を 防ぐため', 'ひんしつの れっかや さいきんの はんしょく（しょくちゅうどく）を ふせぐため', 'Mencegah penurunan kualitas dan perkembangbiakan bakteri pemicu keracunan makanan'],
      ['スープの 味を 濃くする ために たくさん 出したほうが よい', 'すーぷの あじを こくする ために たくさん だしたほうが よい', 'Bagus untuk dijadikan kaldu sup'],
      ['室温解凍を すれば ドリップは 完全に 防げる', 'しつおんかいとうを すれば どりっぷは かんぜんに ふせげる', 'Pencairan suhu ruang mencegah drip 100%'],
      ['料理の 彩りを 赤く 鮮やかに するため', 'りょうりの いろどりを あかく あざやかに するため', 'Untuk pewarna merah alami'],
    ],
    0,
    'Sesuai Bab 4 (P.54) & Bab 5 (P.62), mencairkan bahan beku di suhu ruang dilarang (室温解凍を避ける) dan keluarnya drip harus dicegah demi mencegah perkembangbiakan bakteri & penurunan mutu.',
    'Hindari drip & pencairan suhu ruang (室温解凍) untuk cegah keracunan makanan.'
  ),
  q(
    'hotel-sim2-39',
    'gakka',
    'Restaurant · Manajemen Operasional & 食材原価率',
    'Pilih target angka standar umum 「食材原価率」 dan 「FL率」 dalam manajemen operasional restoran.',
    'レストランの 店舗運営管理における 「食材原価率」と 「FL率」の 一般的な 目標・目安の 組み合わせは どれですか。',
    'れすとらんの てんぽうんえいかんりにおける 「しょくざいげんかりつ」と 「FLりつ」の いっぱんてきな もくひょう・めやすの くみあわせは どれですか。',
    [
      ['食材原価率：30% を目標 ／ FL率（食材費＋人件費）：60% 以下を目安', 'しょくざいげんかりつ：30% をもくひょう ／ FLりつ（しょくざいひ＋じんけんひ）：60% いかをめやす', 'Rasio Food Cost target 30% / Rasio FL (Food + Labor) maksimal 60%'],
      ['食材原価率：60% を目標 ／ FL率：90% 以上を目安', 'しょくざいげんかりつ：60% をもくひょう ／ FLりつ：90% いじょうをめやす', 'Food Cost 60% / FL ≥ 90%'],
      ['食材原価率：10% ／ FL率：20% 以下', 'しょくざいげんかりつ：10% ／ FLりつ：20% いか', 'Food Cost 10% / FL ≤ 20%'],
      ['食材原価率：50% ／ FL率：80% 以下', 'しょくざいげんかりつ：50% ／ FLりつ：80% いか', 'Food Cost 50% / FL ≤ 80%'],
    ],
    0,
    'Sesuai Bab 4 (P.55 SSW 2), target 食材原価率 umum adalah 30%, sedangkan kombinasi biaya bahan baku + biaya tenaga kerja (FL率) dikendalikan agar ≤ 60%.',
    '食材原価率 ≈ 30%; FL率 = (Bahan + Tenaga Kerja) ÷ Omzet ≤ 60%.'
  ),
  q(
    'hotel-sim2-40',
    'gakka',
    'Restaurant · ABC分析 & F&B Control',
    'Pilih tujuan metode 「ABC分析」 dan cakupan tugas 「F&Bコントロール」 bagi manajer restoran.',
    '「ABC分析」と 「F&Bコントロール」の 目的・内容として 正しい ものは どれですか。',
    '「ABCぶんせき」と 「F&Bこんとろーる」の もくてき・ないようとして ただしい ものは どれですか。',
    [
      ['ABC分析は メニューの売上や利益率で ランク分けし利益を改善する手法、F&Bコントロールは 仕入れ・在庫・食品ロスを含め 飲食コストを 管理すること', 'ABCぶんせきは めにゅーのうりあげやりえきりつで らんくわけしりえきをかいぜんするしゅほう、F&Bこんとろーるは しいれ・ざいこ・しょくひんろすをふくめ いんしょくこすとを かんりすること', 'ABC = memeringkat menu berdasarkan omzet/margin untuk tingkatkan profit; F&B Control = kendali pengadaan, stok, kualitas & food loss'],
      ['ABC分析は アルファベット順に 席を 割り当てる 予約手法', 'ABCぶんせきは あるふぁべっとじゅんに せきを わりあてる よやくしゅほう', 'Mengatur urutan meja berdasarkan abjad'],
      ['F&Bコントロールとは ワインを 毎日 無料サービスすること', 'F&Bこんとろーるとは わいんを まいにち むりょうさーびすすること', 'Memberikan anggur gratis setiap hari'],
      ['どちらも レストランの 閉店作業の 清掃だけを指す', 'どちらも れすとらんの へいてんさぎょうの せいそうだけをさす', 'Keduanya hanya merujuk pada pembersihan akhir'],
    ],
    0,
    'Sesuai Bab 4 (P.55 SSW 2), ABC分析 memetakan kontribusi laba tiap menu, sedangkan F&B Control mengelola kualitas, pembelian, stok, serta pengurangan food waste (食品ロス).',
    'ABC分析 = ranking menu profit; F&B Control = mutu, beli, stok, kurangi food loss.'
  ),
  q(
    'hotel-sim2-41',
    'gakka',
    'Restaurant · Tanggung Jawab Manajer Restoran',
    'Pilih peran penting yang dituntut dari seorang manajer restoran (店長・マネージャー) menurut Bab 4 SSW 2.',
    'レストランの 責任者（マネージャーや 店長）に 求められる 役割として 正しい ものは どれですか。',
    'れすとらんの せきにんしゃ（まねじゃーや てんちょう）に もとめられる やくわりとして ただしい ものは どれですか。',
    [
      ['料理・サービス・衛生管理・クレーム対応などの 全体責任に加え、従業員教育や 顧客管理など 部下の 指導者・店舗管理者としての 役割', 'りょうり・さーびす・えいせいかんり・くれーむたいおうなどの ぜんたいせきにんにくわえ、じゅうぎょういんきょういくや こきゃくかんりなど ぶかの しどうしゃ・てんぽかんりしゃとしての やくわり', 'Penanggung jawab penuh layanan/masakan/higienitas/komplain plus pembina bawahan (pelatihan staf) dan pengelola toko'],
      ['キッチンで 洗い物だけをして 他の 部下には 何も 教えない', 'きっちんで あらいものだけをして ほかの ぶかには なにも おしえない', 'Hanya mencuci piring tanpa membina tim'],
      ['利益目標を 無視して 高級食材を 無計画に 仕入れる', 'りえきもくひょうを むしして こうきゅうしょくざいを むけいかくに しいれる', 'Membeli bahan mahal tanpa menghitung margin'],
      ['衛生ルールを 守らず スピードだけを 優先させる', 'えいせいるーるを まもらず すぴーどだけを ゆうせんさせる', 'Mengabaikan higienitas demi kecepatan'],
    ],
    0,
    'Sesuai Bab 4 pembukaan (P.44 SSW 2), manajer restoran bertindak sebagai penanggung jawab menyeluruh (料理・サービス・衛生・クレーム), pembina staf (従業員教育), dan pengelola operasional/pelanggan.',
    'Manajer restoran = penanggung jawab layanan/higiene + pembina staf + kontrol profit/omzet.'
  ),

  // --- BAB 05: SAFETY, HYGIENE, KEBAKARAN, NOROVIRUS, HACCP, UD (9 soal) ---
  q(
    'hotel-sim2-42',
    'gakka',
    'Safety · 2方向避難 & Pelatihan Kebakaran',
    'Pilih aturan jumlah pelatihan kebakaran (消防訓練) per tahun dan prinsip jalur evakuasi gedung penginapan.',
    '旅館・ホテルに 義務付けられている 「消防訓練」の 回数と 避難通路の 確認基準は どれですか。',
    'りょかん・ほてるに ぎむづけられている 「しょうぼうくんれん」の かいすうと ひなんつうろの かくにんきじゅんは どれですか。',
    [
      ['年に 2回以上 消防訓練（消火・避難・通報）を 実施し、常に 2方向避難が 可能か 確認する', 'ねんに 2かいいじょう しょうぼうくんれん（しょうか・ひなん・つうほう）を じっしし、つねに 2ほうこうひなんが かのうか かくにんする', 'Minimal 2 kali setahun (pemadaman, evakuasi, pelaporan) & selalu pastikan jalur evakuasi 2 arah'],
      ['5年に 1回 実施し、非常口は 1つだけ あれば よい', '5ねんに 1かい じっしし、ひじょうぐちは 1つだけ あれば よい', 'Sekali dalam 5 tahun dan cukup 1 pintu darurat'],
      ['自動火災報知設備は 夜間だけ スイッチを 切る', 'じどうかさいほうちせつびは やかんだけ すいっちを きる', 'Mematikan detektor kebakaran saat malam hari'],
      ['消火器の 場所は 新人スタッフには 教えなくてよい', 'しょうかきの ばしょは しんじんすたっふには おしえなくてよい', 'Tidak perlu memberitahu staf baru lokasi APAR'],
    ],
    0,
    'Sesuai Bab 5 (P.59–60 SSW 2), latihan 消防訓練 (消火・避難・通報) wajib minimal 2x per tahun, detektor kebakaran beroperasi 24 jam, dan akses evakuasi 2 arah (2方向避難) wajib dicek rutin.',
    '消防訓練 min. 2x/tahun (消火・避難・通報) + cek 2方向避難 + detektor 24 jam.'
  ),
  q(
    'hotel-sim2-43',
    'gakka',
    'Safety · Batas APAR vs Hidran Gedung',
    'Pilih batas kemampuan pemadaman awal menggunakan APAR (消火器) sebelum beralih ke hidran dalam gedung (屋内消火設備).',
    '火災発見時、消火器に よる 初期消火が 可能な 目安は いつまでですか。',
    'かさいはっけんじ、しょうかきに よる しょきしょうかが かのうな めやすは いつまでですか。',
    [
      ['天井に 火が 移る前まで（それ以降は 屋内消火設備または避難）', 'てんじょうに ひが うつるまえまで（それいこうは おくないしょうかせつびまたはひなん）', 'Sampai sebelum api menjalar ke langit-langit (天井に火が移る前まで)'],
      ['建物全体が 燃え尽きた あと', 'たてものぜんたいが もえつきた あと', 'Setelah seluruh gedung terbakar'],
      ['煙で 前が 全く 見えなくなった あと', 'けむりで まえが まったく みえなくなった あと', 'Setelah asap memenuhi lorong'],
      ['1階の ロビーから 10階まで 火が 広がってから', '1かいの ろびーから 10かいまで ひが ひろがってから', 'Setelah api menyebar ke 10 lantai'],
    ],
    0,
    'Sesuai Bab 5 (P.61 SSW 2), APAR efektif untuk pemadaman dini sebelum api mencapai langit-langit (天井に火が移る前まで); setelah itu gunakan 屋内消火設備 atau evakuasi segera.',
    'Batas APAR = sebelum api menjalar ke langit-langit (天井).'
  ),
  q(
    'hotel-sim2-44',
    'gakka',
    'Safety · Staf Sakit (37.5°C)',
    'Pilih tindakan tepat apabila staf merasa demam ≥37,5°C, sakit tenggorokan, diare, atau sakit perut saat hendak kerja atau di tengah shift.',
    '出勤前や 勤務中に 37.5度以上の 発熱・咳・下痢・腹痛などの 体調不良が あった とき、どう すべきですか。',
    'しゅっきんまえや きんむちゅうに 37.5どいじょうの はつねつ・せき・げり・ふくつうなどの たいちょうふりょうが あった とき、どう すべきですか。',
    [
      ['「これくらい大丈夫」と 自己判断せず、すぐに 上司や 同僚に 伝え 休む・退勤する', '「これくらいだいじょうぶ」と じこはんだんせず、すぐに じょうしや どうりょうに つたえ やすむ・たいきんする', 'Jangan memutuskan sendiri aman; segera lapor ke atasan/rekan lalu istirahat atau pulang lebih awal'],
      ['忙しい日なので 黙って 薬を 飲んで キッチンで 調理を 続ける', 'いそがしいひなので だまって くすりを のんで きっちんで ちょうりを つづける', 'Diam saja meminum obat dan terus memasak saat ramai'],
      ['マスクを せずに お客様の 部屋を 清掃する', 'ますくを せずに おきゃくさまの へやを せいそうする', 'Tetap membersihkan kamar tamu tanpa masker'],
      ['退勤せず 休憩室で 夜まで 寝て待つ', 'たいきんせず きゅうけいしつで よるまで ねてまつ', 'Tidur di ruang istirahat hingga malam tanpa melapor'],
    ],
    0,
    'Sesuai Bab 5 (P.61 SSW 2), gejala seperti batuk, sakit tenggorokan, demam ≥37,5°C, diare, atau sakit perut dilarang ditahan sendiri; wajib segera lapor atasan/rekan.',
    'Demam ≥37,5°C / diare / sakit perut → jangan putuskan sendiri, lapor atasan & istirahat.'
  ),
  q(
    'hotel-sim2-45',
    'gakka',
    'Safety · Orang/Benda Mencurigakan & DM Data',
    'Pilih prosedur aman ketika menemukan benda/orang mencurigakan di hotel atau mendapat tugas mengirim surat promosi (DM).',
    '館内で 不審物や 不審者を 見つけた ときの 対応と、DM配信などの 顧客データの 扱いで 正しい ものは どれですか。',
    'かんないで ふしんぶつや ふしんしゃを みつけた ときの たいおうと、DMはいしんなどの こきゃくでーたの あつかいで ただしい ものは どれですか。',
    [
      ['不審物・不審者は 1人ではなく 複数人で 対応し 必要に応じ警察へ通報 ／ 顧客データは 自宅のPCに コピーして 持ち帰らない', 'ふしんぶつ・ふしんしゃは 1りではなく ふくすうにんで たいおうし ひつようにおうじけいさつへつうほう ／ こきゃくでーたは じたくのPCに こぴーして もちかえらない', 'Tangani orang/benda mencurigakan oleh beberapa orang (複数人) & lapor polisi jika perlu; jangan bawa pulang data pelanggan'],
      ['不審物は まず 1人で 開けて 中身を 確認する', 'ふしんぶつは まず 1りで あけて なかみを かくにんする', 'Buka benda mencurigakan sendirian terlebih dulu'],
      ['自宅テレワークのために 顧客リストを USBで 持ち帰る', 'じたくてれわーくのために こきゃくりすとを USBで もちかえる', 'Membawa pulang daftar pelanggan via USB untuk kerja di rumah'],
      ['不審者が いたら 大声で 追いかけずに 目を つぶる', 'ふしんしゃが いたら おおごえで おいかけずに めを つぶる', 'Mengabaikan orang mencurigakan yang masuk area staf'],
    ],
    0,
    'Sesuai Bab 5 (P.60–61 SSW 2): benda/orang mencurigakan ditangani bersama beberapa staf (複数人) dan lapor polisi; data pelanggan tidak boleh disalin ke laptop pribadi/dibawa pulang.',
    'Benda/orang mencurigakan = 複数人; Data DM = dilarang dibawa pulang.'
  ),
  q(
    'hotel-sim2-46',
    'gakka',
    'Hygiene · Penanganan Muntahan (Norovirus)',
    'Pilih prosedur pembersihan dan disinfeksi ketika ditemukan muntahan (吐瀉物) tamu di koridor hotel.',
    '館内で お客様の 吐瀉物（おう吐物）が 見つかった ときの 正しい 処置は どれですか。',
    'かんないで おきゃくさまの としゃぶつ（おうとぶつ）が みつかった ときの ただしい しょちは どれですか。',
    [
      ['ノロウイルスを 疑い、素手・マスクなしを 避け、次亜塩素酸ナトリウムで 消毒し できるだけ 少人数で 処理する', 'のろういるすを うたがい、すで・ますくなしを さけ、じあえんそさんなとりうむで しょうどくし できるだけ しょうにんずうで しょりする', 'Curigai Norovirus, wajib masker/sarung tangan, disinfeksi Natrium Hipoklorit, tangani sesedikit mungkin personel'],
      ['アルコールスプレーだけを 吹きかけて 素手で 拭く', 'あるこーるすぷれーだけを ふきかけて すでで ふく', 'Cukup semprot alkohol dan lap dengan tangan kosong'],
      ['スタッフ 全員 10人ほど 集まって 一斉に 清掃する', 'すたっふ ぜんいん 10にんほど あつまって いっせいに せいそうする', 'Mengumpulkan banyak staf sekaligus di area muntahan'],
      ['水を 流して モップで 館内全体に 広げる', 'みずを ながして もっぷで かんないぜんたいに ひろげる', 'Menyiram dengan air dan mengepelnya ke koridor lain'],
    ],
    0,
    'Sesuai Bab 5 (P.61 SSW 2), muntahan berisiko Norovirus (tahan terhadap alkohol biasa); wajib memakai masker/sarung tangan, mendisinfeksi dengan Natrium Hipoklorit (次亜塩素酸ナトリウム), dan membatasi jumlah staf (少人数) agar penularan tak meluas.',
    'Muntahan → curigai Norovirus → sarung tangan + masker + 次亜塩素酸ナトリウム + 少人数.'
  ),
  q(
    'hotel-sim2-47',
    'gakka',
    'Hygiene · HACCP, Suhu Kulkas & 3 Prinsip',
    'Pilih pedoman tepat mengenai suhu lemari es, HACCP, dan 3 prinsip pencegahan keracunan makanan.',
    '衛生管理における HACCP、冷蔵庫の 温度、および 「食中毒予防の三原則」の 正しい 組み合わせは どれですか。',
    'えいせいかんりにおける HACCP、れいぞうこの おんど、および 「しょくちゅうどくよぼうのさんげんそく」の ただしい くみあわせは どれですか。',
    [
      ['冷蔵庫は 2〜5℃ ／ 三原則は 「つけない・増やさない・やっつける」', 'れいぞうこは 2〜5℃ ／ さんげんそくは 「つけない・ふやさない・やっつける」', 'Kulkas 2–5°C / 3 Prinsip: Jangan tempelkan · Jangan biakkan · Musnahkan'],
      ['冷蔵庫は 10〜15℃ ／ 三原則は 「冷やす・残す・隠す」', 'れいぞうこは 10〜15℃ ／ さんげんそくは 「ひやす・のこす・かくす」', 'Kulkas 10–15°C / 3 Prinsip: Dinginkan · Sisakan · Sembunyikan'],
      ['冷蔵庫は -20℃ ／ 三原則は 「洗う・乾かす・並べる」', 'れいぞうこは -20℃ ／ さんげんそくは 「あらう・かわかす・ならべる」', 'Kulkas -20°C / 3 Prinsip: Cuci · Keringkan · Susun'],
      ['冷蔵庫の 温度管理は 保健所の 指導と 無関係である', 'れいぞうこの おんどかんりは ほけんじょの しどうと むかんけいである', 'Pengelolaan suhu kulkas tak berkaitan dengan Hokenjo'],
    ],
    0,
    'Sesuai Bab 5 (P.62 SSW 2): di bawah arahan Hokenjo terapkan HACCP, jaga suhu kulkas 2–5°C, dan pegang 3 prinsip: つけない (jangan menempel), 増やさない (jangan berkembang biak), やっつける (basmi dengan pemanasan).',
    'Kulkas 2–5°C · HACCP · 3 Prinsip: つけない・増やさない・やっつける.'
  ),
  q(
    'hotel-sim2-48',
    'gakka',
    'Hygiene · Jenis Bakteri & Virus Keracunan',
    'Pilih pasangan yang BENAR antara penyebab keracunan makanan (ノロウイルス, サルモネラ菌, O157) dan sumbernya.',
    '食中毒の 主な 原因菌・ウイルスと その原因食材などの 組み合わせとして 正しいものは どれですか。',
    'しょくちゅうどくの おもな げんいんきん・ういるすと そのげんいんしょくざいなどの くみあわせとして ただしいものは どれですか。',
    [
      ['ノロウイルス：カキ等の二枚貝（11〜2月多発）／ サルモネラ菌：卵料理 ／ O157：生肉・野菜・手洗い不足等', 'のろういるす：かきなどのにまいがい（11〜2がつたはつ）／ さるもねらきん：たまごりょうり ／ O157：なまにく・やさい・てあらいふそくとう', 'Norovirus: kerang/tiram (Nov–Feb) / Salmonella: olahan telur / O157: daging mentah, sayur & kurang cuci tangan'],
      ['ノロウイルス：パン ／ サルモネラ菌：コーヒー ／ O157：塩', 'のろういるす：ぱん ／ さるもねらきん：こーひー ／ O157：しお', 'Norovirus: roti / Salmonella: kopi / O157: garam'],
      ['ノロウイルスは 真夏の 8月にしか 発生しない', 'のろういるすは まなつの 8がつにしか はっせいしない', 'Norovirus hanya muncul di bulan Agustus'],
      ['サルモネラ菌は すべて 温泉の 塩素が 原因である', 'さるもねらきんは すべて おんせんの えんそが げんいんである', 'Salmonella berasal dari klorin onsen'],
    ],
    0,
    'Sesuai Bab 4 (P.54) & Bab 5 (P.62 SSW 2): Norovirus sering berasal dari kerang bercangkang dua (二枚貝) khususnya musim dingin Nov–Feb; Salmonella dari makanan berbahan telur; O157 dari daging/sayur mentah & buruknya higienitas cuci tangan.',
    'Norovirus = tiram/kerang (Nov–Feb); Salmonella = telur; O157 = daging mentah/cuci tangan kurang.'
  ),
  q(
    'hotel-sim2-49',
    'gakka',
    'Hygiene & Facility · Pemandian Air Panas (温泉) & Peralatan',
    'Pilih ketentuan sanitasi pemandian sirkulasi (循環温泉) dan pelaporan kerusakan fasilitas (施設管理).',
    '循環利用している 温泉の 衛生管理と、館内設備の 不備を 発見した 際の 対応は どれですか。',
    'じゅんかんりようしている おんせんの えいせいかんりと、かんないせつびの ふびを はっけんした さいの たいおうは どれですか。',
    [
      ['温泉は 塩素を 使用して 定期的に 殺菌し、設備の 不備は 速やかに 施設担当者に 連絡する', 'おんせんは えんそを しようして ていきてきに さっきんし、せつびの ふびは すみやかに しせつたんとうしゃに れんらくする', 'Onsen sirkulasi disterilkan rutin dengan klorin (塩素), dan kerusakan fasilitas segera dilaporkan ke teknisi gedung'],
      ['温泉には 殺菌剤を 絶対に入れず、設備が 壊れても 客の 怪我まで 待つ', 'おんせんには さっきんざいを ぜったいにいれず、せつびが こわれても きゃくの けがまで まつ', 'Dilarang mensterilkan onsen dan membiarkan kerusakan fasilitas'],
      ['手すり設置の リクエストは 記録せず 忘れてよい', 'てすりせっちの りくえすとは きろくせず わすれてよい', 'Permintaan pegangan tangga tidak perlu dicatat'],
      ['バックヤードは 清掃せず 物資を 床に 散らかしておく', 'ばっくやーどは せいそうせず ぶっしを ゆかに ちらかしておく', 'Membiarkan area belakang berantakan'],
    ],
    0,
    'Sesuai Bab 5 (P.62–63 SSW 2): onsen sirkulasi wajib disterilkan berkala memakai klorin (塩素); kerusakan kecil dapat berakibat kecelakaan fatal sehingga wajib segera melapor ke 施設担当者.',
    'Onsen sirkulasi = steril klorin (塩素); Kerusakan alat/gedung = segera lapor 施設担当者.'
  ),
  q(
    'hotel-sim2-50',
    'gakka',
    'Facility · ユニバーサルデザイン (Universal Design)',
    'Pilih arti yang tepat dari 「ユニバーサルデザイン（Universal Design）」 dalam perancangan fasilitas hotel.',
    '施設管理で 求められる 「ユニバーサルデザイン」の 考え方として 正しい ものは どれですか。',
    'しせつかんりで もとめられる 「ゆにばーさるでざいん」の かんがえかたとして ただしい ものは どれですか。',
    [
      ['年齢や 性別、障害の 有無などを 問わず、誰でも 利用しやすい 施設・製品を 設計すること', 'ねんれいや せいべつ、しょうがいの うむなどを とわず、だれでも りようしやすい しせつ・せいひんを せっけいすること', 'Merancang fasilitas & produk yang mudah digunakan oleh siapa saja tanpa memandang usia, gender, atau disabilitas'],
      ['VIPの お客様だけが 入れる 秘密の 通路を 設計すること', 'VIPの おきゃくさまだけが はいれる ひみつの つうろを せっけいすること', 'Desain khusus ruang rahasia tamu VIP'],
      ['若者向けに 階段だけを 増やして スロープを なくすこと', 'わかものむけに かいだんだけを ふやして すろーぷを なくすこと', 'Menghapus jalur landai (slope)'],
      ['すべての 看板を 日本語の 漢字だけで 統一すること', 'すべての かんばんを にほんごの かんじだけで とういつすること', 'Membuat semua papan petunjuk hanya dengan kanji sulit'],
    ],
    0,
    'Sesuai Bab 5 (P.63 SSW 2), Universal Design merancang fasilitas/produk yang ramah bagi semua orang tanpa membedakan usia, gender, maupun disabilitas.',
    'Universal Design = ramah & mudah dipakai oleh semua orang tanpa batas usia/gender/disabilitas.'
  ),

  // ==========================================
  // 実技試験 / 判断等試験 (PRAKTIK, KASUS & HITUNGAN) — 20 SOAL (4 OPSI)
  // Termasuk 6 diagram visual Prometric + kasus hitungan KPI & manajerial
  // ==========================================
  q(
    'hotel-sim2-51',
    'jitsugi',
    'Praktik · Check-in WNA & Privasi Kamar',
    'Perhatikan dokumen check-in di gambar. Bila ada tamu WNA datang check-in dan kebetulan ada pengantar non-menginap menanyakan nomor kamarnya nanti, apa prosedur lengkap yang benar?',
    '図の チェックイン書類を 確認します。外国人のお客様の 受付時、また 後から 知人が 「部屋番号を 教えてほしい」と 来た場合の 正しい 対応の 組み合わせは どれですか。',
    'ずの ちぇっくいんしょるいを かくにんします。がいこくじんのおきゃくさまの うけつけじ、また あとから ちじんが 「へやばんごうを おしえてほしい」と きたばあいの ただしい たいおうの くみあわせは どれですか。',
    [
      ['パスポートの コピー保管＋宿帳記入、キーは 両手で 相手正面に 渡し、部屋番号は ご本人に 確認・了解後に 伝える', 'ぱすぽーとの こぴーほかん＋やどちょうきにゅう、きーは りょうてで あいてしょうめんに わたし、へやばんごうは ごほんにんに かくにん・りょうかいごに つたえる', 'Simpan salinan paspor + isi 宿帳, serahkan kunci dua tangan menghadap tamu, dan minta izin tamu dahulu sebelum beri nomor kamar ke kenalan'],
      ['パスポートコピーは 不要、部屋番号は 知人なら 確認せずに すぐ 教える', 'ぱすぽーとこぴーは ふよう、へやばんごうは ちじんなら かくにんせずに すぐ おしえる', 'Tanpa salinan paspor dan langsung beri nomor kamar ke penanya'],
      ['宿帳に 名前を 書いたら パスポート原本を チェックアウトまで 預かっておく', 'やどちょうに なまえを かいたら ぱすぽーとげんぽんを ちぇっくあうとまで あずかっておく', 'Menahan paspor asli tamu hingga check-out'],
      ['ルームキーの 番号札を 声に 出して 読み上げてから 渡す', 'るーむきーの ばんごうふだを こえに だして よみあげてから わたす', 'Membacakan nomor kamar dengan lantang di lobi'],
    ],
    0,
    'Sesuai Bab 1 SSW 2 (P.16 & P.20), WNA wajib difotokopi paspornya dan mengisi 宿帳 (bukan menahan paspor asli); kunci diserahkan menghadap tamu dengan 2 tangan tanpa menyebut nomor kamar keras-keras; pihak ketiga wajib melalui izin tamu.',
    'Fotokopi paspor + 宿帳 + kunci 2 tangan + izin tamu sebelum ungkap nomor kamar.',
    { visual: 'hotel-checkin-passport' }
  ),
  q(
    'hotel-sim2-52',
    'jitsugi',
    'Praktik · Evaluasi Sudut Ojigi Tim',
    'Perhatikan diagram sudut membungkuk A, B, C. Manajer restoran mengaudit staf: saat menyapa tamu yang baru tiba vs saat berpapasan di lorong vs saat meminta maaf atas salah sajian.',
    '図の おじぎ（A・B・C）について、①廊下ですれ違う時 ②お客様をお迎えする時 ③料理ミスでお詫びする時 の 正しい 順番は どれですか。',
    'ずの おじぎ（A・B・C）について、①ろうかですれちがうとき ②おきゃくさまをおむかえするとき ③りょうりみすでおわびするとき の ただしい じゅんばんは どれですか。',
    [
      ['① A（約15°） → ② B（約30°） → ③ C（約45°）', '① A（やく15°） → ② B（やく30°） → ③ C（やく45°）', '① A (15°) → ② B (30°) → ③ C (45°)'],
      ['① C（約45°） → ② A（約15°） → ③ B（約30°）', '① C（やく45°） → ② A（やく15°） → ③ B（やく30°）', '① C (45°) → ② A (15°) → ③ B (30°)'],
      ['① B（約30°） → ② C（約45°） → ③ A（約15°）', '① B（やく30°） → ② C（やく45°） → ③ A（やく15°）', '① B (30°) → ② C (45°) → ③ A (15°)'],
      ['① A（約15°） → ② C（約45°） → ③ B（約30°）', '① A（やく15°） → ② C（やく45°） → ③ B（やく30°）', '① A (15°) → ② C (45°) → ③ B (30°)'],
    ],
    0,
    'Sesuai Bab 3 (P.38 SSW 2): ① berpapasan/mendekat meja = A (会釈 15°); ② menyambut tamu = B (普通礼・敬礼 30°); ③ meminta maaf & melepas pulang = C (最敬礼 45°).',
    '15° (A) berpapasan · 30° (B) sambut · 45° (C) maaf & melepas pulang.',
    { visual: 'hotel-ojigi-angles' }
  ),
  q(
    'hotel-sim2-53',
    'jitsugi',
    'Praktik · Audit Tata Letak Washoku (一汁三菜)',
    'Perhatikan tata letak A–D pada nampan Washoku. Staf baru menaruh 「主菜」 di C dan 「副菜」 di D. Bagaimana koreksi manajer yang tepat?',
    '図の 和食（一汁三菜）の 配膳で、新人が 「主菜」を C（左奥）、「副菜」を D（右奥）に 置いてしまいました。正しい 位置は どれですか。',
    'ずの わしょく（いちじゅうさんさい）の はいぜんで、しんじんが 「しゅさい」を C（ひだりおく）、「ふくさい」を D（みぎおく）に おいてしまいました。ただしい いちは どれですか。',
    [
      ['主菜は D（右奥）、副菜は C（左奥）に 置き直す（ご飯は A・汁は B）', 'しゅさいは D（みぎおく）、ふくさいは C（ひだりおく）に おきなおす（ごはんは A・しるは B）', 'Lauk utama (主菜) di D (kanan belakang), lauk pendamping (副菜) di C (kiri belakang), nasi A & sup B'],
      ['主菜は A（左手前）、ご飯は D（右奥）に 置き直す', 'しゅさいは A（ひだりてまえ）、ごはんは D（みぎおく）に おきなおす', 'Lauk utama di A dan nasi di D'],
      ['主菜も 副菜も すべて A に 重ねて 置く', 'しゅさいも ふくさいも すべて A に かさねて おく', 'Keduanya ditumpuk di A'],
      ['現在の C に 主菜・D に 副菜のままで 正しい', 'げんざいの C に しゅさい・D に ふくさいのままで ただしい', 'Posisi C untuk 主菜 dan D untuk 副菜 sudah benar'],
    ],
    0,
    'Sesuai Bab 4 (P.49 SSW 2): dari sudut pandang tamu, A (kiri depan) = ご飯, B (kanan depan) = 汁, C (kiri belakang) = 副菜, dan D (kanan belakang) = 主菜.',
    'A=ご飯, B=汁, C=副菜 (kiri belakang), D=主菜 (kanan belakang).',
    { visual: 'hotel-washoku-layout' }
  ),
  q(
    'hotel-sim2-54',
    'jitsugi',
    'Praktik · Tata Meja & Sinyal Cutlery Barat',
    'Perhatikan diagram 圖①〜③. Seorang tamu sudah menaruh pisau & garpu sejajar ke kanan bawah (図②). Bagaimana respons pramusaji yang benar?',
    '洋食の コース料理中に お客様が ナイフと フォークを 図②のように 揃えて 右下に 置きました。スタッフの 判断として 正しい ものは どれですか。',
    'ようしょくの こーすりょうりちゅうに おきゃくさまが ないふと ふぉーくを ず②のように そろえて みぎしたに おきました。すたっふの はんだんとして ただしい ものは どれですか。',
    [
      ['食事終了の 合図なので お声がけのうえ お皿を 下げ、次の 料理へ 進む', 'しょくじしゅうりょうの あいずなので おこえがけのうえ おさらを さげ、つぎの りょうりへ すすむ', 'Tanda selesai makan → izin menyapa tamu lalu mengangkat piring untuk hidangan berikutnya'],
      ['まだ 食事途中なので お皿には 絶対に 触れない', 'まだ しょくじとちゅうなので おさらには ぜったいに ふれない', 'Tanda masih makan sehingga jangan menyentuh piring'],
      ['バタースプレッダーと 交換して テーブルの 中央へ 並べる', 'ばたーすぷれっだーと こうかんして てーぶるの ちゅうおうへ ならべる', 'Menukarnya dengan butter spreader di tengah meja'],
      ['食事が 不満だという クレームの 合図なので 謝罪する', 'しょくじが ふまんだという くれーむの あいずなので しゃざいする', 'Tanda keluhan terhadap makanan sehingga harus minta maaf'],
    ],
    0,
    'Sesuai Bab 4 (P.51 SSW 2): huruf 八 (図①) berarti masih makan (食事中); sejajar di kanan bawah (図②) berarti telah selesai makan (食事終了後), sehingga staf boleh menyapa dan membereskan piring.',
    '図② (sejajar kanan bawah) = selesai makan → angkat piring & lanjut sajian berikutnya.',
    { visual: 'hotel-youshoku-cutlery' }
  ),
  q(
    'hotel-sim2-55',
    'jitsugi',
    'Praktik · Audit Alergi & Halal di Meja',
    'Perhatikan slip pesanan berikut. Tamu A adalah Muslim (Halal), sementara Tamu B alergi gandum. Apa keputusan tepat untuk kedua tamu?',
    '図の 伝票を 確認してください。ムスリムの お客様A（ハラール希望）と 小麦アレルギーの お客様Bが 「特製天ぷらうどん（みりん・しょう油使用）」を 注文した場合の 判断は どれですか。',
    'ずの でんぴょうを かくにんしてください。むすりむの おきゃくさまA（はらーるきぼう）と こむぎあれるぎーの おきゃくさまBが 「とくせいてんぷらうどん（みりん・しょうゆしよう）」を ちゅうもんした ばあいの はんだんは どれですか。',
    [
      ['みりん（アルコール含有）のため お客様Aにも 不可、うどん・天ぷら衣・しょう油（小麦含有）のため お客様Bにも 不可として 両名に 別メニューを 案内する', 'みりん（あるこーるがんゆう）のため おきゃくさまAにも ふか、うどん・てんぷらころも・しょうゆ（こむぎがんゆう）のため おきゃくさまBにも ふかとして りょうめいに べつめにゅーを あんないする', 'Tidak aman bagi keduanya: Tamu A terhalang alkohol pada mirin, Tamu B terhalang gandum pada udon/tempura/shoyu'],
      ['豚肉が 入っていないので お客様Aには そのまま 出してよい', 'ぶたにくが はいっていないので おきゃくさまAには そのまま だしてよい', 'Aman bagi Tamu A karena tidak ada daging babi'],
      ['うどんの 麺だけ 抜けば お客様Bは つゆを 飲める', 'うどんの めんだけ ぬけば おきゃくさまBは つゆを のめる', 'Tamu B boleh meminum kuah udon saja'],
      ['加熱すれば アルコールも 小麦アレルゲンも すべて 消えるため 問題ない', 'かねつすれば あるこーるも こむぎあれるげんも すべて きえるため もんだいない', 'Aman setelah dipanaskan dengan api besar'],
    ],
    0,
    'Sesuai Bab 4 (P.52–53 SSW 2): mirin mengandung alkohol (melanggar Halal meski tanpa daging babi), sedangkan udon, tepung tempura, dan kecap asin mengandung gandum (小麦).',
    'Mirin = alkohol (non-Halal); Udon/Tempura/Shoyu = gandum (bahaya alergi 小麦).',
    { visual: 'hotel-allergen-halal' }
  ),
  q(
    'hotel-sim2-56',
    'jitsugi',
    'Praktik · Komando Evakuasi Darurat Lantai 5',
    'Perhatikan denah Lantai 5 saat gempa disusul kebakaran di sisi kiri. Sebagai pemimpin jaga, urutan tindakan lengkap mana yang paling tepat?',
    '5階 左側で 火災が 発生した 図の 状況で、現場責任者が 取るべき 一連の 正しい 行動は どれですか。',
    '5かい ひだりがわで かさいが はっせいした ずの じょうきょうで、げんばせきにんしゃが とるべき いちれんの ただしい こうどうは どれですか。',
    [
      ['天井に 火が 移る前なら 消火器で 初期消火しつつ、EVは 絶対使わず 火元から 離れた 非常階段Bへ 避難誘導し、119番に 詳しく 通報する', 'てんじょうに ひが うつるまえなら しょうかきで しょきしょうかしつつ、EVは ぜったいつかわず ひもとから はなれた ひじょうかいだんBへ ひなんゆうどうし、119ばんに くわしく つうほうする', 'Jika api belum capai langit-langit padamkan dengan APAR, arahkan tamu jauhi api lewat Tangga B (bukan EV), dan lapor rinci ke 119'],
      ['消火器は 使わず まず EV（エレベーター）に 全員を 乗せてから 110番する', 'しょうかきは つかわず まず EV（えれべーたー）に ぜんいんを のせてから 110ばんする', 'Naikkan tamu ke EV lalu telepon 110'],
      ['火元側の 非常階段Aから 避難させ、119番には 「火事です」とだけ 言って すぐ 切る', 'ひもとがわの ひじょうかいだんAから ひなんさせ、119ばんには 「かじです」とだけ いって すぐ きる', 'Arahkan ke tangga A di dekat api dan tutup telepon 119 secepatnya'],
      ['天井まで 火が 広がっても 小さな 消火器だけで 最後まで 戦い続ける', 'てんじょうまで ひが ひろがっても ちいさな しょうかきだけで さいごまで たたかいつづける', 'Tetap memakai APAR kecil meski api sudah membakar langit-langit'],
    ],
    0,
    'Sesuai Bab 5 (P.59–61 SSW 2): APAR dipakai sebelum api mengenai langit-langit, dilarang memakai lift (EV), gunakan jalur evakuasi berlawanan arah api (2方向避難 → B), dan lapor 119 secara rinci.',
    'APAR sebelum langit-langit + Tanpa EV + Tangga B jauh api + Lapor 119 terperinci.',
    { visual: 'hotel-emergency-evac' }
  ),
  q(
    'hotel-sim2-57',
    'jitsugi',
    'Praktik · Hitungan KPI (OCC)',
    'Sebuah hotel memiliki 120 kamar total dan pada malam ini 90 kamar terjual/terisi. Berapakah nilai OCC-nya?',
    '総室数 120室の ホテルで、本日の 稼働客室数が 90室でした。本日の 稼働率（OCC）は 何％ですか。',
    'そうしつすう 120しつの ほてるで、ほんじつの かどうきゃくしつすうが 90しつでした。ほんじつの かどうりつ（OCC）は なんぱーせんとですか。',
    [
      ['75%', '75%', '75%'],
      ['65%', '65%', '65%'],
      ['80%', '80%', '80%'],
      ['90%', '90%', '90%'],
    ],
    0,
    'Rumus OCC = Kamar terpakai ÷ Total kamar × 100 = 90 ÷ 120 × 100 = 75%.',
    'OCC = 90 ÷ 120 × 100 = 75%.'
  ),
  q(
    'hotel-sim2-58',
    'jitsugi',
    'Praktik · Hitungan KPI (ADR)',
    'Total pendapatan penjualan kamar hari ini ¥1.200.000 dari 80 kamar yang terisi. Berapakah ADR-nya?',
    '本日の 宿泊売上合計が 1,200,000円、稼働客室数が 80室でした。ADR（客室平均単価）は いくらですか。',
    'ほんじつの しゅくはくうりあげごうけいが 1,200,000えん、かどうきゃくしつすうが 80しつでした。ADR（きゃくしつへいきんたんか）は いくらですか。',
    [
      ['15,000円', '15,000えん', '¥15.000'],
      ['12,000円', '12,000えん', '¥12.000'],
      ['18,000円', '18,000えん', '¥18.000'],
      ['10,000円', '10,000えん', '¥10.000'],
    ],
    0,
    'Rumus ADR = Total penjualan kamar ÷ Kamar yang terisi = ¥1.200.000 ÷ 80 = ¥15.000.',
    'ADR = 宿泊売上合計 ÷ 稼働客室数 = ¥15.000.'
  ),
  q(
    'hotel-sim2-59',
    'jitsugi',
    'Praktik · Hitungan KPI (RevPAR)',
    'Sebuah hotel mencatat OCC 80% dengan ADR ¥15.000. Berapakah nilai RevPAR-nya?',
    'あるホテルの OCC（客室稼働率）が 80%、ADR（客室平均単価）が 15,000円でした。RevPAR は いくらですか。',
    'あるほてるの OCC（きゃくしつかどうりつ）が 80%、ADR（きゃくしつへいきんたんか）が 15,000えんでした。RevPAR は いくらですか。',
    [
      ['12,000円', '12,000えん', '¥12.000'],
      ['13,500円', '13,500えん', '¥13.500'],
      ['15,000円', '15,000えん', '¥15.000'],
      ['10,000円', '10,000えん', '¥10.000'],
    ],
    0,
    'Rumus RevPAR = OCC × ADR = 0,80 × ¥15.000 = ¥12.000.',
    'RevPAR = 80% × ¥15.000 = ¥12.000.'
  ),
  q(
    'hotel-sim2-60',
    'jitsugi',
    'Praktik · Hitungan Operasional Restoran (FL率)',
    'Omzet restoran bulan ini ¥5.000.000, biaya bahan makanan ¥1.500.000, dan biaya tenaga kerja ¥1.400.000. Berapakah FL率-nya?',
    'レストランの 月間売上が 5,000,000円、食材費が 1,500,000円、人件費が 1,400,000円でした。この月の FL率は 何％ですか。',
    'れすとらんの げっかんうりあげが 5,000,000えん、しょくざいひが 1,500,000えん、じんけんひが 1,400,000えんでした。このつきの FLりつは なんぱーせんとですか。',
    [
      ['58%（目安の60%以下を 達成）', '58%（めやすの60%いかを たっせい）', '58% (Memenuhi batas sehat ≤ 60%)'],
      ['30%（目標を 大幅に 下回る）', '30%（もくひょうを おおはばに したまわる）', '30%'],
      ['28%（人件費のみ）', '28%（じんけんひのみ）', '28%'],
      ['72%（基準オーバー）', '72%（きじゅんおーばー）', '72%'],
    ],
    0,
    'Rumus FL率 = (食材費 + 人件費) ÷ 売上高 × 100 = (1.500.000 + 1.400.000) ÷ 5.000.000 × 100 = 2.900.000 ÷ 5.000.000 × 100 = 58% (sehat karena ≤ 60%).',
    'FL率 = (1.5M + 1.4M) ÷ 5.0M = 58% (≤ 60%).'
  ),
  q(
    'hotel-sim2-61',
    'jitsugi',
    'Praktik · Studi Kasus Double Booking',
    'Terjadi double booking pada hari yang penuh kamar akibat error sistem sebelum tamu datang. Bagaimana langkah penyelesaian paling tepat?',
    '予約システムの エラーで 同じ部屋に ダブルブッキングが 発生し、当館は すでに 満室です。事前連絡が可能な場合の 正しい 対応は どれですか。',
    'よやくしすてむの えらーで おなじへやに だぶるぶっきんぐが はっせいし、とうかんは すでに まんしつです。じぜんれんらくが かのうなばあいの ただしい たいおうは どれですか。',
    [
      ['事前に お客様へ 連絡して 事情を 説明・謝罪したうえで、代わりの 近隣の 宿泊施設の お部屋を 用意する', 'じぜんに おきゃくさまへ れんらくして じじょうを せつめい・しゃざいしたうえで、かわりの きんりんの しゅくはくしせつの おへやを よういする', 'Menghubungi tamu sebelumnya untuk meminta maaf serta menyiapkan kamar pengganti di penginapan sekitar'],
      ['連絡せずに チェックイン時に 初めて 断って お客様に 宿を 探させる', 'れんらくせずに ちぇっくいんじに はじめて ことわって おきゃくさまに やどを さがさせる', 'Membiarkan tamu datang tanpa kabar dan menyuruh mencari hotel sendiri'],
      ['ロビーの ソファで 一晩 寝てもらうよう 頼む', 'ろびーの そふぁで ひとばん ねてもらうよう たのむ', 'Meminta tamu tidur di sofa lobi'],
      ['後から 来た 人の 予約を 勝手に 削除して 知らない ふりをする', 'あとから きた ひとの よやくを かってに さくじょして しらない ふりをする', 'Menghapus catatan reservasi dan pura-pura tidak tahu'],
    ],
    0,
    'Sesuai Bab 1 (P.10 SSW 2), saat double booking tidak teratasi, segera hubungi tamu sebelum tiba untuk meminta maaf dan sediakan kamar pengganti di fasilitas sekitar (近隣の宿泊施設).',
    'Double booking tak teratasi → hubungi awal + minta maaf + siapkan penginapan sekitar.'
  ),
  q(
    'hotel-sim2-62',
    'jitsugi',
    'Praktik · Paket Wisata Hotel + Kereta',
    'Tim marketing hotel berencana menjual paket "Kamar 1 Malam + Tiket Shinkansen PP" tanpa memiliki registrasi 旅行業. Keputusan manajer mana yang benar?',
    'ホテルの 企画担当者が 「旅行業の 登録なしで 宿泊＋新幹線往復セット商品を 販売したい」と 相談してきました。責任者として どう 判断しますか。',
    'ほてるの きかくたんとうしゃが 「りょこうぎょうの とうろくなしで しゅくはく＋しんかんせんおうふくせっとしょうひんを はんばいしたい」と そうだんしてきました。せきにんしゃとして どう はんだんしますか。',
    [
      ['旅行業法違反（違法）になるため 販売を 止め、宿泊と 館内体験プランなどに 見直させるか 登録済み旅行会社と 提携する', 'りょこうぎょうほういはん（いはん）になるため はんばいを とめ、しゅくはくと かんないたいけんぷらんなどに みなおさせるか とうろくずみりょこうがいしゃと ていけいする', 'Hentikan penjualan langsung karena melanggar 旅行業法; ubah ke paket non-transport atau bermitra dengan agen perjalanan resmi'],
      ['自社ホームページだけなら 法律に 関係ないので 販売を 許可する', 'じしゃほーむぺーじだけなら ほうりつに かんけいないので はんばいを きょかする', 'Izinkan saja asal dijual lewat website hotel sendiri'],
      ['新幹線代を 館内利用として 会計に 混ぜれば 問題ないと 指示する', 'しんかんせんだいを かんないりようとして かいけいに まぜれば もんだいないと しじする', 'Samarkan tiket kereta sebagai tagihan in-house'],
      ['SNS の DM 限定で こっそり 販売させる', 'SNS の DM げんていで こっそり はんばいさせる', 'Jual diam-diam lewat DM media sosial'],
    ],
    0,
    'Sesuai Bab 2 (P.25 SSW 2), menjual paket penginapan + transportasi tanpa registrasi usaha perjalanan melanggar 旅行業法.',
    'Tanpa registrasi 旅行業 → dilarang jual paket hotel + transportasi.'
  ),
  q(
    'hotel-sim2-63',
    'jitsugi',
    'Praktik · Penanganan Cedera Berat Tamu',
    'Seorang tamu terjatuh di kamar mandi lobi hingga mengalami luka berat (大怪我) dan banyak pendarahan. Apa tindakan pertama Anda?',
    '館内で お客様が 転倒し 大怪我（おおけが）をして しまいました。現場での 正しい 対応は どれですか。',
    'かんないで おきゃくさまが てんとうし おおけが（おおけが）をして しまいました。げんばでの ただしい たいおうは どれですか。',
    [
      ['すぐに 救急車（119番）を 手配し、症状・年齢・性別などを できるだけ 詳しく 伝える', 'すぐに きゅうきゅうしゃ（119ばん）を てはいし、しょうじょう・ねんれい・せいべつなどを できるだけ くわしく つたえる', 'Segera panggil ambulans (119) serta laporkan gejala, usia, dan jenis kelamin selengkap mungkin'],
      ['翌朝 チェックアウトの ときまで 部屋で 様子を 見てもらう', 'よくあさ ちぇっくあうとの ときまで へやで ようすを みてもらう', 'Menunggu hingga check-out keesokan paginya'],
      ['警察（110番）だけに 連絡して 救急車は 呼ばない', 'けいさつ（110ばん）だけに れんらくして きゅうきゅうしゃは よばない', 'Hanya menelepon 110'],
      ['フロントスタッフが 勝手に 医療処置をして 帰らせる', 'ふろんとすたっふが かってに いりょうしょちをして かえらせる', 'Mengobati sendiri lalu memulangkan tamu'],
    ],
    0,
    'Sesuai Bab 3 P.42 poin ④ & Bab 5 P.59 SSW 2: saat tamu cedera serius segera panggil ambulans 119 dengan informasi gejala, usia, dan jenis kelamin yang detail.',
    'Cedera berat → segera telepon 119 + sampaikan gejala, usia, gender dengan jelas.'
  ),
  q(
    'hotel-sim2-64',
    'jitsugi',
    'Praktik · Konflik & Perselisihan Antartamu',
    'Dua tamu saling beradu argumen keras di area restoran malam hari hingga mengganggu tamu lain. Langkah mana yang benar?',
    'レストランで お客様同士の トラブル（口論）が 発生しました。責任者として 最初に 取るべき 態度は どれですか。',
    'れすとらんで おきゃくさまどうしの とらぶる（こうろん）が はっせいしました。せきにんしゃとして さいしょに とるべき たいどは どれですか。',
    [
      ['両方のお客様の 話を 冷静に 聞いたうえで、事実を 確認し 適切に 判断・対応する', 'りょうほうのおきゃくさまの はなしを れいせいに きいたうえで、じじつを かくにんし てきせつに はんだん・たいおうする', 'Mendengarkan keterangan kedua belah pihak secara tenang lalu mengambil keputusan yang adil & tepat'],
      ['先に 声を 上げた お客様だけを 一方的に 退店させる', 'さきに こえを あげた おきゃくさまだけを いっぽうてきに たいてんさせる', 'Mengusir pihak yang berteriak lebih dulu tanpa bertanya'],
      ['他の テーブルの お客様に どちらが 悪いか 投票させる', 'ほかの てーぶるの おきゃくさまに どちらが わるいか とうひょうさせる', 'Meminta tamu lain memilih siapa yang salah'],
      ['店員全員で 見えない 場所へ 隠れる', 'てんいんぜんいんで みえない ばしょへ かくれる', 'Bersembunyi hingga mereka selesai bertengkar'],
    ],
    0,
    'Sesuai Bab 3 P.42 poin ② SSW 2: dengarkan penjelasan kedua belah pihak secara tenang (両方のお客様の話を冷静に聞く) sebelum memutuskan tindakan.',
    'Konflik antartamu → dengarkan kedua pihak dengan tenang & objektif.'
  ),
  q(
    'hotel-sim2-65',
    'jitsugi',
    'Praktik · Laporan Masalah dari Staf Bawah',
    'Bawahan datang panik melaporkan masalah layanan di lobi dengan bercerita bertele-tele tentang kondisi cuaca. Apa yang harus ditanyakan atasan terlebih dahulu?',
    '部下が 慌てて トラブル報告に 来ました。責任者として 報告を 受ける際、最初に 確認すべき 項目は 何ですか。',
    'ぶかが あわてて とらぶるほうこくに きました。せきにんしゃとして ほうこくを うけるさい、さいしょに かくにんすべき こうもくは なんですか。',
    [
      ['まず 「結果（今どうなったか）」を 確認し、それに基づいて 原因調査と 対応判断を 行う', 'まず 「けっか（いまどうなったか）」を かくにんし、それにもとづいて げんいんちょうさと たいおうはんだんを おこなう', 'Menanyakan 「結果」 (hasil/keadaan saat ini) terlebih dahulu baru menelusuri penyebab & langkah'],
      ['まず 「誰の 性格が 悪いか」を 追及する', 'まず 「だれの せいかくが わるいか」を ついきゅうする', 'Mencari siapa yang paling sering berbuat salah dulu'],
      ['原因が わかるまで 現場の お客様を 1時間 待たせる', 'げんいんが わかるまで げんばの おきゃくさまを 1じかん またせる', 'Membiarkan tamu menunggu lama'],
      ['口頭報告を 禁止し 来週 提出させる', 'こうとうほうこくを きんしし らいしゅう ていしゅつさせる', 'Menunda laporan hingga minggu depan'],
    ],
    0,
    'Sesuai Bab 3 P.42 poin ⑥ SSW 2: dalam laporan bawahan, verifikasi 「結果」 lebih dulu, baru selidiki penyebab dan tetapkan solusinya.',
    'Konfirmasi 「結果」 dahulu → lalu investigasi penyebab → putuskan tindakan.'
  ),
  q(
    'hotel-sim2-66',
    'jitsugi',
    'Praktik · Penataan Tamu Berkebutuhan Khusus (テーブルアサイン)',
    'Daftar reservasi malam ini mencatat satu tamu bertongkat/berkursi roda. Bagaimana persiapan Table Assign restoran sebelum jam buka?',
    'レストランの 開店準備で、本日の 予約に 「車いすの お客様」と 「杖を ついた お客様」が いることが 分かりました。適切な 準備は どれですか。',
    'れすとらんの かいてんじゅんびで、ほんじつの よやくに 「くるまいすの おきゃくさま」と 「つえを ついた おきゃくさま」が いることが わかりました。てきせつな じゅんびは どれですか。',
    [
      ['事前に 予約情報を 確認し、希望を踏まえ 出入り口に 近い席や 広い スペースを テーブルアサインしておく', 'じぜんに よやくじょうほうを かくにんし、きぼうをふまえ でいりぐちに ちかいせきや ひろい すぺーすを てーぶるあさいんしておく', 'Cek data reservasi sejak awal dan alokasikan meja luas dekat pintu keluar-masuk (テーブルアサイン)'],
      ['一番 奥の 段差の 多い 席を 割り当てる', 'いちばん おくの だんさの おおい せきを わりあてる', 'Menempatkan mereka di pojok paling belakang dengan anak tangga'],
      ['来店してから 空いている 狭い席に 無理やり 入れてもらう', 'らいてんしてから あいている せまいせきに むりやり いれてもらう', 'Menunggu sampai tamu datang lalu memakai meja sempit'],
      ['着席補助を する際、椅子を ガタンと 音を 立てて 引く', 'ちゃくせきほじょを するさい、いすを がたんと おとを たてて ひく', 'Menarik kursi dengan suara keras saat membantu duduk'],
    ],
    0,
    'Sesuai Bab 4 (P.47 SSW 2), manajer restoran mengecek reservasi terlebih dulu untuk melakukan テーブルアサイン di ruang luas / dekat pintu masuk dan menarik kursi perlahan tanpa suara saat membantu duduk.',
    'テーブルアサイン sebelum buka: beri meja dekat pintu/luas bagi tamu kursi roda & tongkat.'
  ),
  q(
    'hotel-sim2-67',
    'jitsugi',
    'Praktik · Dapur & Suhu Kulkas / Pencairan Makanan',
    'Saat pengecekan dapur sebelum jam makan malam, termometer kulkas menunjukkan 9°C dan daging ayam beku diletakkan di atas meja suhu ruang untuk dicairkan. Tindakan wajib Anda?',
    '厨房チェックの際、冷蔵庫の 温度が 9℃ に 上がっており、冷凍鶏肉が 室温で 解凍されていました。正しい 指示は どれですか。',
    'ちゅうぼうちぇっくの さい、れいぞうこの おんどが 9℃ に あがっており、れいとうとりにくが しつおんで かいとうされていました。ただしい しじは どれですか。',
    [
      ['冷蔵庫を 2〜5℃ の 適正範囲に 下げ・設備担当者へ 確認依頼し、鶏肉は 室温解凍を 中止して 衛生管理と 食中毒予防を 徹底する', 'れいぞうこを 2〜5℃ の てきせいはんいに さげ・せつびたんとうしゃへ かくにんいらいし、とりにくは しつおんかいとうを ちゅうしして えいせいかんりと しょくちゅうどくよぼうを てっていする', 'Kembalikan suhu kulkas ke 2–5°C (lapor teknisi jika rusak) dan hentikan pencairan suhu ruang untuk mencegah bakteri'],
      ['9℃ でも 十分 冷たいので そのまま 夜まで 放置する', '9℃ でも じゅうぶん つめたいので そのまま よるまで ほうちする', 'Membiarkan kulkas di 9°C karena dirasa cukup dingin'],
      ['鶏肉の ドリップを よく 拭き取れば 室温解凍のまま 生で 刺身にしてよい', 'とりにくの どりっぷを よく ふきとれば しつおんかいとうのまま なまで さしみにしてよい', 'Tetap mencairkan di suhu ruang asalkan dilap'],
      ['アルコール消毒液を 鶏肉に 直接 かけてから 冷蔵する', 'あるこーるしょうどくえきを とりにくに ちょくせつ かけてから れいぞうする', 'Menyemprotkan cairan alkohol pembersih ke daging'],
    ],
    0,
    'Sesuai Bab 4 (P.54) & Bab 5 (P.62 SSW 2): suhu kulkas wajib 2–5°C dan pencairan bahan beku di suhu ruang dilarang (室温解凍を避ける).',
    'Kulkas wajib 2–5°C + larang pencairan di suhu ruang.'
  ),
  q(
    'hotel-sim2-68',
    'jitsugi',
    'Praktik · Respons Staf Demam & Norovirus',
    'Seorang staf dapur pagi mengeluh sakit perut, diare, dan demam 37,8°C, sementara di kamar mandi lantai 1 ditemukan muntahan. Apa keputusan manajer shift?',
    '朝食の シフト開始時、調理スタッフが 「腹痛・下痢・発熱 37.8℃」を 訴え、同時に 館内に 吐瀉物が 見つかりました。責任者の 正しい 指示は どれですか。',
    'ちょうしょくの しふとかいしじ、ちょうりすたっふが 「ふくつう・げり・はつねつ 37.8℃」を うったえ、どうじに かんないに としゃぶつが みつかりました。せきにんしゃの ただしい しじは どれですか。',
    [
      ['スタッフは 即時 休ませて 業務から 外し、吐瀉物は ノロウイルスを 疑い マスク・手袋着用で 次亜塩素酸ナトリウムを 使い 少人数で 処理する', 'すたっふは そくじ やすませて ぎょうむから はずし、としゃぶつは のろういるすを うたがい ますく・てぶくろちゃくようで じあえんそさんなとりうむを つかい しょうにんずうで しょりする', 'Istirahatkan staf segera (≥37,5°C + gejala); tangani muntahan dengan masker, sarung tangan, Natrium Hipoklorit, & personel minimal'],
      ['忙しいので スタッフは マスクだけして 料理を 盛り付けさせ、吐瀉物は アルコールだけで 拭く', 'いそがしいので すたっふは ますくだけして りょうりを もりつけさせ、としゃぶつは あるこーるだけで ふく', 'Tetap suruh bekerja dan bersihkan muntahan dengan alkohol'],
      ['全スタッフ 15名で 一緒に 吐瀉物を 素手で 片付ける', 'ぜんすたっふ 15めいで いっしょに としゃぶつを すでで かたづける', 'Mengerahkan banyak staf dengan tangan kosong'],
      ['吐瀉物を 拭いた モップで そのまま レストランの 床も 拭く', 'としゃぶつを ふいた もっぷで そのまま れすとらんの ゆかも ふく', 'Menggunakan pel yang sama di area makan'],
    ],
    0,
    'Sesuai Bab 5 (P.61 SSW 2): staf bergejala demam ≥37,5°C / diare wajib dilarang bekerja; muntahan berisiko Norovirus ditangani dengan APD (masker+sarung tangan), 次亜塩素酸ナトリウム, dan sesedikit mungkin personel.',
    'Staf ≥37,5°C wajib istirahat; muntahan = APD + 次亜塩素酸ナトリウム + 少人数.'
  ),
  q(
    'hotel-sim2-69',
    'jitsugi',
    'Praktik · Privasi Data DM & Benda Mencurigakan',
    'Staf promosi meminta membawa pulang database email pelanggan di laptop pribadi untuk bekerja akhir pekan, dan pada saat yang sama resepsionis melihat tas tanpa pemilik di dekat lift. Tindakan manajer?',
    'スタッフから 「週末に 自宅で DM作業をするため 顧客リストを 持ち帰りたい」と 申し出があり、同時に ロビーで 持ち主不明の バッグが 見つかりました。適切な 対応は どれですか。',
    'すたっふから 「しゅうまつに じたくで DMさぎょうをするため こきゃくりすとを もちかえりたい」と もうしでがあり、どうじに ろびーで もちぬしふめいの ばっぐが みつかりました。てきせつな たいおうは どれですか。',
    [
      ['顧客情報の 持ち帰りは 厳禁として 断り、不審物は 1人ではなく 複数人で 確認・対応し 必要に応じ警察へ 通報する', 'こきゃくじょうほうの もちかえりは げんきんとして ことわり、ふしんぶつは 1りではなく ふくすうにんで かくにん・たいおうし ひつようにおうじけいさつへ つうほうする', 'Tolak membawa pulang data pelanggan; periksa tas mencurigakan secara berkelompok (複数人) dan hubungi polisi bila perlu'],
      ['業務効率のため データ持ち帰りを 許可し、不審バッグは 1人で すぐ 開ける', 'ぎょうむこうりつのため でーたもちかえりを きょかし、ふしんばっぐは 1りで すぐ あける', 'Izinkan membawa pulang data dan buka tas sendirian'],
      ['不審バッグを 非常ドアの 前に 移動させて 置いておく', 'ふしんばっぐを ひじょうどあの まえに いどうさせて おいておく', 'Pindahkan tas mencurigakan ke depan pintu darurat'],
      ['顧客リストを 館内掲示板に 貼っておく', 'こきゃくりすとを かんないけいじばんに はっておく', 'Menempel daftar data tamu di papan lobi'],
    ],
    0,
    'Sesuai Bab 5 (P.60–61 SSW 2): data pribadi untuk DM tidak boleh disalin/dibawa pulang (自宅持ち帰り厳禁), dan benda mencurigakan ditangani bersama beberapa staf (複数人) serta lapor polisi jika perlu.',
    'Larang bawa pulang data tamu + tangani benda mencurigakan oleh 複数人.'
  ),
  q(
    'hotel-sim2-70',
    'jitsugi',
    'Praktik · Strategi Menu ABC Analysis',
    'Dari evaluasi ABC Analysis restoran hotel, menu X bervolume tinggi & margin laba tertinggi (Rank A), sedangkan menu Z jarang dipesan & margin rendah (Rank C) dengan bahan cepat busuk. Langkah manajemen F&B yang tepat?',
    'レストランの ABC分析の 結果、売上・利益率ともに 高い メニューX（ランクA）と、注文が少なく ロスの多い メニューZ（ランクC）が 見つかりました。F&Bコントロールとして 適切な 改善策は どれですか。',
    'れすとらんの ABCぶんせきの けっか、うりあげ・りえきりつともに たかい めにゅーX（らんくA）と、ちゅうもんがすくなく ろすのおおい めにゅーZ（らんくC）が みつかりました。F&Bこんとろーるとして てきせつな かいぜんさくは どれですか。',
    [
      ['利益を生む メニューXを 推奨販売で 伸ばしつつ、メニューZは 在庫・仕入れ量を 見直して 食品ロスと 原価を抑え 利益率を 改善する', 'りえきをうむ めにゅーXを すいしょうはんばいで のばしつつ、めにゅーZは ざいこ・しいれりょうを みなおして しょくひんろすと げんかを おさえ りえきりつを かいぜんする', 'Fokus promosikan menu X yang menguntungkan sambil meninjau ulang stok/pembelian atau mengganti menu Z guna menekan food waste & biaya'],
      ['利益の 高い メニューXの 販売を やめて、メニューZだけを 毎日 大量に 仕入れる', 'りえきの たかい めにゅーXの はんばいを やめて、めにゅーZだけを まいにち たいりょうに しいれる', 'Hentikan menu X dan perbanyak stok menu Z'],
      ['メニューXの 材料の 品質を 極端に 落として 原価を 下げる', 'めにゅーXの ざいりょうの ひんしつを きょくたんに おとして げんかを さげる', 'Menurunkan kualitas bahan menu andalan X'],
      ['食品ロスは 売上と 無関係なので 一切 管理しない', 'しょくひんろつは うりあげと むかんけいなので いっさい かんりしない', 'Mengabaikan limbah bahan makanan'],
    ],
    0,
    'Sesuai Bab 4 (P.55 SSW 2): ABC Analysis dipakai memetakan menu pencetak profit tinggi untuk didorong penjualannya, sedangkan F&B Control menekan stok berlebih dan food waste (食品ロス) demi menjaga 原価率 ~30% & FL率 ≤60%.',
    'ABC Analysis + F&B Control: dorong menu Rank A & pangkas food loss pada Rank C.'
  ),
];
