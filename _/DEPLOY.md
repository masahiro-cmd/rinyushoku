# 献立アプリ — iPadへのデプロイ手順

このアプリはPWA（Progressive Web App）として動作するよう作られています。
SafariでHTTPS公開URLを開き、「ホーム画面に追加」するだけでiPadのアイコンになります。

公開方法は3通り紹介します。**一番楽なのは Netlify Drop（5分で完了）** です。

---

## 方法A：Netlify Drop（最速・5分・推奨）

### 準備
1. プロジェクトのフォルダをまるごとZIPにする
   - Mac の Finder でフォルダを右クリック → 「"献立"を圧縮」
   - 注意：**フォルダの中身**ではなく、フォルダの**親階層**でZIP化してください

### デプロイ
1. https://app.netlify.com/drop を開く
2. NetlifyのアカウントでログインまたはGitHubアカウントで連携
3. ZIPファイルをページにドラッグ＆ドロップ
4. 数秒で `https://xxx-xxx.netlify.app/` のURLが発行される

### 更新方法
- 同じドラッグ＆ドロップでサイト上書き、または
- Site settings から「Deploys」タブを開き、新しいZIPをドロップ

---

## 方法B：GitHub Pages（Gitに慣れていれば）

### 前提
- GitHubアカウント
- Git インストール済み

### 手順
1. GitHubで新しいリポジトリを作成（例：`kondate`、Public）
2. ターミナルでプロジェクトフォルダに入り、以下を実行：

```bash
cd /path/to/献立
git init
git add .
git commit -m "initial"
git branch -M main
git remote add origin https://github.com/USERNAME/kondate.git
git push -u origin main
```

3. リポジトリの `Settings → Pages` を開く
4. `Source` を `Deploy from a branch` → `main` / `/ (root)` に設定
5. 数分後 `https://USERNAME.github.io/kondate/` で公開

### 更新方法

```bash
git add .
git commit -m "update"
git push
```

---

## 方法C：Vercel（GitHub連携で自動更新）

1. https://vercel.com にGitHubアカウントでログイン
2. 「Add New Project」→ GitHubリポジトリを選択
3. Framework Preset を `Other` のまま「Deploy」
4. `https://kondate-xxx.vercel.app/` のURLが発行
5. GitHubにpushするたび自動で再デプロイ

---

## iPadでホーム画面に追加する手順

1. **Safari**（必須。Chromeは不可）で公開URLを開く
2. 共有ボタン（□↑）をタップ
3. 「ホーム画面に追加」をタップ
4. 名前を確認（既定で「献立」）→「追加」

これでホーム画面にアイコンが配置され、タップで全画面起動します。
オフライン時もそのまま開けます（Service Workerがキャッシュ済み）。

---

## トラブルシューティング

### アイコンが反映されない
- Safariのキャッシュを消去：設定 → Safari → 履歴とWebサイトデータを消去
- 一度ホーム画面のアイコンを削除し、再度追加

### Service Worker が動かない
- HTTPS必須（http://は不可）
- 上記3つのホスティングはすべてHTTPS対応済みなので、URLが `https://...` であれば問題なし

### コンテンツの更新が反映されない
- Service Workerはキャッシュを優先するため、新しいバージョンは次回起動時に反映されます
- 即座に反映したい場合は、`sw.js` の `CACHE = "kondate-vN"` の数字を上げる

### 縦/横の画面回転で表示が崩れる
- このアプリは横向き優先ですが、縦向きでも動作するレスポンシブ対応済みです
- 横向き固定にしたい場合は `manifest.webmanifest` の `"orientation": "landscape"` のままでOK

---

## アプリ内設定について

- **ズームON/OFF**：右上の虫眼鏡ボタンで切替。誤タップでズームしてしまう場合はOFFを推奨
- **アレルギー設定**：右上の⚠ボタン。設定すると献立カードに警告が表示されます
- **今日に戻る**：左カレンダー上部のボタン。年をまたぐ場合も自動で切替
- **データの編集**：現バージョンは閲覧専用です。献立データはコード内（`data/meals.js`、`data/patterns.js`）にあります

---

## ファイル構成

```
献立/
├── index.html              # エントリポイント
├── styles.css              # 全スタイル
├── app.jsx                 # Reactアプリ本体
├── sw.js                   # Service Worker（オフライン対応）
├── manifest.webmanifest    # PWAメタ情報
├── icon.svg                # アプリアイコン
├── splash.svg              # 起動スプラッシュ
└── data/
    ├── meals.js            # 月別情報
    ├── meals_by_month.js   # （旧形式・互換用）
    └── patterns.js         # 2週間ローテーション献立データ
```
