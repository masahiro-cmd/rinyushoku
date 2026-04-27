// 5月献立データ — 7日ローテーション
// 子ども: 1歳1ヶ月、離乳完了期、奥歯なし、歯ぐきでつぶせる固さ

window.MONTH_INFO = {
  1:  { name: "1月", subtitle: "大根・ほうれん草", accent: "220 0.08", note: "寒い時期は温かい汁物中心に。風邪予防にビタミンCを意識。" },
  2:  { name: "2月", subtitle: "ブロッコリー・春菊", accent: "200 0.10", note: "冬野菜の旬の終わり。柔らかく煮込んで甘みを引き出す。" },
  3:  { name: "3月", subtitle: "菜の花・新じゃが", accent: "100 0.12", note: "春の訪れ。苦味のある野菜は少量から慣らして。" },
  4:  { name: "4月", subtitle: "アスパラ・春キャベツ", accent: "120 0.13", note: "新生活の慌ただしさに、作り置きを活用。" },
  5:  { name: "5月", subtitle: "キャベツ・新玉ねぎ", accent: "145 0.14", note: "煮るとすぐに柔らかくなる食材が豊富。大人の取り分けに最適な月。" },
  6:  { name: "6月", subtitle: "豆腐・ナス",       accent: "280 0.12", note: "食欲が落ちやすい時期。あんかけで喉越しを良くして。" },
  7:  { name: "7月", subtitle: "トマト・きゅうり", accent: "30 0.18",  note: "きゅうりは必ず加熱して青臭さを抜きます。" },
  8:  { name: "8月", subtitle: "コーン・ピーマン", accent: "85 0.14",  note: "缶詰や冷凍野菜を多用し、火を使う時間を短縮。" },
  9:  { name: "9月", subtitle: "さつまいも・かぼちゃ", accent: "350 0.12", note: "糖度が高く食欲が進む。レンジ加熱でも柔らか。" },
  10: { name: "10月", subtitle: "鮭・鶏レバー",    accent: "45 0.15",  note: "鉄分強化月間。市販のレバーペーストも活用。" },
  11: { name: "11月", subtitle: "大根・白菜",      accent: "60 0.08",  note: "冬の定番。大人の鍋や煮物から取り分けやすい。" },
  12: { name: "12月", subtitle: "ブロッコリー・白身魚", accent: "160 0.12", note: "ブロッコリーは穂先のみ使用。冷凍魚は骨なしで楽。" },
};

// 5月の7日ローテーション — 朝は固定7種ローテ、昼夜は実データ
// tags: ["鉄分", "卵", "乳", "小麦", "大豆", "魚", "肉"] 等
window.MEALS_MAY = [
  // 日曜
  {
    weekday: 0,
    breakfast: {
      title: "バナナヨーグルト＋食パン",
      items: ["食パン(耳なし) 1/3枚", "プレーンヨーグルト 大さじ3", "バナナ 1/3本"],
      tags: ["乳", "小麦"],
      note: "バナナは手でちぎれる太さに。",
    },
    lunch: {
      title: "キャベツと鶏ひきのうどん",
      items: ["刻みうどん 60g", "鶏ひき肉 15g", "新キャベツ 20g"],
      tags: ["鉄分", "肉", "小麦"],
      prepTime: 15,
      iron: true,
      note: "うどんは2cmに刻む。鶏ひきは肉団子状にまとめて。",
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
      { time: "15:00", title: "ミルク＋ビスケット", note: "牛乳100ml" },
    ],
  },
  // 月曜
  {
    weekday: 1,
    breakfast: {
      title: "オートミールミルク煮＋いちご",
      items: ["オートミール 15g(乾燥)", "牛乳 80ml", "いちご 1/4カット 2個"],
      tags: ["乳"],
      note: "オートミールは乾燥15g(ふやかして約60g)。いちごは必ず1/4に切る。",
    },
    lunch: {
      title: "ツナと新玉ねぎの混ぜごはん",
      items: ["軟飯 80g", "ツナ水煮 15g", "新玉ねぎ(加熱) 20g", "青のり少々"],
      tags: ["鉄分", "魚"],
      prepTime: 10,
      iron: true,
      note: "新玉ねぎはレンジで柔らかく。",
    },
    dinner: {
      title: "鮭のあんかけ・キャベツ煮・軟飯",
      items: ["軟飯 90g", "鮭(骨取り) 20g", "新キャベツ煮 30g", "大根すりおろしあん"],
      tags: ["魚", "鉄分"],
      prepTime: 20,
      iron: true,
      recipe: "recipe_salmon_an",
    },
    snacks: [
      { time: "10:00", title: "バナナ", note: "1/3本、輪切り" },
      { time: "15:00", title: "ヨーグルト＋きなこ", note: "きなこ小さじ1/2" },
    ],
  },
  // 火曜
  {
    weekday: 2,
    breakfast: {
      title: "食パン・ゆで卵・りんご",
      items: ["食パン(耳なし) 1/3枚", "全卵(完全加熱) 1/2個", "りんご(すりおろし) 大さじ2"],
      tags: ["卵", "小麦"],
      note: "卵はしっかり固茹で、黄身はほぐす。",
    },
    lunch: {
      title: "キャベツと豆腐のあんかけうどん",
      items: ["刻みうどん 60g", "絹豆腐 30g", "キャベツ 20g", "片栗粉あん"],
      tags: ["大豆", "小麦"],
      prepTime: 12,
      note: "前日のキャベツ煮を再利用。",
    },
    dinner: {
      title: "鶏レバー納豆丼・わかめ味噌汁",
      items: ["軟飯 80g", "鶏レバーペースト 小さじ1", "ひきわり納豆 15g", "わかめ味噌汁(具) 大さじ2"],
      tags: ["鉄分", "大豆"],
      prepTime: 15,
      iron: true,
      recipe: "recipe_liver_natto",
    },
    snacks: [
      { time: "10:00", title: "蒸しパン(プレーン)", note: "市販品を小さくちぎる" },
      { time: "15:00", title: "ミルク＋いちご", note: "いちごは1/4カット" },
    ],
  },
  // 水曜
  {
    weekday: 3,
    breakfast: {
      title: "コーンフレーク・ミルク・キウイ",
      items: ["プレーンコーンフレーク 10g", "牛乳 100ml", "キウイ(完熟) 1/4個"],
      tags: ["乳"],
      note: "フレークはしっかりふやかす。",
    },
    lunch: {
      title: "マカロニと野菜のミルク煮",
      items: ["マカロニ 30g", "新玉ねぎ 15g", "人参 10g", "牛乳 50ml", "粉チーズ"],
      tags: ["乳", "小麦"],
      prepTime: 15,
      note: "マカロニは指でつぶれる固さまで茹でる。",
    },
    dinner: {
      title: "豚赤身と春野菜のそぼろ煮・軟飯・大根スティック",
      items: ["軟飯 90g", "豚赤身そぼろ 15g", "新キャベツ・人参 30g", "大根スティック 2本"],
      tags: ["鉄分", "肉"],
      prepTime: 25,
      iron: true,
      recipe: "recipe_pork_soboro",
    },
    snacks: [
      { time: "10:00", title: "おにぎり(ごま)", note: "直径3cm、海苔なし" },
      { time: "15:00", title: "ヨーグルト＋バナナ", note: "" },
    ],
  },
  // 木曜
  {
    weekday: 4,
    breakfast: {
      title: "食パンフレンチトースト風＋ヨーグルト",
      items: ["食パン(耳なし) 1/3枚", "卵液(全卵+牛乳)", "プレーンヨーグルト 大さじ2"],
      tags: ["卵", "乳", "小麦"],
      note: "焼いたあと1.5cm角に切る。",
    },
    lunch: {
      title: "しらすとキャベツの混ぜごはん",
      items: ["軟飯 80g", "しらす(塩抜き) 10g", "新キャベツ 20g"],
      tags: ["魚"],
      prepTime: 8,
      note: "しらすは熱湯で塩抜き。",
    },
    dinner: {
      title: "白身魚の豆腐あんかけ・新玉ねぎスープ・人参",
      items: ["軟飯 90g", "白身魚 15g", "豆腐あん 大さじ2", "新玉ねぎスープ", "人参スティック 2本"],
      tags: ["魚", "大豆"],
      prepTime: 20,
      recipe: "recipe_fish_tofu_an",
    },
    snacks: [
      { time: "10:00", title: "バナナきなこ", note: "きなこ小さじ1/2" },
      { time: "15:00", title: "ミルク＋ビスケット", note: "" },
    ],
  },
  // 金曜
  {
    weekday: 5,
    breakfast: {
      title: "オートミールバナナ粥",
      items: ["オートミール 15g(乾燥)", "牛乳 80ml", "バナナ 1/3本"],
      tags: ["乳"],
      note: "オートミールは乾燥15g(ふやかして約60g)。バナナはフォークでつぶす。",
    },
    lunch: {
      title: "納豆キャベツうどん",
      items: ["刻みうどん 60g", "ひきわり納豆 15g", "新キャベツ 20g", "かつお出汁"],
      tags: ["鉄分", "大豆", "小麦"],
      prepTime: 10,
      iron: true,
      note: "薄味の出汁で。",
    },
    dinner: {
      title: "赤身牛肉と野菜の煮物・軟飯・ブロッコリー",
      items: ["軟飯 90g", "牛赤身(薄切り) 15g", "人参・新玉ねぎ 30g", "ブロッコリー穂先 10g"],
      tags: ["鉄分", "肉"],
      prepTime: 25,
      iron: true,
      recipe: "recipe_beef_stew",
    },
    snacks: [
      { time: "10:00", title: "蒸しかぼちゃ", note: "1cm角" },
      { time: "15:00", title: "ヨーグルト＋いちご", note: "いちご1/4" },
    ],
  },
  // 土曜
  {
    weekday: 6,
    breakfast: {
      title: "食パン・チーズ・トマト(加熱)",
      items: ["食パン(耳なし) 1/3枚", "溶けるチーズ 1/3枚", "加熱トマト 大さじ2"],
      tags: ["乳", "小麦"],
      note: "トマトは皮湯むき・種除く。",
    },
    lunch: {
      title: "鮭おにぎり・かぼちゃサラダ",
      items: ["軟飯おにぎり 80g", "ほぐし鮭 10g", "かぼちゃサラダ 大さじ2"],
      tags: ["魚"],
      prepTime: 10,
      note: "おにぎりは前歯でかじり取る練習に。",
    },
    dinner: {
      title: "取り分け肉じゃが・軟飯・味噌汁",
      items: ["軟飯 90g", "肉じゃが(味付け前取り分け) 40g", "味噌汁具 大さじ2"],
      tags: ["鉄分", "肉"],
      prepTime: 30,
      iron: true,
      recipe: "recipe_nikujaga",
    },
    snacks: [
      { time: "10:00", title: "バナナ", note: "輪切り" },
      { time: "15:00", title: "蒸しパン＋牛乳", note: "" },
    ],
  },
];

// レシピ詳細
window.RECIPES = {
  recipe_tofu_hamburg: {
    title: "豆腐ハンバーグ(子ども用)",
    time: 25,
    servings: "子ども2食分",
    kidIngredients: [
      "鶏ひき肉 40g",
      "木綿豆腐 30g(水切り)",
      "新玉ねぎ(みじん) 15g",
      "片栗粉 小さじ1",
      "だし汁 大さじ1",
    ],
    subs: [
      { from: "鶏ひき肉", to: "豚赤身ひき肉・ささみ(細切れ)・鮭缶(骨抜き)", note: "鉄分を足したい日は豚赤身が◎" },
      { from: "木綿豆腐", to: "絹豆腐(水切り強め)・高野豆腐(すりおろし)・茹でじゃがいも", note: "高野豆腐は鉄分と粘度UP" },
      { from: "新玉ねぎ", to: "普通の玉ねぎ(レンジ長め)・冷凍みじん玉ねぎ・長ねぎ白い部分", note: "" },
      { from: "片栗粉", to: "米粉・小麦粉(小麦OKの場合)", note: "つなぎ用途。量は同じ" },
      { from: "だし汁", to: "昆布水・野菜のゆで汁・粉末だし(無塩)", note: "塩分無添加のものを" },
    ],
    adultIngredients: [
      "鶏ひき肉 300g",
      "木綿豆腐 150g",
      "新玉ねぎ 1/2個",
      "卵 1個、パン粉、塩こしょう",
    ],
    steps: [
      "新玉ねぎをみじん切りにし、レンジで2分加熱して冷ます。",
      "ひき肉・水切り豆腐・玉ねぎ・片栗粉をよく混ぜる。",
      "子ども用は直径3cmに丸め、蓋をして蒸し焼きに8分。",
      "中心まで火が通ったか必ず確認。",
      "冷ましてから歯ぐきでつぶれる固さを指で確認。",
    ],
    adultNote: "大人用は塩こしょう・卵・パン粉を加える前に子ども分を取り分ける。",
    safety: [
      "中心温度75度で1分以上加熱",
      "固さは肉団子程度に。固すぎたらだしを足して再加熱",
    ],
    nutrition: { kcal: 95, protein: 7.2, iron: 0.6 },
  },
  recipe_salmon_an: {
    title: "鮭の大根おろしあん",
    time: 20,
    servings: "子ども1食分",
    kidIngredients: [
      "生鮭(骨取り) 20g",
      "大根おろし 大さじ2",
      "だし汁 50ml",
      "片栗粉 小さじ1/2",
    ],
    subs: [
      { from: "生鮭", to: "鮭水煮缶(汁気切る)・たら・かじき・めかじき(骨抜き)", note: "缶詰は骨なしで最も楽" },
      { from: "大根おろし", to: "かぶのすりおろし・加熱トマト角切り・茹で人参ペースト", note: "" },
      { from: "だし汁", to: "昆布水・無塩野菜スープ", note: "" },
      { from: "片栗粉", to: "米粉・くず粉", note: "" },
    ],
    adultIngredients: [
      "生鮭 2切れ、大根 1/4本、だし・醤油・みりん",
    ],
    steps: [
      "鮭は皮と小骨を丁寧に除く。",
      "だし汁で鮭を煮て火を通す(5分)。",
      "大根おろしを加え、水溶き片栗粉でとろみをつける。",
      "鮭を1cm角にほぐしてあんをかける。",
    ],
    adultNote: "大人用はとろみをつける前に取り分け、醤油・みりんで調味。",
    safety: [
      "骨は必ず除去。不安なら缶詰の鮭水煮を使用",
      "熱すぎる場合は冷ましてから提供",
    ],
    nutrition: { kcal: 40, protein: 4.8, iron: 0.3 },
  },
  recipe_liver_natto: {
    title: "鶏レバー納豆丼",
    time: 15,
    servings: "子ども1食分",
    kidIngredients: [
      "軟飯 80g",
      "市販の鶏レバーペースト 小さじ1",
      "ひきわり納豆 15g",
      "刻みのり 少々",
    ],
    subs: [
      { from: "軟飯", to: "やわらかうどん(刻み)・オートミール粥・パン粥", note: "" },
      { from: "鶏レバーペースト", to: "牛レバーBF・赤身ひき肉そぼろ・ひじき煮(細かく)", note: "鉄分を確保できればOK" },
      { from: "ひきわり納豆", to: "きな粉 小さじ1・茹で大豆(細かく潰す)・豆腐", note: "大豆アレルギーなら省略可" },
      { from: "刻みのり", to: "青のり・ふりかけ(無塩)・ごま(すりごま)", note: "" },
    ],
    adultIngredients: [
      "(大人は別メニュー推奨)",
    ],
    steps: [
      "納豆は熱湯をかけてぬめりを軽く落とす(ひきわりなら不要)。",
      "軟飯にレバーペーストを混ぜる。",
      "納豆を乗せ、のりを少量ちらす。",
    ],
    adultNote: "レバーは市販ベビーフード品を使うと手軽で鉄分強化に最適。",
    safety: [
      "納豆のタレは使わない(塩分過多)",
      "レバーは週1〜2回までを目安に",
    ],
    nutrition: { kcal: 130, protein: 6.5, iron: 1.8 },
  },
  recipe_pork_soboro: {
    title: "豚そぼろと春野菜",
    time: 25,
    servings: "子ども1食分",
    kidIngredients: [
      "豚赤身ひき肉 15g",
      "新キャベツ 20g",
      "人参 10g",
      "だし汁 80ml",
    ],
    subs: [
      { from: "豚赤身ひき肉", to: "牛赤身ひき肉・鶏ひき肉・ツナ水煮(汁切り)", note: "鉄分重視なら赤身" },
      { from: "新キャベツ", to: "普通キャベツ(煮時間+3分)・白菜・レタス(加熱)", note: "" },
      { from: "人参", to: "かぼちゃ・さつまいも・パプリカ(皮除去)", note: "色合いと甘みを担保" },
      { from: "だし汁", to: "昆布水・野菜スープ・水+粉末無塩だし", note: "" },
    ],
    adultIngredients: [
      "(大人は味噌と砂糖を足してそぼろ丼に)",
    ],
    steps: [
      "野菜を5mm角に切る。",
      "だし汁で野菜を柔らかく煮る(8分)。",
      "豚ひきを加えて火を通す(5分)。",
      "アクを取り、歯ぐきでつぶれるか確認。",
    ],
    adultNote: "取り分け後、大人用に味噌・砂糖・醤油を加えて煮詰める。",
    safety: [
      "肉は完全に色が変わるまで加熱",
      "子どもはあんかけ程度の水分を保つ",
    ],
    nutrition: { kcal: 110, protein: 6.0, iron: 0.9 },
  },
  recipe_fish_tofu_an: {
    title: "白身魚の豆腐あんかけ",
    time: 20,
    servings: "子ども1食分",
    kidIngredients: [
      "白身魚(たら等) 15g",
      "絹豆腐 30g",
      "だし汁 60ml",
      "片栗粉 小さじ1/2",
    ],
    subs: [
      { from: "白身魚", to: "鮭(骨抜き)・鶏ささみ(茹でほぐし)・しらす(塩抜き)", note: "" },
      { from: "絹豆腐", to: "木綿豆腐・高野豆腐(戻しすりおろし)・茹で卵黄", note: "" },
      { from: "だし汁", to: "昆布水・野菜スープ", note: "" },
      { from: "片栗粉", to: "米粉・くず粉", note: "" },
    ],
    adultIngredients: [
      "(大人はポン酢等で)",
    ],
    steps: [
      "魚の骨を除き、だしで火を通す。",
      "豆腐を1cm角にし、加えて温める。",
      "魚をほぐし、水溶き片栗粉でとろみ。",
    ],
    adultNote: "大人は生姜とポン酢を添える。",
    safety: [
      "骨は2重チェック",
      "豆腐は潰れる固さを確認",
    ],
    nutrition: { kcal: 55, protein: 5.8, iron: 0.3 },
  },
  recipe_beef_stew: {
    title: "牛赤身と野菜のだし煮",
    time: 25,
    servings: "子ども1食分",
    kidIngredients: [
      "牛赤身薄切り 15g",
      "人参 15g",
      "新玉ねぎ 15g",
      "だし汁 100ml",
    ],
    subs: [
      { from: "牛赤身薄切り", to: "豚赤身薄切り・鶏もも(皮なし)・鶏ひき肉", note: "鉄分は牛>豚>鶏" },
      { from: "人参", to: "かぼちゃ・大根・パプリカ(皮除去)", note: "" },
      { from: "新玉ねぎ", to: "普通の玉ねぎ・長ねぎ白い部分・冷凍玉ねぎ", note: "" },
      { from: "だし汁", to: "昆布水・野菜スープ・無塩コンソメ", note: "" },
    ],
    adultIngredients: [
      "(大人はビーフシチューのルーを後から追加)",
    ],
    steps: [
      "牛肉を5mm幅に切る。",
      "野菜を1cm角にし、だしで柔らかく煮る(10分)。",
      "牛肉を加えて火を通す(5分)。",
      "肉が固い場合はさらに5分煮る。",
    ],
    adultNote: "取り分け後、大人用にデミグラスやルーを追加可能。",
    safety: [
      "牛肉は必ず完全加熱",
      "肉が固いと誤嚥リスク。短く切る",
    ],
    nutrition: { kcal: 105, protein: 5.5, iron: 1.1 },
  },
  recipe_nikujaga: {
    title: "取り分け肉じゃが",
    time: 30,
    servings: "子ども1食分＋大人2人分",
    kidIngredients: [
      "じゃがいも 20g",
      "人参 10g",
      "新玉ねぎ 15g",
      "牛または豚赤身 10g",
      "だし汁(取り分け用)",
    ],
    subs: [
      { from: "じゃがいも", to: "さつまいも・かぼちゃ・里芋(よく加熱)", note: "甘みが増す" },
      { from: "人参", to: "パプリカ(皮除去)・かぶ・大根", note: "" },
      { from: "新玉ねぎ", to: "普通の玉ねぎ・長ねぎ白い部分", note: "" },
      { from: "牛または豚赤身", to: "鶏もも(皮なし)・鶏ひき肉・豆腐", note: "動物性なしなら豆腐で" },
      { from: "だし汁", to: "昆布水・水+粉末無塩だし", note: "" },
    ],
    adultIngredients: [
      "じゃがいも 3個、人参 1本、玉ねぎ 1個、牛薄切り 200g、だし・醤油・みりん・砂糖",
    ],
    steps: [
      "全材料を小さく切り、だしで柔らかく煮る。",
      "野菜が柔らかくなったら子ども分(1cm角)を取り分け。",
      "子ども用は汁気を軽く絞って提供。",
      "大人用に醤油・みりん・砂糖を加えて煮詰める。",
    ],
    adultNote: "味付け前の取り分けが最重要。だしのみで子どもの味覚を育てる。",
    safety: [
      "じゃがいもはフォークでつぶれる固さまで。固いと喉に詰まる",
      "1cm角を徹底",
    ],
    nutrition: { kcal: 115, protein: 4.2, iron: 0.7 },
  },
};

// 食材名（部分一致）→ 代替食材辞書。全メニューの items から引く
window.INGREDIENT_SUBS = [
  { match: ["食パン"], to: "ロールパン(耳なし)・バターロール・蒸しパン・軟飯", note: "パンは常に耳を除く" },
  { match: ["軟飯"], to: "5倍粥・やわらかご飯・やわらかうどん(刻み)・オートミール粥", note: "" },
  { match: ["刻みうどん", "うどん"], to: "そうめん(塩抜き茹で)・マカロニ・軟飯", note: "そうめんは塩分注意" },
  { match: ["マカロニ"], to: "スパゲッティ(短く折る)・うどん(刻み)・軟飯", note: "" },
  { match: ["オートミール"], to: "コーンフレーク・食パン粥・軟飯+牛乳", note: "" },
  { match: ["コーンフレーク"], to: "オートミール・ライスシリアル・食パン粥", note: "無糖タイプを選ぶ" },

  { match: ["鶏ひき肉", "鶏ひき"], to: "豚赤身ひき肉・ささみ(細切れ)・木綿豆腐", note: "" },
  { match: ["豚赤身", "豚ひき"], to: "鶏ひき肉・牛赤身ひき肉・ツナ水煮", note: "" },
  { match: ["牛赤身", "牛薄切り"], to: "豚赤身・鶏もも(皮なし)・鶏ひき肉", note: "鉄分は牛>豚>鶏" },
  { match: ["鶏レバー", "レバーペースト"], to: "牛レバーBF・赤身ひき肉そぼろ・ひじき煮", note: "鉄分確保が目的" },
  { match: ["ツナ水煮", "ツナ"], to: "鮭水煮缶・しらす(塩抜き)・鶏ささみ", note: "油漬けは避ける" },
  { match: ["しらす"], to: "かつお削り節・ツナ水煮・鮭フレーク(減塩)", note: "塩抜き必須" },
  { match: ["鮭"], to: "たら・かじき(骨抜き)・鮭水煮缶", note: "缶詰なら骨なしで楽" },
  { match: ["白身魚", "たら"], to: "鮭(骨抜き)・かれい・鶏ささみ", note: "" },

  { match: ["絹豆腐", "豆腐"], to: "木綿豆腐・高野豆腐(戻しすりおろし)・茹で卵黄", note: "大豆アレなら卵黄" },
  { match: ["納豆", "ひきわり納豆"], to: "きな粉 小さじ1・茹で大豆(潰す)・豆腐", note: "大豆アレなら省略" },

  { match: ["新キャベツ", "キャベツ"], to: "白菜・レタス(加熱)・小松菜(茹で)", note: "" },
  { match: ["新玉ねぎ", "玉ねぎ"], to: "長ねぎ白い部分・冷凍みじん玉ねぎ・パプリカ", note: "" },
  { match: ["人参"], to: "かぼちゃ・さつまいも・パプリカ(皮除去)", note: "色と甘みを担保" },
  { match: ["大根"], to: "かぶ・白菜芯・ズッキーニ", note: "" },
  { match: ["じゃがいも"], to: "さつまいも・かぼちゃ・里芋(よく加熱)", note: "" },
  { match: ["ブロッコリー"], to: "カリフラワー・ほうれん草(茹で)・アスパラ穂先", note: "穂先のみ使用" },
  { match: ["かぼちゃ"], to: "さつまいも・人参・じゃがいも", note: "" },
  { match: ["トマト"], to: "トマト水煮缶(加熱)・パプリカ(加熱)・すりおろし人参", note: "皮と種を除く" },

  { match: ["バナナ"], to: "りんご(すりおろし)・完熟桃・マンゴー(少量)", note: "" },
  { match: ["いちご"], to: "完熟キウイ(1/4)・りんご(すりおろし)・バナナ", note: "必ず1/4カット" },
  { match: ["りんご"], to: "すりおろし梨・バナナ・桃", note: "" },
  { match: ["キウイ"], to: "完熟バナナ・いちご(1/4)・桃", note: "青いキウイは避ける" },

  { match: ["牛乳"], to: "フォローアップミルク・無調整豆乳(大豆OK)・粉ミルク調乳", note: "乳アレなら豆乳" },
  { match: ["プレーンヨーグルト", "ヨーグルト"], to: "豆乳ヨーグルト・カッテージチーズ・牛乳と片栗粉のホワイトソース", note: "" },
  { match: ["溶けるチーズ", "粉チーズ"], to: "カッテージチーズ・ベビーチーズ(塩分少ない物)", note: "塩分に注意" },
  { match: ["全卵", "卵液", "ゆで卵", "卵"], to: "豆腐・鶏ひき肉・ツナ(つなぎ用途)", note: "卵アレ時の置換" },

  { match: ["だし汁", "かつお出汁"], to: "昆布水・野菜のゆで汁・無塩粉末だし", note: "塩分無添加のものを" },
  { match: ["片栗粉"], to: "米粉・くず粉・コーンスターチ", note: "" },
  { match: ["青のり", "刻みのり"], to: "すりごま・きな粉・ふりかけ(無塩)", note: "" },
  { match: ["きなこ"], to: "すりごま・青のり・粉ミルク", note: "" },
  { match: ["わかめ"], to: "ひじき(細かく)・小松菜(茹で)・のり(ちぎる)", note: "" },

  { match: ["ビスケット", "蒸しパン"], to: "赤ちゃんせんべい・ロールパン・ふかし芋", note: "甘さ控えめを" },
];

window.getSubsFor = function(meal) {
  if (!meal || !meal.items) return [];
  const results = [];
  const seen = new Set();
  for (const item of meal.items) {
    for (const sub of window.INGREDIENT_SUBS) {
      if (sub.match.some(m => item.includes(m))) {
        const key = sub.match[0];
        if (seen.has(key)) break;
        seen.add(key);
        // Extract the canonical name from the item string
        const displayName = sub.match.find(m => item.includes(m)) || sub.match[0];
        results.push({ from: displayName, to: sub.to, note: sub.note });
        break;
      }
    }
  }
  return results;
};

window.getSubsForSnack = function(snack) {
  if (!snack) return [];
  const text = (snack.title || "") + " " + (snack.note || "");
  const results = [];
  const seen = new Set();
  for (const sub of window.INGREDIENT_SUBS) {
    if (sub.match.some(m => text.includes(m))) {
      const key = sub.match[0];
      if (seen.has(key)) continue;
      seen.add(key);
      const displayName = sub.match.find(m => text.includes(m)) || sub.match[0];
      results.push({ from: displayName, to: sub.to, note: sub.note });
    }
  }
  return results;
};

// カレンダー: 月ごとに日付→weekdayでメニュー取得
// 5月は31日、2026年5月1日は金曜日
window.CALENDAR_START = {
  5: { days: 31, firstWeekday: 5 },   // 金曜始まり
  6: { days: 30, firstWeekday: 1 },
  7: { days: 31, firstWeekday: 3 },
  8: { days: 31, firstWeekday: 6 },
  9: { days: 30, firstWeekday: 2 },
  10: { days: 31, firstWeekday: 4 },
  11: { days: 30, firstWeekday: 0 },
  12: { days: 31, firstWeekday: 2 },
};

// 他月は同じ7日ローテをデモ用に流用（食材だけ月色で示唆）
window.getMeal = function(month, day) {
  const cal = window.CALENDAR_START[month];
  if (!cal) return null;
  const weekday = (cal.firstWeekday + day - 1) % 7;
  return window.MEALS_MAY[weekday];
};
