// 献立アプリ メインコンポーネント

const { useState, useMemo, useEffect, useRef } = React;

const WEEKDAYS = ["日","月","火","水","木","金","土"];
const WEEKDAYS_EN = ["SUN","MON","TUE","WED","THU","FRI","SAT"];
const MEAL_LABELS = {
  breakfast: { icon: "朝", jp: "朝食" },
  lunch:     { icon: "昼", jp: "昼食" },
  dinner:    { icon: "夕", jp: "夕食" },
};

// ========================================
// Persistence: check & memo log
// key format: kondate.log.{month}-{day}.{kind}
// value: { checked: bool, memo: string, ts: timestamp }
// ========================================
const LOG_KEY = (month, day, kind) => `kondate.log.${month}-${day}.${kind}`;

function useMealLog(month, day, kind) {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(LOG_KEY(month, day, kind));
      return raw ? JSON.parse(raw) : { checked: false, memo: "" };
    } catch { return { checked: false, memo: "" }; }
  });
  useEffect(() => {
    try {
      const raw = localStorage.getItem(LOG_KEY(month, day, kind));
      setState(raw ? JSON.parse(raw) : { checked: false, memo: "" });
    } catch { setState({ checked: false, memo: "" }); }
  }, [month, day, kind]);
  const save = (next) => {
    setState(next);
    localStorage.setItem(LOG_KEY(month, day, kind), JSON.stringify({ ...next, ts: Date.now() }));
    window.dispatchEvent(new CustomEvent("kondate-log-change", { detail: { month, day, kind } }));
  };
  return [state, save];
}

// Check if any meal logged for a given day
function hasLoggedMeal(month, day) {
  for (const k of ["breakfast","lunch","dinner","snack0","snack1"]) {
    try {
      const raw = localStorage.getItem(LOG_KEY(month, day, k));
      if (raw) {
        const v = JSON.parse(raw);
        if (v.checked || (v.memo && v.memo.length > 0)) return true;
      }
    } catch {}
  }
  return false;
}

// ========================================
// Allergy settings
// Stored as comma-separated list in localStorage
// ========================================
const ALLERGENS = [
  { key: "卵", label: "卵", sub: "TAMAGO", group: "major" },
  { key: "乳", label: "乳", sub: "MILK", group: "major" },
  { key: "小麦", label: "小麦", sub: "WHEAT", group: "major" },
  { key: "そば", label: "そば", sub: "BUCKWHEAT", group: "major" },
  { key: "落花生", label: "落花生", sub: "PEANUT", group: "major" },
  { key: "えび", label: "えび", sub: "SHRIMP", group: "major" },
  { key: "かに", label: "かに", sub: "CRAB", group: "major" },
  { key: "くるみ", label: "くるみ", sub: "WALNUT", group: "major" },
  { key: "大豆", label: "大豆", sub: "SOYBEAN", group: "minor" },
  { key: "ごま", label: "ごま", sub: "SESAME", group: "minor" },
  { key: "魚", label: "魚", sub: "FISH", group: "minor" },
  { key: "肉", label: "肉", sub: "MEAT", group: "minor" },
];

function useAllergies() {
  const [allergies, setAllergies] = useState(() => {
    try {
      const raw = localStorage.getItem("kondate.allergies");
      return raw ? JSON.parse(raw) : [];
    } catch { return []; }
  });
  const update = (next) => {
    setAllergies(next);
    localStorage.setItem("kondate.allergies", JSON.stringify(next));
  };
  return [allergies, update];
}

// Check if a meal contains any user-allergen
function mealAllergens(meal, allergies) {
  if (!meal || !meal.tags || allergies.length === 0) return [];
  return allergies.filter(a => meal.tags.includes(a));
}

// B-3: 設定済みアレルゲンに基づく代替の自動絞り込み
// 代替候補に該当アレルゲンが含まれるものは除外する
const ALLERGEN_PATTERNS = {
  "卵": /卵|カスタード/,
  "乳": /牛乳|ミルク|チーズ|ヨーグルト|フォローアップ|バター/,
  "小麦": /小麦粉|パン|パン粉|マカロニ|スパゲ|ラーメン|フォローアップミルク|ビスケット|小麦|シリアル|フレーク|うどん|そうめん/,
  "そば": /そば/,
  "落花生": /落花生|ピーナッツ/,
  "えび": /えび|エビ/,
  "かに": /かに|カニ/,
  "くるみ": /くるみ/,
  "大豆": /大豆|豆腐|納豆|きな|豆乳|高野豆腐/,
  "ごま": /ごま/,
  "魚": /魚|鮭|つな|しらす|たら|白身魚|まぐろ|かつお|かれい|かじき|めかじき/,
  "肉": /牛|豚|鶏|ささみ|レバー|肉|そぼろ|ハム/,
};

function candidateHasAllergen(text, allergies) {
  for (const a of allergies) {
    const p = ALLERGEN_PATTERNS[a];
    if (p && p.test(text)) return a;
  }
  return null;
}

function filterSubsByAllergies(subs, allergies) {
  if (!subs || !allergies || allergies.length === 0) return subs;
  return subs.map(s => {
    const items = (s.to || "").split(/[・、,，]/).map(t => t.trim()).filter(Boolean);
    const safe = [];
    const blocked = [];
    for (const it of items) {
      const hit = candidateHasAllergen(it, allergies);
      if (hit) blocked.push({ text: it, allergen: hit });
      else safe.push(it);
    }
    return { ...s, safeItems: safe, blockedItems: blocked };
  });
}

function MealCard({ kind, meal, month, day, onOpenRecipe, onOpenSubs, activeFilters, allergies }) {
  if (!meal) return null;
  const label = MEAL_LABELS[kind];
  const [log, setLog] = useMealLog(month, day, kind);
  const [memoOpen, setMemoOpen] = useState(false);
  const matchFilter = activeFilters.length === 0 ||
    activeFilters.some(f => (meal.tags || []).includes(f) || (f === "鉄分" && meal.iron));

  const hits = mealAllergens(meal, allergies);

  return (
    <article className={"meal" + (hits.length > 0 ? " has-allergen" : "")} style={{ opacity: matchFilter ? 1 : 0.45 }}>
      <div className="meal-head">
        <div className="meal-label">
          <span className="icon">{label.icon}</span>
          <div>
            <div className="type">{label.jp.toUpperCase()}</div>
            {meal.prepTime && <div className="time">調理 {meal.prepTime}分</div>}
          </div>
        </div>
        {meal.iron && <span className="iron-badge">● 鉄分</span>}
      </div>

      <h3 className="meal-title">{meal.title}</h3>

      <ul className="meal-items">
        {meal.items.map((it, i) => <li key={i}>{it}</li>)}
      </ul>

      {meal.note && <div className="meal-note">{meal.note}</div>}

      {hits.length > 0 && (
        <div className="allergy-alert">
          <span className="icn">⚠</span>
          <div>
            <strong>アレルゲン注意</strong>：「{hits.join("・")}」が含まれます。除去 / 代替食材をご確認ください。
          </div>
        </div>
      )}

      {(kind === "lunch" || kind === "dinner") && (
        <div className="safety-alert">
          <span className="icn">⚠</span>
          <div>
            <strong>誤嚥防止</strong>：ミニトマト・ぶどう・豆類は必ず<strong>1/4カット</strong>。肉や野菜は歯ぐきでつぶせる固さ（肉団子程度）を指で確認してください。
          </div>
        </div>
      )}

      {memoOpen && (
        <div className="memo-inline">
          <div className="lbl">メモ・ひとこと</div>
          <textarea
            value={log.memo}
            placeholder={"例：よく食べた / 少し残した / すりつぶしが必要だった…"}
            onChange={(e) => setLog({ ...log, memo: e.target.value })}
            autoFocus
          />
          <div className="hint">保存は自動です。閉じるにはもう一度ノートボタンをタップ。</div>
        </div>
      )}

      <div className="meal-foot">
        <div className="tag-row">
          {(meal.tags || []).map(t => (
            <span key={t} className={`tag ${t === "鉄分" ? "iron" : ["卵","乳","小麦","大豆","そば","落花生","えび","かに","くるみ","ごま"].includes(t) ? "allergen" : ""} ${allergies.includes(t) ? "blocked" : ""}`}>
              {t}
            </span>
          ))}
        </div>
        <div className="meal-actions-row">
          <button
            className={"memo-btn" + (log.memo ? " has-memo" : "")}
            onClick={() => setMemoOpen(o => !o)}
            aria-label="メモ"
            title={log.memo ? "メモあり" : "メモを書く"}
          >✎</button>
          <button
            className={"meal-check" + (log.checked ? " checked" : "")}
            onClick={() => setLog({ ...log, checked: !log.checked })}
            aria-pressed={log.checked}
          >
            <span className="box">{log.checked ? "✓" : ""}</span>
            {log.checked ? "作った" : "作ったらタップ"}
          </button>
          <button className="sub-btn" onClick={() => onOpenSubs({ title: meal.title, subs: window.getSubsFor(meal) })} aria-label="代替食材">
            <span>代</span>
          </button>
          {meal.recipe && (
            <button className="meal-cta" onClick={() => onOpenRecipe(meal.recipe)}>
              レシピを開く →
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

function SnackStrip({ snacks, month, day, onOpenSubs }) {
  return (
    <div className="meal-snacks">
      <div className="head">
        <h3>おやつ（補食）</h3>
        <span style={{fontSize:11, color:"var(--ink-3)", letterSpacing:"0.1em"}}>1日2回</span>
      </div>
      <div className="snack-row">
        {snacks.map((s, i) => (
          <SnackCard key={i} snack={s} index={i} month={month} day={day} onOpenSubs={onOpenSubs} />
        ))}
      </div>
    </div>
  );
}

function SnackCard({ snack: s, index: i, month, day, onOpenSubs }) {
  const [log, setLog] = useMealLog(month, day, `snack${i}`);
  return (
    <div className="snack">
      <div className="when">{i === 0 ? "午前の補食" : "午後の補食"}</div>
      <div className="what">{s.title}</div>
      {s.note && <div className="note">{s.note}</div>}
      <div className="snack-foot">
        <button
          className={"snack-check" + (log.checked ? " checked" : "")}
          onClick={() => setLog({ ...log, checked: !log.checked })}
        >
          {log.checked ? "✓ 完了" : "あげたら✓"}
        </button>
        <button className="sub-btn small" onClick={() => onOpenSubs({ title: s.title, subs: window.getSubsForSnack(s) })} aria-label="代替食材">
          <span>代</span>
        </button>
      </div>
    </div>
  );
}

// 食事1回分の概算栄養：タグとアイテム文字列からヒューリスティックに推定
function estimateMeal(m) {
  if (!m) return { kcal: 0, protein: 0, iron: 0, veg: 0 };
  const text = (m.title || "") + " " + (m.items || []).join(" ");
  let kcal = 120, protein = 4, iron = 0.3, veg = 15;
  if (/軟飯|ごはん|うどん|そうめん|マカロニ|リゾット|おにぎり|パンがゆ/.test(text)) kcal += 130;
  if (/フレンチ/.test(text)) { kcal += 90; protein += 3; }
  if (/オートミール/.test(text)) { kcal += 60; protein += 2; iron += 0.5; }
  if (/牛/.test(text)) { protein += 4; iron += 0.7; kcal += 40; }
  if (/豚|鶏ひき|鶏そぼろ|鶏ひき肉/.test(text)) { protein += 3; iron += 0.4; kcal += 35; }
  if (/鶏ささみ|ささみ/.test(text)) { protein += 3; kcal += 25; }
  if (/レバー/.test(text)) { protein += 2; iron += 2.0; kcal += 20; }
  if (/鮭|さけ/.test(text)) { protein += 4; kcal += 35; iron += 0.2; }
  if (/白身魚|たら/.test(text)) { protein += 3; kcal += 25; }
  if (/まぐろ|つな|しらす|かつお/.test(text)) { protein += 3; iron += 0.4; kcal += 25; }
  if (/豆腐/.test(text)) { protein += 2.5; iron += 0.3; kcal += 25; }
  if (/納豆/.test(text)) { protein += 2; iron += 0.5; kcal += 20; }
  if (/卵|炒り卵|ゆで卵|卵焼き/.test(text)) { protein += 3; iron += 0.3; kcal += 35; }
  if (/牛乳|ミルク|チーズ|ヨーグルト|豆乳/.test(text)) { protein += 2; kcal += 45; }
  if (/しらす/.test(text)) { protein += 1.5; iron += 0.2; }
  if (/ほうれん草|小松菜|ひじき|わかめ/.test(text)) { iron += 0.6; veg += 8; }
  if (/ブロッコリー|カリフラワー|アスパラ/.test(text)) veg += 10;
  if (/キャベツ|白菜|レタス/.test(text)) veg += 10;
  if (/玄米|コーン|トマト|ナス|ピーマン|きゅうり|パプリカ|大根|かぶ|新玉ねぎ|玉ねぎ/.test(text)) veg += 10;
  if (/人参|かぼちゃ|さつまいも|じゃがいも|里苋/.test(text)) { veg += 10; kcal += 15; }
  if (/バナナ|リンゴ|いちご|キウイ|桃|柿|すいか|みかん/.test(text)) { kcal += 20; }
  if (/きな切|きなこ/.test(text)) { protein += 0.8; iron += 0.3; }
  if (/ひじき煮/.test(text)) { iron += 0.8; }
  return { kcal, protein, iron, veg };
}

function estimateSnack(s) {
  if (!s) return { kcal: 0, protein: 0, iron: 0, veg: 0 };
  const text = (s.title || "") + " " + (s.note || "");
  let kcal = 40, protein = 1, iron = 0.1, veg = 0;
  if (/牛乳|ミルク|豆乳|フォロー/.test(text)) { kcal += 50; protein += 2; iron += 0.3; }
  if (/ヨーグルト/.test(text)) { kcal += 40; protein += 2; }
  if (/さつまいも|かぼちゃ/.test(text)) { kcal += 30; veg += 8; }
  if (/バナナ|いちご|キウイ|桃|柿|みかん|すいか/.test(text)) kcal += 15;
  if (/きなこ|きな粉/.test(text)) { protein += 1; iron += 0.3; }
  if (/ビスケット|蒸しパン|せんべい/.test(text)) kcal += 40;
  if (/おにぎり/.test(text)) kcal += 80;
  return { kcal, protein, iron, veg };
}

// 特定日のトータル栄養
function estimateDay(dayMeal) {
  if (!dayMeal) return { kcal: 0, protein: 0, iron: 0, veg: 0 };
  const total = { kcal: 0, protein: 0, iron: 0, veg: 0 };
  for (const k of ["breakfast","lunch","dinner"]) {
    const e = estimateMeal(dayMeal[k]);
    total.kcal += e.kcal; total.protein += e.protein; total.iron += e.iron; total.veg += e.veg;
  }
  for (const s of (dayMeal.snacks || [])) {
    const e = estimateSnack(s);
    total.kcal += e.kcal; total.protein += e.protein; total.iron += e.iron; total.veg += e.veg;
  }
  return {
    kcal: Math.round(total.kcal),
    protein: Math.round(total.protein * 10) / 10,
    iron: Math.round(total.iron * 10) / 10,
    veg: Math.round(total.veg),
  };
}

// 1歳1日の目安（1歳2ヶ50馬鹿以上・厚生労働省食事摂取基準・女児例）
const DAILY_TARGET = { kcal: 900, protein: 20, iron: 4.5, veg: 40 };

function NutritionBar({ month, day, year }) {
  const [viewMode, setViewMode] = useState("day"); // day | week
  const [detail, setDetail] = useState(false);

  const data = useMemo(() => {
    if (viewMode === "day") {
      const m = window.getMeal(month, day, year);
      return estimateDay(m);
    } else {
      // 直近7日間の平均
      const total = { kcal: 0, protein: 0, iron: 0, veg: 0 };
      let count = 0;
      const base = new Date(year, month - 1, day);
      for (let i = -6; i <= 0; i++) {
        const d = new Date(base);
        d.setDate(base.getDate() + i);
        const m = window.getMeal(d.getMonth() + 1, d.getDate(), d.getFullYear());
        const e = estimateDay(m);
        total.kcal += e.kcal; total.protein += e.protein; total.iron += e.iron; total.veg += e.veg;
        count++;
      }
      return {
        kcal: Math.round(total.kcal / count),
        protein: Math.round(total.protein / count * 10) / 10,
        iron: Math.round(total.iron / count * 10) / 10,
        veg: Math.round(total.veg / count),
      };
    }
  }, [month, day, year, viewMode]);

  // 七日間のグラフデータ
  const weekSeries = useMemo(() => {
    const out = [];
    const base = new Date(year, month - 1, day);
    for (let i = -6; i <= 0; i++) {
      const d = new Date(base);
      d.setDate(base.getDate() + i);
      const m = window.getMeal(d.getMonth() + 1, d.getDate(), d.getFullYear());
      out.push({
        date: d,
        ...estimateDay(m),
      });
    }
    return out;
  }, [month, day, year]);

  const pct = (v, t) => Math.min(100, Math.round(v / t * 100));

  return (
    <div className="nutri-wrap">
      <div className="nutri-head">
        <div>
          <div className="eyebrow">NUTRITION BALANCE</div>
          <h3>{viewMode === "day" ? "この日の栄養概算" : "直近1週間の平均"}</h3>
        </div>
        <div className="nutri-switch">
          <button className={viewMode === "day" ? "active" : ""} onClick={() => setViewMode("day")}>1日</button>
          <button className={viewMode === "week" ? "active" : ""} onClick={() => setViewMode("week")}>1週間</button>
          <button className="detail-toggle" onClick={() => setDetail(d => !d)}>{detail ? "闉じる" : "詳細 ▾"}</button>
        </div>
      </div>

      <div className="nutri-bar">
        {[
          { k: "ENERGY", v: data.kcal, u: "kcal", t: DAILY_TARGET.kcal, hue: 45 },
          { k: "PROTEIN", v: data.protein, u: "g", t: DAILY_TARGET.protein, hue: 350 },
          { k: "IRON", v: data.iron, u: "mg", t: DAILY_TARGET.iron, hue: 25 },
          { k: "VEGETABLE", v: data.veg, u: "g", t: DAILY_TARGET.veg, hue: 145 },
        ].map(c => {
          const p = pct(c.v, c.t);
          const low = p < 70;
          return (
            <div key={c.k} className={"nutri-cell" + (low ? " is-low" : "")}>
              <div className="k">{c.k}</div>
              <div className="v">{c.v}<span className="u">{c.u}</span></div>
              <div className="meter"><span style={{width: p + "%", background: `oklch(0.65 0.14 ${c.hue})`}}/></div>
              <div className="target">目安 {c.t}{c.u} · {p}%</div>
            </div>
          );
        })}
      </div>

      {detail && (
        <div className="nutri-detail">
          <div className="detail-h">週間推移（直近7日）</div>
          <div className="week-chart">
            {weekSeries.map((d, i) => {
              const ironPct = Math.min(100, d.iron / DAILY_TARGET.iron * 100);
              const proPct = Math.min(100, d.protein / DAILY_TARGET.protein * 100);
              const vegPct = Math.min(100, d.veg / DAILY_TARGET.veg * 100);
              return (
                <div key={i} className="wc-col">
                  <div className="wc-bars">
                    <span className="b iron" style={{height: ironPct + "%"}} title={`鉄分 ${d.iron}mg`}/>
                    <span className="b pro" style={{height: proPct + "%"}} title={`タンパク ${d.protein}g`}/>
                    <span className="b veg" style={{height: vegPct + "%"}} title={`野菜 ${d.veg}g`}/>
                  </div>
                  <div className="wc-lbl">{d.date.getMonth()+1}/{d.date.getDate()}</div>
                </div>
              );
            })}
          </div>
          <div className="week-legend">
            <span><i style={{background:"oklch(0.65 0.14 25)"}}/>鉄分</span>
            <span><i style={{background:"oklch(0.65 0.14 350)"}}/>タンパク</span>
            <span><i style={{background:"oklch(0.65 0.14 145)"}}/>野菜</span>
          </div>
          <div className="nutri-hint">※ 栄養値は材料名からの概算です。実際の摂取量とは差があります。</div>
        </div>
      )}
    </div>
  );
}

function Calendar({ year, month, selectedDay, onSelect, activeFilters, todayDay }) {
  const cal = window.getCalendarInfo(year || 2026, month);
  const [logVersion, setLogVersion] = useState(0);
  useEffect(() => {
    const h = () => setLogVersion(v => v + 1);
    window.addEventListener("kondate-log-change", h);
    return () => window.removeEventListener("kondate-log-change", h);
  }, []);

  const cells = [];
  for (let i = 0; i < cal.firstWeekday; i++) cells.push(null);
  for (let d = 1; d <= cal.days; d++) cells.push(d);

  const isHit = (day) => {
    if (activeFilters.length === 0) return false;
    const meal = window.getMeal(month, day, year);
    if (!meal) return false;
    const tags = [
      ...(meal.breakfast?.tags || []),
      ...(meal.lunch?.tags || []),
      ...(meal.dinner?.tags || []),
    ];
    if (activeFilters.includes("鉄分") && (meal.lunch?.iron || meal.dinner?.iron)) return true;
    return activeFilters.some(f => tags.includes(f));
  };

  return (
    <div className="cal-wrap">
      <div className="cal-head">
        {WEEKDAYS.map((d,i) => <div key={i}>{d}</div>)}
      </div>
      <div className="cal-grid">
        {cells.map((d, i) => {
          if (d === null) return <div key={"e"+i} className="cal-cell empty" />;
          const wd = (cal.firstWeekday + d - 1) % 7;
          const hit = isHit(d);
          const done = hasLoggedMeal(month, d);
          const cls = [
            "cal-cell",
            d === selectedDay ? "is-selected" : "",
            d === todayDay ? "is-today" : "",
            hit ? "is-hit" : "",
            done ? "is-done" : "",
            activeFilters.length > 0 && !hit && d !== selectedDay ? "is-faded" : "",
          ].filter(Boolean).join(" ");
          return (
            <button key={d} className={cls} data-wd={wd} onClick={() => onSelect(d)}>
              {d}
              <span className="dot"/>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function SubsModal({ data, allergies, onClose }) {
  const filteredSubs = useMemo(() => filterSubsByAllergies(data.subs, allergies), [data.subs, allergies]);
  const hasAllergies = allergies && allergies.length > 0;
  useEffect(() => {
    const esc = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [onClose]);

  return (
    <div className="modal-back" onClick={onClose}>
      <div className="modal subs-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <div style={{fontSize:11, letterSpacing:"0.14em", color:"var(--ink-3)", fontWeight:600, marginBottom:4}}>切れていたら？ 代替食材</div>
            <h2>{data.title}</h2>
            <div className="meta"><span>食材の代用案</span></div>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="閉じる">×</button>
        </div>
        <div className="modal-body" style={{gridTemplateColumns:"1fr"}}>
          {hasAllergies && (
            <div className="subs-filter-note">
              <strong>アレルギー設定適用中：</strong>{allergies.join("・")} を含む候補は赤で表示しています。
            </div>
          )}
          {filteredSubs && filteredSubs.length > 0 ? (
            <ul className="subs-list">
              {filteredSubs.map((s, i) => (
                <li key={i}>
                  <div className="sub-from">{s.from}</div>
                  <div className="sub-arrow">→</div>
                  <div className="sub-to">
                    {hasAllergies ? (
                      <div className="sub-chips">
                        {s.safeItems.map((t, j) => <span key={"s"+j} className="sub-chip safe">{t}</span>)}
                        {s.blockedItems.map((b, j) => <span key={"b"+j} className="sub-chip blocked" title={`${b.allergen}を含む`}><s>{b.text}</s> ⚠</span>)}
                      </div>
                    ) : s.to}
                    {s.note && <div className="sub-note">{s.note}</div>}
                    {hasAllergies && s.safeItems.length === 0 && (
                      <div className="sub-none">⚠ 全ての候補がアレルゲンを含みます。医師・栄養士に相談してください。</div>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div style={{padding:"30px 0", textAlign:"center", color:"var(--ink-3)"}}>登録済みの代替候補はありません。</div>
          )}
          <div className="adult-note" style={{marginTop:18}}>
            <strong>注意：</strong>代替時はアレルギー・固さ・塩分を必ず再確認してください。既知のアレルゲンは使用を避けること。
          </div>
        </div>
      </div>
    </div>
  );
}

function RecipeModal({ recipeKey, onClose }) {
  const [audience, setAudience] = useState("kid");
  const r = window.RECIPES[recipeKey];
  if (!r) return null;

  useEffect(() => {
    const esc = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [onClose]);

  return (
    <div className="modal-back" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <h2>{r.title}</h2>
            <div className="meta">
              <span>⏱ {r.time}分</span>
              <span>👥 {r.servings}</span>
              <span>🔥 中火→弱火</span>
            </div>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="閉じる">×</button>
        </div>
        <div className="modal-body">
          <div style={{gridColumn:"1 / -1"}}>
            <div className="photo-ph">[ DISH PHOTO ]</div>
          </div>

          <section>
            <h3>材料</h3>
            <div className="ingr-toggle">
              <button className={audience==="kid" ? "active" : ""} onClick={() => setAudience("kid")}>子ども用</button>
              <button className={audience==="adult" ? "active" : ""} onClick={() => setAudience("adult")}>大人取り分け用</button>
            </div>
            <ul className="ingr-list">
              {(audience === "kid" ? r.kidIngredients : r.adultIngredients).map((ing, i) => (
                <li key={i}><span>{ing}</span></li>
              ))}
            </ul>
            {r.adultNote && (
              <div className="adult-note">
                <strong>取り分けポイント：</strong>{r.adultNote}
              </div>
            )}

            {r.subs && r.subs.length > 0 && (
              <>
                <h3 style={{marginTop:24}}>切れていたら？ 代替食材</h3>
                <ul className="subs-list">
                  {r.subs.map((s, i) => (
                    <li key={i}>
                      <div className="sub-from">{s.from}</div>
                      <div className="sub-arrow">→</div>
                      <div className="sub-to">
                        {s.to}
                        {s.note && <div className="sub-note">{s.note}</div>}
                      </div>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {r.nutrition && (
              <>
                <h3 style={{marginTop:24}}>栄養（子ども1食）</h3>
                <div className="recipe-nutri">
                  <div className="cell"><div className="v">{r.nutrition.kcal}</div><div className="k">kcal</div></div>
                  <div className="cell"><div className="v">{r.nutrition.protein}<span style={{fontSize:11}}>g</span></div><div className="k">PROTEIN</div></div>
                  <div className="cell"><div className="v">{r.nutrition.iron}<span style={{fontSize:11}}>mg</span></div><div className="k">IRON</div></div>
                </div>
              </>
            )}
          </section>

          <section>
            <h3>手順</h3>
            <ol className="steps">
              {r.steps.map((s, i) => <li key={i}>{s}</li>)}
            </ol>

            <h3 style={{marginTop:24}}>⚠ 安全のルール</h3>
            <ul className="safety-list">
              {r.safety.map((s, i) => <li key={i}>{s}</li>)}
              <li><strong>誤嚥防止：</strong>ミニトマト・ぶどう・豆類は必ず1/4カット。</li>
              <li><strong>アレルゲン：</strong>卵は完全加熱。体調の悪い日は避ける。</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

function AllergyModal({ allergies, setAllergies, onClose }) {
  useEffect(() => {
    const esc = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [onClose]);

  const toggle = (k) => {
    setAllergies(allergies.includes(k) ? allergies.filter(x => x !== k) : [...allergies, k]);
  };

  const major = ALLERGENS.filter(a => a.group === "major");
  const minor = ALLERGENS.filter(a => a.group === "minor");

  return (
    <div className="modal-back" onClick={onClose}>
      <div className="modal allergy-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <div style={{fontSize:11, letterSpacing:"0.14em", color:"var(--ink-3)", fontWeight:600, marginBottom:4}}>設定 / SETTINGS</div>
            <h2>アレルギー食材の設定</h2>
            <div className="meta"><span>該当する食材をタップして登録</span></div>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="閉じる">×</button>
        </div>
        <div className="modal-body">
          <section style={{gridColumn:"1 / -1"}}>
            <div className="allergy-section-h">特定原材料 8品目</div>
            <div className="allergy-grid">
              {major.map(a => (
                <button
                  key={a.key}
                  className={"allergy-tile" + (allergies.includes(a.key) ? " active" : "")}
                  onClick={() => toggle(a.key)}
                >
                  <div className="ttl">{a.label}</div>
                  <div className="sub">{a.sub}</div>
                </button>
              ))}
            </div>

            <div className="allergy-section-h">その他・よく使う食材</div>
            <div className="allergy-grid">
              {minor.map(a => (
                <button
                  key={a.key}
                  className={"allergy-tile" + (allergies.includes(a.key) ? " active" : "")}
                  onClick={() => toggle(a.key)}
                >
                  <div className="ttl">{a.label}</div>
                  <div className="sub">{a.sub}</div>
                </button>
              ))}
            </div>

            <div className="allergy-summary">
              {allergies.length === 0
                ? "登録されたアレルゲンはありません。該当食材を含む献立は赤枠で警告されます。"
                : <>登録中：<strong>{allergies.join("・")}</strong>。この食材を含む献立は赤枠で警告されます。代替食材ボタンから代用案を確認してください。</>
              }
            </div>

            <div className="adult-note" style={{marginTop:18}}>
              <strong>注意：</strong>このアプリは医療助言を提供するものではありません。実際のアレルギー対応は必ず医師・栄養士の指導に従ってください。
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function TweaksPanel({ open, layout, setLayout, typo, setTypo, palette, setPalette }) {
  return (
    <div className={"tweaks" + (open ? " open" : "")}>
      <h3>Tweaks</h3>
      <div className="row">
        <label>LAYOUT</label>
        <div className="seg">
          <button className={layout==="stream" ? "active" : ""} onClick={() => setLayout("stream")}>縦ストリーム</button>
          <button className={layout==="grid" ? "active" : ""} onClick={() => setLayout("grid")}>2×2グリッド</button>
          <button className={layout==="threecol" ? "active" : ""} onClick={() => setLayout("threecol")}>3カラム</button>
        </div>
      </div>
      <div className="row">
        <label>TYPOGRAPHY</label>
        <div className="seg">
          <button className={typo==="modern" ? "active" : ""} onClick={() => setTypo("modern")}>Zen Gothic</button>
          <button className={typo==="plex" ? "active" : ""} onClick={() => setTypo("plex")}>Plex</button>
          <button className={typo==="mincho" ? "active" : ""} onClick={() => setTypo("mincho")}>Mincho</button>
        </div>
      </div>
      <div className="row">
        <label>PALETTE OVERRIDE</label>
        <div className="seg">
          <button className={palette==="seasonal" ? "active" : ""} onClick={() => setPalette("seasonal")}>月ごとの色</button>
          <button className={palette==="neutral" ? "active" : ""} onClick={() => setPalette("neutral")}>ニュートラル</button>
          <button className={palette==="warm" ? "active" : ""} onClick={() => setPalette("warm")}>暖色固定</button>
        </div>
      </div>
      <div style={{fontSize:11, color:"var(--ink-3)", lineHeight:1.5, marginTop:4}}>
        Tweaksをオフにすると非表示になります。
      </div>
    </div>
  );
}

function App() {
  const today = new Date();
  const [year, setYear] = useState(() => Number(localStorage.getItem("kondate.year") || today.getFullYear()));
  const [month, setMonth] = useState(() => Number(localStorage.getItem("kondate.month") || (today.getMonth() + 1)));
  const [day, setDay] = useState(() => Number(localStorage.getItem("kondate.day") || today.getDate()));
  const [recipeKey, setRecipeKey] = useState(null);
  const [subsData, setSubsData] = useState(null);
  const [filters, setFilters] = useState([]);
  const [sideOpen, setSideOpen] = useState(false);

  const [layout, setLayout] = useState(() => localStorage.getItem("kondate.layout") || "threecol");
  const [typo, setTypo] = useState(() => localStorage.getItem("kondate.typo") || "modern");
  const [palette, setPalette] = useState(() => localStorage.getItem("kondate.palette") || "seasonal");
  const [tweaksOpen, setTweaksOpen] = useState(false);
  const [allergyOpen, setAllergyOpen] = useState(false);
  const [allergies, setAllergies] = useAllergies();
  const [offline, setOffline] = useState(() => !navigator.onLine);

  useEffect(() => {
    const on = () => setOffline(false);
    const off = () => setOffline(true);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => { window.removeEventListener("online", on); window.removeEventListener("offline", off); };
  }, []);

  useEffect(() => { localStorage.setItem("kondate.year", year); }, [year]);
  useEffect(() => { localStorage.setItem("kondate.month", month); }, [month]);
  useEffect(() => { localStorage.setItem("kondate.day", day); }, [day]);

  // 「今日」ジャンプ
  const goToToday = () => {
    const now = new Date();
    setYear(now.getFullYear());
    setMonth(now.getMonth() + 1);
    setDay(now.getDate());
  };

  // 過去日判定
  const isPast = (() => {
    const t = new Date(); t.setHours(0,0,0,0);
    const s = new Date(year, month - 1, day);
    return s < t;
  })();
  const isToday = (year === today.getFullYear() && month === today.getMonth() + 1 && day === today.getDate());
  useEffect(() => { localStorage.setItem("kondate.layout", layout); }, [layout]);
  useEffect(() => { localStorage.setItem("kondate.typo", typo); }, [typo]);
  useEffect(() => { localStorage.setItem("kondate.palette", palette); }, [palette]);

  // Set typography on body
  useEffect(() => {
    document.body.setAttribute("data-typo", typo);
  }, [typo]);

  // Set accent based on palette + month
  useEffect(() => {
    let hue, chroma;
    if (palette === "neutral") { hue = 230; chroma = 0.02; }
    else if (palette === "warm") { hue = 30; chroma = 0.13; }
    else {
      const info = window.MONTH_INFO[month] || { accent: "145 0.14" };
      const [h, c] = (info.accent || "145 0.14").split(" ").map(Number);
      hue = h; chroma = c;
    }
    document.documentElement.style.setProperty("--accent-hue", hue);
    document.documentElement.style.setProperty("--accent-chroma", chroma);
  }, [month, palette]);

  // Tweaks toggle from parent
  useEffect(() => {
    const handler = (e) => {
      if (!e.data) return;
      if (e.data.type === "__activate_edit_mode") setTweaksOpen(true);
      if (e.data.type === "__deactivate_edit_mode") setTweaksOpen(false);
    };
    window.addEventListener("message", handler);
    window.parent.postMessage({ type: "__edit_mode_available" }, "*");
    return () => window.removeEventListener("message", handler);
  }, []);

  // Clamp day when month/year changes
  useEffect(() => {
    const cal = window.getCalendarInfo(year, month);
    if (day > cal.days) setDay(cal.days);
  }, [year, month]);

  const meal = window.getMeal(month, day, year);
  const info = window.MONTH_INFO[month] || { name: month + "月", subtitle: "", accent: "145 0.14", note: "" };
  const cal = window.getCalendarInfo(year, month);
  const weekday = (cal.firstWeekday + day - 1) % 7;

  const toggleFilter = (f) => {
    setFilters(fs => fs.includes(f) ? fs.filter(x => x !== f) : [...fs, f]);
  };

  const FILTERS = [
    { key: "鉄分", label: "鉄分", type: "nutrition" },
    { key: "卵", label: "卵", type: "allergen" },
    { key: "乳", label: "乳", type: "allergen" },
    { key: "小麦", label: "小麦", type: "allergen" },
    { key: "大豆", label: "大豆", type: "allergen" },
    { key: "魚", label: "魚", type: "food" },
    { key: "肉", label: "肉", type: "food" },
  ];

  return (
    <React.Fragment>
    <div className={"scrim" + (sideOpen ? " open" : "")} onClick={() => setSideOpen(false)} />
    <div className="app" data-layout={layout}>
      <aside className={"side" + (sideOpen ? " open" : "")} data-screen-label="Sidebar — Calendar & Filters">
        <div className="side-header">
          <div className="brand">
            <div className="brand-mark">献</div>
            <div>
              <div className="brand-name">献立</div>
              <div className="brand-sub">KONDATE · 離乳完了期</div>
            </div>
          </div>

          <div className="month-nav">
            <button onClick={() => {
              if (month === 1) { setYear(y => y - 1); setMonth(12); }
              else setMonth(m => m - 1);
            }} aria-label="前月">←</button>
            <div className="month-label">
              <div className="num">{year}年 {info.name}</div>
              <div className="sub">{(info.subtitle || "").toUpperCase()}</div>
            </div>
            <button onClick={() => {
              if (month === 12) { setYear(y => y + 1); setMonth(1); }
              else setMonth(m => m + 1);
            }} aria-label="次月">→</button>
          </div>

          <div className="today-row">
            <button className={"today-btn" + (isToday ? " is-today-now" : "")} onClick={goToToday}>
              <span className="dot"/>{isToday ? "今日を表示中" : "今日に戻る"}
            </button>
            {isPast && <span className="past-badge">過去記録</span>}
          </div>

          {info.note && <div className="month-note">{info.note}</div>}
        </div>

        <Calendar
          year={year}
          month={month}
          selectedDay={day}
          onSelect={(d) => { setDay(d); setSideOpen(false); }}
          activeFilters={filters}
          todayDay={(year === today.getFullYear() && month === today.getMonth() + 1) ? today.getDate() : null}
        />

        <div className="filters">
          <h4>フィルター</h4>
          <div className="filter-chips">
            {FILTERS.map(f => (
              <button
                key={f.key}
                className={"chip " + (filters.includes(f.key) ? "active " : "") + (f.type === "allergen" ? "warn" : "")}
                onClick={() => toggleFilter(f.key)}
              >
                {f.type === "allergen" ? "◯ " : ""}{f.label}
              </button>
            ))}
          </div>
          <div style={{fontSize:11, color:"var(--ink-3)", marginTop:10, lineHeight:1.5}}>
            該当日はカレンダー上でハイライトされます。
          </div>
        </div>
      </aside>

      <main className="stage" data-screen-label={`Today — ${info.name} ${day}日`}>
        <div className="stage-top">
          <button className="nav-toggle" onClick={() => setSideOpen(true)} aria-label="カレンダーを開く">≡</button>
          <div style={{flex:1}}/>
          <ZoomToggle/>
          <button
            className={"header-settings" + (allergies.length > 0 ? " active" : "")}
            onClick={() => setAllergyOpen(true)}
            aria-label="アレルギー設定"
            title={allergies.length > 0 ? `アレルギー設定: ${allergies.join("・")}` : "アレルギー設定"}
          >⚠</button>
        </div>

        <header className="stage-header">
          <div className="date-block">
            <div className="weekday">{WEEKDAYS_EN[weekday]} · {WEEKDAYS[weekday]}曜日</div>
            <div className="date">{month}<small>月</small>{day}<small>日</small></div>
            <div className="sub">今日の献立 — 朝食・昼食・夕食・おやつ2回</div>
          </div>
          <div className="stage-meta">
            <span><span className="k">対象</span>1歳1ヶ月</span>
            <span><span className="k">固さ</span>歯ぐきで潰せる</span>
            <span><span className="k">回数</span>3食＋補食2回</span>
          </div>
        </header>

        <div className="meals">
          <MealCard kind="breakfast" meal={meal.breakfast} month={month} day={day} onOpenRecipe={setRecipeKey} onOpenSubs={setSubsData} activeFilters={filters} allergies={allergies} />
          <MealCard kind="lunch"     meal={meal.lunch}     month={month} day={day} onOpenRecipe={setRecipeKey} onOpenSubs={setSubsData} activeFilters={filters} allergies={allergies} />
          <MealCard kind="dinner"    meal={meal.dinner}    month={month} day={day} onOpenRecipe={setRecipeKey} onOpenSubs={setSubsData} activeFilters={filters} allergies={allergies} />
          <SnackStrip snacks={meal.snacks} month={month} day={day} onOpenSubs={setSubsData} />
        </div>

        <NutritionBar month={month} day={day} year={year} />
      </main>

    </div>
      {recipeKey && <RecipeModal recipeKey={recipeKey} onClose={() => setRecipeKey(null)} />}
      {subsData && <SubsModal data={subsData} allergies={allergies} onClose={() => setSubsData(null)} />}
      {allergyOpen && <AllergyModal allergies={allergies} setAllergies={setAllergies} onClose={() => setAllergyOpen(false)} />}

      <div className={"offline-badge" + (offline ? " show" : "")}>● オフライン動作中</div>

      <TweaksPanel
        open={tweaksOpen}
        layout={layout} setLayout={setLayout}
        typo={typo} setTypo={setTypo}
        palette={palette} setPalette={setPalette}
      />
    </React.Fragment>
  );
}

// ズームON/OFFトグル、並びにスプラッシュフェードアウト
function ZoomToggle() {
  const [allow, setAllow] = useState(() => localStorage.getItem("kondate.zoom") === "1");
  const [showHint, setShowHint] = useState(false);
  const toggle = () => {
    const next = !allow;
    setAllow(next);
    if (window.__setZoom) window.__setZoom(next);
    setShowHint(true);
    setTimeout(() => setShowHint(false), 1800);
  };
  return (
    <div className="zoom-wrap">
      <button
        className={"zoom-toggle" + (allow ? " is-on" : "")}
        onClick={toggle}
        aria-label={allow ? "ズームON — タップでOFFに" : "ズームOFF — タップでONに"}
        title={allow ? "ズーム許可中（ピンチ・ダブルタップで拡大）" : "ズームロック中"}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="7"/>
          <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          {allow ? (
            <React.Fragment>
              <line x1="8" y1="11" x2="14" y2="11"/>
              <line x1="11" y1="8" x2="11" y2="14"/>
            </React.Fragment>
          ) : (
            <line x1="8" y1="11" x2="14" y2="11"/>
          )}
        </svg>
        <span className="zoom-state">{allow ? "ON" : "OFF"}</span>
      </button>
      {showHint && (
        <div className="zoom-hint">
          {allow ? "ピンチ・ダブルタップで拡大できます" : "ズームをロックしました"}
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
// 初期描画後、スプラッシュを消す
requestAnimationFrame(() => {
  setTimeout(() => { if (window.__hideSplash) window.__hideSplash(); }, 200);
});
