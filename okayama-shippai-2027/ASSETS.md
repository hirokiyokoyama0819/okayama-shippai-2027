# 必要な画像素材リスト

現在の画像のうち ★ は、**チラシから切り出した仮素材**です。本番素材が届いたら、同じファイル名で差し替えれば反映されます。
写真は WebP（長辺1600px以内）推奨。`npm run optimize-images` で変換できます。

| 優先 | 用途 | ファイル名（置き場所） | 推奨サイズ / 比率 | 透過 | 現状 |
|---|---|---|---|---|---|
| 高 | OGP画像（SNSシェア時） | `public/images/ogp/default.png` | 1200×630 / 1.91:1 | 不要 | 仮（PILで生成） |
| 高 | メインビジュアル：Tシャツ写真 | `public/images/main/tshirt.webp` | 縦長 4:5 目安・1200px幅 | 不要（背景切り抜きがあると◎） | ★チラシ切り出し |
| 高 | メインビジュアル：岡山城（モノクロ） | `public/images/main/castle.webp` | 横長 16:9 目安・2000px幅 | 不要 | ★チラシ切り出し |
| 高 | 福武教育文化振興財団 ロゴ | `public/images/logos/fukutake.webp` | 横長・幅600px以上 | あれば◎（背景透過PNG→WebP） | ★チラシ切り出し |
| 高 | 他の主催・協力・後援のロゴ（任意） | `public/images/logos/<団体名>.webp` | 横長・幅600px以上 | ◎ | 未（文字表記のみ） |
| 中 | ABOUT：集合写真（ポラロイド風） | `public/images/about/group-polaroid.webp` | 横長 3:2・1400px幅 | 不要 | ★チラシ切り出し（※要・公開許可） |
| 中 | 登壇者の写真 | `public/images/speakers/<slug>.webp` | 正方形 1:1・1200px | 不要 | 未（人物ごと。許可確認後） |
| 中 | ブースの写真 | `public/images/booths/<slug>.webp` | 4:3〜1:1・1200px | 不要 | 未 |
| 低 | ブース・登壇者のギャラリー写真 | `public/images/booths/<slug>-1.webp` など | 長辺1600px | 不要 | 未 |
| 低 | ページ別OGP（任意） | `public/images/ogp/<slug>.png` | 1200×630 | 不要 | 未（`ogImage:` で指定） |
| 低 | ファビコン | `public/favicon.svg` | 正方形 | 可 | 仮 |

## 注意
- 中学生・高校生が写る写真は、**本人・保護者の公開許可**があるものだけ使用してください。
- 登壇者の顔写真を**AIで生成しない**こと。無関係な人物写真も使わないこと。
- 外部サイトの画像は、許可なく使用しないでください。
- 未公開の写真は `drafts/` に置いてください（公開されません）。
