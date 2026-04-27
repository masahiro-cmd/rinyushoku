// 2週間パターン献立データ
// アンカー: 2026年5月4日(月) = パターン0開始
// 各パターン = 月〜日の7日分 × 2週連続使用
// 2026年5月1〜3日は特例でパターン0の金・土・日を参照

// 各 meal オブジェクトの形式は meals.js / meals_by_month.js と同じ
// パターン配列のインデックス = 曜日 (0=日 ... 6=土)

// 新規パターン作成のヘルパー関数: 1週分の7日メニューをまとめて定義
// 引数: { mon, tue, wed, thu, fri, sat, sun } 各値 = {breakfast, lunch, dinner, snacks}
// 戻り値: 配列[0=日,1=月,...,6=土]
function wk(days) {
  const byWeekday = [];
  byWeekday[0] = { weekday: 0, ...days.sun };
  byWeekday[1] = { weekday: 1, ...days.mon };
  byWeekday[2] = { weekday: 2, ...days.tue };
  byWeekday[3] = { weekday: 3, ...days.wed };
  byWeekday[4] = { weekday: 4, ...days.thu };
  byWeekday[5] = { weekday: 5, ...days.fri };
  byWeekday[6] = { weekday: 6, ...days.sat };
  return byWeekday;
}

// ============================================================
// パターン 1: 5/18–5/31 — 春(後半) 卵・納豆・ごはん中心
// ============================================================
const PATTERN_1 = wk({
  mon: {
    breakfast: { title: "ごはん・卵焼き・りんご", items: ["軟飯 80g", "全卵焼き(完全加熱) 1/2個", "りんごすりおろし 大さじ2"], tags: ["卵"], note: "卵はしっかり火を通す。" },
    lunch: { title: "しらすと小松菜のおにぎり", items: ["軟飯おにぎり 80g", "しらす(塩抜き) 10g", "茹で小松菜 10g"], tags: ["魚"], prepTime: 10, note: "前歯でかじり取る練習に。" },
    dinner: { title: "鶏ひきとキャベツの煮物・軟飯・味噌汁", items: ["軟飯 90g", "鶏ひき肉 15g", "新キャベツ 20g", "人参 10g", "味噌汁具 大さじ2"], tags: ["鉄分","肉"], prepTime: 20, iron: true, recipe: "recipe_pork_soboro" },
    snacks: [{ time: "10:00", title: "バナナ", note: "輪切り" }, { time: "15:00", title: "ヨーグルト＋いちご", note: "いちご1/4" }],
  },
  tue: {
    breakfast: { title: "パンがゆ＋ヨーグルト", items: ["食パン(耳なし) 1/3枚", "牛乳 70ml", "プレーンヨーグルト 大さじ2"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "納豆と野菜の軟飯丼", items: ["軟飯 80g", "ひきわり納豆 15g", "茹で人参 10g", "きざみのり少々"], tags: ["鉄分","大豆"], prepTime: 8, iron: true, note: "納豆のタレは使わない。" },
    dinner: { title: "鮭の大根おろしあん・軟飯・ブロッコリー", items: ["軟飯 90g", "生鮭(骨抜き) 20g", "大根おろし 大さじ2", "ブロッコリー穂先 10g"], tags: ["魚"], prepTime: 20, recipe: "recipe_salmon_an" },
    snacks: [{ time: "10:00", title: "蒸しかぼちゃ", note: "1cm角" }, { time: "15:00", title: "ミルク＋蒸しパン", note: "" }],
  },
  wed: {
    breakfast: { title: "オートミールきな粉＋バナナ", items: ["オートミール 15g(乾燥)", "牛乳 80ml", "きな粉 小さじ1/2", "バナナ 1/3本"], tags: ["乳","大豆"], note: "" },
    lunch: { title: "豆腐とキャベツのあんかけうどん", items: ["刻みうどん 60g", "絹豆腐 30g", "新キャベツ 20g", "片栗粉あん"], tags: ["大豆","小麦"], prepTime: 12, note: "" },
    dinner: { title: "豚そぼろとかぼちゃ・軟飯・味噌汁", items: ["軟飯 90g", "豚赤身そぼろ 15g", "かぼちゃ煮 大さじ2", "味噌汁具(わかめ) 大さじ2"], tags: ["鉄分","肉"], prepTime: 20, iron: true, recipe: "recipe_pork_soboro" },
    snacks: [{ time: "10:00", title: "おにぎり(青のり)", note: "直径3cm" }, { time: "15:00", title: "ヨーグルト＋バナナ", note: "" }],
  },
  thu: {
    breakfast: { title: "食パンチーズ焼き＋りんご", items: ["食パン(耳なし) 1/3枚", "溶けるチーズ 1/3枚", "りんご(加熱) 大さじ2"], tags: ["乳","小麦"], note: "チーズは塩分少なめを。" },
    lunch: { title: "鮭フレークと人参の軟飯", items: ["軟飯 80g", "減塩鮭フレーク 10g", "茹で人参 10g", "小松菜茹で 10g"], tags: ["魚"], prepTime: 8, note: "フレークは減塩タイプを。" },
    dinner: { title: "鶏レバーと納豆の軟飯丼・わかめ味噌汁", items: ["軟飯 80g", "鶏レバーペースト 小さじ1", "ひきわり納豆 15g", "わかめ味噌汁 大さじ2"], tags: ["鉄分","大豆"], prepTime: 12, iron: true, recipe: "recipe_liver_natto" },
    snacks: [{ time: "10:00", title: "バナナきな粉", note: "" }, { time: "15:00", title: "ミルク＋ビスケット", note: "" }],
  },
  fri: {
    breakfast: { title: "パンがゆ＋バナナ", items: ["食パン(耳なし) 1/3枚", "牛乳 80ml", "バナナ 1/3本"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "しらすとキャベツの混ぜごはん", items: ["軟飯 80g", "しらす(塩抜き) 10g", "新キャベツ 20g"], tags: ["魚"], prepTime: 8, note: "" },
    dinner: { title: "白身魚の豆腐あんかけ・軟飯・新玉ねぎスープ", items: ["軟飯 90g", "白身魚 15g", "豆腐あん 大さじ2", "新玉ねぎスープ大さじ2"], tags: ["魚","大豆"], prepTime: 20, recipe: "recipe_fish_tofu_an" },
    snacks: [{ time: "10:00", title: "蒸しさつまいも", note: "1cm角" }, { time: "15:00", title: "ヨーグルト＋いちご", note: "いちご1/4" }],
  },
  sat: {
    breakfast: { title: "ごはん・卵焼き・ヨーグルト", items: ["軟飯 80g", "全卵焼き 1/2個", "プレーンヨーグルト 大さじ2"], tags: ["卵","乳"], note: "" },
    lunch: { title: "マカロニミルク煮", items: ["マカロニ 30g", "新玉ねぎ 15g", "人参 10g", "牛乳 50ml"], tags: ["乳","小麦"], prepTime: 15, note: "マカロニは指でつぶれる固さ。" },
    dinner: { title: "取り分け肉じゃが・軟飯・味噌汁", items: ["軟飯 90g", "肉じゃが(味付け前) 40g", "味噌汁具 大さじ2"], tags: ["鉄分","肉"], prepTime: 30, iron: true, recipe: "recipe_nikujaga" },
    snacks: [{ time: "10:00", title: "バナナ", note: "輪切り" }, { time: "15:00", title: "蒸しパン＋牛乳", note: "" }],
  },
  sun: {
    breakfast: { title: "食パンとヨーグルト・キウイ", items: ["食パン(耳なし) 1/3枚", "プレーンヨーグルト 大さじ3", "キウイ(完熟) 1/4個"], tags: ["乳","小麦"], note: "青いキウイは避ける。" },
    lunch: { title: "鶏ささみとキャベツのうどん", items: ["刻みうどん 60g", "鶏ささみ(茹でほぐし) 15g", "新キャベツ 20g"], tags: ["肉","小麦"], prepTime: 12, note: "" },
    dinner: { title: "牛赤身と野菜のだし煮・軟飯", items: ["軟飯 90g", "牛赤身 15g", "人参・新玉ねぎ 30g", "ブロッコリー穂先 10g"], tags: ["鉄分","肉"], prepTime: 25, iron: true, recipe: "recipe_beef_stew" },
    snacks: [{ time: "10:00", title: "蒸しかぼちゃ", note: "" }, { time: "15:00", title: "ヨーグルト＋バナナ", note: "" }],
  },
});

// ============================================================
// パターン 3: 6/15–6/28 — 梅雨 豆腐・ナスあんかけ中心
// ============================================================
const PATTERN_3 = wk({
  mon: {
    breakfast: { title: "オートミール豆乳粥＋バナナ", items: ["オートミール 15g(乾燥)", "無調整豆乳 80ml", "バナナ 1/3本"], tags: ["大豆"], note: "乳アレ児にも対応。" },
    lunch: { title: "豆腐と野菜のあんかけうどん", items: ["刻みうどん 60g", "絹豆腐 30g", "茹でほうれん草 10g", "人参 10g"], tags: ["鉄分","大豆","小麦"], prepTime: 15, iron: true, note: "" },
    dinner: { title: "鶏ささみとナスのあんかけ・軟飯", items: ["軟飯 90g", "鶏ささみ 15g", "ナス(皮なし) 30g", "かぶすりおろし"], tags: ["肉"], prepTime: 20, recipe: "recipe_sasami_nasu" },
    snacks: [{ time: "10:00", title: "蒸しさつまいも", note: "1cm角" }, { time: "15:00", title: "ヨーグルト＋バナナ", note: "" }],
  },
  tue: {
    breakfast: { title: "食パンのミルク煮＋りんご", items: ["食パン(耳なし) 1/3枚", "牛乳 80ml", "りんご(加熱) 大さじ2"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "鮭とキャベツのクリームスープごはん", items: ["軟飯 80g", "鮭(骨抜き) 15g", "キャベツ 15g", "牛乳 50ml"], tags: ["魚","乳"], prepTime: 15, note: "" },
    dinner: { title: "豚そぼろとナス・軟飯・味噌汁", items: ["軟飯 90g", "豚赤身そぼろ 15g", "ナス(皮なし) 20g", "味噌汁具 大さじ2"], tags: ["鉄分","肉"], prepTime: 20, iron: true, recipe: "recipe_pork_soboro" },
    snacks: [{ time: "10:00", title: "バナナきな粉", note: "" }, { time: "15:00", title: "ミルク＋ビスケット", note: "" }],
  },
  wed: {
    breakfast: { title: "ヨーグルトパンがゆ", items: ["食パン(耳なし) 1/3枚", "プレーンヨーグルト 大さじ3", "いちご 1/4カット 2個"], tags: ["乳","小麦"], note: "いちごは1/4。" },
    lunch: { title: "豆腐とトマトのうどん", items: ["刻みうどん 60g", "絹豆腐 30g", "加熱トマト 大さじ2", "新玉ねぎ 10g"], tags: ["大豆","小麦"], prepTime: 12, note: "トマトは皮・種除く。" },
    dinner: { title: "白身魚の豆腐あんかけ・軟飯・ブロッコリー", items: ["軟飯 90g", "白身魚 15g", "豆腐あん 大さじ2", "ブロッコリー穂先 10g"], tags: ["魚","大豆"], prepTime: 20, recipe: "recipe_fish_tofu_an" },
    snacks: [{ time: "10:00", title: "蒸しかぼちゃ", note: "" }, { time: "15:00", title: "ヨーグルト＋キウイ", note: "完熟キウイ1/4" }],
  },
  thu: {
    breakfast: { title: "オートミールきな粉＋バナナ", items: ["オートミール 15g(乾燥)", "牛乳 80ml", "きな粉 小さじ1/2", "バナナ 1/3本"], tags: ["乳","大豆"], note: "" },
    lunch: { title: "納豆とナスの混ぜごはん", items: ["軟飯 80g", "ひきわり納豆 15g", "ナス(皮なし)煮 大さじ2"], tags: ["鉄分","大豆"], prepTime: 10, iron: true, note: "" },
    dinner: { title: "鶏レバー入りハンバーグ・軟飯・人参煮", items: ["軟飯 90g", "鶏レバー入りハンバーグ 小1個", "人参煮 大さじ2"], tags: ["鉄分","肉"], prepTime: 25, iron: true, recipe: "recipe_liver_hamburg" },
    snacks: [{ time: "10:00", title: "バナナ", note: "輪切り" }, { time: "15:00", title: "ミルク＋蒸しパン", note: "" }],
  },
  fri: {
    breakfast: { title: "食パンチーズ・キウイ", items: ["食パン(耳なし) 1/3枚", "溶けるチーズ 1/3枚", "キウイ(完熟) 1/4個"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "ツナと豆腐のうどん", items: ["刻みうどん 60g", "ツナ水煮 10g", "絹豆腐 20g", "新玉ねぎ 10g"], tags: ["大豆","魚","小麦"], prepTime: 12, note: "" },
    dinner: { title: "鮭の大根おろしあん・軟飯・小松菜", items: ["軟飯 90g", "生鮭 20g", "大根おろし 大さじ2", "小松菜茹で 10g"], tags: ["魚"], prepTime: 20, recipe: "recipe_salmon_an" },
    snacks: [{ time: "10:00", title: "蒸しさつまいも", note: "" }, { time: "15:00", title: "ヨーグルト＋バナナ", note: "" }],
  },
  sat: {
    breakfast: { title: "ごはん・ゆで卵・バナナ", items: ["軟飯 80g", "全卵(完全加熱) 1/2個", "バナナ 1/3本"], tags: ["卵"], note: "黄身はほぐす。" },
    lunch: { title: "マカロニと野菜の豆乳ソース", items: ["マカロニ 30g", "新玉ねぎ 15g", "人参 10g", "無調整豆乳 50ml"], tags: ["大豆","小麦"], prepTime: 15, note: "" },
    dinner: { title: "牛赤身と野菜のだし煮・軟飯", items: ["軟飯 90g", "牛赤身 15g", "人参・玉ねぎ 30g"], tags: ["鉄分","肉"], prepTime: 25, iron: true, recipe: "recipe_beef_stew" },
    snacks: [{ time: "10:00", title: "蒸しかぼちゃ", note: "" }, { time: "15:00", title: "ヨーグルト＋いちご", note: "いちご1/4" }],
  },
  sun: {
    breakfast: { title: "パンがゆ＋ヨーグルト＋りんご", items: ["食パン(耳なし) 1/3枚", "牛乳 70ml", "プレーンヨーグルト 大さじ2", "りんごすりおろし 大さじ1"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "豆腐とナスのあんかけうどん", items: ["刻みうどん 60g", "絹豆腐 30g", "ナス(皮なし) 15g", "かつお出汁"], tags: ["大豆","小麦"], prepTime: 12, note: "" },
    dinner: { title: "取り分け筑前煮・軟飯・味噌汁", items: ["軟飯 90g", "筑前煮(味付け前取り分け) 40g", "味噌汁具 大さじ2"], tags: ["鉄分","肉"], prepTime: 30, iron: true, recipe: "recipe_nikujaga" },
    snacks: [{ time: "10:00", title: "バナナ", note: "輪切り" }, { time: "15:00", title: "ミルク＋ビスケット", note: "" }],
  },
});

// ============================================================
// パターン 4: 6/29–7/12 — 初夏 トマト・きゅうりで食欲増進
// ============================================================
const PATTERN_4 = wk({
  mon: {
    breakfast: { title: "オートミールミルク＋桃", items: ["オートミール 15g(乾燥)", "牛乳 80ml", "桃(完熟・皮なし) 大さじ2"], tags: ["乳"], note: "桃は完熟を1cm角。" },
    lunch: { title: "そうめんとツナ・加熱きゅうり", items: ["そうめん(塩抜き) 50g", "ツナ水煮 15g", "加熱きゅうり 15g"], tags: ["魚","小麦"], prepTime: 10, note: "そうめんは塩抜き必須。" },
    dinner: { title: "鶏ささみのトマト煮・軟飯・人参", items: ["軟飯 90g", "鶏ささみ 15g", "加熱トマト 20g", "茹で人参 10g"], tags: ["肉"], prepTime: 15, note: "" },
    snacks: [{ time: "10:00", title: "麦茶＋赤ちゃんせんべい", note: "水分補給" }, { time: "15:00", title: "ヨーグルト＋桃", note: "" }],
  },
  tue: {
    breakfast: { title: "食パンチーズ＋トマト", items: ["食パン(耳なし) 1/3枚", "溶けるチーズ 1/3枚", "加熱トマト 大さじ2"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "そうめんしらす・加熱トマト", items: ["そうめん(塩抜き) 50g", "しらす(塩抜き) 10g", "加熱トマト 大さじ2"], tags: ["魚","小麦"], prepTime: 10, note: "" },
    dinner: { title: "鮭のあんかけ・軟飯・茹でブロッコリー", items: ["軟飯 90g", "生鮭 20g", "ブロッコリー穂先 15g", "大根おろし 大さじ1"], tags: ["魚"], prepTime: 20, recipe: "recipe_salmon_an" },
    snacks: [{ time: "10:00", title: "バナナ＋麦茶", note: "" }, { time: "15:00", title: "ヨーグルト＋すいか(種なし)", note: "1cm角" }],
  },
  wed: {
    breakfast: { title: "オートミールヨーグルト＋トマト", items: ["オートミール 15g(乾燥)", "プレーンヨーグルト 大さじ3", "加熱トマト 大さじ1"], tags: ["乳"], note: "" },
    lunch: { title: "冷やしうどん風(加熱済)＋ツナ", items: ["刻みうどん 60g", "ツナ水煮 15g", "加熱きゅうり 10g", "冷まし昆布だし"], tags: ["魚","小麦"], prepTime: 10, note: "だしは人肌まで冷ます。" },
    dinner: { title: "鶏ひきとナスのトロトロ煮・軟飯", items: ["軟飯 90g", "鶏ひき肉 15g", "ナス(皮なし) 20g"], tags: ["鉄分","肉"], prepTime: 20, iron: true, recipe: "recipe_sasami_nasu" },
    snacks: [{ time: "10:00", title: "蒸しかぼちゃ", note: "" }, { time: "15:00", title: "麦茶＋バナナ", note: "" }],
  },
  thu: {
    breakfast: { title: "パンがゆ＋桃", items: ["食パン(耳なし) 1/3枚", "牛乳 70ml", "桃(完熟) 大さじ2"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "そうめんと炒り卵", items: ["そうめん(塩抜き) 50g", "炒り卵(完全加熱) 15g", "加熱きゅうり 10g"], tags: ["卵","小麦"], prepTime: 10, note: "卵は完全加熱してよく崩す。" },
    dinner: { title: "白身魚の豆腐あんかけ・軟飯・トマト", items: ["軟飯 90g", "白身魚 15g", "豆腐あん 大さじ2", "加熱トマト 10g"], tags: ["魚","大豆"], prepTime: 20, recipe: "recipe_fish_tofu_an" },
    snacks: [{ time: "10:00", title: "麦茶＋赤ちゃんせんべい", note: "" }, { time: "15:00", title: "ヨーグルト＋バナナ", note: "" }],
  },
  fri: {
    breakfast: { title: "オートミールきな粉＋トマト", items: ["オートミール 15g(乾燥)", "牛乳 80ml", "きな粉 小さじ1/2", "加熱トマト 大さじ1"], tags: ["乳","大豆"], note: "" },
    lunch: { title: "そうめんツナ・野菜ミックス", items: ["そうめん(塩抜き) 50g", "ツナ水煮 15g", "加熱きゅうり 10g", "加熱トマト 10g"], tags: ["魚","小麦"], prepTime: 10, note: "冷凍野菜ミックスを活用。" },
    dinner: { title: "鶏レバーハンバーグ・軟飯・かぼちゃ", items: ["軟飯 90g", "鶏レバー入りハンバーグ 小1個", "かぼちゃ煮 大さじ2"], tags: ["鉄分","肉"], prepTime: 25, iron: true, recipe: "recipe_liver_hamburg" },
    snacks: [{ time: "10:00", title: "麦茶＋バナナ", note: "" }, { time: "15:00", title: "ヨーグルト＋桃", note: "" }],
  },
  sat: {
    breakfast: { title: "食パントマト焼き", items: ["食パン(耳なし) 1/3枚", "加熱トマト 大さじ2", "溶けるチーズ 1/4枚"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "そうめんと鶏ささみ", items: ["そうめん(塩抜き) 50g", "鶏ささみ(ほぐし) 15g", "加熱きゅうり 10g", "加熱トマト 10g"], tags: ["肉","小麦"], prepTime: 12, note: "" },
    dinner: { title: "鶏ささみマッシュ・ナス煮・軟飯", items: ["軟飯 90g", "鶏ささみマッシュ 15g", "ナスのトロトロ煮 30g"], tags: ["肉"], prepTime: 20, recipe: "recipe_sasami_nasu" },
    snacks: [{ time: "10:00", title: "バナナ＋麦茶", note: "" }, { time: "15:00", title: "ヨーグルト＋すいか(種なし)", note: "" }],
  },
  sun: {
    breakfast: { title: "オートミールトマト粥", items: ["オートミール 15g(乾燥)", "水 80ml", "加熱トマト 大さじ2", "粉チーズ少々"], tags: ["乳"], note: "" },
    lunch: { title: "そうめんとしらす・きゅうり", items: ["そうめん(塩抜き) 50g", "しらす(塩抜き) 10g", "加熱きゅうり 15g"], tags: ["魚","小麦"], prepTime: 10, note: "" },
    dinner: { title: "鶏ささみのトマト煮・軟飯・ブロッコリー", items: ["軟飯 90g", "鶏ささみ 15g", "加熱トマト 20g", "ブロッコリー穂先 10g"], tags: ["肉"], prepTime: 15, note: "" },
    snacks: [{ time: "10:00", title: "麦茶＋蒸しかぼちゃ", note: "" }, { time: "15:00", title: "ヨーグルト＋桃", note: "" }],
  },
});

// ============================================================
// パターン 6: 7/27–8/9 — 真夏(後半) コーン・ピーマン
// ============================================================
const PATTERN_6 = wk({
  mon: {
    breakfast: { title: "オートミールコーン", items: ["オートミール 15g(乾燥)", "牛乳 80ml", "コーンクリーム缶 大さじ2"], tags: ["乳"], note: "コーン缶は裏ごしで薄皮を除く。" },
    lunch: { title: "そうめんとコーン・ツナ", items: ["そうめん(塩抜き) 50g", "ツナ水煮 15g", "コーン(裏ごし) 大さじ1"], tags: ["魚","小麦"], prepTime: 10, note: "" },
    dinner: { title: "鶏ひきとピーマンのそぼろ・軟飯・茹で人参", items: ["軟飯 90g", "鶏ひき肉 15g", "ピーマン(加熱・皮なし) 10g", "茹で人参 10g"], tags: ["鉄分","肉"], prepTime: 20, iron: true, recipe: "recipe_pork_soboro" },
    snacks: [{ time: "10:00", title: "麦茶＋バナナ", note: "" }, { time: "15:00", title: "ヨーグルト＋桃", note: "" }],
  },
  tue: {
    breakfast: { title: "パンがゆ＋コーン", items: ["食パン(耳なし) 1/3枚", "牛乳 70ml", "コーン(裏ごし) 大さじ1"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "そうめんと鶏ささみ・ピーマン", items: ["そうめん(塩抜き) 50g", "鶏ささみ(ほぐし) 15g", "ピーマン(加熱) 10g"], tags: ["肉","小麦"], prepTime: 12, note: "ピーマンは皮なし。" },
    dinner: { title: "鮭とコーンのクリーム煮・軟飯", items: ["軟飯 90g", "生鮭 20g", "コーン(裏ごし) 大さじ1", "牛乳 50ml"], tags: ["魚","乳"], prepTime: 20, note: "" },
    snacks: [{ time: "10:00", title: "蒸しかぼちゃ", note: "" }, { time: "15:00", title: "麦茶＋赤ちゃんせんべい", note: "" }],
  },
  wed: {
    breakfast: { title: "オートミールヨーグルト＋コーン", items: ["オートミール 15g(乾燥)", "プレーンヨーグルト 大さじ3", "コーン(裏ごし) 大さじ1"], tags: ["乳"], note: "" },
    lunch: { title: "冷やしうどん(加熱済)＋しらす", items: ["刻みうどん 60g", "しらす(塩抜き) 10g", "加熱きゅうり 10g", "冷まし出汁"], tags: ["魚","小麦"], prepTime: 10, note: "だしは人肌まで冷ます。" },
    dinner: { title: "鶏ささみとナスのあんかけ・軟飯", items: ["軟飯 90g", "鶏ささみ 15g", "ナス(皮なし) 20g"], tags: ["肉"], prepTime: 20, recipe: "recipe_sasami_nasu" },
    snacks: [{ time: "10:00", title: "バナナ＋麦茶", note: "" }, { time: "15:00", title: "ヨーグルト＋すいか", note: "種なし1cm角" }],
  },
  thu: {
    breakfast: { title: "食パンチーズ＋トマト", items: ["食パン(耳なし) 1/3枚", "溶けるチーズ 1/3枚", "加熱トマト 大さじ2"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "そうめんとツナ・ピーマン", items: ["そうめん(塩抜き) 50g", "ツナ水煮 15g", "加熱ピーマン 10g"], tags: ["魚","小麦"], prepTime: 10, note: "" },
    dinner: { title: "豚そぼろとコーン・軟飯・味噌汁", items: ["軟飯 90g", "豚赤身そぼろ 15g", "コーン(裏ごし) 大さじ1", "味噌汁具 大さじ2"], tags: ["鉄分","肉"], prepTime: 20, iron: true, recipe: "recipe_pork_soboro" },
    snacks: [{ time: "10:00", title: "麦茶＋蒸しさつまいも", note: "" }, { time: "15:00", title: "ヨーグルト＋バナナ", note: "" }],
  },
  fri: {
    breakfast: { title: "オートミールトマト粥", items: ["オートミール 15g(乾燥)", "水 80ml", "加熱トマト 大さじ2"], tags: [], note: "" },
    lunch: { title: "そうめん炒り卵・コーン", items: ["そうめん(塩抜き) 50g", "炒り卵(完全加熱) 15g", "コーン(裏ごし) 大さじ1"], tags: ["卵","小麦"], prepTime: 10, note: "卵はしっかり加熱。" },
    dinner: { title: "白身魚の豆腐あんかけ・軟飯・ピーマン", items: ["軟飯 90g", "白身魚 15g", "豆腐あん 大さじ2", "ピーマン(加熱) 10g"], tags: ["魚","大豆"], prepTime: 20, recipe: "recipe_fish_tofu_an" },
    snacks: [{ time: "10:00", title: "バナナ", note: "" }, { time: "15:00", title: "麦茶＋ビスケット", note: "" }],
  },
  sat: {
    breakfast: { title: "オートミールミルク＋桃", items: ["オートミール 15g(乾燥)", "牛乳 80ml", "桃 大さじ2"], tags: ["乳"], note: "" },
    lunch: { title: "そうめんと鶏ささみ", items: ["そうめん(塩抜き) 50g", "鶏ささみ(ほぐし) 15g", "加熱トマト 10g"], tags: ["肉","小麦"], prepTime: 10, note: "" },
    dinner: { title: "鶏レバーハンバーグ・軟飯・かぼちゃ", items: ["軟飯 90g", "鶏レバー入りハンバーグ 小1個", "かぼちゃ煮 大さじ2"], tags: ["鉄分","肉"], prepTime: 25, iron: true, recipe: "recipe_liver_hamburg" },
    snacks: [{ time: "10:00", title: "麦茶＋バナナ", note: "" }, { time: "15:00", title: "ヨーグルト＋すいか", note: "" }],
  },
  sun: {
    breakfast: { title: "パンがゆ＋コーン＋ヨーグルト", items: ["食パン(耳なし) 1/3枚", "牛乳 70ml", "コーン(裏ごし) 大さじ1", "プレーンヨーグルト 大さじ2"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "そうめんとしらす・ピーマン", items: ["そうめん(塩抜き) 50g", "しらす(塩抜き) 10g", "加熱ピーマン 10g"], tags: ["魚","小麦"], prepTime: 10, note: "" },
    dinner: { title: "鶏ささみマッシュ・ナスのトロトロ煮・軟飯", items: ["軟飯 90g", "鶏ささみマッシュ 15g", "ナスのトロトロ煮 30g"], tags: ["肉"], prepTime: 20, recipe: "recipe_sasami_nasu" },
    snacks: [{ time: "10:00", title: "バナナ", note: "" }, { time: "15:00", title: "ヨーグルト＋桃", note: "" }],
  },
});

// ============================================================
// パターン 7: 8/10–8/23 — 晩夏 ツナ缶・そうめんアレンジ
// ============================================================
const PATTERN_7 = wk({
  mon: {
    breakfast: { title: "食パンヨーグルト＋桃", items: ["食パン(耳なし) 1/3枚", "プレーンヨーグルト 大さじ3", "桃(完熟) 大さじ2"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "冷やしそうめんとツナ", items: ["そうめん(塩抜き) 50g", "ツナ水煮 15g", "加熱きゅうり 10g", "冷まし出汁"], tags: ["魚","小麦"], prepTime: 10, note: "だしは人肌まで冷ます。" },
    dinner: { title: "鶏ささみのナス煮・軟飯・茹でトマト", items: ["軟飯 90g", "鶏ささみ 15g", "ナス(皮なし) 20g", "加熱トマト 10g"], tags: ["肉"], prepTime: 20, recipe: "recipe_sasami_nasu" },
    snacks: [{ time: "10:00", title: "麦茶＋バナナ", note: "" }, { time: "15:00", title: "ヨーグルト＋すいか", note: "" }],
  },
  tue: {
    breakfast: { title: "オートミール＋バナナ＋きな粉", items: ["オートミール 15g(乾燥)", "牛乳 80ml", "バナナ 1/3本", "きな粉 小さじ1/2"], tags: ["乳","大豆"], note: "" },
    lunch: { title: "そうめんとしらす・コーン", items: ["そうめん(塩抜き) 50g", "しらす(塩抜き) 10g", "コーン(裏ごし) 大さじ1"], tags: ["魚","小麦"], prepTime: 10, note: "" },
    dinner: { title: "鮭のムニエル風・軟飯・ピーマン", items: ["軟飯 90g", "生鮭 20g", "加熱ピーマン 10g", "茹で人参 10g"], tags: ["魚"], prepTime: 20, recipe: "recipe_salmon_an" },
    snacks: [{ time: "10:00", title: "バナナ", note: "" }, { time: "15:00", title: "麦茶＋ビスケット", note: "" }],
  },
  wed: {
    breakfast: { title: "パンがゆ＋トマト", items: ["食パン(耳なし) 1/3枚", "牛乳 70ml", "加熱トマト 大さじ2"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "そうめんとツナ・ピーマン", items: ["そうめん(塩抜き) 50g", "ツナ水煮 15g", "加熱ピーマン 10g"], tags: ["魚","小麦"], prepTime: 10, note: "" },
    dinner: { title: "豆腐ハンバーグ・軟飯・ナス煮", items: ["軟飯 90g", "豆腐入りハンバーグ 小1個", "ナスのトロトロ煮 大さじ2"], tags: ["鉄分","大豆","肉"], prepTime: 25, iron: true, recipe: "recipe_tofu_hamburg" },
    snacks: [{ time: "10:00", title: "蒸しかぼちゃ", note: "" }, { time: "15:00", title: "ヨーグルト＋桃", note: "" }],
  },
  thu: {
    breakfast: { title: "オートミールヨーグルト＋桃", items: ["オートミール 15g(乾燥)", "プレーンヨーグルト 大さじ3", "桃(完熟) 大さじ2"], tags: ["乳"], note: "" },
    lunch: { title: "冷やしうどん(加熱済)＋ツナ・コーン", items: ["刻みうどん 60g", "ツナ水煮 15g", "コーン(裏ごし) 大さじ1"], tags: ["魚","小麦"], prepTime: 10, note: "" },
    dinner: { title: "鶏ささみとかぼちゃのあんかけ・軟飯", items: ["軟飯 90g", "鶏ささみ 15g", "かぼちゃ煮 20g"], tags: ["肉"], prepTime: 20, note: "" },
    snacks: [{ time: "10:00", title: "麦茶＋バナナ", note: "" }, { time: "15:00", title: "ヨーグルト＋すいか", note: "" }],
  },
  fri: {
    breakfast: { title: "食パン・炒り卵・バナナ", items: ["食パン(耳なし) 1/3枚", "炒り卵(完全加熱) 1/2個分", "バナナ 1/3本"], tags: ["卵","小麦"], note: "卵はしっかり加熱。" },
    lunch: { title: "そうめんと鶏ささみ・きゅうり", items: ["そうめん(塩抜き) 50g", "鶏ささみ(ほぐし) 15g", "加熱きゅうり 10g"], tags: ["肉","小麦"], prepTime: 10, note: "" },
    dinner: { title: "白身魚の豆腐あんかけ・軟飯・ピーマン", items: ["軟飯 90g", "白身魚 15g", "豆腐あん 大さじ2", "加熱ピーマン 10g"], tags: ["魚","大豆"], prepTime: 20, recipe: "recipe_fish_tofu_an" },
    snacks: [{ time: "10:00", title: "バナナ＋麦茶", note: "" }, { time: "15:00", title: "ヨーグルト＋桃", note: "" }],
  },
  sat: {
    breakfast: { title: "オートミールコーン＋ヨーグルト", items: ["オートミール 15g(乾燥)", "牛乳 80ml", "コーン(裏ごし) 大さじ1", "プレーンヨーグルト 大さじ2"], tags: ["乳"], note: "" },
    lunch: { title: "そうめんチャンプルー風", items: ["そうめん(塩抜き) 50g", "炒り卵 15g", "加熱きゅうり 10g", "ツナ水煮 10g"], tags: ["卵","魚","小麦"], prepTime: 12, note: "" },
    dinner: { title: "鶏レバーハンバーグ・軟飯・かぼちゃ", items: ["軟飯 90g", "鶏レバー入りハンバーグ 小1個", "かぼちゃ煮 大さじ2"], tags: ["鉄分","肉"], prepTime: 25, iron: true, recipe: "recipe_liver_hamburg" },
    snacks: [{ time: "10:00", title: "麦茶＋バナナ", note: "" }, { time: "15:00", title: "ヨーグルト＋すいか", note: "" }],
  },
  sun: {
    breakfast: { title: "パンがゆ＋ヨーグルト＋バナナ", items: ["食パン(耳なし) 1/3枚", "牛乳 70ml", "プレーンヨーグルト 大さじ2", "バナナ 1/3本"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "そうめんとツナ・トマト", items: ["そうめん(塩抜き) 50g", "ツナ水煮 15g", "加熱トマト 大さじ2"], tags: ["魚","小麦"], prepTime: 10, note: "" },
    dinner: { title: "鶏ささみのナスあんかけ・軟飯・人参", items: ["軟飯 90g", "鶏ささみ 15g", "ナス(皮なし) 20g", "茹で人参 10g"], tags: ["肉"], prepTime: 20, recipe: "recipe_sasami_nasu" },
    snacks: [{ time: "10:00", title: "バナナ", note: "" }, { time: "15:00", title: "麦茶＋ビスケット", note: "" }],
  },
});

// ============================================================
// パターン 8: 8/24–9/6 — 初秋 さつまいも導入
// ============================================================
const PATTERN_8 = wk({
  mon: {
    breakfast: { title: "さつまいもお焼き＋牛乳", items: ["さつまいものお焼き 小2枚", "牛乳 100ml"], tags: ["乳","小麦"], note: "自然な甘み。" },
    lunch: { title: "鮭とさつまいもの混ぜごはん", items: ["軟飯 80g", "鮭(骨抜き) 15g", "さつまいも 15g", "青のり少々"], tags: ["魚"], prepTime: 12, note: "" },
    dinner: { title: "鶏ひきとかぼちゃのそぼろ・軟飯・小松菜", items: ["軟飯 90g", "鶏ひき肉 15g", "かぼちゃ 15g", "小松菜茹で 10g"], tags: ["鉄分","肉"], prepTime: 20, iron: true, recipe: "recipe_pork_soboro" },
    snacks: [{ time: "10:00", title: "蒸しさつまいも", note: "1cm角" }, { time: "15:00", title: "ヨーグルト＋バナナ", note: "" }],
  },
  tue: {
    breakfast: { title: "オートミールかぼちゃ粥", items: ["オートミール 15g(乾燥)", "牛乳 80ml", "かぼちゃペースト 大さじ1"], tags: ["乳"], note: "" },
    lunch: { title: "しらすとさつまいもの軟飯", items: ["軟飯 80g", "しらす(塩抜き) 10g", "さつまいも 15g"], tags: ["魚"], prepTime: 10, note: "" },
    dinner: { title: "鮭の大根おろしあん・軟飯・ブロッコリー", items: ["軟飯 90g", "生鮭 20g", "大根おろし 大さじ2", "ブロッコリー穂先 10g"], tags: ["魚"], prepTime: 20, recipe: "recipe_salmon_an" },
    snacks: [{ time: "10:00", title: "バナナ", note: "" }, { time: "15:00", title: "ミルク＋ビスケット", note: "" }],
  },
  wed: {
    breakfast: { title: "かぼちゃお焼き＋ヨーグルト", items: ["かぼちゃのお焼き 小2枚", "プレーンヨーグルト 大さじ3"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "鶏ささみとさつまいもの煮", items: ["軟飯 80g", "鶏ささみ 15g", "さつまいも 15g", "茹で人参 10g"], tags: ["肉"], prepTime: 15, note: "" },
    dinner: { title: "豆腐ハンバーグ・軟飯・かぼちゃ煮", items: ["軟飯 90g", "豆腐入りハンバーグ 小1個", "かぼちゃ煮 大さじ2"], tags: ["鉄分","大豆","肉"], prepTime: 25, iron: true, recipe: "recipe_tofu_hamburg" },
    snacks: [{ time: "10:00", title: "蒸しかぼちゃ", note: "" }, { time: "15:00", title: "ヨーグルト＋バナナ", note: "" }],
  },
  thu: {
    breakfast: { title: "さつまいもお焼き＋フォローアップミルク", items: ["さつまいものお焼き 小2枚", "フォローアップミルク 100ml"], tags: ["乳","小麦"], note: "鉄分強化ミルク。" },
    lunch: { title: "ツナと野菜のうどん", items: ["刻みうどん 60g", "ツナ水煮 15g", "新玉ねぎ 10g", "茹で人参 10g"], tags: ["魚","小麦"], prepTime: 12, note: "" },
    dinner: { title: "鶏レバーと納豆の丼・わかめ味噌汁", items: ["軟飯 80g", "鶏レバーペースト 小さじ1", "ひきわり納豆 15g", "わかめ味噌汁 大さじ2"], tags: ["鉄分","大豆"], prepTime: 12, iron: true, recipe: "recipe_liver_natto" },
    snacks: [{ time: "10:00", title: "蒸しさつまいも", note: "" }, { time: "15:00", title: "ヨーグルト＋桃", note: "" }],
  },
  fri: {
    breakfast: { title: "オートミールミルク＋バナナ", items: ["オートミール 15g(乾燥)", "牛乳 80ml", "バナナ 1/3本"], tags: ["乳"], note: "" },
    lunch: { title: "鮭とかぼちゃのリゾット", items: ["軟飯 70g", "鮭 15g", "かぼちゃ 15g", "無調整豆乳 50ml"], tags: ["魚","大豆"], prepTime: 15, recipe: "recipe_salmon_risotto" },
    dinner: { title: "牛赤身と野菜のだし煮・軟飯", items: ["軟飯 90g", "牛赤身 15g", "人参・新玉ねぎ 30g"], tags: ["鉄分","肉"], prepTime: 25, iron: true, recipe: "recipe_beef_stew" },
    snacks: [{ time: "10:00", title: "蒸しかぼちゃ", note: "" }, { time: "15:00", title: "ミルク＋蒸しパン", note: "" }],
  },
  sat: {
    breakfast: { title: "食パンとヨーグルト・りんご", items: ["食パン(耳なし) 1/3枚", "プレーンヨーグルト 大さじ3", "りんごすりおろし 大さじ1"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "さつまいもと鶏ささみの軟飯", items: ["軟飯 80g", "鶏ささみ(ほぐし) 15g", "さつまいも 15g", "小松菜茹で 10g"], tags: ["肉"], prepTime: 12, note: "" },
    dinner: { title: "白身魚の豆腐あんかけ・軟飯・人参", items: ["軟飯 90g", "白身魚 15g", "豆腐あん 大さじ2", "茹で人参 10g"], tags: ["魚","大豆"], prepTime: 20, recipe: "recipe_fish_tofu_an" },
    snacks: [{ time: "10:00", title: "バナナ", note: "" }, { time: "15:00", title: "ヨーグルト＋キウイ", note: "完熟1/4" }],
  },
  sun: {
    breakfast: { title: "さつまいもお焼き＋ヨーグルト", items: ["さつまいものお焼き 小2枚", "プレーンヨーグルト 大さじ3"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "鶏ひきとさつまいもの煮物", items: ["軟飯 80g", "鶏ひき肉 15g", "さつまいも 15g", "茹で人参 10g"], tags: ["鉄分","肉"], prepTime: 15, iron: true, note: "" },
    dinner: { title: "取り分け肉じゃが・軟飯・味噌汁", items: ["軟飯 90g", "肉じゃが(味付け前) 40g", "味噌汁具 大さじ2"], tags: ["鉄分","肉"], prepTime: 30, iron: true, recipe: "recipe_nikujaga" },
    snacks: [{ time: "10:00", title: "蒸しさつまいも", note: "" }, { time: "15:00", title: "ミルク＋ビスケット", note: "" }],
  },
});

// ============================================================
// パターン 9: 9/7–9/20 — 秋(前半) 鮭・ほうれん草
// ============================================================
const PATTERN_9 = wk({
  mon: {
    breakfast: { title: "ほうれん草お焼き＋牛乳", items: ["ほうれん草と人参のお焼き 小2枚", "牛乳 100ml"], tags: ["鉄分","乳","小麦"], iron: true, note: "ほうれん草は下茹でしアク抜き。" },
    lunch: { title: "鮭とさつまいもの軟飯", items: ["軟飯 80g", "鮭(骨抜き) 15g", "さつまいも 15g", "青のり少々"], tags: ["魚"], prepTime: 12, note: "" },
    dinner: { title: "鶏レバーハンバーグ・軟飯・かぼちゃ", items: ["軟飯 90g", "鶏レバー入りハンバーグ 小1個", "かぼちゃ煮 大さじ2"], tags: ["鉄分","肉"], prepTime: 25, iron: true, recipe: "recipe_liver_hamburg" },
    snacks: [{ time: "10:00", title: "蒸しさつまいも", note: "" }, { time: "15:00", title: "ヨーグルト＋バナナ", note: "" }],
  },
  tue: {
    breakfast: { title: "オートミールほうれん草＋牛乳", items: ["オートミール 15g(乾燥)", "牛乳 80ml", "ほうれん草茹で刻み 小さじ2"], tags: ["鉄分","乳"], iron: true, note: "" },
    lunch: { title: "まぐろとほうれん草の軟飯丼", items: ["軟飯 80g", "まぐろ(加熱) 15g", "ほうれん草茹で 10g", "刻みのり"], tags: ["鉄分","魚"], prepTime: 10, iron: true, note: "まぐろは必ず加熱。" },
    dinner: { title: "鮭とさつまいもの豆乳リゾット", items: ["軟飯 70g", "鮭 15g", "さつまいも 15g", "豆乳 50ml"], tags: ["魚","大豆"], prepTime: 15, recipe: "recipe_salmon_risotto" },
    snacks: [{ time: "10:00", title: "蒸しかぼちゃ", note: "" }, { time: "15:00", title: "フォローアップミルク＋蒸しパン", note: "" }],
  },
  wed: {
    breakfast: { title: "さつまいもお焼き＋ヨーグルト", items: ["さつまいものお焼き 小2枚", "プレーンヨーグルト 大さじ3"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "鶏ささみとかぼちゃの軟飯", items: ["軟飯 80g", "鶏ささみ(ほぐし) 15g", "かぼちゃ煮 15g"], tags: ["肉"], prepTime: 10, note: "" },
    dinner: { title: "鮭の大根おろしあん・軟飯・小松菜", items: ["軟飯 90g", "生鮭 20g", "大根おろし 大さじ2", "小松菜茹で 10g"], tags: ["魚"], prepTime: 20, recipe: "recipe_salmon_an" },
    snacks: [{ time: "10:00", title: "蒸しさつまいも", note: "" }, { time: "15:00", title: "ヨーグルト＋柿(熟)", note: "皮種除く" }],
  },
  thu: {
    breakfast: { title: "かぼちゃお焼き＋フォローアップミルク", items: ["かぼちゃのお焼き 小2枚", "フォローアップミルク 100ml"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "鶏レバー納豆丼・わかめ味噌汁", items: ["軟飯 80g", "鶏レバーペースト 小さじ1", "ひきわり納豆 15g", "わかめ味噌汁 大さじ2"], tags: ["鉄分","大豆"], prepTime: 12, iron: true, recipe: "recipe_liver_natto" },
    dinner: { title: "かつおの薄味煮・軟飯・ブロッコリー", items: ["軟飯 90g", "かつお(加熱) 15g", "ブロッコリー穂先 15g", "かぼちゃ煮 10g"], tags: ["鉄分","魚"], prepTime: 20, iron: true, note: "かつおは完全加熱。" },
    snacks: [{ time: "10:00", title: "さつまいもスティック", note: "" }, { time: "15:00", title: "ヨーグルト＋バナナ", note: "" }],
  },
  fri: {
    breakfast: { title: "食パンチーズ焼き＋りんご", items: ["食パン(耳なし) 1/3枚", "溶けるチーズ 1/3枚", "りんご(加熱) 大さじ2"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "鮭おにぎり・かぼちゃサラダ", items: ["軟飯おにぎり 80g", "ほぐし鮭 10g", "かぼちゃサラダ 大さじ2"], tags: ["魚"], prepTime: 10, note: "" },
    dinner: { title: "鶏レバーハンバーグ・軟飯・小松菜煮", items: ["軟飯 90g", "鶏レバー入りハンバーグ 小1個", "小松菜と人参の煮 大さじ2"], tags: ["鉄分","肉"], prepTime: 25, iron: true, recipe: "recipe_liver_hamburg" },
    snacks: [{ time: "10:00", title: "蒸しさつまいも", note: "" }, { time: "15:00", title: "ヨーグルト＋柿", note: "" }],
  },
  sat: {
    breakfast: { title: "ほうれん草お焼き＋ヨーグルト", items: ["ほうれん草入りお焼き 小2枚", "プレーンヨーグルト 大さじ3"], tags: ["鉄分","乳","小麦"], iron: true, note: "" },
    lunch: { title: "鮭とさつまいものリゾット", items: ["軟飯 70g", "鮭 15g", "さつまいも 20g", "豆乳 50ml"], tags: ["魚","大豆"], prepTime: 15, recipe: "recipe_salmon_risotto" },
    dinner: { title: "まぐろの薄味煮・軟飯・かぼちゃ", items: ["軟飯 90g", "まぐろ(加熱) 15g", "かぼちゃ煮 20g", "小松菜 10g"], tags: ["鉄分","魚"], prepTime: 20, iron: true, note: "赤身魚は完全加熱。" },
    snacks: [{ time: "10:00", title: "バナナ", note: "" }, { time: "15:00", title: "ミルク＋ビスケット", note: "" }],
  },
  sun: {
    breakfast: { title: "パンがゆ＋ほうれん草", items: ["食パン(耳なし) 1/3枚", "牛乳 70ml", "ほうれん草茹で刻み 小さじ2"], tags: ["鉄分","乳","小麦"], iron: true, note: "" },
    lunch: { title: "鶏ささみとさつまいもの煮", items: ["軟飯 80g", "鶏ささみ 15g", "さつまいも 15g", "人参 10g"], tags: ["肉"], prepTime: 15, note: "" },
    dinner: { title: "鮭のあんかけ・軟飯・かぼちゃ", items: ["軟飯 90g", "生鮭 20g", "かぼちゃのそぼろ煮 大さじ2"], tags: ["鉄分","魚","肉"], prepTime: 20, iron: true, recipe: "recipe_salmon_an" },
    snacks: [{ time: "10:00", title: "さつまいもスティック", note: "" }, { time: "15:00", title: "ヨーグルト＋柿", note: "" }],
  },
});

// ============================================================
// パターン 11: 10/5–10/18 — 秋(後半) 鉄分強化週
// ============================================================
const PATTERN_11 = wk({
  mon: {
    breakfast: { title: "ほうれん草お焼き＋フォローアップミルク", items: ["ほうれん草入りお焼き 小2枚", "フォローアップミルク 100ml"], tags: ["鉄分","乳","小麦"], iron: true, note: "" },
    lunch: { title: "まぐろとかぼちゃの軟飯丼", items: ["軟飯 80g", "まぐろ(加熱) 15g", "かぼちゃ 15g", "刻みのり"], tags: ["鉄分","魚"], prepTime: 10, iron: true, note: "" },
    dinner: { title: "鶏レバー入りハンバーグ・軟飯・ほうれん草煮", items: ["軟飯 90g", "鶏レバー入りハンバーグ 小1個", "ほうれん草と人参煮 大さじ2"], tags: ["鉄分","肉"], prepTime: 25, iron: true, recipe: "recipe_liver_hamburg" },
    snacks: [{ time: "10:00", title: "蒸しさつまいも", note: "" }, { time: "15:00", title: "ヨーグルト＋柿", note: "" }],
  },
  tue: {
    breakfast: { title: "オートミールひじき粥", items: ["オートミール 15g(乾燥)", "牛乳 80ml", "ひじき煮(細かく) 小さじ1"], tags: ["鉄分","乳"], iron: true, note: "ひじきは水戻ししっかり加熱。" },
    lunch: { title: "鮭とひじきの混ぜごはん", items: ["軟飯 80g", "鮭(骨抜き) 15g", "ひじき煮 小さじ1", "小松菜茹で 10g"], tags: ["鉄分","魚"], prepTime: 12, iron: true, note: "" },
    dinner: { title: "かつおの薄味煮・軟飯・かぼちゃ", items: ["軟飯 90g", "かつお(加熱) 15g", "かぼちゃ煮 20g", "ブロッコリー穂先 10g"], tags: ["鉄分","魚"], prepTime: 20, iron: true, note: "" },
    snacks: [{ time: "10:00", title: "蒸しかぼちゃ", note: "" }, { time: "15:00", title: "フォローアップミルク＋ビスケット", note: "" }],
  },
  wed: {
    breakfast: { title: "かぼちゃお焼き＋ヨーグルト", items: ["かぼちゃのお焼き 小2枚", "プレーンヨーグルト 大さじ3"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "鶏レバー納豆丼・わかめ味噌汁", items: ["軟飯 80g", "鶏レバーペースト 小さじ1", "ひきわり納豆 15g", "わかめ味噌汁 大さじ2"], tags: ["鉄分","大豆"], prepTime: 12, iron: true, recipe: "recipe_liver_natto" },
    dinner: { title: "牛赤身と野菜のだし煮・軟飯", items: ["軟飯 90g", "牛赤身 15g", "人参・玉ねぎ 30g"], tags: ["鉄分","肉"], prepTime: 25, iron: true, recipe: "recipe_beef_stew" },
    snacks: [{ time: "10:00", title: "さつまいもスティック", note: "" }, { time: "15:00", title: "ヨーグルト＋柿", note: "" }],
  },
  thu: {
    breakfast: { title: "ほうれん草とチーズのお焼き＋牛乳", items: ["ほうれん草チーズのお焼き 小2枚", "牛乳 100ml"], tags: ["鉄分","乳","小麦"], iron: true, note: "" },
    lunch: { title: "まぐろとさつまいもの軟飯", items: ["軟飯 80g", "まぐろ(加熱) 15g", "さつまいも 15g", "青のり"], tags: ["鉄分","魚"], prepTime: 10, iron: true, note: "" },
    dinner: { title: "鶏レバーハンバーグ・軟飯・小松菜煮", items: ["軟飯 90g", "鶏レバー入りハンバーグ 小1個", "小松菜と人参煮 大さじ2"], tags: ["鉄分","肉"], prepTime: 25, iron: true, recipe: "recipe_liver_hamburg" },
    snacks: [{ time: "10:00", title: "蒸しさつまいも", note: "" }, { time: "15:00", title: "フォローアップミルク＋蒸しパン", note: "" }],
  },
  fri: {
    breakfast: { title: "オートミールきな粉＋バナナ", items: ["オートミール 15g(乾燥)", "牛乳 80ml", "きな粉 小さじ1/2", "バナナ 1/3本"], tags: ["鉄分","乳","大豆"], iron: true, note: "きな粉で鉄分を足す。" },
    lunch: { title: "鮭とさつまいものリゾット", items: ["軟飯 70g", "鮭 15g", "さつまいも 20g", "豆乳 50ml", "ブロッコリー穂先 10g"], tags: ["魚","大豆"], prepTime: 15, recipe: "recipe_salmon_risotto" },
    dinner: { title: "かつおの煮つけ(薄味)・軟飯・かぼちゃ", items: ["軟飯 90g", "かつお(加熱) 15g", "かぼちゃ煮 20g", "小松菜 10g"], tags: ["鉄分","魚"], prepTime: 20, iron: true, note: "" },
    snacks: [{ time: "10:00", title: "蒸しかぼちゃ", note: "" }, { time: "15:00", title: "ヨーグルト＋柿", note: "" }],
  },
  sat: {
    breakfast: { title: "ほうれん草お焼き＋フォローアップミルク", items: ["ほうれん草のお焼き 小2枚", "フォローアップミルク 100ml"], tags: ["鉄分","乳","小麦"], iron: true, note: "" },
    lunch: { title: "まぐろと野菜の軟飯丼", items: ["軟飯 80g", "まぐろ(加熱) 15g", "ほうれん草茹で 10g", "人参 10g"], tags: ["鉄分","魚"], prepTime: 12, iron: true, note: "" },
    dinner: { title: "鶏レバー納豆丼・味噌汁", items: ["軟飯 80g", "鶏レバーペースト 小さじ1", "ひきわり納豆 15g", "わかめ味噌汁 大さじ2"], tags: ["鉄分","大豆"], prepTime: 12, iron: true, recipe: "recipe_liver_natto" },
    snacks: [{ time: "10:00", title: "さつまいもスティック", note: "" }, { time: "15:00", title: "ヨーグルト＋バナナ", note: "" }],
  },
  sun: {
    breakfast: { title: "かぼちゃお焼き＋ヨーグルト", items: ["かぼちゃのお焼き 小2枚", "プレーンヨーグルト 大さじ3"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "鶏ささみとかぼちゃのリゾット", items: ["軟飯 70g", "鶏ささみ 15g", "かぼちゃ 15g", "牛乳 50ml"], tags: ["肉","乳"], prepTime: 15, note: "" },
    dinner: { title: "牛赤身と野菜のだし煮・軟飯", items: ["軟飯 90g", "牛赤身 15g", "人参・玉ねぎ 30g"], tags: ["鉄分","肉"], prepTime: 25, iron: true, recipe: "recipe_beef_stew" },
    snacks: [{ time: "10:00", title: "蒸しさつまいも", note: "" }, { time: "15:00", title: "ヨーグルト＋柿", note: "" }],
  },
});

// ============================================================
// パターン 12: 10/19–11/1 — 晩秋 きのこ・根菜
// ============================================================
const PATTERN_12 = wk({
  mon: {
    breakfast: { title: "パンがゆ＋ヨーグルト", items: ["食パン(耳なし) 1/3枚", "牛乳 70ml", "プレーンヨーグルト 大さじ2"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "鶏ひきと根菜のうどん", items: ["刻みうどん 60g", "鶏ひき肉 15g", "大根 15g", "人参 10g"], tags: ["鉄分","肉","小麦"], prepTime: 15, iron: true, recipe: "recipe_nikomi_udon" },
    dinner: { title: "鮭とかぶの豆乳クリーム煮・軟飯", items: ["軟飯 90g", "生鮭 20g", "かぶ 15g", "無調整豆乳 50ml"], tags: ["魚","大豆"], prepTime: 20, note: "" },
    snacks: [{ time: "10:00", title: "蒸しさつまいも", note: "" }, { time: "15:00", title: "ヨーグルト＋バナナ", note: "" }],
  },
  tue: {
    breakfast: { title: "根菜お焼き＋牛乳", items: ["大根・人参のお焼き 小2枚", "牛乳 100ml"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "鮭と大根の炊き込み風軟飯", items: ["軟飯 80g", "鮭(骨抜き) 15g", "大根 15g", "青のり"], tags: ["魚"], prepTime: 12, note: "" },
    dinner: { title: "鶏レバーハンバーグ・軟飯・小松菜", items: ["軟飯 90g", "鶏レバー入りハンバーグ 小1個", "小松菜と人参煮 大さじ2"], tags: ["鉄分","肉"], prepTime: 25, iron: true, recipe: "recipe_liver_hamburg" },
    snacks: [{ time: "10:00", title: "蒸しかぼちゃ", note: "" }, { time: "15:00", title: "フォローアップミルク＋ビスケット", note: "" }],
  },
  wed: {
    breakfast: { title: "オートミールきな粉＋りんご", items: ["オートミール 15g(乾燥)", "牛乳 80ml", "きな粉 小さじ1/2", "りんごすりおろし 大さじ1"], tags: ["乳","大豆"], note: "" },
    lunch: { title: "豆腐と根菜のあんかけうどん", items: ["刻みうどん 60g", "絹豆腐 30g", "大根 10g", "人参 10g"], tags: ["大豆","小麦"], prepTime: 15, note: "" },
    dinner: { title: "取り分け筑前煮・軟飯・味噌汁", items: ["軟飯 90g", "筑前煮(味付け前) 40g", "味噌汁具 大さじ2"], tags: ["鉄分","肉"], prepTime: 30, iron: true, recipe: "recipe_nikujaga" },
    snacks: [{ time: "10:00", title: "さつまいもスティック", note: "" }, { time: "15:00", title: "ヨーグルト＋柿", note: "" }],
  },
  thu: {
    breakfast: { title: "さつまいもお焼き＋フォローアップミルク", items: ["さつまいものお焼き 小2枚", "フォローアップミルク 100ml"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "鶏ささみと大根の軟飯", items: ["軟飯 80g", "鶏ささみ 15g", "大根すりおろし 大さじ1", "小松菜茹で 10g"], tags: ["肉"], prepTime: 12, note: "" },
    dinner: { title: "白身魚の豆腐あんかけ・軟飯・かぶ", items: ["軟飯 90g", "白身魚 15g", "豆腐あん 大さじ2", "かぶ煮 10g"], tags: ["魚","大豆"], prepTime: 20, recipe: "recipe_fish_tofu_an" },
    snacks: [{ time: "10:00", title: "蒸しさつまいも", note: "" }, { time: "15:00", title: "ミルク＋蒸しパン", note: "" }],
  },
  fri: {
    breakfast: { title: "根菜お焼き＋ヨーグルト", items: ["人参・大根のお焼き 小2枚", "プレーンヨーグルト 大さじ3"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "豚ひきと根菜のうどん", items: ["刻みうどん 60g", "豚赤身ひき肉 15g", "大根 15g", "人参 10g"], tags: ["鉄分","肉","小麦"], prepTime: 15, iron: true, recipe: "recipe_nikomi_udon" },
    dinner: { title: "鶏レバーと納豆の丼・わかめ味噌汁", items: ["軟飯 80g", "鶏レバーペースト 小さじ1", "ひきわり納豆 15g", "わかめ味噌汁 大さじ2"], tags: ["鉄分","大豆"], prepTime: 12, iron: true, recipe: "recipe_liver_natto" },
    snacks: [{ time: "10:00", title: "蒸しかぼちゃ", note: "" }, { time: "15:00", title: "ヨーグルト＋バナナ", note: "" }],
  },
  sat: {
    breakfast: { title: "食パンチーズ＋りんご", items: ["食パン(耳なし) 1/3枚", "溶けるチーズ 1/3枚", "りんご(加熱) 大さじ2"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "鮭と根菜のリゾット", items: ["軟飯 70g", "鮭 15g", "大根・人参 15g", "牛乳 50ml"], tags: ["魚","乳"], prepTime: 15, note: "" },
    dinner: { title: "牛赤身と根菜のだし煮・軟飯", items: ["軟飯 90g", "牛赤身 15g", "大根・人参 30g"], tags: ["鉄分","肉"], prepTime: 25, iron: true, recipe: "recipe_beef_stew" },
    snacks: [{ time: "10:00", title: "さつまいもスティック", note: "" }, { time: "15:00", title: "ヨーグルト＋柿", note: "" }],
  },
  sun: {
    breakfast: { title: "パンがゆ＋バナナ＋ヨーグルト", items: ["食パン(耳なし) 1/3枚", "牛乳 70ml", "バナナ 1/3本", "プレーンヨーグルト 大さじ2"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "鶏ひきとかぶのあんかけうどん", items: ["刻みうどん 60g", "鶏ひき肉 15g", "かぶ 15g", "人参 10g"], tags: ["鉄分","肉","小麦"], prepTime: 15, iron: true, recipe: "recipe_nikomi_udon" },
    dinner: { title: "取り分け肉じゃが・軟飯・味噌汁", items: ["軟飯 90g", "肉じゃが(味付け前) 40g", "味噌汁具 大さじ2"], tags: ["鉄分","肉"], prepTime: 30, iron: true, recipe: "recipe_nikujaga" },
    snacks: [{ time: "10:00", title: "蒸しさつまいも", note: "" }, { time: "15:00", title: "ミルク＋ビスケット", note: "" }],
  },
});

// ============================================================
// パターン 13: 11/2–11/15 — 初冬 白菜・豆腐
// ============================================================
const PATTERN_13 = wk({
  mon: {
    breakfast: { title: "フレンチトースト＋りんご", items: ["フレンチトースト(食パン1/3枚+全卵+牛乳)", "りんご(加熱) 大さじ2"], tags: ["卵","乳","小麦"], note: "両面しっかり加熱。" },
    lunch: { title: "豆腐と白菜のあんかけうどん", items: ["刻みうどん 60g", "絹豆腐 30g", "白菜(葉先) 20g", "人参 10g"], tags: ["大豆","小麦"], prepTime: 15, note: "" },
    dinner: { title: "肉団子と白菜のスープ・軟飯・豆腐", items: ["軟飯 90g", "鶏ひき肉団子 小2個", "白菜 20g", "絹豆腐 30g"], tags: ["鉄分","肉","大豆"], prepTime: 25, iron: true, recipe: "recipe_meatball_soup" },
    snacks: [{ time: "10:00", title: "蒸しさつまいも", note: "" }, { time: "15:00", title: "ミルク＋蒸しパン", note: "" }],
  },
  tue: {
    breakfast: { title: "パンがゆ＋みかん", items: ["食パン(耳なし) 1/3枚", "牛乳 70ml", "みかん(薄皮なし) 2房"], tags: ["乳","小麦"], note: "薄皮と種を除く。" },
    lunch: { title: "鶏ひきと白菜の煮込みうどん", items: ["刻みうどん 60g", "鶏ひき肉 15g", "白菜 20g", "大根 10g"], tags: ["鉄分","肉","小麦"], prepTime: 15, iron: true, recipe: "recipe_nikomi_udon" },
    dinner: { title: "鮭と白菜のクリーム煮・軟飯", items: ["軟飯 90g", "生鮭(骨抜き) 20g", "白菜 15g", "牛乳 50ml"], tags: ["魚","乳"], prepTime: 20, note: "" },
    snacks: [{ time: "10:00", title: "蒸しかぼちゃ", note: "" }, { time: "15:00", title: "ヨーグルト＋みかん", note: "" }],
  },
  wed: {
    breakfast: { title: "オートミールきな粉＋バナナ", items: ["オートミール 15g(乾燥)", "牛乳 80ml", "きな粉 小さじ1/2", "バナナ 1/3本"], tags: ["乳","大豆"], note: "" },
    lunch: { title: "豆腐と白菜の軟飯あんかけ", items: ["軟飯 80g", "絹豆腐 30g", "白菜 15g", "片栗粉あん"], tags: ["大豆"], prepTime: 12, note: "" },
    dinner: { title: "鶏レバーハンバーグ・軟飯・小松菜", items: ["軟飯 90g", "鶏レバー入りハンバーグ 小1個", "小松菜と人参煮 大さじ2"], tags: ["鉄分","肉"], prepTime: 25, iron: true, recipe: "recipe_liver_hamburg" },
    snacks: [{ time: "10:00", title: "さつまいもスティック", note: "" }, { time: "15:00", title: "ミルク＋ビスケット", note: "" }],
  },
  thu: {
    breakfast: { title: "フレンチトースト＋ヨーグルト", items: ["フレンチトースト 小1枚", "プレーンヨーグルト 大さじ3"], tags: ["卵","乳","小麦"], note: "" },
    lunch: { title: "取り分け寄せ鍋うどん", items: ["刻みうどん 60g", "鍋の具(白菜・大根・鶏・豆腐) 30g"], tags: ["鉄分","肉","大豆","小麦"], prepTime: 15, iron: true, note: "大人の鍋から味付け前に取り分け。" },
    dinner: { title: "肉団子と白菜のスープ・軟飯・湯通し豆腐", items: ["軟飯 90g", "鶏ひき肉団子 小2個", "白菜 20g", "絹豆腐(湯通し) 30g"], tags: ["鉄分","肉","大豆"], prepTime: 25, iron: true, recipe: "recipe_meatball_soup" },
    snacks: [{ time: "10:00", title: "蒸しさつまいも", note: "" }, { time: "15:00", title: "ヨーグルト＋みかん", note: "" }],
  },
  fri: {
    breakfast: { title: "食パンのミルク煮＋みかん", items: ["食パン(耳なし) 1/3枚", "牛乳 80ml", "みかん 2房"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "鶏ひきと根菜の煮込みうどん", items: ["刻みうどん 60g", "鶏ひき肉 15g", "大根 15g", "人参 10g"], tags: ["鉄分","肉","小麦"], prepTime: 15, iron: true, recipe: "recipe_nikomi_udon" },
    dinner: { title: "白身魚の豆腐あんかけ・軟飯・白菜", items: ["軟飯 90g", "白身魚 15g", "豆腐あん 大さじ2", "白菜 10g"], tags: ["魚","大豆"], prepTime: 20, recipe: "recipe_fish_tofu_an" },
    snacks: [{ time: "10:00", title: "蒸しかぼちゃ", note: "" }, { time: "15:00", title: "ミルク＋ビスケット", note: "" }],
  },
  sat: {
    breakfast: { title: "フレンチトースト＋みかん", items: ["フレンチトースト 小1枚", "みかん 2房"], tags: ["卵","乳","小麦"], note: "" },
    lunch: { title: "取り分けおでん風うどん", items: ["刻みうどん 60g", "おでん取り分け(大根・人参・鶏) 30g"], tags: ["鉄分","肉","小麦"], prepTime: 15, iron: true, note: "味付け前に取り分け。" },
    dinner: { title: "鶏レバー入り肉団子スープ・軟飯", items: ["軟飯 90g", "鶏レバー入り肉団子 小2個", "白菜・人参 20g", "豆腐 20g"], tags: ["鉄分","肉","大豆"], prepTime: 25, iron: true, recipe: "recipe_liver_hamburg" },
    snacks: [{ time: "10:00", title: "さつまいもスティック", note: "" }, { time: "15:00", title: "ヨーグルト＋柿", note: "" }],
  },
  sun: {
    breakfast: { title: "パンがゆ＋ヨーグルト＋りんご", items: ["食パン(耳なし) 1/3枚", "牛乳 70ml", "プレーンヨーグルト 大さじ2", "りんご 大さじ1"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "鶏ささみと白菜のうどん", items: ["刻みうどん 60g", "鶏ささみ(ほぐし) 15g", "白菜 20g"], tags: ["肉","小麦"], prepTime: 12, note: "" },
    dinner: { title: "取り分け肉じゃが・軟飯・味噌汁", items: ["軟飯 90g", "肉じゃが(味付け前) 40g", "味噌汁具 大さじ2"], tags: ["鉄分","肉"], prepTime: 30, iron: true, recipe: "recipe_nikujaga" },
    snacks: [{ time: "10:00", title: "蒸しさつまいも", note: "" }, { time: "15:00", title: "ヨーグルト＋みかん", note: "" }],
  },
});

// ============================================================
// パターン 15: 11/30–12/13 — 真冬 大人の鍋取り分け中心
// ============================================================
const PATTERN_15 = wk({
  mon: {
    breakfast: { title: "フレンチトースト＋みかん", items: ["フレンチトースト 小1枚", "みかん(薄皮なし) 2房"], tags: ["卵","乳","小麦"], note: "" },
    lunch: { title: "取り分け鍋うどん(白菜・大根・鶏)", items: ["刻みうどん 60g", "鍋取り分け 30g"], tags: ["鉄分","肉","小麦"], prepTime: 15, iron: true, note: "大人の鍋から味付け前に取り分け。" },
    dinner: { title: "鮭とかぶのミルク煮・軟飯", items: ["軟飯 90g", "生鮭 20g", "かぶ 15g", "牛乳 50ml"], tags: ["魚","乳"], prepTime: 20, note: "" },
    snacks: [{ time: "10:00", title: "蒸しさつまいも", note: "" }, { time: "15:00", title: "ヨーグルト＋みかん", note: "" }],
  },
  tue: {
    breakfast: { title: "パンがゆ＋ヨーグルト", items: ["食パン(耳なし) 1/3枚", "牛乳 70ml", "プレーンヨーグルト 大さじ2"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "鶏ひきとブロッコリーの煮込みうどん", items: ["刻みうどん 60g", "鶏ひき肉 15g", "ブロッコリー穂先 15g", "大根 10g"], tags: ["鉄分","肉","小麦"], prepTime: 15, iron: true, recipe: "recipe_nikomi_udon" },
    dinner: { title: "肉団子とブロッコリーのスープ・軟飯", items: ["軟飯 90g", "鶏ひき肉団子 小2個", "ブロッコリー穂先 15g", "豆腐 20g"], tags: ["鉄分","肉","大豆"], prepTime: 25, iron: true, recipe: "recipe_meatball_soup" },
    snacks: [{ time: "10:00", title: "蒸しかぼちゃ", note: "" }, { time: "15:00", title: "ミルク＋蒸しパン", note: "" }],
  },
  wed: {
    breakfast: { title: "オートミールミルク＋みかん", items: ["オートミール 15g(乾燥)", "牛乳 80ml", "みかん 2房"], tags: ["乳"], note: "" },
    lunch: { title: "白身魚とブロッコリーのあんかけ軟飯", items: ["軟飯 80g", "白身魚(骨抜き) 15g", "ブロッコリー穂先 10g", "片栗粉あん"], tags: ["魚"], prepTime: 15, note: "" },
    dinner: { title: "鶏レバーハンバーグ・軟飯・小松菜", items: ["軟飯 90g", "鶏レバー入りハンバーグ 小1個", "小松菜と人参煮 大さじ2"], tags: ["鉄分","肉"], prepTime: 25, iron: true, recipe: "recipe_liver_hamburg" },
    snacks: [{ time: "10:00", title: "さつまいもスティック", note: "" }, { time: "15:00", title: "ヨーグルト＋柿", note: "" }],
  },
  thu: {
    breakfast: { title: "フレンチトースト＋ヨーグルト", items: ["フレンチトースト 小1枚", "プレーンヨーグルト 大さじ3"], tags: ["卵","乳","小麦"], note: "" },
    lunch: { title: "取り分けおでん風うどん", items: ["刻みうどん 60g", "おでん取り分け(大根・人参・鶏) 30g"], tags: ["鉄分","肉","小麦"], prepTime: 15, iron: true, note: "" },
    dinner: { title: "鮭の豆腐あんかけ・軟飯・ブロッコリー", items: ["軟飯 90g", "生鮭 20g", "豆腐あん 大さじ2", "ブロッコリー穂先 15g"], tags: ["魚","大豆"], prepTime: 20, recipe: "recipe_fish_tofu_an" },
    snacks: [{ time: "10:00", title: "蒸しさつまいも", note: "" }, { time: "15:00", title: "ミルク＋ビスケット", note: "" }],
  },
  fri: {
    breakfast: { title: "食パンのミルク煮＋りんご", items: ["食パン(耳なし) 1/3枚", "牛乳 80ml", "りんご(加熱) 大さじ2"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "鶏ひきと白菜の煮込みうどん", items: ["刻みうどん 60g", "鶏ひき肉 15g", "白菜 20g"], tags: ["鉄分","肉","小麦"], prepTime: 15, iron: true, recipe: "recipe_nikomi_udon" },
    dinner: { title: "鶏レバー入り肉団子スープ・軟飯", items: ["軟飯 90g", "鶏レバー入り肉団子 小2個", "白菜・人参 20g", "豆腐 20g"], tags: ["鉄分","肉","大豆"], prepTime: 25, iron: true, recipe: "recipe_liver_hamburg" },
    snacks: [{ time: "10:00", title: "蒸しかぼちゃ", note: "" }, { time: "15:00", title: "ヨーグルト＋みかん", note: "" }],
  },
  sat: {
    breakfast: { title: "フレンチトースト＋みかん", items: ["フレンチトースト 小1枚", "みかん 2房"], tags: ["卵","乳","小麦"], note: "" },
    lunch: { title: "鮭とブロッコリーの豆乳リゾット", items: ["軟飯 70g", "鮭 15g", "ブロッコリー穂先 10g", "豆乳 50ml"], tags: ["魚","大豆"], prepTime: 15, recipe: "recipe_salmon_risotto" },
    dinner: { title: "取り分け肉じゃが・軟飯・味噌汁", items: ["軟飯 90g", "肉じゃが(味付け前) 40g", "味噌汁具 大さじ2"], tags: ["鉄分","肉"], prepTime: 30, iron: true, recipe: "recipe_nikujaga" },
    snacks: [{ time: "10:00", title: "さつまいもスティック", note: "" }, { time: "15:00", title: "ヨーグルト＋柿", note: "" }],
  },
  sun: {
    breakfast: { title: "パンがゆ＋バナナ", items: ["食パン(耳なし) 1/3枚", "牛乳 70ml", "バナナ 1/3本"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "鶏ささみとブロッコリーのうどん", items: ["刻みうどん 60g", "鶏ささみ(ほぐし) 15g", "ブロッコリー穂先 15g"], tags: ["肉","小麦"], prepTime: 12, note: "" },
    dinner: { title: "肉団子と白菜のスープ・軟飯・湯通し豆腐", items: ["軟飯 90g", "鶏ひき肉団子 小2個", "白菜 20g", "絹豆腐 30g"], tags: ["鉄分","肉","大豆"], prepTime: 25, iron: true, recipe: "recipe_meatball_soup" },
    snacks: [{ time: "10:00", title: "蒸しかぼちゃ", note: "" }, { time: "15:00", title: "ヨーグルト＋みかん", note: "" }],
  },
});

// ============================================================
// パターン 16: 12/14–12/27 — 年末前 ブロッコリー・白身魚
// ============================================================
const PATTERN_16 = wk({
  mon: {
    breakfast: { title: "フレンチトースト＋みかん", items: ["フレンチトースト 小1枚", "みかん(薄皮なし) 2房"], tags: ["卵","乳","小麦"], note: "" },
    lunch: { title: "白身魚とブロッコリーのあんかけ軟飯", items: ["軟飯 80g", "白身魚(骨抜き) 15g", "ブロッコリー穂先 10g"], tags: ["魚"], prepTime: 15, note: "" },
    dinner: { title: "肉団子と白菜のスープ・軟飯・豆腐", items: ["軟飯 90g", "鶏ひき肉団子 小2個", "白菜 20g", "絹豆腐 30g"], tags: ["鉄分","肉","大豆"], prepTime: 25, iron: true, recipe: "recipe_meatball_soup" },
    snacks: [{ time: "10:00", title: "蒸しさつまいも", note: "" }, { time: "15:00", title: "ミルク＋ビスケット", note: "" }],
  },
  tue: {
    breakfast: { title: "パンがゆ＋ヨーグルト＋りんご", items: ["食パン(耳なし) 1/3枚", "牛乳 70ml", "プレーンヨーグルト 大さじ2", "りんご 大さじ1"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "鶏ひきとブロッコリーの煮込みうどん", items: ["刻みうどん 60g", "鶏ひき肉 15g", "ブロッコリー穂先 15g", "人参 10g"], tags: ["鉄分","肉","小麦"], prepTime: 15, iron: true, recipe: "recipe_nikomi_udon" },
    dinner: { title: "鮭の豆腐あんかけ・軟飯・白菜", items: ["軟飯 90g", "生鮭 20g", "豆腐あん 大さじ2", "白菜 10g"], tags: ["魚","大豆"], prepTime: 20, recipe: "recipe_fish_tofu_an" },
    snacks: [{ time: "10:00", title: "さつまいもスティック", note: "" }, { time: "15:00", title: "ヨーグルト＋みかん", note: "" }],
  },
  wed: {
    breakfast: { title: "オートミールきな粉＋みかん", items: ["オートミール 15g(乾燥)", "牛乳 80ml", "きな粉 小さじ1/2", "みかん 1房"], tags: ["乳","大豆"], note: "" },
    lunch: { title: "白身魚とかぶのうどん", items: ["刻みうどん 60g", "白身魚 15g", "かぶ 15g"], tags: ["魚","小麦"], prepTime: 12, note: "" },
    dinner: { title: "鶏レバーハンバーグ・軟飯・ブロッコリー", items: ["軟飯 90g", "鶏レバー入りハンバーグ 小1個", "ブロッコリー穂先 15g"], tags: ["鉄分","肉"], prepTime: 25, iron: true, recipe: "recipe_liver_hamburg" },
    snacks: [{ time: "10:00", title: "蒸しかぼちゃ", note: "" }, { time: "15:00", title: "ミルク＋蒸しパン", note: "" }],
  },
  thu: {
    breakfast: { title: "フレンチトースト＋ヨーグルト＋みかん", items: ["フレンチトースト 小1枚", "プレーンヨーグルト 大さじ2", "みかん 1房"], tags: ["卵","乳","小麦"], note: "" },
    lunch: { title: "取り分け鍋うどん(白菜・ブロッコリー)", items: ["刻みうどん 60g", "鍋取り分け(白菜・ブロッコリー・鶏) 30g"], tags: ["鉄分","肉","小麦"], prepTime: 15, iron: true, note: "味付け前に取り分け。" },
    dinner: { title: "肉団子とブロッコリーのスープ・軟飯", items: ["軟飯 90g", "鶏ひき肉団子 小2個", "ブロッコリー穂先 15g", "豆腐 20g"], tags: ["鉄分","肉","大豆"], prepTime: 25, iron: true, recipe: "recipe_meatball_soup" },
    snacks: [{ time: "10:00", title: "蒸しさつまいも", note: "" }, { time: "15:00", title: "ヨーグルト＋柿", note: "" }],
  },
  fri: {
    breakfast: { title: "食パンのミルク煮＋みかん", items: ["食パン(耳なし) 1/3枚", "牛乳 80ml", "みかん 2房"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "白身魚とブロッコリーのリゾット", items: ["軟飯 70g", "白身魚 15g", "ブロッコリー穂先 10g", "牛乳 50ml"], tags: ["魚","乳"], prepTime: 15, note: "" },
    dinner: { title: "取り分け筑前煮・軟飯・味噌汁", items: ["軟飯 90g", "筑前煮(味付け前) 40g", "味噌汁具 大さじ2"], tags: ["鉄分","肉"], prepTime: 30, iron: true, recipe: "recipe_nikujaga" },
    snacks: [{ time: "10:00", title: "さつまいもスティック", note: "" }, { time: "15:00", title: "ヨーグルト＋みかん", note: "" }],
  },
  sat: {
    breakfast: { title: "フレンチトースト＋りんご", items: ["フレンチトースト 小1枚", "りんご(加熱) 大さじ2"], tags: ["卵","乳","小麦"], note: "" },
    lunch: { title: "鶏ささみとブロッコリーの軟飯", items: ["軟飯 80g", "鶏ささみ 15g", "ブロッコリー穂先 10g"], tags: ["肉"], prepTime: 10, note: "" },
    dinner: { title: "鮭とブロッコリーのクリーム煮・軟飯", items: ["軟飯 90g", "生鮭 20g", "ブロッコリー穂先 15g", "牛乳 50ml"], tags: ["魚","乳"], prepTime: 20, note: "" },
    snacks: [{ time: "10:00", title: "蒸しかぼちゃ", note: "" }, { time: "15:00", title: "ヨーグルト＋みかん", note: "" }],
  },
  sun: {
    breakfast: { title: "パンがゆ＋ヨーグルト＋バナナ", items: ["食パン(耳なし) 1/3枚", "牛乳 70ml", "プレーンヨーグルト 大さじ2", "バナナ 1/3本"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "白身魚と大根のうどん", items: ["刻みうどん 60g", "白身魚 15g", "大根 15g"], tags: ["魚","小麦"], prepTime: 12, note: "" },
    dinner: { title: "鶏レバー入り肉団子スープ・軟飯", items: ["軟飯 90g", "鶏レバー入り肉団子 小2個", "白菜・人参 20g", "豆腐 20g"], tags: ["鉄分","肉","大豆"], prepTime: 25, iron: true, recipe: "recipe_liver_hamburg" },
    snacks: [{ time: "10:00", title: "蒸しさつまいも", note: "" }, { time: "15:00", title: "ミルク＋ビスケット", note: "" }],
  },
});

// ============================================================
// パターン 17: 12/28–12/31 — 年末 数日のみ(同じパターン短期利用)
// 既存パターン16と重複しないよう、取り分け中心の特別週
// ============================================================
const PATTERN_17 = wk({
  mon: {
    breakfast: { title: "食パンチーズ・みかん", items: ["食パン(耳なし) 1/3枚", "溶けるチーズ 1/3枚", "みかん 2房"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "白身魚と大根の炊き込み風軟飯", items: ["軟飯 80g", "白身魚(骨抜き) 15g", "大根 15g", "青のり"], tags: ["魚"], prepTime: 12, note: "" },
    dinner: { title: "年越しうどん風(子ども用)・茹で野菜", items: ["刻みうどん 60g", "鶏ささみ(ほぐし) 15g", "茹でブロッコリー 10g", "人参 10g"], tags: ["肉","小麦"], prepTime: 15, note: "年越しの気分を子どもにも。" },
    snacks: [{ time: "10:00", title: "蒸しさつまいも", note: "" }, { time: "15:00", title: "ヨーグルト＋みかん", note: "" }],
  },
  tue: {
    breakfast: { title: "フレンチトースト＋ヨーグルト", items: ["フレンチトースト 小1枚", "プレーンヨーグルト 大さじ3"], tags: ["卵","乳","小麦"], note: "" },
    lunch: { title: "取り分けおせちの一部(やわらか根菜)", items: ["軟飯 80g", "煮しめ取り分け(人参・大根) 30g", "鮭(骨抜き) 10g"], tags: ["鉄分","魚"], prepTime: 12, iron: true, note: "おせちは味付け前に取り分け。塩分注意。" },
    dinner: { title: "肉団子と白菜のスープ・軟飯・豆腐", items: ["軟飯 90g", "鶏ひき肉団子 小2個", "白菜 20g", "絹豆腐 30g"], tags: ["鉄分","肉","大豆"], prepTime: 25, iron: true, recipe: "recipe_meatball_soup" },
    snacks: [{ time: "10:00", title: "蒸しかぼちゃ", note: "" }, { time: "15:00", title: "ミルク＋ビスケット", note: "" }],
  },
  wed: {
    breakfast: { title: "パンがゆ＋みかん＋ヨーグルト", items: ["食パン(耳なし) 1/3枚", "牛乳 70ml", "みかん 2房", "プレーンヨーグルト 大さじ2"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "鮭と白菜の豆乳リゾット", items: ["軟飯 70g", "鮭 15g", "白菜 15g", "無調整豆乳 50ml"], tags: ["魚","大豆"], prepTime: 15, recipe: "recipe_salmon_risotto" },
    dinner: { title: "鶏レバー入り肉団子スープ・軟飯", items: ["軟飯 90g", "鶏レバー入り肉団子 小2個", "大根・人参 20g", "豆腐 20g"], tags: ["鉄分","肉","大豆"], prepTime: 25, iron: true, recipe: "recipe_liver_hamburg" },
    snacks: [{ time: "10:00", title: "さつまいもスティック", note: "" }, { time: "15:00", title: "ヨーグルト＋みかん", note: "" }],
  },
  thu: {
    breakfast: { title: "フレンチトースト＋みかん＋ヨーグルト", items: ["フレンチトースト 小1枚", "みかん 2房", "プレーンヨーグルト 大さじ2"], tags: ["卵","乳","小麦"], note: "年末の定番朝食。" },
    lunch: { title: "お雑煮風(もちなし)・軟飯", items: ["軟飯 80g", "鶏ささみ(ほぐし) 15g", "大根 10g", "人参 10g", "小松菜茹で 5g"], tags: ["肉"], prepTime: 15, note: "もちは誤嚥リスクで絶対NG。軟飯で代用。" },
    dinner: { title: "鮭の大根おろしあん・軟飯・白菜", items: ["軟飯 90g", "生鮭 20g", "大根おろし 大さじ2", "白菜 10g"], tags: ["魚"], prepTime: 20, recipe: "recipe_salmon_an" },
    snacks: [{ time: "10:00", title: "蒸しさつまいも", note: "" }, { time: "15:00", title: "ミルク＋蒸しパン", note: "" }],
  },
  fri: {
    breakfast: { title: "パンがゆ＋バナナ", items: ["食パン(耳なし) 1/3枚", "牛乳 70ml", "バナナ 1/3本"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "鶏ひきと根菜のうどん", items: ["刻みうどん 60g", "鶏ひき肉 15g", "大根 15g", "人参 10g"], tags: ["鉄分","肉","小麦"], prepTime: 15, iron: true, recipe: "recipe_nikomi_udon" },
    dinner: { title: "白身魚の豆腐あんかけ・軟飯・ブロッコリー", items: ["軟飯 90g", "白身魚 15g", "豆腐あん 大さじ2", "ブロッコリー穂先 10g"], tags: ["魚","大豆"], prepTime: 20, recipe: "recipe_fish_tofu_an" },
    snacks: [{ time: "10:00", title: "蒸しかぼちゃ", note: "" }, { time: "15:00", title: "ヨーグルト＋みかん", note: "" }],
  },
  sat: {
    breakfast: { title: "フレンチトースト＋りんご", items: ["フレンチトースト 小1枚", "りんご(加熱) 大さじ2"], tags: ["卵","乳","小麦"], note: "" },
    lunch: { title: "鮭とブロッコリーのリゾット", items: ["軟飯 70g", "鮭 15g", "ブロッコリー穂先 10g", "牛乳 50ml"], tags: ["魚","乳"], prepTime: 15, note: "" },
    dinner: { title: "取り分け肉じゃが・軟飯・味噌汁", items: ["軟飯 90g", "肉じゃが(味付け前) 40g", "味噌汁具 大さじ2"], tags: ["鉄分","肉"], prepTime: 30, iron: true, recipe: "recipe_nikujaga" },
    snacks: [{ time: "10:00", title: "さつまいもスティック", note: "" }, { time: "15:00", title: "ヨーグルト＋柿", note: "" }],
  },
  sun: {
    breakfast: { title: "パンがゆ＋ヨーグルト＋バナナ", items: ["食パン(耳なし) 1/3枚", "牛乳 70ml", "プレーンヨーグルト 大さじ2", "バナナ 1/3本"], tags: ["乳","小麦"], note: "" },
    lunch: { title: "鶏ささみと白菜のうどん", items: ["刻みうどん 60g", "鶏ささみ 15g", "白菜 20g"], tags: ["肉","小麦"], prepTime: 12, note: "" },
    dinner: { title: "肉団子と白菜のスープ・軟飯・豆腐", items: ["軟飯 90g", "鶏ひき肉団子 小2個", "白菜 20g", "絹豆腐 30g"], tags: ["鉄分","肉","大豆"], prepTime: 25, iron: true, recipe: "recipe_meatball_soup" },
    snacks: [{ time: "10:00", title: "蒸しかぼちゃ", note: "" }, { time: "15:00", title: "ミルク＋ビスケット", note: "" }],
  },
});

// ============================================================
// 18パターンを配列で並べる
// 既存 4パターン (MEALS_MAY, MAY_JUNE, JUL_AUG, SEP_OCT, NOV_DEC) を流用
// ============================================================
window.PATTERNS = [
  window.MEALS_MAY,        // P0  5/4–5/17  (5/1–5/3もここを参照)
  PATTERN_1,               // P1  5/18–5/31
  window.MEALS_MAY_JUNE,   // P2  6/1–6/14
  PATTERN_3,               // P3  6/15–6/28
  PATTERN_4,               // P4  6/29–7/12
  window.MEALS_JUL_AUG,    // P5  7/13–7/26
  PATTERN_6,               // P6  7/27–8/9
  PATTERN_7,               // P7  8/10–8/23
  PATTERN_8,               // P8  8/24–9/6
  PATTERN_9,               // P9  9/7–9/20
  window.MEALS_SEP_OCT,    // P10 9/21–10/4
  PATTERN_11,              // P11 10/5–10/18
  PATTERN_12,              // P12 10/19–11/1
  PATTERN_13,              // P13 11/2–11/15
  window.MEALS_NOV_DEC,    // P14 11/16–11/29
  PATTERN_15,              // P15 11/30–12/13
  PATTERN_16,              // P16 12/14–12/27
  PATTERN_17,              // P17 12/28–12/31
];

// ============================================================
// 2週間パターンの算出 — アンカー: 2026-05-04(月)
// ============================================================
const ANCHOR_YEAR = 2026, ANCHOR_MONTH = 5, ANCHOR_DAY = 4;

window.getPatternIndex = function(year, month, day) {
  // 5月1〜3日の特例: パターン0を使用
  if (year === ANCHOR_YEAR && month === ANCHOR_MONTH && day >= 1 && day <= 3) return 0;
  const d = new Date(year, month - 1, day);
  // その日の月曜日を求める
  let wd = d.getDay(); // 0=日..6=土
  const daysToMon = wd === 0 ? 6 : wd - 1;
  const mon = new Date(d);
  mon.setDate(d.getDate() - daysToMon);
  const anchor = new Date(ANCHOR_YEAR, ANCHOR_MONTH - 1, ANCHOR_DAY);
  const diffDays = Math.floor((mon - anchor) / 86400000);
  const idx = Math.floor(diffDays / 14);
  // 範囲外はクランプ
  if (idx < 0) return 0;
  if (idx >= window.PATTERNS.length) return window.PATTERNS.length - 1;
  return idx;
};

// ============================================================
// getMeal を 2週間パターンロジックで上書き
// year は 2026 固定(プロトタイプ用)
// ============================================================
window.getMeal = function(month, day, year) {
  year = year || 2026;
  const idx = window.getPatternIndex(year, month, day);
  const pattern = window.PATTERNS[idx];
  if (!pattern) return null;
  const d = new Date(year, month - 1, day);
  const weekday = d.getDay(); // 0=日..6=土
  return pattern[weekday];
};

// 指定年月の日数・曜日を計算（2026年以外にも対応）
window.getCalendarInfo = function(year, month) {
  const firstDay = new Date(year, month - 1, 1);
  const lastDay = new Date(year, month, 0);
  return {
    days: lastDay.getDate(),
    firstWeekday: firstDay.getDay(),
  };
};
