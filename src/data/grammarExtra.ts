import { GrammarItem } from '../types/study';

export const GRAMMAR_EXTRA: GrammarItem[] = [
  {
    id: 'g_15',
    pattern: '〜は / 〜が (あります・います)',
    title: 'Topic vs Subject & Existence (There is / are)',
    category: 'Particles & Basics',
    level: 'A1',
    formation: 'Topic + は / Subject + が + あります (inanimate) or います (animate)',
    explanation: 'は marks the overall topic ("As for X..."), while が identifies new information, abilities, likes, or things that exist with あります (objects/places) and います (people/animals).',
    contextNote: 'Never use います for plants, cars, or rooms, and never use あります for family members or pets (unless talking about scheduled events like 会議があります).',
    examples: [
      {
        jp: '駅の前に大きい銀行があります。',
        reading: 'えきの まえに おおきい ぎんこうが あります。',
        en: 'There is a big bank in front of the station.',
        scenario: 'Giving directions'
      },
      {
        jp: '事務所の中に田中さんがいますか。',
        reading: 'じむしょの なかに たなかさんが いますか。',
        en: 'Is Mr. Tanaka inside the office?',
        scenario: 'Workplace check-in'
      }
    ],
    exercises: [
      {
        id: 'ge_15a',
        grammarId: 'g_15',
        promptBefore: '受付のところに店員',
        promptAfter: 'いますよ。',
        promptReading: 'うけつけの ところに てんいん [ ___ ] いますよ。',
        promptEn: 'There is a store clerk over at the reception desk.',
        options: ['が', 'を', 'で', 'へ'],
        correctIndex: 0,
        explanation: 'Existence verbs (います / あります) mark the existing person or object with が.'
      },
      {
        id: 'ge_15b',
        grammarId: 'g_15',
        promptBefore: '部屋の中に冷蔵庫とエアコンが',
        promptAfter: '。',
        promptReading: 'へやの なかに れいぞうこと エアコンが [ ___ ]。',
        promptEn: 'There is a refrigerator and an air conditioner in the room.',
        options: ['あります', 'います', 'します', 'なります'],
        correctIndex: 0,
        explanation: 'Inanimate appliances (refrigerator, AC) always take あります.'
      }
    ]
  },
  {
    id: 'g_16',
    pattern: '〜を / 〜で / 〜に / 〜へ',
    title: 'Action Object, Place of Action & Destination Particles',
    category: 'Particles & Basics',
    level: 'A1',
    formation: 'Object + を / Action Place or Tool + で / Specific Time or Destination + に・へ',
    explanation: 'Distinguishes where an action happens (で), what tool/language is used (で), what object receives the action (を), and the destination or exact time point (に / へ).',
    contextNote: 'Classic JFT trap: static existence uses に (部屋にいます = is in the room), while active events/actions use で (食堂で食べます = eat at the cafeteria).',
    examples: [
      {
        jp: '毎朝、バスで工場へ通っています。',
        reading: 'まいあさ、バスで こうじょうへ かよっています。',
        en: 'Every morning I commute to the factory by bus.',
        scenario: 'Commuting'
      },
      {
        jp: '休憩室でお弁当を食べました。',
        reading: 'きゅうけいしつで おべんとうを たべました。',
        en: 'I ate my bento in the break room.',
        scenario: 'Lunch break'
      }
    ],
    exercises: [
      {
        id: 'ge_16a',
        grammarId: 'g_16',
        promptBefore: '日本語の教室',
        promptAfter: '漢字のテストを受けました。',
        promptReading: 'にほんごの きょうしつ [ ___ ] かんじの テストを うけました。',
        promptEn: 'I took a kanji test in the Japanese classroom.',
        options: ['で', 'に', 'へ', 'を'],
        correctIndex: 0,
        explanation: 'Taking a test is an active event at a location, so the location takes で.'
      },
      {
        id: 'ge_16b',
        grammarId: 'g_16',
        promptBefore: '来週の月曜日',
        promptAfter: '新しい人が来ます。',
        promptReading: 'らいしゅうの げつようび [ ___ ] あたらしい ひとが きます。',
        promptEn: 'A new person is coming next Monday.',
        options: ['に', 'で', 'を', 'から'],
        correctIndex: 0,
        explanation: 'Days of the week and specific times take に (whereas 今日・明日・来週 alone do not).'
      }
    ]
  },
  {
    id: 'g_17',
    pattern: '〜から〜まで / 〜までに',
    title: 'Duration Range vs Deadline (From–Until vs By)',
    category: 'Particles & Basics',
    level: 'A1',
    formation: 'Start + から + End + まで (continuous) / Deadline + までに (one-time completion)',
    explanation: 'から〜まで describes a continuous span of time or distance ("from A until B"), while までに sets a strict deadline before which an action must finish ("by B").',
    contextNote: 'Tested constantly in JFT workplace & reading memos! "Submit by 5:00" MUST be 五時までに出す (until 5:00 would imply submitting continuously until 5:00!).',
    examples: [
      {
        jp: 'この銀行は午前九時から午後三時まで開いています。',
        reading: 'この ぎんこうは ごぜん くじから ごご さんじまで あいています。',
        en: 'This bank is open from 9:00 AM until 3:00 PM.',
        scenario: 'Business hours sign'
      },
      {
        jp: 'レポートは来週の水曜日までに提出してください。',
        reading: 'レポートは らいしゅうの すいようびまでに ていしゅつして ください。',
        en: 'Please submit the report by next Wednesday.',
        scenario: 'Deadline instruction'
      }
    ],
    exercises: [
      {
        id: 'ge_17a',
        grammarId: 'g_17',
        promptBefore: '燃えるゴミは朝八時',
        promptAfter: '出してください。',
        promptReading: 'もえるゴミは あさ はちじ [ ___ ] だして ください。',
        promptEn: 'Please put out burnable trash by 8:00 AM.',
        options: ['までに', 'まで', 'から', 'ごろ'],
        correctIndex: 0,
        explanation: 'Putting out trash is a one-time deadline action, so it requires までに ("by 8:00").'
      },
      {
        id: 'ge_17b',
        grammarId: 'g_17',
        promptBefore: '昼休みは十二時',
        promptAfter: '一時までです。',
        promptReading: 'ひるやすみは じゅうにじ [ ___ ] いちじまでです。',
        promptEn: 'Lunch break is from 12:00 until 1:00.',
        options: ['から', 'まで', 'までに', 'より'],
        correctIndex: 0,
        explanation: 'Starting point pairs with まで using から (12時から1時まで).'
      }
    ]
  },
  {
    id: 'g_18',
    pattern: '〜ています',
    title: 'Ongoing Action, Habit, or Resulting State',
    category: 'Time & Sequence',
    level: 'A1',
    formation: 'Verb て-form + います (negative: 〜ていません)',
    explanation: 'Covers three A1–A2 essentials: (1) an action happening right now ("is eating"), (2) a repeated habit/job ("works at..."), and (3) a continuing state ("is married", "lives in", "knows").',
    contextNote: 'Remember that 住む (live), 働く (work), 持つ (have), 知る (know), 結婚する (be married), and 着る/はく/かける (wearing) MUST use 〜ています for present states.',
    examples: [
      {
        jp: '今、東京の食品工場で働いています。',
        reading: 'いま、とうきょうの しょくひん こうじょうで はたらいています。',
        en: 'Right now I am working at a food factory in Tokyo.',
        scenario: 'Self-introduction'
      },
      {
        jp: '店長は今、電話で話しています。',
        reading: 'てんちょうは いま、でんわで はなしています。',
        en: 'The store manager is talking on the phone right now.',
        scenario: 'Workplace status'
      }
    ],
    exercises: [
      {
        id: 'ge_18a',
        grammarId: 'g_18',
        promptBefore: '私は青い作業服を',
        promptAfter: '。',
        promptReading: 'わたしは あおい さぎょうふくを [ ___ ]。',
        promptEn: 'I am wearing a blue work uniform.',
        options: ['着ています', '着ます', '着ました', '着たいです'],
        correctIndex: 0,
        explanation: 'Describing what someone is currently wearing uses て-form + います: 着ています.'
      },
      {
        id: 'ge_18b',
        grammarId: 'g_18',
        promptBefore: '田中さんの電話番号を',
        promptAfter: 'か。— いいえ、知りません。',
        promptReading: 'たなかさんの でんわばんごうを [ ___ ] か。— いいえ、しりません。',
        promptEn: 'Do you know Mr. Tanaka’s phone number? — No, I don’t.',
        options: ['知っています', '知ります', '知りました', '知っていました'],
        correctIndex: 0,
        explanation: 'Asking "Do you know?" uses 知っていますか (while negative answers use 知りません).'
      }
    ]
  },
  {
    id: 'g_19',
    pattern: '〜たいです / 〜てほしいです',
    title: 'Personal Desire vs Wishing Someone Else to Act',
    category: 'Requests & Offers',
    level: 'A1',
    formation: 'Verb ます-stem + たいです (own wish) / Verb て-form + ほしいです (wish for others)',
    explanation: 'Use 〜たいです to express what YOU want to do (conjugates like an い-adjective: 〜たくないです, 〜たかったです). Use 〜てほしいです when hoping someone else does something.',
    contextNote: 'Never use 〜たいです to state what a third person wants directly; use 〜たがっています or 〜たいと言っていました instead.',
    examples: [
      {
        jp: '休みの日に京都へ旅行に行きたいです。',
        reading: 'やすみの ひに きょうとへ りょこうに いきたいです。',
        en: 'I want to go on a trip to Kyoto on my day off.',
        scenario: 'Sharing weekend plans'
      },
      {
        jp: '遅れるときは、必ず電話で連絡してほしいです。',
        reading: 'おくれる ときは、かならず でんわで れんらくして ほしいです。',
        en: 'When you are going to be late, I want you to definitely call.',
        scenario: 'Supervisor expectation'
      }
    ],
    exercises: [
      {
        id: 'ge_19a',
        grammarId: 'g_19',
        promptBefore: '疲れたので、今日は早く家に',
        promptAfter: '。',
        promptReading: 'つかれたので、きょうは はやく いえに [ ___ ]。',
        promptEn: 'Because I am tired, I want to go home early today.',
        options: ['帰りたいです', '帰るたいです', '帰ってたいです', '帰してほしいです'],
        correctIndex: 0,
        explanation: '帰ります -> ます-stem 帰り + たいです = 帰りたいです ("want to return home").'
      },
      {
        id: 'ge_19b',
        grammarId: 'g_19',
        promptBefore: '日本の温泉に一度',
        promptAfter: 'と思っています。',
        promptReading: 'にほんの おんせんに いちど [ ___ ] と おもっています。',
        promptEn: 'I am thinking I would like to try entering a Japanese hot spring once.',
        options: ['入ってみたい', '入ってみるたい', '入りほしい', '入ってほしい'],
        correctIndex: 0,
        explanation: 'Combine 〜てみる (try doing) + たい -> 入ってみたい ("want to try entering").'
      }
    ]
  },
  {
    id: 'g_20',
    pattern: '〜てください / 〜ないでください',
    title: 'Polite Requests & Polite Negative Requests',
    category: 'Requests & Offers',
    level: 'A1',
    formation: 'Verb て-form + ください ("Please do") / Verb ない-form + でください ("Please do not")',
    explanation: 'Standard polite way to ask someone to do or refrain from doing an action in signs, instructions, and everyday conversation.',
    contextNote: 'Notice that 〜ないでください is softer than 〜てはいけません when giving friendly reminders or safety cautions on posters.',
    examples: [
      {
        jp: 'この紙に名前と電話番号を書いてください。',
        reading: 'この かみに なまえと でんわばんごうを かいて ください。',
        en: 'Please write your name and phone number on this paper.',
        scenario: 'Filling out a form'
      },
      {
        jp: '機械が動いている間は、絶対に触らないでください。',
        reading: 'きかいが うごいている あいだは、ぜったいに さわらないで ください。',
        en: 'While the machine is running, please do not touch it under any circumstances.',
        scenario: 'Factory safety briefing'
      }
    ],
    exercises: [
      {
        id: 'ge_20a',
        grammarId: 'g_20',
        promptBefore: 'まだ熱いので、すぐ',
        promptAfter: '。少し冷ましてから飲んでください。',
        promptReading: 'まだ あついので、すぐ [ ___ ]。すこし さましてから のんで ください。',
        promptEn: 'Since it is still hot, please do not drink it right away. Drink it after letting it cool.',
        options: ['飲まないでください', '飲まなくていいです', '飲んでください', '飲むないでください'],
        correctIndex: 0,
        explanation: 'Polite negative request uses the ない-form (飲まない) + でください.'
      },
      {
        id: 'ge_20b',
        grammarId: 'g_20',
        promptBefore: 'すみません、この漢字の読み方を',
        promptAfter: '。',
        promptReading: 'すみません、この かんじの よみかたを [ ___ ]。',
        promptEn: 'Excuse me, please teach me how to read this kanji.',
        options: ['教えてください', '教えないでください', '教えておきます', '教えたことがあります'],
        correctIndex: 0,
        explanation: '教える (Group 2) -> て-form 教えて + ください.'
      }
    ]
  },
  {
    id: 'g_21',
    pattern: '〜ましょう / 〜ませんか',
    title: 'Invitations & Offers (Let’s... / Won’t you...?)',
    category: 'Requests & Offers',
    level: 'A1',
    formation: 'Verb ます-stem + ましょう(か) / Verb ます-stem + ませんか',
    explanation: '〜ませんか politely invites someone ("Would you like to...?"). 〜ましょう says "Let’s do X", and 〜ましょうか offers help ("Shall I...?") or proposes an idea.',
    contextNote: 'When declining a 〜ませんか invitation in Japanese, avoid saying flat 「いいえ」; say 「すみません、その日はちょっと用事があって…」.',
    examples: [
      {
        jp: '週末、一緒に晩ご飯を食べに行きませんか。',
        reading: 'しゅうまつ、いっしょに ばんごはんを たべに いきませんか。',
        en: 'Won’t you go eat dinner together on the weekend?',
        scenario: 'Inviting a coworker'
      },
      {
        jp: '荷物が重そうですね。私が持ちましょうか。',
        reading: 'にもつが おもそうですね。わたしが もちましょうか。',
        en: 'Your bag looks heavy. Shall I carry it?',
        scenario: 'Offering assistance'
      }
    ],
    exercises: [
      {
        id: 'ge_21a',
        grammarId: 'g_21',
        promptBefore: 'A「駅まで道が分かりませんか。地図を',
        promptAfter: '。」 B「ありがとうございます。」',
        promptReading: 'A「えきまで みちが わかりませんか。ちずを [ ___ ]。」 B「ありがとう ございます。」',
        promptEn: 'A: "Don’t you know the way to the station? Shall I draw a map?" B: "Thank you."',
        options: ['書きましょうか', '書きませんか', '書かないでください', '書きたいですか'],
        correctIndex: 0,
        explanation: 'Offering to do something for someone uses 〜ましょうか ("Shall I...?").'
      },
      {
        id: 'ge_21b',
        grammarId: 'g_21',
        promptBefore: '十二時になりましたね。そろそろ昼ご飯を',
        promptAfter: '。',
        promptReading: 'じゅうにじに なりましたね。そろそろ ひるごはんを [ ___ ]。',
        promptEn: 'It’s 12 o’clock now. Let’s eat lunch soon.',
        options: ['食べましょう', '食べませんでした', '食べてはいけません', '食べなくてもいいです'],
        correctIndex: 0,
        explanation: 'Suggesting a shared immediate action uses 〜ましょう ("Let’s eat").'
      }
    ]
  },
  {
    id: 'g_22',
    pattern: '〜ことができます / 可能形',
    title: 'Ability & Possibility (Can / Be able to)',
    category: 'Experience & Ability',
    level: 'A1',
    formation: 'Verb Dictionary form + ことができます (or Potential Verb: 〜られる / 〜える / できる)',
    explanation: 'Expresses either personal skill ("I can speak Japanese") or situational possibility ("You can pay by card here").',
    contextNote: 'Remember that potential forms take particle が (not を) for the object: 日本語が話せます / 漢字を読むことができます.',
    examples: [
      {
        jp: 'この自動販売機はクレジットカードを使うことができます。',
        reading: 'この じどうはんばいきは クレジットカードを つかう ことが できます。',
        en: 'You can use a credit card at this vending machine.',
        scenario: 'Using facilities'
      },
      {
        jp: '私は車の運転ができますが、日本の免許はまだ持っていません。',
        reading: 'わたしは くるまの うんてんが できますが、にほんの めんきょは まだ もっていません。',
        en: 'I can drive a car, but I do not have a Japanese license yet.',
        scenario: 'Job interview'
      }
    ],
    exercises: [
      {
        id: 'ge_22a',
        grammarId: 'g_22',
        promptBefore: 'コンビニのコピー機で住民票を',
        promptAfter: '。',
        promptReading: 'コンビニの コピーきで じゅうみんひょうを [ ___ ]。',
        promptEn: 'You can print a residence certificate at a convenience store copier.',
        options: ['印刷することができます', '印刷したことがあります', '印刷してしまいます', '印刷してみます'],
        correctIndex: 0,
        explanation: 'Dictionary form (印刷する) + ことができます expresses possibility/capability.'
      },
      {
        id: 'ge_22b',
        grammarId: 'g_22',
        promptBefore: 'ひらがなとカタカナは全部',
        promptAfter: '。',
        promptReading: 'ひらがなと カタカナは ぜんぶ [ ___ ]。',
        promptEn: 'I can read all of hiragana and katakana.',
        options: ['読めます', '読みます', '読まれます', '読ませます'],
        correctIndex: 0,
        explanation: 'Potential form of 読む (Group 1) changes -mu to -me + ます -> 読めます ("can read").'
      }
    ]
  },
  {
    id: 'g_23',
    pattern: '〜てから / 〜前に',
    title: 'Sequence of Actions (After doing A / Before doing B)',
    category: 'Time & Sequence',
    level: 'A1',
    formation: 'Verb1 て-form + から、Verb2 / Verb2 Dictionary form (or Noun + の) + 前に、Verb1',
    explanation: 'Specifies strict order between two events. 〜てから means "after finishing A, do B". 〜前に means "before doing B, do A".',
    contextNote: 'Careful! 前に ALWAYS attaches to the DICTIONARY form even when the whole sentence is in the past tense: 寝る前に歯を磨きました ("Before sleeping, I brushed my teeth").',
    examples: [
      {
        jp: '工場に入る前に、必ず手を洗って消毒します。',
        reading: 'こうじょうに はいる まえに、かならず てを あらって しょうどくします。',
        en: 'Before entering the factory, we always wash and sanitize our hands.',
        scenario: 'Hygiene rule'
      },
      {
        jp: '薬を飲んでから、少し休んだほうがいいですよ。',
        reading: 'くすりを のんでから、すこし やすんだ ほうが いいですよ。',
        en: 'After taking your medicine, you should rest a little.',
        scenario: 'Health advice'
      }
    ],
    exercises: [
      {
        id: 'ge_23a',
        grammarId: 'g_23',
        promptBefore: '昨日、家へ',
        promptAfter: '、すぐ晩ご飯を作りました。',
        promptReading: 'きのう、いえへ [ ___ ]、すぐ ばんごはんを つくりました。',
        promptEn: 'Yesterday, after returning home, I made dinner right away.',
        options: ['帰ってから', '帰る前に', '帰りながら', '帰ったのに'],
        correctIndex: 0,
        explanation: 'Returning home happened first, then cooking: て-form + から = 帰ってから.'
      },
      {
        id: 'ge_23b',
        grammarId: 'g_23',
        promptBefore: '日本へ',
        promptAfter: '、六か月間日本語を勉強しました。',
        promptReading: 'にほんへ [ ___ ]、ろっかげつかん にほんごを べんきょうしました。',
        promptEn: 'Before coming to Japan, I studied Japanese for six months.',
        options: ['来る前に', '来た前に', '来てから', '来て前に'],
        correctIndex: 0,
        explanation: '〜前に always attaches to the plain dictionary form (来る), never the past form!'
      }
    ]
  },
  {
    id: 'g_24',
    pattern: '〜とき',
    title: 'When / At the Time of (Present vs Past Verb Nuance)',
    category: 'Time & Sequence',
    level: 'A2',
    formation: 'Verb Plain form / い-adj / な-adj + な / Noun + の + とき',
    explanation: 'Connects a time clause ("when..."). With verbs: Dictionary form + とき means BEFORE or ON THE WAY to the action; た-form + とき means AFTER arriving/finishing.',
    contextNote: 'Classic JFT distinction: 「日本へ来るとき、飛行機の中で寝ました」(on the flight to Japan) vs 「日本へ来たとき、空港で写真を撮りました」(after arriving in Japan).',
    examples: [
      {
        jp: '部屋を出るとき、電気とエアコンを消してください。',
        reading: 'へやを でるとき、でんきと エアコンを けして ください。',
        en: 'When leaving the room, please turn off the lights and AC.',
        scenario: 'Energy saving rule'
      },
      {
        jp: '国へ帰ったとき、友達に会うつもりです。',
        reading: 'くにへ かえった とき、ともだちに あう つもりです。',
        en: 'When I get back to my country, I intend to meet my friends.',
        scenario: 'Future vacation plan'
      }
    ],
    exercises: [
      {
        id: 'ge_24a',
        grammarId: 'g_24',
        promptBefore: '暇',
        promptAfter: '、よく音楽を聞いたり、ゲームをしたりします。',
        promptReading: 'ひま [ ___ ]、よく おんがくを きいたり、ゲームを したりします。',
        promptEn: 'When I am free, I often listen to music, play games, and so on.',
        options: ['なとき', 'のとき', 'とき', 'だとき'],
        correctIndex: 0,
        explanation: '暇 is a な-adjective, so it requires な before とき: 暇なとき.'
      },
      {
        id: 'ge_24b',
        grammarId: 'g_24',
        promptBefore: '道が',
        promptAfter: '、交番の警察官に聞いてみましょう。',
        promptReading: 'みちが [ ___ ]、こうばんの けいさつかんに きいてみましょう。',
        promptEn: 'When you don’t know the way, let’s try asking the police officer at the koban.',
        options: ['わからないとき', 'わかってとき', 'わからなかったのとき', 'わからないなとき'],
        correctIndex: 0,
        explanation: 'Verb plain negative (わからない) attaches directly to とき.'
      }
    ]
  },
  {
    id: 'g_25',
    pattern: '〜たら / 〜と',
    title: 'Conditionals (If / When X happens)',
    category: 'Reasons & Conditions',
    level: 'A2',
    formation: 'Verb た-form + ら (〜たら) / Verb Dictionary form + と',
    explanation: '〜たら expresses "if/when X is fulfilled, Y" (works with commands, requests, and invitations!). 〜と expresses automatic/natural results or map directions ("turn right and you’ll see...").',
    contextNote: 'Important rule: NEVER follow 〜と with requests/commands like 〜てください or 〜ましょう! For directions + request, use 〜たら ("when you cross, please turn...").',
    examples: [
      {
        jp: '駅に着いたら、電話をかけてください。',
        reading: 'えきに ついたら、でんわを かけて ください。',
        en: 'When you arrive at the station, please give me a call.',
        scenario: 'Meeting up'
      },
      {
        jp: 'このボタンを押すと、お釣りが出ます。',
        reading: 'この ボタンを おすと、おつりが でます。',
        en: 'When you press this button, change comes out.',
        scenario: 'Using a ticket machine'
      }
    ],
    exercises: [
      {
        id: 'ge_25a',
        grammarId: 'g_25',
        promptBefore: '仕事が',
        promptAfter: '、一緒にスーパーへ行きませんか。',
        promptReading: 'しごとが [ ___ ]、いっしょに スーパーへ いきませんか。',
        promptEn: 'Once work finishes, won’t you go to the supermarket together?',
        options: ['終わったら', '終わると', '終わるなら', '終わったり'],
        correctIndex: 0,
        explanation: 'Because the second clause is an invitation (〜ませんか), use 〜たら (終わったら), not 〜と.'
      },
      {
        id: 'ge_25b',
        grammarId: 'g_25',
        promptBefore: '春に',
        promptAfter: '、日本のあちこちで桜が咲きます。',
        promptReading: 'はるに [ ___ ]、にほんの あちこちで さくらが さきます。',
        promptEn: 'When spring comes, cherry blossoms bloom here and there in Japan.',
        options: ['なると', 'なっては', 'なっても', 'なるのに'],
        correctIndex: 0,
        explanation: 'Natural, inevitable seasonal results take Dictionary form + と (春になると).'
      }
    ]
  },
  {
    id: 'g_26',
    pattern: '〜のに / 〜ても',
    title: 'Contrast & Concession (Even though vs Even if)',
    category: 'Reasons & Conditions',
    level: 'A2',
    formation: 'Plain form + のに (Noun/な-adj take な + のに) / て-form + も',
    explanation: '〜のに states an unexpected factual contrast ("Even though I studied, I failed"). 〜ても expresses "even if" for hypothetical or general conditions ("Even if it rains, I will go").',
    contextNote: 'Use 〜のに when the first event ALREADY happened and the result feels surprising or disappointing; use 〜ても for "no matter what / even if".',
    examples: [
      {
        jp: '目覚まし時計をかけたのに、起きれませんでした。',
        reading: 'めざましどけいを かけたのに、おきれませんでした。',
        en: 'Even though I set my alarm clock, I could not wake up.',
        scenario: 'Being late'
      },
      {
        jp: '雨が降っても、明日のイベントは中止になりません。',
        reading: 'あめが ふっても、あしたの イベントは ちゅうしに なりません。',
        en: 'Even if it rains, tomorrow’s event will not be canceled.',
        scenario: 'Event notice'
      }
    ],
    exercises: [
      {
        id: 'ge_26a',
        grammarId: 'g_26',
        promptBefore: '高い薬を飲んだ',
        promptAfter: '、まだ熱が下がりません。',
        promptReading: 'たかい くすりを のんだ [ ___ ]、まだ ねつが さがりません。',
        promptEn: 'Even though I took expensive medicine, my fever still hasn’t gone down.',
        options: ['のに', 'ので', 'から', 'ながら'],
        correctIndex: 0,
        explanation: 'Unexpected contrast between taking medicine and fever not dropping uses 〜のに.'
      },
      {
        id: 'ge_26b',
        grammarId: 'g_26',
        promptBefore: '日曜日',
        promptAfter: '、このスーパーは普通に開いています。',
        promptReading: 'にちようび [ ___ ]、この スーパーは ふつうに あいています。',
        promptEn: 'Even on Sundays ("even if it is Sunday"), this supermarket is open normally.',
        options: ['でも', 'のに', 'ので', 'なら'],
        correctIndex: 0,
        explanation: 'Nouns and な-adjectives take でも ("even if it is Sunday") for 〜ても.'
      }
    ]
  },
  {
    id: 'g_27',
    pattern: '〜より〜のほうが / 一番',
    title: 'Comparisons & Superlatives (More than / The most)',
    category: 'Comparison & Nuance',
    level: 'A1',
    formation: 'B より A のほうが + Adj / Group の中で + X が一番 + Adj',
    explanation: 'Compares two items ("A is more ~ than B") or identifies the top choice inside a category ("Within X, Y is the most ~").',
    contextNote: 'When asking a choice question between two options, use 「AとBと、どちらが〜ですか」 and reply 「Aのほうが〜です」.',
    examples: [
      {
        jp: 'バスより電車のほうが時間が正確で速いです。',
        reading: 'バスより でんしゃの ほうが じかんが せいかくで はやいです。',
        en: 'Trains are more punctual and faster than buses.',
        scenario: 'Comparing transit'
      },
      {
        jp: '一年の中で、秋が一番過ごしやすいと思います。',
        reading: 'いちねんの なかで、あきが いちばん すごしやすいと おもいます。',
        en: 'Out of the whole year, I think autumn is the most comfortable season.',
        scenario: 'Talking about weather'
      }
    ],
    exercises: [
      {
        id: 'ge_27a',
        grammarId: 'g_27',
        promptBefore: '電車とバスと、',
        promptAfter: 'が早いですか。— 電車のほうが早いです。',
        promptReading: 'でんしゃと バスと、[ ___ ] が はやいですか。— でんしゃの ほうが はやいです。',
        promptEn: 'Between the train and the bus, which one is faster? — The train is faster.',
        options: ['どちら', 'どれ', 'どこ', 'だれ'],
        correctIndex: 0,
        explanation: 'Comparing two options uses どちら ("which of the two"); three or more uses どれ / どれが一番.'
      },
      {
        id: 'ge_27b',
        grammarId: 'g_27',
        promptBefore: '東京は私の国',
        promptAfter: '冬が寒いです。',
        promptReading: 'とうきょうは わたしの くに [ ___ ] ふゆが さむいです。',
        promptEn: 'In Tokyo, winter is colder than in my home country.',
        options: ['より', 'ほど', 'まで', 'から'],
        correctIndex: 0,
        explanation: 'Mark the baseline being compared against with より ("than my home country").'
      }
    ]
  },
  {
    id: 'g_28',
    pattern: '〜と思います / 〜でしょうか',
    title: 'Expressing Opinions & Polite Wonderings',
    category: 'Comparison & Nuance',
    level: 'A2',
    formation: 'Plain form + と思います / Plain form (or Noun/な-adj stem) + でしょうか',
    explanation: '〜と思います softens personal judgments ("I think that..."). 〜でしょうか asks a polite, tentative question ("I wonder if... / Could it be...?").',
    contextNote: 'Remember Noun/な-adjective take だ before と思います (e.g., 明日は雨だと思います), whereas they drop だ before でしょうか (明日も雨でしょうか).',
    examples: [
      {
        jp: 'この説明書はとても分かりやすいと思います。',
        reading: 'この せつめいしょは とても わかりやすいと おもいます。',
        en: 'I think this instruction manual is very easy to understand.',
        scenario: 'Giving feedback'
      },
      {
        jp: 'すみません、このバスは市役所に行きますでしょうか。',
        reading: 'すみません、この バスは しやくしょに いきますでしょうか。',
        en: 'Excuse me, would this bus happen to go to City Hall?',
        scenario: 'Asking a stranger politely'
      }
    ],
    exercises: [
      {
        id: 'ge_28a',
        grammarId: 'g_28',
        promptBefore: '日本の夏は私の国より少し',
        promptAfter: 'と思います。',
        promptReading: 'にほんの なつは わたしの くに より すこし [ ___ ] と おもいます。',
        promptEn: 'I think summer in Japan is a bit hotter than in my country.',
        options: ['暑い', '暑いです', '暑かっただ', '暑く'],
        correctIndex: 0,
        explanation: 'Always use PLAIN form before と思います (い-adj stays 暑い, never 暑いですと思います!).'
      },
      {
        id: 'ge_28b',
        grammarId: 'g_28',
        promptBefore: '駅の近くは家賃が',
        promptAfter: 'と思います。',
        promptReading: 'えきの ちかくは やちんが [ ___ ] と おもいます。',
        promptEn: 'I think rent near the station is probably high.',
        options: ['高いだろう', '高いだ', '高いく', '高いで'],
        correctIndex: 0,
        explanation: 'Both 高い and 高いだろう (probably high) are valid plain forms before と思います.'
      }
    ]
  },
  {
    id: 'g_29',
    pattern: '〜てあげます / 〜てもらいます / 〜てくれます',
    title: 'Giving & Receiving Favors (Perspective Verbs)',
    category: 'Requests & Offers',
    level: 'A2',
    formation: 'Verb て-form + あげます (I give) / もらいます (I receive) / くれます (Someone gives to me)',
    explanation: 'Tracks who is doing a helpful favor for whom. 〜てもらいます means "I had X do a favor for me". 〜てくれます means "X kindly did a favor for me".',
    contextNote: 'High-frequency JFT Kaiwa trap! Never use 〜てあげます directly to a boss/stranger ("Let me help you" -> use 〜ましょうか). And when thanking someone who helped YOU, use 〜てくれてありがとう!',
    examples: [
      {
        jp: '道に迷ったとき、近所の人が駅まで案内してくれました。',
        reading: 'みちに まよった とき、きんじょの ひとが えきまで あんないして くれました。',
        en: 'When I got lost, a neighbor kindly guided me to the station.',
        scenario: 'Sharing a helpful story'
      },
      {
        jp: '分からない漢字を先輩に教えてもらいました。',
        reading: 'わからない かんじを せんぱいに おしえて もらいました。',
        en: 'I had my senior coworker teach me the kanji I didn’t know.',
        scenario: 'Workplace learning'
      }
    ],
    exercises: [
      {
        id: 'ge_29a',
        grammarId: 'g_29',
        promptBefore: '店長が私に新しい作業服を',
        promptAfter: '。',
        promptReading: 'てんちょうが わたしに あたらしい さぎょうふくを [ ___ ]。',
        promptEn: 'The store manager kindly gave me a new work uniform.',
        options: ['くれました', 'あげました', 'もらいました', 'さしあげました'],
        correctIndex: 0,
        explanation: 'When someone else gives something TO you (私に), always use くれます/くれました!'
      },
      {
        id: 'ge_29b',
        grammarId: 'g_29',
        promptBefore: '引っ越しの日、友達に荷物を',
        promptAfter: '。',
        promptReading: 'ひっこしの ひ、ともだちに にもつを [ ___ ]。',
        promptEn: 'On moving day, I had my friend help carry my luggage.',
        options: ['運んでもらいました', '運んであげました', '運んでくれました', '運びました'],
        correctIndex: 0,
        explanation: 'When the speaker is the subject receiving help FROM 友達に, use 〜てもらいました.'
      }
    ]
  },
  {
    id: 'g_30',
    pattern: '〜そうです (Hearsay) / 〜そうです (Appearance)',
    title: 'Hearsay ("I heard that...") vs Appearance ("Looks like...")',
    category: 'Comparison & Nuance',
    level: 'A2',
    formation: 'Plain form + そうです (Hearsay) / Verb ます-stem or Adj-stem + そうです (Appearance)',
    explanation: 'Two super-common JFT patterns sharing 〜そうです! (1) Attached to a full PLAIN sentence (especially with 〜によると): "I heard / according to X". (2) Attached to a STEM (降りそう, 美味しそう): "looks like it’s about to / looks delicious".',
    contextNote: 'Remember the stem exception: いい (good) becomes よさそう (looks good), and ない becomes なさそう (looks like there is none)!',
    examples: [
      {
        jp: '天気予報によると、明日は午後から雨が降るそうです。',
        reading: 'てんきよほうに よると、あしたは ごごから あめが ふるそうです。',
        en: 'According to the weather forecast, I heard it will rain from tomorrow afternoon.',
        scenario: 'Weather hearsay'
      },
      {
        jp: '雲が黒くなってきました。今にも雨が降りそうですね。',
        reading: 'くもが くろく なってきました。いまにも あめが ふりそうですね。',
        en: 'The clouds have turned dark. It looks like it might rain any moment now.',
        scenario: 'Visual observation'
      }
    ],
    exercises: [
      {
        id: 'ge_30a',
        grammarId: 'g_30',
        promptBefore: 'ニュースに',
        promptAfter: '、来月から電気代が上がるそうです。',
        promptReading: 'ニュースに [ ___ ]、らいげつから でんきだいが あがるそうです。',
        promptEn: 'According to the news, electricity bills will rise starting next month.',
        options: ['よると', 'すると', 'なって', 'ついて'],
        correctIndex: 0,
        explanation: '〜によると introduces the information source for hearsay 〜そうです.'
      },
      {
        id: 'ge_30b',
        grammarId: 'g_30',
        promptBefore: 'その箱は大きくて、とても',
        promptAfter: 'ですね。手伝いましょうか。',
        promptReading: 'その はこは おおきくて、とても [ ___ ] ですね。てつだいましょうか。',
        promptEn: 'That box is big and looks very heavy. Shall I help?',
        options: ['重そう', '重いそう', '重くそう', '重かったそう'],
        correctIndex: 0,
        explanation: 'Appearance 〜そう attaches to the adjective stem (drop い from 重い -> 重そう).'
      }
    ]
  }
];
