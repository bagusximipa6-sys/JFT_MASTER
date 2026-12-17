import { TryoutQuestion } from '../types/study';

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
// 4. TES MATERI RESTAURANT SERVICE (HARI 9-11) — 20 SOAL
// ============================================================================
export const TRYOUT_HOTEL_REST_QUESTIONS: TryoutQuestion[] = [
  q(
    'hotel-rest-01',
    'Bab 04 · Gerakan Dasar & Ekspresi Wajah',
    'Pilih poin penting ekspresi senyum di restoran menurut buku teks.',
    'レストランで良い笑顔をつくる時に意識すべきポイントとして正しいものはどれですか。',
    'Dua gerakan wajah apa yang harus diperhatikan untuk membuat senyum ramah di restoran?',
    [
      ['「口の両端をあげる」と「目じりをさげる」', 'くちのりょうはしをあげる・めじりをさげる', 'Mengangkat kedua sudut bibir dan menurunkan sudut luar mata'],
      ['「口を真一文字に結ぶ」と「眉間にしわを寄せる」', 'くちをむすぶ・みけんにしわをよせる', 'Mengatupkan bibir rapat dan mengerutkan dahi'],
      ['「視線を下に向ける」と「無表情を保つ」', 'しせんをしたにむける', 'Menundukkan pandangan dan tanpa ekspresi'],
      ['「歯を食いしばる」と「早口で話す」', 'はやぐちではなす', 'Berbicara tergesa-gesa'],
    ],
    0,
    'Bab 04 bagian 1 (サービスの基本動作): untuk membuat senyum hangat dan ramah, sadari 「口の両端をあげる」 (mengangkat sudut bibir) dan 「目じりをさげる」 (menurunkan sudut mata). Selain itu sapa aktif saat melihat tamu (自分から積極的にあいさつする).',
    'Senyum = sudut bibir naik + sudut mata turun + salam aktif saat melihat tamu.'
  ),
  q(
    'hotel-rest-02',
    'Bab 04 · Pakaian & Kebersihan Diri',
    'Pilih pernyataan yang SALAH mengenai 9 aturan penampilan staf restoran.',
    'レストランスタッフの服装・身だしなみルールとして、誤っているものはどれですか。',
    'Manakah yang SALAH di antara aturan kebersihan & penampilan staf restoran?',
    [
      ['髪が長い場合はヘアネットやヘアバンドで顔や食品に触れないようにする', 'へあねっとやへあばんどをしようする', 'Rambut panjang diikat memakai hairnet/hairband agar tidak menyentuh makanan'],
      ['ネイルアートや派手なマニキュアは避け、つめは短く整える', 'ねいるあーとはさけ、つめはみじかくする', 'Hindari nail art/kuteks mencolok; kuku dipotong pendek dan bersih'],
      ['制服のボタンはすべてとめ、しわや汚れがないように着用する', 'せいふくのぼたんはすべてとめる', 'Seragam rapi bersih, semua kancing dikancingkan'],
      ['香りが強い香水をつけて清潔感を演出する', 'かおりがつよいこうすいをつける', 'Memakai parfum beraroma kuat untuk menunjukkan kesegaran'],
    ],
    3,
    'Parfum beraroma kuat dilarang keras di restoran dan perhotelan karena mengganggu aroma hidangan tamu. Jam tangan mewah dan aksesori juga dilarang (原則的に身につけない).',
    'Dilarang parfum menyengat, nail art, perhiasan/jam mencolok, dan kancing terbuka!'
  ),
  q(
    'hotel-rest-03',
    'Bab 04 · Penyajian Makanan & Minuman',
    'Pilih aturan pegang piring, arah penyajian Barat, dan cara pegang gelas.',
    'レストランでの料理・ドリンクの提供方法として正しいものはどれですか。',
    'Manakah kombinasi aturan penyajian hidangan dan minuman yang tepat?',
    [
      ['親指が料理につかないように皿を持ち、洋食は料理を左側から・飲み物を右側から提供し、グラスは半分より下を持つ', 'おやゆびをつけない・りょうりはひだり・のみものはみぎ・ぐらすははんぶんよりした', 'Jempol tak menyentuh makanan; hidangan Barat dari kiri, minuman dari kanan; pegang gelas di bawah separuh bagian'],
      ['料理は必ず右側から、飲み物は左側から提供し、グラスの飲み口付近を持つ', 'りょうりはみぎ・のみものはひだり・のみくちをもつ', 'Hidangan dari kanan, minuman dari kiri, pegang bagian bibir gelas'],
      ['お皿の真ん中に親指を乗せて固定し、音を立ててテーブルに置く', 'おやゆびをさらのうえにおく', 'Meletakkan jempol di permukaan dalam piring dan membunyikan meja'],
      ['料理の正面をお客様と反対側に向けて置く', 'しょうめんをはんたいがわにむける', 'Menaruh sisi utama hidangan membelakangi tamu'],
    ],
    0,
    'Bab 04 bagian 3: (1) Jangan sampai ibu jari menyentuh makanan atau meninggalkan sidik jari di piring; (2) Sisi depan hidangan menghadap tamu; (3) Pada hidangan Barat, makanan disajikan dari sisi KIRI dan minuman dari sisi KANAN; (4) Pegang gelas di bagian BAWAH separuh badan gelas (半分よりも下) dan taruh tanpa suara.',
    'Yōshoku: Makanan dari KIRI, Minuman dari KANAN; Gelas pegang bagian bawah 1/2.'
  ),
  q(
    'hotel-rest-04',
    'Bab 04 · Nihonshu & Wine (SSW 2)',
    'Pilih bahan baku utama Nihonshu serta 3 suhu penyajiannya.',
    '日本酒（清酒）の主な原料と、温度による3つの飲み方の正しい組み合わせはどれですか。',
    'Apa bahan baku utama Nihonshu (Seishu) dan 3 cara penyajian berdasar suhunya?',
    [
      ['米・麹・水 ／ 冷酒（つめたい）・常温（ふつう）・燗酒（あたたかい）', 'こめ・こうじ・みず ／ れいしゅ・じょうおん・かんしゅ', 'Beras (Sakemai), Koji, Air / Reishu (dingin), Jōon (suhu ruang), Kanzake (hangat)'],
      ['ぶどう・砂糖 ／ 赤・白・ロゼ', 'ぶどう・さとう', 'Anggur dan gula'],
      ['大麦・ホップ ／ 生ビール・瓶ビール', 'おおむぎ・ほっぷ', 'Barley dan hop'],
      ['大豆・塩 ／ 生酒のみ', 'だいず・しお', 'Kedelai dan garam'],
    ],
    0,
    'SSW 2 Bab 04 hal. 48: 日本酒 berbahan dasar 米 (khususnya 酒米), 麹 (Kōji), dan 水; disajikan dalam 3 suhu: 冷酒 (dingin), 常温 (suhu ruang), dan 燗酒 (hangat).',
    '3 suhu Nihonshu: 冷酒 (dingin), 常温 (normal), 燗酒 (hangat).'
  ),
  q(
    'hotel-rest-05',
    'Bab 04 · Tata Letak Washoku (一汁三菜)',
    'Pilih posisi mangkuk nasi, sup, lauk pendamping, dan lauk utama pada Washoku.',
    '和食の基本である「一汁三菜」の一般的な配膳位置として正しいものはどれですか。',
    'Bagaimana posisi peletakan standar "Ichijū Sansai" (一汁三菜) dilihat dari sisi tamu yang duduk?',
    [
      ['手前左側にご飯、手前右側に汁、左奥に副菜、右奥に主菜', 'ひだりがわにごはん、みぎがわにしる、ひだりおくにふくさい、みぎおくにしゅさい', 'Kiri depan: Nasi; Kanan depan: Sup (Miso); Kiri belakang: Lauk pendamping (Fukusai); Kanan belakang: Lauk utama (Shusai)'],
      ['左側に汁、右側にご飯、右奥に副菜、左奥に主菜', 'ひだりにしる、みぎにごはん', 'Kiri: Sup; Kanan: Nasi'],
      ['すべて一直線に並べて手前から出す', 'いっちょくせんにならべる', 'Dijejer satu garis lurus'],
      ['ご飯を中央奥、主菜を手前中央に置く', 'ごはんをちゅうおうおく', 'Nasi di tengah belakang'],
    ],
    0,
    'Ilustrasi dan teks hal. 40 (SSW 2 hal. 49): 一汁三菜 = 1 sup + 3 lauk. Posisi standar Jepang: Nasi di Kiri depan, Sup di Kanan depan, Fukusai di Kiri belakang, Shusai di Kanan belakang. Mengutamakan 旬の食材 (bahan musiman) dan 地産地消 (bahan produksi lokal).',
    'Ingat posisi Washoku: Kiri Nasi — Kanan Sup!'
  ),
  q(
    'hotel-rest-06',
    'Bab 04 · Urutan Kaiseki Ryōri (懐石料理)',
    'Pilih urutan hidangan ke-1 sampai ke-3 dan ke-9 (penutup) dalam Kaiseki Ryōri.',
    '旅館の懐石料理（9品構成）において、最初に出される3品目までの順序と、最後の9品目の組み合わせはどれですか。',
    'Dalam sajian 9 urutan Kaiseki Ryōri khas Ryokan, manakah urutan 3 hidangan pembuka dan hidangan ke-9 penutup yang tepat?',
    [
      ['①前菜 → ②椀盛 → ③お造り … ⑨水菓子', 'ぜんさい → わんもり → おつくり … みずがし', '①Zensai (pembuka) → ②Wanmori (sup berwadah) → ③Otsukuri (sashimi) … ⑨Mizugashi (buah/penutup)'],
      ['①ごはん・香の物 → ②揚物 → ③お造り … ⑨前菜', 'ごはん → あげもの → おつくり', 'Nasi di awal dan pembuka di akhir'],
      ['①オードブル → ②スープ → ③魚料理 … ⑨コーヒー', 'おーどぶる → すーぷ', 'Urutan makanan Barat'],
      ['①酢の物 → ②水菓子 → ③焼き物 … ⑨椀盛', 'すのもの → みずがし', 'Acak tidak berurutan'],
    ],
    0,
    'Urutan 9 tahap Kaiseki sesuai buku teks: ①前菜 → ②椀盛 → ③お造り → ④焼き物 → ⑤煮物 → ⑥揚物 → ⑦酢の物 → ⑧ごはん、香の物 → ⑨水菓子 (buah penutup).',
    'Kaiseki (9 tahap): Pembuka → Sup Wanmori → Sashimi → Bakar → Rebus → Goreng → Asam → Nasi+Acar → Buah.'
  ),
  q(
    'hotel-rest-07',
    'Bab 04 · Tata Meja & Etika Youshoku (洋食)',
    'Pilih aturan peletakan pisau/garpu dan posisi selesai makan dalam hidangan Barat.',
    '洋食のコース料理とカトラリーのマナーについて、正しいものはどれですか。',
    'Manakah aturan peralatan makan (Cutlery) dan posisi selesai makan pada hidangan Barat (洋食)?',
    [
      ['外側から順番に使用し、食事中はプレートの上に「ハ」の字、食事終了後は揃えて右下に置く', 'そとがわからじゅんばんにしようし、しょくじちゅうはハのじ、しゅうりょうごはみぎしたにそろえておく', 'Pakai dari luar ke dalam; selama makan letakkan huruf 「ハ」 (terbalik V); selesai makan rapatkan sejajar di kanan bawah piring'],
      ['内側から順番に使用し、食事終了後はクロス（「×」）にして左上に置く', 'うちがわからじゅんばんにしようする', 'Pakai dari dalam ke luar dan silangkan saat selesai'],
      ['ナイフを左手、フォークを右手に持つのが基本である', 'ないふをひだりて、ふぉーくをみぎて', 'Pisau di tangan kiri, garpu di tangan kanan'],
      ['バターは直接お皿から手でちぎってパンにのせる', 'てでちぎる', 'Memakai tangan untuk mengoles mentega'],
    ],
    0,
    'Bab 04 hal. 41 (SSW 2 hal. 51): Urutan Barat ①オードブル ②スープ ③魚料理 ④肉料理 ⑤デザート ⑥コーヒー. Kiri piring = garpu, kanan = pisau/sendok, atas = alat dessert, kiri atas = piring roti. Pakai dari LUAR ke dalam; pisau di kanan, garpu di kiri; istirahat bentuk 「ハ」, selesai sejajar di kanan bawah.',
    'Cutlery Barat: selalu ambil dari sisi PALING LUAR menuju dalam!'
  ),
  q(
    'hotel-rest-08',
    'Bab 04 · Makanan Halal (SSW 2)',
    'Pilih 3 syarat makanan Halal yang tepat sesuai buku teks SSW 2.',
    'ハラール食品（イスラム教徒のお客様向け）の基準として、正しい記述はどれですか。',
    'Manakah pernyataan yang sesuai dengan 3 kriteria makanan Halal dalam buku teks SSW 2?',
    [
      ['豚肉や豚由来原料・飲料用アルコールを使用せず、豚以外の動物原料はハラール認証保有が必要（卵・乳は除く）', 'ぶた・あるこーるふしよう、ぶたいがいどうぶつげんりょうはにんしょうひつよう（たまご・にゅうはのぞく）', 'Tanpa babi/turunannya dan alkohol minuman; bahan hewani lain wajib bersertifikat Halal (kecuali telur & susu)'],
      ['アルコールで加熱消毒すれば豚肉も提供できる', 'かねつすればぶたにくもだせる', 'Boleh menyajikan babi asal dimasak dengan alkohol'],
      ['鶏肉や牛肉は日本のスーパーで買ったものであれば認証不要', 'にんしょうふよう', 'Ayam dan sapi dari supermarket biasa tidak perlu sertifikat'],
      ['卵と牛乳も必ずハラール認証書がなければ禁止される', 'たまごとぎゅうにゅうもきんし', 'Telur dan susu tidak boleh sama sekali'],
    ],
    0,
    'SSW 2 hal. 52 merinci tepat 3 kriteria Halal: (1) Bebas daging babi & bahan turunan babi; (2) Bebas alkohol minuman (酒全般); (3) Bahan hewani selain babi wajib memiliki sertifikat Halal (telur dan susu dikecualikan/tidak perlu sertifikat khusus).',
    'Syarat Halal (SSW 2): No pork, no alcohol, bahan hewani lain bersertifikat Halal (kecuali telur/susu).'
  ),
  q(
    'hotel-rest-09',
    'Bab 04 · Vegetarian vs Vegan (SSW 2)',
    'Pilih perbedaan utama antara Vegetarian dan Vegan (完全菜食主義者).',
    '「ベジタリアン」と「ヴィーガン（完全菜食主義者）」の最も重要な違いは何ですか。',
    'Apa perbedaan paling mendasar antara Vegetarian dan Vegan menurut SSW 2?',
    [
      ['ヴィーガンは肉・魚だけでなく、卵製品・乳製品を含めた一切の動物性食品を口にしない', 'ゔぃーがんはたまごせいひんやにゅうせいひんをふくめいっさいのどうぶつせいしょくひんをくちにしない', 'Vegan menghindari segala produk hewani termasuk produk olahan telur dan susu'],
      ['ヴィーガンは魚と鶏肉だけは毎日食べる', 'さかなととりにくはたべる', 'Vegan memakan ikan dan ayam setiap hari'],
      ['ベジタリアンは肉料理を中心に毎日食べる人である', 'にくをたべるひと', 'Vegetarian adalah orang yang fokus makan daging'],
      ['両者に違いはまったくなく完全に同義語である', 'ちがいはまったくない', 'Tidak ada perbedaan sama sekali'],
    ],
    0,
    'SSW 2 Bab 04 hal. 52: ベジタリアン menghindari daging/ikan dan fokus ke biji-bijian/kacang/sayur, sedangkan ヴィーガン (Vegan = 完全菜食主義者) juga tidak mengonsumsi telur, susu, maupun semua produk turunan hewan.',
    'Vegan = tanpa daging, tanpa ikan, tanpa telur, tanpa susu!'
  ),
  q(
    'hotel-rest-10',
    'Bab 04 · Alergi Makanan (8 Bahan Baku Khusus)',
    'Pilih daftar tepat 8 alergen wajib (特定原材料 8品目) termasuk tambahan terbaru.',
    '食物アレルギーにおける日本の「特定原材料 8 品目」の正しい組み合わせはどれですか。',
    'Manakah kelompok lengkap 8 Bahan Baku Khusus (特定原材料 8品目) penyebab alergi yang tercantum di buku teks?',
    [
      ['卵・牛乳・小麦・そば・落花生・えび・かに・くるみ', 'たまご・ぎゅうにゅう・こむぎ・そば・らっかせい・えび・かに・くるみ', 'Telur, Susu, Gandum, Soba, Kacang tanah, Udang, Kepiting, Kenari (Walnut)'],
      ['卵・豚肉・りんご・みかん・ごま・米・塩・砂糖', 'ぶたにく・りんご・こめ', 'Babi, apel, beras, garam, gula'],
      ['鶏肉・牛肉・バナナ・オレンジ・キウイ・トマト・茶・水', 'とりにく・ばなな', 'Ayam, sapi, pisang, teh'],
      ['米・わかめ・豆腐・お茶・塩・黒胡椒のみ', 'こめ・わかめ・とうふ', 'Beras, rumput laut, tahu'],
    ],
    0,
    'SSW 2 hal. 53 mencatat tepat 8 alergen wajib (特定原材料8品目): 卵 (telur), 牛乳 (susu), 小麦 (gandum), そば (soba), 落花生 (kacang tanah), えび (udang), かに (kepiting), dan くるみ (walnut/kenari). Gejala beratnya disebut アナフィラキシーショック.',
    'Hafalkan 8 alergen wajib: 卵・乳・小麦・そば・落花生・えび・かに・くるみ.'
  ),
  q(
    'hotel-rest-11',
    'Bab 04 · Alergi Gandum & Berbagi Info',
    'Pilih contoh makanan mengandung gandum yang sering tak disadari tamu + prosedur staf.',
    '小麦アレルギーのお客様が注意すべき隠れた小麦食品の例と、アレルギー判明時のスタッフの対応はどれですか。',
    'Mana yang sering mengandung gandum tersembunyi (醤油/ソース/味噌/衣) dan apa yang wajib dilakukan staf saat tahu ada tamu alergi?',
    [
      ['しょう油・ソース・味噌・揚げ物の衣などに注意し、正確な情報を調理場とスタッフ内で共有する', 'しょうゆ・そーす・あげものなどにちゅういし、ちょうりばとすたっふないできょうゆうする', 'Waspadai kecap shoyu, saus, miso, tepung gorengan; wajib bagikan info akurat ke dapur & seluruh staf'],
      ['しょう油は小麦を含まないので確認不要である', 'しょうゆはこむぎをふくまない', 'Shoyu bebas gandum sehingga aman diberikan langsung'],
      ['アレルギーがあっても少しだけなら混ぜて出してよい', 'すこしだけならだしてよい', 'Boleh dicampur sedikit asalkan tidak terlihat'],
      ['ホールスタッフの頭の中だけで覚えて調理場には伝えない', 'ちょうりばにはつたえない', 'Tidak perlu memberi tahu pihak dapur'],
    ],
    0,
    'SSW 2 hal. 53 memberi contoh spesifik 小麦アレルギー: roti, tepung roti, mi (udon/pasta/ramen), bumbu (しょう油, saus, miso, dressing), serta kulit gyoza/harumaki/okonomiyaki/tempura. Wajib konfirmasi saat reservasi & datang, lalu bagikan ke dapur!',
    'Shoyu & tepung tempura mengandung gandum! Selalu bagikan info alergi ke dapur & tim.'
  ),
  q(
    'hotel-rest-12',
    'Bab 04 · Penanganan Higienis & Drip',
    'Pilih cara tepat mencegah keracunan makanan & pengertian ドリップ.',
    'レストランでの安全衛生管理において、肉や魚から出ないように工夫すべき「ドリップ」とは何ですか。',
    'Dalam manajemen keamanan pangan restoran, apa yang dimaksud dengan ドリップ (Drip) yang harus dicegah keluar dari daging atau ikan?',
    [
      ['保存・解凍時に肉や魚から出る赤い液体（雑菌繁殖・劣化の原因）', 'ほぞん・かいとうじににくやさかなからでるあかいえきたい', 'Cairan merah yang keluar dari daging/ikan mentah saat penyimpanan atau pencairan (pemicu bakteri)'],
      ['食後に提供するホットコーヒーの抽出方法', 'ほっとこーひーのちゅうしゅつほうほう', 'Teknik penyeduhan kopi panas'],
      ['テーブルの上を拭くアルコールスプレー', 'あるこーるすぷれー', 'Semprotan alkohol pembersih meja'],
      ['コース料理の最初に出すウェルカムドリンク', 'うぇるかむどりんく', 'Minuman sambutan di awal jamuan'],
    ],
    0,
    'Bab 04 bagian sanitasi: daging/ikan mentah disimpan terpisah di kulkas/freezer dan metode pencairannya diatur agar tidak keluar ドリップ (cairan merah) yang mengurangi mutu dan berisiko kontaminasi silang.',
    'Drip = cairan merah daging/ikan mentah; hindari pencairan suhu ruang.'
  ),
  q(
    'hotel-rest-13',
    'Bab 04 · Pembukaan vs Penutupan Restoran',
    'Pilih tugas yang KHUSUS hanya dilakukan saat Buka (開店準備) atau Tutup (閉店作業).',
    'レストランの「開店準備」と「閉店作業」の比較として、正しいものはどれですか。',
    'Manakah perbedaan tepat antara persiapan buka (開店準備) dan pekerjaan tutup (閉店作業) restoran?',
    [
      ['「調理場との料理内容やゲスト情報の確認」は開店準備、「廃棄物処理」や「カスターの洗浄・補充」は閉店作業に含まれる', 'ちょうりばとのかくにんはかいてんじゅんび、はいきぶつしょりはへいてんさぎょう', 'Konfirmasi menu & info tamu ke dapur dilakukan sebelum buka; pembuangan sampah & cuci/isi ulang caster dilakukan saat tutup'],
      ['どちらも同じなので廃棄物処理は朝だけ行う', 'はいきぶつしょりはあさだけおこなう', 'Sampah hanya dibuang di pagi hari'],
      ['テーブルとイスの消毒ふきあげは年に1回だけ行う', 'ねんに1かいだけおこなう', 'Disinfeksi meja kursi hanya setahun sekali'],
      ['開店前には掃除せず、閉店時だけ掃除する', 'かいてんまえはそうじしない', 'Sebelum buka tidak perlu membersihkan pintu masuk'],
    ],
    0,
    'Sesuai hal. 42–43 (SSW 2 hal. 54): Pembersihan area & disinfeksi meja/kursi dilakukan di KEDUANYA. Sebelum buka menekankan cek table setting & konfirmasi menu + data tamu dengan dapur; saat tutup menekankan isi ulang peralatan, cuci/isi カスターセット, dan 廃棄物処理 (pengolahan limbah).',
    'Keduanya membersihkan & mensterilkan ruangan; Tutup khusus buang sampah & cuci カスターセット.'
  ),
  q(
    'hotel-rest-14',
    'Bab 04 · Manajemen Restoran: Food Cost (SSW 2)',
    'Pilih angka target ideal Rasio Biaya Bahan Baku (食材原価率).',
    'レストランの店舗運営管理において、「食材原価率」は一般的に何％を目標としてコントロールしますか。',
    'Dalam manajemen restoran SSW 2, berapa persen target umum Rasio Biaya Bahan Makanan (食材原価率 / Food Cost)?',
    [
      ['10% 前後', '10ぱーせんとぜんご', 'Sekitar 10%'],
      ['30% を目標とする', '30ぱーせんとをもくひょう', 'Target sekitar 30%'],
      ['60% を目標とする', '60ぱーせんとをもくひょう', 'Target sekitar 60%'],
      ['85% 以上', '85ぱーせんといじょう', 'Di atas 85%'],
    ],
    1,
    'SSW 2 Bab 04 Bagian 8 (店舗運営管理, hal. 55): 食材原価率 (食材費 ÷ 売上高) umumnya ditargetkan sekitar 30%. Sedangkan gabungan FL率 (食材費 + 人件費 ÷ 売上高) dijaga 60% ke bawah (60%以下).',
    'Target ideal SSW 2: Food Cost ≈ 30%; FL率 (Food + Labor) ≤ 60%!'
  ),
  q(
    'hotel-rest-15',
    'Bab 04 · Hitungan FL率 (SSW 2)',
    'Hitung nilai FL率 dan evaluasi apakah memenuhi standar aman ≤ 60%.',
    '月間売上が 5,000,000 円、食材費が 1,400,000 円、人件費が 1,500,000 円のレストランの FL 率は何％ですか。',
    'Sebuah restoran beromzet ¥5.000.000 dengan biaya bahan makanan ¥1.400.000 dan biaya tenaga kerja ¥1.500.000. Berapa FL%-nya?',
    [
      ['28%（適正範囲）', '28ぱーせんと', '28%'],
      ['30%（適正範囲）', '30ぱーせんと', '30%'],
      ['58%（60%以下の適正目安）', '58ぱーせんと（てきせいめやす）', '58% (memenuhi batas aman ≤ 60%)'],
      ['72%（コスト過多）', '72ぱーせんと', '72%'],
    ],
    2,
    'FL率 = (食材費 + 人件費) ÷ 売上高 × 100 = (1.400.000 + 1.500.000) ÷ 5.000.000 × 100 = 2.900.000 ÷ 5.000.000 × 100 = 58%. Karena 58% ≤ 60%, efisiensi biaya restoran sehat.',
    'FL率 = (F + L) ÷ Omzet × 100% — target standar ≤ 60%.'
  ),
  q(
    'hotel-rest-16',
    'Bab 04 · ABC 分析 & F&B コントロール (SSW 2)',
    'Pilih penjelasan yang benar tentang ABC 分析 dan F&B コントロール.',
    'メニューごとに売上や利益率を基にランク分けして管理する分析手法（SSW 2）を何と言いますか。',
    'Metode analisis mengelompokkan peringkat menu berdasarkan penjualan dan rasio profit di restoran disebut?',
    [
      ['ABC 分析（売上分析手法）', 'えーびーしーぶんせき', 'Analisis ABC'],
      ['FL 率分析', 'えふえるりつ', 'Rasio FL'],
      ['HACCP 分析', 'はさっぷ', 'Sistem higiene pangan'],
      ['B&B 方式', 'びーあんどびー', 'Paket kamar + sarapan'],
    ],
    0,
    'SSW 2 hal. 55 membedakan: F&Bコントロール (mengontrol kualitas, harga beli, stok, dan mengurangi food loss), ABC分析 (ranking menu berdasarkan omzet/profit margin), dan FL率.',
    'ABC分析 = ranking profitabilitas tiap menu untuk tingkatkan laba.'
  ),
  q(
    'hotel-rest-17',
    'Bab 04 · Istilah Restoran (シルバー & カスターセット)',
    'Pilih pasangan istilah dan arti yang paling akurat.',
    'レストランの専門用語で、「シルバー」と「カスターセット」の正しい説明の組み合わせはどれですか。',
    'Manakah arti yang benar untuk istilah restoran 「シルバー」 dan 「カスターセット」?',
    [
      ['シルバー：ナイフやフォークなど ／ カスターセット：テーブル上の調味料などのセット', 'しるばー：ないふやふぉーく ／ かすたーせっと：ちょうみりょうのせっと', 'Silver = pisau, garpu, sendok / Caster set = set bumbu meja (garam, merica, shoyu, dll.)'],
      ['シルバー：ワイン専門職 ／ カスターセット：テイクアウト容器', 'そむりえ ／ ていくあうと', 'Silver = ahli wine / Caster set = kotak bawa pulang'],
      ['シルバー：前菜 ／ カスターセット：デザートの皿', 'ぜんさい ／ でざーと', 'Silver = pembuka / Caster set = piring dessert'],
      ['シルバー：食中毒予防 ／ カスターセット：会計領収書', 'しょくちゅうどくよぼう ／ りょうしゅうしょ', 'Silver = pencegahan keracunan / Caster set = kwitansi'],
    ],
    0,
    'Berdasarkan daftar 専門用語 Bab 04: シルバー = peralatan makan logam (pisau, garpu, sendok), sedangkan カスターセット = set wadah bumbu di atas meja yang dibersihkan dan diisi ulang saat tutup restoran.',
    'Silver = cutlery logam; Caster set = bumbu di meja tamu.'
  ),
  q(
    'hotel-rest-18',
    'Bab 04 · Istilah Restoran (ブッフェ vs アラカルト)',
    'Pilih perbedaan antara ブッフェ料理 dan アラカルト.',
    'メニューから個々の料理を選んで注文するスタイルを（　A　）、並んだ多様な料理をお客様が選んで取り分けるスタイルを（　B　）と言います。',
    'Gaya memesan satu per satu dari daftar menu disebut ( A ), sedangkan tamu mengambil sendiri dari banyak hidangan tertata disebut ( B ).',
    [
      ['A：アラカルト ／ B：ブッフェ料理', 'あらかると ／ ぶっふぇりょうり', 'A: À la carte / B: Buffet'],
      ['A：ブッフェ料理 ／ B：テイクアウト', 'ぶっふぇ ／ ていくあうと', 'A: Buffet / B: Takeout'],
      ['A：ウェルカムドリンク ／ B：配膳', 'うぇるかむどりんく ／ はいぜん', 'A: Welcome drink / B: Penyajian'],
      ['A：メインディッシュ ／ B：ソムリエ', 'めいんでぃっしゅ ／ そむりえ', 'A: Main dish / B: Sommelier'],
    ],
    0,
    'アラカルト = memesan menu satuan secara terpisah; ブッフェ料理 = prasmanan beragam yang umum pada sarapan hotel (ホテルの朝食などに多い).',
    'A la carte = pesan satuan; Buffet = ambil sendiri sepuasnya; Takeout = dibawa pulang.'
  ),
  q(
    'hotel-rest-19',
    'Bab 04 · Peran Manajer Restoran (SSW 2)',
    'Pilih peran khusus penanggung jawab (店長・マネージャー) restoran menurut SSW 2.',
    'レストランの責任者（マネージャー・店長）に求められる役割（SSW 2）として正しいものはどれですか。',
    'Menurut SSW 2 Bab 04 halaman 44, tanggung jawab tambahan apa yang dituntut dari seorang Manajer / Kepala Toko Restoran?',
    [
      ['料理・サービス・衛生・クレームの全体統括に加え、従業員教育や顧客管理など指導者・管理者の役割', 'ぜんたいとうかつにくわえ、じゅうぎょういんきょういくやこきゃくかんりなどのしどうしゃのやくわり', 'Pengawasan menyeluruh makanan/layanan/sanitasi/komplain sekaligus pembinaan staf dan manajemen pelanggan'],
      ['自分が担当するテーブルの注文だけを取って他スタッフを見ないこと', 'じぶんのてーぶるだけみること', 'Hanya mengurus meja sendiri tanpa membimbing staf'],
      ['経費管理や営業利益の計算をすべて無視すること', 'けいひかんりをむしすること', 'Mengabaikan biaya operasional dan laba'],
      ['クレームが来たらアルバイトにすべて押し付けること', 'あるばいとにおしつけること', 'Menyerahkan komplain kepada pekerja paruh waktu'],
    ],
    0,
    'SSW 2 Bab 04 hal. 44 & 55 menekankan manajer restoran bertanggung jawab penuh atas operasional, pelatihan staf (従業員教育), manajemen pelanggan (顧客管理), dan pengendalian biaya demi memaksimalkan laba usaha (営業利益の最大化).',
    'Manajer restoran SSW 2 = kontrol kualitas + edukasi tim + kontrol biaya & laba.'
  ),
  q(
    'hotel-rest-20',
    'Bab 04 · Tamu Memerlukan Perhatian (SSW 2)',
    'Pilih cara membantu kursi tamu berkebutuhan khusus dan arti テーブルアサイン.',
    'レストランで事前に予約客のテーブルを割り当てることを何と言い、足の不自由な方の着席を補助する時はどうしますか。',
    'Apa sebutan untuk penentuan meja tamu reservasi sebelumnya, dan bagaimana cara membantu tamu berketerbatasan gerak duduk?',
    [
      ['テーブルアサインと言い、出入り口近くなどの席へ案内し、音を立てないようにゆっくりと椅子を引いて補助する', 'てーぶるあさいん・おとをたてないようにゆっくりといすをひいてほじょする', 'Disebut Table Assign; arahkan ke area dekat pintu/luas dan tarik kursi perlahan tanpa suara'],
      ['チェックアウトと言い、一番奥の狭い席に案内して椅子を素早く押す', 'ちぇっくあうと・いすをすばやくおす', 'Disebut Check-out; arahkan ke pojok sempit'],
      ['オーバーブッキングと言い、立ち食いを勧める', 'たちぐいをすすめる', 'Menawarkan berdiri'],
      ['アラカルトと言い、補助は行わない', 'ほじょはおこなわない', 'Tidak perlu memberi bantuan'],
    ],
    0,
    'SSW 2 Bab 04 hal. 47: テーブルアサイン (Table Assign) = menetapkan meja sesuai kebutuhan tamu (misal kursi dekat pintu keluar-masuk untuk tamu bertongkat/kursi roda). Saat membantu duduk, tarik kursi pelan tanpa suara (音をたてないようにゆっくりと椅子を引く).',
    'Table Assign memperhatikan profil tamu sebelum kedatangan; bantu kursi pelan tanpa suara.'
  ),
];

// ============================================================================
// 5. TES MATERI SAFETY & HYGIENE (HARI 12-13) — 20 SOAL
// ============================================================================
export const TRYOUT_HOTEL_SAFETY_QUESTIONS: TryoutQuestion[] = [
  q(
    'hotel-safe-01',
    'Bab 05 · Manajemen Risiko & 2方向避難 (SSW 2)',
    'Pilih prinsip jalur evakuasi wajib pada hotel SSW 2.',
    '宿泊施設における非常口と非常通路の確保について、SSW 2で求められる重要な確認事項は何ですか。',
    'Apa konsep keselamatan jalur darurat yang wajib selalu dipastikan dan diarahkan oleh staf menurut SSW 2?',
    [
      ['常に２つの方向に避難できる「２方向避難（にほうこうひなん）」が可能か確認すること', 'つねに2つのほうこうにひなんできる「2ほうこうひなん」', 'Memastikan evakuasi selalu dimungkinkan ke 2 arah berbeda (2方向避難)'],
      ['非常口を1か所だけ残し、他はすべて鍵をかけて物置にすること', '1かしょだけのこしてものおきにする', 'Mengunci semua pintu darurat kecuali satu'],
      ['非常通路に予備のリネンカートを並べておくこと', 'ひじょうつうろにりねんかーとをおく', 'Meletakkan troli linen di koridor darurat'],
      ['非常口の位置はフロント責任者だけが知っていればよいこと', 'せきにんしゃだけがしっていればよい', 'Hanya manajer yang boleh tahu lokasi pintu darurat'],
    ],
    0,
    'SSW 2 Bab 05 hal. 59 menegaskan bahwa jalur darurat wajib memungkinkan evakuasi ke dua arah (2方向避難) supaya bila satu sisi terhalang api/asap, tamu tetap bisa menyelamatkan diri melalui sisi lainnya.',
    '2方向避難 = selalu siapkan dan pastikan 2 arah jalur evakuasi bebas hambatan!'
  ),
  q(
    'hotel-safe-02',
    'Bab 05 · Latihan Kebakaran Wajib (SSW 2)',
    'Pilih frekuensi minimum dan 3 komponen latihan kebakaran resmi hotel.',
    '日本の旅館・ホテルが法律により実施しなければならない「消防訓練」の回数と3つの内容は何ですか。',
    'Berapa kali minimal setahun Ryokan/Hotel wajib melaksanakan latihan pemadam kebakaran (消防訓練), dan apa 3 komponennya?',
    [
      ['年に２回以上 ／ 消火訓練・避難訓練・通報訓練', 'ねんに2かいいじょう ／ しょうかくんれん・ひなんくんれん・つうほうくんれん', 'Minimal 2 kali setahun / Latihan Pemadaman, Latihan Evakuasi, Latihan Pelaporan (119)'],
      ['年に１回 ／ 清掃訓練・配膳訓練・会計訓練', 'ねんに1かい', 'Sekali setahun dengan latihan kebersihan'],
      ['5年に１回 ／ 消火訓練のみ', '5ねんに1かい', '5 tahun sekali hanya pemadaman'],
      ['毎月 ／ SNS広報訓練のみ', 'まいつき', 'Setiap bulan hanya latihan SNS'],
    ],
    0,
    'SSW 2 hal. 60: Semua Ryokan dan Hotel wajib menyelenggarakan 消防訓練 minimal 2 kali setahun (年に2回以上), terdiri atas: 消火訓練 (pemadaman), 避難訓練 (evakuasi), dan 通報訓練 (pelaporan darurat).',
    'Wajib hafal untuk ujian: Latihan damkar min. 2x/tahun (消火 + 避難 + 通報).'
  ),
  q(
    'hotel-safe-03',
    'Bab 05 · Pintu Tahan Api & Detektor Kebakaran (SSW 2)',
    'Pilih fungsi 非常ドア dan kewajiban sistem detektor kebakaran.',
    '非常ドア付近に決して物を置いてはいけない理由と、自動火災報知設備の運用ルールはどれですか。',
    'Mengapa barang sama sekali tidak boleh diletakkan dekat pintu darurat/tahan api (非常ドア), dan bagaimana pengawasan detektor kebakaran?',
    [
      ['非常ドアは火災時に延焼を食い止める役割があり、報知設備は全館設置義務・24時間監視・定期メンテナンスが必要', 'えんしょうをくいとめるやくわり・24じかんかんしとていきめんてなんす', 'Pintu darurat berfungsi menahan rambatan api; detektor wajib di seluruh penginapan dengan pengawasan 24 jam & perawatan berkala'],
      ['非常ドアは荷物の一時保管庫であり、報知設備は夜間だけ電源を切る', 'やかんだけでんげんをきる', 'Pintu darurat untuk gudang dan alarm dimatikan malam hari'],
      ['小規模な旅館には自動火災報知設備の設置義務がない', 'せっちぎむがない', 'Ryokan kecil bebas kewajiban alarm kebakaran'],
      ['点検は火災が起きた後に行えばよい', 'かさいのあとにおこなう', 'Perawatan hanya sesudah kebakaran'],
    ],
    0,
    'SSW 2 hal. 60: 非常ドア mencegah penyebaran api (延焼を食い止める) sehingga dilarang keras menaruh barang di dekatnya. 自動火災報知設備 wajib dipasang di semua hotel/ryokan dengan pengawasan 24 jam dan perawatan rutin.',
    'Jangan pernah taruh barang/troli di depan 非常ドア; alarm aktif 24 jam!'
  ),
  q(
    'hotel-safe-04',
    'Bab 05 · Perlindungan Data Pribadi (SSW 2)',
    'Pilih pelanggaran privasi data tamu yang dilarang keras menurut SSW 2.',
    'お客様の個人情報保護（プライバシー管理）に関して、SSW 2テキストで禁止されている行為はどれですか。',
    'Manakah tindakan terkait data tamu yang DILARANG keras menurut buku teks SSW 2?',
    [
      ['DM配信の仕事を自宅でするため、顧客情報をノートパソコン等にコピーして持ち帰ること', 'こきゃくじょうほうをぱそこんにこぴーしてもちかえること', 'Menyalin data pelanggan ke laptop/USB untuk dibawa pulang bekerja mengirim DM di rumah'],
      ['社内ネットワークセキュリティを強化すること', 'せきゅりてぃをきょうかすること', 'Memperkuat keamanan jaringan internal'],
      ['宿泊者名簿を社内の規定場所で厳重に管理すること', 'げんじゅうにかんりすること', 'Menyimpan buku tamu di area aman internal'],
      ['部外者に客室番号を勝手に教えないこと', 'へやばんごうをかってにおしえないこと', 'Tidak membocorkan nomor kamar ke orang luar'],
    ],
    0,
    'SSW 2 hal. 60 memberi contoh konkret: dilarang menyalin data pelanggan ke laptop untuk dibawa pulang meski alasannya mengerjakan pengiriman DM (DM配信の仕事を自宅でするためコピーして持ち帰ってはいけない).',
    'Data tamu tidak boleh disalin atau dibawa keluar hotel untuk alasan apa pun.'
  ),
  q(
    'hotel-safe-05',
    'Bab 05 · Anjing Pemandu Tunanetra (盲導犬)',
    'Pilih aturan hukum & layanan terhadap tamu tunanetra yang membawa anjing pemandu.',
    '目の不自由なお客様が「盲導犬（もうどうけん）」を連れて来館された場合、正しい対応はどれですか。',
    'Apa aturan wajib saat tamu dengan gangguan penglihatan datang membawa anjing pemandu (盲導犬)?',
    [
      ['決して盲導犬の受け入れを断ってはならず、お声かけして必要なサポートを確認する', 'けっしてうけいれをことわってはならず、さぽーとをかくにんする', 'Tidak boleh menolak masuknya anjing pemandu; sapa tamu dan pastikan bantuan yang diperlukan'],
      ['ペット不可のホテルなので玄関で宿泊をすべて断る', 'げんかんですべてことわる', 'Menolak tamu karena aturan "No Pets"'],
      ['盲導犬だけを駐車場のケージに閉じ込める', 'ちゅうしゃじょうにじこめる', 'Menaruh anjing di luar/parkiran'],
      ['フロントの独断で追加のペット料金を1万円請求する', 'ついかのぺっとりょうきんをせいきゅうする', 'Mengenakan denda/biaya hewan peliharaan tambahan'],
    ],
    0,
    'Sesuai Bab 05 hal. 48 (SSW 2 hal. 60): 「目の不自由なお客様が盲導犬を連れて来られた場合は、決して盲導犬の受け入れを断るようなことがあってはいけない」.',
    '盲導犬 (Anjing pemandu) BUKAN hewan peliharaan biasa — dilarang keras menolaknya!'
  ),
  q(
    'hotel-safe-06',
    'Bab 05 · Batas Pemadaman APAR (消火器) (SSW 2)',
    'Pilih batas penggunaan APAR (消火器) sebelum berpindah ke hidran gedung.',
    '消火器による初期消火が可能な限界の目安（SSW 2）はいつまでですか。',
    'Menurut SSW 2, sampai batas api sebesar apa APAR portabel (消火器) masih efektif digunakan untuk pemadaman awal?',
    [
      ['火が天井（てんじょう）に移る前まで（それ以降は屋内消火設備または避難）', 'ひがてんじょうにうつるまえまで', 'Sampai sebelum api menjalar ke langit-langit (plafon); setelah itu gunakan hidran/evakuasi'],
      ['建物の屋根が完全に崩落するまで', 'やねがほうらくするまで', 'Sampai atap gedung runtuh'],
      ['火が膝の高さに達したら即終了し、消火器は使わない', 'ひざのたかさ', 'Tidak boleh memakai APAR sama sekali'],
      ['消防車が到着した後に初めて消火器を探す', 'しょうぼうしゃとうちゃくご', 'Menunggu damkar datang dulu baru mencari APAR'],
    ],
    0,
    'Poin wajib SSW 2 hal. 61: 「消火器による初期消火が可能な目安は天井に火が移る前までであり、それ以降は屋内消火設備による消火を行う」. Bila sudah menjalar ke plafon, segera utamakan keselamatan & evakuasi.',
    'Batas aman pakai APAR = sebelum api mencapai langit-langit (天井)!'
  ),
  q(
    'hotel-safe-07',
    'Bab 05 · Penanganan Gempa Bumi & 119',
    'Pilih larangan mutlak saat terjadi gempa/kebakaran dan nomor darurat damkar/ambulans.',
    '火災や地震が発生した際の避難方法と、消防署への通報番号の正しい組み合わせはどれですか。',
    'Saat terjadi gempa atau kebakaran, fasilitas apa yang DILARANG digunakan untuk evakuasi dan berapa nomor telepon damkar/ambulans di Jepang?',
    [
      ['絶対にエレベーターを使用せず非常階段を使用し、通報番号は 119 番', 'えれべーたーはぜったいふしよう・ひじょうかいだん・119ばん', 'Jangan pernah memakai lift, gunakan tangga darurat; hubungi 119'],
      ['急いでエレベーターを使い、通報番号は 110 番', 'えれべーたー・110ばん', 'Gunakan lift cepat dan hubungi 110'],
      ['客室のベランダから飛び降り、通報番号は 117 番', '117ばん', 'Hubungi 117'],
      ['エレベーターで地下へ降り、連絡しない', 'れんらくしない', 'Turun ke basemen dengan lift'],
    ],
    0,
    'Pada saat gempa atau kebakaran (hal. 48 & 61), DILARANG KERAS memakai lift (絶対にエレベーターを使用せず) karena berisiko macet/listrik padam; gunakan tangga darurat. Nomor pemadam & ambulans di Jepang adalah 119 (polisi = 110) dan sampaikan lokasi/kondisi serinci mungkin.',
    'Gempa/kebakaran: NO LIFT (pakai 非常階段) · Damkar/Ambulans = 119 · Polisi = 110.'
  ),
  q(
    'hotel-safe-08',
    'Bab 05 · Kondisi Kesehatan Karyawan (SSW 2)',
    'Pilih batas suhu demam & prosedur saat staf tidak enak badan sebelum/selama shift.',
    '従業員の安全確保（SSW 2）で示されている「体調が悪い」状態の具体的な発熱基準と、勤務中の適切な行動はどれですか。',
    'Menurut SSW 2 Bab 05 hal. 61, berapa batas suhu demam yang termasuk "tidak enak badan", dan apa yang harus dilakukan staf jika mengalaminya saat bertugas?',
    [
      ['37.5 度以上の発熱（ほか咳・喉の痛み・下痢・腹痛など）であり、自己判断せず上司や同僚に伝えて退勤する', '37.5どいじょう・じょうしやどうりょうにつたえてたいきんする', 'Demam 37,5°C ke atas (atau batuk, sakit tenggorokan, diare, sakit perut); segera lapor atasan/rekan dan pulang tanpa menganggap remeh'],
      ['39.5 度以上でなければ忙しい日は黙って働き続ける', 'いそがしいひはだまってはたらく', 'Tetap memaksa bekerja bila sedang sibuk'],
      ['下痢をしていても調理場に入り続ける', 'げりをしていてもちょうりばにはいる', 'Tetap bekerja di dapur saat diare'],
      ['風邪薬を飲めば上司への連絡は不要である', 'じょうしへのれんらくはふよう', 'Minum obat saja tanpa melapor'],
    ],
    0,
    'SSW 2 hal. 61 menekankan: batas demam ≥ 37,5°C (beserta batuk, nyeri tenggorokan, diare, sakit perut) termasuk sakit. Dilarang membuat penilaian sendiri ("sebentar lagi sembuh" / "tak enak mengganggu saat sibuk") — segera lapor atasan.',
    'Suhu ≥ 37,5°C atau gejala pencernaan → dilarang masuk/lanjut kerja, wajib lapor atasan!'
  ),
  q(
    'hotel-safe-09',
    'Bab 05 · Orang & Barang Mencurigakan (SSW 2)',
    'Pilih cara merespons bila menemukan benda atau orang mencurigakan di dalam hotel.',
    '館内に不審物や不審者がいた場合、従業員はどう対応すべきですか（SSW 2）。',
    'Sesuai SSW 2, bagaimana staf harus menangani temuan benda mencurigakan (不審物) atau orang mencurigakan (不審者) di gedung?',
    [
      ['一人ではなく複数人で対応し、必要に応じて警察に通報する', 'ひとりではなくふくすうにんでたいおうし、けいさつにつうほうする', 'Tangani secara berkelompok (lebih dari 1 orang), bukan sendirian, dan lapor polisi bila diperlukan'],
      ['一人で走って不審物の中身をすぐ開けてみる', 'ひとりでなかみをあけてみる', 'Membuka benda mencurigakan sendirian'],
      ['見なかったことにして客室に隠す', 'きゃくしつにかくす', 'Menyembunyikannya dari atasan'],
      ['SNSに写真を投稿してフォロワーに質問する', 'えすえぬえすにとうこうする', 'Mengunggah fotonya ke media sosial'],
    ],
    0,
    'SSW 2 hal. 61: Jangan pernah menghadapi benda/orang mencurigakan sendirian (一人ではなく複数人で対応). Tangani bersama tim & keamanan, serta hubungi polisi jika diperlukan.',
    'Benda/orang mencurigakan = tangani dengan BANYAK ORANG (複数人), jangan sendirian!'
  ),
  q(
    'hotel-safe-10',
    'Bab 05 · Penanganan Muntahan / Norovirus (SSW 2)',
    'Pilih bahan disinfektan & APD wajib saat menangani muntahan tamu.',
    '館内に吐瀉物（としゃぶつ）があった場合の処置（SSW 2）として正しいものはどれですか。',
    'Apa bahan disinfektan dan langkah APD yang wajib dilakukan jika ada muntahan (吐瀉物) di dalam hotel menurut SSW 2?',
    [
      ['素手やマスクなしを避け、ノロウイルスを疑い、取り除く前に次亜塩素酸ナトリウムで消毒し少人数で処理する', 'のろういるすをうたがい、とりのぞくまえにじあえんそさんなとりうむでしょうどくししょうにんずうでおこなう', 'Wajib pakai sarung tangan & masker; curigai Norovirus, disinfeksi dengan Natrium Hipoklorit sebelum diangkat, lakukan dengan staf sesedikit mungkin'],
      ['アルコールスプレーだけを吹きかけて大勢のスタッフで素手で拭く', 'あるこーるだけ・すででふく', 'Cukup semprot alkohol biasa dan bersihkan dengan tangan kosong bersama banyak orang'],
      ['モップで廊下全体に広げて水洗いする', 'みずあらいする', 'Pel merata ke seluruh koridor dengan air biasa'],
      ['乾くまで翌朝までそのまま放置する', 'よくあさまでほうちする', 'Biarkan kering sendiri'],
    ],
    0,
    'Norovirus kebal terhadap alkohol! Oleh karena itu, SSW 2 hal. 61 mewajibkan: pakai masker & sarung tangan, curigai Norovirus, siram/tutup dengan 次亜塩素酸ナトリウム (Natrium Hipoklorit) sebelum disingkirkan, dan kerjakan dengan jumlah orang sesedikit mungkin (少人数) agar penularan aerosol tidak menyebar.',
    'Muntahan = curigai Norovirus → Natrium Hipoklorit (次亜塩素酸ナトリウム) + APD + sedikit orang!'
  ),
  q(
    'hotel-safe-11',
    'Bab 05 · HACCP & Kontrol Suhu Kulkas (SSW 2)',
    'Pilih lembaga pengawas hotel, sistem HACCP, dan rentang suhu kulkas standar SSW 2.',
    '旅館・ホテルの監督機関である（　A　）の指導のもと、食品衛生管理手法である（　B　）を活用し、冷蔵庫の温度は常に（　C　）に維持します。',
    'Di bawah bimbingan lembaga pengawas ( A ), pengelolaan keamanan pangan menerapkan ( B ), dan suhu kulkas dijaga konstan pada ( C ).',
    [
      ['A：保健所 ／ B：HACCP ／ C：2〜5℃', 'ほけんじょ ／ はさっぷ ／ 2から5ど', 'A: Hokenjo / B: HACCP / C: 2–5°C'],
      ['A：税務署 ／ B：RevPAR ／ C：15〜20℃', 'ぜいむしょ ／ 15から20ど', 'A: Kantor Pajak / B: RevPAR / C: 15–20°C'],
      ['A：消防署 ／ B：OTA ／ C：-30℃', 'しょうぼうしょ', 'A: Damkar / B: OTA / C: -30°C'],
      ['A：警察署 ／ B：ABC分析 ／ C：25℃以上', 'けいさつしょ', 'A: Polisi / B: Analisis ABC / C: ≥25°C'],
    ],
    0,
    'SSW 2 Bab 05 hal. 62 memuat angka & istilah presisi: lembaga pengawas kebersihan = 保健所, standar manajemen pangan = HACCP, suhu kulkas wajib 2–5°C, dan makanan beku dilarang dicairkan di suhu ruangan (室温解凍を避ける).',
    'Hafalkan: Pengawas = 保健所, Sistem = HACCP, Kulkas = 2–5°C, Dilarang = 室温解凍!'
  ),
  q(
    'hotel-safe-12',
    'Bab 05 · 3 Prinsip Pencegahan Keracunan Makanan (SSW 2)',
    'Pilih 3 Prinsip Utama (食中毒予防の三原則) pencegahan keracunan makanan.',
    '食中毒予防の「三原則」として正しい3つの言葉はどれですか。',
    'Apa 3 Prinsip Utama pencegahan keracunan makanan (食中毒予防の三原則) menurut SSW 2?',
    [
      ['「つけない」「増やさない」「やっつける」', 'つけない・ふやさない・やっつける', 'Tidak menempelkan (つけない) · Tidak memperbanyak (増やさない) · Membasmi/mematikan (やっつける)'],
      ['「洗わない」「冷やさない」「加熱しない」', 'あらわない・ひやさない', 'Jangan mencuci, jangan mendinginkan, jangan memanaskan'],
      ['「隠す」「捨てる」「黙る」', 'かくす・すてる', 'Sembunyikan, buang, diam'],
      ['「記録」「共有」「提案」', 'きろく・きょうゆう', 'Catat, bagikan, usulkan'],
    ],
    0,
    '3 prinsip klasik sanitasi pangan Jepang: (1) つけない (mencegah menempel lewat cuci tangan/pisah bahan mentah), (2) 増やさない (hambat perkembangbiakan via kulkas 2–5°C), (3) やっつける (matikan bakteri via pemanasan cukup & sterilisasi alat).',
    '3 Prinsip: つけない (cuci/pisah) · 増やさない (dinginkan) · やっつける (panaskan/sterilkan).'
  ),
  q(
    'hotel-safe-13',
    'Bab 05 · Patogen Keracunan Makanan (SSW 2)',
    'Pilih pasangan yang tepat antara sumber makanan dan penyebab keracunan.',
    '食中毒の原因菌・ウイルスの特徴（SSW 2）として正しい組み合わせはどれですか。',
    'Manakah pasangan sumber makanan dan penyebab keracunan makanan yang tepat sesuai SSW 2 hal. 62?',
    [
      ['カキ等の二枚貝：ノロウイルス ／ 卵料理：サルモネラ菌 ／ 生肉・野菜・手洗い不足：O157', 'かき：のろういるす ／ たまご：さるもねらきん ／ なまにく・てあらふそく：おーいちごなな', 'Kerang/Tiram: Norovirus · Olahan telur: Salmonella · Daging mentah/sayur/kurang cuci tangan: E.coli O157'],
      ['果物ジュース：ノロウイルス ／ 炊きたてご飯：O157', 'くだものじゅーす：のろういるす', 'Jus buah: Norovirus'],
      ['ミネラルウォーター：サルモネラ菌のみ', 'みず：さるもねらきんのみ', 'Air mineral: Salmonella saja'],
      ['ノロウイルスは毎年7〜8月の真夏だけ発生する', '7〜8がつだけ', 'Norovirus hanya muncul di musim panas Juli–Agustus'],
    ],
    0,
    'SSW 2 Bab 04 & 05: ノロウイルス banyak dari kerang dua cangkang seperti tiram/kaki (puncak penularan musim dingin Nov–Feb); サルモネラ菌 dari makanan berbahan telur; O157 dari daging/sayur mentah dan kurang cuci tangan.',
    'Tiram = Norovirus (Nov–Feb); Telur = Salmonella; Daging mentah/hygiene = O157.'
  ),
  q(
    'hotel-safe-14',
    'Bab 05 · Sterilisasi Onsen & Cuaca/Hama',
    'Pilih cara menjaga kebersihan air pemandian onsen sirkulasi dan pencegahan hama.',
    '温泉を循環して利用している場合の殺菌方法と、カビ・害虫発生防止のための毎日の注意点は何ですか。',
    'Zat apa yang dipakai mensterilkan air onsen sirkulasi secara berkala, dan hal harian apa yang diamati untuk mencegah jamur serta hama?',
    [
      ['温泉は「塩素」を使用して定期的に殺菌し、毎日の「気温・湿度」に注意してカビや害虫を防ぐ', 'えんそでさっきんし、まいにちのきおん・しつどにちゅういする', 'Sterilkan air onsen sirkulasi dengan Klorin (塩素) secara berkala; pantau suhu & kelembapan (気温・湿度) setiap hari'],
      ['温泉に砂糖水を入れて殺菌し、天気は一切気にしない', 'さとうみずをいれる', 'Masukkan air gula ke onsen'],
      ['塩素は使わず1年間同じお湯をそのまま放置する', 'そのままほうちする', 'Membiarkan air tanpa sterilisasi selama setahun'],
      ['香りの強い香水で館内のカビのにおいを隠す', 'こうすいでにおいをかくす', 'Menutupi bau jamur dengan parfum'],
    ],
    0,
    'SSW 2 Bab 05 hal. 62: Pada fasilitas onsen bersirkulasi (温泉を循環して利用), wajib dilakukan sterilisasi berkala menggunakan klorin (塩素). Selain itu, pantau cuaca harian khususnya suhu dan kelembapan (気温・湿度) untuk mencegah jamur dan hama.',
    'Onsen sirkulasi → sterilisasi klorin (塩素); Hama/jamur → pantau suhu & kelembapan.'
  ),
  q(
    'hotel-safe-15',
    'Bab 05 · Manajemen Fasilitas (施設管理)',
    'Pilih alur penanganan kerusakan kecil dan permintaan fasilitas dari tamu.',
    '施設・設備の不備を発見した際、または手すり・スロープ設置などのリクエストを受けた際の正しい対応はどれですか。',
    'Apa tindakan staf saat menemukan kerusakan fasilitas kecil atau menerima masukan tamu soal pemasangan pegangan/ramp?',
    [
      ['不備は速やかに施設担当者に連絡し、リクエストは内容を記録して施設改善の提案を担当者に行う', 'ふびはたんとうしゃにれんらく、りくえすとはきろくしてていあんする', 'Segera laporkan kerusakan ke penanggung jawab fasilitas; catat permintaan tamu dan ajukan usulan perbaikan ke staf terkait'],
      ['小さなヒビや不備なら誰にも言わず放置する', 'だまってほうちする', 'Biarkan saja jika kerusakannya masih kecil'],
      ['お客様の目に触れないバックヤードは散らかっていても問題ない', 'ばっくやーどはちらかっていてよい', 'Area belakang tidak perlu dirapikan'],
      ['手すり設置の要望は迷惑なので記録せず破棄する', 'きろくせずはきする', 'Abaikan permintaan pegangan/ramp dari tamu'],
    ],
    0,
    'Bab 05 bagian Manajemen Fasilitas: kerusakan kecil bisa memicu kecelakaan besar! Selalu laporkan ke 施設担当者, catat permintaan tamu, ajukan usulan perbaikan, dan jaga kerapian area back office.',
    'Kerusakan kecil → lapor cepat; Masukan tamu → catat & usulkan peningkatan.'
  ),
  q(
    'hotel-safe-16',
    'Bab 05 · Universal Design (ユニバーサルデザイン) (SSW 2)',
    'Pilih pengertian tepat dari Universal Design pada perhotelan SSW 2.',
    '施設管理（SSW 2）で求められる「ユニバーサルデザイン」とはどのような考え方ですか。',
    'Apa makna konsep Universal Design (ユニバーサルデザイン) dalam manajemen fasilitas SSW 2?',
    [
      ['年齢・性別・障害の有無などを問わず、誰でも利用しやすい施設や製品等を設計・整備する考え方', 'ねんれい・せいべつ・しょうがいのうむをとわずだれでもりようしやすいせっけい', 'Merancang fasilitas dan produk agar mudah diakses dan dipakai oleh siapa pun tanpa memandang usia, gender, maupun disabilitas'],
      ['特定の富裕層VIPだけが入れる会員制デザイン', 'ふゆうそうだけのデザイン', 'Desain khusus tamu VIP saja'],
      ['若い日本人男性だけを対象にした設計', 'わかいだんせいだけ', 'Dirancang khusus dewasa muda sehat saja'],
      ['階段だけでスロープやエレベーターをなくす設計', 'すろーぷをなくすせっけい', 'Menghilangkan lift dan ramp kursi roda'],
    ],
    0,
    'SSW 2 Bab 05 hal. 63: Universal Design berbeda dengan fasilitas khusus parsial karena memastikan semua orang — lansia, anak-anak, pengguna kursi roda, tamu asing, pria maupun wanita — nyaman menggunakannya.',
    'Universal Design = dapat diakses nyaman oleh SEMUA kalangan tanpa terkecuali.'
  ),
  q(
    'hotel-safe-17',
    'Bab 05 · Lingkungan & SDGs',
    'Pilih tindakan nyata SDGs di lingkungan hotel sesuai buku teks.',
    '宿泊施設におけるSDGs（環境対応）の具体的な取り組みとして適切なものはどれですか。',
    'Manakah tindakan ramah lingkungan & SDGs yang disebutkan langsung dalam Bab 05?',
    [
      ['節電・節水などの省エネルギー、紙の無駄使い防止とゴミ分別、リサイクルや資源節減の提案', 'せつでん・せっすい・かみむだづかいぼうし・ごみぶんべつ・りさいくるのていあん', 'Hemat listrik & air, kurangi pemborosan kertas, pilah sampah, dan ajukan usul daur ulang/hemat sumber daya ke atasan'],
      ['客室の電気と水道を24時間つけっぱなしにすること', '24じかんつけっぱなし', 'Menyalakan lampu & keran air kamar kosong terus-menerus'],
      ['燃えるゴミもプラスチックも分別せず1つの袋に捨てること', 'ぶんべつせずすてる', 'Mencampur seluruh jenis sampah dalam satu kantong'],
      ['使用済みのタオルを毎回焼却処分すること', '毎回焼却処分', 'Membakar handuk bekas setelah satu kali pakai'],
    ],
    0,
    'Bab 05 bagian Lingkungan (環境対応): (1) Hemat listrik & air (節電・節水); (2) Hentikan pemborosan kertas & pilah sampah (分別); (3) Usulkan langkah daur ulang & efisiensi sumber daya ke atasan.',
    'Tiga pilar SDGs hotel: Hemat energi, Pilah sampah & hemat kertas, Usul daur ulang.'
  ),
  q(
    'hotel-safe-18',
    'Bab 05 · Penampilan Sebagai Standar Kesan (SSW 2)',
    'Pilih pernyataan tentang tata cara diri (身だしなみ) & sikap tunggu (所作) pada SSW 2.',
    'SSW 2の「衛生管理・身だしなみ」において、頭髪や爪以外に含まれている重要な要素は何ですか。',
    'Selain menjaga kebersihan rambut, seragam, dan kuku, hal apa lagi yang termasuk dalam "Midashinami" menurut SSW 2 hal. 62?',
    [
      ['所作などの接客態度（背筋をまっすぐに伸ばして待機する姿勢や靴のかかとをつぶして履かないこと）', 'しょさなどのせっきゃくたいど（せすじをのばすたいきしせい・くつのかかと）', 'Sikap dan gerak-gerik pelayanan (berdiri tegak saat menunggu tamu, tidak menginjak tumit sepatu, warna rambut tidak mencolok)'],
      ['最新のブランドアクセサリーを複数身につけること', 'ぶらんどあくせさりー', 'Memakai perhiasan bermerek yang mencolok'],
      ['休憩時間にお客様の前でしゃがみ込むこと', 'しゃがみこむこと', 'Berjongkok di area tamu'],
      ['髪は染めれば染めるほど良いこと', 'かみはそめるほどよい', 'Mewarnai rambut dengan warna terang mencolok'],
    ],
    0,
    'SSW 2 hal. 62 memperluas definisi 身だしなみ: tidak hanya higienis, tetapi juga menghindari warna rambut mencolok, memaksa rambut panjang terikat, tidak menginjak bagian tumit sepatu (靴のかかとをつぶして履かない), dan menjaga postur tegak saat bersiap melayani.',
    'Midashinami = Higienis + Penampilan sopan + Gerak-gerik & postur siaga (所作).'
  ),
  q(
    'hotel-safe-19',
    'Bab 05 · Penanganan Pasien Darurat (SSW 2)',
    'Pilih langkah yang benar saat ada tamu jatuh sakit mendadak di hotel.',
    '館内で急病人が発生した場合の正しい対応（SSW 2）はどれですか。',
    'Menurut SSW 2 hal. 59 & 61, apa langkah tepat jika ada tamu sakit mendadak (急病人)?',
    [
      ['可能な限り病院の受診を勧め、救急車が必要な場合は速やかに 119 番へ症状・年齢・性別等を詳しく連絡する', 'びょういんじゅしんをすすめ、ひつようなら119ばんへしょうじょう・ねんれい・せいべつをくわしくつたえる', 'Sarankan pemeriksaan ke rumah sakit; bila perlu ambulans, segera telepon 119 dan jelaskan gejala, usia, jenis kelamin secara rinci'],
      ['フロントスタッフが医師の代わりに薬を調合して飲ませる', 'すたっふがくすりをちょうごうする', 'Staf meracik dan memberi obat tanpa dokter'],
      ['119番には「助けて」とだけ言ってすぐ電話を切る', 'すぐでんわをきる', 'Menutup telepon 119 sebelum memberi rincian'],
      ['部屋の鍵を閉めて外に出ないようにさせる', 'かぎをしめる', 'Mengunci tamu di dalam kamar'],
    ],
    0,
    'SSW 2 Bab 05 hal. 59: 急病人 → anjurkan periksa ke RS (病院の受診を勧める); bila perlu ambulans → hubungi 119 dan jelaskan gejala, usia, jenis kelamin, serta situasi sedetail mungkin.',
    'Telepon 119 selalu sertakan: situasi, gejala, perkiraan usia, jenis kelamin, lokasi tepat.'
  ),
  q(
    'hotel-safe-20',
    'Bab 05 · Pengenalan Risiko & Pencegahan Kebakaran',
    'Pilih praktik pencegahan kebakaran yang benar di area kerja & dapur.',
    '火災の未然防止策として正しい組み合わせはどれですか。',
    'Manakah tindakan pencegahan kebakaran (事故の未然防止策) yang paling tepat?',
    [
      ['リネン類・新聞雑誌・紙ごみなど燃えやすい物を火の近くに置かず、タバコの吸い殻は適切に処理する', 'もえやすいものをひのちかくにおかず、すいがらをてきせつにしょりする', 'Jauhkan bahan mudah terbakar (linen, koran, sampah kertas) dari sumber api dan tangani puntung rokok secara benar'],
      ['乾燥したリネンはキッチンのコンロの上に積んでおく', 'こんろのうえにつんでおく', 'Menumpuk linen kering di dekat kompor dapur'],
      ['ゴミ箱の吸い殻は水で消さずそのままビニール袋へ入れる', 'みずでけさずごみぶくろへ', 'Membuang puntung menyala ke kantong plastik'],
      ['非常口は夜間に内側から鎖でロックする', 'くさりでろっくする', 'Mengunci pintu darurat dengan rantai'],
    ],
    0,
    'Barang mudah terbakar (linen, kertas, sisa makanan/minyak) tidak boleh dekat api, dan tempat sampah rokok harus aman dan dipastikan padam sempurna.',
    'Cegah api dari awal: jauhkan bahan mudah terbakar dari panas & amankan puntung rokok.'
  ),
];

// ============================================================================
// 6. LATIHAN SOAL TEORI & PRAKTIK LINTAS BAB (HARI 15-17) — 30 SOAL
// ============================================================================
export const TRYOUT_HOTEL_PRACTICE_QUESTIONS: TryoutQuestion[] = [
  q(
    'hotel-prac-01',
    'Hari 15 · Kasus Front Office & Hukum',
    'Analisis kasus operasional Check-in tamu mancanegara.',
    '【ケース】日本国籍以外の外国人グループ5名がチェックインに来られました。フロントスタッフとして最初に取るべき法的・業務的対応の組み合わせはどれですか。',
    'Kasus: Rombongan 5 wisatawan berkewarganegaraan asing datang check-in. Apa kombinasi tindakan legal dan layanan yang tepat?',
    [
      ['丁寧にお迎えし、予約内容確認・全員分の宿泊者名簿（宿帳）記入に加え、パスポートの提示を求めてコピーを保管する', 'よやくかくにん・やどちょうきにゅう・ぱすぽーとのこぴーをほかんする', 'Sambut ramah, cek reservasi, minta isi daftar tamu, dan minta paspor seluruh tamu untuk difotokopi serta disimpan'],
      ['代表者1名だけの口頭確認のみで、パスポート確認は省略する', 'ぱすぽーとかくにんはしょうりゃくする', 'Cukup cek lisan 1 ketua rombongan tanpa paspor'],
      ['文化が違うため非常口の説明は行わない', 'ひじょうぐちのせつめいはしない', 'Lewati penjelasan jalur evakuasi'],
      ['宿帳の個人情報をフロントの机の上に誰でも見られる状態で置く', 'だれでもみられるじょうたいでおく', 'Membiarkan buku tamu terbuka di meja lobby'],
    ],
    0,
    'Seluruh tamu wajib tercatat di 宿泊者名簿 (mencegah penularan penyakit & kriminalitas), dan tamu non-WN Jepang wajib menunjukkan paspor untuk difotokopi & disimpan. Setelah itu jelaskan fasilitas & jalur evakuasi.',
    'Tamu WNA = 宿帳 + Salinan Paspor + Penjelasan jalur evakuasi.'
  ),
  q(
    'hotel-prac-02',
    'Hari 15 · Kasus Double Booking',
    'Pilih solusi terbaik apabila terjadi kesalahan reservasi ganda di hari H.',
    '【ケース】予約システムのエラーで同じ部屋に2組の予約が入るダブルブッキングが発生し、ホテルは完全に満室です。どう対応すべきですか。',
    'Kasus: Akibat error sistem, terjadi double booking untuk 1 kamar yang sama padahal hotel sudah 100% penuh. Apa langkah yang sesuai SSW 2?',
    [
      ['事前に連絡できる場合は連絡して誠意をもって謝罪し、代わりの近隣の宿泊施設のお部屋を用意する', 'じぜんにれんらくしてしゃざいし、きんりんのしゅくはくしせつのへやをよういする', 'Hubungi tamu sebelumnya untuk meminta maaf dengan tulus, dan siapkan kamar pengganti di penginapan terdekat'],
      ['後から来たお客様をロビーのソファで朝まで寝かせる', 'ろびーでねかせる', 'Menyuruh tamu yang belakangan tidur di sofa lobby'],
      ['チェックイン中の別のお客様を無理やり退去させる', 'べつのおきゃくさまをたいきょさせる', 'Mengusir tamu yang sudah berada di kamar'],
      ['エラーの責任をOTAに押し付けて対応を断る', 'たいおうをことわる', 'Menolak bertanggung jawab'],
    ],
    0,
    'Sesuai SSW 2 Bab 01 hal. 10: jika double booking atau overbooking tidak terselesaikan, hubungi tamu terlebih dahulu (jika memungkinkan), minta maaf (謝罪), dan siapkan kamar pengganti di penginapan terdekat (近隣の宿泊施設).',
    'Double booking tak teratasi → minta maaf + carikan kamar pengganti terdekat!'
  ),
  q(
    'hotel-prac-03',
    'Hari 15 · Kasus Telepon & Privasi Nomor Kamar',
    'Pilih tindakan aman ketika seseorang mengaku teman tamu menelepon menanyakan nomor kamar.',
    '【ケース】外部の人がフロントに来て「宿泊中の田中さんの友達ですが、部屋番号を教えてください」と尋ねてきました。どうしますか。',
    'Kasus: Seseorang di luar mengaku teman Tn. Tanaka yang menginap, lalu meminta nomor kamarnya. Apa tindakan paling tepat?',
    [
      ['本人確認のため滞在中のお客様（田中様）にまず確認し、了解を得てから伝える（許可がなければ教えない）', 'ほんにんにかくにんし、りょうかいをえてからつたえる', 'Hubungi Tn. Tanaka terlebih dahulu untuk mengonfirmasi; hanya beritahu bila tamu menyetujui'],
      ['友達と言っているので確認なしで405号室と教える', 'かくにんなしでおしえる', 'Langsung beri tahu nomor kamar 405'],
      ['マスターキーを渡して案内する', 'ますたーきーをわたす', 'Memberikan master key'],
      ['宿帳の住所と電話番号まで一緒に見せる', 'じゅうしょもみせる', 'Memperlihatkan alamat & nomor HP dari buku tamu'],
    ],
    0,
    'SSW 2 hal. 20: Dilarang keras membocorkan nomor kamar atau data pribadi tamu ke pihak ketiga tanpa konfirmasi & persetujuan (了解) dari tamu bersangkutan.',
    'Privasi nomor kamar = wajib konfirmasi ke tamu di kamar dulu!'
  ),
  q(
    'hotel-prac-04',
    'Hari 15 · Hitungan Bisnis Lengkap (OCC, ADR, RevPAR)',
    'Hitung ketiga metrik KPI hotel sekaligus dari data operasional harian.',
    '【計算】総客室数 200 室のホテルで、本日の予約稼働室数は 150 室、本日の宿泊売上合計は 1,800,000 円でした。OCC・ADR・RevPAR の正しい組み合わせはどれですか。',
    'Hitung OCC, ADR, dan RevPAR untuk hotel 200 kamar dengan 150 kamar terjual dan total penjualan kamar ¥1.800.000 hari ini:',
    [
      ['OCC: 75% ／ ADR: 12,000円 ／ RevPAR: 9,000円', '75% / 12,000えん / 9,000えん', 'OCC: 75% / ADR: ¥12.000 / RevPAR: ¥9.000'],
      ['OCC: 80% ／ ADR: 9,000円 ／ RevPAR: 7,200円', '80% / 9,000えん / 7,200えん', 'OCC: 80% / ADR: ¥9.000 / RevPAR: ¥7.200'],
      ['OCC: 75% ／ ADR: 9,000円 ／ RevPAR: 12,000円', '75% / 9,000えん / 12,000えん', 'OCC: 75% / ADR: ¥9.000 / RevPAR: ¥12.000'],
      ['OCC: 60% ／ ADR: 15,000円 ／ RevPAR: 9,000円', '60% / 15,000えん / 9,000えん', 'OCC: 60% / ADR: ¥15.000 / RevPAR: ¥9.000'],
    ],
    0,
    '1) OCC = 150 ÷ 200 × 100 = 75%; 2) ADR = 1.800.000 ÷ 150 = ¥12.000; 3) RevPAR = 75% × ¥12.000 = ¥9.000 (atau 1.800.000 ÷ 200 total kamar = ¥9.000).',
    'Cek silang cepat: RevPAR juga selalu sama dengan Total Omzet Kamar ÷ Total Semua Kamar!'
  ),
  q(
    'hotel-prac-05',
    'Hari 15 · Kasus Paket Tur & Hukum Biro Perjalanan',
    'Evaluasi legalitas dua rancangan paket promosi baru hotel.',
    '【ケース】企画会議で2つの案が出ました。\n案A：宿泊＋地元の和菓子作り体験\n案B：宿泊＋往復の新幹線チケットのセット販売\n旅行業の登録がないホテルがそのまま販売できるのはどれですか。',
    'Rapat perencanaan mengusulkan Paket A (Kamar + Workshop Wagashi lokal) dan Paket B (Kamar + Tiket Shinkansen PP). Jika hotel belum terdaftar sebagai biro perjalanan, mana yang boleh langsung dijual?',
    [
      ['案A のみ販売でき、案B を販売するには旅行業法に基づく登録が必要', 'あんえーのみはんばいでき、あんびーにはりょこうぎょうのとうろくがひつよう', 'Hanya Paket A; Paket B butuh izin 旅行業法'],
      ['案B のみ販売でき、案A は違法になる', 'あんびーのみ', 'Hanya Paket B'],
      ['案A も案B も両方とも登録なしで販売可能', 'りょうほうはんばいかのう', 'Keduanya boleh tanpa izin'],
      ['どちらも1泊2食プランにすれば新幹線も売れる', 'どちらもだめ', 'Cukup ubah namanya'],
    ],
    0,
    'Sesuai SSW 2 hal. 25, menggabungkan akomodasi dengan sarana transportasi (pesawat/kereta/bus) mewajibkan registrasi usaha biro perjalanan berdasar UU 旅行業法. Menawarkan akomodasi + pengalaman budaya lokal tidak melanggar aturan tersebut.',
    'Akomodasi + Transportasi = wajib izin 旅行業; Akomodasi + aktivitas lokal = aman.'
  ),
  q(
    'hotel-prac-06',
    'Hari 15 · Perhitungan Komisi OTA vs Direct Booking',
    'Hitung penghematan biaya saluran penjualan berdasarkan rasio komisi SSW 2.',
    '【計算】ある月の売上 1,000,000 円分が、送客手数料 12% の OTA 経由ではなく、自社ホームページからのダイレクトブッキングで予約された場合、OTA手数料としていくら削減できますか。',
    'Jika omzet kamar ¥1.000.000 masuk lewat Direct Booking situs hotel alih-alih lewat OTA yang mengambil komisi 12%, berapa biaya komisi yang berhasil dihemat?',
    [
      ['120,000 円', '12まんえん', '¥120.000'],
      ['80,000 円', '8まんえん', '¥80.000'],
      ['150,000 円', '15まんえん', '¥150.000'],
      ['12,000 円', '1まんにせんえん', '¥12.000'],
    ],
    0,
    '12% × ¥1.000.000 = ¥120.000. Mengoptimalkan ブッキングエンジン, SEO, dan penawaran 6–15 paket menarik di situs resmi menurunkan ketergantungan komisi OTA (umumnya 8%–15%).',
    'Direct Booking langsung memangkas beban komisi OTA 8–15%.'
  ),
  q(
    'hotel-prac-07',
    'Hari 16 · Praktik Pelayanan & Bahasa Keigo',
    'Pilih dialog lengkap terbaik di front desk saat tamu menginginkan upgrade kamar.',
    '【ケース】お客様がチェックイン時に「もっと広い部屋に変更できますか」とおっしゃいました。アップセルの正しい流れはどれですか。',
    'Kasus: Saat check-in tamu bertanya "Bisakah pindah ke kamar lebih luas?". Bagaimana alur Upsell & bahasa pelayanan yang tepat?',
    [
      ['空室を確認した上で追加料金の説明をし、お客様の同意を得てから「はい、かしこまりました」と変更手続きをする', 'くうしつかくにん・ついかりょうきんせつめい・どういをえてからへんこうする', 'Cek ketersediaan kamar, jelaskan tambahan biaya dengan sopan, dan lakukan perubahan setelah tamu menyetujui'],
      ['料金を言わずに勝手に高い部屋へ変更し、チェックアウト時に請求する', 'りょうきんをいわずにへんこうする', 'Langsung ubah tanpa memberi tahu tambahan harga'],
      ['即座に「変更は無理です」と断る', 'むりですとことわる', 'Menolak tanpa mengecek ketersediaan'],
      ['「広さはどの部屋も同じです」と嘘をつく', 'うそをつく', 'Memberikan informasi yang keliru'],
    ],
    0,
    'Dalam definisi アップセル Bab 01 SSW 2 hal. 16: berikan informasi biaya tambahan secara transparan, dapatkan persetujuan (同意を得た後) terlebih dulu, baru ubah reservasi.',
    'Upsell = beri info harga tambahan secara jelas → minta persetujuan → proses!'
  ),
  q(
    'hotel-prac-08',
    'Hari 16 · Praktik Pelayanan Memandu & Lift',
    'Evaluasi sikap pelayan saat mengantar tamu berkoper besar di koridor dan lift.',
    '【ケース】スーツケースをお預かりしてお客様を客室までご案内する際、正しい行動の組み合わせはどれですか。',
    'Saat mengantar tamu sambil membawa koper mereka menuju kamar melewati koridor dan lift, tindakan mana yang benar?',
    [
      ['2〜3歩左前方を歩調に合わせて歩き、他のゲストとすれ違ったら立ち止まって15°会釈し、エレベーターではお客様を先に乗せる', '2〜3ぽひだりぜんぽう・すれちがい15どえしゃく・えれべーたーゆうせん', 'Jalan 2–3 langkah di kiri depan; berhenti & eshaku 15° bila berpapasan tamu lain; persilakan tamu naik lift dulu'],
      ['お客様を後ろに置いて一人で先に部屋へ走る', 'ひとりでさきにはしる', 'Berjalan cepat jauh di depan tanpa menunggu tamu'],
      ['スタッフだけでエレベーターに乗り、お客様は階段を使わせる', 'すたっふだけのる', 'Staf naik lift sendiri meninggalkan tamu'],
      ['荷物を客室の外の廊下に放置して立ち去る', 'ろうかにほうちする', 'Meninggalkan koper di luar koridor'],
    ],
    0,
    'Menggabungkan Praktik #2 (jalan 2–3 langkah kiri depan), #3 (berhenti & Eshaku 15° saat berpapasan), #5 (antar barang sampai dalam kamar dengan hati-hati), dan #8 (prioritas lift untuk tamu).',
    'Layanan terpadu: kiri depan 2–3 langkah + Eshaku 15° + prioritas lift + simpan rapi dalam kamar.'
  ),
  q(
    'hotel-prac-09',
    'Hari 16 · Kasus Tamu Alergi & Bahasa Restoran',
    'Pilih alur penanganan jika tamu restoran memesan menu tanpa sadar ada bahan alergi tersembunyi.',
    '【ケース】小麦アレルギーのあるお客様が「天ぷらうどん」を注文しようとしています。どう対応しますか。',
    'Kasus: Seorang tamu penderita alergi gandum (小麦アレルギー) hendak memesan "Tempura Udon". Bagaimana tindakan pelayan yang tepat?',
    [
      ['「恐れ入りますが、うどんと天ぷらの衣、しょう油には小麦が含まれております」とお伝えし、厨房と情報共有して安全な代替メニューをご提案する', 'こむぎがふくまれていることをつたえ、ちゅうぼうときょうゆうしだいたいめぬーをていあん', 'Sampaikan dengan cushion word bahwa mi udon, adonan tepung tempura, dan kecap mengandung gandum; konsultasikan & bagikan dengan dapur untuk menu alternatif aman'],
      ['メニューに書いてないからそのまま注文を通してしまう', 'そのままちゅうもんをとおす', 'Meloloskan pesanan tanpa memperingatkan tamu'],
      ['揚げ物の衣だけ剥がして食べれば大丈夫だと自己判断で勧める', 'じこはんだんでおすすめする', 'Menyarankan tetap makan dengan mengupas tepungnya'],
      ['無言でメニュー表を取り上げて帰ってもらう', 'めにゅーをとりあげる', 'Mengambil menu dan mengabaikan tamu'],
    ],
    0,
    'Alergi makanan bisa memicu syok anafilaksis yang berakibat fatal! Udon, tepung tempura, dan shoyu semuanya mengandung gandum (小麦). Selalu beri informasi akurat dan berkoordinasi dengan dapur.',
    'Alergi menyangkut nyawa (anafilaksis) — jangan pernah menebak atau menyarankan asal!'
  ),
  q(
    'hotel-prac-10',
    'Hari 16 · Kasus Tamu Muslim (Halal) & Vegan',
    'Analisis kesesuaian bahan menu untuk tamu Muslim dan tamu Vegan.',
    '【ケース】ムスリムのお客様A様（ハラール希望）と、ヴィーガンのお客様B様が来店されました。2人とも食べられる可能性があるメニュー条件はどれですか。',
    'Tamu A adalah Muslim (mencari Halal) dan Tamu B adalah Vegan (完全菜食主義者). Manakah prinsip hidangan yang aman untuk keduanya?',
    [
      ['豚・動物性食品・魚介・卵・乳・アルコール（みりん・調理酒含む）を一切使わない植物性食材のみの料理', 'ぶた・どうぶつせい・たまご・にゅう・あるこーるふしようのしょくぶつせいりょうり', 'Hidangan 100% nabati yang sama sekali tidak memakai produk hewani, telur, susu, maupun alkohol (termasuk mirin/sake masak)'],
      ['卵と牛乳たっぷりのオムライス', 'たまごとぎゅうにゅうのおむらいす', 'Omurice telur dan susu (Vegan tidak makan telur/susu)'],
      ['鶏ガラスープのラーメン（ハラール認証なし・みりん使用）', 'とりからすーぷ・みりんしよう', 'Kaldu ayam non-sertifikat + mirin (tidak Halal dan tidak Vegan)'],
      ['豚骨スープを抜いた代わりに白ワインを使ったパスタ', 'しろわいんをつかったぱすた', 'Pasta memakai white wine (tidak Halal karena alkohol)'],
    ],
    0,
    'Vegan menolak semua hewani termasuk telur & susu; Muslim menolak babi, alkohol (termasuk sake/mirin bila mengandung alkohol), serta daging tanpa sertifikat Halal. Makanan nabati murni tanpa alkohol memenuhi kebutuhan keduanya!',
    'Waspadai alkohol tersembunyi (みりん・料理酒) dan kaldu hewani (だし/豚/鶏).'
  ),
  q(
    'hotel-prac-11',
    'Hari 16 · Praktik Table Setting & Penyajian Restoran',
    'Pilih jawaban benar dari situasi penyajian makan malam kursus Barat.',
    '【ケース】洋食コースでメインディッシュのお肉料理を配膳し、赤ワインをグラスで注ぐ際、正しいサービス手順はどれですか。',
    'Kasus: Saat menyajikan hidangan utama daging course Barat dan menyajikan red wine ke meja tamu, bagaimana prosedur benar?',
    [
      ['お肉料理は左側から正面を合わせて提供し、赤ワインのグラスは右側から、半分より下を持って音を立てずに置く', 'りょうりはひだりからしょうめん・わいんはみぎから・ぐらすはしたをもつ', 'Sajikan makanan dari KIRI menghadap tamu; sajikan gelas wine dari KANAN, pegang di bawah separuh gelas dan taruh tanpa suara'],
      ['料理を右側から提供し、グラスの縁に親指をかけて左側から置く', 'りょうりをみぎ・ぐらすのふちをもつ', 'Makanan dari kanan, pegang bibir gelas dari kiri'],
      ['料理と飲み物を同時にお客様の頭の上から渡す', 'あたまのうえからわたす', 'Memberikan lewat atas kepala tamu'],
      ['ナイフを左、フォークを右に並べ直す', 'ないふをひだりにしなおす', 'Menukar letak pisau ke kiri'],
    ],
    0,
    'Aturan tetap penyajian Barat: Makanan dari KIRI (menghadap depan tamu tanpa jempol menyentuh makanan); Minuman dari KANAN (pegang di bawah separuh gelas atau stem gelas wine, letakkan tanpa bunyi).',
    'Barat = Kiri Makanan, Kanan Minuman.'
  ),
  q(
    'hotel-prac-12',
    'Hari 16 · Perhitungan Biaya Restoran (Food Cost & FL%)',
    'Analisis apakah restoran mencapai target Food Cost 30% dan FL% ≤ 60%.',
    '【計算】売上 2,000,000 円に対し、食材原価が 700,000 円、人件費が 600,000 円でした。食材原価率と FL 率はそれぞれ何％ですか。',
    'Jika omzet restoran ¥2.000.000, biaya bahan makanan ¥700.000, dan biaya SDM ¥600.000, berapa Food Cost% dan FL%-nya?',
    [
      ['食材原価率 35% ／ FL 率 65%（どちらも目標超過のため見直しが必要）', 'げんかりつ35% ／ えふえるりつ65%', 'Food Cost 35% / FL% 65% (keduanya melebihi target 30% & 60% sehingga perlu pengendalian)'],
      ['食材原価率 30% ／ FL 率 60%（目標どおり）', '30% / 60%', 'Food Cost 30% / FL% 60%'],
      ['食材原価率 25% ／ FL 率 55%', '25% / 55%', 'Food Cost 25% / FL% 55%'],
      ['食材原価率 40% ／ FL 率 50%', '40% / 50%', 'Food Cost 40% / FL% 50%'],
    ],
    0,
    '1) Food Cost% = 700.000 ÷ 2.000.000 × 100 = 35% (> target 30%); 2) FL% = (700.000 + 600.000) ÷ 2.000.000 × 100 = 65% (> batas ideal 60%). Perlu evaluasi stok/food loss/ABC analisis dan efisiensi shift!',
    'Food Cost target 30%; FL% batas ≤ 60% — jika di atas itu berarti biaya terlalu tinggi.'
  ),
  q(
    'hotel-prac-13',
    'Hari 17 · Kasus Darurat Muntahan di Lobi',
    'Tentukan langkah sanitasi tepat saat tamu muntah di karpet lobi.',
    '【ケース】冬の繁忙期（1月）、ロビーでお客様が嘔吐されました。スタッフとして正しい処理手順はどれですか。',
    'Kasus: Di puncak musim dingin (Januari), seorang tamu muntah di lobi hotel. Apa langkah penanganan sanitasi yang paling tepat?',
    [
      ['素手・マスクなしを禁じ、ノロウイルスを疑ってマスク・手袋を着用のうえ、取り除く前に次亜塩素酸ナトリウムで消毒し少人数で処理する', 'ますく・てぶくろ・のろういるすをうたがいじあえんそさんなとりうむでしょうどく・しょうにんずう', 'Gunakan masker & sarung tangan (dilarang tangan kosong), curigai Norovirus, disinfeksi memakai Natrium Hipoklorit sebelum dibersihkan, tangani sedikit orang'],
      ['アルコール消毒液だけで軽く拭いて通常通り営業を続ける', 'あるこーるだけでかるくふく', 'Mengelap dengan alkohol biasa saja'],
      ['掃除道具が汚れるので濡れ雑巾だけで素早く拭く', 'ぬれぞうきんだけでふく', 'Mengelap hanya memakai kain basah'],
      ['通りかかった他の宿泊客に処理を手伝ってもらう', 'おきゃくさまにてつだってもらう', 'Meminta bantuan tamu lain'],
    ],
    0,
    'Musim dingin (Nov–Feb) adalah puncak Norovirus. Karena alkohol tidak membunuh Norovirus, SSW 2 mewajibkan APD (masker + sarung tangan), disinfeksi dengan 次亜塩素酸ナトリウム sebelum menyeka/mengangkat, dan penugasan seminimal mungkin orang (少人数).',
    'Kasus muntahan = Masker + Sarung Tangan + 次亜塩素酸ナトリウム + Sedikit orang.'
  ),
  q(
    'hotel-prac-14',
    'Hari 17 · Kasus Kebakaran vs Gempa Bumi',
    'Bandingkan respons darurat saat terjadi kebakaran awal di dapur dengan gempa besar.',
    '【ケース】火災の初期消火（火が天井に届く前）と、大きな地震発生時の避難において正しい行動はどれですか。',
    'Manakah tindakan tepat untuk api awal kebakaran (belum kena plafon) dan evakuasi saat gempa besar terjadi?',
    [
      ['初期消火は消火器で対応し、同時に119番通報や避難誘導を行う。地震時は絶対にエレベーターを使わず非常階段で避難する', 'しょうかき・119ばん・じしんはえれべーたーふしようでひじょうかいだん', 'Padamkan api awal dengan APAR sambil hubungi 119; saat gempa jangan pernah pakai lift, evakuasi lewat tangga darurat'],
      ['天井まで燃え広がっても消火器1本だけで戦い続ける', 'てんじょうまで燃えてもしょうかきだけ', 'Tetap hanya memakai 1 APAR walau api sudah membakar plafon'],
      ['地震の揺れが収まったら一番早く逃げるためにエレベーターに全員で乗る', 'えれべーたーにのる', 'Semua naik lift bersamaan'],
      ['非常ドアの前に荷物を置いて煙をせき止める', 'にもつをおく', 'Menaruh koper menghalangi pintu darurat'],
    ],
    0,
    'Batas pakai APAR hanya sebelum api menyentuh plafon (天井に火が移る前まで); bila lewat batas itu pakai hidran & fokus evakuasi melalui 2方向避難. Saat gempa/api selalu hindari lift dan hubungi 119.',
    'APAR < Plafon; Gempa = Tangga darurat (Anti Lift); Pintu darurat selalu kosong.'
  ),
  q(
    'hotel-prac-15',
    'Hari 17 · Kasus Staf Demam di Pagi Hari',
    'Pilih tindakan tepat apabila staf merasa demam sebelum shift sarapan.',
    '【ケース】朝6時、レストラン勤務前の検温で 37.8℃ の発熱と喉の痛みがありました。「今日は人手が少なくて忙しい」と分かっています。どうすべきですか。',
    'Kasus: Pukul 06:00 pagi sebelum shift sarapan, suhu badan Anda 37,8°C disertai sakit tenggorokan, padahal hari ini restoran sangat ramai. Apa tindakan tepat sesuai SSW 2?',
    [
      ['自己判断して出勤せず、すぐに上司に症状を連絡して休みをとる', 'じこはんだんせず、すぐにじょうしにれんらくしてやすみをとる', 'Tidak membuat keputusan sendiri memaksa masuk; segera hubungi atasan untuk melaporkan kondisi dan meminta izin tidak masuk'],
      ['解熱剤を飲んで熱を隠し、誰にも言わずに出勤する', 'ねつをかくしてしゅっきんする', 'Minum penurun panas dan bekerja diam-diam'],
      ['マスクを2枚つければ料理を運んでも問題ない', 'ますくを2まいつければだいじょうぶ', 'Cukup memakai dua lapis masker saat menyentuh makanan'],
      ['無断欠勤して携帯電話の電源を切る', 'むだんけっきんする', 'Absen tanpa kabar sama sekali'],
    ],
    0,
    'SSW 2 Bab 05 hal. 61 menyebut suhu ≥ 37,5°C atau gejala sakit adalah larangan masuk kerja demi mencegah penularan infeksi/keracunan makanan kepada tamu. Jangan pernah mengambil keputusan sepihak karena alasan "takut merepotkan saat sibuk".',
    '≥ 37,5°C wajib lapor atasan dan libur — dilarang paksakan kerja di layanan makanan & tamu!'
  ),
  q(
    'hotel-prac-16',
    'Hari 17 · Kasus Kulkas Mati & Pencairan Daging',
    'Evaluasi keamanan pangan terkait suhu kulkas & metode pencairan.',
    '【ケース】調理場の冷凍庫から出したブロック肉を明日のランチに使う予定です。衛生管理上正しい解凍と保管方法はどれですか。',
    'Kasus: Daging beku akan dipakai untuk menu makan siang besok. Metode pencairan (解凍) dan suhu penyimpanan manakah yang aman menurut HACCP/SSW 2?',
    [
      ['室温解凍は避け、2〜5℃に維持された冷蔵庫内で他の食品（生野菜等）と分けて解凍・保管する', 'しつおんかいとうはさけ、2から5どのれいぞうこ内でほかとしょくひんとわけてほかん', 'Hindari pencairan suhu ruangan (室温解凍); cairkan dan simpan terpisah di dalam kulkas bersuhu 2–5°C'],
      ['キッチンの常温テーブルの上に一晩放置して解凍する', 'きっちんのてーぶるにひとばんほうちする', 'Diamkan semalaman di meja suhu ruang dapur'],
      ['生サラダと同じボウルに重ねて8℃の庫内で保管する', 'なまさらだといっしょに8どでほかん', 'Satukan dengan salad di suhu 8°C'],
      ['水道のぬるま湯に5時間浸けっぱなしにする', 'ぬるまゆにつけっぱなしにする', 'Merendam di air hangat selama 5 jam'],
    ],
    0,
    'SSW 2 hal. 62: (1) Suhu kulkas wajib 2–5°C; (2) Hindari pencairan suhu ruangan (室温解凍を避ける); (3) Pisahkan daging/ikan mentah dari makanan siap santap; (4) Hindari keluarnya ドリップ.',
    'Kulkas 2–5°C + No pencairan suhu ruang + Pisahkan daging/ikan mentah!'
  ),
  q(
    'hotel-prac-17',
    'Hari 17 · Kasus Laporan Bawahan (SSW 2)',
    'Analisis reaksi tepat seorang supervisor/leader terhadap laporan insiden dari bawahan.',
    '【ケース（SSW 2）】部下から「お客様から客室のエアコンについてクレームがありました」と報告を受けました。リーダーが最初に確認すべき項目と次の動きは何ですか。',
    'Kasus (SSW 2): Bawahan melapor bahwa ada keluhan AC kamar dari tamu. Apa yang PERTAMA diperiksa pemimpin dan langkah lanjutannya?',
    [
      ['まず「結果（現在どうなっているか）」を確認し、その内容に基づいて原因を調査し適切に判断・部内共有する', 'まず「けっか」をかくにんし、げんいんをちょうさしててきせつにはんだん・ぶないきょうゆうする', 'Periksa 「結果」 (hasil/kondisi akhir saat ini) dulu, lalu selidiki penyebab berdasarkan fakta itu, ambil keputusan, dan bagikan ke tim'],
      ['結果を確認する前に部下を大声で怒鳴りつける', 'どなりつける', 'Memarahi bawahan sebelum memeriksa situasi'],
      ['報告書をゴミ箱に捨てて記録を残さない', 'きろくをのこさない', 'Tidak mencatat keluhan sama sekali'],
      ['エアコンの修理を次の夏まで先延ばしにする', 'さきのばしにする', 'Menunda perbaikan sampai musim depan'],
    ],
    0,
    'Sesuai SSW 2 Bab 03 hal. 42 poin ⑤ & ⑥: Cek 「結果」 dahulu ketika menerima laporan bawahan, kemudian telusuri penyebab & bagikan umpan balik ke tim (部内共有) untuk perbaikan menyeluruh.',
    'Sopan santun manajemen SSW 2: Laporan bawahan → Cek Hasil (結果) dulu.'
  ),
  q(
    'hotel-prac-18',
    'Hari 17 · Kasus Kebutuhan Khusus: Kursi Roda, Tongkat, Anjing Pemandu',
    'Pilih penanganan terpadu untuk 3 tamu dengan kebutuhan akses berbeda.',
    '【ケース】次の3組の配慮と施設対応として最も適切な組み合わせはどれですか。\n①車いすのお客様 ②杖をついたお客様 ③盲導犬を連れたお客様',
    'Pilih kombinasi penanganan terpadu yang tepat untuk 3 tamu: ① Kursi roda, ② Bertongkat, ③ Membawa anjing pemandu (盲導犬).',
    [
      ['①目の高さを合わせ施設に近い広い駐車スペース案内 ②レストラン出入り口に近い席提案 ③受け入れを断らず必要サポート確認', '①めのたかさ・ちかいちゅうしゃじょう ②でいりぐちちかくのせき ③もうどうけんうけいれ', '①Sejajarkan tinggi mata & parkir luas dekat pintu; ②Kursi dekat pintu restoran; ③Terima anjing pemandu & tanya bantuan'],
      ['①立って見下ろす ②一番奥の2階席 ③ペット預かり所へ', '①みおろす ②おくの2かいせき ③あずかりじょ', 'Menolak atau memberi akses terjauh'],
      ['①許可なく後ろから押す ②立ち席を案内 ③入館禁止', '①うしろからおす ②たちせき ③にゅうかんきんし', 'Memaksa tanpa persetujuan'],
      ['全員に手話だけで話しかける', 'しゅわだけ', 'Hanya memakai bahasa isyarat'],
    ],
    0,
    'Menggabungkan poin Universal Design & 16 praktik layanan Bab 03 & 05: sejajarkan mata + parkir dekat untuk kursi roda; kursi dekat pintu keluar-masuk untuk pengguna tongkat; terima tanpa menolak untuk 盲導犬 (tunanetra sapa dari depan; tunarungu gunakan 手話/筆談).',
    'Pahami spesifikasi kebutuhan masing-masing disabilitas tanpa membedakan hak tamu.'
  ),
  q(
    'hotel-prac-19',
    'Hari 17 · Kasus Pembayaran & Kwitansi di Kasir',
    'Pilih dialog kasir yang tepat saat tamu membayar dan meminta kwitansi atas nama perusahaan.',
    '【ケース】チェックアウト時にご宿泊料金をお支払い後、お客様は何もおっしゃいませんでした。領収書についてどう対応すべきですか。',
    'Saat tamu selesai membayar tagihan di kasir tanpa mengucapkan permintaan atau penolakan apa pun, bagaimana perlakuan terhadap 領収書 (kwitansi)?',
    [
      ['お客様から「不要です」と言われない限り、領収書を発行してお渡しする', '「ふようです」といわれないかぎりりょうしゅうしょをはっこうしておわたしする', 'Selalu terbitkan dan serahkan kwitansi selama tamu tidak menyatakan "Tidak perlu"'],
      ['言われなければ絶対に発行しない', 'いわれなければはっこうしない', 'Jangan terbitkan jika tamu tidak meminta'],
      ['請求明細書だけを破いて渡す', 'やぶいてわたす', 'Robek rincian tagihan lalu berikan sebagian'],
      ['チップを請求額の10%勝手に加算する', 'ちっぷをかさんする', 'Tambahkan tip 10% secara sepihak'],
    ],
    0,
    'SSW 2 Bab 01 hal. 22 menulis aturan tegas: 「料金をお支払いいただいた後に、お客様から『不要です』と言われない限りは、領収書を発行してお客様にお渡しします」.',
    '領収書 wajib diterbitkan & diserahkan kecuali tamu sendiri berkata 「不要です」.'
  ),
  q(
    'hotel-prac-20',
    'Hari 17 · Kasus Barang Tertinggal vs Kehilangan Dompet',
    'Bedakan antara barang tertinggal pasca check-out (遺失物) dan laporan dompet hilang oleh tamu aktif.',
    '①「チェックアウト後に客室から見つかった忘れ物」と、②「滞在中のお客様が館内で貴重品を紛失（盗難の可能性あり）した場合」の対応の違いは何ですか。',
    'Apa perbedaan prosedur antara ① barang tamu yang tertinggal setelah check-out dan ② laporan dompet hilang dengan dugaan pencurian saat tamu masih menginap?',
    [
      ['①は一定期間保管後持ち主不明なら警察へ遺失物届出 ／ ②は事情を聞き可能な限り探し事件性があれば直ちに警察へ連絡', '①はほかんごけいさつへ ／ ②はすぐさがしじけんせいがあればすぐけいさつへ', '①Simpan dulu sementara lalu serahkan ke polisi jika tak diambil; ②Dengar kronologi, cari semaksimal mungkin, dan lapor polisi segera bila ada indikasi pencurian'],
      ['どちらも1年間フロントの引き出しに隠す', 'ひきだしにかくす', 'Simpan diam-diam di laci selamanya'],
      ['①はすぐ廃棄し、②は探さずに自己責任と言う', 'じこせきにんという', 'Buang langsung dan abaikan laporan tamu'],
      ['どちらも警察には絶対に連絡しない', 'けいさつにはれんらくしない', 'Jangan pernah melibatkan polisi'],
    ],
    0,
    'SSW 2 Bab 01 hal. 22 (遺失物) & Bab 03 hal. 42 (クレーム対応 ③): keduanya melibatkan kepolisian saat dibutuhkan, tetapi untuk barang tertinggal disimpan dulu selama masa tunggu hotel; untuk kehilangan aktif segera dicari & hubungi polisi bila ada dugaan kriminal.',
    'Tertinggal → simpan periode tunggu → serah polisi; Hilang dicuri → cari & lapor polisi cepat!'
  ),
  q(
    'hotel-prac-21',
    'Hari 16 · Soal Terpadu Keigo & Telepon Hotel',
    'Pilih jawaban tepat saat menyambungkan telepon dan lawan bicara belum terhubung.',
    '【ケース】お客様からの電話で担当者が不在でした。自分では対応できない専門内容だった場合の正しい電話対応はどれですか。',
    'Kasus: Anda menerima telepon tamu, namun staf penanggung jawab sedang tidak di tempat dan masalahnya terlalu teknis bagi Anda. Apa tindakan SSW 2 yang benar?',
    [
      ['不在で取り次げないことを謝罪し、不在理由・対応可能時間をお伝えした上で、折り返し電話の要否・連絡先・要件を簡潔に確認する', 'ふざいをしゃざいし、りゆう・たいおうかのうじかんをつたえ、おりかえしのようひ・れんらくさき・ようけんをかくにん', 'Minta maaf penanggung jawab tak ada, jelaskan alasan & jam ketersediaannya, lalu tanya apakah perlu ditelepon balik beserta kontak & inti keperluan secara ringkas'],
      ['「いません」とだけ言って電話を切る', 'いませんとだけいう', 'Jawab "Tidak ada" lalu putus telepon'],
      ['適当に嘘の回答をして誤魔化す', 'うそのかいとうをする', 'Menjawab asal tanpa kepastian'],
      ['お客様を30分間無言の保留に保つ', '30ぷんほりゅうにする', 'Menahan di mode hold selama 30 menit'],
    ],
    0,
    'SSW 2 Bab 01 hal. 11 merinci prosedur saat 担当者不在: (1) Minta maaf tak bisa menyambungkan; (2) Jelaskan alasan tak ada + jam staf siap menerima telepon; (3) Tanyakan apakah perlu 折り返しの電話, lalu catat kontak & ringkas keperluan.',
    'Penanggung jawab tak ada → Maaf + Jam tersedia + Tawaran telepon balik + Kontak & Keperluan.'
  ),
  q(
    'hotel-prac-22',
    'Hari 15 · Kasus Pemasaran & Website',
    'Evaluasi strategi website hotel yang melanggar prinsip SSW 2.',
    '自社ホームページによるダイレクトブッキング促進策として、不適切なものはどれですか。',
    'Manakah tindakan pengelolaan website hotel yang TIDAK sesuai pedoman SSW 2 Bab 02?',
    [
      ['選択肢を増やすために、似た内容の宿泊プランを100個以上並べる', 'にたぷらんを100こいじょうならべる', 'Memajang lebih dari 100 paket menginap serupa agar terlihat banyak'],
      ['宿泊料金・設備・地図・アクセス・周辺観光を詳細に掲載する', 'しゅくはくりょうきん・ちず・しゅうへんかんこうをけいさい', 'Menampilkan detail tarif, fasilitas, peta, akses, dan wisata sekitar'],
      ['わかりやすいナビゲーションと魅力的な写真・動画を載せる', 'しゃしん・どうがをのせる', 'Menyediakan navigasi jelas serta foto/video menarik'],
      ['SEO対策と定期的な更新メンテナンスを行う', 'SEOたいさくとていきこうしんをおこなう', 'Menerapkan SEO dan pembaruan berkala'],
    ],
    0,
    'SSW 2 hal. 30 menegaskan jumlah paket paling efektif di situs resmi adalah 6〜15 プラン. Terlalu banyak paket membuat calon tamu bingung menentukan pilihan.',
    'Optimal jumlah paket di website hotel = 6–15 paket.'
  ),
  q(
    'hotel-prac-23',
    'Hari 16 · Etika Bahasa Pelayanan (Hari 14)',
    'Lengkapi kalimat pelayanan hotel berikut dengan Keigo paling akurat.',
    'フロントでお客様の荷物をお預かりする時：\n「お荷物を（　　　）いたします。こちらのお部屋へどうぞ。」',
    'Lengkapi kalimat saat staf hendak menyimpan/menjaga barang bawaan tamu: "Saya akan menjaga barang Anda..."',
    [
      ['お預かり', 'おあずかり', 'O-azukari (Kenjōgo: menjaga/menyimpan untuk tamu)'],
      ['召し上がり', 'めしあがり', 'Meshiagari (Sonkeigo: makan/minum)'],
      ['いらっしゃい', 'いらっしゃい', 'Irasshai (datang)'],
      ['お使い', 'おつかい', 'O-tsukai (pesan/belanja)'],
    ],
    0,
    '「お預かりいたします」 adalah bentuk sangat sopan dari 預かる (menitipkan/menjaga sementara barang tamu).',
    'Menyimpan barang tamu = お荷物を「お預かり」いたします.'
  ),
  q(
    'hotel-prac-24',
    'Hari 16 · Etika Bahasa Pelayanan (Hari 14)',
    'Pilih bentuk hormat yang benar saat bertanya kepada tamu.',
    'レストランでお客様に「コーヒーはお飲みになりますか」を最も丁寧な尊敬語で表現するとどれですか。',
    'Manakah bentuk Sonkeigo yang paling tepat untuk menanyakan kepada tamu "Apakah Anda berkenan menikmati kopi?"?',
    [
      ['コーヒーはお召し上がりになりますか。', 'こーひーはおめしあがりになりますか。', 'Apakah Anda berkenan menikmati kopi? (Sonkeigo makan/minum)'],
      ['コーヒーを頂戴しますか。', 'こーひーをちょうだいしますか。', 'Salah (頂戴する adalah Kenjōgo = saya menerima)'],
      ['コーヒーを拝見しますか。', 'こーひーをはいけんしますか。', 'Salah (拝見する adalah Kenjōgo = saya melihat)'],
      ['コーヒーを参りますか。', 'こーひーをまいりますか。', 'Salah (参る adalah Kenjōgo = saya datang/pergi)'],
    ],
    0,
    '「召し上がる / お召し上がりになる」 adalah Sonkeigo resmi untuk aksi makan/minum tamu. 「いただく・頂戴する」「拝見する」「参る」 adalah Kenjōgo yang hanya dipakai untuk aksi staf.',
    'Tamu makan/minum → 召し上がる; Staf melihat → 拝見する.'
  ),
  q(
    'hotel-prac-25',
    'Hari 17 · Kasus Pengawasan Pemerintah (Hokenjo)',
    'Pilih konsekuensi pelanggaran Undang-Undang Perhotelan (旅館業法 SSW 2).',
    '旅館業法に違反し、保健所等の定期検査や立入調査の是正指導にも従わなかった場合、どのような罰則が科されることがありますか。',
    'Menurut Bab 00 旅館業法 (SSW 2), sanksi apa yang dapat dijatuhkan bila hotel melanggar UU Perhotelan?',
    [
      ['営業停止命令、許可取り消し、罰金などの罰則', 'えいぎょうていしめいれい・きょかとりけし・ばっきん', 'Perintah penghentian operasi, pencabutan izin usaha, hingga denda pidana'],
      ['OTA手数料の5%割引のみ', 'てすうりょうわりびきのみ', 'Diskon komisi OTA'],
      ['従業員全員への観光ガイド資格付与', 'しかくふよ', 'Pemberian sertifikat wisata'],
      ['SNSアカウントの強制フォロワー増加', 'ふぉろわーぞうか', 'Penambahan pengikut SNS'],
    ],
    0,
    'SSW 2 Bab 00 poin 7 & 8: Hokenjo (保健所) & pemda berhak inspeksi berkala maupun sidak (立入調査). Pelanggaran berujung pada 営業停止命令 (penghentian operasi), 許可取り消し (pencabutan izin), dan 罰金 (denda).',
    'Kepatuhan 旅館業法 menentukan kelangsungan izin operasi hotel!'
  ),
  q(
    'hotel-prac-26',
    'Hari 16 · Praktik Kaiseki vs Youshoku',
    'Tentukan hidangan berikutnya setelah sup pada Kaiseki dan urutan setelah sup pada Youshoku.',
    '懐石料理で「②椀盛」の次に出る料理（③）と、洋食コースで「②スープ」の次に出る料理（③）の正しい組み合わせはどれですか。',
    'Hidangan urutan ke-3 setelah sup pada Kaiseki Ryōri dan pada Course Barat (洋食) masing-masing adalah?',
    [
      ['和食③：お造り ／ 洋食③：魚料理', 'わしょく：おつくり ／ ようしょく：さかなりょうり', 'Washoku ③: Otsukuri (sashimi) / Youshoku ③: Sajian Ikan (魚料理)'],
      ['和食③：揚物 ／ 洋食③：デザート', 'あげもの ／ でざーと', 'Washoku: Gorengan / Youshoku: Dessert'],
      ['和食③：水菓子 ／ 洋食③：オードブル', 'みずがし ／ おーどぶる', 'Washoku: Buah / Youshoku: Pembuka'],
      ['和食③：酢の物 ／ 洋食③：コーヒー', 'すのもの ／ こーひー', 'Washoku: Asam / Youshoku: Kopi'],
    ],
    0,
    'Kaiseki: ①前菜 → ②椀盛 → ③お造り → ④焼き物 → ⑤煮物 → ⑥揚物 → ⑦酢の物 → ⑧ごはん/香の物 → ⑨水菓子. Youshoku: ①オードブル → ②スープ → ③魚料理 → ④肉料理 → ⑤デザート → ⑥コーヒー.',
    'Setelah sup: Washoku = Otsukuri (sashimi); Youshoku = Hidangan Ikan.'
  ),
  q(
    'hotel-prac-27',
    'Hari 17 · Kasus Lingkungan, Fasilitas & Feedback Tamu',
    'Pilih aksi karyawan yang sesuai ketika tamu lanjut usia mengusulkan pemasangan pegangan tangga.',
    '【ケース】高齢のお客様から「大浴場の入り口に手すりがあると助かります」とお声をいただきました。どう対応しますか。',
    'Kasus: Seorang tamu lansia berkata "Akan sangat terbantu jika ada pegangan tangan (手すり) di pintu masuk pemandian". Bagaimana langkah staf yang tepat?',
    [
      ['ご意見に感謝を述べ、その内容を記録したうえで、施設をより良くする提案として施設担当者に報告する', 'ないようをきろくしてしせつたんとうしゃにていあんする', 'Ucapkan terima kasih, catat masukan tamu secara lengkap, dan sampaikan sebagai usulan perbaikan kepada penanggung jawab fasilitas'],
      ['「予算がないので無理です」とその場で言い放つ', 'むりですといいはないつ', 'Langsung menolak karena alasan anggaran'],
      ['話を聞いただけで記録せず忘れる', 'きろくせずわすれる', 'Mendengarkan tanpa mencatat atau melapor'],
      ['自分で市販のプラスチック棒をテープで貼る', 'てーぷではる', 'Memasang sendiri barang darurat secara tidak aman'],
    ],
    0,
    'Bab 05 Bagian Fasilitas hal. 50 & 63: Apabila ada permintaan atau masukan terkait pemasangan pegangan/ramp (手すり・スロープ), staf wajib mencatat isi permintaan tersebut (記録する) dan menyampaikan usulan perbaikan ke 施設担当者.',
    'Catat + Usulkan ke 施設担当者 — bagian dari peningkatan Universal Design hotel!'
  ),
  q(
    'hotel-prac-28',
    'Hari 15 · Kasus Pemakaian Check-out & Layanan',
    'Pilih definisi tepat perbedaan antara 請求明細書 dan 領収書.',
    'フロントの会計業務で使われる「請求明細書」と「領収書」の役割の違いとして正しいものはどれですか。',
    'Apa perbedaan fungsi antara 請求明細書 dan 領収書 dalam proses check-out Front Office?',
    [
      ['請求明細書は支払い前に請求内訳（宿泊料・館内利用・税等）を見せて確認するもの、領収書は支払い後に発行し渡すもの', 'せいきゅうめいさいしょはしはらいまえにないようかくにん・りょうしゅうしょはしはらいごにはっこう', '請求明細書 (tagihan rinci) diperlihatkan SEBELUM bayar untuk konfirmasi; 領収書 (kwitansi) diberikan SETELAH pembayaran selesai'],
      ['どちらもチェックイン時の予約確認書のことである', 'よやくかくにんしょ', 'Keduanya adalah surat konfirmasi booking'],
      ['領収書は支払い前に必ず先に渡す必要がある', 'しはらいまえにわたす', 'Kwitansi diberikan sebelum tamu membayar'],
      ['請求明細書には宿泊料金以外の館内利用を絶対に書いてはいけない', 'かんないりようをかいてはいけない', 'Tidak boleh mencantumkan pemakaian minibar/room service'],
    ],
    0,
    'Sesuai Bab 01 Bagian 4.B (会計): Rincian tagihan (請求明細書) dicetak untuk memperlihatkan biaya menginap + 館内利用 + service charge + pajak sebelum bayar. Setelah lunas, barulah kwitansi (領収書) diberikan kecuali ditolak tamu.',
    'Sebelum bayar = 請求明細書; Sesudah bayar = 領収書.'
  ),
  q(
    'hotel-prac-29',
    'Hari 16 · Kasus Ruang Makan & Kata Istilah (ソムリエ)',
    'Pilih definisi dan tugas tepat dari profesi ソムリエ dan jenis minuman yang direkomendasikannya.',
    'レストランにおける「ソムリエ」の役割として最も適切な説明はどれですか。',
    'Apa peran profesi Sommelier (ソムリエ) di restoran hotel?',
    [
      ['ワインに関する専門的知識を持ち、料理やお客様の好みに合わせて最適なワインの選択を提案する専門職', 'わいんにかんするせんもんてきちしきをもちさいてきなわいんをていあんするせんもんしょく', 'Tenaga ahli wine yang merekomendasikan pilihan wine terbaik sesuai makanan & selera tamu'],
      ['客室のシーツ交換とトイレ清掃を専門とする職種', 'しーつこうかんのせんもんしょく', 'Staf khusus kebersihan tempat tidur'],
      ['ホテルのウェブサイトSEOを管理するIT技術者', 'あいーてぃーぎじゅつしゃ', 'Teknisi IT situs web hotel'],
      ['非常階段の防火扉を点検する消防士', 'しょうぼうし', 'Petugas pemadam kebakaran'],
    ],
    0,
    'Bab 04: ソムリエ memiliki pengetahuan mendalam tentang jenis anggur (Merlot, Cabernet Sauvignon, Pinot Noir, Syrah untuk merah; Chardonnay, Riesling, Sauvignon Blanc untuk putih) dan karakteristik daerah asal (Bordeaux, Burgundy, California) guna meningkatkan pengalaman bersantap.',
    'Sommelier = ahli wine & pairing hidangan (洋食).'
  ),
  q(
    'hotel-prac-30',
    'Hari 17 · Evaluasi Komprehensif Hari 15–17 (Prioritas Keselamatan)',
    'Urutkan prioritas tindakan bila terjadi keadaan darurat beruntun di hotel.',
    '宿泊施設のあらゆる業務において、万が一の緊急事態が発生した際に何より最優先すべき原則は何ですか。',
    'Dalam seluruh operasional SSW Perhotelan 1 & 2, prinsip apa yang selalu menjadi prioritas tertinggi di atas segalanya saat kondisi darurat?',
    [
      ['お客様の安全確保と冷静・迅速な避難・通報（および従業員自身の安全確保）', 'おきゃくさまのあんぜんかくほとれいせい・じんそくなひなんつうほう', 'Keselamatan jiwa tamu (serta keselamatan diri staf) melalui evakuasi tenang, cepat, dan pelaporan darurat yang akurat'],
      ['まずホテルのパソコンや装飾品を片付けてからお客様を案内する', 'ぱそこんをかたづけてから', 'Menyelamatkan barang inventaris kantor terlebih dahulu'],
      ['口コミの評価が下がらないように消防署への通報を遅らせる', 'つうほうをおくらせる', 'Menunda melapor ke 119 demi reputasi hotel'],
      ['売上計算と領収書の発行を終わらせてから避難する', 'りょうしゅうしょをはっこうしてからひなん', 'Menyelesaikan tagihan kasir sebelum evakuasi'],
    ],
    0,
    'Bab 05 menegaskan bahwa menjaga nyawa serta keselamatan tamu dari berbagai risiko adalah tanggung jawab utama di atas pertimbangan materi atau reputasi.',
    'Safety First: nyawa & keselamatan selalu lebih utama daripada barang, biaya, atau prosedur administratif.'
  ),
];
