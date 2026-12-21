# OKAYAMA 失敗の日 2027 公式サイト

2027年1月31日（日）開催「OKAYAMA 失敗の日 2027」の公式サイトです。
Astro による静的サイト（サーバー・データベース不要）です。更新は Markdown とイベント設定ファイルの編集だけで行えます。

- 更新の手順 → **UPDATE_GUIDE.md**（Claude Code への頼み方つき）
- Claude Code 向けの取扱説明書 → **CLAUDE.md**
- 必要な画像素材の一覧 → **ASSETS.md**

## はじめかた

Node.js 22 以上が必要です。

```bash
npm install          # 初回のみ
npm run dev          # ローカルで確認 → http://localhost:4321
```

`npm run dev` では、見た目確認用の**サンプルデータ**（登壇者6組・ブース6組）が表示されます。

## コマンド

| コマンド | 内容 |
|---|---|
| `npm run dev` | ローカルプレビュー（サンプル表示あり） |
| `npm run build` | **本番ビルド**（サンプル・非公開データは含まれません）→ `dist/` |
| `npm run build:preview` | サンプルも含めてビルド（見た目確認用） |
| `npm run preview` | ビルド結果をローカルで確認 |
| `npm run verify` | リンク切れ・サンプル混入のチェック（本番ビルド後に実行） |
| `npm run check` | 型チェック |
| `npm run optimize-images` | 写真を軽量なWebPに変換 |

## 構成

```
src/config/event.ts     イベント情報・申込URL・申込状況（ここを直せば全ページに反映）
src/config/program.ts   当日プログラム
src/content/speakers/   登壇者（1人=1ファイル）
src/content/booths/     ブース（1組=1ファイル）
public/images/          画像（speakers/ booths/ は公開する写真だけ）
drafts/                 未公開の素材置き場（公開リポジトリに上がりません）
templates/              登壇者・ブースの雛形
```

## 公開について

- **Netlify**: GitHub と連携すると自動で公開されます（`netlify.toml` 設定済み）。独自ドメインを使う場合は、環境変数 `SITE` に `https://独自ドメイン` を設定。
- **GitHub Pages**: Actions タブから手動実行（`.github/workflows/deploy.yml`）。`BASE_PATH` は `/リポジトリ名/` が自動設定されます。
- 同時公開を防ぐため、GitHub Pages は自動実行にしていません。どちらか一方で公開してください。

詳しくは UPDATE_GUIDE.md の「公開する」を参照してください。

## 公開前チェックリスト

- [ ] 申込URL（`entry.url`）が、チラシのQRコード・記載URLと一致している
- [ ] 会場の住所・交通・地図（確認できた情報のみ `event.ts` に入力。空欄は非表示）
- [ ] 後援（山陽新聞社）の正式決定状況（決定したら「申請中」を削除）
- [ ] プログラムの時刻（未定なら空欄のまま）
- [ ] 仮素材（ASSETS.md 参照）を本番素材に差し替えた／写真の公開許可（特に中高生）を確認した
- [ ] `npm run build` と `npm run verify` が成功した
- [ ] サンプルデータ（「【サンプル】」）がサイトに出ていない
- [ ] OGP画像・SNSアカウントURL
