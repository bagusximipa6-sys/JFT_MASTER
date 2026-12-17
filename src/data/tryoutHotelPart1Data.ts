import { TryoutQuestion } from '../types/study';

// Helper compact factory so 60 rich bilingual SSW Perhotelan questions stay clean and consistent
function q(
  id: string,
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
    passageTitle?: string;
    passageJp?: string;
    passageEn?: string;
  }
): TryoutQuestion {
  return {
    id,
    section: extra?.section ?? 'Conversation & Expression',
    topicLabel,
    questionType: extra?.passageJp ? 'reading-passage' : 'grammar-pattern',
    promptInstruction,
    stemJp,
    stemReading,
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
// 1. TES MATERI FRONT OFFICE (HARI 1-3) — 20 SOAL
// ============================================================================
export const TRYOUT_HOTEL_FO_QUESTIONS: TryoutQuestion[] = [
  q(
    'hotel-fo-01',
    'Bab 01 · Manajemen Reservasi',
    'Pilih istilah yang paling tepat berdasarkan materi Front Office SSW Perhotelan.',
    '宿泊希望日にお部屋が空いていない状態のことを何と言いますか。',
    'Apa sebutan untuk kondisi ketika kamar tidak tersedia / sudah penuh pada tanggal yang diinginkan tamu?',
    [
      ['空室（くうしつ）', 'くうしつ', 'Kamar kosong / tersedia'],
      ['満室（まんしつ）', 'まんしつ', 'Kamar penuh (full booked)'],
      ['連泊（れんぱく）', 'れんぱく', 'Menginap berurutan (2+ malam)'],
      ['館内利用（かんないりよう）', 'かんないりよう', 'Pemakaian layanan dalam hotel'],
    ],
    1,
    'Dalam bab Reservasi (1.予約管理), kondisi kamar kosong siap jual disebut 空室 (くうしつ), sedangkan kondisi kamar sudah penuh dan tidak bisa dipesan lagi disebut 満室 (まんしつ).',
    '空室 = kamar kosong (available); 満室 = kamar penuh (no vacancy).'
  ),
  q(
    'hotel-fo-02',
    'Bab 00 · 旅館業法 (SSW 2)',
    'Pilih jawaban yang tepat sesuai Undang-Undang Perhotelan (Ryokangyōhō).',
    '日本で旅館業を営むためには、誰の許可を得る必要がありますか。',
    'Untuk menjalankan usaha penginapan di Jepang menurut 旅館業法, izin dari siapa yang wajib diperoleh?',
    [
      ['都道府県知事または保健所長', 'とどうふけんちじ または ほけんじょちょう', 'Gubernur Prefektur atau Kepala Pusat Kesehatan (Hokenjo)'],
      ['旅行代理店の責任者', 'りょこうだいりてんのせきにんしゃ', 'Penanggung jawab biro perjalanan'],
      ['地元の観光協会会長', 'じもとのかんこうきょうかいかいちょう', 'Ketua asosiasi pariwisata setempat'],
      ['ホテルの支配人のみ', 'ほてるのしはいにんのみ', 'Hanya manajer umum hotel'],
    ],
    0,
    'Menurut bab 00 旅館業法 (SSW 2), pengelola wajib mendapat izin dari 都道府県知事 (Gubernur Prefektur) atau 保健所長 (Kepala Hokenjo). Mengoperasikan penginapan tanpa izin adalah ilegal.',
    'Izin usaha penginapan = 都道府県知事 atau 保健所長 (Hokenjo juga melakukan inspeksi berkala & sidak/立入調査).'
  ),
  q(
    'hotel-fo-03',
    'Bab 00 · 旅館業法 (SSW 2)',
    'Pilih klasifikasi usaha penginapan yang tepat.',
    '旅館業法における営業の分類で、「宿泊料が比較的安価で、簡便な設備を提供する営業」はどれですか。',
    'Dalam klasifikasi 旅館業法, jenis usaha dengan tarif relatif murah dan fasilitas sederhana disebut apa?',
    [
      ['旅館・ホテル営業', 'りょかん・ほてるえいぎょう', 'Usaha Ryokan / Hotel'],
      ['下宿営業', 'げしゅくえいぎょう', 'Usaha kos / tempat tinggal jangka panjang'],
      ['簡易宿所営業', 'かんいしゅくしょえいぎょう', 'Usaha penginapan sederhana (mis. hostel/capsule)'],
      ['オールインクルーシブ営業', 'おーるいんくるーしぶえいぎょう', 'Paket all-inclusive'],
    ],
    2,
    '旅館業法 membagi 3 jenis izin: (1) 旅館・ホテル営業 (tamu wisata dengan kamar lengkap), (2) 簡易宿所営業 (tarif relatif murah & fasilitas sederhana seperti hostel/guesthouse), dan (3) 下宿営業 (hunian jangka panjang).',
    '3 kategori Ryokangyōhō: 旅館・ホテル / 簡易宿所 / 下宿.'
  ),
  q(
    'hotel-fo-04',
    'Bab 01 · Manajemen Reservasi',
    'Pilih perbedaan istilah reservasi yang paling tepat.',
    '予約システムや管理のエラーにより、同じ部屋に複数の予約が入ってしまうことを何と言いますか。',
    'Kondisi masuknya lebih dari satu reservasi ke kamar yang sama akibat error sistem atau kesalahan pengelolaan disebut?',
    [
      ['オーバーブッキング', 'おーばーぶっきんぐ', 'Overbooking (strategi terima reservasi di atas kapasitas)'],
      ['ダブルブッキング', 'だぶるぶっきんぐ', 'Double booking (pemesanan ganda akibat kesalahan)'],
      ['ダイレクトブッキング', 'だいれくとぶっきんぐ', 'Direct booking (pemesanan langsung)'],
      ['ノーショー', 'のーしょー', 'No-show (tamu tidak datang tanpa kabar)'],
    ],
    1,
    'オーバーブッキング adalah strategi sengaja menerima reservasi melebihi total kamar karena mempertimbangkan pembatalan/no-show. Sebaliknya, ダブルブッキング terjadi karena error sistem/human error pada kamar yang sama.',
    'Bila double booking atau overbooking tidak terselesaikan, hubungi tamu sebelumnya untuk meminta maaf dan siapkan kamar di hotel terdekat (近隣の宿泊施設).'
  ),
  q(
    'hotel-fo-05',
    'Bab 01 · Manajemen Reservasi',
    'Pilih tindakan telepon reservasi yang benar.',
    'お客様からの電話対応中に保留が長くなり、お待たせしてしまう場合の正しい対応はどれですか。',
    'Saat menangani telepon tamu dan waktu tunggu (hold) menjadi lama karena perlu menyambungkan ke staf lain, tindakan apa yang benar?',
    [
      ['担当者が見つかるまで無言で保留のままにする', 'むごんでほりゅうのままにする', 'Membiarkan tamu menunggu tanpa suara sampai staf ketemu'],
      ['一度電話に戻り、状況をお伝えしてから再度対応する', 'いちどでんわにもどり、じょうきょうをおつたえする', 'Kembali ke sambungan telepon, jelaskan situasinya kepada tamu'],
      ['無言で電話を切り、後でメールを送る', 'でんわをきり、あとでめーるをおくる', 'Memutus telepon dan mengirim email nanti'],
      ['お客様の代わりに勝手に予約をキャンセルする', 'かってによやくをきゃんせるする', 'Membatalkan reservasi secara sepihak'],
    ],
    1,
    'Dalam SSW 2 Bab 01, jika 保留 (hold) berlangsung lama, staf wajib kembali berbicara ke tamu (一度電話に戻り状況をお伝えする) agar tamu tidak merasa diabaikan. Jika penanggung jawab tidak ada, minta maaf dan tawarkan telepon balik.',
    'Jangan biarkan tamu menunggu lama di line hold tanpa kabar.'
  ),
  q(
    'hotel-fo-06',
    'Bab 01 · Konfirmasi Data Tamu',
    'Pilih poin yang tidak termasuk dalam 6 data wajib saat menerima reservasi.',
    '予約時に事前にお聞きする情報（ノーショー防止とおもてなし準備のため）に含まれないものはどれですか。',
    'Manakah yang TIDAK termasuk dalam 6 informasi penting yang ditanyakan saat menerima reservasi untuk mencegah no-show?',
    [
      ['宿泊日・宿泊人数', 'しゅくはくび・しゅくはくにんずう', 'Tanggal menginap & jumlah tamu'],
      ['氏名・連絡先（電話・メール）', 'しめい・れんらくさき', 'Nama lengkap & kontak'],
      ['交通手段（到着予定時間）・食事のアレルギー', 'こうつうしゅだん・しょくじのあれるぎー', 'Transportasi/jam tiba & alergi makanan'],
      ['お客様の銀行口座の暗証番号', 'ぎんこうこうざのあんしょうばんごう', 'PIN rekening bank pribadi tamu'],
    ],
    3,
    '6 item informasi reservasi sesuai buku teks adalah: 宿泊日, 氏名, 連絡先, 宿泊人数, 交通手段 (cara datang & perkiraan jam tiba), serta 食事のアレルギー. PIN rekening bank tidak boleh diminta.',
    'Selalu catat alergi makanan sejak tahap reservasi demi keselamatan tamu.'
  ),
  q(
    'hotel-fo-07',
    'Bab 01 · Pembatalan & Penyesuaian',
    'Pilih dua hal wajib dikonfirmasi saat menangani pertanyaan perubahan/barang tertinggal.',
    '予約内容の調整や、宿泊後の忘れ物の問い合わせを受けた場合、最初に必ず確認すべきことは何ですか。',
    'Saat menerima pertanyaan penyesuaian reservasi atau barang tertinggal setelah menginap, dua hal apa yang wajib dikonfirmasi terlebih dahulu?',
    [
      ['宿泊日と予約者名', 'しゅくはくびとよやくしゃめい', 'Tanggal menginap dan nama pemesan'],
      ['お客様の職業と年収', 'しょくぎょうとねんしゅう', 'Pekerjaan dan pendapatan tamu'],
      ['利用したOTAの手数料率', 'おーてぃーえーのてすうりょうりつ', 'Persentase komisi OTA'],
      ['宿泊税と入湯税の計算式', 'しゅくはくぜいとにゅうとうぜい', 'Rumus pajak menginap & pajak onsen'],
    ],
    0,
    'Pada bagian C (予約のキャンセル、調整など), untuk perubahan reservasi maupun pertanyaan barang tertinggal, petugas wajib memastikan 宿泊日 (tanggal menginap) dan 予約者名 (nama pemesan) guna mengidentifikasi tamu secara akurat.',
    'Pastikan identitas tamu dengan 宿泊日 + 予約者名 sebelum mengubah data apa pun.'
  ),
  q(
    'hotel-fo-08',
    'Bab 01 · Prosedur Check-in',
    'Pilih aturan hukum Jepang yang berlaku saat tamu warga negara asing check-in.',
    '日本人以外の外国人のお客様が日本の宿泊施設に泊まる場合、法律で定められている対応はどれですか。',
    'Ketika tamu warga negara asing (selain warga Jepang) menginap di akomodasi di Jepang, prosedur wajib menurut hukum adalah?',
    [
      ['パスポートのコピーをとって一定期間保管する', 'ぱすぽーとのこぴーをとっていっていきかんほかんする', 'Memfotokopi paspor dan menyimpannya selama periode tertentu'],
      ['クレジットカードをフロントで宿泊終了まで預かる', 'くれじっとかーどをしゅくはくしゅうりょうまであずかる', 'Menahan kartu kredit tamu sampai check-out'],
      ['宿帳の記入をすべて免除する', 'やどちょうのきにゅうをすべてめんじょする', 'Membebaskan tamu dari pengisian kartu registrasi'],
      ['仲居にチップを事前に支払ってもらう', 'なかいにちっぷをじぜんにしはらってもらう', 'Meminta tamu membayar tip di awal'],
    ],
    0,
    'Hukum Jepang mewajibkan hotel meminta tamu asing (非日本国籍) menunjukkan paspor lalu mengambil salinan (パスポートのコピー) dan menyimpannya. Jangan lupa meminta izin dengan sopan saat check-in.',
    'Tamu asing wajib menunjukkan paspor untuk difotokopi & disimpan oleh penginapan.'
  ),
  q(
    'hotel-fo-09',
    'Bab 01 · Buku Tamu (宿泊者名簿)',
    'Pilih alasan utama mengapa pengisian 宿帳 / レジストレーションカード diwajibkan hukum.',
    'チェックイン時に宿泊者名簿（宿帳・宿泊台帳）を作成・保存する目的として正しいものはどれですか。',
    'Apa tujuan utama pembuatan dan penyimpanan Daftar Tamu (宿泊者名簿 / 宿帳) saat check-in menurut buku teks SSW 2?',
    [
      ['SNSで宿泊客の顔写真を公開するため', 'えすえぬえすでかおしゃしんをこうかいするため', 'Untuk dipublikasikan di media sosial hotel'],
      ['感染症発生時の感染経路特定や、テロ・犯罪の未然防止に役立てるため', 'かんせんしょうのはっせいじやてろ・はんざいのぼうしのため', 'Untuk melacak jalur penularan wabah & mencegah terorisme/kejahatan'],
      ['DM配信のため他の会社に顧客情報を販売するため', 'ほかの会社にこきゃくじょうほうをはんばいするため', 'Untuk menjual data tamu ke perusahaan lain'],
      ['宿泊税を免除する手続きをするため', 'しゅくはくぜいをめんじょするため', 'Untuk mengajukan pembebasan pajak menginap'],
    ],
    1,
    'Menurut SSW 2 Bab 01 (hal. 16), 宿泊者名簿 berisi nama, alamat, pekerjaan, nomor telepon, dan lama menginap, berfungsi penting untuk melacak penyebaran penyakit menular serta mencegah tindak kejahatan/terorisme. Data ini adalah informasi pribadi sehingga tidak boleh bocor.',
    'レジストレーションカード = 宿帳 / 宿泊台帳 → wajib hukum untuk kesehatan publik & keamanan.'
  ),
  q(
    'hotel-fo-10',
    'Bab 01 · Istilah Check-in',
    'Pilih istilah yang tepat untuk penjualan upgrade kamar berbayar.',
    'お客様が予約している部屋より上位の部屋へ、追加料金の説明と同意を得て変更販売することを何と言いますか。',
    'Menawarkan perubahan kamar ke tipe lebih tinggi disertai penjelasan biaya tambahan dan mendapat persetujuan tamu disebut?',
    [
      ['ウォークイン (Walk-in)', 'うぉーくいん', 'Tamu datang langsung tanpa reservasi'],
      ['アップセル (Upsell)', 'あっぷせる', 'Upsell (penjualan naik kelas/tambahan nilai)'],
      ['ノーショー (No-show)', 'のーしょー', 'Tidak hadir tanpa kabar'],
      ['クロスワード', 'くろすわーど', 'Teka-teki silang'],
    ],
    1,
    'アップセル (Upsell) terjadi saat ada permintaan atau tawaran upgrade kamar dengan menjelaskan tambahan biaya (追加料金) lalu meminta persetujuan tamu sebelum mengubah reservasi.',
    'Tamu tanpa reservasi = ウォークインゲスト; Upgrade kamar dengan persetujuan tamu = アップセル.'
  ),
  q(
    'hotel-fo-11',
    'Bab 01 · Penyerahan Kunci & Informasi',
    'Pilih informasi keselamatan yang wajib dijelaskan saat menyerahkan kunci kamar.',
    'チェックイン時にルームキーをお渡しする際、安全のために必ず丁寧に説明すべき内容はどれですか。',
    'Saat menyerahkan kunci kamar di waktu check-in, hal keselamatan apa yang wajib dijelaskan dengan cermat?',
    [
      ['火災や自然災害時に利用する非常口と避難経路', 'ひじょうぐちとひなんけいろ', 'Pintu darurat dan jalur evakuasi saat kebakaran/bencana alam'],
      ['フロントスタッフの私生活やシフト表', 'すたっふのしせいかつやしふとひょう', 'Jadwal shift pribadi staf front office'],
      ['近隣の競合ホテルの割引クーポン', 'きょうごうほてるのわりびきくーぽん', 'Kupon diskon hotel pesaing'],
      ['調理場の食品原価率の計算方法', 'しょくひんげんかりつのけいさんほうほう', 'Cara menghitung Food Cost dapur'],
    ],
    0,
    'Pada bagian C (ルームキーのお渡し), selain arah menuju kamar dan jam buka fasilitas, staf wajib menjelaskan 非常口 (pintu darurat) dan 避難経路 (jalur evakuasi) agar tamu aman bila terjadi kebakaran atau bencana.',
    'Umumnya check-in pukul 14:00/15:00 dan check-out pukul 10:00/11:00; selalu jelaskan jalur evakuasi!'
  ),
  q(
    'hotel-fo-12',
    'Bab 01 · Etika Telepon Dalam Hotel',
    'Pilih aturan penting saat menerima pesanan Room Service melalui telepon.',
    'ご滞在中のお客様からルームサービスの注文を電話で受ける際、最も重要な確認方法はどれですか。',
    'Saat menerima pesanan Room Service lewat telepon dari tamu yang menginap, apa cara konfirmasi paling penting?',
    [
      ['注文内容を繰り返して（復唱して）間違いがないか確認する', 'ちゅうもんないようをくりかえしてかくにんする', 'Mengulangi kembali isi pesanan tamu agar tidak ada kesalahan'],
      ['お客様が切る前にスタッフから先に電話を切る', 'おきゃくさまよりさきにでんわをきる', 'Staf menutup telepon lebih dulu sebelum tamu'],
      ['メモを取らずに記憶だけで調理場へ伝える', 'めもをとらずにきおくだけでつたえる', 'Menghafal tanpa mencatat ke kertas memo'],
      ['早口で一気に金額だけを伝える', 'はやぐちできんがくだけをつたえる', 'Berbicara cepat agar menghemat waktu'],
    ],
    0,
    'Bab 01 bagian 3.A menegaskan: berbicara jelas dan perlahan (はっきりとゆっくり話す), ulangi pesanan (注文内容を繰り返す) untuk mencegah kesalahan, dan selalu tunggu tamu menutup telepon terlebih dahulu.',
    'Aturan telepon: jelas & pelan, ulangi pesanan (復唱), tamu tutup gagang dulu.'
  ),
  q(
    'hotel-fo-13',
    'Bab 01 · Tugas Divisi Lain',
    'Pilih pasangan divisi hotel dan tugasnya yang benar.',
    'フロントが把握しておくべき他部門の業務のうち、「仲居（なかい）業務」の説明として正しいものはどれですか。',
    'Di antara divisi lain yang harus dipahami Front Office, mana penjelasan yang tepat mengenai 仲居業務 (Nakai)?',
    [
      ['玄関に立ち、最初にフロントへ案内する業務', 'げんかんにたち、さいしょにふろんとへあんないする', 'Berdiri di pintu masuk utama dan mengarahkan ke front desk'],
      ['（旅館のみ）お部屋への案内や食事提供など、お客様のお世話全般を行う業務', 'りょかんのみ・おへやへのあんないやしょくじていきょうなど', '(Khusus Ryokan) Mengurus tamu secara menyeluruh termasuk mengantar ke kamar & menyajikan makanan'],
      ['客室や館内の清掃とアメニティ類のセットのみを行う業務', 'せいそうとあめにてぃのせっとのみ', 'Hanya membersihkan kamar dan menata amenities'],
      ['ウェブサイト上のSEO対策とSNS投稿を行う業務', 'えすいーおーたいさくとえすえぬえすとうこう', 'Mengelola SEO website dan unggahan SNS'],
    ],
    1,
    'Sesuai hal. 14 Bab 1: ドアマン (pintu depan), ハウスキーパー (kebersihan kamar & amenities), 仲居 (khusus Ryokan: pelayanan menyeluruh dari pengantaran kamar hingga sajian), レストラン (makanan), dan コンシェルジュ (informasi & pemesanan khusus dalam/luar hotel).',
    '仲居 (Nakai) hanya ada di Ryokan; di hotel kecil, Front Office sering merangkap コンシェルジュ.'
  ),
  q(
    'hotel-fo-14',
    'Bab 01 · Masuk Kamar Tamu',
    'Pilih prosedur yang benar saat mengantar amenities/room service ke kamar tamu.',
    'お客様が滞在中の客室へアメニティなどを届ける際、入室前に必ず行うべきことはどれですか。',
    'Saat mengantar amenities atau room service ke kamar tamu yang sedang terisi, apa yang wajib dilakukan sebelum masuk?',
    [
      ['ドアをノックするか呼び鈴を鳴らし、「入ってください」という許可をもらってから入る', 'のっくして「はいってください」というきょかをもらってからいる', 'Mengetuk/membunyikan bel dan masuk setelah mendapat izin "Silakan masuk"'],
      ['マスターキーで黙って静かに入る', 'ますたーきーでだまってしずかにはいる', 'Langsung membuka dengan master key secara diam-diam'],
      ['ノックをして返事がなくても3秒後にすぐ入る', 'へんじがなくても3びょうごにすぐいる', 'Masuk setelah 3 detik meski tidak ada jawaban'],
      ['電話で怒ってから入室する', 'でんわでおこってからにゅうしつする', 'Menegur tamu melalui telepon terlebih dahulu'],
    ],
    0,
    'Bagian 3.C (客室での対応) menekankan larangan keras masuk kamar tamu tanpa izin (お客様の許可なく、むやみに客室内に入ってはいけません). Wajib mengetuk/bel dan menunggu izin 「入ってください」.',
    'Jangan pernah masuk ke kamar tamu tanpa izin langsung dari tamu.'
  ),
  q(
    'hotel-fo-15',
    'Bab 01 · Privasi Nomor Kamar (SSW 2)',
    'Pilih tindakan tepat apabila pihak ketiga menanyakan nomor kamar tamu.',
    '宿泊中のお客様本人以外の方から、滞在中の部屋番号をたずねられた場合の正しい対応はどれですか。',
    'Jika seseorang selain tamu bersangkutan menanyakan nomor kamar tamu yang sedang menginap, apa prosedur yang benar?',
    [
      ['すぐに笑顔で部屋番号と暗証番号を教える', 'すぐにえがおでへやばんごうをおしえる', 'Langsung memberitahukan nomor kamar dengan ramah'],
      ['滞在中のお客様本人に確認し、了解を得てからお伝えする', 'たいざいちゅうのおきゃくさまほんにんにりょうかいをえてからつたえる', 'Mengonfirmasi kepada tamu bersangkutan terlebih dahulu dan baru memberi tahu jika diizinkan'],
      ['名刺をもらえば確認なしで教える', 'めいしをもらえばかくにんなしでおしえる', 'Boleh memberi tahu asalkan penanya menyerahkan kartu nama'],
      ['部屋まで無断で案内してあげる', 'へやまでむだんであんないしてあげる', 'Mengantar langsung ke depan pintu kamar tanpa konfirmasi'],
    ],
    1,
    'SSW 2 Bab 01 (hal. 20) menegaskan: demi keamanan & privasi tamu, apabila pihak luar menanyakan nomor kamar, wajib mengonfirmasi ke tamu di kamar dan meminta persetujuan (了解を得てから) terlebih dahulu.',
    'Data tamu & nomor kamar dilindungi privasi — dilarang membocorkan tanpa izin tamu.'
  ),
  q(
    'hotel-fo-16',
    'Bab 01 · Check-out & Pembayaran',
    'Pilih arti istilah 館内利用 dalam proses check-out.',
    'チェックアウト時に確認する「館内利用（かんないりよう）」とは何を指しますか。',
    'Apa yang dimaksud dengan 館内利用 (Kannai Riyō) yang harus dicek saat tamu check-out?',
    [
      ['宿泊プランに含まれていない飲料、ルームサービス、マッサージなどの有料サービス', 'ぷらんにふくまれていないいんりょう・るーむさーびすなど', 'Minuman, room service, pijat, dll. yang tidak termasuk dalam paket menginap'],
      ['ホテル周辺にある他店の観光施設の利用料', 'ほてるしゅうへんのかんこうしせつのりようりょう', 'Tiket masuk wisata di luar hotel'],
      ['ホテルが導入しているPMSソフトウェアの維持費', 'ぴーえむえすそふとのいじひ', 'Biaya berlangganan software PMS hotel'],
      ['非常階段の避難訓練の参加費', 'ひなんくんれんのさんかひ', 'Biaya keikutsertaan simulasi evakuasi'],
    ],
    0,
    '館内利用 adalah layanan tambahan dalam gedung hotel di luar paket kamar (minuman minibar, room service, massage, spa berbayar) yang wajib ditagihkan bersama tarif kamar pada saat check-out.',
    'Cek 館内利用 → tampilkan 請求明細書 (rincian tagihan) → bayar → serahkan 領収書 (kwitansi).'
  ),
  q(
    'hotel-fo-17',
    'Bab 01 · Kwitansi & Budaya Tip (SSW 2)',
    'Pilih pernyataan yang benar mengenai 領収書 (kwitansi) dan budaya tip di Jepang.',
    '日本の宿泊施設における会計時の対応として、正しいものはどれですか。',
    'Manakah pernyataan yang benar tentang prosedur kasir (会計/キャッシャー) di penginapan Jepang?',
    [
      ['日本では習慣としてチップを受け取る文化がある', 'にほんではちっぷをうけとるぶんかがある', 'Di Jepang terdapat kebiasaan menerima uang tip'],
      ['料金支払い後、お客様から「不要です」と言われない限り領収書を発行してお渡しする', '「ふようです」といわれないかぎりりょうしゅうしょをはっこうしてわたす', 'Setelah pembayaran, selalu terbitkan dan serahkan kwitansi kecuali tamu berkata "Tidak perlu"'],
      ['請求明細書は口頭のみで説明し、紙では見せない', 'せいきゅうめいさいしょはこうとうのみでせつめいする', 'Rincian tagihan cukup disebut lisan tanpa diperlihatkan'],
      ['サービス料は法律で請求が禁止されている', 'さーびすりょうはほうりつできんしされている', 'Biaya layanan (service charge) dilarang hukum'],
    ],
    1,
    'Menurut SSW 2 Bab 01 hal. 22: (1) Perlihatkan 請求明細書 sebelum menagih; (2) Terbitkan & serahkan 領収書 setelah bayar kecuali tamu berkata 「不要です」; (3) Jepang tidak punya budaya tip, namun beberapa hotel memungut サービス料 (dalam tarif atau terpisah) serta 宿泊税/入湯税 sesuai perda.',
    'No-tip culture di Jepang; selalu berikan 領収書 kecuali tamu menolak (不要です).'
  ),
  q(
    'hotel-fo-18',
    'Bab 01 · Manajemen Front Office (SSW 2)',
    'Pilih item yang merupakan BIAYA (費用) dalam manajemen front office SSW 2.',
    'フロント部門のマネジメントにおいて把握すべき「費用」に該当する組み合わせはどれですか。',
    'Dalam manajemen keuangan Front Office SSW 2, manakah yang termasuk komponen BIAYA (費用)?',
    [
      ['人件費・消耗品費・客室の販売手数料', 'じんけんひ・しょうもうひんひ・はんばいてすうりょう', 'Biaya SDM, biaya perlengkapan habis pakai, dan komisi penjualan kamar'],
      ['ADR・RevPAR・OCC', 'えーでぃーあーる・れぶぱー・おーしーしー', 'Indikator performa penjualan kamar'],
      ['宿泊税と入湯税のみ', 'しゅくはくぜいとにゅうとうぜいのみ', 'Hanya pajak menginap dan pajak onsen'],
      ['1泊2食とB&Bのプラン数', 'いちはくにしょくとびーあんどびーのぷらんすう', 'Jumlah paket kamar yang dipajang'],
    ],
    0,
    'SSW 2 Bab 01 Bagian C membedakan KPI pendapatan (ADR, RevPAR, OCC) dari komponen biaya operasional Front Office yaitu 人件費 (gaji staf), 消耗品費 (amenities/ATK habis pakai), dan 客室の販売手数料 (komisi agen/OTA).',
    'Biaya Front Office = 人件費 + 消耗品費 + 販売手数料; KPI = OCC, ADR, RevPAR.'
  ),
  q(
    'hotel-fo-19',
    'Bab 01 · Penanganan Barang Tertinggal (SSW 2)',
    'Pilih alur penanganan 遺失物 (barang tertinggal) yang benar.',
    'チェックアウト後にお客様が忘れ物をした際、一定期間保管しても持ち主が見つからない場合はどうしますか。',
    'Bila setelah check-out ditemukan barang tertinggal milik tamu namun pemiliknya tidak ditemukan meski sudah disimpan sementara, apa langkah selanjutnya?',
    [
      ['従業員同士で相談して廃棄または私物にする', 'じゅうぎょういんどうしでわける', 'Dibagi di antara karyawan atau langsung dibuang'],
      ['一定期間保管した後に、警察に遺失物として届ける', 'けいさつにいしつぶつとしてとどける', 'Menyerahkannya ke kantor polisi sebagai barang temuan (遺失物)'],
      ['オークションサイトで販売してホテルの売上に加える', 'おーくしょんではんばいする', 'Menjualnya dan memasukkan ke pendapatan hotel'],
      ['次の宿泊客にプレゼントする', 'つぎのしゅくはくきゃくにぷれぜんとする', 'Memberikannya ke tamu berikutnya'],
    ],
    1,
    'Sesuai SSW 2 Bab 01 Bagian D (遺失物の保管): barang tertinggal wajib disimpan selama periode tertentu (一定期間保管). Jika pemilik tetap tidak ditemukan, wajib dilaporkan dan diserahkan ke polisi (警察に遺失物として届ける).',
    'Barang tertinggal tak bertuan tidak boleh dimiliki staf — wajib lapor polisi!'
  ),
  q(
    'hotel-fo-20',
    'Bab 01 · Jenis Pajak Daerah',
    'Pilih penjelasan yang tepat mengenai biaya tambahan selain tarif dasar kamar.',
    '日本の宿泊施設（特に温泉地や特定の自治体）で、宿泊料金以外に請求されることがある税金はどれですか。',
    'Pajak daerah apa saja yang sering ditambahkan di luar tarif dasar kamar di Jepang (khususnya daerah onsen atau kota tertentu)?',
    [
      ['宿泊税と入湯税', 'しゅくはくぜいとにゅうとうぜい', 'Pajak Menginap (Shukuhakuzei) dan Pajak Onsen (Nyūtōzei)'],
      ['自動車税と固定資産税', 'じどうしゃぜいとこていしさんぜい', 'Pajak kendaraan dan pajak bumi bangunan'],
      ['酒税とたばこ税のみ', 'しゅぜいとたばこぜいのみ', 'Pajak minuman keras dan rokok'],
      ['関税と所得税', 'かんぜいとしょとくぜい', 'Bea cukai dan pajak penghasilan'],
    ],
    0,
    'Pada materi Reservasi & Akuntansi Bab 01, tamu sering menanyakan biaya di luar tarif dasar kamar seperti 宿泊税 (pajak penginapan daerah tertentu), 入湯税 (pajak pemandian air panas/onsen), dan サービス料 (service charge).',
    'Selalu periksa kebijakan pajak lokal (宿泊税・入湯税) sebelum mencetak 請求明細書.'
  ),
];

// ============================================================================
// 2. TES MATERI PLANNING & PROMOTION (HARI 4-5) — 20 SOAL
// ============================================================================
export const TRYOUT_HOTEL_PLAN_QUESTIONS: TryoutQuestion[] = [
  q(
    'hotel-plan-01',
    'Bab 02 · Perencanaan & Hukum Biro Perjalanan (SSW 2)',
    'Pilih aturan hukum penting saat merancang paket wisata hotel.',
    '宿泊と宿泊施設までの交通手段（飛行機、電車、バスなど）をパッケージにした商品を販売するために必要な手続きは何ですか。',
    'Prosedur hukum apa yang wajib dipenuhi jika hotel ingin menjual paket gabungan kamar + transportasi (pesawat/kereta/bus)?',
    [
      ['旅行業法に基づく旅行業の登録が必要（未登録は違法）', 'りょこうぎょうほうにもとづくりょこうぎょうのとうろくがひつよう', 'Wajib terdaftar sebagai usaha biro perjalanan berdasar 旅行業法 (ilegal jika tidak)'],
      ['ホテルのSNSアカウントで告知するだけで販売できる', 'えすえぬえすでこくちするだけではんばいできる', 'Cukup diumumkan di SNS hotel langsung boleh dijual'],
      ['フロント係が個人でバス会社と口約束すればよい', 'くちやくそくすればよい', 'Cukup perjanjian lisan staf front office'],
      ['宿泊税を2倍支払えば許可なしでよい', 'しゅくはくぜいを2ばいはらえばよい', 'Membayar pajak hotel dua kali lipat'],
    ],
    0,
    'SSW 2 Bab 02 (hal. 25) menekankan: menggabungkan akomodasi + transportasi (pesawat/kereta/bus) menjadi satu paket jual tanpa registrasi 旅行業 (Usaha Biro Perjalanan) menurut UU 旅行業法 adalah tindakan ILEGAL.',
    'Paket hotel + transportasi = wajib izin 旅行業法; paket hotel + pengalaman lokal/makan dalam hotel boleh langsung.'
  ),
  q(
    'hotel-plan-02',
    'Bab 02 · Segmentasi Pasar',
    'Pilih pasangan paket dan target pasar yang paling tepat.',
    '「宿泊＋地域の日本文化体験」というプランで主にターゲットとする客層はどれですか。',
    'Target segmen tamu manakah yang paling sesuai untuk paket "Menginap + Pengalaman Budaya Jepang Lokal"?',
    [
      ['海外からのインバウンド客層', 'かいがいからのいんばうんどきゃくそう', 'Wisatawan mancanegara (Inbound)'],
      ['単身赴任の長期下宿客のみ', 'たんしんふにんのげしゅくきゃくのみ', 'Pekerja pindahan kos jangka panjang'],
      ['近隣のビジネス会議参加者のみ', 'きんりんのびじねすかいぎさんかしゃのみ', 'Peserta rapat bisnis lokal saja'],
      ['ウォークインの深夜仮眠客', 'うぉーくいんのしんやかみんきゃく', 'Tamu walk-in menginap singkat tengah malam'],
    ],
    0,
    'Buku teks Bab 02 mencontohkan 3 pasangan target: (1) Menginap + budaya Jepang lokal → 海外からのインバウンド客層; (2) Menginap + makanan sehat bahan lokal → ベジタリアン・ビーガン客層; (3) Suite room → 富裕層 (segmen kaya).',
    'Pahami kebutuhan tiap segmen sebelum menyusun paket (ターゲティング).'
  ),
  q(
    'hotel-plan-03',
    'Bab 02 · Istilah Paket Menginap',
    'Pilih perbedaan yang tepat antara 1泊2食 dan B&B.',
    '主にホテルで販売されることが多く、「宿泊料金の中に朝食のみ含まれているプラン」を何と言いますか。',
    'Paket kamar yang umumnya dijual di hotel dan hanya mencakup kamar + sarapan pagi disebut?',
    [
      ['１泊２食（いっぱくにしょく）', 'いっぱくにしょく', '1 malam 2 makan (makan malam + sarapan, khas Ryokan)'],
      ['ベッド＆ブレックファースト（B&B）', 'べっどあんどぶれっくふぁーすと', 'Bed & Breakfast (hanya termasuk sarapan)'],
      ['オールインクルーシブ', 'おーるいんくるーしぶ', 'All-inclusive (semua makan, minuman & aktivitas)'],
      ['デイユース', 'でいゆーす', 'Day-use (pemakaian siang tanpa menginap)'],
    ],
    1,
    '１泊２食 (makan malam + sarapan) lazim dijual di Ryokan, sedangkan ベッド＆ブレックファースト (B&B, hanya sarapan) lazim dijual di hotel.',
    '1泊2食 = Ryokan (dinner + breakfast); B&B = Hotel (breakfast only).'
  ),
  q(
    'hotel-plan-04',
    'Bab 02 · Istilah Bisnis Hotel',
    'Pilih definisi paling tepat dari 預り金 (デポジット).',
    '宿泊企画や予約時に使われる「預り金（デポジット）」とはどのようなお金ですか。',
    'Apa arti istilah 預り金 (デポジット / Deposit) dalam reservasi dan operasional perhotelan?',
    [
      ['サービスの利用を保証するためにあらかじめ支払われる金額', 'さーびすのりようをほしょうするためにしはらわれるきんがく', 'Dana jaminan yang dibayarkan di muka untuk menjamin penggunaan layanan'],
      ['OTAへ毎月支払う送客手数料', 'おーてぃーえーへしはらうそうきゃくてすうりょう', 'Komisi bulanan untuk OTA'],
      ['お客様がスタッフに渡すチップ', 'ちっぷ', 'Uang tip tamu ke staf'],
      ['チェックアウト後に忘れた現金', 'わすれたげんきん', 'Uang tunai yang tertinggal'],
    ],
    0,
    '預り金 (デポジット) adalah uang jaminan yang dibayarkan tamu untuk memastikan pembayaran atas pemakaian kamar maupun layanan selama menginap.',
    '預り金 = deposit / uang jaminan.'
  ),
  q(
    'hotel-plan-05',
    'Bab 02 · Sistem Operasional Hotel (SSW 2)',
    'Pilih fungsi utama dari PMS (Property Management System).',
    'ホテルの「PMS（プロパティ・マネジメント・システム）」の説明として正しいものはどれですか。',
    'Manakah penjelasan paling tepat mengenai PMS (Property Management System) pada SSW 2?',
    [
      ['予約管理、フロント管理、客室管理、ゲスト情報、会計管理などを効率的に管理するソフトウェア', 'よやく・ふろんと・きゃくしつ・げすとじょうほう・かいけいをかんりするそふと', 'Software terpadu untuk reservasi, front office, status kamar, data tamu, dan akuntansi'],
      ['厨房で料理を自動調理するロボット', 'ちゅうぼうでりょうりをじどうちょうりするろぼっと', 'Robot pemasak otomatis di dapur'],
      ['火災発生時に水を撒くスプリンクラー装置', 'すぷりんくらーそうち', 'Alat sprinkler pemadam api'],
      ['ワインの産地を判定するソムリエ専用器具', 'そむりえせんようきぐ', 'Alat sommelier penentu jenis wine'],
    ],
    0,
    'PMS adalah inti sistem manajemen hotel yang mengintegrasikan 予約管理, フロント管理, 客室管理, ゲスト情報, dan 会計管理. Sementara ブッキングエンジン adalah alat pemesanan online di situs resmi hotel.',
    'PMS = sistem internal pengelola hotel; Booking Engine = mesin reservasi di web resmi hotel.'
  ),
  q(
    'hotel-plan-06',
    'Bab 02 · OTA vs Direct Booking (SSW 2)',
    'Pilih keunggulan Direct Booking dan besar komisi umum OTA sesuai SSW 2.',
    'OTA（オンライン旅行代理店）経由の予約と比べて、「ダイレクトブッキング」が宿泊施設にもたらす最大のメリットは何ですか。',
    'Dibandingkan reservasi melalui OTA, apa keuntungan utama Direct Booking (pemesanan langsung) bagi pihak hotel?',
    [
      ['売上高の約8〜15%に相当するOTAへの送客手数料負担を減らせる', 'うりあげのやく8〜15%のてすうりょうふたんをへらせる', 'Mengurangi beban biaya komisi OTA yang umumnya sekitar 8%–15% dari penjualan'],
      ['パスポートのコピーが不要になる', 'ぱすぽーとのこぴーがふようになる', 'Tidak perlu fotokopi paspor tamu asing'],
      ['消防訓練を年1回に減らせる', 'しょうぼうくんれんをねん1かいにへらせる', 'Latihan kebakaran cukup 1x setahun'],
      ['清掃作業を省略できる', 'せいそうさぎょうをしょうりゃくできる', 'Membersihkan kamar tidak lagi wajib'],
    ],
    0,
    'SSW 2 Bab 02 (hal. 26) menyebutkan komisi OTA umumnya sekitar 8%–15% dari penjualan. Direct Booking lewat website sendiri (sering diberi 宿泊特典 atau ベストレート保証) menekan beban komisi tersebut.',
    'Komisi OTA ≈ 8%–15%; Direct Booking menghemat komisi dengan insentif Best Rate Guarantee / bonus.'
  ),
  q(
    'hotel-plan-07',
    'Bab 02 · Istilah Wisatawan (FIT & VIP)',
    'Pilih definisi wisatawan FIT (Free Independent Traveler).',
    '旅行用語の「FIT（フリー・インディペンデント・トラベラー）」とはどのような旅行者を指しますか。',
    'Siapakah yang dimaksud dengan FIT (Free Independent Traveler)?',
    [
      ['ツアーパッケージを利用せず、自分で旅行プランを作り現地で自由に行動する個人旅行者', 'つあーぱっけーじをりようせずじぶんでりょこうぷらんをつくるこじんりょこうしゃ', 'Wisatawan mandiri tanpa paket tur agen, mengatur rencana sendiri secara bebas'],
      ['50名以上で団体バスに乗って来る修学旅行生', 'だんたいばすのしゅうがくりょこうせい', 'Rombongan karyawisata sekolah 50+ orang'],
      ['プライバシー優先の特別待遇を受けるVIPのみ', 'とくべつたいぐうのぶいあいぴーのみ', 'Hanya tamu VIP yang mendapat layanan privat'],
      ['宿泊予約をキャンセルした後に電話してくる人', 'きゃんせるしたあとにでんわしてくるひと', 'Tamu yang menghubungi setelah pembatalan'],
    ],
    0,
    'FIT adalah pelancong independen yang merencanakan perjalanan secara mandiri di lokasi tanpa membeli paket tur standar dari travel agent.',
    'FIT = wisatawan perorangan mandiri; インバウンド = wisatawan asing masuk ke Jepang.'
  ),
  q(
    'hotel-plan-08',
    'Bab 02 · Hitungan OCC (Tingkat Hunian)',
    'Hitung tingkat hunian (稼働率 / OCC) berdasarkan rumus resmi buku teks.',
    '総客室数が 120 室のホテルで、本日 90 室が稼働している場合、稼働率（OCC）は何％ですか。',
    'Sebuah hotel memiliki total 120 kamar. Jika hari ini terisi 90 kamar, berapa tingkat hunian (OCC)-nya?',
    [
      ['65%', '65ぱーせんと', '65%'],
      ['75%', '75ぱーせんと', '75%'],
      ['80%', '80ぱーせんと', '80%'],
      ['90%', '90ぱーせんと', '90%'],
    ],
    1,
    'Rumus OCC = 予約室数 ÷ 総室数 × 100. Maka 90 ÷ 120 × 100 = 0,75 × 100 = 75%.',
    'Rumus OCC = (Kamar Terjual ÷ Total Kamar) × 100%.'
  ),
  q(
    'hotel-plan-09',
    'Bab 02 · Hitungan ADR (Average Daily Rate)',
    'Hitung ADR berdasarkan rumus resmi buku teks.',
    'ある日の宿泊売上の合計が 1,200,000 円で、稼働していた客室数が 80 室だった場合、ADR はいくらですか。',
    'Jika total penjualan kamar hari itu ¥1.200.000 dengan 80 kamar yang beroperasi/terjual, berapa nilai ADR-nya?',
    [
      ['10,000 円', 'いちまんえん', '¥10.000'],
      ['12,000 円', 'いちまんにせんえん', '¥12.000'],
      ['15,000 円', 'いちまんごせんえん', '¥15.000'],
      ['18,000 円', 'いちまんはっせんえん', '¥18.000'],
    ],
    2,
    'Rumus ADR = 宿泊売り上げ合計額 ÷ 稼働している客室数. Maka 1.200.000 ÷ 80 = ¥15.000 per kamar terisi.',
    'ADR mengukur rata-rata harga jual kamar yang terjual.'
  ),
  q(
    'hotel-plan-10',
    'Bab 02 · Hitungan RevPAR',
    'Hitung RevPAR dari nilai OCC dan ADR.',
    'あるホテルの客室稼働率（OCC）が 80%、客室平均単価（ADR）が 10,000 円のとき、RevPAR はいくらですか。',
    'Jika tingkat hunian (OCC) sebuah hotel adalah 80% dan tarif rata-rata (ADR) adalah ¥10.000, berapa nilai RevPAR?',
    [
      ['6,000 円', 'ろくせんえん', '¥6.000'],
      ['8,000 円', 'はっせんえん', '¥8.000'],
      ['10,000 円', 'いちまんえん', '¥10.000'],
      ['12,500 円', 'いちまんにせんごひゃくえん', '¥12.500'],
    ],
    1,
    'Rumus RevPAR = OCC × ADR. Jadi 80% (0,8) × ¥10.000 = ¥8.000. RevPAR merepresentasikan pendapatan per kamar yang tersedia dijual.',
    'RevPAR = OCC × ADR (memantau keseimbangan antara okupansi & harga kamar).'
  ),
  q(
    'hotel-plan-11',
    'Bab 02 · Strategi Harga (Dynamic Pricing & Revenue)',
    'Pilih alasan mengapa industri perhotelan dan penerbangan memakai Revenue Management.',
    'ホテル業界や航空業界でレベニューマネジメント（ダイナミックプライシングなど）が活用される理由は何ですか。',
    'Mengapa industri perhotelan dan maskapai penerbangan sangat mengandalkan Revenue Management?',
    [
      ['「客室」や「座席」といった在庫を翌日以降に繰り越すことができない産業だから', 'ざいこをくりこせないさんぎょうだから', 'Karena stok (kamar malam ini / kursi penerbangan) tidak dapat disimpan ke hari esok'],
      ['法律で毎日同じ金額しか販売してはいけないから', 'まいにちおなじきんがくしかうれないから', 'Karena hukum mewajibkan tarif selalu tetap'],
      ['清掃スタッフを雇わずに済むから', 'せいそうすたっふがふようだから', 'Karena meniadakan biaya pembersihan kamar'],
      ['OTAを使わなくても必ず満室になるから', 'かならずまんしつになるから', 'Karena hotel selalu penuh tanpa promosi'],
    ],
    0,
    'Kamar yang kosong malam ini menjadi pendapatan yang hilang selamanya (在庫を繰り越せない産業). Oleh karena itu, harga diatur secara strategis (Dynamic Pricing) berdasarkan data historis & tren permintaan.',
    'Kunci Revenue Management: kamar kosong malam ini tidak bisa dijual besok!'
  ),
  q(
    'hotel-plan-12',
    'Bab 02 · Yield Management (SSW 2)',
    'Pilih risiko bila hotel menaikkan diskon semata-mata demi menaikkan OCC.',
    'イールドマネジメントの考え方において、稼働率（OCC）を上げるためだけに大幅な割引を行うと何が起きますか。',
    'Dalam konsep Yield Management (SSW 2), apa yang pasti terjadi jika hotel hanya memberi diskon besar semata-mata untuk menaikkan OCC?',
    [
      ['イールド（収益）が必然的に低下してしまう', 'いーるど（しゅうえき）がひつぜんてきにていかする', 'Yield (total pendapatan/profitabilitas) pasti ikut turun'],
      ['ADRが2倍以上に跳ね上がる', 'えーでぃーあーるが2ばいになる', 'ADR otomatis naik dua kali lipat'],
      ['口コミがすべて非公開になる', 'くちこみがひこうかいになる', 'Semua ulasan tamu menjadi privat'],
      ['リピーターの来館が禁止される', 'りぴーたーのらいかんがきんしされる', 'Tamu berulang dilarang menginap'],
    ],
    0,
    'SSW 2 Bab 02 (hal. 28) menjelaskan: menurunkan harga besar-besaran hanya demi menaikkan OCC akan menurunkan Yield; sebaliknya jika tidak memberi diskon saat permintaan kecil, kamar tidak laku. Kuncinya membaca data masa lalu dan tren permintaan.',
    'Yield Management = menyeimbangkan tarif dan jumlah kamar terjual agar profit maksimal.'
  ),
  q(
    'hotel-plan-13',
    'Bab 02 · Hubungan Stakeholder (広報業務)',
    'Pilih siapa saja yang termasuk ステークホルダー dalam kerja Humas (広報業務).',
    '広報業務で良好な関係を築くべき「ステークホルダー」に含まれるものはどれですか。',
    'Siapakah yang termasuk "Stakeholder" dalam tujuan informasi publik / Humas (広報業務)?',
    [
      ['旅行者、関係取引先、株主、自社の従業員、地域住民など', 'りょこうしゃ・とりひきさき・かぶぬし・じゅうぎょういん・ちいきじゅうみん', 'Wisatawan, mitra bisnis, pemegang saham, karyawan sendiri, dan warga sekitar'],
      ['旅行代理店とOTAのシステム開発者のみ', 'りょこうだいりてんのかいはつしゃのみ', 'Hanya developer sistem OTA'],
      ['競合他社の総支配人のみ', 'きょうごうたしゃのしはいにんのみ', 'Hanya manajer hotel pesaing'],
      ['保健所の検査官のみ', 'ほけんじょのけんさかんのみ', 'Hanya inspektur Hokenjo'],
    ],
    0,
    'Menurut Bab 02 bagian 2 (広報業務), informasi perusahaan ditujukan membangun relasi baik dengan seluruh pemangku kepentingan: 宿泊客/旅行者, 関係取引先 (mitra), 株主 (pemegang saham), 従業員 (karyawan), dan 地域住民 (masyarakat lokal).',
    'Humas (広報) menjangkau pihak eksternal maupun internal/komunitas sekitar.'
  ),
  q(
    'hotel-plan-14',
    'Bab 02 · Website Resmi Hotel (SSW 2)',
    'Pilih jumlah paket menginap paling efektif di situs resmi hotel sesuai SSW 2.',
    '自社ウェブサイトに宿泊プランを掲載する際、もっとも有効とされるプラン数はいくつですか。',
    'Menurut materi SSW 2, berapa jumlah paket menginap paling efektif untuk ditampilkan di situs resmi hotel?',
    [
      ['1〜2 プラン', '1から2ぷらん', '1–2 paket'],
      ['6〜15 プラン', '6から15ぷらん', '6–15 paket'],
      ['50〜80 プラン', '50から80ぷらん', '50–80 paket'],
      ['200 プラン以上', '200ぷらんいじょう', 'Di atas 200 paket'],
    ],
    1,
    'Teks SSW 2 halaman 30 secara spesifik menyatakan: 自社ウェブサイトに宿泊プランをのせる際にもっとも有効なプラン数は 6〜15 プランです (terlalu sedikit kurang pilihan, terlalu banyak membingungkan tamu).',
    'Angka kunci SSW 2 Website: jumlah paket efektif = 6–15 paket!'
  ),
  q(
    'hotel-plan-15',
    'Bab 02 · Optimasi Website (SEO)',
    'Pilih arti dan tujuan penerapan SEO pada website hotel.',
    '自社ホームページ運用における「SEO（検索エンジン最適化）」の主な目的は何ですか。',
    'Apa tujuan utama penerapan SEO (検索エンジン最適化) pada website resmi hotel?',
    [
      ['検索エンジンでのウェブサイトの表示順位を向上させること', 'けんさくえんじんでのひょうじじゅんいをこうじょうさせること', 'Meningkatkan peringkat tampilan situs di mesin pencari (Google, dll.)'],
      ['部屋のエアコン温度を遠隔操作すること', 'えあこんおんどをえんかくそうさすること', 'Mengontrol suhu AC kamar dari jarak jauh'],
      ['従業員の出退勤タイムカードを記録すること', 'たいむかーどをきろくすること', 'Mencatat absensi jam kerja karyawan'],
      ['消防車への119番通報を自動化すること', '119ばんつうほうをじどうかすること', 'Mengotomatiskan panggilan darurat 119'],
    ],
    0,
    'SEO (Search Engine Optimization) dilakukan dengan memakai kata kunci tepat dan meningkatkan kualitas konten agar posisi website hotel lebih tinggi di hasil mesin pencari.',
    'SEO yang baik mendatangkan trafik langsung ke booking engine situs hotel.'
  ),
  q(
    'hotel-plan-16',
    'Bab 02 · Strategi SNS (Media Sosial)',
    'Pilih tindakan yang dianjurkan saat mengelola akun SNS penginapan.',
    '宿泊施設のSNS運用方法として、効果的で正しい取り組みはどれですか。',
    'Manakah praktik pengelolaan SNS hotel yang tepat sesuai buku teks SSW?',
    [
      ['地域の観光協会や地元企業とタッグを組み、共同キャンペーンなどで地域全体を盛り上げる', 'ちいきのかんこうきょうかいやきぎょうとれんけいし、きょうどうきゃんぺーんをおこなう', 'Berkolaborasi dengan asosiasi wisata & bisnis lokal untuk promosi bersama'],
      ['お客様からの質問やコメントには一切返信しない', 'しつもんやこめんとにいっさいへんしんしない', 'Tidak membalas komentar atau pertanyaan tamu'],
      ['1年に1回だけ投稿して分析は行わない', '1ねんに1かいだけとうこうする', 'Posting setahun sekali tanpa analisis'],
      ['宿泊客の個人住所をSNSに公開する', 'しゅくはくきゃくのこじんじゅうしょをこうかいする', 'Mempublikasikan alamat pribadi tamu di SNS'],
    ],
    0,
    '6 poin SNS di buku teks meliputi: perencanaan konten, posting rutin (beberapa kali seminggu–harian), membalas komentar/like secara aktif, kolaborasi daerah (地域との連携), memaksimalkan User-Generated Content (UGC/tagar tamu), dan evaluasi lewat alat analitik.',
    'SNS hotel unggul saat aktif berinteraksi, memicu UGC tamu, dan bersinergi dengan wisata lokal.'
  ),
  q(
    'hotel-plan-17',
    'Bab 02 · Istilah Pemasaran (SSW 2)',
    'Pilih arti istilah ブランディング (Branding) yang benar.',
    '広報業務の「ブランディング戦略」の説明として正しいものはどれですか。',
    'Manakah definisi yang tepat untuk Strategi Branding (ブランディング戦略)?',
    [
      ['施設独自の価値や魅力を強調し、一貫したメッセージを伝えて認知度向上・価格競争からの脱却を図ること', 'どくじのかちをきょうちょうし、いっかんしためっせーじでかかくきょうそうからだっきゃくすること', 'Menekankan keunikan nilai hotel secara konsisten agar dikenal luas & terlepas dari perang harga'],
      ['メディア向けにイベントや新商品を発表する公式声明文のこと', 'こうしきせいめいぶんのこと', 'Siaran pers resmi untuk media massa'],
      ['客室料金を1時間おきに半額にすること', 'きゅうにりょうきんをはんがくにすること', 'Menurunkan tarif menjadi setengah harga setiap jam'],
      ['市場を特定の基準で細分化すること', 'しじょうをさいぶんかすること', 'Memecah pasar menjadi kelompok kecil'],
    ],
    0,
    'ブランディング menonjolkan keunikan nilai fasilitas secara konsisten agar menciptakan loyalitas pelanggan dan menghindari perang harga murah. Adapun rilis resmi media disebut プレスリリース, dan pemecahan pasar disebut セグメンテーション.',
    'Branding = nilai unik & keluar dari perang harga; Press Release = rilis media resmi.'
  ),
  q(
    'hotel-plan-18',
    'Bab 02 · Segmentasi & Targeting (SSW 2)',
    'Urutkan konsep pemasaran Segmentasi dan Targeting.',
    '市場を特定の基準で細分化して顧客グループに分けることを（　A　）、その中から最も利益を見込める層を選んで焦点を当てることを（　B　）と言います。',
    'Memecah pasar menjadi kelompok pelanggan berdasarkan kriteria tertentu disebut ( A ), lalu memilih segmen paling potensial untuk disasar disebut ( B ).',
    [
      ['A：セグメンテーション ／ B：ターゲティング', 'せぐめんてーしょん ／ たーげてぃんぐ', 'A: Segmentasi / B: Targeting'],
      ['A：ターゲティング ／ B：セグメンテーション', 'たーげてぃんぐ ／ せぐめんてーしょん', 'A: Targeting / B: Segmentasi'],
      ['A：プレスリリース ／ B：口コミ', 'ぷれすりりーす ／ くちこみ', 'A: Press Release / B: Ulasan'],
      ['A：アップセル ／ B：ウォークイン', 'あっぷせる ／ うぉーくいん', 'A: Upsell / B: Walk-in'],
    ],
    0,
    'SSW 2 Bab 02 hal. 32: langkah pertama memecah pasar = セグメンテーション (Segmentation); langkah kedua memilih segmen paling menguntungkan dan memfokuskan pemasaran ke sana = ターゲティング (Targeting).',
    'Urutan logis: Segmentasi (bagi kelompok) → Targeting (pilih sasaran).'
  ),
  q(
    'hotel-plan-19',
    'Bab 02 · Dampak Ulasan (口コミ)',
    'Pilih penjelasan yang tepat tentang 口コミ (Word-of-Mouth / Review online).',
    '宿泊施設における「口コミ」についての説明として適切なものはどれですか。',
    'Manakah pernyataan yang benar mengenai 口コミ (ulasan tamu)?',
    [
      ['実際に宿泊したお客様がOTAサイト・評価サイト・SNS上で体験を共有することで形成され、集客に大きく影響する', 'しゅくはくしたおきゃくさまがたいけんをきょうゆうしてけいせいされ、しゅうきゃくにおおきくえいきょうする', 'Terbentuk dari tamu yang benar-benar menginap saat berbagi pengalaman di OTA/SNS dan sangat memengaruhi jumlah tamu baru'],
      ['ホテルの支配人だけが社内報に書く文章のこと', 'しはいにんだけがしゃないほうにかくぶんしょう', 'Hanya artikel internal manajer'],
      ['宿泊予約を断るときに使う定型文のこと', 'よやくをことわるていけいぶん', 'Kalimat penolakan reservasi'],
      ['ホテル内の非常放送設備の別称', 'ひじょうほうそうせつびのべっしょう', 'Nama lain pengeras suara darurat'],
    ],
    0,
    '口コミ sangat memengaruhi reputasi dan minat menginap calon tamu di OTA maupun SNS. Oleh karena itu, umpan balik ulasan juga wajib dikumpulkan untuk perbaikan layanan.',
    'Pelayanan baik mendorong 口コミ positif dan tamu リピーター.'
  ),
  q(
    'hotel-plan-20',
    'Bab 02 · Press Release (SSW 2)',
    'Pilih tujuan dibuatnya プレスリリース oleh hotel.',
    '「プレスリリース（Press Release）」はどのような場面で利用されますか。',
    'Untuk tujuan apa hotel menerbitkan Press Release (プレスリリース)?',
    [
      ['メディアを通じて新商品の発表、イベントの告知、業績の報告など重要な公式情報を広く発信する時', 'めでぃあをつうじてしんしょうひん・いべんと・ぎょうせきをひろくはっしんする', 'Saat mengumumkan produk/paket baru, event, atau laporan kinerja secara resmi melalui media massa'],
      ['レストランで割り箸とおしぼりを補充する時', 'わりばしをおぎなうとき', 'Saat mengisi ulang sumpit di restoran'],
      ['館内の忘れ物を警察に届ける時', 'わすれものをけいさつにとどけるとき', 'Saat melapor barang hilang ke polisi'],
      ['吐瀉物を次亜塩素酸ナトリウムで消毒する時', 'としゃぶつをしょうどくするとき', 'Saat mendisinfeksi muntahan tamu'],
    ],
    0,
    'SSW 2 Bab 02 hal. 32: プレスリリース adalah pernyataan resmi / dokumen rilis ke media untuk mengumumkan produk baru, acara, dan laporan kinerja perusahaan.',
    'Press Release = dokumen berita resmi untuk media massa.'
  ),
];

// ============================================================================
// 3. TES MATERI CUSTOMER SERVICE & ETIKA PELAYANAN (HARI 6-8 & HARI 14) — 20 SOAL
// ============================================================================
export const TRYOUT_HOTEL_CS_QUESTIONS: TryoutQuestion[] = [
  q(
    'hotel-cs-01',
    'Bab 03 · Salam kepada Tamu',
    'Pilih ungkapan pelayanan paling tepat saat hotel meminta sesuatu kepada tamu.',
    'お客様にこちらから「こちらでお待ちください」とお願いする際、最初に添える最適な表現はどれですか。',
    'Saat kita meminta tamu melakukan sesuatu (misalnya menunggu di suatu tempat), frasa pembuka/penyangga apa yang paling tepat?',
    [
      ['恐れ入りますが、…', 'おそれいりますが、…', 'Mohon maaf merepotkan, ...'],
      ['いらっしゃいませ、…', 'いらっしゃいませ、…', 'Selamat datang, ...'],
      ['お疲れさまでした、…', 'おつかれさまでした、…', 'Terima kasih atas kerja kerasnya, ...'],
      ['ありがとうございました、…', 'ありがとうございました、…', 'Terima kasih banyak (saat pulang), ...'],
    ],
    0,
    'Sesuai Bab 03 bagian 1 (あいさつ), 「恐れ入りますが、…」 dipakai saat mengajukan permohonan/permintaan kepada tamu agar terdengar sopan dan tidak memaksa (クッション言葉).',
    'Meminta ke tamu → 「恐れ入りますが、…」; Memenuhi permintaan tamu → 「はい、かしこまりました」.'
  ),
  q(
    'hotel-cs-02',
    'Bab 03 · Salam Sesama Karyawan',
    'Pilih salam yang benar ketika pulang kerja dan memanggil sesama staf.',
    '自分が先に仕事を終えて退勤する時のあいさつと、従業員同士で名前を呼ぶ時の正しいルールはどれですか。',
    'Apa salam yang benar saat Anda selesai bekerja dan pulang lebih dulu, serta aturan memanggil nama sesama rekan kerja?',
    [
      ['「お先に失礼します」と言い、名前は名字に「さん」をつけて呼ぶ', '「おさきにしつれいします」、みょうじに「さん」', 'Mengucapkan 「お先に失礼します」 dan memanggil nama belakang + 「さん」'],
      ['「お疲れさまでした」と言い、呼び捨てにする', '「おつかれさまでした」、よびすて', 'Mengucapkan 「お疲れさまでした」 tanpa 「さん」'],
      ['「いらっしゃいませ」と言い、下の名前だけで呼ぶ', '「いらっしゃいませ」、したのなまえだけ', 'Mengucapkan 「いらっしゃいませ」 dan hanya nama depan'],
      ['「申し訳ございません」と言って無言で帰る', '「もうしわけございません」', 'Mengucapkan 「申し訳ございません」'],
    ],
    0,
    'Aturan salam internal Bab 03 (hal. 29): Datang 「おはようございます」, Pulang duluan 「お先に失礼します」, Kepada yang pulang 「お疲れさまでした」, Istirahat 「休憩に入ります」, dan memanggil staf dengan 「名字＋さん」.',
    '「お先に失礼します」 untuk yang pulang; 「お疲れさまでした」 untuk yang ditinggal/mengucapkan ke rekan yang pulang.'
  ),
  q(
    'hotel-cs-03',
    'Bab 03 · Postur Dasar Pelayan',
    'Pilih rincian postur berdiri dasar yang benar (khususnya tangan dan kaki).',
    '接客の基本姿勢について、正しいものはどれですか。',
    'Manakah deskripsi postur dasar pelayanan (基本姿勢) yang paling benar sesuai buku teks?',
    [
      ['背筋を伸ばし、お腹とあごを軽く引き、足のかかとをつけてつま先を少し開け、腹よりやや下で右手を下にして軽く重ねる', 'せすじをのばし、かかとをつけつまさきをすこしあけ、みぎてをしたにしてかさねる', 'Punggung tegak, perut & dagu ditarik ringan, tumit rapat ujung kaki sedikit terbuka, tangan kanan di bawah kiri di depan perut bawah'],
      ['背中を丸め、ポケットに両手を入れて片足重心で立つ', 'ぽけっとにりょうてをいれる', 'Tangan di saku dan bertumpu satu kaki'],
      ['必ず左手を下にして胸の前で強く組む', 'ひだりてをしたにしてむねのまえでつよくくむ', 'Tangan kiri di bawah di depan dada dengan kaku'],
      ['足のかかとを肩幅以上に大きく開いて腕を組む', 'うでをくむ', 'Kaki terbuka lebar dan bersedekap'],
    ],
    0,
    'Sesuai ilustrasi dan poin hal. 30 (SSW 2 hal. 37): tegakkan punggung (背筋を伸ばす), tarik dagu ringan, rapatkan tumit dengan ujung kaki sedikit terbuka, lemaskan bahu, dan tumpuk ringan tangan kiri di atas tangan kanan (右手を下) sedikit di bawah perut (pria boleh di sisi badan secara alami).',
    'Ingat detail ujian: tangan kanan di BAWAH (右手を下) tepat di bawah perut!'
  ),
  q(
    'hotel-cs-04',
    'Bab 03 · Tiga Jenis Ojigi (Membungkuk)',
    'Pilih jenis ojigi dan sudut yang paling tepat untuk mengantar kepulangan tamu & meminta maaf.',
    'お客様がお帰りの際のお見送りや、お客様にお詫びする時に使うおじぎの名称と角度はどれですか。',
    'Nama dan sudut membungkuk (おじぎ) yang digunakan saat mengantar tamu pulang atau saat meminta maaf adalah?',
    [
      ['会釈（えしゃく）・約 15° 前傾', 'えしゃく・やく15ど', 'Eshaku · sekitar 15°'],
      ['普通礼 / 敬礼（ふつうれい / けいれい）・約 30° 前傾', 'ふつうれい / けいれい・やく30ど', 'Futsuurei / Keirei · sekitar 30°'],
      ['最敬礼（さいけいれい）・約 45° 前傾', 'さいけいれい・やく45ど', 'Saikeirei · sekitar 45°'],
      ['敬礼・約 90° 前傾', 'けいれい・やく90ど', 'Keirei · sekitar 90°'],
    ],
    2,
    '3 tingkatan Ojigi: ① 会釈 (~15°: berpapasan di koridor, mendatangi/meninggalkan meja makan); ② 普通礼/敬礼 (~30°: menyambut tamu datang/paling sering dipakai); ③ 最敬礼 (~45°: melepas kepulangan tamu & meminta maaf).',
    '15° Eshaku (berpapasan/meja) · 30° Keirei (sambut/umum) · 45° Saikeirei (antar pulang/minta maaf).'
  ),
  q(
    'hotel-cs-05',
    'Bab 03 & Hari 14 · Bahasa Hormat (敬語)',
    'Pilih definisi tepat dari 尊敬語 vs 謙譲語 vs 丁寧語.',
    '日本語の3種類の敬語のうち、「自分がへりくだることで相手を立てて敬意を表す」ものはどれですか。',
    'Di antara 3 jenis Keigo, manakah yang berfungsi "merendahkan diri sendiri agar meninggikan dan menghormati lawan bicara"?',
    [
      ['尊敬語（そんけいご）', 'そんけいご', 'Sonkeigo (meninggikan aksi atasan/tamu)'],
      ['謙譲語（けんじょうご）', 'けんじょうご', 'Kenjōgo (merendahkan aksi diri sendiri untuk menghormati tamu)'],
      ['丁寧語（ていねいご）', 'ていねいご', 'Teineigo (desu/masu/gozaimasu & o-/go-)'],
      ['方言（ほうげん）', 'ほうげん', 'Dialek daerah'],
    ],
    1,
    'Menurut tabel 3 jenis Keigo (hal. 32 / SSW 2 hal. 39): 尊敬語 meninggikan lawan bicara/tamu (例: いらっしゃる, 召し上がる); 謙譲語 merendahkan tindakan diri sendiri (例: 参る, 申す, 拝見する); 丁寧語 memperhalus akhiran です・ます・ございます dan awalan お・ご.',
    'Tindakan staf ke tamu pakai 謙譲語; tindakan tamu pakai 尊敬語.'
  ),
  q(
    'hotel-cs-06',
    'Bab 03 & Hari 14 · Praktik Keigo di Hotel',
    'Pilih kalimat Keigo yang benar untuk mengantarkan minuman ke kamar tamu.',
    'フロントやレストランで「（私が）お水をお持ちします」を最も自然で正しい敬語で言うとどれですか。',
    'Manakah kalimat Keigo paling tepat saat staf mengatakan "(Saya) akan membawakan air" kepada tamu?',
    [
      ['ただいまお水をお持ちいたしますので、少々お待ちくださいませ。', 'ただいまおみずをおもちいたしますので、しょうしょうおまちくださいませ。', 'Saya akan segera membawakan airnya, mohon tunggu sebentar.'],
      ['ただいまお水を召し上がりますので、待ってください。', 'ただいまおみずをめしあがりますので、まってください。', 'Kalimat salah subjek (召し上がる adalah aksi tamu)'],
      ['ただいまお水がいらっしゃいます。', 'ただいまおみずがいらっしゃいます。', 'Salah (いらっしゃいます untuk orang/tamu, bukan benda mati)'],
      ['水を持ってくるから待っててね。', 'みずをもってくるからまっててね。', 'Bahasa kasual tidak sopan'],
    ],
    0,
    '「お持ちする / お持ちいたす」 adalah bentuk 謙譲語 (tindakan staf membawakan untuk tamu), dipadukan dengan bentuk sopan 「少々お待ちくださいませ」.',
    '「お〜いたします」 = bentuk Kenjōgo sangat sopan untuk menawarkan aksi staf.'
  ),
  q(
    'hotel-cs-07',
    'Bab 03 · 16 Praktik Pelayanan',
    'Pilih cara berjalan yang benar saat mengantar tamu di dalam hotel.',
    '宿泊施設内でお客様をご案内する際の正しい歩き方はどれですか。',
    'Bagaimana posisi dan cara berjalan yang benar saat memandu tamu di koridor hotel?',
    [
      ['2〜3歩、左前方を、お客様の歩調に合わせながら歩く', '2〜3ぽ、ひだりぜんぽうを、おきゃくさまのほちょうにあわせる', 'Berjalan 2–3 langkah di depan sebelah kiri tamu sambil menyesuaikan kecepatan langkah tamu'],
      ['5メートル後ろから小走りで追いかける', '5めーとるうしろからおいかける', 'Berjalan 5 meter di belakang tamu'],
      ['10歩以上先を早歩きして振り向かない', '10ぽいじょうさきをはやあるきする', 'Berjalan cepat jauh di depan tanpa menoleh'],
      ['お客様の横を腕を組んで歩く', 'おきゃくさまのよこをうでをくんであるく', 'Berjalan berhimpitan bergandengan'],
    ],
    0,
    'Praktik #2 hal. 33 (SSW 2 hal. 40): berjalanlah 2–3 langkah di depan sebelah kiri (2〜3歩、左前方) dan sesuaikan kecepatan langkah dengan tamu (歩調に合わせる).',
    'Posisi memandu tamu = 2–3 langkah di kiri depan (左前方), sesuaikan kecepatan.'
  ),
  q(
    'hotel-cs-08',
    'Bab 03 · 16 Praktik Pelayanan',
    'Pilih gerakan tangan yang tepat saat menunjukkan arah atau peta.',
    '地図を使ってお客様に道案内をする際や方向を示す際の正しい手の形はどれですか。',
    'Bagaimana posisi telapak dan jari tangan yang benar saat menunjukkan peta atau arah kepada tamu?',
    [
      ['手のひらを上に向け、4本の指をそろえてご案内する', 'てのひらをうえにむけ、4ほんのゆびをそろえる', 'Telapak tangan menghadap ke atas dengan 4 jari dirapatkan'],
      ['人差し指1本だけで地図や方向を指さす', 'ひとさしゆび1ぽんだけでゆびさす', 'Menunjuk langsung dengan satu jari telunjuk'],
      ['親指を立てて背中越しに指し示す', 'おやゆびをたててしめす', 'Menunjuk lewat bahu dengan ibu jari'],
      ['握りこぶしのまま方向を示す', 'にぎりこぶしのまましめす', 'Menunjuk dengan kepalan tangan'],
    ],
    0,
    'Praktik #6: menunjuk dengan satu jari telunjuk dianggap tidak sopan di Jepang. Gunakan tangan terbuka dengan telapak menghadap ke atas dan keempat jari rapat (手のひらを上に向け、4本の指をそろえる).',
    'Selalu arahkan dengan 4 jari rapat + telapak ke atas; dilarang menunjuk 1 jari!'
  ),
  q(
    'hotel-cs-09',
    'Bab 03 · 16 Praktik Pelayanan',
    'Pilih cara menyerahkan kunci kamar & respons saat dipanggil tamu.',
    'ルームキーをお客様に渡す際の正しい渡し方と、お客様に呼び止められた時の返事の組み合わせはどれですか。',
    'Bagaimana cara menyerahkan room key dan respons yang tepat ketika Anda dipanggil berhenti oleh tamu?',
    [
      ['相手から見て正面の向きで両手で渡し、呼ばれたら「お呼びでございますか」と返事する', 'あいてからみてしょうめんのむきでりょうてでわたし、「およびでございますか」とへんじする', 'Arahkan kunci menghadap depan bagi tamu dengan 2 tangan; saat dipanggil jawab 「お呼びでございますか」'],
      ['自分から見て正面にして片手で渡し、「何ですか」と返事する', 'かたてでわたし、「なんですか」という', 'Serahkan dengan satu tangan menghadap kita; jawab 「何ですか」'],
      ['カウンターに置いて押し出し、「はい」とだけ答える', 'はいとだけこたえる', 'Dorong kunci di meja dan hanya jawab singkat'],
      ['後ろ手で渡し、「ちょっと待って」と言う', 'ちょっとまってという', 'Berikan sembarangan dan bilang tunggu sebentar'],
    ],
    0,
    'Praktik #4 & #7: Saat dipanggil tamu jawab 「お呼びでございますか」. Saat menyerahkan kunci atau dokumen, hadapkan bagian depannya agar mudah dibaca/diambil tamu (相手から見て正面) dan serahkan dengan kedua tangan (両手).',
    'Serahkan barang dengan 2 tangan menghadap tamu; dipanggil → 「お呼びでございますか」.'
  ),
  q(
    'hotel-cs-10',
    'Bab 03 · Pelayanan Tamu Berkebutuhan Khusus',
    'Pilih cara berkomunikasi yang benar dengan tamu pengguna kursi roda & tunanetra.',
    '車いすのお客様および視覚障がいのお客様への接し方として正しいものはどれですか。',
    'Manakah cara interaksi yang tepat untuk tamu pengguna kursi roda dan tamu tunanetra?',
    [
      ['車いすのお客様とは目の高さを合わせ、視覚障がいのお客様には正面からお声かけをする', 'くるまいすのきゃくさまとはめのたかさをあわせ、しかくしょうがいのきゃくさまにはしょうめんからこえかけする', 'Sejajarkan tinggi pandangan mata dengan tamu kursi roda; sapa tamu tunanetra dari arah depan'],
      ['車いすの後ろから黙って急に押して移動させる', 'だまってうしろからいどうさせる', 'Mendorong kursi roda dari belakang tanpa berbicara'],
      ['視覚障がいのお客様の背後から急に肩を叩いて声をかける', 'はいごからきゅうにかたをたたく', 'Menepuk bahu tamu tunanetra dari belakang secara tiba-tiba'],
      ['駐車場は玄関から一番遠い端の場所を案内する', 'いちばんとおいばしょをあんないする', 'Mengarahkan ke parkiran paling jauh'],
    ],
    0,
    'Praktik #10 & #11 (SSW 2 hal. 40): (1) Sejajarkan tinggi mata (目の高さを合わせる) dan beri tempat parkir luas dekat pintu; (2) Sapa tamu tunanetra dari depan (正面からお声かけ) dan tanyakan bantuan apa yang dibutuhkan; (3) Untuk tamu bertongkat di restoran (#12), tawarkan kursi dekat pintu keluar-masuk.',
    'Kursi roda = sejajarkan mata + parkir dekat; Tunanetra = sapa dari depan; Tongkat = dekat pintu.'
  ),
  q(
    'hotel-cs-11',
    'Bab 03 · Tamu Tunarungu & Lupa Kunci (SSW 2)',
    'Pilih tindakan tepat untuk tamu tunarungu dan tamu yang lupa kunci di dalam kamar.',
    '客室内にルームキーを忘れて部屋に入れないお客様への正しい対応（SSW 2）はどれですか。',
    'Apa prosedur SSW 2 yang benar jika seorang tamu terkunci karena meninggalkan room key di dalam kamar?',
    [
      ['客室番号と名前の確認をして、部屋まで同行して鍵を開ける', 'きゃくしつばんごうとなまえのかくにんをして、へやまでどうこうしてかぎをあける', 'Konfirmasi nomor kamar dan nama tamu terlebih dahulu, lalu temani sampai kamar dan bukakan pintunya'],
      ['確認なしでフロントからスペアキーだけを渡す', 'かくにんなしですぺあきーだけわたす', 'Langsung serahkan kunci cadangan tanpa cek identitas'],
      ['新しい部屋の予約をもう一度取り直してもらう', 'あたらしいへやをとりなおしてもらう', 'Menyuruh tamu memesan kamar baru'],
      ['警備員が来るまで外で2時間待ってもらう', 'そとで2じかんまってもらう', 'Meminta tamu menunggu di luar gedung'],
    ],
    0,
    'SSW 2 Praktik #13 & #14 (hal. 41): untuk tamu tunarungu gunakan bahasa isyarat/tulisan (手話や筆談); untuk tamu lupa kunci dalam kamar, verifikasi nomor kamar + nama, lalu temani ke kamar untuk membukakan pintu (bukan sekadar memberi kunci tanpa verifikasi).',
    'Lupa kunci = cek nomor kamar + nama → temani ke kamar & buka pintu.'
  ),
  q(
    'hotel-cs-12',
    'Bab 03 · Kepuasan Tamu & Multikultural (SSW 2)',
    'Pilih hal yang perlu ditekankan saat melatih bawahan dan menghadapi tamu mancanegara.',
    '多国籍なお客様をお迎えする際、顧客満足度を高めるために心がけるべきこと（SSW 2）は何ですか。',
    'Menurut SSW 2 Bab 03, apa yang wajib diperhatikan staf ketika melayani tamu dari berbagai negara demi kepuasan pelanggan?',
    [
      ['常に文化的・宗教的違いへの理解と配慮を心がけて接すること', 'ぶんかてき・しゅうきょうてきちがいへのりかいとはいりょをこころがける', 'Senantiasa memahami dan memperhatikan perbedaan budaya serta agama tamu'],
      ['すべての国のお客様に日本の習慣を強制すること', 'にほんのしゅうかんをきょうせいする', 'Memaksa semua tamu mengikuti seluruh kebiasaan lokal tanpa pengecualian'],
      ['言葉が通じない場合は目を合わせず避けること', 'ことばがつうじないばあいはさける', 'Menghindari tamu bila bahasa berbeda'],
      ['クレームが起きない限りニーズを考えないこと', 'にーずをかんがえないこと', 'Tidak perlu memikirkan kebutuhan tamu'],
    ],
    0,
    'SSW 2 Praktik #15 & #16: (1) Ajarkan bawahan untuk 「常にお客様のニーズを考えた対応」; (2) Pahami & hormati perbedaan budaya dan agama (文化的、宗教的違いへの理解と配慮).',
    'Hospitality global = pahami perbedaan budaya/agama (Halal, vegetarian, adat) dan antisipasi kebutuhan tamu.'
  ),
  q(
    'hotel-cs-13',
    'Bab 03 · Etika Telepon',
    'Pilih langkah yang salah dalam 4 aturan menerima telepon hotel.',
    'ホテルの電話対応のポイントとして、不適切なものはどれですか。',
    'Manakah tindakan yang TIDAK tepat dalam 4 poin aturan menerima telepon di hotel?',
    [
      ['電話を取る前にメモと筆記用具を用意しておく', 'めもとひっきようぐをよういしておく', 'Menyiapkan memo dan alat tulis sebelum mengangkat telepon'],
      ['電話に出たら、まず名乗る', 'まずなのる', 'Menyebutkan nama hotel & diri sendiri terlebih dahulu'],
      ['取り次ぐ場合は相手の名前（会社名）を確認する', 'あいてのなまえ（かいしゃめい）をかくにんする', 'Memastikan nama dan instansi penelepon sebelum menyambungkan'],
      ['お客様が話し終えたら、お客様より先に受話器を置く', 'おきゃくさまよりさきにじゅわきをおく', 'Meletakkan gagang telepon lebih dulu sebelum tamu'],
    ],
    3,
    'Keempat poin telepon Bab 03: (1) Siapkan memo & pena; (2) Sebut nama saat mengangkat; (3) Pastikan nama/perusahaan saat menyambungkan; (4) Tunggu tamu meletakkan gagang telepon baru kita menutup telepon.',
    'Selalu biarkan tamu yang menutup telepon terlebih dahulu!'
  ),
  q(
    'hotel-cs-14',
    'Bab 03 · Penanganan Komplain (クレーム対応)',
    'Urutkan 3 langkah dasar penanganan keluhan tamu yang benar.',
    'お客様からクレーム（苦情）を受けた場合の基本的な対応手順として正しい順番はどれですか。',
    'Apa urutan prosedur standar 3 langkah saat menerima komplain dari tamu?',
    [
      ['まず不快にさせたことをお詫びする → 原因を丁寧に確認する → 責任者に報告する', 'まずおわび → げんいんをていねいにかくにん → せきにんしゃにほうこく', 'Minta maaf atas ketidaknyamanan → Konfirmasi penyebab dengan sopan → Lapor ke atasan/penanggung jawab'],
      ['自分で勝手に割引を決める → 原因を否定する → 報告しない', 'かってにわりびき → げんいんをひてい', 'Memberi diskon sendiri tanpa melapor'],
      ['お客様を叱る → 責任者に報告する → お詫びする', 'しかる → ほうこく → おわび', 'Menyalahkan tamu terlebih dahulu'],
      ['原因をメモする → 何も言わずに立ち去る', 'だまってたちさる', 'Mencatat lalu pergi tanpa meminta maaf'],
    ],
    0,
    'Sekalipun jelas kesalahan berasal dari diri sendiri, dilarang mencoba menyelesaikan semuanya sendiri karena dapat menumpuk ketidakpuasan tamu. Urutannya: (1) O-wabi (minta maaf dulu atas ketidaknyamanan), (2) Cek penyebab dengan saksama, (3) Lapor ke penanggung jawab.',
    'Jangan selesaikan komplain besar sendirian — selalu libatkan penanggung jawab setelah minta maaf & cek fakta!'
  ),
  q(
    'hotel-cs-15',
    'Bab 03 · 6 Kasus Komplain SSW 2',
    'Pilih penanganan SSW 2 untuk kasus kebisingan malam & pertengkaran antar tamu.',
    '夜中に騒音のクレームを受けた時、またはお客様同士でトラブルが生じている時の対応（SSW 2）として正しいものはどれですか。',
    'Menurut SSW 2, bagaimana cara menangani keluhan kebisingan tengah malam atau perselisihan antar tamu?',
    [
      ['騒音は原因を調査して適切に判断し、お客様同士のトラブルは両方の話を冷静に聞いて判断する', 'げんいんをちょうさし、りょうほうのはなしをれいせいにきく', 'Selidiki sumber kebisingan; untuk konflik antar tamu, dengarkan keterangan KEDUA belah pihak dengan tenang'],
      ['苦情を言ったお客様の部屋だけをすぐ強制退去させる', 'きょうせいたいきょさせる', 'Langsung mengusir pihak yang melapor'],
      ['片方のお客様の話だけを聞いてその場で罰金を請求する', 'かたほうのはなしだけをきく', 'Hanya mendengarkan satu sisi saja'],
      ['朝までフロントで無視して放置する', 'あさまでほうちする', 'Mengabaikannya hingga pagi'],
    ],
    0,
    'SSW 2 Bab 03 hal. 42 kasus ① & ②: kebisingan tengah malam → selidiki penyebab dulu lalu putuskan tepat; konflik antar tamu → dengarkan kedua pihak dengan kepala dingin secara netral.',
    'Konflik antar tamu = dengar KEDUA belah pihak dengan tenang (冷静に).'
  ),
  q(
    'hotel-cs-16',
    'Bab 03 · Kasus Barang Berharga & Cedera (SSW 2)',
    'Pilih respons tepat bila tamu kehilangan dompet diduga pencurian & tamu cedera berat.',
    '施設内で貴重品を紛失し「盗難などの事件性がある場合」と、「お客様が大怪我をした場合」の対応（SSW 2）はどれですか。',
    'Apa tindakan wajib bila kehilangan barang berharga dicurigai sebagai pencurian (事件性), dan bila tamu mengalami cedera parah?',
    [
      ['貴重品は事情を聞き可能な限り探した上で事件性があれば警察へ連絡、大怪我はすぐに救急車を手配する', 'じけんせいがあればけいさつへれんらく、おおけがはすぐにきゅうきゅうしゃをてはいする', 'Cari semaksimal mungkin lalu hubungi polisi jika ada unsur kriminal; segera panggil ambulans untuk cedera parah'],
      ['どちらもホテルのSNSで公表するだけにする', 'えすえぬえすでこうひょうする', 'Cukup diumumkan di SNS'],
      ['大怪我でも翌朝のチェックアウトまで様子を見る', 'よくあさまでようすをみる', 'Menunggu sampai pagi check-out'],
      ['盗難でも警察には絶対に連絡しない', 'けいさつにはれんらくしない', 'Dilarang menghubungi polisi'],
    ],
    0,
    'SSW 2 Kasus ③ & ④: Dompet/barang berharga hilang → dengarkan kronologi & cari maksimal, bila ada dugaan pencurian/kriminal → hubungi polisi (警察). Cedera berat → segera panggil ambulans (救急車 / 119).',
    'Kecurigaan kriminal → 警察; Cedera parah → 救急車 (119).'
  ),
  q(
    'hotel-cs-17',
    'Bab 03 · Manajemen Laporan Bawahan (SSW 2)',
    'Pilih poin pertama yang harus diperiksa manajer saat menerima laporan kerja bawahan.',
    '部下から業務報告を受ける際、責任者が最初に確認すべき項目（SSW 2）は何ですか。',
    'Menurut SSW 2 Bab 03 bagian 6 kasus ⑥, hal PERTAMA yang harus diperiksa atasan saat menerima laporan kerja dari bawahan adalah?',
    [
      ['結果（けっか）', 'けっか', 'Hasil (Kekka) terlebih dahulu, lalu selidiki penyebab berdasarkan hasil tersebut'],
      ['部下のその日の朝食メニュー', 'ちょうしょくめにゅー', 'Menu sarapan bawahan'],
      ['お客様のSNSのフォロワー数', 'ふぉろわーすう', 'Jumlah pengikut media sosial tamu'],
      ['OTAの広告掲載費用', 'こうこくけいさいひよう', 'Biaya iklan OTA'],
    ],
    0,
    'Soal klasik SSW 2 hal. 42 poin ⑥: 「部下から業務報告を受ける際に最初に確認すべき項目は『結果』であり、その内容に基づいて原因を調査して、適切に判断をする必要があります」. Feedback buruk tentang hotel juga wajib dibagikan ke internal bagian (部内で共有) untuk perbaikan.',
    'Urutan laporan manajemen (SSW 2): Cek 「結果」 dulu → telusuri penyebab (原因) → tentukan solusi.'
  ),
  q(
    'hotel-cs-18',
    'Hari 14 · Bahasa Pelayanan (クッション言葉)',
    'Pilih kalimat paling tepat saat menolak permintaan karena kamar penuh.',
    '満室のため宿泊をお断りする場合、最も丁寧なクッション言葉を含む表現はどれですか。',
    'Ketika terpaksa menolak permintaan menginap karena hotel penuh, kalimat mana yang paling halus dan profesional?',
    [
      ['大変申し訳ございませんが、あいにく当日は満室でございます。', 'たいへんもうしわけございませんが、あいにくとうじつはまんしつでございます。', 'Mohon maaf sebesar-besarnya, namun kebetulan pada tanggal tersebut kamar kami sudah penuh.'],
      ['その日は満室だから無理です。', 'そのひはまんしつだからむりです。', 'Tanggal itu penuh jadi tidak bisa (terlalu kasar).'],
      ['満室なので他のホテルへ行ってください。', 'ほかのほてるへいってください。', 'Menyuruh pergi ke hotel lain secara langsung (tidak sopan).'],
      ['申し訳ありませんが、いらっしゃいませ。', 'もうしわけありませんが、いらっしゃいませ。', 'Penggunaan salam yang keliru konteksnya.'],
    ],
    0,
    'Kombinasi 「大変申し訳ございませんが」 (penyangga permohonan maaf) + 「あいにく〜でございます」 (ungkapan penyesalan sopan) adalah standar emas penyampaian penolakan di perhotelan Jepang.',
    'Gunakan 「申し訳ございませんが、あいにく…」 daripada kata langsung 「無理です・できません」.'
  ),
  q(
    'hotel-cs-19',
    'Bab 03 · Penggunaan Lift oleh Staf',
    'Pilih aturan penggunaan lift hotel bagi staf.',
    'やむを得ず館内エレベーターを従業員が使用する際、守るべきルールはどれですか。',
    'Apabila staf terpaksa harus menggunakan lift tamu di dalam hotel, aturan apa yang wajib dipatuhi?',
    [
      ['常にお客様を優先する', 'つねにおきゃくさまをゆうせんする', 'Selalu mendahulukan tamu'],
      ['自分が急いでいる時はお客様を待たせて先に乗る', 'じぶんがさきにのる', 'Naik duluan bila sedang terburu-buru'],
      ['エレベーター内で同僚と大声で私語をする', 'おおごえでしごをする', 'Berbicara keras dengan rekan di dalam lift'],
      ['ドアのボタンを独占して開けない', 'どあをあけない', 'Tidak membukakan pintu lift bagi tamu'],
    ],
    0,
    'Praktik #8: ketika staf terpaksa memakai lift, selalu utamakan tamu (常にお客様を優先します) — biarkan tamu masuk/keluar terlebih dahulu dan gunakan tangga staf/service lift bila tersedia.',
    'Lift hotel selalu memprioritaskan tamu.'
  ),
  q(
    'hotel-cs-20',
    'Bab 03 · Respons Permintaan Mendadak',
    'Pilih sikap yang benar saat tamu mengajukan permintaan mendadak (急なリクエスト).',
    'お客様から急なリクエストがあった時、フロントや接客スタッフはどう対応すべきですか。',
    'Saat tamu mengajukan permintaan mendadak di luar kebiasaan, apa sikap pertama yang benar menurut buku teks?',
    [
      ['すぐにお断りするのではなく、どうしたらお応えできるか考え、判断できなければ上司に相談する', 'すぐことわらず、どうしたらこたえられるかかんがえ、じょうしにそうだんする', 'Jangan langsung menolak; pikirkan cara memenuhinya, dan konsultasikan pada atasan jika tak bisa memutuskan sendiri'],
      ['マニュアルに載っていないので即座に「できません」と断る', 'そくざに「できません」とことわる', 'Langsung menolak karena tidak tertulis di buku panduan'],
      ['自分の独断で違法なサービスでも引き受ける', 'どくだんでひきうける', 'Menyetujui semua hal tanpa melapor atasan'],
      ['聞こえないふりをして別の作業を続ける', 'きこえないふりをする', 'Berpura-pura tidak mendengar'],
    ],
    0,
    'Bab 03 bagian 3 (接客の際の話し方): Jangan langsung berkata tidak (すぐにお断りするのではなく); cari alternatif agar tamu terbantu dan konsultasikan dengan atasan (上司に相談する) bila di luar wewenang.',
    'Jangan langsung menolak permintaan mendadak tamu — cari solusi atau konsultasi atasan!'
  ),
];
