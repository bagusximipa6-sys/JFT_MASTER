import { GrammarItem } from '../types/study';
import { GRAMMAR_EXTRA } from './grammarExtra';

const GRAMMAR_BASE: GrammarItem[] = [
  {
    id: 'g_01',
    pattern: '〜てはいけません',
    title: 'Prohibition (Must not / Not allowed)',
    category: 'Permission & Rules',
    formation: 'Verb て-form + はいけません (casual: 〜ちゃだめ)',
    explanation: 'Expresses strict prohibition or rules in workplaces, public spaces, and apartment notices.',
    contextNote: 'Often used on signs or by supervisors explaining safety regulations. When speaking politely to a customer or superior, softer forms like 〜ないほうがいいです or ご遠慮ください are preferred.',
    examples: [
      {
        jp: 'この工場の中では、写真を撮ってはいけません。',
        reading: 'この こうじょうの なかでは、しゃしんを とっては いけません。',
        en: 'You must not take photos inside this factory.',
        scenario: 'Workplace orientation'
      },
      {
        jp: '図書館の中で大きな声で話してはいけません。',
        reading: 'としょかんの なかで おおきな こえで はなしては いけません。',
        en: 'You must not speak loudly inside the library.',
        scenario: 'Public facility rule'
      }
    ],
    exercises: [
      {
        id: 'ge_01a',
        grammarId: 'g_01',
        promptBefore: 'ここは危ないので、許可なく中へ',
        promptAfter: '。',
        promptReading: 'ここは あぶないので、きょかなく なかへ [ ___ ]。',
        promptEn: 'Since it is dangerous here, you must not enter without permission.',
        options: ['入ってはいけません', '入らなくてもいいです', '入ってもいいです', '入ったことがあります'],
        correctIndex: 0,
        explanation: 'Use て-form + はいけません (入ってはいけません) to express prohibition ("must not enter").'
      },
      {
        id: 'ge_01b',
        grammarId: 'g_01',
        promptBefore: 'この薬を飲んだあとで、車を',
        promptAfter: '。',
        promptReading: 'この くすりを のんだ あとで、くるまを [ ___ ]。',
        promptEn: 'After taking this medicine, you must not drive a car.',
        options: ['運転してはいけません', '運転しなければなりません', '運転してみます', '運転できます'],
        correctIndex: 0,
        explanation: '運転する (to drive) becomes 運転して + はいけません for medical safety prohibitions.'
      }
    ]
  },
  {
    id: 'g_02',
    pattern: '〜なければなりません',
    title: 'Obligation (Must / Have to)',
    category: 'Permission & Rules',
    formation: 'Verb ない-stem + なければなりません (or 〜ないといけません)',
    explanation: 'States an obligation, duty, or required procedure that cannot be skipped.',
    contextNote: 'In everyday conversation at work or home, 〜ないといけません or 〜なくちゃ is very common, while 〜なければなりません appears in written instructions and polite speech.',
    examples: [
      {
        jp: '金曜日までにこの書類を出さなければなりません。',
        reading: 'きんようびまでに この しょるいを ださなければ なりません。',
        en: 'I have to submit this document by Friday.',
        scenario: 'Office deadline'
      },
      {
        jp: '仕事が終わったら、機械の電源を切らなければなりません。',
        reading: 'しごとが おわったら、きかいの でんげんを きらなければ なりません。',
        en: 'When work finishes, you must turn off the machine power.',
        scenario: 'Factory closing procedure'
      }
    ],
    exercises: [
      {
        id: 'ge_02a',
        grammarId: 'g_02',
        promptBefore: '明日は朝七時の新幹線に乗るので、早く',
        promptAfter: '。',
        promptReading: 'あしたは あさ しちじの しんかんせんに のるので、はやく [ ___ ]。',
        promptEn: 'Because I am taking the 7 AM Shinkansen tomorrow, I have to wake up early.',
        options: ['起きなければなりません', '起きてもいいです', '起きてはいけません', '起きることがあります'],
        correctIndex: 0,
        explanation: '起きる (Group 2) drops る -> 起き + なければなりません = "must wake up".'
      },
      {
        id: 'ge_02b',
        grammarId: 'g_02',
        promptBefore: '病院へ行くとき、保険証を',
        promptAfter: '。',
        promptReading: 'びょういんへ いくとき、ほけんしょうを [ ___ ]。',
        promptEn: 'When going to the hospital, you must bring your health insurance card.',
        options: ['持っていかなければなりません', '持っていってもいいです', '持っていかなくてもいいです', '持っていきました'],
        correctIndex: 0,
        explanation: '持っていく (to bring/take along) -> ない-form 持っていかない -> 持っていか + なければなりません.'
      }
    ]
  },
  {
    id: 'g_03',
    pattern: '〜なくてもいいです',
    title: 'No Obligation (Do not have to)',
    category: 'Permission & Rules',
    formation: 'Verb ない-stem + くてもいいです / い-adj (〜くなくてもいいです)',
    explanation: 'Indicates that an action is unnecessary or optional.',
    contextNote: 'Careful! Learners often confuse 〜てはいけません (must NOT) with 〜なくてもいいです (don’t HAVE to). In JFT dialogues, bosses often say 「明日は来なくてもいいですよ」 ("You don’t have to come tomorrow").',
    examples: [
      {
        jp: '明日は休みですから、早く起きなくてもいいです。',
        reading: 'あしたは やすみですから、はやく おきなくても いいです。',
        en: 'Since tomorrow is a day off, you do not have to wake up early.',
        scenario: 'Daily schedule'
      },
      {
        jp: '名前だけで、住所は書かなくてもいいですよ。',
        reading: 'なまえだけで、じゅうしょは かかなくても いいですよ。',
        en: 'Just your name is fine; you do not have to write your address.',
        scenario: 'Reception counter'
      }
    ],
    exercises: [
      {
        id: 'ge_03a',
        grammarId: 'g_03',
        promptBefore: '今日は雨がやみましたから、傘を',
        promptAfter: '。',
        promptReading: 'きょうは あめが やみましたから、かさを [ ___ ]。',
        promptEn: 'Since the rain has stopped today, you do not have to bring an umbrella.',
        options: ['持っていかなくてもいいです', '持っていかなければなりません', '持っていってはいけません', '持っていってしまいます'],
        correctIndex: 0,
        explanation: 'Because the rain stopped, bringing an umbrella is unnecessary: 持っていかなくてもいいです.'
      },
      {
        id: 'ge_03b',
        grammarId: 'g_03',
        promptBefore: 'もう掃除が終わったので、今日は残業',
        promptAfter: '。',
        promptReading: 'もう そうじが おわったので、きょうは ざんぎょう [ ___ ]。',
        promptEn: 'Since cleaning is already finished, you do not have to work overtime today.',
        options: ['しなくてもいいです', 'してはいけません', 'しなければなりません', 'したことがあります'],
        correctIndex: 0,
        explanation: '残業する -> 残業しない -> 残業しなくてもいいです ("do not have to do overtime").'
      }
    ]
  },
  {
    id: 'g_04',
    pattern: '〜てもいいですか',
    title: 'Asking Permission (May I / Is it okay if...)',
    category: 'Permission & Rules',
    formation: 'Verb て-form + もいいですか',
    explanation: 'Polite way to ask permission from a coworker, shop clerk, or host.',
    contextNote: 'To politely decline permission without sounding harsh, Japanese speakers rarely say 「いいえ、だめです」. Instead they say 「すみません、ちょっと…」 or 「ここは撮影禁止なんです」.',
    examples: [
      {
        jp: 'すみません、このカタログをもらってもいいですか。',
        reading: 'すみません、この カタログを もらっても いいですか。',
        en: 'Excuse me, may I take this catalog?',
        scenario: 'Store or exhibition'
      },
      {
        jp: '体調が悪いので、今日は早退してもいいですか。',
        reading: 'たいちょうが わるいので、きょうは そうたいしても いいですか。',
        en: 'Since I am feeling unwell, may I leave work early today?',
        scenario: 'Speaking to a supervisor'
      }
    ],
    exercises: [
      {
        id: 'ge_04a',
        grammarId: 'g_04',
        promptBefore: 'すみません、ここに荷物を',
        promptAfter: '。',
        promptReading: 'すみません、ここに にもつを [ ___ ]。',
        promptEn: 'Excuse me, may I put my luggage here?',
        options: ['置いてもいいですか', '置いてはいけませんか', '置かなくてもいいですか', '置いたことがありますか'],
        correctIndex: 0,
        explanation: '置く (Group 1) -> て-form 置いて + もいいですか ("May I place...?").'
      },
      {
        id: 'ge_04b',
        grammarId: 'g_04',
        promptBefore: '寒いので、窓を',
        promptAfter: '。',
        promptReading: 'さむいので、まどを [ ___ ]。',
        promptEn: 'Since it is cold, may I close the window?',
        options: ['閉めてもいいですか', '閉めなければなりませんか', '閉めないでください', '閉めておきます'],
        correctIndex: 0,
        explanation: '閉める (Group 2) -> 閉めて + もいいですか asks permission politely.'
      }
    ]
  },
  {
    id: 'g_05',
    pattern: '〜たことがあります',
    title: 'Past Experience (Have done before)',
    category: 'Experience & Ability',
    formation: 'Verb た-form + ことがあります',
    explanation: 'Describes whether you have experienced something at least once in your life.',
    contextNote: 'Do not use 〜たことがあります for recent specific actions like "I ate lunch today". Use it for life experiences (一度、何回か、一度も〜ない).',
    examples: [
      {
        jp: '北海道へ行ったことがありますか。— はい、一度だけあります。',
        reading: 'ほっかいどうへ いった ことが ありますか。— はい、いちどだけ あります。',
        en: 'Have you ever been to Hokkaido? — Yes, just once.',
        scenario: 'Small talk with colleagues'
      },
      {
        jp: 'この機械は使ったことがないので、使い方を教えてください。',
        reading: 'この きかいは つかった ことが ないので、つかいかたを おしえて ください。',
        en: 'Since I have never used this machine, please teach me how to use it.',
        scenario: 'Workplace training'
      }
    ],
    exercises: [
      {
        id: 'ge_05a',
        grammarId: 'g_05',
        promptBefore: '日本の温泉に',
        promptAfter: '。とても気持ちよかったです。',
        promptReading: 'にほんの おんせんに [ ___ ]。とても きもちよかったです。',
        promptEn: 'I have been to a Japanese hot spring before. It felt very nice.',
        options: ['入ったことがあります', '入ることがあります', '入っています', '入ろうと思います'],
        correctIndex: 0,
        explanation: 'Past experience uses the た-form (入った) + ことがあります. (Dictionary form + ことがあります means "occasionally happens").'
      },
      {
        id: 'ge_05b',
        grammarId: 'g_05',
        promptBefore: '納豆は一度も',
        promptAfter: '。',
        promptReading: 'なっとうは いちども [ ___ ]。',
        promptEn: 'I have never eaten natto even once.',
        options: ['食べたことがありません', '食べることはありません', '食べていません', '食べたくありません'],
        correctIndex: 0,
        explanation: '一度も + た-form + ことがありません means "have never done ~ even once".'
      }
    ]
  },
  {
    id: 'g_06',
    pattern: '〜たり〜たりします',
    title: 'Representative Actions (Do things like A and B)',
    category: 'Time & Sequence',
    formation: 'Verb た-form + り、Verb た-form + りします',
    explanation: 'Lists two or more example activities without implying an exhaustive list or strict chronological order.',
    contextNote: 'Remember to always conjugate the final します into the needed tense (しました for past, しています for ongoing habits, したいです for desires).',
    examples: [
      {
        jp: '休みの日は、部屋を掃除したり、買い物に行ったりします。',
        reading: 'やすみの ひは、へやを そうじしたり、かいものに いったり します。',
        en: 'On my days off, I do things like clean my room and go shopping.',
        scenario: 'Talking about weekends'
      },
      {
        jp: '旅行では、写真を撮ったり、おいしいものを食べたりしました。',
        reading: 'りょこうでは、しゃしんを とったり、おいしい ものを たべたり しました。',
        en: 'On the trip, I took photos, ate delicious food, and so on.',
        scenario: 'Sharing travel memories'
      }
    ],
    exercises: [
      {
        id: 'ge_06a',
        grammarId: 'g_06',
        promptBefore: '昨日は家で映画を見たり、日本語を',
        promptAfter: '。',
        promptReading: 'きのうは いえで えいがを みたり、にほんごを [ ___ ]。',
        promptEn: 'Yesterday at home I watched a movie, studied Japanese, and so on.',
        options: ['勉強したりしました', '勉強してしました', '勉強するとしました', '勉強しながらしました'],
        correctIndex: 0,
        explanation: 'Pair た-form + り on both verbs and put the past tense on the final verb: 勉強したりしました.'
      },
      {
        id: 'ge_06b',
        grammarId: 'g_06',
        promptBefore: '日本の生活は忙しいですが、休みの日に友達と料理を',
        promptAfter: '、楽しく過ごしています。',
        promptReading: 'にほんの せいかつは いそがしいですが、やすみの ひに ともだちと りょうりを [ ___ ]、たのしく すごしています。',
        promptEn: 'Life in Japan is busy, but on days off I make food with friends etc. and enjoy myself.',
        options: ['作ったりして', '作ってして', '作るたりして', '作られたりして'],
        correctIndex: 0,
        explanation: '作る (Group 1) -> た-form 作った + り + して connects naturally to the following clause.'
      }
    ]
  },
  {
    id: 'g_07',
    pattern: '〜ので / 〜から',
    title: 'Reason & Cause (Because / Since)',
    category: 'Reasons & Conditions',
    formation: 'Plain form + ので (Noun/な-adj take な + ので) / Polite or Plain + から',
    explanation: 'Connects a reason or cause to its result. 〜ので sounds softer, more objective, and politer than 〜から.',
    contextNote: 'When giving excuses, asking for permission, or requesting favors at work or at a store, prefer 〜ので over 〜から so you sound polite and non-confrontational.',
    examples: [
      {
        jp: '用事があるので、今日は五時に帰ってもいいですか。',
        reading: 'ようじが あるので、きょうは ごじに かえっても いいですか。',
        en: 'Since I have an errand, may I go home at 5:00 today?',
        scenario: 'Asking supervisor politely'
      },
      {
        jp: 'ここは静かなので、勉強しやすいです。',
        reading: 'ここは しずかなので、べんきょうしやすいです。',
        en: 'Because it is quiet here, it is easy to study.',
        scenario: 'Describing a study spot'
      }
    ],
    exercises: [
      {
        id: 'ge_07a',
        grammarId: 'g_07',
        promptBefore: '雨が強く降っている',
        promptAfter: '、自転車ではなくバスで行きましょう。',
        promptReading: 'あめが つよく ふっている [ ___ ]、じてんしゃではなく バスで いきましょう。',
        promptEn: 'Because it is raining heavily, let us go by bus instead of bicycle.',
        options: ['ので', 'のに', 'ながら', 'たり'],
        correctIndex: 0,
        explanation: '〜ので expresses cause/reason ("because it is raining heavily"). 〜のに means "even though".'
      },
      {
        id: 'ge_07b',
        grammarId: 'g_07',
        promptBefore: '明日は大事な会議が',
        promptAfter: '、早めに準備しておきます。',
        promptReading: 'あしたは だいじな かいぎが [ ___ ]、はやめに じゅんびして おきます。',
        promptEn: 'Since there is an important meeting tomorrow, I will prepare in advance.',
        options: ['あるので', 'あるのに', 'あったので', 'ありながら'],
        correctIndex: 0,
        explanation: 'Present/future reason uses plain present ある + ので.'
      }
    ]
  },
  {
    id: 'g_08',
    pattern: '〜てみます',
    title: 'Trying Something Out (Try doing)',
    category: 'Requests & Offers',
    formation: 'Verb て-form + みます',
    explanation: 'Expresses trying an action to see what it is like or what happens.',
    contextNote: 'Very useful when trying on clothes in a shop, tasting Japanese food, or attempting a new tool/method at work.',
    examples: [
      {
        jp: 'このジャケット、ちょっと着てみてもいいですか。',
        reading: 'この ジャケット、ちょっと きてみても いいですか。',
        en: 'May I try putting on this jacket?',
        scenario: 'Clothing store'
      },
      {
        jp: 'わからないときは、もう一度説明書を読んでみます。',
        reading: 'わからない ときは、もう いちど せつめいしょを よんでみます。',
        en: 'When I do not understand, I try reading the manual one more time.',
        scenario: 'Troubleshooting at work'
      }
    ],
    exercises: [
      {
        id: 'ge_08a',
        grammarId: 'g_08',
        promptBefore: '日本の料理を自分で',
        promptAfter: 'たいです。',
        promptReading: 'にほんの りょうりを じぶんで [ ___ ] たいです。',
        promptEn: 'I want to try making Japanese food by myself.',
        options: ['作ってみ', '作っておき', '作ってしまい', '作られ'],
        correctIndex: 0,
        explanation: '作る -> て-form 作って + みます -> たい-form 作ってみたい ("want to try making").'
      },
      {
        id: 'ge_08b',
        grammarId: 'g_08',
        promptBefore: '駅前に新しいカフェができたので、今度',
        promptAfter: '。',
        promptReading: 'えきまえに あたらしい カフェが できたので、こんど [ ___ ]。',
        promptEn: 'Since a new cafe opened in front of the station, I will try going next time.',
        options: ['行ってみます', '行ってしまいます', '行ってきます', '行っておきます'],
        correctIndex: 0,
        explanation: '行く -> て-form 行って + みます ("I will try going").'
      }
    ]
  },
  {
    id: 'g_09',
    pattern: '〜てしまいます',
    title: 'Completion or Regret (Completely / Accidentally)',
    category: 'Comparison & Nuance',
    formation: 'Verb て-form + しまいます (casual: 〜ちゃう / 〜じゃう)',
    explanation: 'Has two key meanings in A2: (1) finishing something completely, or (2) doing something regrettable/accidentally.',
    contextNote: 'In workplace or train contexts, 「乗り過ごしてしまいました」(I accidentally missed my stop) or 「忘れてしまいました」(I completely forgot) conveys polite regret.',
    examples: [
      {
        jp: 'すみません、財布を家に忘れてしまいました。',
        reading: 'すみません、さいふを いえに わすれてしまいました。',
        en: 'I am sorry, I accidentally left my wallet at home.',
        scenario: 'Regrettable mistake'
      },
      {
        jp: '今日の仕事は五時までに全部終わらせてしまいます。',
        reading: 'きょうの しごとは ごじまでに ぜんぶ おわらせてしまいます。',
        en: 'I will finish up all of today’s work completely by 5:00.',
        scenario: 'Completing a task'
      }
    ],
    exercises: [
      {
        id: 'ge_09a',
        grammarId: 'g_09',
        promptBefore: '電車の中で寝てしまい、降りる駅を',
        promptAfter: '。',
        promptReading: 'でんしゃの なかで ねてしまい、おりる えきを [ ___ ]。',
        promptEn: 'I fell asleep on the train and accidentally rode past my stop.',
        options: ['乗り過ごしてしまいました', '乗り過ごしてみました', '乗り過ごしておきました', '乗り過ごすことにしました'],
        correctIndex: 0,
        explanation: '〜てしまいました expresses an unintended/regrettable outcome.'
      },
      {
        id: 'ge_09b',
        grammarId: 'g_09',
        promptBefore: 'コップを落として、',
        promptAfter: '。すみません！',
        promptReading: 'コップを おとして、[ ___ ]。すみません！',
        promptEn: 'I dropped the cup and broke it! I am sorry!',
        options: ['割ってしまいました', '割ってみました', '割っておきました', '割らなければなりません'],
        correctIndex: 0,
        explanation: '割る (to break) -> 割ってしまいました expresses accidental regret.'
      }
    ]
  },
  {
    id: 'g_10',
    pattern: '〜ほうがいいです',
    title: 'Advice & Recommendation (Had better / Should)',
    category: 'Requests & Offers',
    formation: 'Verb た-form (affirmative) or ない-form (negative) + ほうがいいです',
    explanation: 'Gives advice or recommends a better course of action.',
    contextNote: 'Notice that affirmative advice uses the PAST た-form (病院へ行ったほうがいいです), while negative advice uses the ない-form (無理をしないほうがいいです). Using dictionary form + ほうがいい sounds unnatural in standard speech.',
    examples: [
      {
        jp: '熱があるなら、今日はゆっくり休んだほうがいいですよ。',
        reading: 'ねつが あるなら、きょうは ゆっくり やすんだ ほうが いいですよ。',
        en: 'If you have a fever, you should rest well today.',
        scenario: 'Caring for a sick coworker'
      },
      {
        jp: '夜遅いので、一人で歩かないほうがいいです。',
        reading: 'よる おそいので、ひとりで あるかない ほうが いいです。',
        en: 'Since it is late at night, it is better not to walk alone.',
        scenario: 'Safety advice'
      }
    ],
    exercises: [
      {
        id: 'ge_10a',
        grammarId: 'g_10',
        promptBefore: '道が混んでいるので、電車で',
        promptAfter: '。',
        promptReading: 'みちが こんでいるので、でんしゃで [ ___ ]。',
        promptEn: 'Since the roads are crowded, you had better go by train.',
        options: ['行ったほうがいいです', '行くほうがいいです', '行ってほうがいいです', '行かないほうがいいです'],
        correctIndex: 0,
        explanation: 'Affirmative advice uses the た-form: 行ったほうがいいです.'
      },
      {
        id: 'ge_10b',
        grammarId: 'g_10',
        promptBefore: '賞味期限が切れているので、これは',
        promptAfter: '。',
        promptReading: 'しょうみきげんが きれているので、これは [ ___ ]。',
        promptEn: 'Since it is past the best-before date, you had better not eat this.',
        options: ['食べないほうがいいです', '食べなかったほうがいいです', '食べたほうがいいです', '食べてもいいです'],
        correctIndex: 0,
        explanation: 'Negative advice uses the plain negative ない-form: 食べないほうがいいです.'
      }
    ]
  },
  {
    id: 'g_11',
    pattern: '〜ておきます',
    title: 'Preparation in Advance (Do something ahead of time)',
    category: 'Time & Sequence',
    formation: 'Verb て-form + おきます (casual: 〜とく)',
    explanation: 'Describes doing an action in advance for future convenience or leaving something in its resulting state.',
    contextNote: 'In workplaces, 「準備しておきます」 (I’ll prepare it ahead of time) or 「メモしておきます」 (I’ll jot it down for later) shows thoughtfulness and initiative.',
    examples: [
      {
        jp: '会議の前に、資料をコピーしておきました。',
        reading: 'かいぎの まえに、しりょうを コピーして おきました。',
        en: 'I copied the handouts in advance before the meeting.',
        scenario: 'Office preparation'
      },
      {
        jp: '次の人が使うので、道具はここに出しておいてください。',
        reading: 'つぎの ひとが つかうので、どうぐは ここに だして おいて ください。',
        en: 'Since the next person will use them, please leave the tools out here.',
        scenario: 'Shared workspace'
      }
    ],
    exercises: [
      {
        id: 'ge_11a',
        grammarId: 'g_11',
        promptBefore: 'お客さんが来る前に、部屋をきれいに',
        promptAfter: '。',
        promptReading: 'おきゃくさんが くる まえに、へやを きれいに [ ___ ]。',
        promptEn: 'Before the guests arrive, I will clean the room in advance.',
        options: ['掃除しておきます', '掃除してしまいます', '掃除してみます', '掃除しにくいです'],
        correctIndex: 0,
        explanation: 'Doing something ahead of an upcoming event takes て-form + おきます.'
      },
      {
        id: 'ge_11b',
        grammarId: 'g_11',
        promptBefore: '忘れないように、スマホに予定を',
        promptAfter: '。',
        promptReading: 'わすれない ように、スマホに よていを [ ___ ]。',
        promptEn: 'So I do not forget, I will write down the schedule on my phone in advance.',
        options: ['メモしておきます', 'メモしてしまいます', 'メモしたことがあります', 'メモするはずです'],
        correctIndex: 0,
        explanation: 'Recording something for future reference uses 〜ておきます.'
      }
    ]
  },
  {
    id: 'g_12',
    pattern: '〜ながら',
    title: 'Simultaneous Actions (While doing A, do B)',
    category: 'Time & Sequence',
    formation: 'Verb ます-stem + ながら + Main Verb',
    explanation: 'Indicates that the same person performs two actions at the exact same time. The second verb is the primary action.',
    contextNote: 'Notice that both verbs must have the SAME subject! If two different people are doing things simultaneously, use 〜間に (あいだに).',
    examples: [
      {
        jp: '音楽を聞きながら、料理をするのが好きです。',
        reading: 'おんがくを ききながら、りょうりを するのが すきです。',
        en: 'I like cooking while listening to music.',
        scenario: 'Daily routine'
      },
      {
        jp: 'アルバイトをしながら、日本語学校に通っています。',
        reading: 'アルバイトを しながら、にほんご がっこうに かよっています。',
        en: 'I attend Japanese language school while working a part-time job.',
        scenario: 'Student life in Japan'
      }
    ],
    exercises: [
      {
        id: 'ge_12a',
        grammarId: 'g_12',
        promptBefore: '歩き',
        promptAfter: 'スマホを見るのは危ないですよ。',
        promptReading: 'あるき [ ___ ] スマホを みるのは あぶないですよ。',
        promptEn: 'Looking at your smartphone while walking is dangerous.',
        options: ['ながら', 'てから', 'まえに', 'ので'],
        correctIndex: 0,
        explanation: 'Verb ます-stem (歩き) + ながら = "while walking".'
      },
      {
        id: 'ge_12b',
        grammarId: 'g_12',
        promptBefore: '友達と',
        promptAfter: '、昼ごはんを食べました。',
        promptReading: 'ともだちと [ ___ ]、ひるごはんを たべました。',
        promptEn: 'I ate lunch while chatting with my friend.',
        options: ['話しながら', '話してながら', '話すながら', '話したながら'],
        correctIndex: 0,
        explanation: '話します -> stem 話し + ながら = 話しながら.'
      }
    ]
  },
  {
    id: 'g_13',
    pattern: '〜と言っていました',
    title: 'Reporting Speech (Someone said that...)',
    category: 'Comparison & Nuance',
    formation: 'Plain form / Quotation + と言っていました',
    explanation: 'Relays what a third person (supervisor, coworker, doctor, friend) said earlier.',
    contextNote: 'Crucial in workplace communication! Use 〜と言っていました (past continuous) when relaying what someone told you earlier to a third person.',
    examples: [
      {
        jp: '店長は「明日は九時に来てほしい」と言っていました。',
        reading: 'てんちょうは 「あしたは くじに きてほしい」と いっていました。',
        en: 'The store manager said, "I want you to come at 9:00 tomorrow."',
        scenario: 'Relaying a shift message'
      },
      {
        jp: '鈴木さんは風邪で今日は休むと言っていました。',
        reading: 'すずきさんは かぜで きょうは やすむと いっていました。',
        en: 'Mr. Suzuki said he is taking today off because of a cold.',
        scenario: 'Morning team check-in'
      }
    ],
    exercises: [
      {
        id: 'ge_13a',
        grammarId: 'g_13',
        promptBefore: '佐藤さんは、少し遅れる',
        promptAfter: '。',
        promptReading: 'さとうさんは、すこし おくれる [ ___ ]。',
        promptEn: 'Ms. Sato said that she will be a little late.',
        options: ['と言っていました', 'と思っています', 'と聞こえました', 'と話しました'],
        correctIndex: 0,
        explanation: 'Reporting another person’s statement uses Plain form + と言っていました.'
      },
      {
        id: 'ge_13b',
        grammarId: 'g_13',
        promptBefore: 'お医者さんは、二、三日安静にしたほうがいい',
        promptAfter: '。',
        promptReading: 'おいしゃさんは、に、さんにち あんせいに した ほうが いい [ ___ ]。',
        promptEn: 'The doctor said it is better to rest quietly for two or three days.',
        options: ['と言っていました', 'と言いますか', 'と聞いていました', 'と思いました'],
        correctIndex: 0,
        explanation: 'Quoting the doctor’s advice to someone else uses 〜と言っていました.'
      }
    ]
  },
  {
    id: 'g_14',
    pattern: '〜やすい / 〜にくい',
    title: 'Ease or Difficulty (Easy to / Hard to)',
    category: 'Comparison & Nuance',
    formation: 'Verb ます-stem + やすい / にくい (conjugates like an い-adjective)',
    explanation: 'Describes whether something is naturally easy or difficult to use, read, eat, or do.',
    contextNote: 'Do not confuse with 簡単 (simple) or 難しい (intellectually difficult). 〜やすい / 〜にくい focuses on physical usability or practical ease, like 字が読みやすい (easy-to-read handwriting).',
    examples: [
      {
        jp: 'この説明書は写真が多いので、とてもわかりやすいです。',
        reading: 'この せつめいしょは しゃしんが おおいので、とても わかりやすいです。',
        en: 'Because this manual has many photos, it is very easy to understand.',
        scenario: 'Reviewing work materials'
      },
      {
        jp: '雨の日は道がすべりにくい靴をはいたほうがいいです。',
        reading: 'あめの ひは みちが すべりにくい くつを はいた ほうが いいです。',
        en: 'On rainy days, you should wear shoes that do not slip easily.',
        scenario: 'Safety footwear'
      }
    ],
    exercises: [
      {
        id: 'ge_14a',
        grammarId: 'g_14',
        promptBefore: 'このペンはとても細くて',
        promptAfter: 'ですね。',
        promptReading: 'この ペンは とても ほそくて [ ___ ] ですね。',
        promptEn: 'This pen is very thin and easy to write with, isn’t it?',
        options: ['書きやすい', '書くやすい', '書いてやすい', '書いたやすい'],
        correctIndex: 0,
        explanation: '書きます -> ます-stem 書き + やすい = 書きやすい ("easy to write with").'
      },
      {
        id: 'ge_14b',
        grammarId: 'g_14',
        promptBefore: '漢字が多くて、この書類は少し',
        promptAfter: 'です。',
        promptReading: 'かんじが おおくて、この しょるいは すこし [ ___ ] です。',
        promptEn: 'There are many kanji, so this document is a bit hard to read.',
        options: ['読みにくい', '読むにくい', '読んでにくい', '読みない'],
        correctIndex: 0,
        explanation: '読みます -> ます-stem 読み + にくい = 読みにくい ("hard to read").'
      }
    ]
  }
];

export const GRAMMAR_DATA: GrammarItem[] = [
  ...GRAMMAR_BASE.map((g) => ({ ...g, level: g.level ?? ('A2' as const) })),
  ...GRAMMAR_EXTRA,
];
