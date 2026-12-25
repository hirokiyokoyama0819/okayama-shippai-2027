# CLAUDE.md — OKAYAMA 失敗の日 2027 公式サイト

このファイルは、Claude Code が毎回最初に読む「このサイトの取扱説明書」です。
運営者はプログラミングの専門家ではありません。自然な日本語の指示から、安全に更新できる状態を保ってください。

---

## 1. イベントの概要

- 名称: **OKAYAMA 失敗の日 2027**（Produced by 高梁城南高校）
- 日時: 2027年1月31日（日）13:00〜17:00
- 会場: 山陽新聞本社 9階会議室
- 参加費: 無料（観覧・参加はGoogleフォームで申込）
- 主催: OKAYAMA 失敗の日 実行委員会（実行委員長 小原大輝）／高梁100challenge（備中高梁会議）
- 開催協力: 岡山県立高梁城南高等学校、JONANホールディングス株式会社
- 後援: 株式会社山陽新聞社（2026-12 正式決定。「申請中」表記は削除済み）
- 助成: 公益財団法人 福武教育文化振興財団
- メインコピー: 失敗が、あたらしい岡山をつくっていく。
- サブコピー: 失敗を語ろう。挑戦を讃えよう。
- 合言葉: 「失敗おめでとう！」
- コンセプト: 失敗を、語れるまちに。

## 2. サイトの目的

イベントの世界観を伝え、失敗を前向きに捉える文化を広げ、登壇者・ブースの魅力を紹介し、**観覧・参加申込**につなげる。
高校生が主体であること、学校・地域・企業・大学・行政をつなぐ場であることを伝える。終了後はアーカイブとして残す。

## 3. 世界観・デザインコンセプト

- コンセプト: **失敗を祝う、挑戦の祭典。**
- 音楽フェス／カルチャーイベントのような、熱量と遊び心のあるデザイン。ただし情報は整理されていること。
- モチーフ: モノクロの岡山城と空・雲、水色の「失敗おめでとう」Tシャツ、蛍光イエローのマスキングテープ、ポラロイド、ステッカー、手書き文字、ピンクの桃型の日付ステッカー、傾いた見出し。
- 「OKAYAMA」の最初の **O はピンク**にする（ロゴの特徴。変えない）。
- 日付ステッカーの形は桃型（`src/components/Hero.astro` のSVGパス）。

### デザイン上の禁止事項
一般的な企業サイト風／行政告知風／学校HP風／AI生成サイトにありがちなテンプレート感／すべてを角丸カードで囲む／過剰なグラデーション／過剰なドロップシャドウ／紫中心の配色／パステル中心の配色／意味のない装飾アイコン／絵文字の多用／過度なアニメーション／単調な左右交互レイアウト／チラシ画像をそのまま貼るだけのページ。

### 絶対に守ること（情報の扱い）
- **架空の情報を作らない**: 未確定のプログラム時刻、住所、交通手段、登壇者、後援などを推測で書かない。
- 後援・協賛などの「申請中」表記は、運営者の指示なしに変更しない。
- **実在する登壇者の写真をAIで作らない。無関係な人物写真を登壇者として使わない。外部画像を無断転載しない。**
- 中学生・高校生の写真・氏名は、**公開許可が確認されたものだけ**使う。
- 未公開の写真・個人情報を公開リポジトリに保存しない（`drafts/` に置く。`.gitignore` 済み）。
- GitHubへの push・本番公開は、**運営者が明示的に指示したときだけ**行う。

## 4. カラーパレット / フォント

色は `src/styles/global.css` の `:root` で一元管理（直接色コードを散らさない）。

| 用途 | 変数 | 色 |
|---|---|---|
| ブラック | `--c-black` | #111111 |
| オフホワイト | `--c-paper` | #F5F5F2 |
| 蛍光イエロー（テープ・強調・ENTRY） | `--c-yellow` | #EFFF00 |
| ビビッドピンク（日付・重要情報） | `--c-pink` | #F83260 |
| シアンブルー（挑戦・青春） | `--c-cyan` | #00ADCC |
| ディープブルー | `--c-blue` | #005A9E |

フォント: 日本語見出し＝Zen Kaku Gothic New（Black）、本文＝Noto Sans JP、手書き＝Yomogi、英字＝Anton（Google Fonts。`Layout.astro` で読み込み）。

## 5. サイトマップ

| URL | 内容 | ファイル |
|---|---|---|
| `/` | TOP（MAIN VISUAL / MESSAGE / ABOUT / キーワード / SPEAKERS / BOOTH / PROGRAM / ACCESS / ENTRY） | `src/pages/index.astro` |
| `/speakers/` | ステージ発表一覧（`#adult` `#student`） | `src/pages/speakers/index.astro` |
| `/speakers/[slug]/` | 登壇者の個別ページ（自動生成） | `src/pages/speakers/[slug].astro` |
| `/booths/` | ブース発表一覧（カテゴリー絞り込み） | `src/pages/booths/index.astro` |
| `/booths/[slug]/` | ブースの個別ページ（自動生成） | `src/pages/booths/[slug].astro` |
| 404 | 遊び心のある404 | `src/pages/404.astro` |

ABOUT / PROGRAM / ACCESS は独立ページを作らず、TOP内のセクション（`/#about` `/#program` `/#access`）。
ENTRY は外部Googleフォーム（新しいタブ）。NEWS・ログイン・管理画面は作らない。

## 6. 技術構成

Astro（静的サイト生成）＋ Astro Content Collections ＋ Markdown ＋ TypeScript ＋ CSS ＋ 必要最小限のJS。
CMS・データベース・管理画面・独自フォームは使わない。React/Vue等は入れない。有料サービス前提にしない。

## 7. ファイル構成と各部品の役割

```
src/config/event.ts      イベント基本情報・主催/後援・申込URL・申込受付状況・SNS（★ここが情報の一元管理）
src/config/program.ts    当日プログラム（時刻は未確定なら空欄）
src/content/speakers/    登壇者1名(1チーム)=1つの.mdファイル
src/content/booths/      ブース1組=1つの.mdファイル
src/content.config.ts    上記の入力項目の定義（スキーマ）
src/lib/content.ts       公開/非公開・サンプルの出し分け、並び順
src/lib/entry.ts         申込ボタンの状態（受付中/準備中/終了）を決める
src/lib/url.ts           ベースURL対応のリンク生成（href()）
src/components/          Header / Footer / Hero / Message / About / Keywords / SpeakerCard / BoothCard / Program / Access / EntrySection / EntryButton
src/layouts/Layout.astro 共通の <head>（title・OGP・canonical・構造化データ）
src/styles/global.css    色・フォント・全スタイル
src/scripts/main.ts      ヘッダー、ハンバーガー、スクロール演出、固定ボタン、キーワード停止、ブース絞り込み、URLコピー
public/images/           main/ about/ logos/ ogp/ speakers/ booths/
templates/               speaker-template.md / booth-template.md
scripts/                 prune-unpublished.mjs / verify-build.mjs / optimize-images.mjs
drafts/                  下書き・未公開素材（gitignore。公開されない）
```

## 8. よく頼まれる更新と手順

> 更新のあとは必ず `npm run build` → `npm run verify` を実行し、結果を報告すること。依頼されていない箇所は変更しない。

### 登壇者を追加する
1. `templates/speaker-template.md` をコピーして `src/content/speakers/<slug>.md` を作る。
2. `slug` は半角英小文字・数字・ハイフンのみ（例 `tanaka-taro`）。`category` は `adult`（大人）か `student`（学生）。
3. 写真があれば `public/images/speakers/` に置き、`image:` にファイル名を書く。大きい画像は `npm run optimize-images`（WebP化・1600px）。
4. **公開する指示があるときだけ** `published: true`。TOPにも載せるなら `featured: true`（TOPは各カテゴリー最大4組）。
5. 本人の公開許可が不明な写真・氏名（特に中高生）は `published: false` のまま、`drafts/` に写真を置く。

### ブースを追加する
`templates/booth-template.md` をコピーして `src/content/booths/<slug>.md`。写真は `public/images/booths/`。`category` は 企業／中学生／高校生／大学生／地域団体／大人×学生／その他。TOP掲載は最大6組。

### 公開・非公開の切り替え
`published: true / false`。false は TOP・一覧・個別・サイトマップ・検索対象のどこにも出ない。写真は `prune-unpublished.mjs` が本番ビルドから除外する。
**公開する写真だけを `public/images/` に置き、未公開の写真は `drafts/` に置く。**

### 表示順の変更 / TOP掲載の切り替え
`order:`（小さい順）／ `featured:`（true でTOPにも掲載）。

### プログラムの変更
`src/config/program.ts` の `start` / `end`（"13:00" 形式）を入れる。空欄は「時刻 調整中」と表示。時刻を推測で入れない。

### イベント情報の変更
`src/config/event.ts` を編集（日時・会場・住所・地図・参加費・主催/協力/後援/助成・SNS）。同じ情報を他のファイルに直接書かない。
- 住所・交通・駐車場・地図埋め込みURLは **公式情報で確認できてから** 入力（空欄なら非表示）。
- 後援が正式決定 → `organizers.support` の `note: '申請中'` の行を削除。

### 申込受付状況の切り替え
`src/config/event.ts` の `entry.status`:
`preparing`（申込準備中）/ `open`（受付中）/ `closed`（受付終了）/ `finished`（開催終了）。
ヘッダー、スマホ固定ボタン、各ページの申込ボタン、TOPの申込セクションが一斉に切り替わる。
URLが空欄のときは自動的に「申込フォーム準備中」になり、無効なリンクは作られない。
申込URLの変更は `entry.url`（添付チラシのQR・URLと一致していることを確認）。

### イベント終了後
`entry.status` を `finished` に。サイトはアーカイブとしてそのまま閲覧できる。

## 9. 画像の保存ルール

- `public/images/main/` メインビジュアル素材、`about/` 過去写真・実行委員長、`logos/` 団体ロゴ、`ogp/` OGP画像（1200×630）、`speakers/` `booths/` 登壇者・ブース写真。
- 写真は WebP（長辺1600px以内）。`npm run optimize-images` で変換できる。
- 現在の `main/tshirt` `main/castle` `about/group-polaroid` `logos/fukutake` は **チラシから切り出した仮素材**。本番素材が届いたら同じファイル名で差し替える。
- `ph`（斜線の仮画像）は仮素材の目印。写真を設定すると自動で消える。

## 10. コマンド

| コマンド | 内容 |
|---|---|
| `npm install` | 初回のみ |
| `npm run dev` | ローカルプレビュー（http://localhost:4321 ・サンプル表示） |
| `npm run build` | 本番ビルド（**サンプル・非公開は除外**） |
| `npm run build:preview` | サンプル込みでビルド（見た目確認用） |
| `npm run preview` | ビルド結果を確認 |
| `npm run verify` | 内部リンク・画像リンク・サンプル混入のチェック（本番ビルド後に） |
| `npm run check` | 型チェック |
| `npm run optimize-images` | 写真をWebP化して軽量化 |

## 11. 公開（GitHub / Netlify / GitHub Pages）

- **勝手に push・公開しない。** 運営者の明示的な指示があったときだけ。
- Netlify: `netlify.toml` 設定済み。GitHub連携で自動デプロイ。独自ドメインは Netlify で設定し、環境変数 `SITE` を設定。
- GitHub Pages: `.github/workflows/deploy.yml`（**手動実行のみ**）。ベースURLは `BASE_PATH=/リポジトリ名/`。
- 両方へ意図せず同時公開されないよう、GitHub Pages側は自動実行にしていない。

## 12. 公開前の確認事項

1. 申込URL（`entry.url`）が、チラシのQRコード・記載URLと一致していること。
2. 会場の住所・交通・地図（確認できたものだけ入力）。
3. 後援（山陽新聞社）の正式決定状況。
4. プログラムの各時刻。
5. 仮素材（Tシャツ写真・岡山城・集合写真・財団ロゴ）を本番素材に差し替えたか。写真の公開許可（特に中高生）。
6. `npm run build` と `npm run verify` が成功すること。サンプルが混入していないこと。
7. OGP画像（`public/images/ogp/default.png` は仮）。
8. SNSアカウントのURL（入れたものだけ表示される）。
