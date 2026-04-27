// 月別献立データ — 季節ごとの7日ローテーション
// 出典: ユーザー提供の5〜12月月別メニュー資料に基づく
// 子ども: 1歳1ヶ月、離乳完了期、奥歯なし、歯ぐきでつぶせる固さ
//
// このファイルは meals.js の後に読み込まれ、MEALS_MAY を上書きせず
// window.MEALS_BY_MONTH にローテーションを追加する。

// ============================================================
// 5・6月（春〜梅雨：食べやすさ優先）
// 朝: パンがゆ/ヨーグルト/バナナ
// 昼: 刻みうどん＋豆腐
// 夜: 軟飯＋白身魚＋アスパラ/キャベツ
// ============================================================
window.MEALS_MAY_JUNE = [
  // 日曜
  {
    weekday: 0,
    breakfast: {
      title: "パンがゆ＋バナナ＋ヨーグルト",
      items: ["食パン(耳なし) 1/3枚", "牛乳 60ml", "バナナ 1/3本", "プレーンヨーグルト 大さじ2"],
      tags: ["乳", "小麦"],
      note: "パンをミルクで煮てパンがゆに。バナナは手でちぎれる太さ。",
    },
    lunch: {
      title: "刻みうどん（新玉ねぎと豆腐入り）",
      items: ["刻みうどん 60g", "絹豆腐 30g", "新玉ねぎ 15g", "茹でキャベツ 20g"],
      tags: ["大豆", "小麦"],
      prepTime: 15,
      note: "うどんは2cmに刻む。新玉ねぎは甘くなるまで煮る。",
    },
    dinner: {
      title: "白身魚の蒸し物・軟飯・アスパラ穂先煮",
      items: ["軟飯 90g", "たい または かれい 20g", "アスパラガス穂先 10g", "大根すりおろし"],
      tags: ["魚"],
      prepTime: 20,
      recipe: "recipe_shiromi_mushi",
    },
    snacks: [
      { time: "10:00", title: "スティック人参(指でつぶれる固さ)", note: "" },
      { time: "15:00", title: "ミルク＋ビスケット", note: "牛乳100ml" },
    ],
  },
  // 月曜
  {
    weekday: 1,
    breakfast: {
      title: "食パンのミルク煮＋バナナ",
      items: ["食パン(耳なし) 1/3枚", "牛乳 80ml", "バナナ 1/3本"],
      tags: ["乳", "小麦"],
      note: "耳を除いたパンをミルクで煮込む(パンがゆ)。",
    },
    lunch: {
      title: "刻みうどんと鶏ひき肉",
      items: ["刻みうどん 60g", "鶏ひき肉 15g", "新玉ねぎ 15g", "茹でキャベツ 20g"],
      tags: ["鉄分", "肉", "小麦"],
      prepTime: 15,
      iron: true,
      note: "鶏ひきは肉団子状にまとめて。",
    },
    dinner: {
      title: "豆腐ハンバーグ・新玉ねぎ味噌汁・人参スティック",
      items: ["軟飯 90g", "豆腐入りハンバーグ 小1個", "新玉ねぎ味噌汁(具のみ) 大さじ2", "人参スティック 2本"],
      tags: ["鉄分", "大豆", "肉"],
      prepTime: 25,
      iron: true,
      recipe: "recipe_tofu_hamburg",
    },
    snacks: [
      { time: "10:00", title: "蒸しさつまいも", note: "1cm角" },
      { time: "15:00", title: "ヨーグルト＋いちご", note: "いちご1/4" },
    ],
  },
  // 火曜
  {
    weekday: 2,
    breakfast: {
      title: "オートミールミルク粥＋バナナ",
      items: ["オートミール 15g(乾燥)", "牛乳 80ml", "バナナ 1/3本"],
      tags: ["乳"],
      note: "オートミールはしっかりふやかす。",
    },
    lunch: {
      title: "新玉ねぎと豆腐の刻みうどん",
      items: ["刻みうどん 60g", "絹豆腐 30g", "新玉ねぎ 15g"],
      tags: ["大豆", "小麦"],
      prepTime: 12,
      note: "豆腐は1cm角、うどんは2cmに。",
    },
    dinner: {
      title: "かれいの煮付け(薄味)・軟飯・キャベツ煮",
      items: ["軟飯 90g", "かれい 20g", "新キャベツ煮 20g", "かぶすりおろし"],
      tags: ["魚"],
      prepTime: 20,
      note: "骨は2重チェック。味付けは昆布だしのみ。",
    },
    snacks: [
      { time: "10:00", title: "バナナ", note: "輪切り" },
      { time: "15:00", title: "プレーンヨーグルト＋きな粉", note: "" },
    ],
  },
  // 水曜
  {
    weekday: 3,
    breakfast: {
      title: "パンがゆ＋いちご(1/4)",
      items: ["食パン(耳なし) 1/3枚", "牛乳 70ml", "いちご 1/4カット 2個"],
      tags: ["乳", "小麦"],
      note: "いちごは必ず1/4に切る。",
    },
    lunch: {
      title: "刻みうどんと鶏ささみ",
      items: ["刻みうどん 60g", "鶏ささみ(茹でほぐし) 15g", "新キャベツ 20g"],
      tags: ["肉", "小麦"],
      prepTime: 12,
      note: "ささみは筋を除いてよくほぐす。",
    },
    dinner: {
      title: "たいの蒸し物・軟飯・アスパラ",
      items: ["軟飯 90g", "たい 20g", "アスパラガス穂先 10g", "新玉ねぎスープ"],
      tags: ["魚"],
      prepTime: 20,
      recipe: "recipe_shiromi_mushi",
    },
    snacks: [
      { time: "10:00", title: "スティック人参", note: "指でつぶれる固さ" },
      { time: "15:00", title: "ミルク＋蒸しパン", note: "" },
    ],
  },
  // 木曜
  {
    weekday: 4,
    breakfast: {
      title: "食パンのミルク煮＋ヨーグルト",
      items: ["食パン(耳なし) 1/3枚", "牛乳 70ml", "プレーンヨーグルト 大さじ2"],
      tags: ["乳", "小麦"],
      note: "",
    },
    lunch: {
      title: "豆腐入り刻みうどん",
      items: ["刻みうどん 60g", "絹豆腐 30g", "新玉ねぎ 15g", "人参 10g"],
      tags: ["大豆", "小麦"],
      prepTime: 12,
      note: "",
    },
    dinner: {
      title: "鮭の蒸し煮・軟飯・キャベツ",
      items: ["軟飯 90g", "生鮭(骨抜き) 20g", "新キャベツ煮 20g", "かぶすりおろし"],
      tags: ["魚"],
      prepTime: 20,
      note: "",
    },
    snacks: [
      { time: "10:00", title: "バナナ", note: "輪切り" },
      { time: "15:00", title: "ヨーグルト＋きな粉", note: "" },
    ],
  },
  // 金曜
  {
    weekday: 5,
    breakfast: {
      title: "オートミールバナナ粥",
      items: ["オートミール 15g(乾燥)", "牛乳 80ml", "バナナ 1/3本"],
      tags: ["乳"],
      note: "",
    },
    lunch: {
      title: "鶏ひき肉の刻みうどん",
      items: ["刻みうどん 60g", "鶏ひき肉 15g", "新キャベツ 20g"],
      tags: ["鉄分", "肉", "小麦"],
      prepTime: 15,
      iron: true,
      note: "鶏ひきは肉団子状に。",
    },
    dinner: {
      title: "かれいの蒸し物・軟飯・アスパラ穂先",
      items: ["軟飯 90g", "かれい 20g", "アスパラガス穂先 10g", "新玉ねぎスープ"],
      tags: ["魚"],
      prepTime: 20,
      note: "",
    },
    snacks: [
      { time: "10:00", title: "蒸しかぼちゃ", note: "1cm角" },
      { time: "15:00", title: "ミルク＋ビスケット", note: "" },
    ],
  },
  // 土曜
  {
    weekday: 6,
    breakfast: {
      title: "パンがゆ＋バナナ＋ヨーグルト",
      items: ["食パン(耳なし) 1/3枚", "牛乳 70ml", "バナナ 1/3本", "プレーンヨーグルト 大さじ2"],
      tags: ["乳", "小麦"],
      note: "",
    },
    lunch: {
      title: "豆腐と新玉ねぎの刻みうどん",
      items: ["刻みうどん 60g", "絹豆腐 30g", "新玉ねぎ 15g", "茹でキャベツ 20g"],
      tags: ["大豆", "小麦"],
      prepTime: 15,
      note: "",
    },
    dinner: {
      title: "白身魚の蒸し物・軟飯・アスパラ",
      items: ["軟飯 90g", "白身魚(たい等) 20g", "アスパラガス穂先 10g", "大根すりおろし"],
      tags: ["魚"],
      prepTime: 20,
      recipe: "recipe_shiromi_mushi",
    },
    snacks: [
      { time: "10:00", title: "バナナきな粉", note: "" },
      { time: "15:00", title: "ヨーグルト＋いちご", note: "いちご1/4" },
    ],
  },
];

// ============================================================
// 7・8月（夏：水分補給と時短）
// 朝: オートミール(ミルク)・トマト(皮/種なし)
// 昼: そうめん(細切)・ツナ水煮・きゅうり(加熱)
// 夜: 軟飯＋鶏ささみマッシュ＋ナストロトロ煮
// ============================================================
window.MEALS_JUL_AUG = [
  // 日曜
  {
    weekday: 0,
    breakfast: {
      title: "オートミールミルク＋トマト",
      items: ["オートミール 15g(乾燥)", "牛乳 80ml", "加熱トマト(皮・種なし) 大さじ2"],
      tags: ["乳"],
      note: "トマトは湯むきし種を除いて加熱。",
    },
    lunch: {
      title: "そうめんとツナ・きゅうり",
      items: ["そうめん(塩抜き) 50g", "ツナ水煮(汁切り) 15g", "加熱きゅうり(皮なし) 20g"],
      tags: ["魚", "小麦"],
      prepTime: 10,
      note: "そうめんは茹でた後に水でしっかり塩抜き。2cmに刻む。",
    },
    dinner: {
      title: "鶏ささみマッシュ・軟飯・ナスのトロトロ煮",
      items: ["軟飯 90g", "鶏ささみマッシュ 15g", "ナス(皮なし)のトロトロ煮 30g"],
      tags: ["肉"],
      prepTime: 20,
      recipe: "recipe_sasami_nasu",
    },
    snacks: [
      { time: "10:00", title: "冷やしバナナ(常温)", note: "冷やしすぎないこと" },
      { time: "15:00", title: "プレーンヨーグルト＋桃", note: "桃は皮なし1cm角" },
    ],
  },
  // 月曜
  {
    weekday: 1,
    breakfast: {
      title: "オートミールトマト粥",
      items: ["オートミール 15g(乾燥)", "水 80ml", "加熱トマト 大さじ2", "粉チーズ少々"],
      tags: ["乳"],
      note: "夏野菜の酸味で食欲を引き出す。",
    },
    lunch: {
      title: "そうめんと夏野菜ミックス",
      items: ["そうめん(塩抜き) 50g", "加熱きゅうり 15g", "加熱トマト 15g", "しらす(塩抜き) 10g"],
      tags: ["魚", "小麦"],
      prepTime: 10,
      note: "冷凍野菜ミックス活用。",
    },
    dinner: {
      title: "鶏ささみと茹で野菜・軟飯",
      items: ["軟飯 90g", "鶏ささみ(ほぐし) 15g", "茹でブロッコリー穂先 15g", "ナスのトロトロ煮 20g"],
      tags: ["肉"],
      prepTime: 15,
      note: "",
    },
    snacks: [
      { time: "10:00", title: "麦茶＋赤ちゃんせんべい", note: "水分補給を意識" },
      { time: "15:00", title: "ヨーグルト＋バナナ", note: "" },
    ],
  },
  // 火曜
  {
    weekday: 2,
    breakfast: {
      title: "オートミールきな粉＋トマト",
      items: ["オートミール 15g(乾燥)", "牛乳 80ml", "きな粉 小さじ1/2", "加熱トマト 大さじ1"],
      tags: ["乳", "大豆"],
      note: "",
    },
    lunch: {
      title: "そうめんチャンプルー風",
      items: ["そうめん(塩抜き) 50g", "ツナ水煮 15g", "加熱きゅうり 15g", "炒り卵(完全加熱) 15g"],
      tags: ["卵", "魚", "小麦"],
      prepTime: 12,
      note: "卵は完全加熱し、よく崩してから。",
    },
    dinner: {
      title: "鶏ささみのトマト煮・軟飯・茹で人参",
      items: ["軟飯 90g", "鶏ささみ(ほぐし) 15g", "加熱トマト 20g", "茹で人参 10g"],
      tags: ["肉"],
      prepTime: 15,
      note: "",
    },
    snacks: [
      { time: "10:00", title: "バナナ＋麦茶", note: "" },
      { time: "15:00", title: "ヨーグルト＋桃", note: "桃1cm角" },
    ],
  },
  // 水曜
  {
    weekday: 3,
    breakfast: {
      title: "オートミールヨーグルト＋トマト",
      items: ["オートミール 15g(乾燥)", "プレーンヨーグルト 大さじ3", "加熱トマト 大さじ1"],
      tags: ["乳"],
      note: "ふやかしオートミールをヨーグルトと和える。",
    },
    lunch: {
      title: "そうめんとしらす・加熱きゅうり",
      items: ["そうめん(塩抜き) 50g", "しらす(塩抜き) 10g", "加熱きゅうり 15g"],
      tags: ["魚", "小麦"],
      prepTime: 10,
      note: "",
    },
    dinner: {
      title: "鶏ささみとナスのあんかけ・軟飯",
      items: ["軟飯 90g", "鶏ささみ(ほぐし) 15g", "ナス(皮なし) 20g", "片栗粉あん"],
      tags: ["肉"],
      prepTime: 20,
      recipe: "recipe_sasami_nasu",
    },
    snacks: [
      { time: "10:00", title: "麦茶＋蒸しかぼちゃ", note: "" },
      { time: "15:00", title: "ヨーグルト＋バナナ", note: "" },
    ],
  },
  // 木曜
  {
    weekday: 4,
    breakfast: {
      title: "オートミールミルク＋桃",
      items: ["オートミール 15g(乾燥)", "牛乳 80ml", "桃(完熟・皮なし) 大さじ2"],
      tags: ["乳"],
      note: "桃は完熟のものを。1cm角。",
    },
    lunch: {
      title: "そうめんとツナのごま和え",
      items: ["そうめん(塩抜き) 50g", "ツナ水煮 15g", "加熱きゅうり 15g", "すりごま 少々"],
      tags: ["魚", "ごま", "小麦"],
      prepTime: 10,
      note: "ごまはすって香り付けに。",
    },
    dinner: {
      title: "鶏ささみマッシュ・軟飯・ナス煮・茹でトマト",
      items: ["軟飯 90g", "鶏ささみマッシュ 15g", "ナスのトロトロ煮 20g", "加熱トマト 10g"],
      tags: ["肉"],
      prepTime: 20,
      note: "",
    },
    snacks: [
      { time: "10:00", title: "バナナ", note: "輪切り" },
      { time: "15:00", title: "ヨーグルト＋赤ちゃんせんべい", note: "" },
    ],
  },
  // 金曜
  {
    weekday: 5,
    breakfast: {
      title: "オートミール粥＋トマト",
      items: ["オートミール 15g(乾燥)", "牛乳 80ml", "加熱トマト 大さじ2"],
      tags: ["乳"],
      note: "",
    },
    lunch: {
      title: "そうめんとツナ・野菜ミックス",
      items: ["そうめん(塩抜き) 50g", "ツナ水煮 15g", "加熱きゅうり 10g", "加熱トマト 10g"],
      tags: ["魚", "小麦"],
      prepTime: 10,
      note: "冷凍野菜ミックス活用で時短。",
    },
    dinner: {
      title: "鶏ささみのあんかけ・軟飯・ナス",
      items: ["軟飯 90g", "鶏ささみ 15g", "ナスのトロトロ煮 20g", "茹で人参 10g"],
      tags: ["肉"],
      prepTime: 20,
      note: "",
    },
    snacks: [
      { time: "10:00", title: "麦茶＋バナナ", note: "" },
      { time: "15:00", title: "ヨーグルト＋桃", note: "" },
    ],
  },
  // 土曜
  {
    weekday: 6,
    breakfast: {
      title: "オートミールきな粉＋バナナ",
      items: ["オートミール 15g(乾燥)", "牛乳 80ml", "きな粉 小さじ1/2", "バナナ 1/3本"],
      tags: ["乳", "大豆"],
      note: "",
    },
    lunch: {
      title: "そうめんとしらす・夏野菜",
      items: ["そうめん(塩抜き) 50g", "しらす(塩抜き) 10g", "加熱きゅうり 15g", "加熱トマト 10g"],
      tags: ["魚", "小麦"],
      prepTime: 10,
      note: "",
    },
    dinner: {
      title: "鶏ささみマッシュ・ナス煮・軟飯",
      items: ["軟飯 90g", "鶏ささみマッシュ 15g", "ナスのトロトロ煮 30g"],
      tags: ["肉"],
      prepTime: 20,
      recipe: "recipe_sasami_nasu",
    },
    snacks: [
      { time: "10:00", title: "バナナ＋麦茶", note: "" },
      { time: "15:00", title: "ヨーグルト＋すいか(種なし)", note: "1cm角" },
    ],
  },
];

// ============================================================
// 9・10月（秋：食欲の秋と鉄分強化）
// 朝: 野菜のお焼き・フォローアップミルク/牛乳
// 昼: 鮭とさつまいもの豆乳リゾット・茹でブロッコリー
// 夜: 軟飯＋鶏レバーハンバーグ＋かぼちゃそぼろ煮
// 重点: 赤身魚(まぐろ/かつお)・レバーを週数回
// ============================================================
window.MEALS_SEP_OCT = [
  // 日曜
  {
    weekday: 0,
    breakfast: {
      title: "野菜のお焼き＋牛乳",
      items: ["野菜のお焼き(小2枚)", "人参・さつまいも・小松菜入り", "牛乳 100ml"],
      tags: ["乳", "小麦"],
      note: "小判型で前歯でかじり取る練習に。",
    },
    lunch: {
      title: "鮭とさつまいもの豆乳リゾット",
      items: ["軟飯 70g", "生鮭(骨抜き) 15g", "さつまいも 20g", "無調整豆乳 50ml", "茹でブロッコリー穂先 10g"],
      tags: ["魚", "大豆"],
      prepTime: 15,
      iron: true,
      recipe: "recipe_salmon_risotto",
    },
    dinner: {
      title: "鶏レバーハンバーグ・軟飯・かぼちゃそぼろ煮",
      items: ["軟飯 90g", "鶏レバー入りハンバーグ 小1個", "かぼちゃのそぼろ煮 大さじ2"],
      tags: ["鉄分", "肉"],
      prepTime: 25,
      iron: true,
      recipe: "recipe_liver_hamburg",
    },
    snacks: [
      { time: "10:00", title: "蒸しさつまいも", note: "1cm角" },
      { time: "15:00", title: "フォローアップミルク＋ビスケット", note: "" },
    ],
  },
  // 月曜
  {
    weekday: 1,
    breakfast: {
      title: "さつまいもお焼き＋ヨーグルト",
      items: ["さつまいものお焼き 小2枚", "プレーンヨーグルト 大さじ3"],
      tags: ["乳", "小麦"],
      note: "さつまいもの自然な甘み。",
    },
    lunch: {
      title: "まぐろとかぼちゃの軟飯丼",
      items: ["軟飯 80g", "まぐろ(加熱・赤身) 15g", "かぼちゃ 15g", "刻みのり 少々"],
      tags: ["鉄分", "魚"],
      prepTime: 10,
      iron: true,
      note: "まぐろは必ず加熱(刺身は3歳以降)。",
    },
    dinner: {
      title: "鮭のムニエル風(油少量)・軟飯・茹でブロッコリー",
      items: ["軟飯 90g", "生鮭(骨抜き) 20g", "茹でブロッコリー穂先 15g", "人参スティック 2本"],
      tags: ["魚"],
      prepTime: 20,
      recipe: "recipe_salmon_an",
    },
    snacks: [
      { time: "10:00", title: "蒸しかぼちゃ", note: "1cm角" },
      { time: "15:00", title: "フォローアップミルク＋バナナ", note: "" },
    ],
  },
  // 火曜
  {
    weekday: 2,
    breakfast: {
      title: "野菜お焼き(ほうれん草入り)＋牛乳",
      items: ["ほうれん草と人参のお焼き 小2枚", "牛乳 100ml"],
      tags: ["鉄分", "乳", "小麦"],
      iron: true,
      note: "ほうれん草は下茹でしてアク抜き。",
    },
    lunch: {
      title: "鶏レバー入りの軟飯丼",
      items: ["軟飯 80g", "市販レバーペースト 小さじ1", "ひきわり納豆 10g", "茹でほうれん草 10g"],
      tags: ["鉄分", "大豆"],
      prepTime: 10,
      iron: true,
      recipe: "recipe_liver_natto",
    },
    dinner: {
      title: "かつおの煮つけ(薄味)・軟飯・かぼちゃ",
      items: ["軟飯 90g", "かつお(加熱) 15g", "かぼちゃ煮 20g", "小松菜茹で 10g"],
      tags: ["鉄分", "魚"],
      prepTime: 20,
      iron: true,
      note: "かつおは必ず加熱。薄めの昆布だしで。",
    },
    snacks: [
      { time: "10:00", title: "さつまいもスティック", note: "蒸して1cm×4cm" },
      { time: "15:00", title: "ヨーグルト＋柿(熟)", note: "皮と種除く・1cm角" },
    ],
  },
  // 水曜
  {
    weekday: 3,
    breakfast: {
      title: "かぼちゃお焼き＋フォローアップミルク",
      items: ["かぼちゃのお焼き 小2枚", "フォローアップミルク 100ml"],
      tags: ["乳", "小麦"],
      note: "鉄分強化ミルクを活用。",
    },
    lunch: {
      title: "鮭とさつまいもリゾット",
      items: ["軟飯 70g", "鮭 15g", "さつまいも 20g", "無調整豆乳 50ml"],
      tags: ["魚", "大豆"],
      prepTime: 15,
      recipe: "recipe_salmon_risotto",
    },
    dinner: {
      title: "鶏レバーハンバーグ・軟飯・小松菜煮",
      items: ["軟飯 90g", "鶏レバー入りハンバーグ 小1個", "小松菜と人参の煮物 大さじ2"],
      tags: ["鉄分", "肉"],
      prepTime: 25,
      iron: true,
      recipe: "recipe_liver_hamburg",
    },
    snacks: [
      { time: "10:00", title: "蒸しさつまいも", note: "1cm角" },
      { time: "15:00", title: "ミルク＋ビスケット", note: "" },
    ],
  },
  // 木曜
  {
    weekday: 4,
    breakfast: {
      title: "野菜お焼き＋ヨーグルト",
      items: ["人参とさつまいものお焼き 小2枚", "プレーンヨーグルト 大さじ3"],
      tags: ["乳", "小麦"],
      note: "",
    },
    lunch: {
      title: "まぐろとさつまいもの軟飯",
      items: ["軟飯 80g", "まぐろ(加熱) 15g", "さつまいも 15g", "青のり少々"],
      tags: ["鉄分", "魚"],
      prepTime: 10,
      iron: true,
      note: "",
    },
    dinner: {
      title: "鮭のあんかけ・軟飯・かぼちゃそぼろ煮",
      items: ["軟飯 90g", "生鮭 20g", "かぼちゃのそぼろ煮 大さじ2", "ブロッコリー穂先 10g"],
      tags: ["鉄分", "魚", "肉"],
      prepTime: 20,
      iron: true,
      recipe: "recipe_salmon_an",
    },
    snacks: [
      { time: "10:00", title: "蒸しかぼちゃ", note: "1cm角" },
      { time: "15:00", title: "フォローアップミルク＋蒸しパン", note: "" },
    ],
  },
  // 金曜
  {
    weekday: 5,
    breakfast: {
      title: "ほうれん草お焼き＋牛乳",
      items: ["ほうれん草とチーズのお焼き 小2枚", "牛乳 100ml"],
      tags: ["鉄分", "乳", "小麦"],
      iron: true,
      note: "",
    },
    lunch: {
      title: "かつおとかぼちゃの混ぜごはん",
      items: ["軟飯 80g", "かつお(加熱ほぐし) 15g", "かぼちゃ 15g", "小松菜 10g"],
      tags: ["鉄分", "魚"],
      prepTime: 10,
      iron: true,
      note: "かつおは必ず加熱。",
    },
    dinner: {
      title: "鶏レバーハンバーグ・軟飯・茹でブロッコリー",
      items: ["軟飯 90g", "鶏レバー入りハンバーグ 小1個", "茹でブロッコリー穂先 15g", "人参スティック 2本"],
      tags: ["鉄分", "肉"],
      prepTime: 25,
      iron: true,
      recipe: "recipe_liver_hamburg",
    },
    snacks: [
      { time: "10:00", title: "さつまいもスティック", note: "" },
      { time: "15:00", title: "ヨーグルト＋柿(熟)", note: "1cm角" },
    ],
  },
  // 土曜
  {
    weekday: 6,
    breakfast: {
      title: "野菜お焼き＋フォローアップミルク",
      items: ["さつまいも・人参のお焼き 小2枚", "フォローアップミルク 100ml"],
      tags: ["乳", "小麦"],
      note: "",
    },
    lunch: {
      title: "鮭とさつまいものリゾット",
      items: ["軟飯 70g", "鮭 15g", "さつまいも 20g", "豆乳 50ml", "ブロッコリー穂先 10g"],
      tags: ["魚", "大豆"],
      prepTime: 15,
      recipe: "recipe_salmon_risotto",
    },
    dinner: {
      title: "まぐろの照り焼き風(薄味)・軟飯・かぼちゃ煮",
      items: ["軟飯 90g", "まぐろ(加熱) 15g", "かぼちゃの煮物 20g", "小松菜茹で 10g"],
      tags: ["鉄分", "魚"],
      prepTime: 20,
      iron: true,
      note: "赤身魚は必ず完全加熱。",
    },
    snacks: [
      { time: "10:00", title: "蒸しさつまいも", note: "1cm角" },
      { time: "15:00", title: "ヨーグルト＋柿", note: "1cm角" },
    ],
  },
];

// ============================================================
// 11・12月（冬：温活と取り分け）
// 朝: フレンチトースト・みかん(薄皮なし)
// 昼: 煮込みうどん(大根/白菜/鶏ひき)
// 夜: ごはん(軟らかめ)＋肉団子と白菜のスープ＋豆腐
// 工夫: 大人の鍋・煮物から味付け前に取り分け
// ============================================================
window.MEALS_NOV_DEC = [
  // 日曜
  {
    weekday: 0,
    breakfast: {
      title: "フレンチトースト＋みかん",
      items: ["フレンチトースト(耳なし食パン1/3枚+全卵+牛乳)", "みかん(薄皮なし) 2房"],
      tags: ["卵", "乳", "小麦"],
      note: "しっかり両面加熱。みかんは薄皮と種を除く。",
    },
    lunch: {
      title: "煮込みうどん(大根・白菜・鶏ひき)",
      items: ["刻みうどん 60g", "鶏ひき肉 15g", "大根 15g", "白菜 15g", "かつお出汁"],
      tags: ["鉄分", "肉", "小麦"],
      prepTime: 20,
      iron: true,
      recipe: "recipe_nikomi_udon",
    },
    dinner: {
      title: "肉団子と白菜のスープ・軟飯・湯通し豆腐",
      items: ["軟飯 90g", "鶏ひき肉団子 小2個", "白菜 20g", "人参 10g", "絹豆腐(湯通し) 30g"],
      tags: ["鉄分", "肉", "大豆"],
      prepTime: 25,
      iron: true,
      recipe: "recipe_meatball_soup",
    },
    snacks: [
      { time: "10:00", title: "蒸しさつまいも", note: "1cm角" },
      { time: "15:00", title: "ミルク＋蒸しパン", note: "" },
    ],
  },
  // 月曜
  {
    weekday: 1,
    breakfast: {
      title: "フレンチトースト＋ヨーグルト",
      items: ["フレンチトースト 小1枚", "プレーンヨーグルト 大さじ3"],
      tags: ["卵", "乳", "小麦"],
      note: "",
    },
    lunch: {
      title: "取り分け煮物うどん",
      items: ["刻みうどん 60g", "大人の煮物から取り分け(大根・人参・白菜) 30g", "鶏ひき肉 10g"],
      tags: ["鉄分", "肉", "小麦"],
      prepTime: 15,
      iron: true,
      note: "味付け前に取り分け。薄い昆布だしで。",
    },
    dinner: {
      title: "鱈と白菜のミルク煮・軟飯",
      items: ["軟飯 90g", "鱈(骨抜き) 20g", "白菜 15g", "人参 10g", "牛乳 50ml"],
      tags: ["魚", "乳"],
      prepTime: 20,
      note: "牛乳で煮込むと優しい味に。骨は2重チェック。",
    },
    snacks: [
      { time: "10:00", title: "みかん(薄皮なし)", note: "2房" },
      { time: "15:00", title: "ヨーグルト＋きなこ", note: "" },
    ],
  },
  // 火曜
  {
    weekday: 2,
    breakfast: {
      title: "食パンのミルク煮＋みかん",
      items: ["食パン(耳なし) 1/3枚", "牛乳 80ml", "みかん(薄皮なし) 2房"],
      tags: ["乳", "小麦"],
      note: "",
    },
    lunch: {
      title: "鶏ひきと白菜の煮込みうどん",
      items: ["刻みうどん 60g", "鶏ひき肉 15g", "白菜 20g", "大根 10g"],
      tags: ["鉄分", "肉", "小麦"],
      prepTime: 15,
      iron: true,
      recipe: "recipe_nikomi_udon",
    },
    dinner: {
      title: "肉団子と大根のスープ・軟飯",
      items: ["軟飯 90g", "鶏ひき肉団子 小2個", "大根・人参 20g", "豆腐 20g"],
      tags: ["鉄分", "肉", "大豆"],
      prepTime: 25,
      iron: true,
      recipe: "recipe_meatball_soup",
    },
    snacks: [
      { time: "10:00", title: "蒸しかぼちゃ", note: "1cm角" },
      { time: "15:00", title: "ミルク＋ビスケット", note: "" },
    ],
  },
  // 水曜
  {
    weekday: 3,
    breakfast: {
      title: "フレンチトースト＋みかん",
      items: ["フレンチトースト 小1枚", "みかん(薄皮なし) 2房"],
      tags: ["卵", "乳", "小麦"],
      note: "",
    },
    lunch: {
      title: "取り分け寄せ鍋うどん",
      items: ["刻みうどん 60g", "鍋の具(白菜・大根・鶏・豆腐)から取り分け 30g"],
      tags: ["鉄分", "肉", "大豆", "小麦"],
      prepTime: 15,
      iron: true,
      note: "大人の鍋から味付け前に取り分け。",
    },
    dinner: {
      title: "鮭と白菜のクリーム煮・軟飯",
      items: ["軟飯 90g", "生鮭(骨抜き) 20g", "白菜 15g", "牛乳 50ml", "片栗粉あん"],
      tags: ["魚", "乳"],
      prepTime: 20,
      note: "冬の温活メニュー。",
    },
    snacks: [
      { time: "10:00", title: "蒸しさつまいも", note: "1cm角" },
      { time: "15:00", title: "ヨーグルト＋みかん", note: "" },
    ],
  },
  // 木曜
  {
    weekday: 4,
    breakfast: {
      title: "パンがゆ＋みかん",
      items: ["食パン(耳なし) 1/3枚", "牛乳 70ml", "みかん(薄皮なし) 2房"],
      tags: ["乳", "小麦"],
      note: "",
    },
    lunch: {
      title: "煮込みうどん(白菜・鶏ひき)",
      items: ["刻みうどん 60g", "鶏ひき肉 15g", "白菜 20g", "大根すりおろし"],
      tags: ["鉄分", "肉", "小麦"],
      prepTime: 15,
      iron: true,
      recipe: "recipe_nikomi_udon",
    },
    dinner: {
      title: "肉団子と白菜スープ・軟飯・豆腐",
      items: ["軟飯 90g", "鶏ひき肉団子 小2個", "白菜 20g", "絹豆腐(湯通し) 30g"],
      tags: ["鉄分", "肉", "大豆"],
      prepTime: 25,
      iron: true,
      recipe: "recipe_meatball_soup",
    },
    snacks: [
      { time: "10:00", title: "みかん(薄皮なし)", note: "" },
      { time: "15:00", title: "ミルク＋蒸しパン", note: "" },
    ],
  },
  // 金曜
  {
    weekday: 5,
    breakfast: {
      title: "フレンチトースト＋ヨーグルト",
      items: ["フレンチトースト 小1枚", "プレーンヨーグルト 大さじ3", "みかん 1房"],
      tags: ["卵", "乳", "小麦"],
      note: "",
    },
    lunch: {
      title: "取り分けおでん風うどん",
      items: ["刻みうどん 60g", "おでんから取り分け(大根・人参・鶏) 30g"],
      tags: ["鉄分", "肉", "小麦"],
      prepTime: 15,
      iron: true,
      note: "必ず味付け前に取り分け。",
    },
    dinner: {
      title: "鶏レバー入り肉団子スープ・軟飯",
      items: ["軟飯 90g", "鶏レバー入り肉団子 小2個", "白菜・人参 20g", "豆腐 20g"],
      tags: ["鉄分", "肉", "大豆"],
      prepTime: 25,
      iron: true,
      recipe: "recipe_liver_hamburg",
    },
    snacks: [
      { time: "10:00", title: "蒸しかぼちゃ", note: "1cm角" },
      { time: "15:00", title: "ヨーグルト＋みかん", note: "" },
    ],
  },
  // 土曜
  {
    weekday: 6,
    breakfast: {
      title: "フレンチトースト＋みかん",
      items: ["フレンチトースト 小1枚", "みかん(薄皮なし) 2房"],
      tags: ["卵", "乳", "小麦"],
      note: "",
    },
    lunch: {
      title: "煮込みうどん(大根・白菜・鶏ひき)",
      items: ["刻みうどん 60g", "鶏ひき肉 15g", "大根 15g", "白菜 15g"],
      tags: ["鉄分", "肉", "小麦"],
      prepTime: 20,
      iron: true,
      recipe: "recipe_nikomi_udon",
    },
    dinner: {
      title: "肉団子と白菜スープ・軟飯・湯通し豆腐",
      items: ["軟飯 90g", "鶏ひき肉団子 小2個", "白菜 20g", "絹豆腐 30g"],
      tags: ["鉄分", "肉", "大豆"],
      prepTime: 25,
      iron: true,
      recipe: "recipe_meatball_soup",
    },
    snacks: [
      { time: "10:00", title: "みかん(薄皮なし)", note: "" },
      { time: "15:00", title: "ミルク＋ビスケット", note: "" },
    ],
  },
];

// ============================================================
// 月 → ローテーション マップ
// ============================================================
window.MEALS_BY_MONTH = {
  5:  window.MEALS_MAY_JUNE,
  6:  window.MEALS_MAY_JUNE,
  7:  window.MEALS_JUL_AUG,
  8:  window.MEALS_JUL_AUG,
  9:  window.MEALS_SEP_OCT,
  10: window.MEALS_SEP_OCT,
  11: window.MEALS_NOV_DEC,
  12: window.MEALS_NOV_DEC,
};

// ============================================================
// 追加レシピ（既存の RECIPES に合流）
// ============================================================
Object.assign(window.RECIPES, {
  // --- 5・6月 ---
  recipe_shiromi_mushi: {
    title: "白身魚の蒸し物(大根おろし添え)",
    time: 20,
    servings: "子ども1食分",
    kidIngredients: [
      "たい または かれい(骨抜き) 20g",
      "アスパラガス穂先 10g",
      "大根おろし 大さじ1",
      "昆布だし 50ml",
    ],
    subs: [
      { from: "たい / かれい", to: "鮭(骨抜き)・たら・鮭水煮缶", note: "缶詰なら骨なしで最も楽" },
      { from: "アスパラガス穂先", to: "茹でブロッコリー穂先・茹でいんげん(潰す)", note: "穂先のみ使用" },
      { from: "大根おろし", to: "かぶすりおろし・加熱トマト(皮/種なし)", note: "" },
    ],
    adultIngredients: ["大人は塩・ポン酢で"],
    steps: [
      "魚は皮と骨を丁寧に除く。",
      "昆布だしで魚を蒸し煮5分。",
      "アスパラ穂先を加えて2分。",
      "大根おろしを添え、魚を1cmにほぐす。",
    ],
    adultNote: "大人分はポン酢や塩で。子ども分は調味前に取り分け。",
    safety: ["骨は2重チェック", "アスパラは穂先のみ・繊維を横に切る"],
    nutrition: { kcal: 45, protein: 4.5, iron: 0.3 },
  },

  // --- 7・8月 ---
  recipe_sasami_nasu: {
    title: "鶏ささみとナスのあんかけ",
    time: 20,
    servings: "子ども1食分",
    kidIngredients: [
      "鶏ささみ 15g",
      "ナス(皮なし) 30g",
      "昆布だし 80ml",
      "片栗粉 小さじ1/2",
    ],
    subs: [
      { from: "鶏ささみ", to: "鶏ひき肉・白身魚(骨抜き)・豆腐", note: "" },
      { from: "ナス(皮なし)", to: "ズッキーニ(皮なし)・加熱きゅうり・トマト水煮", note: "皮は必ず除く" },
      { from: "昆布だし", to: "野菜のゆで汁・無塩粉末だし", note: "" },
    ],
    adultIngredients: ["大人は醤油・味噌・みりんで"],
    steps: [
      "ナスは皮をむき1cm角。",
      "昆布だしでナスを柔らかく煮る(8分)。",
      "ささみを加えてさらに5分。",
      "水溶き片栗粉でトロトロに。",
    ],
    adultNote: "子ども分を取り分けた後、大人用に麺つゆ等で味を調える。",
    safety: ["ナスの皮は消化が悪いので必ず除く", "ささみは筋を除いてほぐす"],
    nutrition: { kcal: 50, protein: 4.0, iron: 0.3 },
  },

  // --- 9・10月 ---
  recipe_salmon_risotto: {
    title: "鮭とさつまいもの豆乳リゾット",
    time: 15,
    servings: "子ども1食分",
    kidIngredients: [
      "軟飯 70g",
      "生鮭(骨抜き) 15g",
      "さつまいも 20g",
      "無調整豆乳 50ml",
      "茹でブロッコリー穂先 10g",
    ],
    subs: [
      { from: "生鮭", to: "鮭水煮缶(汁切り)・鶏ささみ・まぐろ(加熱)", note: "缶詰は骨なしで楽" },
      { from: "さつまいも", to: "かぼちゃ・じゃがいも・里芋(よく加熱)", note: "" },
      { from: "無調整豆乳", to: "牛乳・野菜スープ", note: "大豆アレは牛乳で" },
      { from: "茹でブロッコリー穂先", to: "茹でほうれん草・小松菜", note: "穂先のみ" },
    ],
    adultIngredients: ["大人は塩・粉チーズを追加"],
    steps: [
      "さつまいもを1cm角にして柔らかく煮る(5分)。",
      "鮭を加え火を通す(4分)。骨を2重チェック。",
      "軟飯と豆乳を加えて温める。",
      "ブロッコリー穂先を添える。",
    ],
    adultNote: "子ども分取り分け後、大人用に粉チーズと塩。",
    safety: ["鮭の骨は必ず除去", "豆乳は沸騰させない"],
    nutrition: { kcal: 145, protein: 7.0, iron: 0.7 },
  },
  recipe_liver_hamburg: {
    title: "鶏レバー入りハンバーグ(鉄分強化)",
    time: 25,
    servings: "子ども2食分",
    kidIngredients: [
      "鶏ひき肉 40g",
      "市販の鶏レバーペースト 小さじ1",
      "木綿豆腐 20g(水切り)",
      "玉ねぎ(みじん) 15g",
      "片栗粉 小さじ1",
    ],
    subs: [
      { from: "鶏レバーペースト", to: "牛レバーBF・ひじき煮(細かく)・赤身ひき肉を増量", note: "鉄分確保が目的" },
      { from: "鶏ひき肉", to: "豚赤身ひき肉・牛赤身ひき肉", note: "鉄分は牛>豚>鶏" },
      { from: "木綿豆腐", to: "高野豆腐(戻しすりおろし)・茹でじゃがいも", note: "大豆アレは芋で" },
      { from: "玉ねぎ", to: "新玉ねぎ・長ねぎ白い部分・冷凍玉ねぎ", note: "" },
    ],
    adultIngredients: ["大人は卵・パン粉・塩こしょうを追加"],
    steps: [
      "玉ねぎをみじんにしレンジ2分。",
      "ひき肉・レバーペースト・豆腐・片栗粉を混ぜる。",
      "子ども用は3cmに丸め、蓋をして蒸し焼き8分。",
      "中心温度を確認。",
      "歯ぐきでつぶれる固さを指で確認。",
    ],
    adultNote: "レバーは市販ベビーフードを使うと生臭さなく使いやすい。",
    safety: [
      "中心まで完全加熱",
      "レバーは週1〜2回を目安に",
      "固かったらだしを足して再加熱",
    ],
    nutrition: { kcal: 100, protein: 7.5, iron: 1.4 },
  },

  // --- 11・12月 ---
  recipe_nikomi_udon: {
    title: "煮込みうどん(大根・白菜・鶏ひき)",
    time: 20,
    servings: "子ども1食分＋大人1人分",
    kidIngredients: [
      "刻みうどん 60g",
      "鶏ひき肉 15g",
      "大根 15g",
      "白菜(葉先) 15g",
      "かつお昆布だし 150ml",
    ],
    subs: [
      { from: "鶏ひき肉", to: "豚赤身ひき肉・鮭缶(骨なし)・豆腐", note: "" },
      { from: "大根", to: "かぶ・白菜芯・ズッキーニ", note: "" },
      { from: "白菜", to: "キャベツ・小松菜(茹で)・レタス(加熱)", note: "" },
    ],
    adultIngredients: ["大人分は味噌・醤油を加えて仕上げ"],
    steps: [
      "大根と白菜を1cm角にし、だしで柔らかく煮る(10分)。",
      "鶏ひきを加えて火を通す(4分)。肉団子状にまとめる。",
      "刻みうどんを加えてさらに4分。",
      "子ども分は汁少なめで取り分け。",
    ],
    adultNote: "子ども分取り分け後、大人用に醤油・味噌で調味。",
    safety: [
      "うどんは必ず刻んで2cm以下に",
      "大根はフォークで潰せる固さを確認",
    ],
    nutrition: { kcal: 150, protein: 7.0, iron: 0.9 },
  },
  recipe_meatball_soup: {
    title: "肉団子と白菜のスープ",
    time: 25,
    servings: "子ども1食分",
    kidIngredients: [
      "鶏ひき肉 20g",
      "木綿豆腐 15g(水切り)",
      "片栗粉 小さじ1/2",
      "白菜(葉先) 20g",
      "人参 10g",
      "昆布だし 150ml",
    ],
    subs: [
      { from: "鶏ひき肉", to: "豚赤身ひき肉・牛赤身ひき肉・鮭缶", note: "鉄分は牛>豚>鶏" },
      { from: "木綿豆腐", to: "高野豆腐(戻しすりおろし)・茹でじゃがいも", note: "" },
      { from: "白菜", to: "キャベツ・小松菜・ほうれん草(下茹で)", note: "" },
      { from: "人参", to: "かぼちゃ・大根・パプリカ(皮なし)", note: "" },
    ],
    adultIngredients: ["大人は味噌・生姜を追加"],
    steps: [
      "ひき肉・豆腐・片栗粉を混ぜて2cmに丸める。",
      "だしで白菜と人参を柔らかく煮る(8分)。",
      "肉団子を加え中心まで加熱(7分)。",
      "固さと大きさを必ず指で確認。",
    ],
    adultNote: "大人は生姜を加え、味噌か醤油で調味。",
    safety: [
      "肉団子は中心温度75度で1分以上",
      "2cm以下に。1cmにほぐしても可",
    ],
    nutrition: { kcal: 110, protein: 7.8, iron: 0.9 },
  },
});

// ============================================================
// getMeal をオーバーライド — 月ごとのローテーションから取得
// ============================================================
window.getMeal = function(month, day) {
  const cal = window.CALENDAR_START[month];
  if (!cal) return null;
  const weekday = (cal.firstWeekday + day - 1) % 7;
  const rotation = window.MEALS_BY_MONTH[month] || window.MEALS_MAY;
  return rotation[weekday];
};
