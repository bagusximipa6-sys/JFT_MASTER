import { HotelExamId, HotelModuleId, HotelStudyDay } from '../types/study';
import { HOTEL_DAILY_VOCAB } from './hotelVocabExpansion';

export interface HotelModuleBlock {
  id: HotelModuleId;
  dayRange: string;
  title: string;
  jpTitle: string;
  description: string;
  examId: HotelExamId;
  examTitle: string;
}

export const HOTEL_MODULE_BLOCKS: HotelModuleBlock[] = [
  {
    id: 'front-office',
    dayRange: 'Hari 1–3',
    title: 'Front Office',
    jpTitle: 'フロントで行う主な業務・旅館業法',
    description:
      'Manajemen reservasi, Undang-Undang Perhotelan (Ryokangyouhou), prosedur check-in & salinan paspor WNA, layanan dalam hotel, check-out, kasir, KPI front office, dan pengelolaan barang tertinggal.',
    examId: 'tryout-hotel-fo',
    examTitle: 'Tes Materi Front Office (20 Soal)',
  },
  {
    id: 'planning-promotion',
    dayRange: 'Hari 4–5',
    title: 'Planning & Promotion',
    jpTitle: '企画・広報業務',
    description:
      'Perencanaan paket menginap & aturan UU Biro Perjalanan, istilah bisnis hotel (OTA, PMS, FIT, 1泊2食, B&B), rumus OCC/ADR/RevPAR, Revenue & Yield Management, serta promosi Website, SEO, dan SNS.',
    examId: 'tryout-hotel-plan',
    examTitle: 'Tes Materi Planning & Promotion (20 Soal)',
  },
  {
    id: 'customer-service',
    dayRange: 'Hari 6–8',
    title: 'Customer Service',
    jpTitle: '接客業務',
    description:
      'Salam ke tamu & sesama karyawan, postur dasar & 3 jenis ojigi (15°/30°/45°), dasar Keigo, 16 praktik pelayanan konkret (termasuk disabilitas & multikultural), aturan telepon, dan 6 kasus penanganan komplain.',
    examId: 'tryout-hotel-cs',
    examTitle: 'Tes Materi Customer Service & Etika Pelayanan (20 Soal)',
  },
  {
    id: 'restaurant-service',
    dayRange: 'Hari 9–11',
    title: 'Restaurant Service',
    jpTitle: 'レストランサービス',
    description:
      'Gerakan dasar & senyum restoran, standar kebersihan & pakaian, aturan penyajian makanan/minuman & Nihonshu/Wine, etika Washoku (一汁三菜/懐石料理) & Youshoku (cutlery), Halal/Vegan, 8 alergen, sanitasi buka-tutup, F&B/FL%/ABC, dan 11 istilah khusus.',
    examId: 'tryout-hotel-rest',
    examTitle: 'Tes Materi Restaurant Service (20 Soal)',
  },
  {
    id: 'safety-hygiene',
    dayRange: 'Hari 12–13',
    title: 'Safety & Hygiene',
    jpTitle: '安全衛生管理・その他基礎知識',
    description:
      'Manajemen risiko & evakuasi 2 arah, keselamatan tamu (latihan 2x/tahun, APAR batas langit-langit, gempa tanpa lift, 119, 盲導犬), keselamatan staf (37,5°C, Norovirus + natrium hipoklorit), HACCP, 3 prinsip keracunan makanan, Universal Design & SDGs.',
    examId: 'tryout-hotel-safety',
    examTitle: 'Tes Materi Safety & Hygiene (20 Soal)',
  },
  {
    id: 'service-ethics',
    dayRange: 'Hari 14',
    title: 'Etika dan Bahasa Pelayanan',
    jpTitle: '接遇マナー・敬語実践',
    description:
      'Pendalaman khusus 3 jenis Keigo (尊敬語・謙譲語・丁寧語), kata penyangga (クッション言葉), skrip dialog Front Office, Restoran, Telepon, Komplain, serta etika lintas budaya & tamu berkebutuhan khusus.',
    examId: 'tryout-hotel-cs',
    examTitle: 'Tes Materi Customer Service & Etika Pelayanan (20 Soal)',
  },
  {
    id: 'theory-practice',
    dayRange: 'Hari 15–17',
    title: 'Latihan Soal Teori dan Praktik',
    jpTitle: '理論・実技ケース演習',
    description:
      'Latihan terpadu soal teori dan studi kasus praktik lapangan lintas 5 bab (SSW 1 & SSW 2): hitung OCC/ADR/RevPAR/FL%, penanganan alergi/Halal, respons darurat, dan penanganan komplain.',
    examId: 'tryout-hotel-practice',
    examTitle: 'Latihan Soal Teori & Praktik (30 Soal)',
  },
  {
    id: 'exam-simulation',
    dayRange: 'Hari 18–21',
    title: 'Simulasi Ujian',
    jpTitle: '特定技能宿泊分野 模擬試験',
    description:
      'Simulasi ujian penuh berwaktu gaya Ujian Evaluasi Tokutei Ginou Bidang Perhotelan Tingkat 1 (Dasar) dan Tingkat 2 (Lanjutan & Manajemen) lengkap dengan analisis kelemahan dan pembahasan.',
    examId: 'tryout-hotel-sim-1',
    examTitle: 'Simulasi Prometric SSW 1 (36 Soal) & SSW 2 (70 Soal)',
  },
];

const RAW_HOTEL_21_DAYS: HotelStudyDay[] = [
  // =========================================================================
  // HARI 1-3: FRONT OFFICE
  // =========================================================================
  {
    id: 'hotel-day-01',
    dayNumber: 1,
    moduleId: 'front-office',
    moduleLabel: 'Front Office',
    dayRangeLabel: 'Hari 1–3 · Front Office',
    title: 'Hari 1: Manajemen Reservasi & Undang-Undang Perhotelan (旅館業法)',
    jpTitle: '予約管理と旅館業法の基本',
    estimatedMinutes: 45,
    summary:
      'Memahami tugas inti Front Office sebagai "wajah hotel", dasar hukum Ryokangyouhou (SSW 2 Bab 00), serta manajemen ketersediaan kamar, overbooking vs double booking, dan prosedur telepon reservasi.',
    recommendedTestId: 'tryout-hotel-fo',
    sections: [
      {
        title: '1. Hukum Perhotelan Jepang (旅館業法 / Ryokangyōhō)',
        jpTitle: '00. 旅館業法（特定技能2号重要基礎）',
        levelTag: 'SSW 2',
        summary:
          'Untuk menjalankan usaha penginapan di Jepang secara legal, pengelola wajib memperoleh izin dan mematuhi standar fasilitas, kebersihan, keselamatan, serta pencatatan tamu.',
        keyPoints: [
          'Izin usaha wajib diperoleh dari Gubernur Prefektur (都道府県知事) atau Kepala Pusat Kesehatan Masyarakat/Hokenjo (保健所長). Beroperasi tanpa izin adalah ilegal.',
          'Tiga klasifikasi usaha penginapan: ① 旅館・ホテル営業 (penginapan umum bagi wisatawan), ② 簡易宿所営業 (tarif relatif murah dengan fasilitas sederhana seperti hostel/kapsul), ③ 下宿営業 (tempat tinggal jangka panjang).',
          'Standar struktur fasilitas meliputi luas kamar, ventilasi (換気), pencahayaan alami (採光), toilet, dan fasilitas cuci muka/tangan (洗面設備).',
          'Kewajiban keamanan & pencatatan: membersihkan/disinfeksi rutin & pengendalian hama, jalur evakuasi & alat pemadam, pembuatan & penyimpanan Buku Tamu (宿泊者名簿), serta siap diperiksa (立入調査) oleh Hokenjo; pelanggaran dapat berujung denda atau pencabutan izin.',
        ],
      },
      {
        title: '2. Pertanyaan Reservasi, 空室 vs 満室 & Informasi Wajib',
        jpTitle: 'A. 予約問い合わせへの対応',
        levelTag: 'SSW 1 & 2',
        summary:
          'Staf bagian reservasi (リザベーション係) harus mengecek status kamar pada tanggal yang diminta serta menguasai detail biaya dan fasilitas hotel.',
        keyPoints: [
          '「空室 (くうしつ)」 berarti kamar tersedia/kosong dan dapat dipesan; 「満室 (まんしつ)」 berarti seluruh kamar penuh dan tidak menerima reservasi.',
          'Detail biaya wajib dikuasai: selain tarif kamar dasar, di Jepang sering timbul Pajak Menginap (宿泊税), Pajak Pemandian Air Panas (入湯税), dan Biaya Layanan (サービス料).',
          'Jenis kamar dasar: Single Room (1 tempat tidur single) dan Twin Room (2 tempat tidur terpisah), serta paket makan, day-use, pemandangan, dan budaya/acara lokal.',
          'Overbooking (オーバーブッキング) adalah strategi menerima reservasi melebihi total kamar dengan memperhitungkan tingkat pembatalan/no-show; Double Booking (ダブルブッキング) adalah kesalahan sistem/input yang membuat satu kamar dipesan dua tamu sekaligus. Jika terjadi dan tak terselesaikan, wajib hubungi tamu lebih awal, minta maaf, dan siapkan penginapan pengganti di sekitar.',
        ],
      },
      {
        title: '3. Konfirmasi Data Tamu, Telepon Hold & Pembatalan',
        jpTitle: 'B・C. お客様情報・電話取次ぎ・キャンセル対応',
        levelTag: 'SSW 1 & 2',
        summary:
          'Data pribadi tamu saat reservasi berfungsi mencegah no-show (ノーショー) sekaligus menyiapkan layanan terbaik seperti alergi makanan.',
        keyPoints: [
          '6 data wajib saat menerima reservasi: Tanggal Menginap (宿泊日), Nama Lengkap (氏名), Kontak/Telepon/Email (連絡先), Jumlah Tamu (宿泊人数), Transportasi & Estimasi Jam Tiba (交通手段・到着予定時間), serta Alergi Makanan (食事のアレルギー).',
          'Jika men-hold telepon tamu terlalu lama saat memindahkan sambungan ke staf lain, wajib kembali ke gagang telepon untuk mengabarkan situasi. Jika PIC sedang tidak ada di tempat, minta maaf, tangani sendiri jika mampu, atau sampaikan alasan ketidakhadiran PIC, jam bisa dihubungi, tanyakan apakah perlu ditelepon balik, serta catat nomor kontak & keperluan secara ringkas.',
          'Pembatalan reservasi mengikuti Kebijakan Pembatalan dalam Ketentuan Menginap (宿泊約款). Untuk perubahan jadwal atau barang tertinggal pasca menginap, selalu konfirmasi tanggal menginap dan nama pemesan terlebih dahulu.',
        ],
        exampleJp: {
          jp: '恐れ入りますが、担当者がただいま席を外しております。折り返しお電話いたしましょうか。',
          reading: 'おそれいりますが、たんとうしゃが ただいま せきを はずしております。おりかえし おでんわ いたしましょうか。',
          id: 'Mohon maaf, staf penanggung jawab saat ini sedang tidak di tempat. Apakah boleh kami telepon kembali?',
        },
      },
    ],
    glossary: [
      { jp: '空室 / 満室', reading: 'くうしつ / まんしつ', id: 'Kamar kosong / Kamar penuh' },
      { jp: '旅館業法', reading: 'りょかんぎょうほう', id: 'Undang-Undang Usaha Penginapan Jepang' },
      { jp: '宿泊税 / 入湯税', reading: 'しゅくはくぜい / にゅうとうぜい', id: 'Pajak menginap / Pajak pemandian air panas (onsen)' },
      { jp: 'ノーショー', reading: 'のーしょー', id: 'Tamu tidak datang tanpa kabar (No-show)' },
      { jp: 'ダブルブッキング', reading: 'だぶるぶっきんぐ', id: 'Kamar sama terpesan ganda karena kesalahan input/sistem' },
      { jp: '宿泊約款', reading: 'しゅくはくやっかん', id: 'Syarat dan ketentuan menginap hotel' },
    ],
    quickChecks: [
      {
        id: 'hd1-q1',
        question: 'Apa perbedaan utama Overbooking dan Double Booking menurut buku teks SSW 2?',
        options: [
          'Overbooking adalah strategi menerima reservasi melebihi total kamar memperhitungkan cancel/no-show; Double booking adalah kesalahan sistem/input membuat 1 kamar terisi 2 reservasi',
          'Overbooking selalu terjadi di restoran; Double booking hanya terjadi di kamar VIP',
          'Overbooking dilarang hukum; Double booking adalah strategi promosi resmi',
          'Keduanya memiliki arti yang persis sama',
        ],
        correctIndex: 0,
        explanation:
          'Overbooking merupakan strategi manajemen kapasitas dengan asumsi cancel/no-show, sedangkan Double Booking terjadi akibat error sistem atau kesalahan pencatatan pada satu kamar yang sama.',
      },
      {
        id: 'hd1-q2',
        question: 'Siapa pemberi izin resmi usaha penginapan menurut Ryokangyōhō?',
        options: [
          'Kepala Stasiun atau Kepolisian Lokal',
          'Gubernur Prefektur (都道府県知事) atau Kepala Hokenjo (保健所長)',
          'Asosiasi Restoran Nasional',
          'Kementerian Pariwisata tanpa pemeriksaan lokal',
        ],
        correctIndex: 1,
        explanation:
          'Izin usaha penginapan diberikan oleh Gubernur Prefektur (都道府県知事) atau Kepala Pusat Kesehatan Masyarakat (保健所長).',
      },
    ],
  },

  {
    id: 'hotel-day-02',
    dayNumber: 2,
    moduleId: 'front-office',
    moduleLabel: 'Front Office',
    dayRangeLabel: 'Hari 1–3 · Front Office',
    title: 'Hari 2: Prosedur Check-in, Buku Tamu, Paspor WNA & Penyerahan Kunci',
    jpTitle: 'チェックイン業務と法的確認事項',
    estimatedMinutes: 45,
    summary:
      'Menguasai alur check-in dari penampilan staf, verifikasi reservasi, kewajiban hukum pengisian Buku Tamu (宿帳) dan fotokopi paspor tamu asing, penanganan VIP/Upsell/Walk-in/Barrier-Free, hingga penyerahan kunci kamar.',
    recommendedTestId: 'tryout-hotel-fo',
    sections: [
      {
        title: '1. Penampilan, Verifikasi Reservasi & Buku Tamu (宿帳)',
        jpTitle: 'A・B. 身だしなみ・予約確認・宿泊者名簿',
        levelTag: 'SSW 1 & 2',
        summary:
          'Check-in adalah pengalaman pelayanan pertama tamu saat memasuki hotel, sehingga kesan bersih, postur tegak, dan bahasa sopan sangat krusial.',
        keyPoints: [
          '4 hal utama yang diverifikasi saat check-in: Ada/tidaknya reservasi, Nama tamu, Jumlah tamu, dan Paket/Plan yang dipesan.',
          'Hukum Jepang mewajibkan hotel membuat dan menyimpan Buku Tamu / Kartu Registrasi (レジストレーションカード / 宿帳 / 宿泊台帳) berisi nama, alamat, nomor telepon, pekerjaan, dan lama menginap.',
          'Fungsi penting Buku Tamu (SSW 2): ① Menelusuri jalur penularan & mencegah penyebaran jika terjadi wabah infeksi, ② Mencegah tindak kejahatan maupun terorisme. Data tamu wajib dijaga agar tidak bocor.',
          'WAJIB HUKUM UNTUK WNA: Jika tamu bukan warga negara Jepang (外国人), staf front office wajib meminta paspor dan mengambil serta menyimpan salinannya (パスポートのコピー) sesuai jangka waktu yang ditetapkan hukum.',
        ],
      },
      {
        title: '2. Penanganan VIP, Upsell, Walk-in & Barrier-Free',
        jpTitle: 'B2. 特別なチェックイン対応',
        levelTag: 'SSW 2',
        summary:
          'Front office harus fleksibel menangani tamu dengan kebutuhan khusus maupun peluang peningkatan layanan.',
        keyPoints: [
          'Tamu VIP: utamakan privasi dan berikan layanan check-in terpisah/individual bila diperlukan.',
          'Upsell (アップセル): jika tamu ingin upgrade ke kamar lebih tinggi, berikan informasi biaya tambahan secara jelas dan jual perubahan tersebut HANYA setelah mendapat persetujuan tamu.',
          'Walk-in Guest (ウォークインゲスト): tamu yang datang tanpa reservasi. Cek ketersediaan kamar (空室); jika ada kamar kosong, layani check-in.',
          'Barrier-Free (バリアフリー対応): bagi tamu penyandang disabilitas atau keterbatasan fisik, jelaskan fasilitas aksesibilitas hotel dan berikan dukungan sesuai kondisi serta kebutuhan tamu.',
        ],
      },
      {
        title: '3. Penyerahan Kunci & Penjelasan Fasilitas serta Evakuasi',
        jpTitle: 'C. ルームキーのお渡しと館内説明',
        levelTag: 'SSW 1 & 2',
        summary:
          'Setelah administrasi selesai, serahkan kunci kamar dengan penjelasan rute dan keselamatan yang jelas.',
        keyPoints: [
          'Serahkan kunci dengan kedua tangan, mengarah lurus ke sisi tamu.',
          'Wajib jelaskan: arah ke kamar tamu, lokasi & jam operasional fasilitas umum hotel, serta pintu darurat (非常口) dan jalur evakuasi (避難経路) untuk antisipasi kebakaran/bencana alam.',
          'Jam standar di Jepang umumnya: Check-in pukul 14:00 atau 15:00, dan Check-out pukul 10:00 atau 11:00 (berbeda tiap fasilitas).',
        ],
        exampleJp: {
          jp: 'こちらがお部屋の鍵でございます。非常口はエレベーターの右奥にございます。',
          reading: 'こちらが おへやの かぎで ございます。ひじょうぐちは えれべーたーの みぎおくに ございます。',
          id: 'Ini kunci kamar Anda. Pintu darurat terletak di sebelah kanan belakang lift.',
        },
      },
    ],
    glossary: [
      { jp: '宿帳 / 宿泊台帳', reading: 'やどちょう / しゅくはくだいちょう', id: 'Buku tamu / Kartu registrasi menginap' },
      { jp: 'パスポートのコピー', reading: 'ぱすぽーとのこぴー', id: 'Salinan paspor (wajib bagi tamu WNA)' },
      { jp: 'アップセル', reading: 'あっぷせる', id: 'Penawaran upgrade kamar/layanan dengan persetujuan tamu' },
      { jp: 'バリアフリー', reading: 'ばりあふりー', id: 'Fasilitas ramah penyandang disabilitas & keterbatasan fisik' },
      { jp: '非常口 / 避難経路', reading: 'ひじょうぐち / ひなんけいろ', id: 'Pintu darurat / Jalur evakuasi' },
    ],
    quickChecks: [
      {
        id: 'hd2-q1',
        question: 'Apa kewajiban hukum khusus saat tamu berkewarganegaraan asing (non-Jepang) melakukan check-in?',
        options: [
          'Membayar uang jaminan tunai 50% tambahan',
          'Menunjukkan paspor untuk difotokopi dan disimpan selama periode yang ditetapkan hukum',
          'Meminta surat izin kerja di Jepang',
          'Tidak perlu mengisi Kartu Registrasi karena sudah membawa paspor',
        ],
        correctIndex: 1,
        explanation:
          'Menurut hukum Jepang, penginapan wajib meminta tamu asing menunjukkan paspor, mengambil salinannya, dan menyimpannya sesuai ketentuan yang berlaku.',
      },
      {
        id: 'hd2-q2',
        question: 'Apa batas waktu umum Check-in dan Check-out di sebagian besar hotel/ryokan Jepang?',
        options: [
          'Check-in 12:00 / Check-out 13:00',
          'Check-in 14:00 atau 15:00 / Check-out 10:00 atau 11:00',
          'Check-in 18:00 / Check-out 08:00',
          'Check-in 10:00 / Check-out 15:00',
        ],
        correctIndex: 1,
        explanation:
          'Secara umum di fasilitas akomodasi Jepang, check-in dimulai pukul 14:00 atau 15:00 dan check-out pukul 10:00 atau 11:00.',
      },
    ],
  },

  {
    id: 'hotel-day-03',
    dayNumber: 3,
    moduleId: 'front-office',
    moduleLabel: 'Front Office',
    dayRangeLabel: 'Hari 1–3 · Front Office',
    title: 'Hari 3: Layanan Dalam Hotel, Check-out, Kasir, KPI & Barang Tertinggal',
    jpTitle: '館内対応・チェックアウト・会計・遺失物管理',
    estimatedMinutes: 45,
    summary:
      'Menuntaskan operasional Front Office selama tamu menginap hingga kepulangan: koordinasi 5 divisi, privasi kamar, etika masuk kamar, penyelesaian biaya 館内利用, KPI Front Office, dan prosedur barang tertinggal (遺失物).',
    recommendedTestId: 'tryout-hotel-fo',
    sections: [
      {
        title: '1. Layanan Selama Menginap, 5 Divisi & Etika Masuk Kamar',
        jpTitle: '3. 館内でのお客様対応・他部門把握・客室対応',
        levelTag: 'SSW 1 & 2',
        summary:
          'Front office menjadi pusat informasi dalam & luar hotel sekaligus memahami koordinasi lintas departemen.',
        keyPoints: [
          'Telepon dalam hotel: bicara jelas & pelan, ulangi pesanan room service (ルームサービス) agar tidak salah, dan WAJIB pastikan tamu menutup telepon lebih dulu sebelum staf meletakkan gagang telepon.',
          '5 divisi yang wajib dipahami Front Office: ① ドアマン (menyambut di pintu masuk & mengarahkan ke front), ② ハウスキーパー (kebersihan kamar/gedung & penataan amenity), ③ 仲居 / なかい (khusus Ryokan: mengantar tamu ke kamar, menyajikan makanan & mengurus kebutuhan menyeluruh), ④ レストラン (penyajian hidangan), ⑤ コンシェルジュ (informasi & pemesanan fasilitas dalam/luar hotel; di hotel kecil sering dirangkap Front Office).',
          'Masuk kamar tamu: wajib ketuk pintu / tekan bel dan masuk HANYA setelah tamu memberi izin 「入ってください」. Dilarang masuk tanpa izin.',
          'Privasi nomor kamar (SSW 2): Jika orang selain tamu sendiri menanyakan nomor kamar tamu yang sedang menginap, WAJIB konfirmasi dan minta izin dari tamu yang bersangkutan terlebih dahulu sebelum memberitahukannya.',
        ],
      },
      {
        title: '2. Check-out, Kasir (会計), Biaya Layanan & Budaya No-Tip',
        jpTitle: '4A・B. 館内利用の確認と会計',
        levelTag: 'SSW 1 & 2',
        summary:
          'Proses check-out harus cepat, tepat, dan akurat agar tidak mengganggu jadwal perjalanan tamu berikutnya.',
        keyPoints: [
          'Cek 「館内利用 (かんないりよう)」: penggunaan layanan/minuman di luar paket menginap (minuman minibar/restoran, room service, pijat, dll.) saat tamu check-out.',
          'Tunjukkan Rincian Tagihan (請求明細書) berisi biaya kamar, 館内利用, biaya layanan (サービス料), dan pajak. Setelah dibayar, terbitkan dan serahkan Kuitansi (領収書) kecuali tamu menyatakan 「不要です」 (tidak perlu).',
          'Di Jepang tidak ada budaya menerima tip (チップ). Biaya layanan dapat dimasukkan ke dalam tarif kamar atau ditagihkan terpisah; beberapa daerah mewajibkan pungutan 宿泊税 / 入湯税.',
        ],
      },
      {
        title: '3. Manajemen KPI Front Office & Penanganan 遺失物 (Barang Tertinggal)',
        jpTitle: '4C・D. マネジメントKPIと遺失物の保管',
        levelTag: 'SSW 2',
        summary:
          'Pada level SSW 2, Front Office juga memantau indikator kinerja pendapatan, biaya operasional, dan prosedur barang tertinggal.',
        keyPoints: [
          'KPI inti Front Office: OCC (客室稼働率 / tingkat hunian kamar), ADR (rata-rata tarif jual per kamar terjual), dan RevPAR (pendapatan per kamar tersedia), serta memahami struktur biaya: gaji staf (人件費), barang habis pakai (消耗品費), dan komisi penjualan (販売手数料).',
          'Barang Tertinggal (遺失物 / 忘れ物): apabila tamu meninggalkan barang setelah check-out, simpan aman selama periode tertentu. Jika pemiliknya tidak ditemukan setelah masa penyimpanan berakhir, serahkan ke pihak kepolisian (警察) sebagai barang temuan resmi.',
        ],
        exampleJp: {
          jp: 'お部屋でお飲み物など、館内利用はございましたでしょうか。',
          reading: 'おへやで おのみものなど、かんないりようは ございましたでしょうか。',
          id: 'Apakah Anda ada menggunakan layanan tambahan di dalam hotel seperti minuman di kamar?',
        },
      },
    ],
    glossary: [
      { jp: '館内利用', reading: 'かんないりよう', id: 'Pemakaian layanan tambahan di luar paket kamar' },
      { jp: '請求明細書 / 領収書', reading: 'せいきゅうめいさいしょ / りょうしゅうしょ', id: 'Rincian tagihan / Kuitansi pembayaran' },
      { jp: '仲居', reading: 'なかい', id: 'Staf pelayanan kamar & makan khusus di Ryokan' },
      { jp: '遺失物 / 忘れ物', reading: 'いしつぶつ / わすれもの', id: 'Barang tertinggal / hilang' },
      { jp: '人件費 / 消耗品費', reading: 'じんけんひ / しょうもうひんひ', id: 'Biaya tenaga kerja / Biaya barang habis pakai' },
    ],
    quickChecks: [
      {
        id: 'hd3-q1',
        question: 'Jika tamu tertinggal barang setelah check-out dan pemilik tidak kunjung ditemukan setelah masa penyimpanan, apa tindakan yang benar?',
        options: [
          'Langsung dibuang bersama sampah umum',
          'Dibagikan ke staf kebersihan kamar',
          'Disimpan selama jangka waktu tertentu lalu diserahkan ke pihak kepolisian sebagai 遺失物',
          'Dijual untuk menutupi biaya kebersihan',
        ],
        correctIndex: 2,
        explanation:
          'Barang tertinggal wajib disimpan sesuai masa penyimpanan hotel, dan bila pemilik tidak ditemukan harus dilaporkan/diserahkan ke kepolisian.',
      },
      {
        id: 'hd3-q2',
        question: 'Apa yang harus dilakukan jika seorang kenalan tamu menanyakan nomor kamar tamu yang sedang menginap?',
        options: [
          'Langsung beri tahu nomor kamarnya agar cepat',
          'Konfirmasi dan dapatkan persetujuan dari tamu yang menginap terlebih dahulu sebelum memberi tahu',
          'Berikan kunci cadangan tanpa bertanya',
          'Tulis nomor kamar di papan lobi',
        ],
        correctIndex: 1,
        explanation:
          'Demi perlindungan privasi dan keamanan tamu, nomor kamar tidak boleh diberitahukan kepada pihak lain sebelum mendapat izin dari tamu yang menginap.',
      },
    ],
  },

  // =========================================================================
  // HARI 4-5: PLANNING & PROMOTION
  // =========================================================================
  {
    id: 'hotel-day-04',
    dayNumber: 4,
    moduleId: 'planning-promotion',
    moduleLabel: 'Planning & Promotion',
    dayRangeLabel: 'Hari 4–5 · Planning & Promotion',
    title: 'Hari 4: Perencanaan Paket, UU Perjalanan, Istilah Bisnis & Revenue Management',
    jpTitle: '企画業務・旅行業法・ホテル経営指標',
    estimatedMinutes: 50,
    summary:
      'Memahami perancangan paket sesuai segmen tamu, batasan hukum 旅行業法, 16 istilah wajib operasional-marketing perhotelan, serta rumus & strategi OCC, ADR, RevPAR, Dynamic Pricing, dan Yield Management.',
    recommendedTestId: 'tryout-hotel-plan',
    sections: [
      {
        title: '1. Perencanaan Paket (企画業務) & Batasan 旅行業法',
        jpTitle: '1. ターゲット設定と旅行業法の注意点',
        levelTag: 'SSW 1 & 2',
        summary:
          'Merancang paket menginap, paket day-trip (日帰りプラン), maupun makan siang prasmanan sesuai kebutuhan segmen pasar yang tepat.',
        keyPoints: [
          'Contoh segmentasi produk: Menginap + pengalaman budaya Jepang lokal → wisatawan mancanegara (インバウンド); Menginap + makanan sehat bahan lokal → segmen Vegetarian/Vegan; Suite Room → segmen kelas atas/kaya (富裕層).',
          'ATURAN HUKUM PENTING (SSW 2): Menjual paket gabungan penginapan + transportasi menuju hotel (pesawat, kereta, bus, dll.) WAJIB memiliki izin usaha Biro Perjalanan berdasarkan 旅行業法 (UU Biro Perjalanan). Menjualnya tanpa izin adalah ILEGAL.',
        ],
      },
      {
        title: '2. Istilah Wajib Paket, Tamu & Saluran Pemesanan',
        jpTitle: '重要ホテル用語①（プラン・予約・集客）',
        levelTag: 'SSW 1 & 2',
        summary:
          'Istilah standar ini sangat sering diujikan di SSW 1 maupun SSW 2 dalam bentuk definisi atau studi kasus.',
        keyPoints: [
          '1泊2食 (いっぱくにしょく): menginap 1 malam termasuk makan malam & sarapan (umum di Ryokan). B&B (Bed & Breakfast): menginap + sarapan saja (umum di Hotel). 連泊 (れんぱく): menginap 2 malam berturut-turut atau lebih.',
          'ウォークイン: tamu datang tanpa reservasi awal. 預り金 (デポジット): uang jaminan guna memastikan pemakaian layanan. オールインクルーシブ: tarif sudah mencakup hampir semua layanan (makanan, minuman, camilan, aktivitas). リピーター: tamu yang datang kembali berulang kali.',
          'PMS (Property Management System): perangkat lunak manajemen operasional hotel terpadu (reservasi, front, kamar, tamu, akuntansi). ブッキングエンジン: mesin pemesanan online di website resmi hotel.',
          'OTA (Online Travel Agent): agen perjalanan online yang mengambil komisi pengiriman tamu umumnya sekitar 8%–15% dari penjualan. ダイレクトブッキング: pemesanan langsung ke hotel tanpa perantara agen/OTA (menghemat komisi, sering disertai jaminan harga terbaik / Best Rate Guarantee).',
          'FIT (Free Independent Traveler): wisatawan perorangan bebas tanpa paket tur agen. VIP (Very Important Person): tamu penting yang membutuhkan perlakuan istimewa. アップセル戦略: menawarkan upgrade kamar/layanan bernilai lebih tinggi kepada tamu yang sudah memesan untuk menaikkan omzet.',
        ],
      },
      {
        title: '3. Rumus KPI (OCC, ADR, RevPAR) & Strategi Harga',
        jpTitle: '重要ホテル用語②（OCC・ADR・RevPAR・RM）',
        levelTag: 'SSW 1 & 2',
        summary:
          'Menguasai 3 metrik inti pendapatan hotel serta perbedaan Revenue Management, Dynamic Pricing, dan Yield Management.',
        keyPoints: [
          'OCC (Occupancy Rate / 客室稼働率) = (Jumlah kamar terpakai ÷ Total kamar tersedia) × 100. Contoh: 70 kamar terisi dari 100 kamar → OCC = 70%. Naik saat high season/GW, turun saat off-season.',
          'ADR (Average Daily Rate / 客室平均単価) = Total pendapatan kamar ÷ Jumlah kamar terpakai. Contoh: omzet kamar ¥700.000 dari 70 kamar → ADR = ¥10.000.',
          'RevPAR (Revenue Per Available Room) = OCC × ADR (atau Total pendapatan kamar ÷ Total kamar tersedia). Jika OCC 70% dan ADR ¥10.000 → RevPAR = ¥7.000. Menyeimbangkan harga dan tingkat hunian agar profit maksimal.',
          'レベニューマネジメント: manajemen harga & inventaris kamar secara strategis (pada industri yang stoknya tak bisa disimpan ke hari esok seperti hotel & maskapai) memakai data historis dan tren pasar.',
          'ダイナミックプライシング: menaikkan/menurunkan harga kamar secara fleksibel mengikuti kondisi permintaan & sisa kamar kosong saat itu.',
          'イールドマネジメント (SSW 2): strategi memaksimalkan total hasil penjualan dengan mengatur tarif & kuota kamar per kelas tarif berdasarkan data historis agar tidak terlalu murah saat ramai ataupun tidak laku saat sepi.',
        ],
      },
    ],
    glossary: [
      { jp: '1泊2食 / 連泊', reading: 'いっぱくにしょく / れんぱく', id: '1 malam + makan malam & sarapan / Menginap >=2 malam berturut-turut' },
      { jp: '預り金（デポジット）', reading: 'あずかりきん', id: 'Uang jaminan / deposit tamu' },
      { jp: '旅行業法', reading: 'りょこうぎょうほう', id: 'UU Biro Perjalanan (wajib izin jika bundling transportasi)' },
      { jp: '客室稼働率（OCC）', reading: 'きゃくしつかどうりつ', id: 'Tingkat hunian kamar (Kamar terisi ÷ Total kamar × 100%)' },
      { jp: 'ダイレクトブッキング', reading: 'だいれくとぶっきんぐ', id: 'Pemesanan langsung ke website/hotel tanpa komisi OTA (8–15%)' },
    ],
    quickChecks: [
      {
        id: 'hd4-q1',
        question: 'Sebuah hotel memiliki 100 kamar. Malam ini 80 kamar terjual dengan total pendapatan kamar ¥960.000. Berapakah OCC, ADR, dan RevPAR hotel tersebut?',
        options: [
          'OCC 80%, ADR ¥12.000, RevPAR ¥9.600',
          'OCC 80%, ADR ¥9.600, RevPAR ¥12.000',
          'OCC 70%, ADR ¥12.000, RevPAR ¥8.400',
          'OCC 85%, ADR ¥10.000, RevPAR ¥8.500',
        ],
        correctIndex: 0,
        explanation:
          'OCC = 80 ÷ 100 = 80%. ADR = ¥960.000 ÷ 80 kamar = ¥12.000. RevPAR = 80% × ¥12.000 = ¥9.600.',
      },
      {
        id: 'hd4-q2',
        question: 'Mengapa hotel tidak boleh sembarangan menjual paket "Menginap + Tiket Pesawat/Kereta" tanpa izin tambahan?',
        options: [
          'Karena melanggar batas komisi OTA 8–15%',
          'Karena bundling penginapan + transportasi memerlukan pendaftaran usaha sesuai 旅行業法 (UU Biro Perjalanan)',
          'Karena hanya berlaku untuk tamu FIT',
          'Karena tidak bisa dicatat di PMS',
        ],
        correctIndex: 1,
        explanation:
          'Sesuai teks SSW 2, penjualan paket gabungan akomodasi dan transportasi ke lokasi (pesawat, kereta, bus) tanpa pendaftaran usaha biro perjalanan (旅行業法) adalah ilegal.',
      },
    ],
  },

  {
    id: 'hotel-day-05',
    dayNumber: 5,
    moduleId: 'planning-promotion',
    moduleLabel: 'Planning & Promotion',
    dayRangeLabel: 'Hari 4–5 · Planning & Promotion',
    title: 'Hari 5: Promosi Hotel (広報), Website Resmi, SEO, SNS & Pemasaran',
    jpTitle: '広報業務・自社ホームページ・SNS・マーケティング用語',
    estimatedMinutes: 40,
    summary:
      'Mempelajari peran Humas (広報) dalam membangun hubungan dengan stakeholder, 7 praktik terbaik website hotel (termasuk jumlah paket optimal 6–15), 6 strategi SNS, serta Branding, Press Release, Segmentation, Targeting, dan 口コミ.',
    recommendedTestId: 'tryout-hotel-plan',
    sections: [
      {
        title: '1. Peran Humas (広報業務), Stakeholder & Kekuatan 口コミ',
        jpTitle: '2. 広報の目的と口コミの影響',
        levelTag: 'SSW 1 & 2',
        summary:
          '広報 berarti menyebarkan informasi aktivitas & keunikan hotel guna membangun kepercayaan dan membedakan diri dari pesaing.',
        keyPoints: [
          'Stakeholder (ステークホルダー) mencakup wisatawan, mitra bisnis (関係取引先), pemegang saham (株主), karyawan sendiri (従業員), serta warga lokal (地域住民).',
          'Website menjangkau repeater secara langsung tanpa komisi pihak ketiga, sedangkan SNS menjangkau audiens baru secara luas.',
          'Ulasan Tamu / Word of Mouth (口コミ) adalah pengalaman yang dibagikan tamu usai check-out di OTA, situs ulasan, atau SNS dan sangat memengaruhi keputusan calon tamu berikutnya.',
        ],
      },
      {
        title: '2. Operasional Website Resmi Hotel (7 Pilar) & SEO',
        jpTitle: 'A. 自社ホームページの運用方法',
        levelTag: 'SSW 1 & 2',
        summary:
          'Website resmi harus memudahkan tamu menemukan informasi lengkap sekaligus langsung melakukan pemesanan.',
        keyPoints: [
          'Desain & navigasi mudah dipakai; detail fasilitas lengkap (tarif, peralatan kamar, fasilitas gedung, peta, akses jalan, wisata sekitar); foto & video menarik.',
          'Integrasi sistem booking online untuk mengurangi ketergantungan pada agen/OTA. Jumlah paket menginap paling efektif di website resmi adalah 6–15 paket (SSW 2).',
          'SEO (Search Engine Optimization / 検索エンジン最適化): menggunakan kata kunci tepat & meningkatkan mutu konten agar muncul di peringkat atas mesin pencari.',
          'Mengumpulkan feedback kepuasan tamu untuk perbaikan layanan dan rutin memperbarui informasi tarif/promo.',
        ],
      },
      {
        title: '3. Operasional SNS & 4 Istilah Pemasaran Inti',
        jpTitle: 'B. SNS運用と広報専門用語',
        levelTag: 'SSW 1 & 2',
        summary:
          'SNS memperkuat komunikasi dan membangun citra merek hotel secara berkelanjutan.',
        keyPoints: [
          '6 strategi SNS: ① Perencanaan konten bernilai (foto/video, wisata lokal, promo), ② Posting rutin (beberapa kali seminggu hingga tiap hari sesuai target), ③ Aktivasi interaksi (balas cepat komentar/pertanyaan, beri komentar & like pada postingan tamu), ④ Kolaborasi lokal (tag/kampanye bersama asosiasi wisata & bisnis setempat), ⑤ Memanfaatkan User-Generated Content / foto tamu lewat tagar, ⑥ Analisis analitik follower untuk perbaikan.',
          'ブランディング (Branding): menonjolkan nilai & keunikan hotel dengan pesan konsisten guna meningkatkan kesadaran merek, menambah repeater, dan keluar dari perang harga.',
          'プレスリリース (Press Release): siaran pers/pernyataan resmi ke media untuk mengumumkan produk baru, acara, atau laporan kinerja.',
          'セグメンテーション (Segmentation): membagi pasar ke kelompok pelanggan berdasarkan kriteria/kebutuhan berbeda; ターゲティング (Targeting): memilih segmen paling menarik & menguntungkan untuk difokuskan.',
        ],
      },
    ],
    glossary: [
      { jp: 'ステークホルダー', reading: 'すてーくほるだー', id: 'Pemangku kepentingan (tamu, mitra, karyawan, warga lokal, pemegang saham)' },
      { jp: '口コミ', reading: 'くちこみ', id: 'Ulasan / testimoni tamu di OTA atau media sosial' },
      { jp: '検索エンジン最適化（SEO）', reading: 'けんさくえんじんさいてきか', id: 'Optimasi agar website mudah ditemukan di puncak pencarian' },
      { jp: 'ブランディング', reading: 'ぶらんでぃんぐ', id: 'Strategi membangun keunikan merek agar terhindar dari perang harga' },
      { jp: 'セグメンテーション / ターゲティング', reading: 'せぐめんてーしょん / たーげてぃんぐ', id: 'Pembagian pasar per segmen / Pemilihan segmen sasaran utama' },
    ],
    quickChecks: [
      {
        id: 'hd5-q1',
        question: 'Berapakah jumlah paket menginap yang paling efektif ditampilkan di website resmi hotel menurut materi SSW 2?',
        options: ['1–3 paket saja', '6–15 paket', '30–50 paket', 'Lebih dari 100 paket'],
        correctIndex: 1,
        explanation:
          'Buku teks SSW 2 halaman 30 menegaskan bahwa jumlah paket yang paling efektif dipasang di website resmi adalah 6–15 paket.',
      },
      {
        id: 'hd5-q2',
        question: 'Apa tujuan utama strategi Branding (ブランディング) bagi hotel?',
        options: [
          'Menurunkan harga kamar terus-menerus agar selalu paling murah',
          'Mengurangi jumlah staf front office',
          'Menaikkan pengenalan merek, menambah repeater, dan keluar dari perang harga (価格競争からの脱却)',
          'Menghapus seluruh penggunaan OTA dan website',
        ],
        correctIndex: 2,
        explanation:
          'Branding menonjolkan keunikan dan nilai hotel agar konsumen mengenali merek, kembali menginap, dan hotel tidak terjebak perang harga.',
      },
    ],
  },

  // =========================================================================
  // HARI 6-8: CUSTOMER SERVICE
  // =========================================================================
  {
    id: 'hotel-day-06',
    dayNumber: 6,
    moduleId: 'customer-service',
    moduleLabel: 'Customer Service',
    dayRangeLabel: 'Hari 6–8 · Customer Service',
    title: 'Hari 6: Salam Wajib, Etika Antarstaf, Postur Dasar & 3 Jenis Ojigi',
    jpTitle: 'あいさつ・基本姿勢・おじぎ（15°/30°/45°）',
    estimatedMinutes: 40,
    summary:
      'Menguasai 8 salam standar pelayanan ke tamu, 4 salam antar karyawan & aturan panggilan nama, postur berdiri standar hotel Jepang, dan ketepatan sudut 3 jenis membungkuk (会釈・普通礼・最敬礼).',
    recommendedTestId: 'tryout-hotel-cs',
    sections: [
      {
        title: '1. Delapan Salam Pelayanan Tamu & Empat Salam Rekan Kerja',
        jpTitle: '1. あいさつの基本',
        levelTag: 'SSW 1 & 2',
        summary:
          'Salam dilakukan dengan ceria, senyum, suara terdengar jelas oleh lawan bicara, kontak mata, dan sepenuh hati.',
        keyPoints: [
          '8 salam tamu wajib: ① いらっしゃいませ (tamu tiba di hotel/restoran), ② ありがとうございました (tamu pulang), ③ はい、かしこまりました (menyanggupi permintaan), ④ 申し訳ございません (meminta maaf/keluhan + segera lapor atasan), ⑤ 恐れ入りますが… (meminta tolong/arahan ke tamu), ⑥ お待たせいたしました (setelah membuat tamu menunggu), ⑦ 少々お待ちください（ませ） (saat meminta tamu menunggu sejenak), ⑧ 失礼します (masuk/meninggalkan kamar atau meja tamu).',
          '4 salam antar karyawan: ① おはようございます (saat masuk kerja), ② お先に失礼します (saat pulang duluan), ③ お疲れさまでした (kepada rekan yang selesai/pulang kerja), ④ 休憩に入ります (saat mulai istirahat).',
          'Memanggil nama sesama rekan kerja wajib menambahkan 「さん」 setelah nama keluarga/marga (contoh: 〇〇さん).',
        ],
      },
      {
        title: '2. Postur Dasar Berdiri (基本姿勢) & 3 Sudut Membungkuk (おじぎ)',
        jpTitle: '2. 基本姿勢とおじぎの種類',
        levelTag: 'SSW 1 & 2',
        summary:
          'Lihat wajah/mata tamu terlebih dahulu saat menyapa, barulah melakukan ojigi dengan sudut yang tepat.',
        keyPoints: [
          'Postur Dasar: punggung tegak lurus, perut ditarik masuk & dagu sedikit ditarik, tumit kaki rapat dan ujung kaki sedikit terbuka (足のかかとをつけて、つま先は少し開ける), bahu rileks dengan tangan kanan di bawah ditumpuk ringan di depan bawah perut (pria boleh menurunkannya alami di samping badan), serta ekspresi senyum.',
          '① 会釈 (えしゃく) — sekitar 15°: saat berpapasan dengan tamu di koridor, menghampiri meja makan tamu, atau meninggalkan meja tamu.',
          '② 普通礼 / 敬礼 (ふつうれい / けいれい) — sekitar 30°: paling sering digunakan dalam berbagai situasi pelayanan, termasuk saat menyambut kedatangan tamu.',
          '③ 最敬礼 (さいけいれい) — sekitar 45°: membungkuk paling dalam, digunakan saat mengantar kepulangan tamu atau saat menyampaikan permohonan maaf yang mendalam (お詫び).',
        ],
        exampleJp: {
          jp: '恐れ入りますが、少々お待ちいただけますでしょうか。',
          reading: 'おそれいりますが、しょうしょう おまち いただけますでしょうか。',
          id: 'Mohon maaf merepotkan, sudikah Anda menunggu sebentar?',
        },
      },
    ],
    glossary: [
      { jp: '会釈（15°）', reading: 'えしゃく', id: 'Membungkuk ringan ~15° saat berpapasan atau di meja tamu' },
      { jp: '普通礼 / 敬礼（30°）', reading: 'ふつうれい / けいれい', id: 'Membungkuk standar ~30° saat menyambut & melayani' },
      { jp: '最敬礼（45°）', reading: 'さいけいれい', id: 'Membungkuk dalam ~45° saat melepas tamu pulang & meminta maaf' },
      { jp: 'はい、かしこまりました', reading: 'はい、かしこまりました', id: 'Baik, saya mengerti (saat menerima permintaan tamu)' },
      { jp: 'お先に失礼します', reading: 'おさきに しつれいします', id: 'Permisi saya pulang duluan (ke sesama karyawan)' },
    ],
    quickChecks: [
      {
        id: 'hd6-q1',
        question: 'Jenis ojigi manakah yang digunakan saat meminta maaf kepada tamu atau melepas tamu pulang?',
        options: ['会釈 (15°)', '普通礼 (30°)', '最敬礼 (45°)', 'Semua bebas tanpa perbedaan sudut'],
        correctIndex: 2,
        explanation:
          '最敬礼 (~45°) digunakan untuk rasa hormat tertinggi saat mengantar kepulangan tamu atau menyampaikan permohonan maaf.',
      },
      {
        id: 'hd6-q2',
        question: 'Saat rekan kerja akan pulang lebih dulu selesai shift, salam apakah yang diucapkan rekan tersebut?',
        options: [
          'いらっしゃいませ',
          'お先に失礼します (dan rekan lain membalas お疲れさまでした)',
          '休憩に入ります',
          '少々お待ちくださいませ',
        ],
        correctIndex: 1,
        explanation:
          'Karyawan yang pulang duluan mengucapkan 「お先に失礼します」, sedangkan rekan yang memberi salam ke orang yang pulang mengucapkan 「お疲れさまでした」.',
      },
    ],
  },

  {
    id: 'hotel-day-07',
    dayNumber: 7,
    moduleId: 'customer-service',
    moduleLabel: 'Customer Service',
    dayRangeLabel: 'Hari 6–8 · Customer Service',
    title: 'Hari 7: Tiga Jenis Keigo & 16 Praktik Layanan Konkret (Disabilitas & Multikultural)',
    jpTitle: '敬語の3種類と具体的な接客方法16事例',
    estimatedMinutes: 50,
    summary:
      'Memahami perbedaan 尊敬語・謙譲語・丁寧語 dalam pelayanan serta menguasai seluruh 16 standar tindakan pelayanan tamu (termasuk kursi roda, tunanetra, tunarungu, lupa kunci, dan keragaman budaya/agama).',
    recommendedTestId: 'tryout-hotel-cs',
    sections: [
      {
        title: '1. Cara Berbicara, Sikap Solutif & 3 Jenis Keigo',
        jpTitle: '3. 接客の際の話し方',
        levelTag: 'SSW 1 & 2',
        summary:
          'Jika menerima permintaan mendadak dari tamu, jangan langsung menolak; pikirkan cara memenuhinya atau konsultasikan dengan atasan.',
        keyPoints: [
          '尊敬語 (Sonkeigo — Bahasa Hormat): meninggikan tindakan/keadaan orang yang lebih tinggi atau tamu (mis. いらっしゃる, 召し上がる).',
          '謙譲語 (Kenjōgo — Bahasa Merendah): merendahkan tindakan diri sendiri untuk menghormati lawan bicara (mis. 伺う, 申し上げる, お持ちいたします).',
          '丁寧語 (Teineigo — Bahasa Sopan): memperhalus ujaran dengan akhiran です・ます・ございます serta awalan お・ご (mis. お料理, ご宿泊).',
        ],
      },
      {
        title: '2. Praktik Layanan Tamu di Gedung, Lift, Kunci & Aksesibilitas (#1–#12)',
        jpTitle: '4. 具体的な接客事例（①〜⑫）',
        levelTag: 'SSW 1 & 2',
        summary:
          'Standar omotenashi (おもてなし = hospitality) dalam situasi nyata sehari-hari.',
        keyPoints: [
          '① Tamu tampak mencari sesuatu → sapa 「何かお探しでしょうか」. ② Mengantar tamu di koridor → berjalan 2–3 langkah di kiri depan sesuai kecepatan langkah tamu. ③ Berpapasan → berhenti sejenak dan membungkuk (会釈) sampai tamu lewat. ④ Dipanggil tamu → jawab 「お呼びでございますか」.',
          '⑤ Membawa bagasi → tangani dengan hati-hati dan antar sampai ke dalam kamar. ⑥ Menunjukkan arah pada peta → telapak tangan menghadap ke atas dengan 4 jari rapat. ⑦ Menyerahkan kunci kamar → dengan dua tangan dan menghadap lurus ke sisi tamu. ⑧ Menggunakan lift staf bersama tamu → selalu utamakan tamu.',
          '⑨–⑩ Tamu kursi roda: layani sejajar tinggi mata tamu dan arahkan tempat parkir luas dekat pintu masuk. ⑪ Tamu tunanetra (視覚障がい): sapa dari arah depan dan tawarkan bantuan. ⑫ Tamu bertongkat: tawarkan meja dekat pintu keluar-masuk bila diinginkan.',
        ],
      },
      {
        title: '3. Layanan Tunarungu, Tamu Lupa Kunci & Budaya Multikultural (#13–#16)',
        jpTitle: '具体的な接客事例（⑬〜⑯・2号重要）',
        levelTag: 'SSW 2',
        summary:
          'Situasi lanjutan yang diujikan di SSW 2 termasuk bimbingan staf dan pelayanan tamu mancanegara.',
        keyPoints: [
          '⑬ Tamu tunarungu (聴覚障害): gunakan bahasa isyarat (手話) atau komunikasi tertulis (筆談).',
          '⑭ Tamu terkunci di luar karena kunci tertinggal di dalam kamar: verifikasi nomor kamar dan nama tamu terlebih dahulu, lalu dampingi menuju kamar dan bukakan pintu.',
          '⑮ Pembinaan bawahan: biasakan staf selalu mengutamakan pemikiran sesuai kebutuhan tamu (常にお客様のニーズを考えた対応).',
          '⑯ Tamu multikultural/multinasional: pahami dan hormati perbedaan budaya dan agama (mis. pantangan makanan/ibadah) untuk memaksimalkan kepuasan tamu.',
        ],
      },
    ],
    glossary: [
      { jp: 'おもてなし', reading: 'おもてなし', id: 'Hospitality / pelayanan sepenuh hati khas Jepang' },
      { jp: '尊敬語 / 謙譲語 / 丁寧語', reading: 'そんけいご / けんじょうご / ていねいご', id: 'Bentuk hormat / Merendah / Sopan baku' },
      { jp: 'お呼びでございますか', reading: 'およびで ございますか', id: 'Apakah Anda memanggil saya? (respons saat dipanggil tamu)' },
      { jp: '手話 / 筆談', reading: 'しゅわ / ひつだん', id: 'Bahasa isyarat / Komunikasi tulisan (untuk tamu tunarungu)' },
      { jp: '2〜3歩、左前方', reading: 'にさんぽ、ひだりぜんぽう', id: 'Posisi memandu tamu: 2–3 langkah di kiri depan' },
    ],
    quickChecks: [
      {
        id: 'hd7-q1',
        question: 'Bagaimanakah posisi yang benar saat Anda mengantar/memandu tamu berjalan menuju suatu tempat di hotel?',
        options: [
          'Berjalan 5 langkah di belakang tamu',
          'Berjalan sejajar menempel di sebelah kanan tamu',
          'Berjalan 2–3 langkah di sebelah kiri depan sambil menyesuaikan tempo jalan tamu',
          'Berlari lebih dulu menunggu di ujung lorong',
        ],
        correctIndex: 2,
        explanation:
          'Aturan standar teks adalah berjalan 2–3 langkah di kiri depan (2〜3歩、左前方) mengikuti tempo langkah tamu.',
      },
      {
        id: 'hd7-q2',
        question: 'Jika tamu datang ke Front Desk karena kunci tertinggal di dalam kamar, prosedur yang benar adalah...',
        options: [
          'Langsung serahkan master key kepada tamu',
          'Verifikasi nomor kamar & nama tamu, lalu dampingi tamu ke kamar dan bukakan pintu',
          'Suruh tamu menelepon polisi',
          'Tolak karena bukan tanggung jawab hotel',
        ],
        correctIndex: 1,
        explanation:
          'Wajib verifikasi nomor kamar dan nama tamu demi keamanan, kemudian staf mendampingi ke kamar untuk membukakan pintu.',
      },
    ],
  },

  {
    id: 'hotel-day-08',
    dayNumber: 8,
    moduleId: 'customer-service',
    moduleLabel: 'Customer Service',
    dayRangeLabel: 'Hari 6–8 · Customer Service',
    title: 'Hari 8: Prosedur Telepon & Penanganan Komplain (6 Kasus SSW 2)',
    jpTitle: '電話対応とクレーム（苦情）対応の実践',
    estimatedMinutes: 45,
    summary:
      'Menguasai 4 aturan emas telepon hotel, 3 langkah standar merespons komplain, larangan menyelesaikan komplain fatal sendirian, serta 6 studi kasus masalah tamu di SSW 2.',
    recommendedTestId: 'tryout-hotel-cs',
    sections: [
      {
        title: '1. Empat Aturan Emas Penanganan Telepon (電話対応)',
        jpTitle: '5. 電話対応のポイント',
        levelTag: 'SSW 1 & 2',
        summary:
          'Telepon profesional mencerminkan kualitas standar layanan penginapan.',
        keyPoints: [
          '① Siapkan memo dan alat tulis (メモと筆記用具) sebelum mengangkat telepon.',
          '② Begitu mengangkat telepon, segera sebutkan nama hotel & nama sendiri (名乗る).',
          '③ Jika menyambungkan telepon (取り次ぐ), pastikan konfirmasi nama dan nama perusahaan penelepon.',
          '④ Khusus telepon dari tamu, tunggu sampai tamu meletakkan gagang telepon terlebih dahulu baru staf menutup telepon.',
        ],
      },
      {
        title: '2. Tiga Prinsip Penanganan Komplain (クレーム対応)',
        jpTitle: '6. クレーム対応の基本手順',
        levelTag: 'SSW 1 & 2',
        summary:
          'Komplain dapat terjadi meski layanan sudah sangat berhati-hati; sikap tenang dan prosedur yang benar mencegah masalah membesar.',
        keyPoints: [
          '① Minta maaf terlebih dahulu atas ketidaknyamanan yang dirasakan tamu (不快にさせたことをお詫びする).',
          '② Dengarkan dan konfirmasi penyebab keluhan dengan saksama (クレームの原因を丁寧に確認する).',
          '③ Laporkan kepada penanggung jawab / atasan (責任者に報告する). Meski jelas kesalahan sendiri, JANGAN mencoba menyelesaikan semuanya sendiri karena dapat menumpuk ketidakpuasan tamu.',
        ],
      },
      {
        title: '3. Enam Studi Kasus Komplain & Pelaporan Internal (SSW 2)',
        jpTitle: 'クレーム・トラブル対応事例（①〜⑥）',
        levelTag: 'SSW 2',
        summary:
          'Keputusan manajerial cepat dan tepat pada skenario komplain di hotel.',
        keyPoints: [
          '① Komplain kebisingan tengah malam → selidiki sumber/penyebab kebisingan terlebih dahulu lalu ambil keputusan tepat.',
          '② Perselisihan antartamu → dengarkan keterangan kedua belah pihak secara tenang lalu nilai secara objektif.',
          '③ Tamu kehilangan barang berharga (dompet, dll.) → dengarkan kronologi dan bantu cari semaksimal mungkin; bila ada indikasi kejahatan/pencurian (盗難), segera hubungi polisi (警察).',
          '④ Tamu mengalami cedera parah (大怪我) → segera panggil ambulans (119 / 救急車).',
          '⑤ Feedback buruk soal kamar, makan, atau pemandian → wajib dibagikan ke seluruh tim departemen dan dirumuskan langkah perbaikannya.',
          '⑥ Menerima laporan kerja dari bawahan (SSW 2) → item PERTAMA yang harus diperiksa adalah 「結果 (Hasil)」 terlebih dahulu, baru selidiki penyebab berdasarkan hasil tersebut.',
        ],
      },
    ],
    glossary: [
      { jp: '筆記用具', reading: 'ひっきようぐ', id: 'Alat tulis (wajib disiapkan sebelum angkat telepon)' },
      { jp: '名乗る', reading: 'なのる', id: 'Menyebutkan identitas/nama hotel & staf saat angkat telepon' },
      { jp: 'クレーム（苦情）', reading: 'くれーむ（くじょう）', id: 'Keluhan / komplain tamu' },
      { jp: '盗難 / 紛失', reading: 'とうなん / ふんしつ', id: 'Pencurian / Kehilangan barang' },
      { jp: '結果（報告の最初）', reading: 'けっか', id: 'Hasil (poin pertama yang dicek saat menerima laporan bawahan)' },
    ],
    quickChecks: [
      {
        id: 'hd8-q1',
        question: 'Jika Anda melakukan kesalahan yang jelas dan tamu melayangkan komplain, mengapa Anda TIDAK boleh menyelesaikan seluruhnya sendiri tanpa melapor?',
        options: [
          'Karena Anda harus memotong gaji atasan terlebih dahulu',
          'Karena berisiko menumpuk ketidakpuasan tamu dan memicu komplain lanjutan sehingga wajib melapor ke penanggung jawab',
          'Karena komplain hanya boleh diurus oleh tamu lain',
          'Karena staf dilarang berbicara saat komplain terjadi',
        ],
        correctIndex: 1,
        explanation:
          'Meski kesalahan berasal dari diri sendiri, mencoba menyelesaikan semua sendiri tanpa melapor kepada 責任者 dapat membuat masalah melebar dan memicu komplain baru.',
      },
      {
        id: 'hd8-q2',
        question: 'Saat seorang pemimpin tim menerima laporan kerja dari bawahan, hal PERTAMA yang harus diperiksa adalah...',
        options: [
          'Alasan pribadi bawahan',
          'Hasil (結果), lalu menelusuri penyebabnya berdasarkan hasil tersebut',
          'Cuaca hari itu',
          'Jadwal libur bulan depan',
        ],
        correctIndex: 1,
        explanation:
          'Dalam kasus ke-6 SSW 2, poin pertama yang wajib dicek dari laporan bawahan adalah 「結果」(Hasil), baru penyebab dan penilaiannya.',
      },
    ],
  },

  // =========================================================================
  // HARI 9-11: RESTAURANT SERVICE
  // =========================================================================
  {
    id: 'hotel-day-09',
    dayNumber: 9,
    moduleId: 'restaurant-service',
    moduleLabel: 'Restaurant Service',
    dayRangeLabel: 'Hari 9–11 · Restaurant Service',
    title: 'Hari 9: Gerakan Dasar, Penampilan, Penyajian Makanan-Minuman & Sake/Wine',
    jpTitle: '基本動作・服装身だしなみ・食事ドリンク提供',
    estimatedMinutes: 45,
    summary:
      'Menguasai standar senyum & sapaan proaktif restoran, 9 aturan kebersihan pakaian staf, cara membawa piring & gelas yang benar, arah penyajian hidangan Barat (kiri/kanan), serta pengetahuan Nihonshu & Wine.',
    recommendedTestId: 'tryout-hotel-rest',
    sections: [
      {
        title: '1. Gerakan Dasar, Senyum Alami & Kebersihan Penampilan (9 Poin)',
        jpTitle: '1・2. 基本動作・清潔な服装と身だしなみ',
        levelTag: 'SSW 1 & 2',
        summary:
          'Di restoran, sikap proaktif dan penampilan higienis menentukan kepercayaan tamu terhadap makanan yang disajikan.',
        keyPoints: [
          'Sapa tamu secara proaktif begitu melihat mereka sambil menatap mata. Saat tersenyum, naikkan kedua sudut bibir (口の両端をあげる) dan turunkan sudut mata (目じりをさげる).',
          'SSW 2 tanggap situasi: segera angkat piring kosong, tambah air/wine, tawarkan menu tambahan, dan segera ganti sendok/garpu baru jika jatuh.',
          '9 aturan penampilan: ① rambut rapi tidak menutupi wajah, ② rambut panjang diikat & pakai hairnet/band agar tidak menyentuh makanan, ③ cukur jenggot tiap hari & riasan alami tipis, ④ kuku pendek bersih, ⑤ hindari nail art/cat kuku mencolok, ⑥ seragam bersih rapi & seluruh kancing terkancing, ⑦ sepatu bersih, ⑧ tidak memakai aksesori/jam mewah mencolok, ⑨ tidak memakai parfum beraroma kuat.',
        ],
      },
      {
        title: '2. Teknik Penyajian Piring & Gelas + Sisi Kiri/Kanan',
        jpTitle: '4. 食事・ドリンクの提供ルール',
        levelTag: 'SSW 1 & 2',
        summary:
          'Cara memegang alat makan dan arah penyajian mencerminkan profesionalisme layanan meja.',
        keyPoints: [
          'Pegang piring hati-hati agar ibu jari TIDAK menyentuh makanan dan tidak meninggalkan sidik jari di tepi piring. Pastikan posisi hidangan menghadap tepat ke arah tamu (正面).',
          'Aturan standar Hidangan Barat (洋食): makanan disajikan dari sisi KIRI (左側) tamu, sedangkan minuman disajikan dari sisi KANAN (右側) tamu.',
          'Saat membawa gelas minum, pegang bagian di BAWAH setengah tinggi gelas (半分よりも下) — jangan menyentuh bagian atas/bibir gelas — dan letakkan di meja tanpa menimbulkan suara.',
        ],
      },
      {
        title: '3. Pengetahuan Minuman Khas: 日本酒 (Nihonshu) & Wine (SSW 2)',
        jpTitle: '日本酒・ワインの基本と提案',
        levelTag: 'SSW 2',
        summary:
          'Merekomendasikan minuman yang serasi dengan menu dapat menaikkan kepuasan tamu sekaligus nilai pesanan.',
        keyPoints: [
          '日本酒 (Sake Jepang): cocok untuk Washoku. Bahan baku utama adalah beras khusus sake (酒米), ragi kōji (麹), dan air. Tiga suhu penyajian utama: 冷酒 (れいしゅ / dingin), 常温 (じょうおん / suhu ruang), dan 燗酒 (かんしゅ / dihangatkan).',
          'ワイン (Wine): cocok untuk Youshoku. Wine Merah (Merlot, Cabernet Sauvignon, Pinot Noir, Syrah); Wine Putih (Chardonnay, Riesling, Sauvignon Blanc). Kenali ciri daerah seperti Bordeaux, Burgundy (Prancis), dan California (AS).',
        ],
      },
    ],
    glossary: [
      { jp: '口の両端 / 目じり', reading: 'くちのりょうはし / めじり', id: 'Sudut bibir (diangkat) / Sudut mata (diturunkan) saat tersenyum' },
      { jp: 'ヘアネット', reading: 'へあねっと', id: 'Jaring rambut wajib bagi yang berambut panjang' },
      { jp: '左側から / 右側から', reading: 'ひだりがわから / みぎがわから', id: 'Makanan dari KIRI / Minuman dari KANAN (hidangan Barat)' },
      { jp: '冷酒 / 常温 / 燗酒', reading: 'れいしゅ / じょうおん / かんしゅ', id: 'Sake dingin / suhu ruang / dihangatkan' },
    ],
    quickChecks: [
      {
        id: 'hd9-q1',
        question: 'Dalam layanan makanan Barat (洋食), dari sisi manakah makanan dan minuman disajikan kepada tamu?',
        options: [
          'Makanan dari kanan, minuman dari kiri',
          'Makanan dari kiri, minuman dari kanan',
          'Keduanya selalu dari kiri',
          'Bebas tergantung posisi pelayan',
        ],
        correctIndex: 1,
        explanation:
          'Aturan standar teks SSW Perhotelan: pada hidangan Barat, makanan disajikan dari sebelah kiri (左側) dan minuman dari sebelah kanan (右側).',
      },
      {
        id: 'hd9-q2',
        question: 'Bagian manakah yang harus dipegang saat membawa gelas minuman ke meja tamu?',
        options: [
          'Bibir gelas bagian paling atas',
          'Bagian di bawah setengah tinggi gelas (半分よりも下)',
          'Penutup sedotan',
          'Bagian tengah persis sambil dijepit dua jari di bibir gelas',
        ],
        correctIndex: 1,
        explanation:
          'Pegang gelas pada bagian di bawah setengah tinggi gelas agar higienis, lalu letakkan di meja tanpa mengeluarkan bunyi.',
      },
    ],
  },

  {
    id: 'hotel-day-10',
    dayNumber: 10,
    moduleId: 'restaurant-service',
    moduleLabel: 'Restaurant Service',
    dayRangeLabel: 'Hari 9–11 · Restaurant Service',
    title: 'Hari 10: Etika Washoku (一汁三菜/懐石), Youshoku (Cutlery) & Halal/Vegan',
    jpTitle: '和食・洋食のマナーと多様な食文化（ハラール・ベジタリアン）',
    estimatedMinutes: 50,
    summary:
      'Menguasai tata letak satu sup tiga lauk (一汁三菜), 9 urutan Kaiseki, 6 urutan hidangan Barat & posisi cutlery, serta perbedaan aturan makanan Halal, Vegetarian, dan Vegan.',
    recommendedTestId: 'tryout-hotel-rest',
    sections: [
      {
        title: '1. Etika Washoku: 旬の食材, 地産地消, 一汁三菜 & 9 Urutan Kaiseki',
        jpTitle: '和食のルールと懐石料理の順序',
        levelTag: 'SSW 1 & 2',
        summary:
          'Masakan Jepang menonjolkan kesegaran bahan musiman (旬の食材) dan bahan hasil pertanian/perikanan daerah setempat (地産地消).',
        keyPoints: [
          'Tata letak 「一汁三菜 (いちじゅうさんさい)」: Kiri depan = Nasi (ご飯), Kanan depan = Sup (汁), Kiri belakang = Lauk pendamping (副菜), Kanan belakang = Lauk utama (主菜).',
          '9 Urutan Hidangan Kaiseki Ryōri (懐石料理) di Ryokan: ① 前菜 (pembuka) → ② 椀盛 (sup mangkuk bertutup) → ③ お造り (sashimi) → ④ 焼き物 (panggangan) → ⑤ 煮物 (rebusan) → ⑥ 揚物 (gorengan) → ⑦ 酢の物 (hidangan cuka) → ⑧ ごはん・香の物 (nasi & acar) → ⑨ 水菓子 (buah/penutup).',
        ],
      },
      {
        title: '2. Etika Youshoku: 6 Urutan & Tata Letak Cutlery',
        jpTitle: '洋食のコース順序とカトラリー',
        levelTag: 'SSW 1 & 2',
        summary:
          'Menguasai urutan kursus Barat serta penempatan garpu, pisau, dan tanda saat istirahat maupun selesai makan.',
        keyPoints: [
          '6 Urutan Kursus Barat: ① オードブル (hidangan pembuka) → ② スープ (sup) → ③ 魚料理 (hidangan ikan) → ④ 肉料理 (hidangan daging) → ⑤ デザート (hidangan penutup) → ⑥ コーヒー (kopi/teh).',
          'Penataan Cutlery mengelilingi piring: Kiri = Garpu, Kanan = Pisau & Sendok, Atas = Sendok/Garpu Dessert, Kiri Atas = Piring Roti (パン皿). Cara pakai: pisau di tangan kanan, garpu di tangan kiri, digunakan berurutan dari bagian LUAR ke DALAM.',
          'Saat istirahat makan: letakkan pisau & garpu membentuk huruf 「ハ」 (terbalik/V terbalik) di atas piring. Saat selesai makan: rapatkan keduanya sejajar di kanan bawah piring (右下に揃える). Mentega diambil memakai butter spreader (バタースプレッダー) dan langsung dioleskan ke roti.',
        ],
      },
      {
        title: '3. Makanan Halal, Vegetarian & Vegan (SSW 2)',
        jpTitle: 'ハラール・ベジタリアン・ヴィーガン対応',
        levelTag: 'SSW 2',
        summary:
          'Keragaman tamu mancanegara menuntut pemahaman akurat atas pantangan berbasis agama maupun gaya hidup.',
        keyPoints: [
          'Halal (ハラール): berdasarkan syariat Islam ("yang diperbolehkan"). 3 syarat utama: ① Tidak mengandung daging babi atau turunan babi, ② Tidak memakai alkohol konsumsi (segala minuman beralkohol/mirin/cooking sake), ③ Bahan hewan selain babi wajib memiliki sertifikasi Halal (kecuali telur dan susu).',
          'Vegetarian (ベジタリアン): menghindari daging dan ikan (makanan hewani tertentu), berpusat pada nabati (biji-bijian, kacang, sayur).',
          'Vegan (ヴィーガン / 完全菜食主義者): sama sekali TIDAK mengonsumsi segala bentuk produk hewani termasuk produk telur dan produk olahan susu/keju.',
        ],
      },
    ],
    glossary: [
      { jp: '一汁三菜', reading: 'いちじゅうさんさい', id: 'Konsep 1 sup 3 lauk: nasi kiri, sup kanan, fukusai kiri atas, shusai kanan atas' },
      { jp: '旬の食材 / 地産地消', reading: 'しゅんのしょくざい / ちさんちしょう', id: 'Bahan musiman / Konsumsi hasil panen daerah setempat' },
      { jp: 'ハの字 / 右下に揃える', reading: 'はのじ / みぎしたにそろえる', id: 'Posisi alat makan saat istirahat (bentuk ハ) vs selesai makan (sejajar kanan bawah)' },
      { jp: 'ヴィーガン', reading: 'ゔぃーがん', id: 'Vegan (pantang semua produk hewani termasuk telur & susu)' },
    ],
    quickChecks: [
      {
        id: 'hd10-q1',
        question: 'Dalam tata letak standar 一汁三菜 (Washoku), di manakah posisi Nasi dan Sup diletakkan?',
        options: [
          'Nasi di kanan, Sup di kiri',
          'Nasi di kiri, Sup di kanan',
          'Keduanya diletakkan di belakang',
          'Sup di kiri atas, Nasi di kanan atas',
        ],
        correctIndex: 1,
        explanation:
          'Di Washoku (一汁三菜): Nasi diletakkan di sebelah kiri, Sup di sebelah kanan, Lauk pendamping (副菜) di kiri belakang, Lauk utama (主菜) di kanan belakang.',
      },
      {
        id: 'hd10-q2',
        question: 'Apa tanda bahwa tamu pada hidangan Barat SUDAH SELESAI makan dari posisi pisau & garpunya?',
        options: [
          'Membentuk huruf ハ di atas piring',
          'Disilangkan di sisi kiri piring',
          'Pisau dan garpu dirapatkan sejajar di kanan bawah piring',
          'Diletakkan kembali di meja di luar piring',
        ],
        correctIndex: 2,
        explanation:
          'Saat istirahat makan membentuk huruf 「ハ」 di atas piring; saat selesai makan dirapatkan sejajar di bagian kanan bawah piring.',
      },
    ],
  },

  {
    id: 'hotel-day-11',
    dayNumber: 11,
    moduleId: 'restaurant-service',
    moduleLabel: 'Restaurant Service',
    dayRangeLabel: 'Hari 9–11 · Restaurant Service',
    title: 'Hari 11: Alergi Makanan (8 Bahan Wajib), Sanitasi Restoran, KPI & 11 Istilah',
    jpTitle: '食物アレルギー・安全衛生・店舗運営（FL率/ABC）・専門用語',
    estimatedMinutes: 50,
    summary:
      'Menguasai penanganan 8 alergen wajib & syok anafilaksis, prosedur sanitasi & checklist buka/tutup restoran, hitung Biaya Bahan/FL%/ABC Analysis, dan 11 istilah wajib restoran.',
    recommendedTestId: 'tryout-hotel-rest',
    sections: [
      {
        title: '1. Alergi Makanan (食物アレルギー) & 8 Bahan Wajib (SSW 2)',
        jpTitle: '食物アレルギーと特定原材料8品目',
        levelTag: 'SSW 1 & 2',
        summary:
          'Kesalahan penyajian bahan pemicu alergi dapat memicu Anaphylactic Shock (アナフィラキシーショック) seperti sesak napas hingga kematian.',
        keyPoints: [
          '8 Bahan Alergen Utama Wajib (特定原材料8品目): Telur (卵), Susu Sapi (牛乳), Gandum (小麦), Soba (そば), Kacang Tanah (落花生), Udang (えび), Kepiting (かに), dan Kacang Kenari/Walnut (くるみ).',
          'Prosedur wajib: selalu tanyakan riwayat alergi saat reservasi maupun kedatangan (予約時・来店時), lalu bagikan informasi akurat kepada dapur dan seluruh staf.',
          'Contoh tersembunyi alergi gandum (小麦): bukan hanya roti/tepung roti & mie (udon/spageti/makaroni), tetapi juga kecap asin (しょう油), saus, miso, dressing, serta kulit gyoza/lumpia/tempura.',
        ],
      },
      {
        title: '2. Sanitasi Restoran, Pencegahan Drip & Prosedur Buka-Tutup',
        jpTitle: '安全衛生管理・開店準備・閉店作業',
        levelTag: 'SSW 1 & 2',
        summary:
          'Sanitasi restoran melindungi tamu dari keracunan makanan seperti Norovirus (puncak Nov–Feb), Campylobacter, dan Salmonella.',
        keyPoints: [
          'Cuci tangan dengan sabun & desinfektan alkohol sebelum/sesudah menangani makanan dan setelah ke toilet. Pisahkan daging/ikan mentah dari makanan lain; cegah keluarnya cairan merah daging (ドリップ) saat menyimpan/mencairkan.',
          'Persiapan Buka (開店準備): ① bersihkan ruangan & pintu masuk, ② rapikan alat makan & perlengkapan, ③ cek table setting (serbet, piring, cutlery, tempat bumbu/caster), ④ seka meja & kursi dengan disinfektan, ⑤ konfirmasi menu & info tamu dengan dapur.',
          'Pekerjaan Tutup (閉店作業): ① bersihkan ruangan & pintu masuk, ② isi ulang & rapikan alat makan, ③ cuci & isi ulang caster set, ④ tata meja/kursi & lap disinfektan, ⑤ pembuangan sampah.',
        ],
      },
      {
        title: '3. Manajemen Toko Restoran (SSW 2) & 11 Istilah Khusus',
        jpTitle: '店舗運営管理と専門用語11語',
        levelTag: 'SSW 1 & 2',
        summary:
          'Indikator keuangan restoran dan terminologi wajib saat bekerja di ruang makan hotel.',
        keyPoints: [
          '① 食材原価率 (Food Cost Ratio): rasio biaya bahan terhadap omzet; target umum 30%. ② F&Bコントロール: kelola kualitas, pembelian, stok & kurangi food waste. ③ ABC分析: mengurutkan menu berdasarkan omzet/profit (rank A/B/C) untuk tingkatkan laba. ④ FL率 (Food + Labor): (Biaya Bahan + Biaya Gaji Staf) ÷ Omzet; target sehat umumnya ≤ 60%.',
          '11 Istilah Khusus Restoran: シルバー (pisau/garpu/sendok logam), カスターセット (set bumbu meja), 配膳 (mengantar & menyajikan makanan), ウェルカムドリンク (minuman sambutan awal kursus), メインディッシュ (hidangan utama), ブッフェ (prasmanan ambil sendiri), アラカルト (pesan satuan per menu), ソムリエ (ahli wine), テイクアウト (bungkus bawa pulang), ハラール (makanan sesuai hukum Islam), ベジタリアン (tanpa daging).',
        ],
      },
    ],
    glossary: [
      { jp: '特定原材料8品目', reading: 'とくていげんざいりょう はちひんもく', id: '8 alergen wajib: 卵・牛乳・小麦・そば・落花生・えび・かに・くるみ' },
      { jp: 'ドリップ', reading: 'どりっぷ', id: 'Cairan merah daging/ikan mentah yang berisiko mencemari makanan' },
      { jp: 'FL率（≦60%）', reading: 'えふえるりつ', id: 'Rasio (Biaya Bahan + Gaji) ÷ Omzet, standar ideal <=60%' },
      { jp: 'シルバー / カスターセット', reading: 'しるばー / かすたーせっと', id: 'Peralatan makan logam (pisau/garpu) / Set bumbu di atas meja' },
      { jp: '配膳 / アラカルト', reading: 'はいぜん / あらかると', id: 'Penyajian hidangan ke meja / Pesan menu satuan' },
    ],
    quickChecks: [
      {
        id: 'hd11-q1',
        question: 'Sebuah restoran mencatat omzet bulanan ¥5.000.000, biaya bahan makanan ¥1.500.000, dan biaya gaji karyawan ¥1.400.000. Berapa Food Cost Ratio dan FL% restoran tersebut?',
        options: [
          'Food Cost 30%, FL% 58% (Sehat <= 60%)',
          'Food Cost 28%, FL% 65% (Melebihi target)',
          'Food Cost 35%, FL% 58%',
          'Food Cost 30%, FL% 70%',
        ],
        correctIndex: 0,
        explanation:
          'Food Cost = 1.500.000 ÷ 5.000.000 = 30%. FL% = (1.500.000 + 1.400.000) ÷ 5.000.000 = 58% (memenuhi target umum <=60%).',
      },
      {
        id: 'hd11-q2',
        question: 'Manakah bahan makanan berikut yang TIDAK termasuk dalam daftar 8 bahan alergen wajib (特定原材料8品目) di teks SSW 2?',
        options: ['くるみ (Kenari)', 'そば (Soba)', 'トマト (Tomat)', 'えび・かに (Udang & Kepiting)'],
        correctIndex: 2,
        explanation:
          '8 alergen wajib pada teks SSW 2 adalah 卵, 牛乳, 小麦, そば, 落花生, えび, かに, dan くるみ. Tomat tidak termasuk 8 item utama tersebut.',
      },
    ],
  },

  // =========================================================================
  // HARI 12-13: SAFETY & HYGIENE
  // =========================================================================
  {
    id: 'hotel-day-12',
    dayNumber: 12,
    moduleId: 'safety-hygiene',
    moduleLabel: 'Safety & Hygiene',
    dayRangeLabel: 'Hari 12–13 · Safety & Hygiene',
    title: 'Hari 12: Manajemen Risiko, Evakuasi 2 Arah, Kebakaran/APAR, Gempa & 119',
    jpTitle: 'リスク回避・2方向避難・消火限界・災害対応',
    estimatedMinutes: 45,
    summary:
      'Memahami kesiapsiagaan risiko di fasilitas umum, pelatihan 2x setahun, evakuasi 2 arah, larangan menghalangi pintu darurat & privasi data DM, wajib terima anjing pemandu tunanetra, batas APAR sebelum menyentuh langit-langit, serta aturan gempa & 119.',
    recommendedTestId: 'tryout-hotel-safety',
    sections: [
      {
        title: '1. Kesiapsiagaan Risiko & Evakuasi Dua Arah (2方向避難)',
        jpTitle: '1. リスクの理解と回避',
        levelTag: 'SSW 1 & 2',
        summary:
          'Karena banyak tamu menginap dalam waktu lama, seluruh staf wajib hafal peralatan darurat dan jalur keluar alternatif.',
        keyPoints: [
          'Ikuti simulasi kebakaran & gempa secara rutin; kuasai letak dan cara memakai alarm kebakaran (火災報知器), APAR (消火器), dan alat evakuasi kamar.',
          'Pastikan selalu tersedia Evakuasi Dua Arah (2方向避難) pada pintu darurat & koridor darurat agar tamu tetap bisa menyelamatkan diri jika satu arah tertutup asap/api.',
          'Waspadai benda tanpa pemilik (不審物) atau orang mencurigakan (不審人物), serta pahami manual penanganan orang sakit mendadak dan pencegahan penyakit menular.',
        ],
      },
      {
        title: '2. Pencegahan Kecelakaan & Kewajiban Keselamatan Tamu',
        jpTitle: '2. お客様の安全確保（未然防止策）',
        levelTag: 'SSW 1 & 2',
        summary:
          'Langkah preventif hukum & operasional untuk melindungi keselamatan fisik maupun data tamu.',
        keyPoints: [
          'Latihan Pemadaman, Evakuasi & Pelaporan (消防訓練) wajib dilakukan minimal 2 kali per tahun (年に2回以上).',
          'Pintu Darurat (非常ドア) menahan rambatan api saat kebakaran: DILARANG KERAS menaruh barang di dekatnya. Detektor kebakaran otomatis wajib dipasang dengan pemantauan 24 jam & perawatan berkala.',
          'Privasi Data (SSW 2): perkuat keamanan jaringan; DILARANG menyalin data pelanggan ke laptop pribadi untuk dibawa pulang (misalnya untuk pekerjaan DM/promosi di rumah).',
          'Jangan letakkan kain linen, koran, atau sisa kertas dekat sumber api; tangani puntung rokok dengan benar.',
          'Lansia & Disabilitas: sapa dan bantu sesuai kebutuhan; jika tamu tunanetra membawa Anjing Pemandu (盲導犬), DILARANG KERAS menolak penerimaan anjing pemandu tersebut.',
        ],
      },
      {
        title: '3. Tindakan Darurat Saat Kebakaran, Gempa & Hubungi 119',
        jpTitle: '万一の場合の行動（消火限界・地震・119番）',
        levelTag: 'SSW 1 & 2',
        summary:
          'Tindakan cepat dalam detik-detik pertama keadaan darurat menyelamatkan nyawa.',
        keyPoints: [
          'Pemadaman Awal APAR (消火器): batas efektif pemadaman dengan APAR adalah SEBELUM api merambat ke langit-langit (天井に火が移る前まで). Jika api sudah menyentuh langit-langit, padamkan dengan hidran gedung (屋内消火設備) atau fokus evakuasi.',
          'Gempa Bumi / Kebakaran: JANGAN PERNAH menggunakan lift (エレベーター)! Gunakan tangga darurat (非常階段) untuk mengevakuasi tamu.',
          'Hubungi Damkar/Ambulans di nomor 119 (消防署) untuk kebakaran atau pasien darurat/cedera berat; sampaikan gejala, perkiraan usia, jenis kelamin, dan situasi lokasi secara detail.',
        ],
      },
    ],
    glossary: [
      { jp: '2方向避難', reading: 'にほうこうひなん', id: 'Jalur evakuasi dari 2 arah berbeda' },
      { jp: '消防訓練（年2回以上）', reading: 'しょうぼうくんれん', id: 'Latihan pemadaman, evakuasi & pelaporan min. 2x/tahun' },
      { jp: '非常ドア / 非常階段', reading: 'ひじょうどあ / ひじょうかいだん', id: 'Pintu darurat anti-api / Tangga darurat (pengganti lift)' },
      { jp: '盲導犬', reading: 'もうどうけん', id: 'Anjing pemandu tunanetra (dilarang ditolak)' },
      { jp: '天井に火が移る前', reading: 'てんじょうに ひが うつる まえ', id: 'Batas aman pemadaman awal memakai APAR' },
    ],
    quickChecks: [
      {
        id: 'hd12-q1',
        question: 'Sampai batas manakah pemadaman api awal menggunakan APAR (消火器) masih dapat dilakukan?',
        options: [
          'Sampai seluruh lantai terbakar',
          'Sebelum api merambat ke langit-langit (天井に火が移る前まで)',
          'Hanya setelah pemadam kebakaran tiba',
          'Tidak ada batas, APAR selalu efektif dalam kondisi apa pun',
        ],
        correctIndex: 1,
        explanation:
          'Buku teks SSW 2 menyatakan batas pemadaman awal dengan APAR adalah sebelum api menjalar ke langit-langit; setelah itu gunakan hidran dalam gedung dan utamakan evakuasi.',
      },
      {
        id: 'hd12-q2',
        question: 'Manakah pernyataan yang BENAR mengenai anjing pemandu (盲導犬) dan data tamu di rumah?',
        options: [
          'Anjing pemandu boleh ditolak jika hotel penuh; data tamu boleh disalin ke laptop untuk kerja lembur',
          'Dilarang menolak anjing pemandu (盲導犬); dilarang menyalin data pelanggan ke laptop untuk dibawa pulang',
          'Anjing pemandu wajib dititip di parkiran luar; data tamu boleh dikirim lewat email pribadi',
          'Hanya tamu VIP yang boleh membawa anjing pemandu',
        ],
        correctIndex: 1,
        explanation:
          'Hotel dilarang menolak tamu tunanetra yang membawa 盲導犬, dan dilarang keras menyalin data pelanggan ke laptop untuk dibawa pulang (DM rumah).',
      },
    ],
  },

  {
    id: 'hotel-day-13',
    dayNumber: 13,
    moduleId: 'safety-hygiene',
    moduleLabel: 'Safety & Hygiene',
    dayRangeLabel: 'Hari 12–13 · Safety & Hygiene',
    title: 'Hari 13: Keselamatan Staf, HACCP, 3 Prinsip Keracunan, Fasilitas & SDGs',
    jpTitle: '従業員の安全・衛生管理（HACCP/ノロ/O157）・施設・SDGs',
    estimatedMinutes: 45,
    summary:
      'Menguasai aturan pelaporan sakit 37,5°C, prosedur disinfeksi muntahan Norovirus (次亜塩素酸ナトリウム), suhu kulkas 2–5°C, 3 prinsip pencegahan keracunan makanan, klorinasi onsen, Universal Design, dan SDGs.',
    recommendedTestId: 'tryout-hotel-safety',
    sections: [
      {
        title: '1. Keselamatan Staf: Sakit 37,5°C, Orang Mencurigakan & Muntahan (SSW 2)',
        jpTitle: '3. 従業員の安全確保',
        levelTag: 'SSW 2',
        summary:
          'Keselamatan & kesehatan karyawan sama pentingnya dengan keselamatan tamu agar infeksi dan bahaya tidak menyebar.',
        keyPoints: [
          'Jika sebelum atau saat shift mengalami gejala batuk, sakit tenggorokan, demam 37,5°C ke atas (37.5度以上), diare, atau sakit perut → JANGAN memutuskan sendiri ("segini masih kuat" / "nanti merepotkan teman"), wajib segera lapor atasan dan istirahat/pulang.',
          'Menghadapi benda/orang mencurigakan: jangan tangani seorang diri; tangani bersama beberapa staf (複数人で対応) dan lapor polisi bila perlu.',
          'Menangani muntahan tamu (吐瀉物): JANGAN pernah pakai tangan kosong atau tanpa masker! Curigai Norovirus terlebih dahulu, disinfeksi dengan Natrium Hipoklorit (次亜塩素酸ナトリウム) sebelum dibersihkan, dan lakukan dengan jumlah staf sesedikit mungkin.',
        ],
      },
      {
        title: '2. Manajemen Higiene, HACCP & 3 Prinsip Keracunan Makanan',
        jpTitle: '4. 衛生管理（HACCP・3原則・原因菌）',
        levelTag: 'SSW 1 & 2',
        summary:
          'Mencegah keracunan makanan dan penyakit menular melalui kontrol suhu, kebersihan pribadi, dan sanitasi lingkungan.',
        keyPoints: [
          'Pengolahan makanan berada di bawah pengawasan Hokenjo (保健所) dengan sistem manajemen higiene HACCP.',
          'Kulkas harus selalu dijaga pada suhu 2–5°C. Hindari mencairkan bahan makanan beku pada suhu ruang (室温解凍を避ける).',
          '3 Prinsip Pencegahan Keracunan Makanan: ① Jangan Menempelkan bakteri/virus (つけない), ② Jangan Mengembangbiakkan (増やさない), ③ Membasmi/Mematikan dengan pemanasan & disinfeksi (やっつける).',
          'Penyebab tersering: Norovirus (pada kerang tiram/カキ, kuat menular musim dingin), Bakteri Salmonella (pada olahan telur), dan O157 (daging/sayur mentah & kurang cuci tangan).',
          'Cuci tangan & kumur rutin; wajib cuci tangan sebelum menyentuh makanan/alat makan; jaga kebersihan back-yard (area belakang staf); pantau suhu & kelembapan cuaca cegah jamur/hama; kolam onsen sistem sirkulasi wajib didisinfeksi berkala menggunakan Klorin (塩素).',
        ],
      },
      {
        title: '3. Manajemen Fasilitas (Universal Design) & Lingkungan (SDGs)',
        jpTitle: '5・6. 施設管理と環境対応（SDGs）',
        levelTag: 'SSW 1 & 2',
        summary:
          'Mencegah kecelakaan akibat kerusakan kecil fasilitas serta berkontribusi pada penginapan ramah lingkungan.',
        keyPoints: [
          'Laporkan segera ke teknisi/PIC fasilitas jika ada kerusakan kecil pada AC, alat, perlengkapan, atau interior di lobi/kamar. Catat permintaan tamu (seperti pegangan tangan/手すり atau jalur landai/スロープ) sebagai masukan perbaikan.',
          'Universal Design (ユニバーサルデザイン): merancang fasilitas & produk yang mudah dipakai semua orang tanpa membedakan usia, jenis kelamin, maupun kondisi disabilitas.',
          'SDGs: hemat listrik (節電) & hemat air (節水), hindari pemborosan kertas, lakukan pemilahan sampah (分別), serta aktif mengusulkan program daur ulang kepada atasan.',
        ],
      },
    ],
    glossary: [
      { jp: '次亜塩素酸ナトリウム', reading: 'じあえんそさんなとりうむ', id: 'Natrium hipoklorit (disinfektan wajib muntahan Norovirus)' },
      { jp: 'つけない・増やさない・やっつける', reading: 'つけない・ふやさない・やっつける', id: '3 prinsip pencegahan keracunan makanan' },
      { jp: '冷蔵庫 2〜5℃', reading: 'れいぞうこ にからごど', id: 'Suhu standar kulkas penyimpanan bahan makanan (2–5°C)' },
      { jp: '塩素（温泉殺菌）', reading: 'えんそ', id: 'Klorin untuk sterilisasi berkala pemandian onsen sirkulasi' },
      { jp: 'ユニバーサルデザイン', reading: 'ゆにばーさるでざいん', id: 'Desain universal yang nyaman bagi siapa saja' },
    ],
    quickChecks: [
      {
        id: 'hd13-q1',
        question: 'Apa bahan disinfektan yang wajib digunakan sebelum membersihkan muntahan tamu di hotel agar mencegah penularan Norovirus?',
        options: [
          'Air hangat biasa saja',
          'Alkohol parfum pewangi ruangan',
          'Natrium Hipoklorit (次亜塩素酸ナトリウム), dilakukan dengan masker, sarung tangan, dan staf seminimal mungkin',
          'Sabun cuci piring biasa tanpa sarung tangan',
        ],
        correctIndex: 2,
        explanation:
          'Alkohol kurang efektif terhadap Norovirus; teks SSW 2 mewajibkan disinfeksi dengan 次亜塩素酸ナトリウム (Natrium Hipoklorit) memakai masker + sarung tangan oleh staf sesedikit mungkin.',
      },
      {
        id: 'hd13-q2',
        question: 'Berapa suhu kulkas standar dan bagaimana 3 prinsip pencegahan keracunan makanan di teks SSW 2?',
        options: [
          '10–15°C · Simpan, Bekukan, Sajikan',
          '2–5°C · つけない (jangan menempel), 増やさない (jangan memperbanyak), やっつける (basmi)',
          '-5°C · Cuci, Lap, Jemur',
          '0–1°C · Tutup, Panaskan, Dinginkan di suhu ruang',
        ],
        correctIndex: 1,
        explanation:
          'Kulkas dijaga 2–5°C (dan hindari pencairan suhu ruang), sementara 3 prinsip keracunan makanan adalah つけない・増やさない・やっつける.',
      },
    ],
  },

  // =========================================================================
  // HARI 14: ETIKA DAN BAHASA PELAYANAN
  // =========================================================================
  {
    id: 'hotel-day-14',
    dayNumber: 14,
    moduleId: 'service-ethics',
    moduleLabel: 'Etika dan Bahasa Pelayanan',
    dayRangeLabel: 'Hari 14 · Etika & Bahasa Pelayanan',
    title: 'Hari 14: Konsolidasi Etika Pelayanan, Tabel Keigo Hotel & Dialog Situasional',
    jpTitle: '接遇マナー総仕上げ・敬語対照表・場面別会話表現',
    estimatedMinutes: 50,
    summary:
      'Hari khusus mengasah kefasihan bahasa sopan perhotelan Jepang (尊敬語・謙譲語・丁寧語), kalimat penyangga halus (クッション言葉), dan dialog siap pakai di Front Office, Restoran, Telepon, serta Penanganan Komplain.',
    recommendedTestId: 'tryout-hotel-cs',
    sections: [
      {
        title: '1. Tabel Pasangan Kata Kerja Keigo Wajib Dunia Perhotelan',
        jpTitle: '尊敬語・謙譲語の使い分けマスター',
        levelTag: 'SSW 1 & 2',
        summary:
          'Kesalahan paling umum pekerja pemula adalah tertukar antara tindakan tamu (尊敬語) dan tindakan staf/hotel sendiri (謙譲語).',
        keyPoints: [
          'Datang / Pergi / Ada: Tamu → いらっしゃる / お越しになる | Diri sendiri → 参る (まいる) / おります.',
          'Makan / Minum: Tamu → 召し上がる (めしあがる) | Diri sendiri → いただく.',
          'Melihat / Membaca: Tamu → ご覧になる (ごらんになる) | Diri sendiri → 拝見する (はいけんする).',
          'Mengatakan / Mendengar-Bertanya: Tamu → おっしゃる | Diri sendiri → 申し上げる / 伺う (うかがう).',
          'Melakukan / Memberi-Membawa: Tamu → なさる | Diri sendiri → いたす / 差し上げる・お持ちいたす.',
        ],
      },
      {
        title: '2. Cushion Words (クッション言葉) & Penolakan Halus',
        jpTitle: '依頼・お断りのクッション言葉',
        levelTag: 'SSW 1 & 2',
        summary:
          'Sebelum meminta tamu melakukan sesuatu atau menyampaikan keterbatasan hotel, selipkan kalimat penyangga agar terdengar lembut.',
        keyPoints: [
          'Meminta tolong: 「恐れ入りますが、…」(Mohon maaf merepotkan…) · 「お手数ですが、…」(Mohon maaf menyulitkan…) · 「よろしければ、…」(Jika berkenan…).',
          'Menolak halus / memberi kabar kurang baik: 「申し訳ございませんが、あいにく満室でございます」(Mohon maaf, sayangnya kamar sedang penuh) — hindari menjawab singkat 「できません」 atau 「だめです」.',
          'Meminta tamu menunggu: 「少々お待ちくださいませ」 lalu saat kembali ucapkan 「お待たせいたしました」.',
        ],
        exampleJp: {
          jp: '恐れ入りますが、ご宿泊者名簿にご記入をお願いいたします。',
          reading: 'おそれいりますが、ごしゅくはくしゃめいぼに ごきにゅうを おねがいいたします。',
          id: 'Mohon maaf merepotkan, mohon kesediaan Anda mengisi buku daftar tamu.',
        },
      },
      {
        title: '3. Skrip Praktis Front Office, Restoran & Penanganan Komplain',
        jpTitle: '現場ですぐ使えるフレーズ集',
        levelTag: 'SSW 1 & 2',
        summary:
          'Rangkuman kalimat sopan paling sering keluar pada ujian teori maupun wawancara kerja perhotelan Jepang.',
        keyPoints: [
          'Check-in WNA: 「パスポートのご提示をお願いいたします」(Mohon tunjukkan paspor Anda).',
          'Menanyakan alergi di restoran: 「アレルギーのある食材はございますでしょうか」(Apakah ada bahan makanan yang membuat Anda alergi?).',
          'Menyajikan hidangan: 「お待たせいたしました。〇〇でございます。どうぞごゆっくりお召し上がりくださいませ」(Maaf telah menunggu. Ini hidangan XX. Silakan dinikmati).',
          'Komplain awal: 「大変申し訳ございません。ご不快な思いをさせてしまい、心よりお詫び申し上げます。詳しい状況をお伺いできますでしょうか。」(Kami sangat memohon maaf telah membuat Anda tidak nyaman. Boleh saya dengarkan situasi detailnya?).',
        ],
      },
    ],
    glossary: [
      { jp: 'いらっしゃる / 参る', reading: 'いらっしゃる / まいる', id: 'Datang/pergi (hormat untuk tamu / merendah untuk diri sendiri)' },
      { jp: '召し上がる / いただく', reading: 'めしあがる / いただく', id: 'Makan & minum (untuk tamu / untuk diri sendiri)' },
      { jp: 'ご覧になる / 拝見する', reading: 'ごらんになる / はいけんする', id: 'Melihat (untuk tamu / untuk diri sendiri)' },
      { jp: 'あいにくですが', reading: 'あいにくですが', id: 'Sayangnya... (kata pengantar halus saat kondisi tidak tersedia)' },
      { jp: 'ご提示をお願いいたします', reading: 'ごていじを おねがいいたします', id: 'Mohon kesediaan menunjukkan (paspor/kartu/dokumen)' },
    ],
    quickChecks: [
      {
        id: 'hd14-q1',
        question: 'Anda ingin mempersilakan tamu makan hidangan yang baru disajikan. Kata kerja manakah yang TEPAT digunakan?',
        options: [
          'どうぞ いただいてください。',
          'どうぞ お召し上がりくださいませ。',
          'どうぞ 拝見してください。',
          'どうぞ 参ってください。',
        ],
        correctIndex: 1,
        explanation:
          'Untuk tindakan makan/minum tamu digunakan bentuk hormat 尊敬語 「召し上がる」 → 「お召し上がりくださいませ」. 「いただく」 adalah 謙譲語 untuk diri sendiri.',
      },
      {
        id: 'hd14-q2',
        question: 'Kalimat manakah yang paling profesional ketika tamu meminta kamar tipe tertentu tetapi malam ini kamar sudah penuh?',
        options: [
          '今日は無理です。満室です。',
          'できませんから、他のホテルに行ってください。',
          '大変申し訳ございませんが、あいにく本日は満室でございます。',
          '待っていればたぶん空きます。',
        ],
        correctIndex: 2,
        explanation:
          'Gunakan permohonan maaf sopan + cushion word 「あいにく」 + kalimat penuh hormat tanpa menolak secara kasar.',
      },
    ],
  },

  // =========================================================================
  // HARI 15-17: LATIHAN SOAL TEORI DAN PRAKTIK
  // =========================================================================
  {
    id: 'hotel-day-15',
    dayNumber: 15,
    moduleId: 'theory-practice',
    moduleLabel: 'Latihan Soal Teori dan Praktik',
    dayRangeLabel: 'Hari 15–17 · Teori & Praktik',
    title: 'Hari 15: Latihan Teori & Praktik I — Front Office, Hukum & Hitung KPI Hotel',
    jpTitle: '実戦演習①：フロント・法令・数値計算（OCC/ADR/RevPAR）',
    estimatedMinutes: 50,
    summary:
      'Menguji penerapan teori Front Office, Ryokangyōhō, Ryokōgyōhō, dan perhitungan KPI nyata (OCC, ADR, RevPAR) dalam soal kasus operasional.',
    recommendedTestId: 'tryout-hotel-practice',
    sections: [
      {
        title: '1. Review Cepat Rumus & Kasus Praktik Front Office',
        jpTitle: 'フロント実務と計算演習のポイント',
        levelTag: 'SSW 1 & 2',
        summary:
          'Latihan menghubungkan aturan hukum dan rumus matematika hotel ke keputusan harian di meja resepsionis.',
        keyPoints: [
          'Rumus Kunci: OCC = (Kamar Terisi ÷ Total Kamar) × 100 | ADR = Omzet Kamar ÷ Kamar Terisi | RevPAR = OCC × ADR (atau Omzet Kamar ÷ Total Kamar).',
          'Kasus Hukum: ① WNA check-in tanpa bawa salinan → wajib minta paspor asli & fotokopi; ② Pihak luar tanya nomor kamar teman → konfirmasi ke tamu dulu; ③ Penjualan paket kamar + kereta tanpa izin agen travel → pelanggaran 旅行業法.',
          'Kasus Operasional: Double booking terjadi di jam sibuk → minta maaf, koordinasi atasan, dan siapkan kamar pengganti di penginapan sekitar dengan kelas setara/lebih baik.',
        ],
      },
    ],
    glossary: [
      { jp: '稼働率（OCC）', reading: 'かどうりつ', id: 'Kamar terjual ÷ total kamar × 100%' },
      { jp: '客室平均単価（ADR）', reading: 'きゃくしつへいきんたんか', id: 'Total penjualan kamar ÷ kamar terjual' },
      { jp: 'RevPAR', reading: 'れぶぱー', id: 'OCC × ADR = Total penjualan kamar ÷ total kamar tersedia' },
    ],
    quickChecks: [
      {
        id: 'hd15-q1',
        question: 'Hotel berkapasitas 50 kamar menjual 40 kamar malam ini dengan total penjualan kamar ¥480.000. Berapakah RevPAR hotel tersebut?',
        options: ['¥8.000', '¥9.600', '¥12.000', '¥10.000'],
        correctIndex: 1,
        explanation:
          'RevPAR = Total Penjualan Kamar ÷ Total Kamar Tersedia = ¥480.000 ÷ 50 = ¥9.600 (atau OCC 80% × ADR ¥12.000 = ¥9.600).',
      },
      {
        id: 'hd15-q2',
        question: 'Anda menerima telepon reservasi, namun PIC yang memahami paket khusus sedang rapat 30 menit. Apa langkah terbaik?',
        options: [
          'Minta tamu menunggu hold selama 30 menit sampai rapat selesai',
          'Matikan telepon agar tidak mengganggu rapat',
          'Minta maaf karena PIC absen, sampaikan jam ia bisa dihubungi, tanyakan apakah perlu ditelepon balik, dan catat kontak serta keperluannya secara ringkas',
          'Jawab sembarang harga agar cepat selesai',
        ],
        correctIndex: 2,
        explanation:
          'Jangan pernah membiarkan tamu hold terlalu lama; sampaikan alasan ketidakhadiran & jam tersedia PIC, tawarkan telepon balik, dan catat kontak + keperluan.',
      },
    ],
  },

  {
    id: 'hotel-day-16',
    dayNumber: 16,
    moduleId: 'theory-practice',
    moduleLabel: 'Latihan Soal Teori dan Praktik',
    dayRangeLabel: 'Hari 15–17 · Teori & Praktik',
    title: 'Hari 16: Latihan Teori & Praktik II — Pelayanan, Komplain & Aksesibilitas',
    jpTitle: '実戦演習②：接客・クレーム・バリアフリー実務',
    estimatedMinutes: 50,
    summary:
      'Memecahkan studi kasus layanan tamu disabilitas, situasi telepon & room service, perselisihan tamu, barang hilang, dan tata cara pelaporan berjenjang.',
    recommendedTestId: 'tryout-hotel-practice',
    sections: [
      {
        title: '1. Skenario Lapangan Customer Service & Penanganan Masalah',
        jpTitle: '接客現場の判断基準',
        levelTag: 'SSW 1 & 2',
        summary:
          'Bedakan tindakan cepat di tempat dengan tindakan yang wajib dieskalasikan ke atasan atau otoritas.',
        keyPoints: [
          'Kursi roda → samakan tinggi mata saat berbicara; Tunanetra → sapa dari depan; Tunarungu → siapkan kertas/pena (筆談) atau bahasa isyarat; Tongkat → tawarkan kursi dekat pintu masuk restoran.',
          'Komplain tamu marah karena salah input kamar → ① Minta maaf (最敬礼 45°), ② Dengarkan kronologi dengan sabar, ③ Lapor penanggung jawab segera.',
          'Kasus kriminal/pencurian dompet → bantu cari dahulu, bila ada indikasi pencurian hubungi polisi. Kasus cedera berat → segera panggil ambulans 119.',
        ],
      },
    ],
    glossary: [
      { jp: '筆談', reading: 'ひつだん', id: 'Komunikasi lewat tulisan bagi tamu gangguan pendengaran' },
      { jp: '目線の高さ', reading: 'めせんのたかさ', id: 'Ketinggian pandangan mata (sejajarkan saat melayani tamu kursi roda)' },
      { jp: '責任者への報告', reading: 'せきにんしゃへの ほうこく', id: 'Pelaporan wajib ke atasan saat terjadi komplain' },
    ],
    quickChecks: [
      {
        id: 'hd16-q1',
        question: 'Dua kelompok tamu berselisih suara keras di koridor lantai 3 malam hari. Sebagai penanggung jawab jaga, apa sikap awal yang benar?',
        options: [
          'Langsung mengusir kedua kelompok keluar hotel malam itu juga',
          'Memarahi tamu yang suaranya lebih keras tanpa bertanya',
          'Mendengarkan keterangan kedua belah pihak dengan tenang dan objektif, lalu mengambil keputusan yang tepat',
          'Mengabaikannya karena takut terlibat',
        ],
        correctIndex: 2,
        explanation:
          'Sesuai kasus ke-2 SSW 2: saat terjadi perselisihan antartamu, dengarkan cerita kedua belah pihak secara tenang (冷静に聞く) lalu ambil keputusan tepat.',
      },
      {
        id: 'hd16-q2',
        question: 'Saat memandu tamu memakai peta di meja front office, bagaimanakah gesture tangan yang benar?',
        options: [
          'Menunjuk langsung lokasi dengan satu jari telunjuk lurus',
          'Telapak tangan menghadap ke atas dengan 4 jari dirapatkan untuk mengarahkan',
          'Menunjuk dengan bolpoin tanpa menyentuh peta',
          'Melipat peta dan memberikannya sambil menunduk 45°',
        ],
        correctIndex: 1,
        explanation:
          'Gesture standar di Jepang adalah mengarahkan dengan telapak tangan menghadap ke atas dan 4 jari dirapatkan (手のひらを上に向け4本の指をそろえる).',
      },
    ],
  },

  {
    id: 'hotel-day-17',
    dayNumber: 17,
    moduleId: 'theory-practice',
    moduleLabel: 'Latihan Soal Teori dan Praktik',
    dayRangeLabel: 'Hari 15–17 · Teori & Praktik',
    title: 'Hari 17: Latihan Teori & Praktik III — Restoran, Alergi, FL% & Keselamatan',
    jpTitle: '実戦演習③：レストラン・アレルギー・衛生・防災実務',
    estimatedMinutes: 55,
    summary:
      'Latihan kasus praktik penyajian meja, penanganan tamu Halal/Vegan/Alergi gandum, hitung FL%, serta respons kebakaran, gempa, demam staf, dan disinfeksi Norovirus.',
    recommendedTestId: 'tryout-hotel-practice',
    sections: [
      {
        title: '1. Cek Silang Praktik Restoran & Safety-Hygiene',
        jpTitle: '飲食サービスと安全衛生の連動チェック',
        levelTag: 'SSW 1 & 2',
        summary:
          'Menyatukan standar ruang makan dan prosedur keselamatan gedung sebelum masuk fase simulasi ujian.',
        keyPoints: [
          'Menu alergi gandum (小麦): waspadai kecap asin (しょう油), mie, tepung roti, tempura, gyoza; konfirmasi dengan dapur sebelum menyajikan.',
          'Tamu Muslim (Halal) vs Vegan: telur & susu halal asal bebas babi & alkohol (daging non-babi butuh sertifikat Halal); Vegan menolak seluruh produk hewani termasuk telur, susu, keju, madu/kaldu ikan.',
          'Keamanan gedung & staf: suhu kulkas 2–5°C, jangan cairkan daging di suhu ruang, demam ≥37,5°C dilarang masuk kerja, muntahan wajib pakai sarung tangan + masker + Natrium Hipoklorit.',
        ],
      },
    ],
    glossary: [
      { jp: 'アナフィラキシーショック', reading: 'あなふぃらきしーしょっく', id: 'Reaksi alergi berat mengancam nyawa (sesak napas, dll.)' },
      { jp: '室温解凍の禁止', reading: 'しつおんかいとうの きんし', id: 'Larangan mencairkan makanan beku di suhu ruang' },
      { jp: '屋内消火設備', reading: 'おくないしょうかせつび', id: 'Hidran dalam gedung (dipakai jika api sudah capai langit-langit)' },
    ],
    quickChecks: [
      {
        id: 'hd17-q1',
        question: 'Seorang tamu alergi gandum (小麦) memesan ikan bakar dengan kecap asin (しょう油) dan sayur rebus. Bagaimana tanggapan Anda?',
        options: [
          'Aman disajikan karena hanya ikan dan kedelai, tidak ada roti',
          'Wajib cek komposisi & koordinasi dengan dapur karena kecap asin (しょう油) umumnya mengandung gandum (小麦)',
          'Langsung sajikan sedikit saja agar tidak ketahuan',
          'Sarankan tamu makan dengan tangan saja',
        ],
        correctIndex: 1,
        explanation:
          'Kecap asin Jepang (しょう油), miso, saus, dan dressing merupakan contoh produk yang mengandung gandum dan tercantum khusus dalam teks SSW 2.',
      },
      {
        id: 'hd17-q2',
        question: 'Pagi hari sebelum berangkat shift pagi di dapur hotel, suhu badan Anda 37,8°C dan tenggorokan nyeri, namun hari ini sedang akhir pekan yang ramai. Apa tindakan wajib?',
        options: [
          'Minum obat penurun panas lalu diam-diam masuk kerja agar tidak merepotkan teman',
          'Segera lapor atasan mengenai kondisi sakit tersebut dan mengambil cuti/istirahat tanpa memaksakan bekerja',
          'Masuk kerja tetapi hanya mencuci piring saja',
          'Datang terlambat 2 jam tanpa kabar',
        ],
        correctIndex: 1,
        explanation:
          'Demam 37,5°C ke atas, sakit tenggorokan, batuk, diare, atau sakit perut wajib dilaporkan ke atasan/rekan tanpa memutuskan sendiri untuk tetap bekerja.',
      },
    ],
  },

  // =========================================================================
  // HARI 18-21: SIMULASI UJIAN
  // =========================================================================
  {
    id: 'hotel-day-18',
    dayNumber: 18,
    moduleId: 'exam-simulation',
    moduleLabel: 'Simulasi Ujian',
    dayRangeLabel: 'Hari 18–21 · Simulasi Ujian',
    title: 'Hari 18: Review Akhir SSW 1 Dasar (Bab 1–5) & Strategi Jawab Cepat',
    jpTitle: '特定技能1号 試験直前総まとめ',
    estimatedMinutes: 45,
    summary:
      'Menyegarkan kembali seluruh materi inti Tokutei Ginou 1 (5 bab) beserta pola soal jebakan yang sering keluar sebelum mengerjakan Simulasi Ujian 1.',
    recommendedTestId: 'tryout-hotel-sim-1',
    sections: [
      {
        title: '1. Peta Kunci Jawaban Cepat Tokutei Ginou 1',
        jpTitle: '特定技能1号 試験チェックポイント',
        levelTag: 'SSW 1',
        summary:
          'Tinjau ulang poin-poin paling sering keluar dari Front Office, Planning/Promotion, Customer Service, Restaurant Service, dan Safety/Hygiene.',
        keyPoints: [
          'Front Office: 空室/満室, 6 data reservasi cegah ノーショー, paspor WNA wajib fotokopi, ketuk+izin 「入ってください」, 館内利用, budaya no-tip.',
          'Planning & Promotion: 1泊2食 vs B&B, OTA vs Direct Booking, OCC/ADR/RevPAR, Website + SEO + SNS + 口コミ.',
          'Customer Service: 8 salam tamu & 4 salam staf, ojigi 15°/30°/45°, 3 keigo, kiri depan 2–3 langkah, peta 4 jari telapak atas, kunci 2 tangan, telepon tamu tutup duluan, komplain 3 langkah.',
          'Restaurant & Safety: Barat kiri makanan/kanan minuman, pegang bawah 1/2 gelas, 一汁三菜 (nasi kiri/sup kanan), Kaiseki 9 urutan, Youshoku 6 urutan & ハの字/kanan bawah, alergi, 2–5°C, gempa tanpa lift, 119.',
        ],
      },
    ],
    glossary: [
      { jp: '特定技能1号評価試験', reading: 'とくていぎのう いちごう ひょうかしけん', id: 'Ujian Evaluasi Kemampuan Khusus Tingkat 1 (Bidang Perhotelan)' },
      { jp: '合格ライン', reading: 'ごうかくらいん', id: 'Ambang batas kelulusan ujian' },
    ],
    quickChecks: [
      {
        id: 'hd18-q1',
        question: 'Apa urutan tiga langkah wajib saat menghadapi tamu yang menyampaikan komplain?',
        options: [
          'Menjelaskan aturan hotel → meminta bayaran → melapor polisi',
          'Meminta maaf atas ketidaknyamanan → mengonfirmasi penyebab keluhan dengan saksama → melapor kepada penanggung jawab',
          'Menghubungi staf dapur → menyalahkan sistem reservasi → diam saja',
          'Membuat kuitansi baru → memberi kartu nama → membungkuk 15°',
        ],
        correctIndex: 1,
        explanation:
          '3 langkah baku penanganan komplain: ① Minta maaf membuat tidak nyaman, ② Konfirmasi penyebab dengan cermat, ③ Lapor ke penanggung jawab.',
      },
    ],
  },

  {
    id: 'hotel-day-19',
    dayNumber: 19,
    moduleId: 'exam-simulation',
    moduleLabel: 'Simulasi Ujian',
    dayRangeLabel: 'Hari 18–21 · Simulasi Ujian',
    title: 'Hari 19: Simulasi Ujian SSW Perhotelan 1 (36 Soal Prometric) & Bedah Kesalahan',
    jpTitle: '特定技能1号 模擬試験・弱点分析',
    estimatedMinutes: 60,
    summary:
      'Kerjakan paket Simulasi Ujian SSW Perhotelan 1 (36 soal Prometric: 30 学科/Teori + 6 実技/Praktik, 3 opsi, 60 menit) di tab Tryout, lalu bedah soal yang salah agar tiap bagian tembus ≥ 65%.',
    recommendedTestId: 'tryout-hotel-sim-1',
    sections: [
      {
        title: '1. Panduan Simulasi 1 & Analisis Kesalahan',
        jpTitle: '模擬試験1 受験と誤答分析',
        levelTag: 'SSW 1',
        summary:
          'Gunakan tombol "Mulai Simulasi SSW 1 (36 Soal)" untuk mengerjakan 36 soal terstruktur Prometric di tab Tryout dan lihat rincian skor 学科試験 vs 実技試験.',
        keyPoints: [
          'Target kelulusan resmi Prometric: minimal 65% di 学科試験 (min. 20/30 soal teori) DAN minimal 65% di 実技試験 (min. 4/6 soal praktik/visual) dalam batas waktu 60 menit.',
          'Setelah selesai, klik "Bedah Soal Salah" di halaman hasil Tryout untuk meninjau tiap pembahasan dan mencatat istilah Jepang yang masih tertukar.',
          'Ulangi tes materi per bab jika ada topik dengan akurasi di bawah 75%.',
        ],
      },
    ],
    glossary: [
      { jp: '誤答分析', reading: 'ごとうぶんせき', id: 'Analisis kesalahan soal untuk menutup kelemahan per bab' },
    ],
    quickChecks: [
      {
        id: 'hd19-q1',
        question: 'Setelah menyelesaikan Simulasi Ujian 1, langkah terbaik jika akurasi di satu topik baru 60% adalah...',
        options: [
          'Mengabaikannya dan langsung tidur',
          'Membedah setiap soal salah lewat pembahasan dan mengulang tes materi khusus bab tersebut',
          'Menghapus riwayat belajar',
          'Hanya menghafal huruf abjad pilihan A/B/C/D',
        ],
        correctIndex: 1,
        explanation:
          'Kualitas analisis kesalahan jauh lebih penting daripada sekadar banyak-banyakan soal tanpa review.',
      },
    ],
  },

  {
    id: 'hotel-day-20',
    dayNumber: 20,
    moduleId: 'exam-simulation',
    moduleLabel: 'Simulasi Ujian',
    dayRangeLabel: 'Hari 18–21 · Simulasi Ujian',
    title: 'Hari 20: Review SSW 2 Manajemen, Hukum & Simulasi Ujian SSW Perhotelan 2',
    jpTitle: '特定技能2号 模擬試験・マネジメント総点検',
    estimatedMinutes: 60,
    summary:
      'Pendalaman aspek hukum & manajemen SSW 2 (旅館業法, 旅行業法, KPI, イールドマネジメント, 6–15 paket web, Halal/Vegan/8 alergen, FL%/ABC, 6 kasus komplain, 2方向避難, 2x latihan/thn, 37,5°C, Norovirus) serta Simulasi Ujian 2.',
    recommendedTestId: 'tryout-hotel-sim-2',
    sections: [
      {
        title: '1. Daftar Pengecekan Spesifik Ujian Tingkat 2 (特定技能2号)',
        jpTitle: '2号特有のチェックリスト',
        levelTag: 'SSW 2',
        summary:
          'Poin-poin penting yang hanya atau lebih dalam diuji pada SSW 2 (sebagai calon manajer/pemimpin tim operasional hotel).',
        keyPoints: [
          'Hukum: Izin Gubernur/Hokenjo & 3 klasifikasi 旅館業法; larangan paket+transportasi tanpa izin 旅行業法; salinan paspor WNA & fungsi 宿泊者名簿 cegah wabah/terorisme; izin tamu sebelum beri nomor kamar ke orang luar; penyimpanan & lapor polisi 遺失物.',
          'Manajemen & Pemasaran: Overbooking vs Double Booking, Yield Management, paket website efektif 6–15 buah, privasi data tidak disalin untuk DM rumah, 8 alergen wajib (termasuk くるみ), FL% ≤60%, Food Cost ~30%, ABC Analysis, laporan bawahan cek 「結果」 dulu.',
          'Keselamatan & Higiene SSW 2: 2方向避難, latihan 2x/thn, detektor 24 jam, tolak 盲導犬 dilarang, APAR batas sebelum api kena langit-langit, demam ≥37,5°C, muntahan pakai masker + sarung tangan + 次亜塩素酸ナトリウム, 3 prinsip keracunan makanan, kulkas 2–5°C, klorin onsen, Universal Design.',
        ],
      },
    ],
    glossary: [
      { jp: '特定技能2号評価試験', reading: 'とくていぎのう にごう ひょうかしけん', id: 'Ujian Evaluasi Kemampuan Khusus Tingkat 2 (Manajemen & Operasional Lanjutan)' },
      { jp: 'イールドマネジメント', reading: 'いーるどまねじめんと', id: 'Strategi optimasi tarif & alokasi kamar berdasarkan data historis permintaan' },
    ],
    quickChecks: [
      {
        id: 'hd20-q1',
        question: 'Manakah angka standar yang BENAR menurut buku teks SSW 2?',
        options: [
          'Latihan kebakaran 1x/thn · Paket web 2–3 · Kulkas 8–10°C · Demam 38,5°C · FL% <=80%',
          'Latihan kebakaran min. 2x/thn · Paket web 6–15 · Kulkas 2–5°C · Demam >=37,5°C · FL% <=60%',
          'Latihan kebakaran 4x/thn · Paket web 20–30 · Kulkas 0°C · Demam >=36,5°C · FL% <=40%',
          'Latihan kebakaran min. 2x/thn · Paket web 1 · Kulkas 10°C · Demam >=39°C · FL% <=90%',
        ],
        correctIndex: 1,
        explanation:
          'Semua angka kunci SSW 2 tersebut akurat: latihan 消防訓練 ≥2x/thn, paket website efektif 6–15, suhu kulkas 2–5°C, ambang demam staf ≥37,5°C, dan FL% ≤60%.',
      },
    ],
  },

  {
    id: 'hotel-day-21',
    dayNumber: 21,
    moduleId: 'exam-simulation',
    moduleLabel: 'Simulasi Ujian',
    dayRangeLabel: 'Hari 18–21 · Simulasi Ujian',
    title: 'Hari 21: Evaluasi Final, Tes Ulang Area Lemah & Kesiapan Hari-H Ujian',
    jpTitle: '最終評価・苦手克服・試験本番への最終確認',
    estimatedMinutes: 60,
    summary:
      'Menutup program 21 hari dengan menuntaskan Simulasi Ujian 2 (70 soal Prometric: 50 Teori + 20 Praktik, lulus ≥ 65% per bagian), memverifikasi akurasi tiap bab ≥ 80%, dan mengulas kembali seluruh daftar istilah Jepang perhotelan.',
    recommendedTestId: 'tryout-hotel-sim-2',
    sections: [
      {
        title: '1. Kalibrasi Akhir Menuju Hari Ujian',
        jpTitle: '合格に向けた最終チェック',
        levelTag: 'SSW 1 & 2',
        summary:
          'Pastikan seluruh 5 tes materi bab, paket Latihan Teori & Praktik, serta Simulasi Ujian 1 (36 soal) & 2 (70 soal) telah mencapai target lulus Prometric.',
        keyPoints: [
          'Pastikan akurasi di seluruh 5 Tes Materi (Front Office, Planning & Promotion, Customer Service, Restaurant Service, Safety & Hygiene) masing-masing ≥ 80%, dan kelulusan Prometric (≥ 65% di 学科試験 maupun 実技試験) tercapai pada kedua simulasi.',
          'Kerjakan ulang Simulasi Ujian 1 (36 soal, 3 opsi) dan Simulasi Ujian 2 (70 soal, 4 opsi) di tab Tryout untuk memantapkan kecepatan membaca kanji/katakana istilah perhotelan.',
          'Gunakan fitur tombol audio Jepang pada setiap istilah di 21 hari materi ini untuk melatih pengenalan lisan istilah seperti 宿帳, 館内利用, 会釈, 懐石料理, 食物アレルギー, dan 消防訓練.',
        ],
      },
    ],
    glossary: [
      { jp: '総合復習', reading: 'そうごうふくしゅう', id: 'Ulasan komprehensif lintas seluruh materi ujian' },
    ],
    quickChecks: [
      {
        id: 'hd21-q1',
        question: 'Jika tamu di hotel mengalami keracunan alergi berat (アナフィラキシーショック) atau cedera serius, nomor darurat Jepang yang wajib dihubungi untuk ambulans/damkar adalah...',
        options: ['110', '118', '119', '177'],
        correctIndex: 2,
        explanation:
          '119 adalah nomor pemadam kebakaran & ambulans di Jepang (消防署/救急車), sedangkan 110 adalah kepolisian (untuk tindak pencurian/kriminal).',
      },
    ],
  },
];

export const HOTEL_21_DAYS: HotelStudyDay[] = RAW_HOTEL_21_DAYS.map((day) => ({
  ...day,
  estimatedMinutes: 180,
  glossary: HOTEL_DAILY_VOCAB[day.id] ?? day.glossary,
}));
