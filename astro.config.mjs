// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 公開先ごとの切り替えは「環境変数」だけで行います（コードは触りません）。
//   SITE      : サイトの完全なURL（例 https://xxxx.netlify.app ）
//   BASE_PATH : 公開パス（Netlify・独自ドメインは "/"、GitHub Pages(リポジトリ名付き)は "/リポジトリ名/"）
// Netlify は URL という環境変数を自動で入れてくれるので、設定なしでも動きます。
const site = process.env.SITE || process.env.URL || 'http://localhost:4321';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap()],
});
